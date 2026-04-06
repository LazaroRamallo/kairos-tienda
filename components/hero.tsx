import Image from "next/image";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative w-full h-screen min-h-[600px] flex items-center justify-center pt-16 md:pt-20"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-lingerie.jpg"
          alt="Elegancia en cada detalle"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-[0.15em] text-white mb-4 text-balance">
          Elegancia en cada detalle
        </h1>
        <p className="text-lg md:text-xl font-light text-white/90 mb-8 max-w-xl mx-auto text-pretty">
          Descubrí nuestra colección de lencería premium diseñada para realzar
          tu belleza natural
        </p>
        <a
          href="#productos"
          className="inline-block px-10 py-4 bg-foreground text-background text-sm font-medium tracking-widest uppercase hover:bg-foreground/90 transition-colors duration-300 rounded-[4px]"
        >
          Comprar Ahora
        </a>
      </div>
    </section>
  );
}
