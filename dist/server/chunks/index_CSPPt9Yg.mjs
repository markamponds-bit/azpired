import { c as createComponent } from './astro-component_Dm-_L5-5.mjs';
import 'piccolore';
import { m as maybeRenderHead, r as renderTemplate, u as unescapeHTML, n as renderComponent, o as renderSlot, p as renderHead, g as addAttribute } from './server_DLRvzDyk.mjs';
import 'clsx';
import { jsxs, jsx, Fragment } from 'react/jsx-runtime';
import { useState, useRef, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquare, X, Download, Loader2, Send, Mic, PhoneOff } from 'lucide-react';
import { ConnectionState, Room, RoomEvent, Track, createLocalAudioTrack } from 'livekit-client';

const entity = {"description":"AZPIRED is a premier BPO provider specializing in high-complexity Technical Support (L1-L3) and Omnichannel Customer Experience for global enterprises."};
const infrastructure = {"power":"Dual-grid utility feeds + N+1 UPS + 72h Diesel Backup","connectivity":"Multi-homed 1Gbps Fiber (PLDT, Globe, Eastern)","security":"Biometric Access, 24/7 CCTV, PCI-DSS & ISO 27001-Ready","uptime_target":"99.9%","hubs":[{"name":"Cebu City","role":"HQ & Technical Hub"},{"name":"Cagayan de Oro","role":"Disaster Recovery Hub"}]};
const homepageData = {
  entity,
  infrastructure};

const $$Navigation = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<nav class="fixed w-full z-50 top-0 left-0 border-b border-slate-200 bg-white/90 backdrop-blur-md"> <div class="container mx-auto px-6 h-20 flex items-center justify-between"> <a href="/" class="flex items-center gap-3"> <img src="/Logo.svg" alt="AZPIRED" class="h-10 w-auto"> </a> <div class="hidden md:flex items-center gap-8"> <a href="#infrastructure" class="text-xs font-mono text-slate-500 hover:text-slate-900 uppercase tracking-widest">Infrastructure</a> <a href="#services" class="text-xs font-mono text-slate-500 hover:text-slate-900 uppercase tracking-widest">Services</a> <a href="/contact" class="bg-slate-900 text-white px-5 py-2 rounded text-xs font-bold uppercase tracking-tighter hover:bg-azpired-gold transition-all">
Contact Tech Ops
</a> </div> </div> </nav>`;
}, "C:/Users/mjsto/Projects/azpired/src/components/Navigation.astro", void 0);

const faqs = [
	{
		id: "faq_01",
		question: "How does AZPIRED use AI in customer support operations?",
		answer: "AZPIRED uses AI to assist routing, agent workflows, quality monitoring, and support operations while keeping trained teams responsible for service quality, customer outcomes, and escalation handling."
	},
	{
		id: "faq_02",
		question: "Does AZPIRED provide human-in-the-loop AI support?",
		answer: "Yes. AZPIRED combines AI-assisted workflows with human oversight so enterprises can improve speed and efficiency without losing judgment, quality control, or escalation depth."
	},
	{
		id: "faq_03",
		question: "What kinds of technical support does AZPIRED handle?",
		answer: "AZPIRED supports Level 1 through Level 3 technical support, from account and workflow troubleshooting to platform support, escalation-heavy issue resolution, and advanced enterprise support operations."
	},
	{
		id: "faq_04",
		question: "Is AZPIRED a fit for regulated or security-sensitive support environments?",
		answer: "Yes. AZPIRED operates from secure facilities in Cebu City and Cagayan de Oro with compliance-ready environments, controlled access, continuity planning, and infrastructure designed for enterprise and data-sensitive programs."
	},
	{
		id: "faq_05",
		question: "Does AZPIRED offer seat leasing and offshore delivery in the Philippines?",
		answer: "Yes. AZPIRED offers seat leasing, client-managed workspace, and offshore delivery support in Cebu City and Cagayan de Oro for companies building secure, always-on operations in the Philippines."
	}
];

const company = {"name":"AZPIRED","headline":"Human-Led, AI-Enabled Support Built to Scale.","subheadline":"AZPIRED helps enterprises modernize technical support, customer operations, call center services, and offshore delivery with AI-assisted workflows, human-led quality control, and secure hubs in Cebu City and Cagayan de Oro.","supportLine":"Built for complex support environments, regulated programs, and 24/7 service continuity.","phone":"+1 805 708 5656","phoneHref":"tel:+18057085656"};
const heroTrustBullets = ["AI-assisted support workflows","L1-L3 technical support","PCI-DSS / HIPAA-ready environments","Cebu + CDO delivery hubs"];
const ctas = {"primary":{"label":"Request a Consultation","link":"/contact"},"secondary":{"label":"Check Seat Availability","link":"/contact"}};
const whyChoose = [{"title":"AI-enabled, human-governed operations","text":"AZPIRED uses AI to accelerate routing, agent assistance, QA, and support workflows while keeping experienced teams responsible for service quality, judgment, and escalation handling."},{"title":"Built for escalation-heavy support environments","text":"We support programs that go beyond scripted customer service, including L1-L3 technical support, exception handling, and operations that require deeper troubleshooting depth."},{"title":"Secure infrastructure for modern CX delivery","text":"Our operating model combines resilient infrastructure, controlled access, continuity planning, and compliance-ready environments for enterprise and data-sensitive programs."},{"title":"Flexible operating models","text":"AZPIRED supports managed teams, hybrid support models, and seat leasing for companies that want to scale offshore operations without losing control of quality or workflow design."}];
const finalCta = {"headline":"Talk to AZPIRED","text":"If you are evaluating AI-enabled technical support outsourcing, customer operations, or seat leasing in the Philippines, AZPIRED can help you design the right operating model."};
const site = {
  company,
  heroTrustBullets,
  ctas,
  whyChoose,
  finalCta,
};

const services = [
	{
		slug: "technical-support-outsourcing",
		title: "Technical Support Outsourcing",
		summary: "L1-L3 support for SaaS, platform, and enterprise workflows using AI-assisted operations, human escalation depth, and continuity built for complex environments."
	},
	{
		slug: "customer-service-outsourcing",
		title: "Customer Service Outsourcing",
		summary: "Inbound, outbound, and omnichannel customer support combining automation, agent copilots, and human-led service quality."
	},
	{
		slug: "call-center-services",
		title: "Call Center Services",
		summary: "Professional contact center operations for high-volume and business-critical programs that need AI-enabled efficiency, reliability, and operational control."
	},
	{
		slug: "seat-leasing-philippines",
		title: "Seat Leasing Philippines",
		summary: "Secure, ready-to-use office space for client-managed teams in Cebu City and Cagayan de Oro with infrastructure built for always-on support operations."
	}
];

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(cooked.slice()) }));
var _a$1, _b;
const $$SEOStructure = createComponent(($$result, $$props, $$slots) => {
  const { entity } = homepageData;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": site.company.name,
    "description": entity.description,
    "url": "https://azpired.com",
    "telephone": site.company.phone,
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": site.company.phone,
        "contactType": "sales",
        "areaServed": ["US", "AU", "EU", "PH"],
        "availableLanguage": ["English"]
      }
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Cebu City",
      "addressCountry": "PH"
    }
  };
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": site.company.name,
    "url": "https://azpired.com"
  };
  const serviceSchema = services.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": service.title,
    "name": service.title,
    "description": service.summary,
    "provider": {
      "@type": "Organization",
      "name": site.company.name,
      "url": "https://azpired.com"
    },
    "areaServed": [
      {
        "@type": "Country",
        "name": "United States"
      },
      {
        "@type": "Country",
        "name": "Australia"
      },
      {
        "@type": "Place",
        "name": "Europe"
      }
    ],
    "url": `https://azpired.com/services/${service.slug}`
  }));
  return renderTemplate(_b || (_b = __template$1(['<script type="application/ld+json">', '<\/script> <script type="application/ld+json">', '<\/script> <script type="application/ld+json">', "<\/script> ", ""])), unescapeHTML(JSON.stringify(orgSchema)), unescapeHTML(JSON.stringify(websiteSchema)), unescapeHTML(JSON.stringify(faqSchema)), serviceSchema.map((service) => renderTemplate(_a$1 || (_a$1 = __template$1(['<script type="application/ld+json">', "<\/script>"])), unescapeHTML(JSON.stringify(service)))));
}, "C:/Users/mjsto/Projects/azpired/src/components/SEOStructure.astro", void 0);

const initialMessages = [
  {
    id: "welcome",
    text: "Hi, I'm Azpired's assistant. You can type here or switch to voice whenever you like.",
    sender: "bot"
  }
];
function createMessage(text, sender, id) {
  return {
    id: id ?? `${sender}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    text,
    sender
  };
}
function VoiceChatWidget() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("chat");
  const [isConnected, setIsConnected] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const [error, setError] = useState(null);
  const [isAgentReady, setIsAgentReady] = useState(false);
  const [isUserSpeaking, setIsUserSpeaking] = useState(false);
  const [isAgentSpeaking, setIsAgentSpeaking] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState([]);
  const roomRef = useRef(null);
  const pendingActionRef = useRef(null);
  const attachedAudioElementsRef = useRef(/* @__PURE__ */ new Map());
  const transcriptCommittedIdsRef = useRef(/* @__PURE__ */ new Set());
  const logDebug = useCallback((message, extra) => {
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
      roomState: roomRef.current?.state
    });
    try {
      const room = roomRef.current;
      if (room) {
        if (room.localParticipant) {
          try {
            await room.localParticipant.setMicrophoneEnabled(false);
          } catch (error2) {
            console.warn("[VoiceChatWidget] Failed to disable microphone cleanly:", error2);
          }
        }
        if (room.localParticipant) {
          const publications = Array.from(room.localParticipant.trackPublications.values());
          for (const publication of publications) {
            if (!publication.track) continue;
            console.log(`[VoiceChatWidget] Stopping track: ${publication.track.kind}`);
            await room.localParticipant.unpublishTrack(publication.track, true);
            publication.track.stop();
          }
        }
        if (room.state !== ConnectionState.Disconnected) {
          logDebug("disconnecting room", {
            state: room.state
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
  const commitTranscriptToMessages = useCallback((entry) => {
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
      const url = "wss://agent-bot-ydqgl6gc.livekit.cloud";
      const newRoom = new Room({
        adaptiveStream: true,
        dynacast: true
      });
      newRoom.on(RoomEvent.ParticipantConnected, (participant) => {
        logDebug("participant connected", {
          identity: participant.identity
        });
        if (!participant.identity.startsWith("user-")) {
          setIsAgentReady(true);
        }
      });
      newRoom.on(RoomEvent.ParticipantDisconnected, (participant) => {
        logDebug("participant disconnected", {
          identity: participant.identity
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
          trackSid: publication.trackSid
        });
      });
      newRoom.on(RoomEvent.LocalTrackUnpublished, (publication) => {
        logDebug("local track unpublished", {
          kind: publication.track?.kind,
          source: publication.source,
          trackSid: publication.trackSid
        });
      });
      newRoom.on(RoomEvent.TrackSubscribed, (track, publication, participant) => {
        if (track.kind === Track.Kind.Audio) {
          if (participant.identity.startsWith("user-")) {
            return;
          }
          logDebug("remote audio track subscribed", {
            participant: participant.identity,
            trackSid: publication.trackSid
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
      newRoom.on(RoomEvent.TrackUnsubscribed, (track, publication) => {
        if (track.kind === Track.Kind.Audio) {
          logDebug("remote audio track unsubscribed", {
            trackSid: publication.trackSid
          });
          track.detach().forEach((element) => element.remove());
          const audioEl = attachedAudioElementsRef.current.get(publication.trackSid);
          if (audioEl) {
            audioEl.remove();
            attachedAudioElementsRef.current.delete(publication.trackSid);
          }
        }
      });
      newRoom.on(RoomEvent.ActiveSpeakersChanged, (speakers) => {
        const localIdentity = newRoom.localParticipant.identity;
        const userSpeaking = speakers.some((speaker) => speaker.identity === localIdentity);
        const agentSpeaking = speakers.some((speaker) => speaker.identity && speaker.identity !== localIdentity && !speaker.identity.startsWith("user-"));
        setIsUserSpeaking(userSpeaking);
        setIsAgentSpeaking(agentSpeaking);
      });
      newRoom.on(RoomEvent.TranscriptionReceived, (segments, participant) => {
        const sender = participant && !participant.identity.startsWith("user-") ? "bot" : "user";
        setVoiceTranscript((prev) => {
          const next = [...prev];
          for (const segment of segments) {
            if (!segment?.text?.trim()) continue;
            const id = String(segment.id ?? `${sender}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);
            const index = next.findIndex((entry2) => entry2.id === id);
            const entry = {
              id,
              text: String(segment.text),
              sender,
              final: Boolean(segment.final)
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
          roomState: newRoom.state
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
        hasPublishedMic
      });
      if (!hasPublishedMic) {
        logDebug("no published mic track detected after setMicrophoneEnabled, creating one explicitly");
        const localAudioTrack = await createLocalAudioTrack();
        await newRoom.localParticipant.publishTrack(localAudioTrack);
      }
      logDebug("room connected and microphone enabled", {
        roomName,
        localIdentity: newRoom.localParticipant.identity,
        publicationCount: newRoom.localParticipant.trackPublications.size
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
        visibilityState: document.visibilityState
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
  return /* @__PURE__ */ jsxs("div", { className: "fixed bottom-6 right-6 z-50 font-sans", children: [
    /* @__PURE__ */ jsx(AnimatePresence, { children: !open && /* @__PURE__ */ jsx(
      motion.button,
      {
        initial: { scale: 0 },
        animate: { scale: 1 },
        exit: { scale: 0 },
        onClick: () => setOpen(true),
        className: "bg-blue-600 text-white rounded-full p-5 shadow-2xl hover:bg-blue-700 transition-colors",
        children: /* @__PURE__ */ jsx(MessageSquare, { size: 28 })
      }
    ) }),
    /* @__PURE__ */ jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 50 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 50 },
        className: "w-[min(94vw,28rem)] h-[min(86vh,48rem)] sm:w-[26rem] sm:h-[40rem] lg:w-[30rem] lg:h-[44rem] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center p-4 bg-slate-900 text-white", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx("div", { className: `w-2 h-2 rounded-full ${isBusy ? "bg-amber-400 animate-pulse" : isConnected ? isAgentReady ? "bg-green-400 animate-pulse" : "bg-blue-400" : "bg-green-400"}` }),
              /* @__PURE__ */ jsx("span", { className: "text-sm font-medium", children: isBusy ? "Connecting..." : isConnected ? isAgentReady ? "Voice Live" : "Joining Voice" : isSending ? "Gemini Replying" : "Chat Ready" })
            ] }),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => {
                  void disconnect();
                  setOpen(false);
                },
                className: "hover:bg-slate-800 p-1 rounded transition-colors",
                children: /* @__PURE__ */ jsx(X, { size: 20 })
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex p-1 bg-gray-100 m-2 rounded-lg", children: [
            /* @__PURE__ */ jsx("button", { onClick: () => setMode("chat"), className: `flex-1 py-1.5 text-sm font-medium rounded-md ${mode === "chat" ? "bg-white shadow text-blue-600" : "text-gray-500"}`, children: "Chat" }),
            /* @__PURE__ */ jsx("button", { onClick: () => setMode("voice"), className: `flex-1 py-1.5 text-sm font-medium rounded-md ${mode === "voice" ? "bg-white shadow text-blue-600" : "text-gray-500"}`, children: "Voice" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "flex-1 overflow-hidden relative", children: mode === "chat" ? /* @__PURE__ */ jsx(
            ChatUI,
            {
              messages,
              input,
              error,
              isSending,
              onInputChange: setInput,
              onSend: async () => {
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
                      "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ messages: nextMessages })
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
                  const message = sendError instanceof Error ? sendError.message : "Something went wrong.";
                  setError(message);
                  setMessages((prev) => [
                    ...prev,
                    createMessage(
                      "I hit a problem replying just now. Please try again in a moment.",
                      "bot"
                    )
                  ]);
                } finally {
                  setIsSending(false);
                }
              }
            },
            `chat-${mode}-${messages.length}-${voiceTranscript.length}`
          ) : /* @__PURE__ */ jsx(
            VoiceUI,
            {
              messages,
              isConnected,
              isBusy,
              isAgentReady,
              isUserSpeaking,
              isAgentSpeaking,
              transcript: voiceTranscript,
              error,
              onConnect: () => void connectToLiveKit(),
              onDisconnect: () => void disconnect()
            }
          ) })
        ]
      }
    ) })
  ] });
}
function ChatUI({ messages, input, error, isSending, onInputChange, onSend }) {
  const endRef = useRef(null);
  const hasMessages = messages.some((message) => String(message.text ?? "").trim().length > 0);
  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: messages.length > 1 ? "smooth" : "auto",
      block: "end"
    });
  }, [messages, isSending]);
  const downloadTranscript = useCallback(() => {
    if (!hasMessages) return;
    const timestamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
    const content = messages.filter((message) => String(message.text ?? "").trim().length > 0).map((message) => `${message.sender === "user" ? "Customer" : "Agent"}: ${message.text}`).join("\n\n");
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
  return /* @__PURE__ */ jsxs("div", { className: "flex h-full min-h-0 flex-col p-4", children: [
    /* @__PURE__ */ jsx("div", { className: "mb-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600", children: /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ jsx("p", { children: "Type here for Gemini chat. Switch to Voice for the LiveKit audio session. Final voice transcripts also show up in this shared conversation." }),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: downloadTranscript,
          disabled: !hasMessages,
          className: `inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${hasMessages ? "border border-blue-200 bg-blue-50 text-blue-700 hover:border-blue-300 hover:bg-blue-100" : "border border-slate-200 bg-slate-100 text-slate-400"}`,
          children: [
            /* @__PURE__ */ jsx(Download, { size: 14 }),
            "Download"
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "flex-1 overflow-y-auto space-y-3 pr-2", children: [
      messages.map((message) => /* @__PURE__ */ jsx(
        "div",
        {
          className: `flex ${message.sender === "user" ? "justify-end" : "justify-start"}`,
          children: /* @__PURE__ */ jsx(
            "div",
            {
              className: `max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${message.sender === "user" ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-800"}`,
              children: message.text
            }
          )
        },
        message.id
      )),
      isSending && /* @__PURE__ */ jsx("div", { className: "flex justify-start", children: /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-600", children: [
        /* @__PURE__ */ jsx(Loader2, { size: 16, className: "animate-spin" }),
        "Gemini is replying..."
      ] }) }),
      /* @__PURE__ */ jsx("div", { ref: endRef })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-4 space-y-3", children: [
      error && /* @__PURE__ */ jsx("div", { className: "rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700", children: error }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsx(
          "textarea",
          {
            value: input,
            onChange: (event) => onInputChange(event.target.value),
            onKeyDown: (event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                void onSend();
              }
            },
            rows: 2,
            className: "min-h-[56px] flex-1 resize-none rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500",
            placeholder: "Ask a question..."
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => void onSend(),
            disabled: !input.trim() || isSending,
            className: `self-end rounded-2xl p-3 transition-colors ${input.trim() && !isSending ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-slate-200 text-slate-400"}`,
            children: /* @__PURE__ */ jsx(Send, { size: 20 })
          }
        )
      ] })
    ] })
  ] });
}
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
  onDisconnect
}) {
  const micActive = isUserSpeaking || isAgentSpeaking;
  const transcriptEndRef = useRef(null);
  const pendingTranscriptEntries = transcript.filter(
    (entry) => !entry.final && String(entry.text ?? "").trim().length > 0
  );
  const transcriptEntries = [
    ...messages.filter((message) => String(message.text ?? "").trim().length > 0).map((message) => ({
      id: message.id,
      text: message.text,
      sender: message.sender,
      final: true
    })),
    ...pendingTranscriptEntries
  ];
  const hasTranscript = transcriptEntries.length > 0;
  const statusText = isBusy ? "Connecting to voice agent..." : isAgentSpeaking ? "Agent is speaking" : isUserSpeaking ? "Listening to you..." : isAgentReady ? "Voice session live" : isConnected ? "Joining voice session..." : "Voice is ready when you are";
  useEffect(() => {
    if (!transcriptEntries.length) return;
    transcriptEndRef.current?.scrollIntoView({
      behavior: transcriptEntries.length > 1 ? "smooth" : "auto",
      block: "end"
    });
  }, [transcriptEntries]);
  const downloadTranscript = useCallback(() => {
    if (!hasTranscript) return;
    const timestamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
    const content = transcriptEntries.filter((entry) => String(entry.text ?? "").trim().length > 0).map((entry) => `${entry.sender === "user" ? "Customer" : "Agent"}: ${entry.text}`).join("\n\n");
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
  return /* @__PURE__ */ jsxs("div", { className: "flex h-full min-h-0 flex-col gap-4 p-4 sm:gap-5 sm:p-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "rounded-3xl border border-slate-200 bg-slate-50 px-4 py-5 text-center sm:px-5 sm:py-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "relative mx-auto mb-4 flex h-28 w-28 items-center justify-center sm:mb-5 sm:h-36 sm:w-36", children: [
        isConnected && /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(
            motion.div,
            {
              initial: { scale: 0.9, opacity: 0.2 },
              animate: { scale: micActive ? 1.7 : 1.25, opacity: micActive ? 0 : 0.14 },
              transition: { repeat: Infinity, duration: micActive ? 0.75 : 1.5, ease: "easeOut" },
              className: `absolute inset-0 rounded-full ${isAgentSpeaking ? "bg-emerald-300" : "bg-blue-300"}`
            }
          ),
          /* @__PURE__ */ jsx(
            motion.div,
            {
              initial: { scale: 0.95, opacity: 0.25 },
              animate: { scale: micActive ? 1.35 : 1.08, opacity: micActive ? 0.1 : 0.2 },
              transition: { repeat: Infinity, duration: micActive ? 0.55 : 1.2, ease: "easeInOut" },
              className: `absolute inset-3 rounded-full ${isUserSpeaking ? "bg-sky-300" : "bg-slate-200"}`
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: `relative z-10 flex h-24 w-24 items-center justify-center rounded-full shadow-xl sm:h-28 sm:w-28 ${isConnected ? "bg-emerald-500 text-white" : "bg-blue-600 text-white"}`, children: /* @__PURE__ */ jsx(Mic, { size: 34 }) })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-base font-semibold text-slate-800 sm:text-lg", children: statusText }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-xs text-slate-500 sm:text-sm", children: isConnected ? "The mic stays live during the call, so you do not need to keep tapping it. Speaking over the assistant should be handled by the voice agent if barge-in is enabled server-side." : "Start a LiveKit voice session for better mobile audio and more natural speech playback." }),
      /* @__PURE__ */ jsx("div", { className: "mt-5 flex justify-center", children: !isConnected ? /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: onConnect,
          disabled: isBusy,
          className: "inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60",
          children: [
            /* @__PURE__ */ jsx(Mic, { size: 18 }),
            "Start Voice Session"
          ]
        }
      ) : /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: onDisconnect,
          disabled: isBusy,
          className: "inline-flex items-center gap-2 rounded-full bg-red-500 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60",
          children: [
            /* @__PURE__ */ jsx(PhoneOff, { size: 18 }),
            "End Voice Session"
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3", children: [
        /* @__PURE__ */ jsx("p", { className: "text-sm font-semibold text-slate-700", children: "Live Transcript" }),
        /* @__PURE__ */ jsxs(
          "button",
          {
            onClick: downloadTranscript,
            disabled: !hasTranscript,
            className: `inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${hasTranscript ? "border border-blue-200 bg-blue-50 text-blue-700 hover:border-blue-300 hover:bg-blue-100" : "border border-slate-200 bg-slate-100 text-slate-400"}`,
            children: [
              /* @__PURE__ */ jsx(Download, { size: 14 }),
              "Download"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1 min-h-0 overflow-y-auto px-3 py-3 sm:px-4 sm:py-4", children: [
        error && /* @__PURE__ */ jsx("div", { className: "mb-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700", children: error }),
        !hasTranscript ? /* @__PURE__ */ jsx("p", { className: "text-sm leading-6 text-slate-400", children: "Transcript will appear here once you or the agent starts speaking." }) : /* @__PURE__ */ jsxs("div", { className: "flex min-h-full flex-col gap-3", children: [
          transcriptEntries.map((entry) => /* @__PURE__ */ jsxs(
            "div",
            {
              className: `max-w-[92%] rounded-2xl px-3 py-2.5 text-sm leading-6 sm:max-w-[90%] sm:px-4 sm:py-3 ${entry.sender === "user" ? "self-end bg-blue-600 text-white" : "self-start bg-slate-100 text-slate-800"}`,
              children: [
                /* @__PURE__ */ jsx("div", { className: `mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${entry.sender === "user" ? "text-blue-100" : "text-slate-400"}`, children: entry.sender === "user" ? "Customer" : "Agent" }),
                /* @__PURE__ */ jsx("div", { children: entry.text }),
                !entry.final && /* @__PURE__ */ jsx("div", { className: `mt-1 text-[11px] ${entry.sender === "user" ? "text-blue-100" : "text-slate-400"}`, children: "transcribing..." })
              ]
            },
            entry.id
          )),
          /* @__PURE__ */ jsx("div", { ref: transcriptEndRef })
        ] })
      ] })
    ] })
  ] });
}

const $$MultimodalWidget = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$MultimodalWidget;
  return renderTemplate`${maybeRenderHead()}<div class="multimodal-widget-root"> ${renderComponent($$result, "VoiceChatWidget", VoiceChatWidget, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/mjsto/Projects/azpired/src/components/VoiceChatWidget.tsx", "client:component-export": "default" })} </div>`;
}, "C:/Users/mjsto/Projects/azpired/src/components/MultimodalWidget.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$props, $$slots);
  Astro2.self = $$Layout;
  const { title = "AZPIRED | BPO Infrastructure & 24/7 Technical Support" } = Astro2.props;
  return renderTemplate(_a || (_a = __template(['<html lang="en" class="scroll-smooth"> <head><meta charset="UTF-8"><meta name="description" content="Scalable BPO Infrastructure specializing in high-complexity Technical Support (L1-L3)."><meta name="viewport" content="width=device-width"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><title>', "</title>", '<script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"><\/script>', '</head> <body class="bg-slate-50 text-slate-900 antialiased body-selection"> ', ' <main class="pt-20"> ', ' </main> <footer class="bg-white border-t border-slate-200 py-12"> <div class="container mx-auto px-6 text-center"> <p class="text-slate-400 text-xs font-mono uppercase tracking-widest">\n&copy; ', " AZPIRED. Global Operations. All Rights Reserved.\n</p> </div> </footer> ", "</body></html>"])), title, renderComponent($$result, "SEOStructure", $$SEOStructure, {}), renderHead(), renderComponent($$result, "Navigation", $$Navigation, {}), renderSlot($$result, $$slots["default"]), (/* @__PURE__ */ new Date()).getFullYear(), renderComponent($$result, "MultimodalWidget", $$MultimodalWidget, {}));
}, "C:/Users/mjsto/Projects/azpired/src/layouts/Layout.astro", void 0);

const $$Hero = createComponent(($$result, $$props, $$slots) => {
  const { infrastructure } = homepageData;
  return renderTemplate`${maybeRenderHead()}<section class="relative bg-slate-50 text-slate-900 overflow-hidden py-16 lg:py-24 border-b border-slate-200"> <div class="absolute inset-0 opacity-40 pointer-events-none" style="background-image: radial-gradient(#cbd5e1 1px, transparent 1px); background-size: 40px 40px;"></div> <div class="container mx-auto px-6 relative z-10"> <div class="flex flex-col lg:flex-row items-center gap-12"> <div class="lg:w-3/5 space-y-8"> <div class="inline-flex items-center space-x-2 bg-azpired-gold/10 border border-azpired-gold/20 px-3 py-1 rounded-full"> <span class="relative flex h-2 w-2"> <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-azpired-gold opacity-75"></span> <span class="relative inline-flex rounded-full h-2 w-2 bg-azpired-gold"></span> </span> <span class="text-xs font-mono text-azpired-gold uppercase tracking-widest font-bold">
Operational: 24/7/365
</span> </div> <h1 class="text-4xl lg:text-6xl font-bold tracking-tight leading-[1.02] text-slate-900 max-w-4xl"> ${site.company.headline} </h1> <p class="text-lg lg:text-xl text-slate-600 max-w-3xl leading-relaxed"> ${site.company.subheadline} <span class="text-slate-900 font-medium"> ${site.company.supportLine}</span> </p> <div class="flex flex-wrap gap-2"> ${site.heroTrustBullets.map((service) => renderTemplate`<span class="text-[10px] font-bold uppercase tracking-wider bg-white px-2 py-1 rounded text-slate-600 border border-slate-200 shadow-sm"> ${service} </span>`)} </div> <div class="flex flex-wrap gap-4 pt-2"> <a${addAttribute(site.ctas.primary.link, "href")} class="bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-8 rounded-lg transition-all shadow-lg shadow-slate-900/10"> ${site.ctas.primary.label} </a> <a${addAttribute(site.company.phoneHref, "href")} class="bg-white hover:bg-slate-50 text-slate-900 font-semibold py-4 px-8 rounded-lg border border-slate-200 transition-all"> ${site.company.phone} </a> </div> </div> <div class="lg:w-2/5 w-full"> <div class="bg-white border border-slate-200 p-8 rounded-2xl shadow-xl shadow-slate-200/50"> <h3 class="text-sm font-mono text-slate-400 uppercase mb-6 tracking-widest border-b border-slate-100 pb-2 font-bold">
System Architecture Status
</h3> <div class="space-y-6"> <div class="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950"> <img src="/images/home/hero-azpired-main.jpg" alt="AZPIRED enterprise support and operations hero image" class="h-56 w-full object-cover" loading="eager"> </div> <div class="flex justify-between items-end border-b border-slate-100 pb-4"> <div> <p class="text-[10px] text-slate-400 mb-1 uppercase font-bold">Network Reliability</p> <p class="text-3xl font-bold font-mono text-slate-900">${infrastructure.uptime_target} </p> </div> <div class="text-right"> <p class="text-[10px] text-slate-400 mb-1 uppercase font-bold">Standard</p> <p class="text-sm font-semibold text-slate-500 italic">N+1 Concurrent</p> </div> </div> <div> <p class="text-[10px] text-slate-400 mb-3 uppercase tracking-wider font-bold">Verified
                                Global Hubs</p> <div class="grid grid-cols-2 gap-3"> <div class="bg-slate-50 p-3 rounded border border-slate-200"> <p class="text-xs font-bold text-slate-900 uppercase">${infrastructure.hubs[0].name} </p> <p class="text-[9px] text-slate-500 uppercase font-medium">HQ & Technical Hub</p> </div> <div class="bg-slate-50 p-3 rounded border border-slate-200"> <p class="text-xs font-bold text-slate-900 uppercase">${infrastructure.hubs[1].name} </p> <p class="text-[9px] text-slate-500 uppercase font-medium">Disaster Recovery</p> </div> </div> </div> <div class="flex justify-between items-center pt-4 opacity-60"> <span class="text-[9px] border border-slate-200 px-2 py-1 rounded tracking-tighter bg-slate-50 font-mono text-slate-600 font-bold">PCI-DSS</span> <span class="text-[9px] border border-slate-200 px-2 py-1 rounded tracking-tighter bg-slate-50 font-mono text-slate-600 font-bold">ISO
                                27001</span> <span class="text-[9px] border border-slate-200 px-2 py-1 rounded tracking-tighter bg-slate-50 font-mono text-slate-600 font-bold">HIPAA-READY</span> </div> </div> </div> </div> </div> </div> </section>`;
}, "C:/Users/mjsto/Projects/azpired/src/components/Hero.astro", void 0);

const $$ServicesOverview = createComponent(($$result, $$props, $$slots) => {
  const serviceImages = {
    "technical-support-outsourcing": {
      src: "/images/home/services-technical-support.png",
      alt: "AZPIRED technical support team collaborating on complex customer issues"
    }
  };
  return renderTemplate`${maybeRenderHead()}<section class="py-24 bg-white border-t border-slate-100"> <div class="container mx-auto px-6"> <div class="max-w-3xl mb-14"> <h2 class="text-xs font-mono text-azpired-gold uppercase tracking-widest mb-4 font-bold">Core Services</h2> <h3 class="text-4xl font-bold text-slate-900 mb-4">What AZPIRED Does</h3> <p class="text-lg text-slate-600 leading-relaxed">
AZPIRED provides managed BPO services, technical support outsourcing, omnichannel customer service,
        and flexible office workspaces for companies that need reliable offshore execution.
</p> </div> <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-4"> ${services.map((service) => renderTemplate`<article class="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition-colors hover:border-azpired-gold/40"> ${serviceImages[service.slug] && renderTemplate`<div class="aspect-[4/3] overflow-hidden border-b border-slate-200 bg-slate-200"> <img${addAttribute(serviceImages[service.slug].src, "src")}${addAttribute(serviceImages[service.slug].alt, "alt")} class="h-full w-full object-cover" loading="lazy"> </div>`} <div class="p-6"> <h4 class="text-xl font-semibold text-slate-900 mb-3">${service.title}</h4> <p class="text-slate-600 leading-relaxed mb-5">${service.summary}</p> <a${addAttribute(`/services/${service.slug}`, "href")} class="text-sm font-semibold text-slate-900 hover:text-azpired-gold transition-colors">
Explore Service
</a> </div> </article>`)} </div> </div> </section>`;
}, "C:/Users/mjsto/Projects/azpired/src/components/ServicesOverview.astro", void 0);

const $$WhyChoose = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section class="py-24 bg-slate-50 border-t border-slate-200"> <div class="container mx-auto px-6"> <div class="max-w-3xl mb-14"> <h2 class="text-xs font-mono text-azpired-gold uppercase tracking-widest mb-4 font-bold">Why AZPIRED</h2> <h3 class="text-4xl font-bold text-slate-900 mb-4">Why Companies Choose AZPIRED</h3> <p class="text-lg text-slate-600 leading-relaxed">
Companies choose AZPIRED when they need more than basic outsourcing. We help modernize support operations with
        AI-enabled workflows, resilient infrastructure, and experienced teams built for long-term performance.
</p> </div> <div class="grid gap-6 md:grid-cols-2"> ${site.whyChoose.map((item) => renderTemplate`<article class="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"> <h4 class="text-xl font-semibold text-slate-900 mb-3">${item.title}</h4> <p class="text-slate-600 leading-relaxed">${item.text}</p> </article>`)} </div> </div> </section>`;
}, "C:/Users/mjsto/Projects/azpired/src/components/WhyChoose.astro", void 0);

const $$Infrastructure = createComponent(($$result, $$props, $$slots) => {
  const { infrastructure } = homepageData;
  const specs = [
    { label: "Power Redundancy", value: infrastructure.power, icon: "bolt" },
    { label: "Network Backbone", value: infrastructure.connectivity, icon: "signal" },
    { label: "Security Protocols", value: infrastructure.security, icon: "shield" },
    { label: "SLA Guarantee", value: infrastructure.uptime_target + " Uptime", icon: "clock" }
  ];
  return renderTemplate`${maybeRenderHead()}<section class="py-24 bg-slate-900"> <div class="container mx-auto px-6"> <div class="mb-16"> <h2 class="text-3xl font-bold text-white mb-4">Enterprise Infrastructure</h2> <p class="text-slate-400 max-w-2xl">
Our facilities in Cebu and CDO are engineered for 24/7 mission-critical operations, secure modern
                support delivery, and AI-enabled workflows that cannot afford downtime.
</p> </div> <div class="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-start"> <div class="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 shadow-2xl shadow-black/20"> <img src="/images/home/infrastructure-operations.png" alt="AZPIRED infrastructure operations center with network monitoring and secure facilities" class="h-full w-full object-cover" loading="lazy"> </div> <div class="space-y-5"> <div class="rounded-2xl border border-slate-800 bg-slate-950/70 p-6"> <p class="text-xs font-mono uppercase tracking-[0.24em] text-cyan-400 mb-3">Delivery Readiness</p> <h3 class="text-2xl font-semibold text-white mb-3">Secure facilities built for always-on support.</h3> <p class="text-slate-400 leading-relaxed">
AZPIRED combines resilient connectivity, layered security, and continuity planning to support
                        technical operations, AI-assisted workflows, and customer programs that cannot afford downtime.
</p> </div> <div class="grid sm:grid-cols-2 gap-5"> ${specs.map((spec) => renderTemplate`<div class="p-6 bg-slate-950 border border-slate-800 rounded-2xl hover:border-cyan-500/50 transition-colors group"> <div class="text-cyan-500 mb-4 group-hover:scale-110 transition-transform"> <div class="w-8 h-8 rounded bg-cyan-500/10 flex items-center justify-center font-mono text-xs"> ${spec.icon.toUpperCase()} </div> </div> <h3 class="text-slate-500 text-xs font-mono uppercase tracking-widest mb-2">${spec.label}</h3> <p class="text-white font-medium leading-relaxed">${spec.value}</p> </div>`)} </div> </div> </div> </div> </section>`;
}, "C:/Users/mjsto/Projects/azpired/src/components/Infrastructure.astro", void 0);

const industries = [
	{
		slug: "saas",
		title: "SaaS",
		summary: "Technical support, onboarding, and account assistance for software platforms and subscription products."
	},
	{
		slug: "transportation",
		title: "Transportation",
		summary: "Customer support and operational workflows for always-on service businesses that depend on fast, accurate communication."
	},
	{
		slug: "financial-services",
		title: "Financial Services",
		summary: "Process-driven support environments where consistency, trust, and compliance readiness matter."
	},
	{
		slug: "healthcare",
		title: "Healthcare",
		summary: "Structured support operations for healthcare-related programs with sensitive data and service requirements."
	},
	{
		slug: "retail-ecommerce",
		title: "Retail and eCommerce",
		summary: "Customer care, order support, and omnichannel service for high-volume consumer interactions."
	},
	{
		slug: "utilities-communications",
		title: "Utilities and Communications",
		summary: "Support programs that require uptime, responsiveness, and service continuity across critical customer touchpoints."
	}
];

const $$IndustriesOverview = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section class="py-24 bg-white border-t border-slate-100"> <div class="container mx-auto px-6"> <div class="max-w-3xl mb-14"> <h2 class="text-xs font-mono text-azpired-gold uppercase tracking-widest mb-4 font-bold">Industry Coverage</h2> <h3 class="text-4xl font-bold text-slate-900 mb-4">Industries We Support</h3> <p class="text-lg text-slate-600 leading-relaxed">
AZPIRED supports service programs that require reliability, process discipline, and customer experience quality
        across multiple sectors.
</p> </div> <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3"> ${industries.map((industry) => renderTemplate`<article class="rounded-2xl border border-slate-200 bg-slate-50 p-6"> <h4 class="text-xl font-semibold text-slate-900 mb-3">${industry.title}</h4> <p class="text-slate-600 leading-relaxed">${industry.summary}</p> </article>`)} </div> </div> </section>`;
}, "C:/Users/mjsto/Projects/azpired/src/components/IndustriesOverview.astro", void 0);

const testimonials = [
	{
		quote: "The improvements in performance we have seen have been outstanding. We are looking forward to completely outsourcing our call center operations with AZPIRED.",
		attribution: "Communications Manager, Transportation Vertical"
	},
	{
		quote: "Our experience with AZPIRED has been very different from other centers in a good way. The performance has been so strong that we are expanding the scope of work.",
		attribution: "Sales Director, Sales Vertical"
	},
	{
		quote: "We have worked with AZPIRED for almost a decade, and the consistency is incomparable to other centers we used before.",
		attribution: "General Manager, Finance Vertical"
	}
];

const $$Testimonials = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section class="py-24 bg-slate-900"> <div class="container mx-auto px-6"> <div class="max-w-3xl mb-14"> <h2 class="text-xs font-mono text-azpired-gold uppercase tracking-widest mb-4 font-bold">Client Proof</h2> <h3 class="text-4xl font-bold text-white mb-4">What Clients Say</h3> <p class="text-lg text-slate-400 leading-relaxed">
Long-term client relationships are built on consistency, responsiveness, and operational trust.
</p> </div> <div class="grid gap-6 lg:grid-cols-3"> ${testimonials.map((testimonial) => renderTemplate`<article class="rounded-2xl border border-slate-800 bg-slate-950 p-7"> <p class="text-slate-200 leading-relaxed mb-6">“${testimonial.quote}”</p> <p class="text-sm font-semibold text-cyan-400">${testimonial.attribution}</p> </article>`)} </div> </div> </section>`;
}, "C:/Users/mjsto/Projects/azpired/src/components/Testimonials.astro", void 0);

const intro = "AZPIRED operates from strategically positioned hubs in the Philippines to support business continuity, regional resilience, and 24/7 delivery.";
const locations = [{"name":"Cebu City","role":"Headquarters and primary technical operations hub","summary":"Our Cebu City site anchors core delivery, leadership, and technical support operations."},{"name":"Cagayan de Oro","role":"Secondary hub for continuity and expansion","summary":"Our CDO location supports redundancy, scale, and business continuity planning."}];
const locationsData = {
  intro,
  locations,
};

const $$LocationsOverview = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section class="py-24 bg-slate-50 border-t border-slate-200"> <div class="container mx-auto px-6"> <div class="max-w-3xl mb-14"> <h2 class="text-xs font-mono text-azpired-gold uppercase tracking-widest mb-4 font-bold">Delivery Hubs</h2> <h3 class="text-4xl font-bold text-slate-900 mb-4">Delivery Hubs in the Philippines</h3> <p class="text-lg text-slate-600 leading-relaxed">${locationsData.intro}</p> </div> <div class="grid gap-6 md:grid-cols-2"> ${locationsData.locations.map((location) => renderTemplate`<article class="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"> <p class="text-xs font-mono uppercase tracking-widest text-slate-400 mb-3">${location.role}</p> <h4 class="text-2xl font-semibold text-slate-900 mb-3">${location.name}</h4> <p class="text-slate-600 leading-relaxed">${location.summary}</p> </article>`)} </div> </div> </section>`;
}, "C:/Users/mjsto/Projects/azpired/src/components/LocationsOverview.astro", void 0);

const $$FAQ = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section class="py-24 bg-white border-t border-slate-100"> <div class="container mx-auto px-6"> <div class="max-w-3xl mb-16"> <h2 class="text-xs font-mono text-azpired-gold uppercase tracking-widest mb-4 font-bold">Frequently Asked Questions
</h2> <h3 class="text-4xl font-bold text-slate-900">Answers for Modern Support Teams</h3> </div> <div class="grid gap-6 max-w-4xl"> ${faqs.map((faq) => renderTemplate`<div class="group border border-slate-200 bg-slate-50/50 p-8 rounded-2xl hover:border-azpired-gold/50 transition-all"> <div class="flex gap-4"> <span class="text-slate-400 font-mono text-sm">[${faq.id.split("_")[1]}]</span> <div class="space-y-4"> <h4 class="text-xl font-semibold text-slate-900 group-hover:text-azpired-gold transition-colors"> ${faq.question} </h4> <p class="text-slate-600 leading-relaxed"> ${faq.answer} </p> </div> </div> </div>`)} </div> </div> </section>`;
}, "C:/Users/mjsto/Projects/azpired/src/components/FAQ.astro", void 0);

const $$CTASection = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<section class="py-24 bg-white border-t border-slate-100"> <div class="container mx-auto px-6"> <div class="rounded-3xl bg-slate-900 px-8 py-12 lg:px-12 lg:py-16"> <div class="max-w-3xl"> <h2 class="text-4xl font-bold text-white mb-4">${site.finalCta.headline}</h2> <p class="text-lg text-slate-300 leading-relaxed mb-8">${site.finalCta.text}</p> <div class="flex flex-wrap gap-4"> <a${addAttribute(site.ctas.primary.link, "href")} class="bg-white hover:bg-slate-100 text-slate-900 font-bold py-4 px-8 rounded-lg transition-all"> ${site.ctas.primary.label} </a> <a${addAttribute(site.ctas.secondary.link, "href")} class="border border-slate-700 hover:border-slate-500 text-white font-semibold py-4 px-8 rounded-lg transition-all"> ${site.ctas.secondary.label} </a> </div> </div> </div> </div> </section>`;
}, "C:/Users/mjsto/Projects/azpired/src/components/CTASection.astro", void 0);

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "AZPIRED | Scalable BPO Infrastructure" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<main> ${renderComponent($$result2, "Hero", $$Hero, {})} ${renderComponent($$result2, "ServicesOverview", $$ServicesOverview, {})} ${renderComponent($$result2, "WhyChoose", $$WhyChoose, {})} ${renderComponent($$result2, "Infrastructure", $$Infrastructure, {})} ${renderComponent($$result2, "IndustriesOverview", $$IndustriesOverview, {})} ${renderComponent($$result2, "Testimonials", $$Testimonials, {})} ${renderComponent($$result2, "LocationsOverview", $$LocationsOverview, {})} ${renderComponent($$result2, "FAQ", $$FAQ, {})} ${renderComponent($$result2, "CTASection", $$CTASection, {})} </main> ` })}`;
}, "C:/Users/mjsto/Projects/azpired/src/pages/index.astro", void 0);

const $$file = "C:/Users/mjsto/Projects/azpired/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Index,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
