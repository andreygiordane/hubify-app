import { useRef } from 'react';

const HOLD_MS = 450;   // tempo pressionando para abrir as opções
const REPLY_PX = 60;   // quanto puxar para a direita para responder

// Gestos do celular nas mensagens: puxar para a direita responde, pressionar abre as opções
export function useMessageGestures({ onReply, onHold }) {
  const g = useRef(null);
  const swallowClick = useRef(false);

  const reset = () => {
    const s = g.current;
    if (!s) return;
    clearTimeout(s.timer);
    s.el.style.transition = 'transform .18s ease-out';
    s.el.style.transform = '';
    g.current = null;
  };

  return (msg) => ({
    onTouchStart: (e) => {
      reset();
      swallowClick.current = false;
      if (e.touches.length !== 1) return;
      const { clientX: x, clientY: y } = e.touches[0];
      const el = e.currentTarget;
      g.current = { x, y, el, dx: 0, swiping: false };
      g.current.timer = setTimeout(() => {
        swallowClick.current = true;
        navigator.vibrate?.(15);
        reset();
        onHold(msg);
      }, HOLD_MS);
    },
    onTouchMove: (e) => {
      const s = g.current;
      if (!s) return;
      const dx = e.touches[0].clientX - s.x;
      const dy = e.touches[0].clientY - s.y;
      if (!s.swiping) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        clearTimeout(s.timer);
        // Rolagem vertical, puxar para a esquerda ou gesto "voltar" da borda do iOS: ignora
        if (dx <= 0 || Math.abs(dy) > dx || s.x < 24) return reset();
        s.swiping = true;
        swallowClick.current = true;
      }
      s.dx = Math.max(0, Math.min(dx, 90));
      s.el.style.transition = 'none';
      s.el.style.transform = `translateX(${s.dx}px)`;
    },
    onTouchEnd: (e) => {
      const reply = g.current?.swiping && g.current.dx >= REPLY_PX;
      reset();
      if (swallowClick.current && e.cancelable) e.preventDefault();
      if (reply) onReply(msg);
    },
    onTouchCancel: reset,
    // Impede que o toque longo ou o arraste também abram a foto/arquivo
    onClickCapture: (e) => {
      if (!swallowClick.current) return;
      swallowClick.current = false;
      e.preventDefault();
      e.stopPropagation();
    },
  });
}
