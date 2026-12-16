"use client";

import { useEffect } from "react";

// En el Inicio, la portada funciona como una pantalla aparte: al empezar a
// bajar desde ella, la página se desliza sola hasta la sección siguiente, y al
// subir desde justo debajo vuelve a la portada. El resto de la página se
// desplaza con normalidad. Si la persona pidió menos movimiento, no hace nada.
const DURACION = 1100;
const ALTO_ENCABEZADO = 73;

const suavizar = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function DesplazamientoPortada() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const portada = document.querySelector<HTMLElement>("section.portada");
    if (!portada) return;

    let animando = false;
    let ultimaRueda = 0;
    let toqueY: number | null = null;

    // Dónde empieza la sección siguiente, dejando sitio al encabezado fijo.
    const destino = () => portada.offsetTop + portada.offsetHeight - ALTO_ENCABEZADO;
    // Zona en la que se guía el desplazamiento: entre la portada y la sección siguiente.
    const enZona = () => window.scrollY < destino() - 2;
    const justoDebajo = () => Math.abs(window.scrollY - destino()) < 4;

    const ir = (a: number) => {
      animando = true;
      const desde = window.scrollY;
      const inicio = performance.now();
      const paso = (ahora: number) => {
        const t = Math.min(1, (ahora - inicio) / DURACION);
        window.scrollTo({ top: desde + (a - desde) * suavizar(t), behavior: "instant" });
        if (t < 1) requestAnimationFrame(paso);
        else animando = false;
      };
      requestAnimationFrame(paso);
    };

    // Decide si un gesto hacia abajo (+1) o hacia arriba (-1) se guía.
    const guiar = (sentido: 1 | -1) => {
      if (sentido > 0 && enZona()) return ir(destino()), true;
      if (sentido < 0 && (enZona() || justoDebajo()) && window.scrollY > 0) return ir(0), true;
      return false;
    };

    const rueda = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      const ahora = performance.now();
      const seguido = ahora - ultimaRueda < 220;
      ultimaRueda = ahora;
      // Mientras dura el deslizamiento, y la inercia del trackpad que lo
      // provocó, se ignoran los demás golpes de rueda.
      if (animando || (seguido && (enZona() || justoDebajo()))) {
        if (animando || enZona()) e.preventDefault();
        return;
      }
      if (e.deltaY !== 0 && guiar(e.deltaY > 0 ? 1 : -1)) e.preventDefault();
    };

    const tocar = (e: TouchEvent) => {
      toqueY = e.touches[0]?.clientY ?? null;
    };
    const mover = (e: TouchEvent) => {
      if (toqueY === null) return;
      if (animando) return e.preventDefault();
      const dy = toqueY - (e.touches[0]?.clientY ?? toqueY);
      if (Math.abs(dy) < 12) return;
      toqueY = null;
      if (guiar(dy > 0 ? 1 : -1)) e.preventDefault();
    };

    const tecla = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.altKey || e.ctrlKey || e.metaKey || el.closest("input, textarea, select, [contenteditable]")) return;
      const abajo = ["ArrowDown", "PageDown"].includes(e.key) || (e.key === " " && !e.shiftKey);
      const arriba = ["ArrowUp", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey);
      if (animando && (abajo || arriba)) return e.preventDefault();
      if ((abajo && guiar(1)) || (arriba && guiar(-1))) e.preventDefault();
    };

    window.addEventListener("wheel", rueda, { passive: false });
    window.addEventListener("touchstart", tocar, { passive: true });
    window.addEventListener("touchmove", mover, { passive: false });
    window.addEventListener("keydown", tecla);
    return () => {
      window.removeEventListener("wheel", rueda);
      window.removeEventListener("touchstart", tocar);
      window.removeEventListener("touchmove", mover);
      window.removeEventListener("keydown", tecla);
    };
  }, []);

  return null;
}
