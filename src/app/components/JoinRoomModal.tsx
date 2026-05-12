'use client';
import React from 'react';
import { X, Hash, ArrowRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';

interface Props { onClose: () => void; }
interface FormData { code: string; }

export default function JoinRoomModal({ onClose }: Props) {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  function onSubmit() {
    router.push('/collaborative-code-editor');
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-card border border-border rounded-xl w-full max-w-sm shadow-2xl slide-up"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">Join a Room</h2>
          <button onClick={onClose} className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
            <X size={16} />
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="px-5 py-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
              Room Code
            </label>
            <p className="text-xs text-muted-foreground mb-2">Enter the 6-character code shared by your teammate</p>
            <div className="relative">
              <Hash size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                {...register('code', {
                  required: 'Room code is required',
                  pattern: { value: /^[a-z0-9]{6}$/i, message: 'Code must be 6 alphanumeric characters' },
                })}
                placeholder="e.g. 7f3k9p"
                maxLength={6}
                className="input-field pl-8 font-mono tracking-widest text-center text-lg uppercase"
              />
            </div>
            {errors.code && (
              <p className="text-xs text-danger mt-1">{errors.code.message}</p>
            )}
          </div>
          <button type="submit" className="btn-run w-full justify-center py-2.5">
            Join Room <ArrowRight size={14} />
          </button>
        </form>
      </div>
    </div>
  );
}