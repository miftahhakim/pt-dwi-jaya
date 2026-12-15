function FloatingWhatsApp() {
  // ==========================================
  // ISI NOMOR WHATSAPP DI SINI
  // Format: 628xxx... (tanpa +, tanpa spasi)
  // ==========================================

  const waList = [
    {
      label: "Marketing / Admin", // Nama jabatan/panggilan
      number: "6281322146630", // Nomor WA 1
      message:
        "Halo CV Dwi Jaya, saya ingin bertanya tentang penawaran proyek.",
    },
    {
      label: "Owner / Direksi", // Nama jabatan/panggilan
      number: "6285216173239", // Nomor WA 2 (GANTI SESUAI ASLI)
      message: "Halo, saya ingin menghubungi manajemen CV Dwi Jaya.",
    },
  ];

  return (
    <div className="floating-wa-container">
      {waList.map((wa, index) => {
        const whatsappUrl = `https://wa.me/${wa.number}?text=${encodeURIComponent(wa.message)}`;

        return (
          <a
            key={index}
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="floating-wa-btn"
            aria-label={`Chat ${wa.label}`}
          >
            <i className="bi bi-whatsapp"></i>
            {/* Tooltip nama orang/jabatan saat hover */}
            <span className="wa-tooltip">{wa.label}</span>
          </a>
        );
      })}
    </div>
  );
}

export default FloatingWhatsApp;
