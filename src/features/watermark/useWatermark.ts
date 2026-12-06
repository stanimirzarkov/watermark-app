import { useCallback, useEffect, useRef, useState } from 'react';

import type { Watermark } from './watermark.types';

import {
  deleteSavedWatermark,
  getSavedWatermark,
  saveWatermark as saveWatermarkToStorage,
} from './watermarkStorage';

export function useWatermark() {
  const [watermark, setWatermarkState] = useState<Watermark | null>(null);

  const previewUrlRef = useRef<string | null>(null);
  const userChangedWatermarkRef = useRef(false);

  const setWatermark = useCallback((file: File) => {
    userChangedWatermarkRef.current = true;

    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }

    const previewUrl = URL.createObjectURL(file);

    previewUrlRef.current = previewUrl;

    setWatermarkState({
      file,
      previewUrl,
      name: file.name,
    });

    void saveWatermarkToStorage(file, file.name).catch((error) => {
      console.error('Неуспешно запазване на логото:', error);
    });
  }, []);

  const clearWatermark = useCallback(() => {
    userChangedWatermarkRef.current = true;

    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }

    setWatermarkState(null);

    void deleteSavedWatermark().catch((error) => {
      console.error('Неуспешно изтриване на запазеното лого:', error);
    });
  }, []);

  useEffect(() => {
    let cancelled = false;

    const restoreWatermark = async () => {
      try {
        const savedWatermark = await getSavedWatermark();

        if (cancelled || userChangedWatermarkRef.current || !savedWatermark) {
          return;
        }

        const previewUrl = URL.createObjectURL(savedWatermark.file);

        if (cancelled || userChangedWatermarkRef.current) {
          URL.revokeObjectURL(previewUrl);
          return;
        }

        previewUrlRef.current = previewUrl;

        setWatermarkState({
          file: savedWatermark.file,
          previewUrl,
          name: savedWatermark.name,
        });
      } catch (error) {
        console.error('Неуспешно възстановяване на логото:', error);
      }
    };

    void restoreWatermark();

    return () => {
      cancelled = true;

      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
        previewUrlRef.current = null;
      }
    };
  }, []);

  return {
    watermark,
    setWatermark,
    clearWatermark,
  };
}
