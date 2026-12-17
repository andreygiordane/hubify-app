import React from 'react';
import { CornerUpLeft, Forward, Copy, Pin, PinOff, Pencil, Trash2 } from 'lucide-react';

export const REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '🙏'];

// Opções de uma mensagem (pressionar no celular): reações em cima, ações embaixo
export default function MessageSheet({ message, myReaction, canEdit, isMine, onClose, onReact, onReply, onForward, onPin, onEdit, onDelete }) {
  const item = (Icon, label, action, danger) => (
    <button onClick={() => { onClose(); action(); }} className={`w-full h-12 px-5 flex items-center gap-3 text-[15px] active:bg-hover hover:bg-hover ${danger ? 'text-danger' : 'text-ink'}`}>
      <Icon className="w-[18px] h-[18px]" /> {label}
    </button>
  );
  return (
    <div className="fixed inset-0 z-[300] flex flex-col justify-end md:justify-center md:items-center bg-black/45 animate-fade-in select-none" onClick={onClose}>
      <div role="dialog" aria-label="Opções da mensagem" onClick={(e) => e.stopPropagation()} className="bg-surface rounded-t-3xl md:rounded-3xl shadow-pop w-full md:w-80 animate-slide-up overflow-hidden" style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}>
        <div className="flex justify-around px-3 py-3 border-b border-line">
          {REACTIONS.map(emoji => (
            <button key={emoji} onClick={() => { onClose(); onReact(emoji); }} className={`w-11 h-11 rounded-full text-[26px] leading-none ${myReaction === emoji ? 'bg-hover' : ''}`}>{emoji}</button>
          ))}
        </div>
        <p className="px-5 py-2 text-xs text-ink-3 truncate">{message.text || message.attachment?.name || 'Mensagem'}</p>
        {item(CornerUpLeft, 'Responder', onReply)}
        {item(Forward, 'Encaminhar', onForward)}
        {message.text && item(Copy, 'Copiar', () => navigator.clipboard.writeText(message.text))}
        {item(message.pinnedAt ? PinOff : Pin, message.pinnedAt ? 'Desafixar' : 'Fixar', onPin)}
        {canEdit && item(Pencil, 'Editar', onEdit)}
        {isMine && item(Trash2, 'Apagar', onDelete, true)}
      </div>
    </div>
  );
}
