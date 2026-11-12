// State bersama antara DOM/GSAP dan scene Three.js.
// Dibaca di setiap frame oleh komponen 3D (tanpa memicu re-render React).
export const sceneState = {
  scroll: 0,            // 0..1 progres scroll seluruh halaman
  warp: 0,              // 0..1 efek "lompatan kamera" saat berpindah section
  mouse: { x: 0, y: 0 }, // -1..1
  motion: 1,            // pengali kecepatan gerak (kecil jika prefers-reduced-motion)
}
