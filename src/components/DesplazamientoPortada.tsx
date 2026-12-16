"use client";

import { useEffect } from "react";

// En el Inicio, cada sección se siente como una pantalla aparte: al empezar a
// bajar (o subir) desde el borde de una sección, la página se desliza sola
// hasta el principio de la siguiente (o de la anterior). Las secciones más
// altas que la pantalla se recorren con normalidad por dentro, y el
// deslizamiento llega cuando se alcanza su final. Una sección marcada con
// data-continua se trata como parte de la anterior. Si la persona pidió menos
// movimiento, no hace nada.
const DURACION = 1000;
const ALTO_ENCABEZADO = 73;
const MARGEN = 4;

const suavizar = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function DesplazamientoPortada() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animando = false;
    let ultimaRueda = 0;
    let ultimaFuerza = 0;
    let reposo = 0;
    let toqueY: number | null = null;
    let toqueX = 0;
    let toqueGuiado = false;

    // Tramos de la página: dónde empieza cada uno (dejando sitio al encabezado
    // fijo) y dónde termina (su final pegado al borde inferior de la pantalla).
    const tramos = () => {
      const bloques = [
        ...document.querySelectorAll<HTMLElement>("main > section:not([data-continua]), body > footer"),
      ];
      const maximo = document.documentElement.scrollHeight - window.innerHeight;
      return bloques.map((b, i) => {
        const arriba = b.getBoundingClientRect().top + window.scrollY;
        const siguiente = bloques[i + 1];
        const abajo = siguiente ? siguiente.getBoundingClientRect().top + window.scrollY : document.documentElement.scrollHeight;
        const inicio = Math.min(maximo, Math.max(0, arriba - (i === 0 ? 0 : ALTO_ENCABEZADO)));
        const fin = Math.min(maximo, Math.max(inicio, abajo - window.innerHeight));
        return { inicio, fin };
      });
    };

    const ir = (a: number) => {
      animando = true;
      const desde = window.scrollY;
      const comienzo = performance.now();
      const paso = (ahora: number) => {
        const t = Math.min(1, (ahora - comienzo) / DURACION);
        window.scrollTo({ top: desde + (a - desde) * suavizar(t), behavior: "instant" });
        if (t < 1) requestAnimationFrame(paso);
        else {
          animando = false;
          reposo = performance.now() + 4000;
        }
      };
      requestAnimationFrame(paso);
    };

    // A dónde debe deslizarse un gesto hacia abajo (+1) o arriba (-1);
    // null si se deja el desplazamiento normal.
    const objetivo = (sentido: 1 | -1): number | null => {
      const y = window.scrollY;
      const t = tramos();
      let i = 0;
      while (i + 1 < t.length && t[i + 1].inicio <= y + MARGEN) i++;
      const actual = t[i];
      if (!actual) return null;
      if (sentido > 0) {
        if (y < actual.fin - MARGEN) return null; // aún queda sección por recorrer
        const sig = t[i + 1];
        return sig && sig.inicio > y + MARGEN ? sig.inicio : null;
      }
      const ant = t[i - 1];
      if (y <= actual.inicio + MARGEN) return ant && ant.fin < y - MARGEN ? ant.fin : null;
      // Subiendo desde la sección siguiente, ya asoma el final de esta: se
      // desliza hasta su final (o su principio, si cabe en pantalla).
      if (y > actual.fin + MARGEN) return actual.fin;
      // Dentro de una sección: si cabe en pantalla, vuelve a su principio;
      // si es más alta, se recorre con normalidad.
      return actual.fin <= actual.inicio + MARGEN ? actual.inicio : null;
    };

    const rueda = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX) || e.deltaY === 0) return;
      const ahora = performance.now();
      const fuerza = Math.abs(e.deltaY);
      const seguido = ahora - ultimaRueda < 160;
      // Un golpe nuevo: tras una pausa, o uno más fuerte que el anterior
      // (la inercia del trackpad siempre va perdiendo fuerza).
      const nuevo = !seguido || fuerza > ultimaFuerza * 1.3 + 2;
      ultimaRueda = ahora;
      ultimaFuerza = fuerza;
      if (animando) return e.preventDefault();
      // Tras un deslizamiento se descarta la inercia que queda del mismo gesto
      // (hasta que llega un golpe nuevo; como mucho, unos segundos).
      if (nuevo) reposo = 0;
      if (ahora < reposo) return e.preventDefault();
      const a = objetivo(e.deltaY > 0 ? 1 : -1);
      if (a === null) return;
      e.preventDefault();
      ir(a);
    };

    const tocar = (e: TouchEvent) => {
      toqueY = e.touches[0]?.clientY ?? null;
      toqueX = e.touches[0]?.clientX ?? 0;
      toqueGuiado = false;
    };
    const mover = (e: TouchEvent) => {
      if (animando || toqueGuiado) return e.preventDefault();
      if (toqueY === null) return;
      const dy = toqueY - (e.touches[0]?.clientY ?? toqueY);
      const dx = toqueX - (e.touches[0]?.clientX ?? toqueX);
      if (Math.abs(dy) < 12 && Math.abs(dx) < 12) return;
      toqueY = null;
      // Un gesto de lado (las tiras de canastas) no se toca.
      if (Math.abs(dx) > Math.abs(dy)) return;
      const a = objetivo(dy > 0 ? 1 : -1);
      if (a === null) return;
      toqueGuiado = true;
      e.preventDefault();
      ir(a);
    };

    const tecla = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.altKey || e.ctrlKey || e.metaKey || el.closest("input, textarea, select, button, [contenteditable]")) return;
      const abajo = ["ArrowDown", "PageDown"].includes(e.key) || (e.key === " " && !e.shiftKey);
      const arriba = ["ArrowUp", "PageUp"].includes(e.key) || (e.key === " " && e.shiftKey);
      if (!abajo && !arriba) return;
      if (animando) return e.preventDefault();
      const a = objetivo(abajo ? 1 : -1);
      if (a === null) return;
      e.preventDefault();
      ir(a);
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
