// src/App.jsx
import { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

// 🔗 URLs de redirección
const WHATSAPP_URL =
  "https://wa.me/573196359601?text=Hola,%20vi%20la%20tienda%20Re4lworld%20y%20quiero%20hablar%20contigo";
const INSTAGRAM_URL =
  "https://www.instagram.com/re4lworld1?igsh=MWlreWg4dWlwbWdzdQ==";

// 👉 NAVBAR (desktop + celular)
function NavBar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const go = (path) => {
    navigate(path);
    setIsOpen(false); // cerrar menú en celular
  };

  return (
    <header className="nav">
      <div
        className="nav-brand"
        onClick={() => go("/")}
        style={{ cursor: "pointer" }}
      >
        Re4lworld
      </div>

      {/* Botón hamburguesa (solo se ve en móvil con CSS) */}
      <button
        className="nav-toggle"
        onClick={() => setIsOpen((v) => !v)}
        aria-label="Abrir menú"
      >
        ☰
      </button>

      {/* Links */}
      <nav className={`nav-links ${isOpen ? "nav-links--open" : ""}`}>
        <button className="nav-link" onClick={() => go("/ropa")}>
          Ropa
        </button>
        <button className="nav-link" onClick={() => go("/gorras")}>
          Gorras
        </button>
        <button className="nav-link" onClick={() => go("/zapatos")}>
          Zapatos
        </button>
        <button className="nav-link" onClick={() => go("/vapers")}>
          Vapers
        </button>
      </nav>

      {/* CTA WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="nav-cta"
      >
        💬 WhatsApp
      </a>
    </header>
  );
}

// 🏠 HOME
function HomePage() {
  const TITLE = "Re4lworld";
  const frases = [
    "Estilo callejero hecho en Bogotá.",
    "Prendas para quienes viven real.",
    "Sin carrito, directo con el vendedor.",
    "Flow urbano, atención cercana.",
  ];

  const [fraseIndex, setFraseIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setFraseIndex((prev) => (prev + 1) % frases.length),
      4000
    );
    return () => clearInterval(id);
  }, []);

  return (
    <main className="hero">
      <div className="hero-overlay">
        <h1 className="hero-title">
          {TITLE.split("").map((c, i) => (
            <span
              key={i}
              className="hero-letter"
              style={{ animationDelay: `${i * 0.18}s` }}
            >
              {c}
            </span>
          ))}
        </h1>
        <p className="hero-subtitle">Streetwear, gorras y accesorios urbanos.</p>
        <p style={{ color: "#9ca3af", marginTop: "0.4rem" }}>
          {frases[fraseIndex]}
        </p>
        <div className="hero-buttons">
          <a href={WHATSAPP_URL} target="_blank" className="btn btn-whatsapp">
            💬 WhatsApp
          </a>
          <a href={INSTAGRAM_URL} target="_blank" className="btn btn-instagram">
            📷 Instagram
          </a>
        </div>
      </div>
    </main>
  );
}

// 📦 Estilos base
const pageBaseStyle = {
  paddingTop: "6rem",
  minHeight: "100vh",
  background: "#020617",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  paddingInline: "1.5rem",
};

const cardStyle = {
  borderRadius: "1rem",
  border: "0.5px solid #1f2937",
  background: "#020617",
  boxShadow: "0 5px 15px rgba(0, 0, 0, 0.4)",
};

// 👕 ROPA
const ropaItems = [
  {
    id: 1,
    nombre: "Indians",
    descr: "Talla única.",
    precio: "$200.000",
    imagen: ["/img/INDIANS.jpg", "/img/INDIANS1.jpg"],
  },
  {
    id: 2,
    nombre: "Chaqueta sudadera Adidas",
    descr: "Talla S",
    precio: "$65.000",
    imagen: ["/img/sudadera.jpg", "/img/sudadera1.jpg"],
  },
  {
    id: 3,
    nombre: "Camiseta Nike",
    descr: "Talla S",
    precio: "$75.000",
    imagen: ["/img/camiseta2.jpg", "/img/camiseta1.jpg"],
  },
  {
    id: 4,
    nombre: "Camisa PA",
    descr: "Talla S",
    precio: "$40.000",
    imagen: ["/img/camisa.jpg", "/img/camisa1.jpg"],
  },
  {
    id: 5,
    nombre: "Beisbolera Blue",
    descr: "Talla S",
    precio: "$85.000",
    imagen:  ["/img/beisbolera.jpg", "/img/beisbolera1.jpg"],
  },
  {
    id: 6,
    nombre: "Chaqueta MZ",
    descr: "Talla S",
    precio: "$95.000",
    imagen:  ["/img/mz.jpg", "/img/mz1.jpg"],
  },
];

// 🧢 GORRAS (con estado vendido en algunos)
const gorrasItems = [
  {
    id: 1,
    nombre: "Mighty Ducks",
    precio: "$150.000",
    imagenes: [
      "/img/mighty_ducks.jpg",
      "/img/mighty_ducks1.jpg",
      "/img/mighty_ducks2.jpg",
    ],
  },
  {
    id: 2,
    nombre: "Oakland Athletics",
    precio: "$50.000",
    vendido: true,
    imagenes: ["/img/oakland.jpg", "/img/oakland1.jpg", "/img/oakland2.jpg"],
  },
  {
    id: 3,
    nombre: "Toronto Blue",
    precio: "$60.000",
    imagenes: [
      "/img/Toronto_blue1.jpg",
      "/img/Toronto_blue2.jpg",
      "/img/Toronto_blue3.jpg",
    ],
  },
  {
    id: 4,
    nombre: "Chicago Bulls 97",
    precio: "$60.000",
    imagenes: [
      "/img/Chicago_bulls_97_1.jpg",
      "/img/Chicago_bulls_97_2.jpg",
      "/img/Chicago_bulls_97_3.jpg",
    ],
  },
  {
    id: 5,
    nombre: "Georgetown Hoyas",
    precio: "$100.000",
    imagenes: [
      "/img/georgetown.jpg",
      "/img/georgetown1.jpg",
      "/img/georgetown2.jpg",
    ],
  },
  {
    id: 6,
    nombre: "Expos Cooperstown",
    precio: "$50.000",
    vendido: true,
    imagenes: ["/img/Expos.jpg", "/img/Expos1.jpg", "/img/Expos2.jpg"],
  },
  {
    id: 7,
    nombre: "Pirates MLB",
    precio: "$35.000",
    imagenes: ["/img/Pirates.jpg", "/img/Pirates1.jpg", "/img/Pirates2.jpg"],
  },
  {
    id: 8,
    nombre: "New York Yankees",
    precio: "$70.000",
    imagenes: ["/img/New.jpg", "/img/New1.jpg", "/img/New2.jpg"],
  },
  {
    id: 9,
    nombre: "Nike",
    precio: "$50.000",
    vendido: true,
    imagenes: ["/img/NIKE.jpg", "/img/NIKE1.jpg"],
  },
  {
    id: 10,
    nombre: "Nike Wolf Series",
    precio: "$80.000",
    imagenes: ["/img/nike_wolf_series1.jpg", "/img/nike_wolf_series2.jpg"],
  },
];

// 👟 ZAPATOS (3 productos)
const zapatosItems = [
  {
    id: 1,
    nombre: "Jordan 11",
    precio: "$---",
    vendido: true,
    imagenes: ["/img/j1.jpg"],
  },
  {
    id: 2,
    nombre: "Jordan 4",
    precio: "$---",
    vendido: true,
    imagenes: ["/img/j4.jpg"],
  },
  {
    id: 3,
    nombre: "Dunk Low",
    precio: "$---",
    vendido: true,
    imagenes: ["/img/duck.jpg"],
  },
];

// 🔥 ROPA – Render
function RopaPage() {
  return (
    <main
      style={{
        ...pageBaseStyle,
        backgroundImage:
          "linear-gradient(to bottom, rgba(15,23,42,0.25), rgba(15,23,42,0.6), rgba(15,23,42,0.9)), url('/img/ropa.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <h1 className="hero-title" style={{ fontSize: "2.8rem" }}>
        Ropa
      </h1>
      <p
        style={{
          color: "#e5e7eb",
          marginBottom: "1.5rem",
          maxWidth: "520px",
        }}
      >
        Prendas urbanas originales. Escríbeme para detalles o disponibilidad.
      </p>

      <div
        style={{
          display: "grid",
          gap: "1.2rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          maxWidth: "1000px",
          width: "100%",
        }}
      >
        {ropaItems.map((item) => (
          <RopaCard key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
}

// 🔁 Tarjeta para ropa
function RopaCard({ item }) {
  const imagenes = Array.isArray(item.imagen) ? item.imagen : [item.imagen];
  const [index, setIndex] = useState(0);
  const total = imagenes.length;

  const next = () => setIndex((prev) => (prev + 1) % total);
  const prev = () => setIndex((prev) => (prev - 1 + total) % total);

  return (
    <article
      style={{
        ...cardStyle,
        padding: "1rem",
        textAlign: "left",
        background: "rgba(0,0,0,0.8)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div
        style={{
          borderRadius: "0.9rem",
          overflow: "hidden",
          position: "relative",
          height: "220px",
        }}
      >
        <img
          src={imagenes[index]}
          alt={item.nombre}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />

        {total > 1 && (
          <>
            <button
              onClick={prev}
              style={{
                position: "absolute",
                left: "8px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "rgba(0,0,0,0.5)",
                border: "none",
                color: "#fff",
                borderRadius: "999px",
                width: "26px",
                height: "26px",
                cursor: "pointer",
              }}
            >
              ‹
            </button>
            <button
              onClick={next}
              style={{
                position: "absolute",
                right: "8px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "rgba(0,0,0,0.5)",
                border: "none",
                color: "#fff",
                borderRadius: "999px",
                width: "26px",
                height: "26px",
                cursor: "pointer",
              }}
            >
              ›
            </button>
          </>
        )}
      </div>

      <h2 style={{ marginTop: "0.6rem", color: "#f9fafb" }}>{item.nombre}</h2>
      <p style={{ fontSize: "0.9rem", color: "#9ca3af" }}>{item.descr}</p>
      <p
        style={{
          marginTop: "0.4rem",
          fontWeight: "bold",
          color: "#fbbf24",
        }}
      >
        {item.precio}
      </p>
      <button
        onClick={() => window.open(WHATSAPP_URL)}
        className="btn btn-whatsapp"
        style={{ width: "100%", marginTop: "0.8rem" }}
      >
        💬 Comprar por WhatsApp
      </button>
    </article>
  );
}

// 🔁 Tarjeta de gorra con "vendido"
function GorraCard({ item }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const total = item.imagenes.length;
  const esVendido = item.vendido === true;

  const next = () => setIndex((prev) => (prev + 1) % total);
  const prev = () => setIndex((prev) => (prev - 1 + total) % total);

  const cardHoverStyle = {
    ...cardStyle,
    padding: "1rem",
    textAlign: "left",
    background: "rgba(15,23,42,0.88)",
    backdropFilter: "blur(14px)",
    border: hovered
      ? "1px solid rgba(251,191,36,0.9)"
      : "1px solid rgba(15,23,42,0.9)",
    boxShadow: hovered
      ? "0 18px 40px rgba(0,0,0,0.85)"
      : "0 10px 28px rgba(0,0,0,0.7)",
    transform: hovered ? "translateY(-6px) scale(1.02)" : "translateY(0) scale(1)",
    transition: "all 0.2s ease-out",
    opacity: esVendido ? 0.7 : 1,
    filter: esVendido ? "grayscale(0.4)" : "none",
  };

  return (
    <article
      style={cardHoverStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          fontSize: "0.7rem",
          textTransform: "uppercase",
          letterSpacing: "0.16em",
          color: "#fbbf24",
          marginBottom: "0.4rem",
        }}
      >
        Street cap · Re4lworld
      </div>

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "220px",
          borderRadius: "0.9rem",
          overflow: "hidden",
        }}
      >
        <img
          src={item.imagenes[index]}
          alt={item.nombre}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />

        {esVendido && (
          <div
            style={{
              position: "absolute",
              top: "8px",
              left: "8px",
              background: "rgba(239,68,68,0.9)",
              color: "#f9fafb",
              padding: "4px 10px",
              borderRadius: "999px",
              fontSize: "0.7rem",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
            }}
          >
            Vendido
          </div>
        )}

        {total > 1 && (
          <>
            <button
              onClick={prev}
              style={{
                position: "absolute",
                left: "8px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "rgba(0,0,0,0.55)",
                border: "none",
                color: "#fff",
                borderRadius: "999px",
                width: "26px",
                height: "26px",
                cursor: "pointer",
                fontSize: "0.9rem",
              }}
            >
              ‹
            </button>
            <button
              onClick={next}
              style={{
                position: "absolute",
                right: "8px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "rgba(0,0,0,0.55)",
                border: "none",
                color: "#fff",
                borderRadius: "999px",
                width: "26px",
                height: "26px",
                cursor: "pointer",
                fontSize: "0.9rem",
              }}
            >
              ›
            </button>
          </>
        )}

        {total > 1 && (
          <div
            style={{
              position: "absolute",
              bottom: "6px",
              right: "8px",
              fontSize: "0.75rem",
              background: "rgba(0,0,0,0.7)",
              color: "#e5e7eb",
              padding: "2px 8px",
              borderRadius: "999px",
            }}
          >
            {index + 1}/{total}
          </div>
        )}
      </div>

      <h2
        style={{
          marginTop: "0.7rem",
          fontSize: "1rem",
          color: "#f9fafb",
        }}
      >
        {item.nombre}
      </h2>

      <p
        style={{
          marginTop: "0.25rem",
          fontWeight: 600,
          fontSize: "0.96rem",
          color: "#fbbf24",
        }}
      >
        {item.precio}
      </p>

      <button
        className="btn btn-whatsapp"
        style={{ marginTop: "0.8rem", width: "100%" }}
        onClick={() => window.open(WHATSAPP_URL, "_blank")}
      >
        💬 Consultar por WhatsApp
      </button>
    </article>
  );
}

// 🧢 GORRAS – página
function GorrasPage() {
  return (
    <main
      style={{
        ...pageBaseStyle,
        backgroundImage:
          "linear-gradient(to bottom, rgba(15,23,42,0.35), rgba(15,23,42,0.55), rgba(15,23,42,0.9)), url('/img/gorras.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <h1
        className="hero-title"
        style={{
          fontSize: "2.8rem",
          marginBottom: "0.4rem",
          textShadow: "0 6px 25px rgba(0,0,0,0.9)",
        }}
      >
        Gorras
      </h1>

      <p
        style={{
          color: "#e5e7eb",
          marginBottom: "2rem",
          maxWidth: "520px",
          fontSize: "0.95rem",
          textShadow: "0 4px 18px rgba(0,0,0,0.85)",
        }}
      >
        Colección urbana de gorras. Desliza las fotos y escríbeme para preguntar
        por la que más te guste.
      </p>

      <section
        style={{
          display: "grid",
          gap: "1.6rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          width: "100%",
          maxWidth: "1000px",
        }}
      >
        {gorrasItems.map((item) => (
          <GorraCard key={item.id} item={item} />
        ))}
      </section>
    </main>
  );
}
// 👟 ZAPATOS – página nueva
function ZapatosPage() {
  return (
    <main
      style={{
        ...pageBaseStyle,
        backgroundImage:
          "linear-gradient(to bottom, rgba(15,23,42,0.35), rgba(15,23,42,0.7), rgba(15,23,42,0.95)), url('/img/zapatos.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <h1
        className="hero-title"
        style={{
          fontSize: "2.8rem",
          marginBottom: "0.4rem",
          textShadow: "0 6px 25px rgba(0,0,0,0.9)",
        }}
      >
        Zapatos
      </h1>

      <p
        style={{
          color: "#e5e7eb",
          marginBottom: "2rem",
          maxWidth: "520px",
          fontSize: "0.95rem",
          textShadow: "0 4px 18px rgba(0,0,0,0.85)",
        }}
      >
        Jordans y sneakers seleccionados. Mira las fotos y escríbeme directo
        para más info.
      </p>

      <section
        style={{
          display: "grid",
          gap: "1.6rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
          width: "100%",
          maxWidth: "900px",
        }}
      >
        {zapatosItems.map((item) => (
          <ZapatoCard key={item.id} item={item} />
        ))}
      </section>
    </main>
  );
}
// 🔁 Tarjeta de zapato con soporte "vendido"
function ZapatoCard({ item }) {
  const [index, setIndex] = useState(0);
  const total = item.imagenes.length;
  const esVendido = item.vendido === true; // 👈 si tiene vendido: true se marca

  const next = () => setIndex((prev) => (prev + 1) % total);
  const prev = () => setIndex((prev) => (prev - 1 + total) % total);

  const cardStyleZapato = {
    ...cardStyle,
    padding: "1rem",
    textAlign: "left",
    background: "rgba(0,0,0,0.85)",
    backdropFilter: "blur(12px)",
    opacity: esVendido ? 0.7 : 1, // más apagado si está vendido
    filter: esVendido ? "grayscale(0.4)" : "none", // un poco gris
    transition: "all 0.2s ease-out",
  };

  return (
    <article style={cardStyleZapato}>
      <div
        style={{
          fontSize: "0.7rem",
          textTransform: "uppercase",
          letterSpacing: "0.16em",
          color: "#a5b4fc",
          marginBottom: "0.4rem",
        }}
      >
        Sneaker · Re4lworld
      </div>

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "230px",
          borderRadius: "0.9rem",
          overflow: "hidden",
        }}
      >
        <img
          src={item.imagenes[index]}
          alt={item.nombre}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />

        {/* Etiqueta VENDIDO como en gorras */}
        {esVendido && (
          <div
            style={{
              position: "absolute",
              top: "8px",
              left: "8px",
              background: "rgba(239,68,68,0.9)",
              color: "#f9fafb",
              padding: "4px 10px",
              borderRadius: "999px",
              fontSize: "0.7rem",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
            }}
          >
            Vendido
          </div>
        )}

        {total > 1 && (
          <>
            <button
              onClick={prev}
              style={{
                position: "absolute",
                left: "8px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "rgba(0,0,0,0.55)",
                border: "none",
                color: "#fff",
                borderRadius: "999px",
                width: "26px",
                height: "26px",
                cursor: "pointer",
                fontSize: "0.9rem",
              }}
            >
              ‹
            </button>
            <button
              onClick={next}
              style={{
                position: "absolute",
                right: "8px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "rgba(0,0,0,0.55)",
                border: "none",
                color: "#fff",
                borderRadius: "999px",
                width: "26px",
                height: "26px",
                cursor: "pointer",
                fontSize: "0.9rem",
              }}
            >
              ›
            </button>
          </>
        )}

        {total > 1 && (
          <div
            style={{
              position: "absolute",
              bottom: "6px",
              right: "8px",
              fontSize: "0.75rem",
              background: "rgba(0,0,0,0.7)",
              color: "#e5e7eb",
              padding: "2px 8px",
              borderRadius: "999px",
            }}
          >
            {index + 1}/{total}
          </div>
        )}
      </div>

      <h2
        style={{
          marginTop: "0.7rem",
          fontSize: "1rem",
          color: "#f9fafb",
        }}
      >
        {item.nombre}
      </h2>

      <p
        style={{
          marginTop: "0.25rem",
          fontWeight: 600,
          fontSize: "0.96rem",
          color: "#fbbf24",
        }}
      >
        {item.precio}
      </p>

      <button
        className="btn btn-whatsapp"
        style={{ marginTop: "0.8rem", width: "100%" }}
        onClick={() => window.open(WHATSAPP_URL, "_blank")}
      >
        💬 Consultar por WhatsApp
      </button>
    </article>
  );
}
// 🚫 VAPERS – votación
function VapersPage() {
  const opciones = [
    {
      id: 1,
      nombre: "SNOOPY SMOKE (15.000 PUFF)",
      imagen: "/img/SNOOPY_SMOKE.jpg",
    },
    {
      id: 2,
      nombre: "PRIV BAR (15.000 PUFF)",
      imagen: "/img/PRIV_BAR.jpg",
    },
    {
      id: 3,
      nombre: "NICKY JAM VAPE (10.000 PUFF)",
      imagen: "/img/NICKY_JAM_VAPE.jpg",
    },
  ];

  const [votos, setVotos] = useState(opciones.map(() => 0));

  return (
    <main
      style={{
        ...pageBaseStyle,
        backgroundImage:
          "linear-gradient(to bottom, rgba(15,23,42,0.25), rgba(15,23,42,0.6), rgba(15,23,42,0.9)), url('/img/vaper.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <h1 className="hero-title" style={{ fontSize: "2.8rem" }}>
        Vapers
      </h1>

      <p
        style={{
          color: "#e5e7eb",
          marginBottom: "1.5rem",
          maxWidth: "520px",
          textShadow: "0 4px 16px rgba(0,0,0,0.85)",
        }}
      >
        Próximamente. Vota por el que te gustaría ver primero en la colección 🔥
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1.2rem",
          justifyContent: "center",
          width: "100%",
          maxWidth: "1000px",
        }}
      >
        {opciones.map((op, i) => (
          <div
            key={op.id}
            style={{
              ...cardStyle,
              padding: "1rem",
              textAlign: "center",
              flex: "1 1 260px",
              maxWidth: "280px",
              background: "rgba(0,0,0,0.78)",
              backdropFilter: "blur(10px)",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "200px",
                borderRadius: "0.9rem",
                overflow: "hidden",
                marginBottom: "0.6rem",
              }}
            >
              <img
                src={op.imagen}
                alt={op.nombre}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <h3>{op.nombre}</h3>
            <p style={{ marginTop: "0.4rem", color: "#9ca3af" }}>
              Votos: {votos[i]}
            </p>

            <button
              className="btn btn-instagram"
              onClick={() =>
                setVotos((v) => v.map((x, j) => (i === j ? x + 1 : x)))
              }
              style={{ marginTop: "0.6rem", width: "100%" }}
            >
              🗳️ Votar por esta opción
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

// 🚀 APP PRINCIPAL
function App() {
  return (
    <div className="page">
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ropa" element={<RopaPage />} />
        <Route path="/gorras" element={<GorrasPage />} />
        <Route path="/zapatos" element={<ZapatosPage />} />
        <Route path="/vapers" element={<VapersPage />} />
      </Routes>

      {/* 📍 BOTONES FLOTANTES DE CONTACTO */}
      <div
        style={{
          position: "fixed",
          right: "16px",
          bottom: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          zIndex: 9999,
        }}
      >
        <a
          href={WHATSAPP_URL}
          target="_blank"
          className="btn btn-whatsapp"
          style={{
            padding: "0.6rem 0.8rem",
            fontSize: "0.75rem",
            borderRadius: "999px",
          }}
        >
          💬
        </a>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          className="btn btn-instagram"
          style={{
            padding: "0.6rem 0.8rem",
            fontSize: "0.75rem",
            borderRadius: "999px",
          }}
        >
          📷
        </a>
      </div>
    </div>
  );
}

export default App;
