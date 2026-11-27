// Fundo fixo com a foto de obra. Usa <img> (e não CSS background) para que o
// navegador descubra a imagem cedo e para servir uma versão menor no mobile.
export default function SiteBackground() {
  return (
    <>
      <picture aria-hidden="true">
        <source media="(max-width: 767px)" srcSet="/bg-construction-sm.webp" type="image/webp" />
        <img
          src="/bg-construction.webp"
          alt=""
          width={1500}
          height={1500}
          fetchPriority="high"
          decoding="async"
          className="fixed inset-0 h-full w-full object-cover"
          style={{ zIndex: -2 }}
        />
      </picture>
      <div className="fixed inset-0 bg-mastertop-dark/50 backdrop-blur-sm" style={{ zIndex: -1 }}></div>
    </>
  );
}
