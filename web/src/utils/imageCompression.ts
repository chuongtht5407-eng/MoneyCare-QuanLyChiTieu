/**
 * Client-side HTML5 Canvas image compression utility for MoneyCare V3.
 * Produces 3 size-optimized outputs from any receipt/transfer/freehand photo:
 * - aiPayloadBase64: max long edge 1024px, JPEG 0.78 (sharp text for Gemini AI)
 * - fullDataUrl: max long edge 720px, JPEG 0.70 (~50-90KB for receipt zoom view)
 * - thumbnailDataUrl: center-cropped 160x160px square, JPEG 0.65 (~8-18KB for Photo Calendar)
 */

export interface CompressedTransactionImage {
  aiPayloadBase64: string;
  aiMimeType: 'image/jpeg';
  fullDataUrl: string;
  thumbnailDataUrl: string;
  originalWidth: number;
  originalHeight: number;
}

const MAX_RAW_IMAGE_BYTES = 25 * 1024 * 1024; // 25 MB safety guard

function computeScaledDimensions(
  srcWidth: number,
  srcHeight: number,
  maxLongEdge: number
): { width: number; height: number } {
  if (srcWidth <= 0 || srcHeight <= 0) {
    return { width: 1, height: 1 };
  }
  const longEdge = Math.max(srcWidth, srcHeight);
  if (longEdge <= maxLongEdge) {
    return { width: Math.round(srcWidth), height: Math.round(srcHeight) };
  }
  const ratio = maxLongEdge / longEdge;
  return {
    width: Math.max(1, Math.round(srcWidth * ratio)),
    height: Math.max(1, Math.round(srcHeight * ratio)),
  };
}

function renderResizedJpegDataUrl(
  source: CanvasImageSource,
  srcWidth: number,
  srcHeight: number,
  maxLongEdge: number,
  quality: number
): string {
  const { width, height } = computeScaledDimensions(srcWidth, srcHeight, maxLongEdge);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Trình duyệt không hỗ trợ xử lý ảnh (Canvas 2D).');
  }

  // Fill white background before JPEG encoding (prevents black background on transparent PNG/WebP)
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, 0, 0, width, height);

  return canvas.toDataURL('image/jpeg', quality);
}

function renderSquareThumbnailDataUrl(
  source: CanvasImageSource,
  srcWidth: number,
  srcHeight: number,
  size: number,
  quality: number
): string {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Trình duyệt không hỗ trợ xử lý ảnh thu nhỏ.');
  }

  const side = Math.min(srcWidth, srcHeight);
  const sx = Math.max(0, (srcWidth - side) / 2);
  const sy = Math.max(0, (srcHeight - side) / 2);

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, size, size);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, sx, sy, side, side, 0, 0, size, size);

  return canvas.toDataURL('image/jpeg', quality);
}

function stripDataUrlPrefix(dataUrl: string): string {
  const commaIndex = dataUrl.indexOf(',');
  return commaIndex >= 0 ? dataUrl.slice(commaIndex + 1) : dataUrl;
}

async function decodeImageSource(
  blob: Blob
): Promise<{ source: CanvasImageSource; width: number; height: number; cleanup: () => void }> {
  // Prefer createImageBitmap when available (automatically honors EXIF orientation on modern mobile browsers)
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(blob);
      if (bitmap.width > 0 && bitmap.height > 0) {
        return {
          source: bitmap,
          width: bitmap.width,
          height: bitmap.height,
          cleanup: () => {
            try {
              bitmap.close();
            } catch {
              // ignore
            }
          },
        };
      }
      bitmap.close();
    } catch {
      // Fallback to HTMLImageElement below
    }
  }

  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const width = img.naturalWidth || img.width;
      const height = img.naturalHeight || img.height;
      if (width <= 0 || height <= 0) {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Ảnh không hợp lệ hoặc bị hỏng.'));
        return;
      }
      resolve({
        source: img,
        width,
        height,
        cleanup: () => URL.revokeObjectURL(objectUrl),
      });
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Không thể đọc file ảnh này. Vui lòng chọn ảnh JPEG, PNG hoặc WebP.'));
    };
    img.src = objectUrl;
  });
}

/**
 * Validates and compresses a File/Blob into AI, Full, and Square Thumbnail variants.
 */
export async function compressTransactionImage(
  fileOrBlob: Blob | File
): Promise<CompressedTransactionImage> {
  if (!fileOrBlob || !(fileOrBlob instanceof Blob)) {
    throw new Error('Dữ liệu ảnh không hợp lệ.');
  }

  if (fileOrBlob.size === 0) {
    throw new Error('File ảnh rỗng. Vui lòng chọn ảnh khác.');
  }

  if (fileOrBlob.size > MAX_RAW_IMAGE_BYTES) {
    throw new Error('Ảnh quá lớn (vượt quá 25MB). Vui lòng chọn ảnh nhẹ hơn.');
  }

  // Some mobile pickers leave type empty on HEIC/camera captures; only reject clearly non-image MIME types
  if (fileOrBlob.type && !fileOrBlob.type.startsWith('image/')) {
    throw new Error('Vui lòng chọn đúng định dạng tệp hình ảnh.');
  }

  const decoded = await decodeImageSource(fileOrBlob);
  try {
    const aiDataUrl = renderResizedJpegDataUrl(
      decoded.source,
      decoded.width,
      decoded.height,
      1024,
      0.78
    );
    const fullDataUrl = renderResizedJpegDataUrl(
      decoded.source,
      decoded.width,
      decoded.height,
      720,
      0.7
    );
    const thumbnailDataUrl = renderSquareThumbnailDataUrl(
      decoded.source,
      decoded.width,
      decoded.height,
      160,
      0.65
    );

    return {
      aiPayloadBase64: stripDataUrlPrefix(aiDataUrl),
      aiMimeType: 'image/jpeg',
      fullDataUrl,
      thumbnailDataUrl,
      originalWidth: decoded.width,
      originalHeight: decoded.height,
    };
  } finally {
    decoded.cleanup();
  }
}

/**
 * Captures the current video frame from a live camera stream as a JPEG Blob,
 * then compresses it into the 3 standard variants.
 */
export async function captureCompressedFromVideo(
  video: HTMLVideoElement
): Promise<CompressedTransactionImage> {
  const width = video.videoWidth;
  const height = video.videoHeight;
  if (!width || !height) {
    throw new Error('Camera chưa sẵn sàng. Vui lòng đợi 1 giây rồi chụp lại.');
  }

  const aiDataUrl = renderResizedJpegDataUrl(video, width, height, 1024, 0.78);
  const fullDataUrl = renderResizedJpegDataUrl(video, width, height, 720, 0.7);
  const thumbnailDataUrl = renderSquareThumbnailDataUrl(video, width, height, 160, 0.65);

  return {
    aiPayloadBase64: stripDataUrlPrefix(aiDataUrl),
    aiMimeType: 'image/jpeg',
    fullDataUrl,
    thumbnailDataUrl,
    originalWidth: width,
    originalHeight: height,
  };
}
