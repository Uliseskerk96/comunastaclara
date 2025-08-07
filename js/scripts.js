document.addEventListener("DOMContentLoaded", () => {
  // Botón "volver arriba"
  const btn = document.getElementById("btn-top");

  window.addEventListener("scroll", () => {
    btn.style.display = window.scrollY > 300 ? "block" : "none";
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Resaltar sección visible al hacer scroll
  const secciones = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + window.innerHeight / 2;

    secciones.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;

      if (scrollPos >= top && scrollPos < bottom) {
        section.classList.add("resaltada");
      } else {
        section.classList.remove("resaltada");
      }
    });
  });

  // Datos de los clubes (debes definir esta variable 'paises' antes o incluir aquí)
  const paises = {
    Argentina: [
      { nombre: "River Plate", logo: "img/RiverPlate.png" },
      { nombre: "Boca Juniors", logo: "img/Boca_escudo.png" },
      { nombre: "Vélez Sarsfield", logo: "img/velez.png" },
      { nombre: "Talleres", logo: "img/talleres.png" },
      { nombre: "Estudiantes de La Plata", logo: "img/estudaintes.png" },
      { nombre: "Racing Club", logo: "img/racing.png" },
      { nombre: "Central Córdoba", logo: "img/central.png" }
    ],
    // ... completa con el resto de los países y clubes que tengas ...
  };

  // Manejo de click en banderas para mostrar clubes
  const contenedor = document.getElementById("clubesPorPais");
  const banderas = document.querySelectorAll("#equipos .col-2");

  banderas.forEach(bandera => {
    bandera.addEventListener("click", () => {
      const pais = bandera.querySelector("p").textContent.trim();
      const clubes = paises[pais];

      contenedor.innerHTML = "";

      if (clubes) {
        clubes.forEach(club => {
          const div = document.createElement("div");
          div.className = "col-6 col-md-3 text-center";
          div.innerHTML = `
            <img src="${club.logo}" alt="${club.nombre}" class="img-fluid mb-2" style="max-height: 80px;">
            <p class="small">${club.nombre}</p>
          `;
          contenedor.appendChild(div);
        });
      } else {
        contenedor.innerHTML = `<p class="text-center">No hay clubes registrados para ${pais}</p>`;
      }
    });
  });

  // Mostrar toast de bootstrap si existe
  const toastEl = document.getElementById('liveToast');
  if (toastEl) {
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
  }

  // Reels de Instagram
  const reels = [
  "https://www.instagram.com/reel/DLYaqNNs_HY/embed",
  "https://www.instagram.com/reel/DMydwEGs-MM/embed"
];


  const container = document.getElementById('videos-container');

  // Limpiar el contenedor antes por si acaso
  container.innerHTML = "";

  reels.forEach(url => {
    const col = document.createElement('div');
    col.className = "col-12 col-md-6";

    col.innerHTML = `
      <iframe src="${url}" width="400" height="480" frameborder="0" scrolling="no" allowtransparency="true" allowfullscreen></iframe>
    `;

    container.appendChild(col);
  });

});
