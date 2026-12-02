import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Image as ImageIcon,
  Mic,
  Camera,
  Zap,
  ZapOff,
  RefreshCw,
  Sparkles,
  Square,
  Send,
  X,
  Upload,
} from 'lucide-react';
import {
  CompressedTransactionImage,
  captureCompressedFromVideo,
  compressTransactionImage,
} from '../../utils/imageCompression';

interface AiCaptureCameraViewProps {
  onPhotoCaptured: (image: CompressedTransactionImage) => void;
  onVoiceTranscriptReady: (transcript: string) => void;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<{
    isFinal?: boolean;
    0: { transcript: string };
  }>;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

export const AiCaptureCameraView: React.FC<AiCaptureCameraViewProps> = ({
  onPhotoCaptured,
  onVoiceTranscriptReady,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);
  const nativeCameraInputRef = useRef<HTMLInputElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const isMountedRef = useRef<boolean>(true);

  const [cameraStatus, setCameraStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const [cameraHint, setCameraHint] = useState<string>('');
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [torchSupported, setTorchSupported] = useState<boolean>(false);
  const [torchEnabled, setTorchEnabled] = useState<boolean>(false);
  const [zoomSupported, setZoomSupported] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<1 | 2>(1);
  const [isBusy, setIsBusy] = useState<boolean>(false);
  const [isFlashing, setIsFlashing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  // Voice recording / natural text modal state
  const [voiceModalOpen, setVoiceModalOpen] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [voiceTranscript, setVoiceTranscript] = useState<string>('');
  const [voiceNoteHint, setVoiceNoteHint] = useState<string>('');
  const speechSupported = Boolean(getSpeechRecognitionCtor());

  const stopCameraStream = useCallback(() => {
    const stream = streamRef.current;
    if (stream) {
      stream.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch {
          // ignore
        }
      });
      streamRef.current = null;
    }
    if (videoRef.current) {
      try {
        videoRef.current.pause();
        videoRef.current.srcObject = null;
      } catch {
        // ignore
      }
    }
    setTorchEnabled(false);
    setTorchSupported(false);
    setZoomSupported(false);
    setZoomLevel(1);
  }, []);

  const stopVoiceRecognition = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
  }, []);

  // Initialize / switch live camera stream cleanly
  useEffect(() => {
    isMountedRef.current = true;
    let cancelled = false;

    async function startCamera() {
      stopCameraStream();
      setCameraStatus('loading');
      setCameraHint('');

      if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices ||
        typeof navigator.mediaDevices.getUserMedia !== 'function'
      ) {
        setCameraStatus('fallback');
        setCameraHint('Thiết bị chưa hỗ trợ mở camera trực tiếp trong trình duyệt.');
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: facingMode },
            width: { ideal: 1280 },
            height: { ideal: 960 },
          },
          audio: false,
        });

        if (cancelled || !isMountedRef.current) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        streamRef.current = stream;

        const videoTrack = stream.getVideoTracks()[0];
        if (videoTrack && typeof videoTrack.getCapabilities === 'function') {
          try {
            const caps = videoTrack.getCapabilities() as {
              torch?: boolean;
              zoom?: { min: number; max: number };
            };
            setTorchSupported(Boolean(caps.torch));
            setZoomSupported(Boolean(caps.zoom && caps.zoom.max >= 2));
          } catch {
            // ignore unsupported capability checks
          }
        }

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          try {
            await videoRef.current.play();
          } catch {
            // autoplay might require muted/playsInline (already set)
          }
        }

        if (!cancelled && isMountedRef.current) {
          setCameraStatus('ready');
        }
      } catch (err: unknown) {
        if (cancelled || !isMountedRef.current) return;
        const name = (err as { name?: string } | null)?.name || '';
        setCameraStatus('fallback');
        if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
          setCameraHint(
            'Bạn chưa cấp quyền camera trực tiếp. Vẫn có thể dùng Camera hệ thống hoặc Tải ảnh từ máy!'
          );
        } else {
          setCameraHint(
            'Không tìm thấy camera trực tiếp. Hãy dùng nút Mở camera hệ thống hoặc Chọn ảnh từ máy bên dưới.'
          );
        }
      }
    }

    if (!voiceModalOpen) {
      startCamera();
    } else {
      stopCameraStream();
    }

    return () => {
      cancelled = true;
      stopCameraStream();
    };
  }, [facingMode, voiceModalOpen, stopCameraStream]);

  // Hard cleanup on unmount
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      stopCameraStream();
      stopVoiceRecognition();
    };
  }, [stopCameraStream, stopVoiceRecognition]);

  const handleToggleTorch = async () => {
    const track = streamRef.current?.getVideoTracks()[0];
    if (!track || !torchSupported) return;
    const next = !torchEnabled;
    try {
      await track.applyConstraints({
        advanced: [{ torch: next } as MediaTrackConstraintSet],
      });
      setTorchEnabled(next);
    } catch {
      setTorchSupported(false);
    }
  };

  const handleToggleZoom = async () => {
    const track = streamRef.current?.getVideoTracks()[0];
    if (!track || !zoomSupported) return;
    const next: 1 | 2 = zoomLevel === 1 ? 2 : 1;
    try {
      await track.applyConstraints({
        advanced: [{ zoom: next } as MediaTrackConstraintSet],
      });
      setZoomLevel(next);
    } catch {
      setZoomSupported(false);
    }
  };

  const handleFlipCamera = () => {
    setFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'));
  };

  const handleShutterCapture = async () => {
    if (isBusy) return;
    setErrorMsg('');

    // If live stream is not ready, smoothly trigger native OS camera capture input
    if (cameraStatus !== 'ready' || !videoRef.current) {
      nativeCameraInputRef.current?.click();
      return;
    }

    setIsBusy(true);
    setIsFlashing(true);
    try {
      const [compressed] = await Promise.all([
        captureCompressedFromVideo(videoRef.current),
        new Promise((resolve) => setTimeout(resolve, 120)),
      ]);
      stopCameraStream();
      onPhotoCaptured(compressed);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Không thể chụp ảnh. Hãy thử chọn ảnh từ máy.'
      );
    } finally {
      if (isMountedRef.current) {
        setIsFlashing(false);
        setIsBusy(false);
      }
    }
  };

  const handleFilePicked = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // Reset input so selecting the same file again still triggers onChange
    e.target.value = '';
    if (!file || isBusy) return;

    setErrorMsg('');
    setIsBusy(true);
    try {
      const compressed = await compressTransactionImage(file);
      stopCameraStream();
      onPhotoCaptured(compressed);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Ảnh không hợp lệ. Vui lòng thử ảnh khác.'
      );
    } finally {
      if (isMountedRef.current) setIsBusy(false);
    }
  };

  const startVoiceListening = () => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setVoiceNoteHint(
        'Trình duyệt này chưa hỗ trợ micro trực tiếp — bạn hãy gõ 1 câu tự nhiên bên dưới để AI tách số tiền nhé.'
      );
      return;
    }

    stopVoiceRecognition();
    setVoiceNoteHint('Đang lắng nghe tiếng Việt... Hãy nói tự nhiên (VD: "Ăn phở 45k").');

    try {
      const recognition = new Ctor();
      recognition.lang = 'vi-VN';
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onresult = (event) => {
        let combined = '';
        for (let i = 0; i < event.results.length; i++) {
          combined += event.results[i][0]?.transcript || '';
          if (i < event.results.length - 1) combined += ' ';
        }
        setVoiceTranscript(combined.trim());
      };

      recognition.onerror = (ev) => {
        setIsListening(false);
        if (ev.error === 'not-allowed') {
          setVoiceNoteHint(
            'Chưa có quyền micro. Bạn có thể nhập nhanh 1 câu tiếng Việt bên dưới.'
          );
        } else {
          setVoiceNoteHint('Đã tạm dừng micro. Bạn có thể bấm nghe lại hoặc sửa câu bên dưới.');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    } catch {
      setIsListening(false);
      setVoiceNoteHint('Không thể bật micro lúc này. Hãy nhập nhanh câu ghi chú bên dưới.');
    }
  };

  const handleOpenVoiceMode = () => {
    setErrorMsg('');
    setVoiceTranscript('');
    setVoiceModalOpen(true);
    stopCameraStream();
    if (speechSupported) {
      setTimeout(() => startVoiceListening(), 120);
    } else {
      setVoiceNoteHint(
        'Trình duyệt chưa hỗ trợ Web Speech API — nhập 1 câu tiếng Việt tự nhiên để AI phân tích.'
      );
    }
  };

  const handleCloseVoiceMode = () => {
    stopVoiceRecognition();
    setVoiceModalOpen(false);
  };

  const handleSubmitVoice = () => {
    stopVoiceRecognition();
    const cleaned = voiceTranscript.trim();
    if (!cleaned) {
      setVoiceNoteHint('Vui lòng nói hoặc nhập một câu mô tả giao dịch trước khi tiếp tục.');
      return;
    }
    setVoiceModalOpen(false);
    onVoiceTranscriptReady(cleaned);
  };

  return (
    <div className="px-4 sm:px-5 pt-4 pb-6 flex-1 flex flex-col justify-between gap-4">
      {errorMsg && (
        <div
          role="alert"
          className="px-3.5 py-2.5 bg-[#FFF0F2] border border-[#FFD0D6] text-[#D42F3D] text-xs rounded-[16px] font-semibold shadow-xs"
        >
          {errorMsg}
        </div>
      )}

      {/* Flagship Camera Viewfinder Frame */}
      <div className="relative w-full aspect-[4/4.35] max-h-[410px] rounded-[28px] overflow-hidden border border-blue-200/70 bg-gradient-to-b from-[#EEF4FF] to-[#E2ECFF] shadow-[0_18px_40px_-16px_rgba(20,35,72,0.28),0_0_0_1px_rgba(255,255,255,0.65)_inset] flex items-center justify-center">
        {/* Live Camera Video Element */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover transition-opacity duration-200 ${
            cameraStatus === 'ready' ? 'opacity-100' : 'opacity-0 pointer-events-none absolute inset-0'
          }`}
        />

        {/* Crisp 120ms Shutter Flash Overlay */}
        {isFlashing && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-30 bg-white animate-shutter-flash"
          />
        )}

        {/* Glowing Blue Horizon Corner Scan Brackets + Soft Edge Vignette */}
        {cameraStatus === 'ready' && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 shadow-[inset_0_0_32px_rgba(15,23,42,0.32)]"
            />
            <div className="pointer-events-none absolute inset-6">
              <span className="absolute top-0 left-0 w-8 h-8 border-t-[3.5px] border-l-[3.5px] border-[#3B82F6] rounded-tl-2xl drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
              <span className="absolute top-0 right-0 w-8 h-8 border-t-[3.5px] border-r-[3.5px] border-[#3B82F6] rounded-tr-2xl drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
              <span className="absolute bottom-0 left-0 w-8 h-8 border-b-[3.5px] border-l-[3.5px] border-[#3B82F6] rounded-bl-2xl drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
              <span className="absolute bottom-0 right-0 w-8 h-8 border-b-[3.5px] border-r-[3.5px] border-[#3B82F6] rounded-br-2xl drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
            </div>

            {/* Live AI Lens Indicator Pill */}
            <div className="pointer-events-none absolute top-3.5 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/45 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold tracking-[0.01em] whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
              <span>AI Quét Hóa Đơn</span>
            </div>
          </>
        )}

        {/* Right Floating Frosted-Glass Camera Controls (40px Uniform Circles) */}
        {cameraStatus === 'ready' && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-2 bg-slate-900/45 backdrop-blur-md p-1.5 rounded-full border border-white/20 shadow-[0_8px_20px_rgba(15,23,42,0.3)]">
            {zoomSupported && (
              <button
                type="button"
                onClick={handleToggleZoom}
                aria-label="Đổi mức thu phóng camera"
                className="w-[38px] h-[38px] rounded-full bg-white/14 hover:bg-white/25 text-white text-[11px] font-extrabold font-tabular flex items-center justify-center active:scale-[0.94] transition-all duration-150 cursor-pointer"
              >
                {zoomLevel}x
              </button>
            )}

            {torchSupported && (
              <button
                type="button"
                onClick={handleToggleTorch}
                aria-label={torchEnabled ? 'Tắt đèn flash' : 'Bật đèn flash'}
                className={`w-[38px] h-[38px] rounded-full flex items-center justify-center active:scale-[0.94] transition-all duration-150 cursor-pointer ${
                  torchEnabled
                    ? 'bg-amber-400 text-slate-950 shadow-[0_0_12px_rgba(251,191,36,0.6)]'
                    : 'bg-white/14 hover:bg-white/25 text-white'
                }`}
              >
                {torchEnabled ? <Zap className="w-4 h-4 stroke-[2.4]" /> : <ZapOff className="w-4 h-4 stroke-[2.2]" />}
              </button>
            )}

            <button
              type="button"
              onClick={handleFlipCamera}
              aria-label="Đổi camera trước hoặc sau"
              className="w-[38px] h-[38px] rounded-full bg-white/14 hover:bg-white/25 text-white flex items-center justify-center active:scale-[0.94] transition-all duration-150 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 stroke-[2.2]" />
            </button>
          </div>
        )}

        {/* Loading Camera State */}
        {cameraStatus === 'loading' && (
          <div className="flex flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="w-14 h-14 rounded-2xl bg-white/90 border border-blue-100 text-[#2457ED] flex items-center justify-center shadow-[0_8px_24px_rgba(37,99,235,0.14)] animate-pulse">
              <Camera className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <p className="text-[13px] font-extrabold text-[#142348]">Đang mở ống kính AI...</p>
              <p className="text-[11px] font-medium text-slate-500">
                Hoặc chạm Tải ảnh / Ghi âm ngay bên dưới
              </p>
            </div>
          </div>
        )}

        {/* Flagship AI Capture Fallback Card (Intentional Studio Aesthetic when Camera Off/Unavailable) */}
        {cameraStatus === 'fallback' && (
          <div className="relative w-full h-full flex flex-col items-center justify-center px-5 py-6 text-center bg-gradient-to-b from-[#F6F9FF] via-[#EFF5FF] to-[#E6F0FF]">
            {/* Ambient Blue Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-56 h-36 rounded-full bg-[#3B82F6]/15 blur-2xl"
            />
            {/* Refined Corner Accents */}
            <span className="pointer-events-none absolute top-4 left-4 w-6 h-6 border-t-[2.5px] border-l-[2.5px] border-[#3B82F6]/45 rounded-tl-xl" />
            <span className="pointer-events-none absolute top-4 right-4 w-6 h-6 border-t-[2.5px] border-r-[2.5px] border-[#3B82F6]/45 rounded-tr-xl" />
            <span className="pointer-events-none absolute bottom-4 left-4 w-6 h-6 border-b-[2.5px] border-l-[2.5px] border-[#3B82F6]/45 rounded-bl-xl" />
            <span className="pointer-events-none absolute bottom-4 right-4 w-6 h-6 border-b-[2.5px] border-r-[2.5px] border-[#3B82F6]/45 rounded-br-xl" />

            {/* Custom Blue Horizon Receipt Scanner SVG Illustration */}
            <div className="relative z-10 mb-3.5">
              <svg
                width="82"
                height="82"
                viewBox="0 0 84 84"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="drop-shadow-[0_10px_20px_rgba(37,99,235,0.2)]"
              >
                <rect x="6" y="6" width="72" height="72" rx="22" fill="url(#mcScanCardBg)" />
                <rect x="6.75" y="6.75" width="70.5" height="70.5" rx="21.25" stroke="#BFDBFE" strokeWidth="1.5" />
                {/* Mini Receipt Paper */}
                <path
                  d="M27 21C27 19.3431 28.3431 18 30 18H54C55.6569 18 57 19.3431 57 21V63L53 60.2L49 63L45 60.2L41 63L37 60.2L33 63L27 60V21Z"
                  fill="#FFFFFF"
                  stroke="#93C5FD"
                  strokeWidth="1.4"
                />
                <rect x="33" y="25" width="18" height="3" rx="1.5" fill="#CBD5E1" />
                <rect x="33" y="32" width="12" height="2.6" rx="1.3" fill="#E2E8F0" />
                <rect x="33" y="38" width="16" height="2.6" rx="1.3" fill="#E2E8F0" />
                <rect x="33" y="47" width="18" height="4" rx="2" fill="#2563EB" />
                {/* Blue Laser Scan Line */}
                <rect x="20" y="42" width="44" height="2.8" rx="1.4" fill="url(#mcScanBeam)" />
                {/* Sparkle Dot */}
                <circle cx="62" cy="22" r="7" fill="#2563EB" />
                <path
                  d="M62 18.2L63.1 20.9L65.8 22L63.1 23.1L62 25.8L60.9 23.1L58.2 22L60.9 20.9L62 18.2Z"
                  fill="#FFFFFF"
                />
                <defs>
                  <linearGradient id="mcScanCardBg" x1="6" y1="6" x2="78" y2="78" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FFFFFF" />
                    <stop offset="1" stopColor="#DBEAFE" />
                  </linearGradient>
                  <linearGradient id="mcScanBeam" x1="20" y1="43" x2="64" y2="43" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#60A5FA" stopOpacity="0.2" />
                    <stop offset="0.5" stopColor="#2563EB" />
                    <stop offset="1" stopColor="#60A5FA" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <h3 className="relative z-10 text-[15px] font-extrabold text-[#142348] tracking-[-0.015em]">
              Quét hóa đơn & ảnh chuyển khoản
            </h3>
            <p className="relative z-10 text-xs font-medium text-slate-500 leading-relaxed mt-1 max-w-[260px]">
              {cameraHint ||
                'AI tự động nhận diện số tiền, danh mục & ghi chú — hoặc chụp món ăn để lưu kỷ niệm.'}
            </p>

            <div className="relative z-10 mt-4 grid grid-cols-2 gap-2 w-full max-w-[292px]">
              <button
                type="button"
                disabled={isBusy}
                onClick={() => nativeCameraInputRef.current?.click()}
                className="py-2.5 px-3 rounded-2xl bg-gradient-to-r from-[#2457ED] to-[#378CFF] text-white text-xs font-bold shadow-[0_8px_18px_-6px_rgba(36,87,237,0.48)] active:scale-[0.97] transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">Mở camera hệ thống</span>
              </button>
              <button
                type="button"
                disabled={isBusy}
                onClick={() => galleryInputRef.current?.click()}
                className="py-2.5 px-3 rounded-2xl bg-white/95 border border-blue-200/90 text-[#142348] hover:border-[#2457ED] hover:text-[#2457ED] text-xs font-bold shadow-[0_6px_16px_rgba(37,99,235,0.08)] active:scale-[0.97] transition-all duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 shrink-0 text-[#2457ED]" />
                <span className="truncate">Chọn ảnh từ máy</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Hidden File Inputs for Gallery & System Camera */}
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*"
        onChange={handleFilePicked}
        aria-label="Tải ảnh từ thư viện"
        className="hidden"
      />
      <input
        ref={nativeCameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFilePicked}
        aria-label="Mở camera hệ thống"
        className="hidden"
      />

      {/* Symmetrical Bottom Studio Controls: Tải ảnh · Chụp · Ghi âm */}
      <div className="space-y-3.5 pt-1">
        <div className="grid grid-cols-3 items-center justify-items-center gap-3 max-w-[310px] mx-auto">
          {/* Left: Tải ảnh (Soft Circular Pastel Button) */}
          <button
            type="button"
            disabled={isBusy}
            onClick={() => galleryInputRef.current?.click()}
            className="flex flex-col items-center gap-1.5 group cursor-pointer active:scale-[0.95] transition-transform duration-150"
          >
            <span className="w-[52px] h-[52px] rounded-full bg-gradient-to-b from-white to-[#EAF2FF] border border-blue-100/90 text-[#2457ED] group-hover:border-[#79BDFF] flex items-center justify-center shadow-[0_8px_20px_rgba(37,99,235,0.1)] transition-all">
              <ImageIcon className="w-5 h-5 stroke-[2.2]" />
            </span>
            <span className="text-xs font-bold text-[#142348]">Tải ảnh</span>
          </button>

          {/* Center: Dual-Ring Flagship Halo Shutter */}
          <button
            type="button"
            disabled={isBusy}
            onClick={handleShutterCapture}
            aria-label="Chụp ảnh giao dịch"
            className="flex flex-col items-center gap-1.5 group cursor-pointer active:scale-90 transition-transform duration-150"
          >
            <span className="relative w-[74px] h-[74px] rounded-full p-[5px] bg-white/95 border-[2.5px] border-[#2563EB] shadow-[0_0_0_5px_rgba(59,130,246,0.14),0_14px_28px_-8px_rgba(36,87,237,0.55)] flex items-center justify-center">
              <span className="w-full h-full rounded-full bg-gradient-to-b from-[#60A5FA] via-[#2563EB] to-[#1D4ED8] group-hover:brightness-105 shadow-[inset_0_2px_4px_rgba(255,255,255,0.45)] transition-all block" />
            </span>
            <span className="text-xs font-extrabold text-[#2457ED]">
              {isBusy ? 'Đang xử lý...' : 'Chụp'}
            </span>
          </button>

          {/* Right: Ghi âm (Soft Circular Pastel Button) */}
          <button
            type="button"
            disabled={isBusy}
            onClick={handleOpenVoiceMode}
            className="flex flex-col items-center gap-1.5 group cursor-pointer active:scale-[0.95] transition-transform duration-150"
          >
            <span className="w-[52px] h-[52px] rounded-full bg-gradient-to-b from-white to-[#EAF2FF] border border-blue-100/90 text-[#2457ED] group-hover:border-[#79BDFF] flex items-center justify-center shadow-[0_8px_20px_rgba(37,99,235,0.1)] transition-all">
              <Mic className="w-5 h-5 stroke-[2.2]" />
            </span>
            <span className="text-xs font-bold text-[#142348]">Ghi âm</span>
          </button>
        </div>

        {/* Soft Frosted Helper Pill */}
        <div className="bg-white/85 backdrop-blur-md border border-blue-100/90 rounded-full px-3.5 py-2 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-slate-600 shadow-[0_6px_18px_rgba(37,99,235,0.06)]">
          <Sparkles className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
          <span className="truncate">AI tự động đọc hóa đơn — hoặc chụp tự do để nhập tay</span>
        </div>
      </div>

      {/* Flagship Voice Studio Overlay (Animated Audio Bars + Frosted Live Transcript) */}
      {voiceModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ghi âm giao dịch tiếng Việt"
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseVoiceMode();
          }}
        >
          <div className="w-full max-w-[430px] bg-white rounded-t-[28px] border-t border-blue-100/90 px-4 sm:px-5 pt-3 pb-[max(22px,env(safe-area-inset-bottom))] space-y-4 shadow-[0_-18px_44px_-10px_rgba(15,23,42,0.32)] animate-sheet-up">
            <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto" />

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative shrink-0">
                  {isListening && (
                    <span
                      aria-hidden="true"
                      className="absolute -inset-1.5 rounded-full bg-blue-500/20 animate-ping"
                    />
                  )}
                  <span
                    className={`relative w-10 h-10 rounded-full flex items-center justify-center shadow-xs ${
                      isListening
                        ? 'bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-white'
                        : 'bg-[#EAF3FF] text-[#2457ED]'
                    }`}
                  >
                    <Mic className="w-4 h-4 stroke-[2.3]" />
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="text-[15px] font-extrabold text-[#142348] tracking-[-0.01em]">
                    Ghi âm giao dịch
                  </h3>
                  <p className="text-[11px] font-medium text-slate-500 truncate">
                    Hiểu tiếng Việt tự nhiên: 45k, 2 xị, 1 củ rưỡi...
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCloseVoiceMode}
                aria-label="Đóng ghi âm"
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200/80 text-slate-500 flex items-center justify-center active:scale-[0.95] transition-all cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Smooth Blue Audio Waveform Visualizer while listening */}
            {isListening && (
              <div
                className="rounded-2xl bg-gradient-to-r from-[#EFF6FF] via-[#E6F0FF] to-[#EFF6FF] border border-blue-100/90 py-3.5 px-4 flex flex-col items-center gap-2"
                aria-hidden="true"
              >
                <div className="flex items-center justify-center gap-1.5 h-8">
                  {[16, 28, 22, 32, 18, 30, 24, 28, 16].map((h, idx) => (
                    <span
                      key={idx}
                      style={{ height: `${h}px`, animationDelay: `${idx * 85}ms` }}
                      className="w-1.5 rounded-full bg-gradient-to-t from-[#2563EB] via-[#3B82F6] to-[#7DD3FC] animate-voice-wave"
                    />
                  ))}
                </div>
                <span className="text-[11px] font-bold text-[#2563EB]">
                  Đang lắng nghe giọng nói tiếng Việt...
                </span>
              </div>
            )}

            {voiceNoteHint && !isListening && (
              <p className="text-xs font-semibold text-[#1E40AF] bg-[#F0F6FF] border border-blue-100 rounded-2xl px-3.5 py-2.5">
                {voiceNoteHint}
              </p>
            )}

            {/* Frosted Live Transcript Card */}
            <div className="rounded-2xl bg-[#F8FAFF] border border-blue-100/90 focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-blue-500/15 transition-all p-1">
              <textarea
                rows={3}
                value={voiceTranscript}
                onChange={(e) => setVoiceTranscript(e.target.value)}
                placeholder='VD: "Sáng ăn phở 45k, gửi xe 5k" hoặc "Nhận lương 8 triệu"'
                aria-label="Nội dung giao dịch bằng giọng nói"
                className="w-full rounded-xl bg-transparent px-3 py-2.5 text-sm font-semibold text-[#142348] placeholder:text-slate-400 outline-none resize-none"
              />
            </div>

            <div className="flex items-center gap-2.5">
              {speechSupported && (
                <button
                  type="button"
                  onClick={isListening ? stopVoiceRecognition : startVoiceListening}
                  className={`flex-1 py-3 px-3 rounded-2xl text-xs font-extrabold border flex items-center justify-center gap-1.5 active:scale-[0.97] transition-all duration-150 cursor-pointer ${
                    isListening
                      ? 'bg-[#FFF1F2] border-rose-200 text-[#E11D48] shadow-xs'
                      : 'bg-[#F4F8FF] border-blue-100 text-[#2457ED] hover:bg-[#EAF2FF]'
                  }`}
                >
                  {isListening ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current" />
                      <span>Dừng nghe</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-3.5 h-3.5" />
                      <span>Nói lại</span>
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={handleSubmitVoice}
                className="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-[#2457ED] to-[#378CFF] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-[0_10px_22px_-6px_rgba(36,87,237,0.48)] active:scale-[0.97] transition-all duration-150 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Phân tích bằng AI</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
