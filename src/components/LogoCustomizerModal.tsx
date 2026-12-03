import { useEffect, useRef, useState } from 'react';
import { ImagePlus, RotateCcw, Upload, X } from 'lucide-react';
import { useLogo } from '../context/LogoContext';
import { BrandLogo } from './BrandLogo';

const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB
const ACCEPTED_TYPES = ['image/png', 'image/svg+xml', 'image/jpeg', 'image/webp'];

export function LogoCustomizerModal() {
  const {
    config,
    setCustomLogo,
    setShowWordmark,
    resetLogo,
    isModalOpen,
    closeModal,
  } = useLogo();
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isModalOpen, closeModal]);

  if (!isModalOpen) return null;

  const processFile = (file: File) => {
    setError(null);
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError('Formato no compatible. Sube una imagen PNG, SVG, JPG o WebP.');
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setError('El archivo supera 2 MB. Comprime o reduce el tamaño del logo antes de subirlo.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomLogo(reader.result, config.showWordmark);
      }
    };
    reader.onerror = () => {
      setError('No se pudo leer el archivo seleccionado. Intenta nuevamente.');
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="logo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="w-full max-w-lg rounded-xl bg-[#1A1D22] border border-white/15 text-white p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <p className="font-mono text-xs text-[#FFB703]">Identidad del taller</p>
            <h3
              id="logo-modal-title"
              className="font-display text-xl font-bold text-white mt-1"
            >
              Cargar logo oficial de Billy Auto Paint
            </h3>
          </div>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Cerrar ventana"
            className="w-10 h-10 rounded-md inline-flex items-center justify-center text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live preview bar */}
        <div className="mt-5 p-4 rounded-lg bg-[#121417] border border-white/10">
          <p className="text-xs text-neutral-400 mb-3">
            Vista previa en barra superior y pie de página:
          </p>
          <div className="min-h-12 flex items-center">
            <BrandLogo size="md" />
          </div>
        </div>

        {/* Upload dropzone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`mt-5 p-6 rounded-lg border border-dashed text-center transition-colors ${
            isDragging
              ? 'border-[#FFB703] bg-[#FFB703]/10'
              : 'border-white/20 bg-[#121417]/70 hover:border-white/35'
          }`}
        >
          <ImagePlus className="w-7 h-7 text-[#FFB703] mx-auto mb-2.5" aria-hidden="true" />
          <p className="text-sm font-medium text-white">
            Arrastra el archivo del logo aquí o selecciónalo desde tu dispositivo
          </p>
          <p className="mt-1 text-xs text-neutral-400">
            PNG con fondo transparente, SVG, JPG o WebP · Máximo 2 MB
          </p>

          <input
            ref={inputRef}
            type="file"
            accept=".png,.svg,.jpg,.jpeg,.webp,image/png,image/svg+xml,image/jpeg,image/webp"
            onChange={handleFileChange}
            className="sr-only"
          />

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#E63946] hover:bg-[#D62839] rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Seleccionar archivo de logo</span>
          </button>
        </div>

        {/* Wordmark toggle when custom logo is uploaded */}
        {config.dataUrl && (
          <label className="mt-4 flex items-center justify-between gap-3 p-3.5 rounded-lg bg-[#121417] border border-white/10 cursor-pointer">
            <span className="text-xs sm:text-sm text-neutral-200">
              Mostrar texto “Billy Auto Paint” junto al logo
            </span>
            <input
              type="checkbox"
              checked={config.showWordmark}
              onChange={(e) => setShowWordmark(e.target.checked)}
              className="w-4 h-4 accent-[#FFB703] cursor-pointer"
            />
          </label>
        )}

        {error && (
          <div
            role="alert"
            className="mt-4 p-3 rounded-md bg-[#E63946]/15 border border-[#E63946]/40 text-xs text-red-200"
          >
            <strong className="font-semibold text-white">Error de archivo: </strong>
            {error}
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          {config.dataUrl ? (
            <button
              type="button"
              onClick={() => {
                resetLogo();
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-400 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restaurar isotipo predeterminado</span>
            </button>
          ) : (
            <span className="text-xs text-neutral-500">
              Se guarda automáticamente en este navegador.
            </span>
          )}

          <button
            type="button"
            onClick={closeModal}
            className="px-5 py-2.5 text-xs font-semibold text-[#121417] bg-[#FFB703] hover:bg-[#F0AB00] rounded-md transition-colors cursor-pointer whitespace-nowrap"
          >
            Guardar y cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
