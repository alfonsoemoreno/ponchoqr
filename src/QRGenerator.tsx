import { useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { toJpeg } from "html-to-image";
import "./App.css";

function QRGenerator() {
  const [url, setUrl] = useState("");
  const [showQR, setShowQR] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null);

  const handleGenerate = () => {
    setShowQR(true);
  };

  const handleDownload = async () => {
    if (qrRef.current === null) return;
    const dataUrl = await toJpeg(qrRef.current, { quality: 0.95 });
    const link = document.createElement("a");
    link.download = "qr-code.jpg";
    link.href = dataUrl;
    link.click();
  };

  return (
    <div className="container">
      <h1>Generador de QR</h1>
      <input
        type="text"
        placeholder="Ingresa la URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="input-url"
      />
      <button onClick={handleGenerate} className="btn-generate">
        Generar QR
      </button>
      {showQR && url && (
        <div className="qr-section">
          <div
            ref={qrRef}
            style={{ background: "#fff", padding: 16, display: "inline-block" }}
          >
            <QRCodeSVG value={url} size={256} />
            <span className="qr-year">{new Date().getFullYear()}</span>
          </div>
          <button onClick={handleDownload} className="btn-download">
            Descargar JPG
          </button>
        </div>
      )}
    </div>
  );
}

export default QRGenerator;
