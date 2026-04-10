import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MessageSquare, X, Send, Download } from "lucide-react";
import { Room, RoomEvent, Track, ConnectionState } from "livekit-client";
import type {
    RemoteParticipant,
    RemoteTrack,
    LocalTrackPublication,
    RemoteTrackPublication,
} from "livekit-client";

export default function VoiceChatWidget() {
    const [open, setOpen] = useState(false);
    const [mode, setMode] = useState<"chat" | "voice">("chat");
    const [isConnected, setIsConnected] = useState(false);
    const [isBusy, setIsBusy] = useState(false);
    const [messages, setMessages] = useState<{ text: string; sender: "user" | "bot" }[]>([]);
    const [isAgentReady, setIsAgentReady] = useState(false);
    const [isUserSpeaking, setIsUserSpeaking] = useState(false);
    const [isAgentSpeaking, setIsAgentSpeaking] = useState(false);
    const [voiceTranscript, setVoiceTranscript] = useState<Array<{ id: string; text: string; sender: "user" | "bot"; final: boolean }>>([]);

    const roomRef = useRef<Room | null>(null);
    const roomNameRef = useRef<string | null>(null);
    const pendingActionRef = useRef<"connecting" | "disconnecting" | null>(null);
    const attachedAudioElementsRef = useRef<Map<string, HTMLAudioElement>>(new Map());

    const resetVoiceState = useCallback(() => {
        setIsAgentReady(false);
        setIsUserSpeaking(false);
        setIsAgentSpeaking(false);
        setVoiceTranscript([]);
    }, []);

    const disconnect = useCallback(async () => {
        if (pendingActionRef.current === "disconnecting") return;

        pendingActionRef.current = "disconnecting";
        setIsBusy(true);
        console.log("[VoiceChatWidget] Initiating hard disconnect...");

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
                    await room.disconnect();
                }
            }
        } finally {
            roomRef.current = null;
            roomNameRef.current = null;
            pendingActionRef.current = null;
            setIsConnected(false);
            setIsBusy(false);
            resetVoiceState();

            const audioElements = document.querySelectorAll("audio[data-lk-track]");
            audioElements.forEach((el) => el.remove());
            attachedAudioElementsRef.current.clear();
        }
    }, [resetVoiceState]);

    const connectToLiveKit = useCallback(async () => {
        if (roomRef.current || pendingActionRef.current) return;

        pendingActionRef.current = "connecting";
        setIsBusy(true);
        resetVoiceState();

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
                console.log("[VoiceChatWidget] Remote participant connected:", participant.identity);
                if (!participant.identity.startsWith("user-")) {
                    setIsAgentReady(true);
                }
            });

            newRoom.on(RoomEvent.ParticipantDisconnected, (participant: RemoteParticipant) => {
                console.log("[VoiceChatWidget] Remote participant disconnected:", participant.identity);
                if (!participant.identity.startsWith("user-")) {
                    setIsAgentReady(false);
                    setIsAgentSpeaking(false);
                }
            });

            newRoom.on(RoomEvent.TrackSubscribed, (track: RemoteTrack, publication: RemoteTrackPublication, participant: RemoteParticipant) => {
                if (track.kind === Track.Kind.Audio) {
                    if (participant.identity.startsWith("user-")) {
                        console.log("[VoiceChatWidget] Ignoring remote user audio track:", participant.identity);
                        return;
                    }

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
                        const entry = {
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
                    }

                    return next.slice(-20);
                });
            });

            newRoom.on(RoomEvent.Disconnected, () => {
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

            roomRef.current = newRoom;
            roomNameRef.current = roomName;
            setIsConnected(true);
        } catch (err) {
            console.error("[VoiceChatWidget] Connection failed:", err);
            const room = roomRef.current;
            roomRef.current = null;
            roomNameRef.current = null;
            if (room && room.state !== ConnectionState.Disconnected) {
                await room.disconnect();
            }
            setIsConnected(false);
        } finally {
            pendingActionRef.current = null;
            setIsBusy(false);
        }
    }, [resetVoiceState]);

    const handleVoiceToggle = useCallback(async () => {
        if (pendingActionRef.current) return;

        if (isConnected || roomRef.current) {
            await disconnect();
            return;
        }

        await connectToLiveKit();
    }, [connectToLiveKit, disconnect, isConnected]);

    useEffect(() => {
        return () => {
            void disconnect();
        };
    }, [disconnect]);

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
                                    isBusy ? "bg-amber-400 animate-pulse" : isAgentReady ? "bg-green-400 animate-pulse" : isConnected ? "bg-blue-400" : "bg-gray-400"
                                }`} />
                                <span className="text-sm font-medium">
                                    {isBusy ? "Connecting..." : isAgentReady ? "Agent Ready" : isConnected ? "Waiting for Agent" : "Offline"}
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
                                <ChatUI messages={messages} setMessages={setMessages} room={roomRef.current} />
                            ) : (
                                <VoiceUI
                                    isConnected={isConnected}
                                    isBusy={isBusy}
                                    isAgentReady={isAgentReady}
                                    isUserSpeaking={isUserSpeaking}
                                    isAgentSpeaking={isAgentSpeaking}
                                    transcript={voiceTranscript}
                                    onToggle={handleVoiceToggle}
                                />
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function ChatUI({ messages, setMessages, room }: any) {
    const [input, setInput] = useState("");
    const sendMessage = () => {
        if (!input.trim()) return;
        setMessages((prev: any) => [...prev, { text: input, sender: "user" }]);
        if (room?.state === ConnectionState.Connected) {
            const encoder = new TextEncoder();
            room.localParticipant.publishData(encoder.encode(input), { reliable: true });
        }
        setInput("");
    };

    return (
        <div className="flex flex-col h-full p-4">
            <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-2">
                {messages.map((m: any, i: number) => (
                    <div key={i} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                        <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.sender === "user" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-800"}`}>
                            {m.text}
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex gap-2">
                <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMessage()} className="flex-1 border border-gray-200 rounded-xl px-4 py-2 outline-none focus:border-blue-500" placeholder="Message..." />
                <button onClick={sendMessage} className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700"><Send size={20} /></button>
            </div>
        </div>
    );
}

function VoiceUI({ isConnected, isBusy, isAgentReady, isUserSpeaking, isAgentSpeaking, transcript, onToggle }: any) {
    const micActive = isUserSpeaking || isAgentSpeaking;
    const transcriptEndRef = useRef<HTMLDivElement | null>(null);
    const hasTranscript = transcript.some((entry: any) => String(entry?.text ?? "").trim().length > 0);
    const statusText = isBusy
        ? "Connecting to voice agent..."
        : isAgentSpeaking
            ? "Agent is speaking"
            : isUserSpeaking
                ? "Listening to you..."
                : isAgentReady
                    ? "Agent ready"
                    : isConnected
                        ? "Joining agent..."
                        : "Tap to start";

    useEffect(() => {
        if (!transcript.length) return;

        transcriptEndRef.current?.scrollIntoView({
            behavior: transcript.length > 1 ? "smooth" : "auto",
            block: "end",
        });
    }, [transcript]);

    const downloadTranscript = useCallback(() => {
        if (!hasTranscript) return;

        const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
        const content = transcript
            .filter((entry: any) => String(entry?.text ?? "").trim().length > 0)
            .map((entry: any) => `${entry.sender === "user" ? "Customer" : "Agent"}: ${entry.text}`)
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
    }, [hasTranscript, transcript]);

    return (
        <div className="flex h-full min-h-0 flex-col gap-4 p-4 sm:gap-5 sm:p-6">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-5 text-center sm:px-5 sm:py-6">
                <div className="relative mx-auto mb-4 flex h-28 w-28 items-center justify-center sm:mb-5 sm:h-36 sm:w-36">
                    {isConnected && (
                        <>
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0.2 }}
                                animate={{ scale: micActive ? 1.7 : 1.3, opacity: micActive ? 0 : 0.12 }}
                                transition={{ repeat: Infinity, duration: micActive ? 0.75 : 1.6, ease: "easeOut" }}
                                className={`absolute inset-0 rounded-full ${isAgentSpeaking ? "bg-emerald-300" : "bg-blue-300"}`}
                            />
                            <motion.div
                                initial={{ scale: 0.95, opacity: 0.25 }}
                                animate={{ scale: micActive ? 1.35 : 1.12, opacity: micActive ? 0.12 : 0.2 }}
                                transition={{ repeat: Infinity, duration: micActive ? 0.55 : 1.3, ease: "easeInOut" }}
                                className={`absolute inset-3 rounded-full ${isUserSpeaking ? "bg-sky-300" : "bg-slate-200"}`}
                            />
                        </>
                    )}
                    <motion.button
                        onClick={() => void onToggle()}
                        disabled={isBusy}
                        animate={{
                            scale: micActive ? [1, 1.08, 0.98, 1] : 1,
                        }}
                        transition={{
                            repeat: micActive ? Infinity : 0,
                            duration: 0.65,
                            ease: "easeInOut",
                        }}
                        className={`relative z-10 rounded-full shadow-xl ${isConnected ? "bg-red-500" : "bg-blue-600"} p-7 text-white disabled:cursor-not-allowed disabled:opacity-60 sm:p-10`}
                    >
                        <Mic size={32} fill={isConnected ? "currentColor" : "none"} className="sm:h-10 sm:w-10" />
                    </motion.button>
                </div>
                <p className="text-base font-semibold text-slate-800 sm:text-lg">{statusText}</p>
                <p className="mt-2 text-xs text-slate-500 sm:text-sm">
                    {isAgentReady ? "You can start speaking when you're ready." : "We'll show when the agent is fully joined."}
                </p>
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
                    {!hasTranscript ? (
                        <p className="text-sm leading-6 text-slate-400">
                            Transcript will appear here once you or the agent starts speaking.
                        </p>
                    ) : (
                        <div className="flex min-h-full flex-col gap-3">
                            {transcript.map((entry: any) => (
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
