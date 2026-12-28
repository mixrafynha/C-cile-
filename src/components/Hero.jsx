export default function Hero({ eyebrow, title, mobileTitle, text, image, mobileImage, responsiveSources, comparison, imageAlt = "Appartement lumineux et propre à Montpellier", children, page = false }) {
  if (page) {
    return (
      <section className="page-hero">
        <img src={image} alt="" width="1600" height="900" />
        <div className="page-hero-copy reveal">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1>{title}</h1>
          <p>{text}</p>
        </div>
      </section>
    );
  }

  return (
    <section className={`hero ${comparison ? "hero-with-comparison" : ""}`}>
      {comparison || <picture className="hero-media">
        {mobileImage ? <source media="(max-width: 820px)" srcSet={mobileImage} /> : null}
        {responsiveSources?.length ? responsiveSources.map(([src, media]) => <source key={src} srcSet={src} media={media} />) : mobileImage ? <source media="(max-width: 820px)" srcSet={mobileImage} /> : null}
        <img src={image} alt={imageAlt} width="1600" height="900" fetchPriority="high" decoding="async" />
      </picture>}
      <div className="hero-overlay"></div>
      <div className="hero-content reveal">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1>
          <span className="desktop-title">{title}</span>
          {mobileTitle ? <span className="mobile-title">{mobileTitle}</span> : null}
        </h1>
        <p className="hero-copy">{text}</p>
        {children}
      </div>
    </section>
  );
}
