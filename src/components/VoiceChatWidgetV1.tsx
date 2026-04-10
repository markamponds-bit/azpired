import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MessageSquare, X, Send } from "lucide-react";
import { Room, RoomEvent, RemoteTrack, Track } from "livekit-client";

export default function VoiceChatWidget() {
    const [open, setOpen] = useState(false);
    const [mode, setMode] = useState<"chat" | "voice">("chat");
    const [isConnected, setIsConnected] = useState(false);
    const [messages, setMessages] = useState<{ text: string; sender: 'user' | 'bot' }[]>([]);
    const [room, setRoom] = useState<Room | null>(null);

    const roomRef = useRef<Room | null>(null);

    const connectToLiveKit = async () => {
        if (roomRef.current) return;

        try {
            const res = await fetch('/api/token');
            if (!res.ok) throw new Error("Token fetch failed");

            const { token } = await res.json();

            const newRoom = new Room();
            const url = import.meta.env.PUBLIC_LIVEKIT_URL;

            await newRoom.connect(url, token);

            // 🎤 enable mic
            await newRoom.localParticipant.setMicrophoneEnabled(true);

            // 🔊 PLAY REMOTE AUDIO (CRITICAL)
            newRoom.on(RoomEvent.TrackSubscribed, (track: RemoteTrack) => {
                if (track.kind === Track.Kind.Audio) {
                    const audioEl = track.attach();
                    audioEl.autoplay = true;
                    document.body.appendChild(audioEl);
                }
            });

            // 💬 receive messages
            newRoom.on(RoomEvent.DataReceived, (payload: Uint8Array) => {
                const text = new TextDecoder().decode(payload);
                setMessages(prev => [...prev, { text, sender: 'bot' }]);
            });

            newRoom.on(RoomEvent.Disconnected, () => {
                setIsConnected(false);
                roomRef.current = null;
                setRoom(null);
            });

            roomRef.current = newRoom;
            setRoom(newRoom);
            setIsConnected(true);

        } catch (err) {
            console.error("LiveKit error:", err);
        }
    };

    const disconnect = async () => {
        if (roomRef.current) {
            await roomRef.current.disconnect();
            roomRef.current = null;
            setRoom(null);
            setIsConnected(false);
        }
    };

    // 🔥 AUTO CONNECT when opening chat
    useEffect(() => {
        if (open && !roomRef.current) {
            connectToLiveKit();
        }
    }, [open]);

    return (
        <div className="fixed bottom-6 right-6 z-50 font-sans">
            <AnimatePresence>
                {!open && (
                    <motion.button
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        onClick={() => setOpen(true)}
                        className="bg-blue-600 text-white rounded-full p-5 shadow-2xl hover:bg-blue-700"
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
                        className="w-[380px] h-[550px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="flex justify-between p-4 bg-slate-900 text-white">
                            <span>{isConnected ? "🟢 Connected" : "⚪ Offline"}</span>
                            <button onClick={() => setOpen(false)}>
                                <X size={20} />
                            </button>
                        </div>

                        {/* Mode */}
                        <div className="flex p-1 bg-gray-100">
                            <button onClick={() => setMode("chat")} className="flex-1">Chat</button>
                            <button onClick={() => setMode("voice")} className="flex-1">Voice</button>
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                            {mode === "chat" ? (
                                <ChatUI
                                    messages={messages}
                                    setMessages={setMessages}
                                    room={room}
                                />
                            ) : (
                                <VoiceUI
                                    isConnected={isConnected}
                                    onConnect={connectToLiveKit}
                                    onDisconnect={disconnect}
                                />
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// 💬 CHAT
function ChatUI({ messages, setMessages, room }: any) {
    const [input, setInput] = useState("");

    const sendMessage = () => {
        if (!input.trim()) return;

        setMessages((prev: any) => [...prev, { text: input, sender: "user" }]);

        if (room) {
            const encoder = new TextEncoder();
            room.localParticipant.publishData(
                encoder.encode(input),
                { reliable: true }
            );
        }

        setInput("");
    };

    return (
        <div className="flex flex-col h-full p-4">
            <div className="flex-1 overflow-y-auto space-y-2">
                {messages.map((m: any, i: number) => (
                    <div key={i} className={m.sender === "user" ? "text-right" : ""}>
                        {m.text}
                    </div>
                ))}
            </div>

            <div className="flex gap-2">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                    className="flex-1 border px-2"
                />
                <button onClick={sendMessage}>
                    <Send size={18} />
                </button>
            </div>
        </div>
    );
}

// 🎤 VOICE
function VoiceUI({ isConnected, onConnect, onDisconnect }: any) {
    return (
        <div className="flex flex-col items-center justify-center h-full gap-6">
            <button
                onClick={isConnected ? onDisconnect : onConnect}
                className={`p-8 rounded-full ${isConnected ? "bg-red-500" : "bg-blue-600"
                    } text-white`}
            >
                <Mic size={32} />
            </button>

            <p>
                {isConnected ? "Listening..." : "Tap to start"}
            </p>
        </div>
    );
}