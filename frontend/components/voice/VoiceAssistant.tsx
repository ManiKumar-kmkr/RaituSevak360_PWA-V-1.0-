"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Mic,
  MicOff,
  Send,
  X,
  Volume2,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useAuthStore } from "@/store/auth-store";
import { useTranslation } from "@/hooks/useTranslation";
import authService from "@/services/auth";
import {
  VoiceRole,
  VoiceCommandMatch,
  matchVoiceCommand,
  getSuggestedVoiceCommands,
} from "@/lib/voice-commands";

type AssistantStatus = "idle" | "listening" | "processing";

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

const LISTEN_TIMEOUT_MS = 8500;

function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export default function VoiceAssistant() {
  const router = useRouter();
  const { t, language } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const selectedRole = useAuthStore((state) => state.selectedRole);
  const setRole = useAuthStore((state) => state.setRole);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const token = useAuthStore((state) => state.token);

  const rawRole = (user?.role || selectedRole || "").toLowerCase();
  const isAllowedRole = rawRole === "farmer" || rawRole === "seller";
  const activeRole: VoiceRole = rawRole === "seller" ? "seller" : "farmer";

  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<AssistantStatus>("idle");
  const [transcript, setTranscript] = useState("");
  const [manualCommand, setManualCommand] = useState("");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error" | "info";
    message: string;
  } | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const handledRef = useRef(false);

  const clearListenTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const stopListening = () => {
    clearListenTimer();
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors if recognition already stopped
      }
      recognitionRef.current = null;
    }
    setStatus("idle");
  };

  useEffect(() => {
    return () => {
      clearListenTimer();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, []);

  if ((!isAuthenticated && !token) || !isAllowedRole) {
    return null;
  }

  const executeMatchedAction = async (action: VoiceCommandMatch) => {
    setStatus("processing");

    if (action.type === "navigate") {
      const targetName = t(action.labelKey) || action.fallbackLabel;
      setFeedback({
        type: "success",
        message:
          t("voice.navigatingTo", { target: targetName }) ||
          `Opening ${targetName}...`,
      });
      router.push(action.href);
      setTimeout(() => {
        setStatus("idle");
        setIsOpen(false);
      }, 650);
      return;
    }

    if (action.type === "switch_role") {
      try {
        const response = await authService.switchRole(action.targetRole);
        setRole(action.targetRole);
        if (response && response.data) {
          if (response.token) {
            useAuthStore.getState().setAuth(response.data, response.token);
          } else {
            useAuthStore.getState().updateUser(response.data);
          }
        } else {
          useAuthStore.getState().updateUser({ role: action.targetRole });
        }

        const targetName = t(action.labelKey) || action.fallbackLabel;
        setFeedback({
          type: "success",
          message:
            t("voice.roleSwitched", { target: targetName }) ||
            `Switched role: ${targetName}`,
        });
        router.push("/dashboard");
        setTimeout(() => {
          setStatus("idle");
          setIsOpen(false);
        }, 700);
      } catch (err: unknown) {
        const errMsg =
          err instanceof Error ? err.message : t("dashboard.switchError");
        setFeedback({ type: "error", message: errMsg });
        setStatus("idle");
      }
    }
  };

  const processCommandText = async (commandText: string) => {
    const cleaned = commandText.trim();
    if (!cleaned) return;

    setTranscript(cleaned);
    setStatus("processing");

    const matched = matchVoiceCommand(cleaned, activeRole);
    if (!matched) {
      setFeedback({
        type: "error",
        message:
          t("voice.commandNotRecognized") ||
          "Command not recognized. Try one of the suggested module names or type a command below.",
      });
      setStatus("idle");
      return;
    }

    await executeMatchedAction(matched);
  };

  const startListening = () => {
    setIsOpen(true);
    setFeedback(null);
    setTranscript("");
    handledRef.current = false;

    const SpeechRecognitionCtor = getSpeechRecognitionConstructor();
    if (!SpeechRecognitionCtor) {
      setStatus("idle");
      setFeedback({
        type: "error",
        message:
          t("voice.unsupportedBrowser") ||
          "Voice recognition is not supported in this browser. Please type your command below.",
      });
      return;
    }

    stopListening();

    try {
      const recognition = new SpeechRecognitionCtor();
      recognition.lang = language === "te" ? "te-IN" : "en-IN";
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognitionRef.current = recognition;
      setStatus("listening");

      timeoutRef.current = setTimeout(() => {
        if (!handledRef.current) {
          stopListening();
          setFeedback({
            type: "info",
            message:
              t("voice.listenTimeout") ||
              "Listening stopped automatically. Tap the mic to try again or type a command.",
          });
        }
      }, LISTEN_TIMEOUT_MS);

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let combinedTranscript = "";
        let hasFinal = false;

        for (let i = 0; i < event.results.length; i++) {
          const item = event.results[i];
          if (item && item[0]?.transcript) {
            combinedTranscript += `${item[0].transcript} `;
          }
          if (item?.isFinal) {
            hasFinal = true;
          }
        }

        const clean = combinedTranscript.trim();
        setTranscript(clean);

        if (!clean || handledRef.current) return;

        const immediateMatch = matchVoiceCommand(clean, activeRole);
        if (immediateMatch) {
          handledRef.current = true;
          stopListening();
          void executeMatchedAction(immediateMatch);
        } else if (hasFinal) {
          handledRef.current = true;
          stopListening();
          void processCommandText(clean);
        }
      };

      recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        clearListenTimer();
        recognitionRef.current = null;
        setStatus("idle");

        if (
          event.error === "not-allowed" ||
          event.error === "service-not-allowed"
        ) {
          setFeedback({
            type: "error",
            message:
              t("voice.permissionDenied") ||
              "Microphone permission was denied. Enable microphone access or type your command below.",
          });
        } else if (event.error === "no-speech") {
          setFeedback({
            type: "info",
            message:
              t("voice.noSpeech") ||
              "No speech detected. Tap the microphone or type a command below.",
          });
        } else if (event.error !== "aborted") {
          setFeedback({
            type: "error",
            message:
              t("voice.recognitionError") ||
              "Could not capture voice command. Please try again or type below.",
          });
        }
      };

      recognition.onend = () => {
        clearListenTimer();
        recognitionRef.current = null;
        if (!handledRef.current) {
          setStatus("idle");
        }
      };

      recognition.start();
    } catch {
      clearListenTimer();
      setStatus("idle");
      setFeedback({
        type: "error",
        message:
          t("voice.unsupportedBrowser") ||
          "Voice recognition could not start. Please type your command below.",
      });
    }
  };

  const handleMicToggle = () => {
    if (status === "listening") {
      stopListening();
      setFeedback({
        type: "info",
        message: t("voice.stopped") || "Listening stopped.",
      });
      return;
    }
    startListening();
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCommand.trim() || status === "processing") return;
    const cmd = manualCommand.trim();
    setManualCommand("");
    void processCommandText(cmd);
  };

  const suggestions = getSuggestedVoiceCommands(activeRole, language);

  const statusLabel =
    status === "listening"
      ? t("voice.statusListening") || "Listening..."
      : status === "processing"
      ? t("voice.statusProcessing") || "Processing..."
      : t("voice.statusIdle") || "Idle";

  return (
    <div className="fixed bottom-20 right-3.5 sm:bottom-24 sm:right-4 md:bottom-6 md:right-6 z-40 flex flex-col items-end gap-2.5">
      {isOpen && (
        <div
          id="voice-assistant-panel"
          role="dialog"
          aria-label={t("voice.title") || "AI Voice Assistant"}
          className="w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-[#24833A]/25 bg-white p-4 shadow-xl animate-in fade-in slide-in-from-bottom-2 duration-150"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-gray-100 pb-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#E4F0DD] text-[#24833A]">
                <Volume2 size={16} />
              </div>
              <div className="min-w-0">
                <h2 className="text-xs font-extrabold text-[#174D25] truncate">
                  {t("voice.title") || "Voice Navigation Assistant"}
                </h2>
                <p className="text-[10px] font-medium text-gray-500 truncate">
                  {language === "te" ? "తెలుగు (te-IN)" : "English (en-IN)"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <span
                data-testid="voice-status-badge"
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  status === "listening"
                    ? "bg-emerald-100 text-[#174D25] animate-pulse"
                    : status === "processing"
                    ? "bg-amber-50 text-amber-800"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {status === "processing" && (
                  <Loader2 size={10} className="animate-spin" />
                )}
                {status === "listening" && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#24833A]" />
                )}
                <span>{statusLabel}</span>
              </span>

              <button
                type="button"
                onClick={() => {
                  stopListening();
                  setIsOpen(false);
                }}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition cursor-pointer"
                aria-label={t("voice.close") || "Close Voice Assistant"}
              >
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Guidance & Transcript */}
          <p className="mt-2.5 text-[11px] text-gray-600 leading-relaxed">
            {t("voice.instruction") ||
              "Tap the microphone and speak a section name in English or Telugu, or type a command below."}
          </p>

          {transcript && (
            <div className="mt-2 rounded-xl bg-[#F4FBF5] border border-[#24833A]/20 px-3 py-2 text-xs font-medium text-[#174D25]">
              “{transcript}”
            </div>
          )}

          {feedback && (
            <div
              className={`mt-2 flex items-start gap-2 rounded-xl px-3 py-2 text-[11px] font-medium ${
                feedback.type === "success"
                  ? "bg-emerald-50 text-[#174D25] border border-emerald-200"
                  : feedback.type === "error"
                  ? "bg-red-50 text-red-700 border border-red-200"
                  : "bg-amber-50 text-amber-800 border border-amber-200"
              }`}
            >
              {feedback.type === "success" ? (
                <CheckCircle2 size={14} className="shrink-0 mt-0.5 text-[#24833A]" />
              ) : (
                <AlertCircle size={14} className="shrink-0 mt-0.5" />
              )}
              <span>{feedback.message}</span>
            </div>
          )}

          {/* Suggested Quick Commands */}
          <div className="mt-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
              {t("voice.suggestedCommands") || "Try saying or tapping:"}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {suggestions.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => void processCommandText(cmd)}
                  className="rounded-full border border-[#24833A]/25 bg-[#F4FBF5] px-2.5 py-1 text-[10px] font-semibold text-[#174D25] hover:bg-[#E4F0DD] transition cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          {/* Text Command Fallback */}
          <form onSubmit={handleManualSubmit} className="mt-3 flex items-center gap-1.5">
            <input
              id="voice-fallback-input"
              type="text"
              value={manualCommand}
              onChange={(e) => setManualCommand(e.target.value)}
              placeholder={t("voice.inputPlaceholder") || "Type a command..."}
              className="flex-1 min-w-0 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-900 placeholder:text-gray-400 focus:border-[#24833A] focus:bg-white focus:outline-none"
              aria-label={t("voice.inputPlaceholder") || "Type a voice command"}
            />
            <button
              type="submit"
              disabled={!manualCommand.trim() || status === "processing"}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#24833A] text-white hover:bg-[#1e6e30] disabled:opacity-50 transition cursor-pointer"
              aria-label={t("voice.sendCommand") || "Run command"}
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Circular Mic Button */}
      <button
        id="btn-voice-assistant-fab"
        type="button"
        onClick={handleMicToggle}
        className={`relative flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition active:scale-95 cursor-pointer ${
          status === "listening"
            ? "bg-red-600 text-white ring-4 ring-red-200"
            : "bg-[#24833A] text-white hover:bg-[#1e6e30] ring-4 ring-[#24833A]/20"
        }`}
        aria-label={
          status === "listening"
            ? t("voice.stopListening") || "Stop listening"
            : t("voice.startListening") || "Start voice navigation assistant"
        }
        title={t("voice.title") || "Voice Navigation Assistant"}
      >
        {status === "listening" && (
          <span className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-40" />
        )}
        {status === "processing" ? (
          <Loader2 size={24} className="animate-spin relative z-10" />
        ) : status === "listening" ? (
          <MicOff size={24} className="relative z-10" />
        ) : (
          <Mic size={24} strokeWidth={2.3} className="relative z-10" />
        )}
      </button>
    </div>
  );
}
