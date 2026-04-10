import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MessageSquare, X, Send, Download, Loader2, PhoneOff } from "lucide-react";
import { Room, RoomEvent, Track, ConnectionState, createLocalAudioTrack } from "livekit-client";
import type {
    RemoteParticipant,
    RemoteTrack,
    LocalTrackPublication,
    RemoteTrackPublication,
} from "livekit-client";

type ChatMessage = {
    id: string;
    text: string;
    sender: "user" | "bot";
};

type VoiceTranscriptEntry = {
    id: string;
    text: string;
    sender: "user" | "bot";
    final: boolean;
};

const initialMessages: ChatMessage[] = [
    {
        id: "welcome",
        text: "Hi, I'm Azpired's assistant. You can type here or switch to voice whenever you like.",
        sender: "bot",
    },
];

function createMessage(text: string, sender: "user" | "bot", id?: string): ChatMessage {
    return {
        id: id ?? `${sender}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        text,
        sender,
    };
}

export default function VoiceChatWidget() {
    const [open, setOpen] = useState(false);
    const [mode, setMode] = useState<"chat" | "voice">("chat");
    const [isConnected, setIsConnected] = useState(false);
    const [isBusy, setIsBusy] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
    const [error, setError] = useState<string | null>(null);
    const [isAgentReady, setIsAgentReady] = useState(false);
    const [isUserSpeaking, setIsUserSpeaking] = useState(false);
    const [isAgentSpeaking, setIsAgentSpeaking] = useState(false);
    const [voiceTranscript, setVoiceTranscript] = useState<VoiceTranscriptEntry[]>([]);

    const roomRef = useRef<Room | null>(null);
    const pendingActionRef = useRef<"connecting" | "disconnecting" | null>(null);
    const attachedAudioElementsRef = useRef<Map<string, HTMLAudioElement>>(new Map());
    const transcriptCommittedIdsRef = useRef<Set<string>>(new Set());

    const logDebug = useCallback((message: string, extra?: Record<string, unknown>) => {
        if (extra) {
            console.log(`[VoiceChatWidget] ${message}`, extra);
            return;
        }

        console.log(`[VoiceChatWidget] ${message}`);
    }, []);

    const resetVoiceState = useCallback(() => {
        setIsAgentReady(false);
        setIsUserSpeaking(false);
        setIsAgentSpeaking(false);
        setVoiceTranscript([]);
        transcriptCommittedIdsRef.current.clear();
    }, []);

    const disconnect = useCallback(async () => {
        if (pendingActionRef.current === "disconnecting") return;

        pendingActionRef.current = "disconnecting";
        setIsBusy(true);
        logDebug("disconnect() called", {
            hasRoom: Boolean(roomRef.current),
            roomState: roomRef.current?.state,
        });

        try {
            const room = roomRef.current;

            if (room) {
                if (room.localParticipant) {
                    try {
                        await room.localParticipant.setMicrophoneEnabled(false);
                    } catch (error) {
                        console.warn("[VoiceChatWidget] Failed to disable microphone cleanly:", error);
                    }
                }

                if (room.localParticipant) {
                    const publications = Array.from(room.localParticipant.trackPublications.values());

                    for (const publication of publications as LocalTrackPublication[]) {
                        if (!publication.track) continue;

                        console.log(`[VoiceChatWidget] Stopping track: ${publication.track.kind}`);
                        await room.localParticipant.unpublishTrack(publication.track, true);
                        publication.track.stop();
                    }
                }

                if (room.state !== ConnectionState.Disconnected) {
                    logDebug("disconnecting room", {
                        state: room.state,
                    });
                    await room.disconnect();
                }
            }
        } finally {
            roomRef.current = null;
            pendingActionRef.current = null;
            setIsConnected(false);
            setIsBusy(false);
            resetVoiceState();

            const audioElements = document.querySelectorAll("audio[data-lk-track]");
            audioElements.forEach((el) => el.remove());
            attachedAudioElementsRef.current.clear();
            logDebug("disconnect() cleanup complete");
        }
    }, [logDebug, resetVoiceState]);

    const commitTranscriptToMessages = useCallback((entry: VoiceTranscriptEntry) => {
        if (!entry.final || !entry.text.trim()) return;
        if (transcriptCommittedIdsRef.current.has(entry.id)) return;

        transcriptCommittedIdsRef.current.add(entry.id);
        setInput("");
        setMessages((prev) => [...prev, createMessage(entry.text.trim(), entry.sender, `voice-${entry.id}`)]);
    }, []);

    const connectToLiveKit = useCallback(async () => {
        if (roomRef.current || pendingActionRef.current) return;

        pendingActionRef.current = "connecting";
        setIsBusy(true);
        setError(null);
        resetVoiceState();
        logDebug("connectToLiveKit() called");

        try {
            const roomName = `azpired-ops-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
            const res = await fetch(`/api/token?room=${encodeURIComponent(roomName)}`);
            if (!res.ok) throw new Error("Token fetch failed");

            const { token } = await res.json();
            const url = import.meta.env.PUBLIC_LIVEKIT_URL;
            const newRoom = new Room({
                adaptiveStream: true,
                dynacast: true,
            });

            newRoom.on(RoomEvent.ParticipantConnected, (participant: RemoteParticipant) => {
                logDebug("participant connected", {
                    identity: participant.identity,
                });
                if (!participant.identity.startsWith("user-")) {
                    setIsAgentReady(true);
                }
            });

            newRoom.on(RoomEvent.ParticipantDisconnected, (participant: RemoteParticipant) => {
                logDebug("participant disconnected", {
                    identity: participant.identity,
                });
                if (!participant.identity.startsWith("user-")) {
                    setIsAgentReady(false);
                    setIsAgentSpeaking(false);
                }
            });

            newRoom.on(RoomEvent.LocalTrackPublished, (publication) => {
                logDebug("local track published", {
                    kind: publication.track?.kind,
                    source: publication.source,
                    trackSid: publication.trackSid,
                });
            });

            newRoom.on(RoomEvent.LocalTrackUnpublished, (publication) => {
                logDebug("local track unpublished", {
                    kind: publication.track?.kind,
                    source: publication.source,
                    trackSid: publication.trackSid,
                });
            });

            newRoom.on(RoomEvent.TrackSubscribed, (track: RemoteTrack, publication: RemoteTrackPublication, participant: RemoteParticipant) => {
                if (track.kind === Track.Kind.Audio) {
                    if (participant.identity.startsWith("user-")) {
                        return;
                    }

                    logDebug("remote audio track subscribed", {
                        participant: participant.identity,
                        trackSid: publication.trackSid,
                    });

                    const existingAudio = attachedAudioElementsRef.current.get(publication.trackSid);
                    if (existingAudio) {
                        existingAudio.remove();
                        attachedAudioElementsRef.current.delete(publication.trackSid);
                    }

                    const audioEl = track.attach();
                    audioEl.setAttribute("data-lk-track", "remote-audio");
                    audioEl.autoplay = true;
                    attachedAudioElementsRef.current.set(publication.trackSid, audioEl);
                    document.body.appendChild(audioEl);
                    setIsAgentReady(true);
                }
            });

            newRoom.on(RoomEvent.TrackUnsubscribed, (track: RemoteTrack, publication: RemoteTrackPublication) => {
                if (track.kind === Track.Kind.Audio) {
                    logDebug("remote audio track unsubscribed", {
                        trackSid: publication.trackSid,
                    });
                    track.detach().forEach((element) => element.remove());
                    const audioEl = attachedAudioElementsRef.current.get(publication.trackSid);
                    if (audioEl) {
                        audioEl.remove();
                        attachedAudioElementsRef.current.delete(publication.trackSid);
                    }
                }
            });

            newRoom.on(RoomEvent.ActiveSpeakersChanged, (speakers: any[]) => {
                const localIdentity = newRoom.localParticipant.identity;
                const userSpeaking = speakers.some((speaker) => speaker.identity === localIdentity);
                const agentSpeaking = speakers.some((speaker) => speaker.identity && speaker.identity !== localIdentity && !speaker.identity.startsWith("user-"));
                setIsUserSpeaking(userSpeaking);
                setIsAgentSpeaking(agentSpeaking);
            });

            newRoom.on(RoomEvent.TranscriptionReceived, (segments: any[], participant?: RemoteParticipant) => {
                const sender: "user" | "bot" =
                    participant && !participant.identity.startsWith("user-") ? "bot" : "user";

                setVoiceTranscript((prev) => {
                    const next = [...prev];

                    for (const segment of segments) {
                        if (!segment?.text?.trim()) continue;

                        const id = String(segment.id ?? `${sender}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);
                        const index = next.findIndex((entry) => entry.id === id);
                        const entry: VoiceTranscriptEntry = {
                            id,
                            text: String(segment.text),
                            sender,
                            final: Boolean(segment.final),
                        };

                        if (index >= 0) {
                            next[index] = entry;
                        } else {
                            next.push(entry);
                        }

                        if (entry.final) {
                            commitTranscriptToMessages(entry);
                        }
                    }

                    return next.slice(-30);
                });
            });

            newRoom.on(RoomEvent.Disconnected, () => {
                logDebug("RoomEvent.Disconnected fired", {
                    roomState: newRoom.state,
                });
                roomRef.current = null;
                pendingActionRef.current = null;
                setIsConnected(false);
                setIsBusy(false);
                resetVoiceState();

                const audioElements = document.querySelectorAll("audio[data-lk-track]");
                audioElements.forEach((el) => el.remove());
                attachedAudioElementsRef.current.clear();
            });

            await newRoom.connect(url, token);
            await newRoom.localParticipant.setMicrophoneEnabled(true);

            const hasPublishedMic = Array.from(newRoom.localParticipant.trackPublications.values()).some(
                (publication) => publication.track?.kind === Track.Kind.Audio
            );

            logDebug("post-mic-enable publication check", {
                publicationCount: newRoom.localParticipant.trackPublications.size,
                hasPublishedMic,
            });

            if (!hasPublishedMic) {
                logDebug("no published mic track detected after setMicrophoneEnabled, creating one explicitly");
                const localAudioTrack = await createLocalAudioTrack();
                await newRoom.localParticipant.publishTrack(localAudioTrack);
            }

            logDebug("room connected and microphone enabled", {
                roomName,
                localIdentity: newRoom.localParticipant.identity,
                publicationCount: newRoom.localParticipant.trackPublications.size,
            });

            roomRef.current = newRoom;
            setIsConnected(true);
        } catch (err) {
            console.error("[VoiceChatWidget] Connection failed:", err);
            const message = err instanceof Error ? err.message : "Voice connection failed.";
            setError(message);
            const room = roomRef.current;
            roomRef.current = null;
            if (room && room.state !== ConnectionState.Disconnected) {
                await room.disconnect();
            }
            setIsConnected(false);
        } finally {
            pendingActionRef.current = null;
            setIsBusy(false);
        }
    }, [commitTranscriptToMessages, logDebug, resetVoiceState]);

    useEffect(() => {
        logDebug("component mounted");
        return () => {
            logDebug("component unmount cleanup triggered");
            void disconnect();
        };
    }, [disconnect, logDebug]);

    useEffect(() => {
        const handleVisibilityChange = () => {
            logDebug("document visibility changed", {
                visibilityState: document.visibilityState,
            });
        };

        const handlePageHide = () => {
            logDebug("pagehide fired");
        };

        const handleBeforeUnload = () => {
            logDebug("beforeunload fired");
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);
        window.addEventListener("pagehide", handlePageHide);
        window.addEventListener("beforeunload", handleBeforeUnload);

        return () => {
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            window.removeEventListener("pagehide", handlePageHide);
            window.removeEventListener("beforeunload", handleBeforeUnload);
        };
    }, [logDebug]);

    useEffect(() => {
        if (mode !== "chat") return;
        if (!roomRef.current || pendingActionRef.current) return;

        logDebug("switching to chat mode, disconnecting active voice session to avoid extra charges");
        void disconnect();
    }, [disconnect, logDebug, mode]);

    useEffect(() => {
        setInput("");
    }, [mode]);

    useEffect(() => {
        const latestFinalTranscript = [...voiceTranscript].reverse().find((entry) => entry.final);
        if (!latestFinalTranscript) return;

        setInput("");
    }, [voiceTranscript]);

    return (
        <div className="fixed bottom-6 right-6 z-50 font-sans">
            <AnimatePresence>
                {!open && (
                    <motion.button
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        onClick={() => setOpen(true)}
                        className="bg-blue-600 text-white rounded-full p-5 shadow-2xl hover:bg-blue-700 transition-colors"
                    >
                        <MessageSquare size={28} />
                    </motion.button>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        className="w-[min(94vw,28rem)] h-[min(86vh,48rem)] sm:w-[26rem] sm:h-[40rem] lg:w-[30rem] lg:h-[44rem] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200"
                    >
                        <div className="flex justify-between items-center p-4 bg-slate-900 text-white">
                            <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${
                                    isBusy
                                        ? "bg-amber-400 animate-pulse"
                                        : isConnected
                                            ? isAgentReady
                                                ? "bg-green-400 animate-pulse"
                                                : "bg-blue-400"
                                            : "bg-green-400"
                                }`} />
                                <span className="text-sm font-medium">
                                    {isBusy
                                        ? "Connecting..."
                                        : isConnected
                                            ? isAgentReady
                                                ? "Voice Live"
                                                : "Joining Voice"
                                            : isSending
                                                ? "Gemini Replying"
                                                : "Chat Ready"}
                                </span>
                            </div>
                            <button
                                onClick={() => {
                                    void disconnect();
                                    setOpen(false);
                                }}
                                className="hover:bg-slate-800 p-1 rounded transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="flex p-1 bg-gray-100 m-2 rounded-lg">
                            <button onClick={() => setMode("chat")} className={`flex-1 py-1.5 text-sm font-medium rounded-md ${mode === "chat" ? "bg-white shadow text-blue-600" : "text-gray-500"}`}>Chat</button>
                            <button onClick={() => setMode("voice")} className={`flex-1 py-1.5 text-sm font-medium rounded-md ${mode === "voice" ? "bg-white shadow text-blue-600" : "text-gray-500"}`}>Voice</button>
                        </div>

                        <div className="flex-1 overflow-hidden relative">
                            {mode === "chat" ? (
                                <ChatUI
                                    key={`chat-${mode}-${messages.length}-${voiceTranscript.length}`}
                                    messages={messages}
                                    input={input}
                                    error={error}
                                    isSending={isSending}
                                    onInputChange={setInput}
                                    onSend={async () => {
                                        const trimmed = input.trim();
                                        if (!trimmed || isSending) return;

                                        const nextMessages = [...messages, createMessage(trimmed, "user")];
                                        setMessages(nextMessages);
                                        setInput("");
                                        setError(null);
                                        setIsSending(true);

                                        try {
                                            const response = await fetch("/api/chat", {
                                                method: "POST",
                                                headers: {
                                                    "Content-Type": "application/json",
                                                },
                                                body: JSON.stringify({ messages: nextMessages }),
                                            });

                                            const data = await response.json();
                                            if (!response.ok) {
                                                throw new Error(data?.error || "Chat request failed.");
                                            }

                                            const replyText = String(data?.reply ?? "").trim();
                                            if (!replyText) {
                                                throw new Error("Gemini returned an empty reply.");
                                            }

                                            setMessages((prev) => [...prev, createMessage(replyText, "bot")]);
                                        } catch (sendError) {
                                            const message =
                                                sendError instanceof Error
                                                    ? sendError.message
                                                    : "Something went wrong.";
                                            setError(message);
                                            setMessages((prev) => [
                                                ...prev,
                                                createMessage(
                                                    "I hit a problem replying just now. Please try again in a moment.",
                                                    "bot"
                                                ),
                                            ]);
                                        } finally {
                                            setIsSending(false);
                                        }
                                    }}
                                />
                            ) : (
                                <VoiceUI
                                    messages={messages}
                                    isConnected={isConnected}
                                    isBusy={isBusy}
                                    isAgentReady={isAgentReady}
                                    isUserSpeaking={isUserSpeaking}
                                    isAgentSpeaking={isAgentSpeaking}
                                    transcript={voiceTranscript}
                                    error={error}
                                    onConnect={() => void connectToLiveKit()}
                                    onDisconnect={() => void disconnect()}
                                />
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

type ChatUIProps = {
    messages: ChatMessage[];
    input: string;
    error: string | null;
    isSending: boolean;
    onInputChange: (value: string) => void;
    onSend: () => Promise<void>;
};

function ChatUI({ messages, input, error, isSending, onInputChange, onSend }: ChatUIProps) {
    const endRef = useRef<HTMLDivElement | null>(null);
    const hasMessages = messages.some((message) => String(message.text ?? "").trim().length > 0);

    useEffect(() => {
        endRef.current?.scrollIntoView({
            behavior: messages.length > 1 ? "smooth" : "auto",
            block: "end",
        });
    }, [messages, isSending]);

    const downloadTranscript = useCallback(() => {
        if (!hasMessages) return;

        const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
        const content = messages
            .filter((message) => String(message.text ?? "").trim().length > 0)
            .map((message) => `${message.sender === "user" ? "Customer" : "Agent"}: ${message.text}`)
            .join("\n\n");

        const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `chat-transcript-${timestamp}.txt`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    }, [hasMessages, messages]);

    return (
        <div className="flex h-full min-h-0 flex-col p-4">
            <div className="mb-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600">
                <div className="flex items-start justify-between gap-3">
                    <p>
                        Type here for Gemini chat. Switch to Voice for the LiveKit audio session. Final voice transcripts also show up in this shared conversation.
                    </p>
                    <button
                        onClick={downloadTranscript}
                        disabled={!hasMessages}
                        className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                            hasMessages
                                ? "border border-blue-200 bg-blue-50 text-blue-700 hover:border-blue-300 hover:bg-blue-100"
                                : "border border-slate-200 bg-slate-100 text-slate-400"
                        }`}
                    >
                        <Download size={14} />
                        Download
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                        <div
                            className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                                message.sender === "user"
                                    ? "bg-blue-600 text-white"
                                    : "bg-slate-100 text-slate-800"
                            }`}
                        >
                            {message.text}
                        </div>
                    </div>
                ))}

                {isSending && (
                    <div className="flex justify-start">
                        <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
                            <Loader2 size={16} className="animate-spin" />
                            Gemini is replying...
                        </div>
                    </div>
                )}
                <div ref={endRef} />
            </div>

            <div className="mt-4 space-y-3">
                {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                        {error}
                    </div>
                )}
                <div className="flex gap-2">
                    <textarea
                        value={input}
                        onChange={(event) => onInputChange(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === "Enter" && !event.shiftKey) {
                                event.preventDefault();
                                void onSend();
                            }
                        }}
                        rows={2}
                        className="min-h-[56px] flex-1 resize-none rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                        placeholder="Ask a question..."
                    />
                    <button
                        onClick={() => void onSend()}
                        disabled={!input.trim() || isSending}
                        className={`self-end rounded-2xl p-3 transition-colors ${
                            input.trim() && !isSending
                                ? "bg-blue-600 text-white hover:bg-blue-700"
                                : "bg-slate-200 text-slate-400"
                        }`}
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}

type VoiceUIProps = {
    messages: ChatMessage[];
    isConnected: boolean;
    isBusy: boolean;
    isAgentReady: boolean;
    isUserSpeaking: boolean;
    isAgentSpeaking: boolean;
    transcript: VoiceTranscriptEntry[];
    error: string | null;
    onConnect: () => void;
    onDisconnect: () => void;
};

function VoiceUI({
    messages,
    isConnected,
    isBusy,
    isAgentReady,
    isUserSpeaking,
    isAgentSpeaking,
    transcript,
    error,
    onConnect,
    onDisconnect,
}: VoiceUIProps) {
    const micActive = isUserSpeaking || isAgentSpeaking;
    const transcriptEndRef = useRef<HTMLDivElement | null>(null);
    const pendingTranscriptEntries = transcript.filter(
        (entry) => !entry.final && String(entry.text ?? "").trim().length > 0
    );
    const transcriptEntries = [
        ...messages
            .filter((message) => String(message.text ?? "").trim().length > 0)
            .map((message) => ({
                id: message.id,
                text: message.text,
                sender: message.sender,
                final: true,
            })),
        ...pendingTranscriptEntries,
    ];
    const hasTranscript = transcriptEntries.length > 0;
    const statusText = isBusy
        ? "Connecting to voice agent..."
        : isAgentSpeaking
            ? "Agent is speaking"
            : isUserSpeaking
                ? "Listening to you..."
                : isAgentReady
                    ? "Voice session live"
                    : isConnected
                        ? "Joining voice session..."
                        : "Voice is ready when you are";

    useEffect(() => {
        if (!transcriptEntries.length) return;

        transcriptEndRef.current?.scrollIntoView({
            behavior: transcriptEntries.length > 1 ? "smooth" : "auto",
            block: "end",
        });
    }, [transcriptEntries]);

    const downloadTranscript = useCallback(() => {
        if (!hasTranscript) return;

        const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
        const content = transcriptEntries
            .filter((entry) => String(entry.text ?? "").trim().length > 0)
            .map((entry) => `${entry.sender === "user" ? "Customer" : "Agent"}: ${entry.text}`)
            .join("\n\n");

        const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `voice-transcript-${timestamp}.txt`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    }, [hasTranscript, transcriptEntries]);

    return (
        <div className="flex h-full min-h-0 flex-col gap-4 p-4 sm:gap-5 sm:p-6">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-5 text-center sm:px-5 sm:py-6">
                <div className="relative mx-auto mb-4 flex h-28 w-28 items-center justify-center sm:mb-5 sm:h-36 sm:w-36">
                    {isConnected && (
                        <>
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0.2 }}
                                animate={{ scale: micActive ? 1.7 : 1.25, opacity: micActive ? 0 : 0.14 }}
                                transition={{ repeat: Infinity, duration: micActive ? 0.75 : 1.5, ease: "easeOut" }}
                                className={`absolute inset-0 rounded-full ${isAgentSpeaking ? "bg-emerald-300" : "bg-blue-300"}`}
                            />
                            <motion.div
                                initial={{ scale: 0.95, opacity: 0.25 }}
                                animate={{ scale: micActive ? 1.35 : 1.08, opacity: micActive ? 0.1 : 0.2 }}
                                transition={{ repeat: Infinity, duration: micActive ? 0.55 : 1.2, ease: "easeInOut" }}
                                className={`absolute inset-3 rounded-full ${isUserSpeaking ? "bg-sky-300" : "bg-slate-200"}`}
                            />
                        </>
                    )}
                    <div className={`relative z-10 flex h-24 w-24 items-center justify-center rounded-full shadow-xl sm:h-28 sm:w-28 ${isConnected ? "bg-emerald-500 text-white" : "bg-blue-600 text-white"}`}>
                        <Mic size={34} />
                    </div>
                </div>
                <p className="text-base font-semibold text-slate-800 sm:text-lg">{statusText}</p>
                <p className="mt-2 text-xs text-slate-500 sm:text-sm">
                    {isConnected
                        ? "The mic stays live during the call, so you do not need to keep tapping it. Speaking over the assistant should be handled by the voice agent if barge-in is enabled server-side."
                        : "Start a LiveKit voice session for better mobile audio and more natural speech playback."}
                </p>
                <div className="mt-5 flex justify-center">
                    {!isConnected ? (
                        <button
                            onClick={onConnect}
                            disabled={isBusy}
                            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <Mic size={18} />
                            Start Voice Session
                        </button>
                    ) : (
                        <button
                            onClick={onDisconnect}
                            disabled={isBusy}
                            className="inline-flex items-center gap-2 rounded-full bg-red-500 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <PhoneOff size={18} />
                            End Voice Session
                        </button>
                    )}
                </div>
            </div>

            <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3">
                    <p className="text-sm font-semibold text-slate-700">Live Transcript</p>
                    <button
                        onClick={downloadTranscript}
                        disabled={!hasTranscript}
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                            hasTranscript
                                ? "border border-blue-200 bg-blue-50 text-blue-700 hover:border-blue-300 hover:bg-blue-100"
                                : "border border-slate-200 bg-slate-100 text-slate-400"
                        }`}
                    >
                        <Download size={14} />
                        Download
                    </button>
                </div>
                <div className="flex-1 min-h-0 overflow-y-auto px-3 py-3 sm:px-4 sm:py-4">
                    {error && (
                        <div className="mb-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                            {error}
                        </div>
                    )}
                    {!hasTranscript ? (
                        <p className="text-sm leading-6 text-slate-400">
                            Transcript will appear here once you or the agent starts speaking.
                        </p>
                    ) : (
                        <div className="flex min-h-full flex-col gap-3">
                            {transcriptEntries.map((entry) => (
                                <div
                                    key={entry.id}
                                    className={`max-w-[92%] rounded-2xl px-3 py-2.5 text-sm leading-6 sm:max-w-[90%] sm:px-4 sm:py-3 ${
                                        entry.sender === "user"
                                            ? "self-end bg-blue-600 text-white"
                                            : "self-start bg-slate-100 text-slate-800"
                                    }`}
                                >
                                    <div className={`mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${entry.sender === "user" ? "text-blue-100" : "text-slate-400"}`}>
                                        {entry.sender === "user" ? "Customer" : "Agent"}
                                    </div>
                                    <div>{entry.text}</div>
                                    {!entry.final && (
                                        <div className={`mt-1 text-[11px] ${entry.sender === "user" ? "text-blue-100" : "text-slate-400"}`}>
                                            transcribing...
                                        </div>
                                    )}
                                </div>
                            ))}
                            <div ref={transcriptEndRef} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
