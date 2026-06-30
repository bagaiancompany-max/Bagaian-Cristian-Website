import { useReducedMotion } from "framer-motion";
import DomeGallery from "./DomeGallery";

export default function Gallery() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="lucrari"
      className="relative overflow-hidden bg-[#F5F0E8] px-6 py-20 sm:px-10 lg:px-16 xl:px-24"
      aria-labelledby="gallery-title"
    >
      <div className="wood-grain-overlay absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="font-measure text-[11px] uppercase tracking-[4px] text-[#A0522D]">
            Lucrări alese
          </p>
          <h2
            id="gallery-title"
            className="mt-3 font-display text-[40px] leading-[1.1] text-[#6B4226] sm:text-[52px] lg:text-[60px]"
          >
            Din atelier și din curte
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[15px] text-[#2C2420]/70">
            Trage de sferă pentru a explora lucrările. Apasă pe o piesă pentru a o mări.
          </p>
        </div>

        <div className="relative mx-auto h-[620px] w-full max-w-[1100px] overflow-hidden rounded-[4px] border border-[#6B4226]/10 bg-[#2C2420] shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
          {shouldReduceMotion ? (
            <div className="flex h-full items-center justify-center text-center text-[#F5F0E8]/60">
              <div>
                <p className="font-display text-2xl text-[#F5F0E8]">Galerie 3D</p>
                <p className="mt-2 text-sm tracking-[2px] text-[#F5F0E8]/60">
                  Mișcarea 3D este dezactivată
                </p>
              </div>
            </div>
          ) : (
            <DomeGallery
              fit={0.52}
              fitBasis="auto"
              minRadius={520}
              padFactor={0.18}
              grayscale={false}
              overlayBlurColor="#2C2420"
              dragSensitivity={18}
              dragDampening={1.8}
              openedImageWidth="380px"
              openedImageHeight="480px"
              imageBorderRadius="22px"
              openedImageBorderRadius="18px"
            />
          )}
        </div>

        <div className="mt-8 text-center font-measure text-xs uppercase tracking-[2px] text-[#6B4226]/50">
          8 lucrări reprezentative · Trage · Apasă pentru detalii
        </div>
      </div>
    </section>
  );
}
