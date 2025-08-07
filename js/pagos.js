function isMobile() {
  return /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|Mobile/i.test(navigator.userAgent);
}

document.addEventListener("DOMContentLoaded", function () {
  const btnScan = document.getElementById("btn-scan");
  const btnUpload = document.getElementById("btn-upload");
  const qrReaderDiv = document.getElementById("qr-reader");
  const fileInput = document.getElementById("file-input");

  let html5QrCode = null;

  function procesarTexto(decodedText) {
    const texto = decodedText.trim();
    console.log("Texto QR procesado:", texto);

    if (texto.startsWith("http://") || texto.startsWith("https://")) {
      window.location.href = texto;
    } else {
      const url = `https://pagos.asjservicios.com.ar:8092/?E=${encodeURIComponent(texto)}`;
      window.location.href = url;
    }
  }

  if (isMobile()) {
    btnScan.style.display = "block";
    btnUpload.style.display = "none";
  } else {
    btnScan.style.display = "none";
    btnUpload.style.display = "block";
  }

  btnScan.addEventListener("click", () => {
    btnScan.disabled = true;
    qrReaderDiv.style.display = "block";

    if (!html5QrCode) {
      html5QrCode = new Html5Qrcode("qr-reader");
    }

    html5QrCode.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: 250 },
      (decodedText) => {
        html5QrCode.stop().then(() => {
          procesarTexto(decodedText);
          btnScan.disabled = false;
          qrReaderDiv.style.display = "none";
        }).catch(console.error);
      },
      (errorMessage) => {
        // opcional: mostrar error en consola o ignorar
      }
    ).catch((err) => {
      alert("No se pudo iniciar la cámara para escanear el código QR.");
      console.error(err);
      btnScan.disabled = false;
      qrReaderDiv.style.display = "none";
    });
  });

  btnUpload.addEventListener("click", () => {
    fileInput.value = null;
    fileInput.click();
  });

  fileInput.addEventListener("change", async (e) => {
    if (e.target.files.length === 0) return;

    const file = e.target.files[0];

    if (!file.type.startsWith("image/")) {
      alert("El archivo seleccionado no es una imagen válida.");
      return;
    }

    try {
      if (!html5QrCode) {
        const divOculto = document.createElement("div");
        divOculto.style.display = "none";
        divOculto.id = "qr-reader-file";
        document.body.appendChild(divOculto);
        html5QrCode = new Html5Qrcode("qr-reader-file");
      }

      const result = await html5QrCode.scanFile(file, true);
      procesarTexto(result);
    } catch (err) {
  console.error("Error al leer QR desde imagen:", err);
  if (err.message) {
    alert(`Error específico: ${err.message}`);
  } else {
    alert("No se pudo leer el código QR de la imagen seleccionada. Asegúrese de que esté bien enfocada y clara.");
  }
}
  });
});


