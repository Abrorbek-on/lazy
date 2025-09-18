import React, { useEffect } from "react";

const App = () => {
  const images = Array.from({ length: 1000 }, (_, i) =>
    `https://picsum.photos/seed/${i}/400/300`
  );

  useEffect(() => {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.src = entry.target.dataset.src;
          entry.target.onload = () => (entry.target.style.opacity = 1);
          obs.unobserve(entry.target);
        }
      });
    });

    document.querySelectorAll("img[data-src]").forEach((img) => {
      observer.observe(img);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Lazy</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "15px",
        }}
      >
        {images.map((src, i) => (
          <img
            key={i}
            data-src={src}
            alt={`Rasm ${i + 1}`}
            style={{
              width: "100%",
              height: "150px",
              objectFit: "cover",
              borderRadius: "10px",
              background: "#ddd",
              opacity: 0,
              transition: "opacity 0.5s ease-in",
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
