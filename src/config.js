
export const settings = {
  // 0.4 = tenang, 1 = default, 1.5 = intens.
  // Mempengaruhi jarak gerak, kekuatan magnetic, tilt, parallax & gerak kamera.
  intensity: 1,

  // Jumlah partikel latar belakang per jenis perangkat
  particles: { desktop: 1800, tablet: 900, mobile: 500 },

  // Jumlah objek geometri melayang (instancing)
  floatingObjects: { desktop: 27, tablet: 15, mobile: 20 },

  // Jumlah titik pada cangkang partikel di sekitar core
  coreSparkles: { desktop: 260, tablet: 160, mobile: 150 },

  // Durasi minimum loading screen (detik)
  loadingDuration: 4.0,
}

// Kalikan nilai jarak/kekuatan dengan intensitas
export const amp = (value) => value * settings.intensity
