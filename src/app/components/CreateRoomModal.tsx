'use client';
import React, { useState } from 'react';
import { X, Copy, Check, Lock, Globe } from 'lucide-react';
import { useForm } from 'react-hook-form';

interface Props { onClose: () => void; }

interface FormData {
  roomName: string;
  problem: string;
  language: string;
  maxParticipants: string;
  visibility: 'public' | 'private';
}

const PROBLEMS_SHORT = [
  { id: 'prob-001', label: '1. Two Sum — Easy' },
  { id: 'prob-003', label: '3. Longest Substring Without Repeating Characters — Medium' },
  { id: 'prob-042', label: '42. Trapping Rain Water — Hard' },
  { id: 'prob-146', label: '146. LRU Cache — Medium' },
  { id: 'prob-200', label: '200. Number of Islands — Medium' },
];

const GENERATED_CODE = 'k8pz3m';

export default function CreateRoomModal({ onClose }: Props) {
  const [copied, setCopied] = useState(false);
  const [created, setCreated] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      roomName: '',
      problem: 'prob-001',
      language: 'python',
      maxParticipants: '4',
      visibility: 'public',
    },
  });

  function copyCode() {
    navigator.clipboard.writeText(GENERATED_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function onSubmit() {
    setCreated(true);
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-card border border-border rounded-xl w-full max-w-md shadow-2xl slide-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="text-base font-semibold text-foreground">Create Collaboration Room</h2>
          <button onClick={onClose} className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
            <X size={16} />
          </button>
        </div>

        {!created ? (
          <form onSubmit={handleSubmit(onSubmit)} className="px-5 py-4 space-y-4">
            {/* Room name */}
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                Room Name
              </label>
              <input
                {...register('roomName', { required: 'Room name is required', minLength: { value: 3, message: 'At least 3 characters' } })}
                placeholder="e.g. FAANG Interview Prep"
                className="input-field"
              />
              {errors.roomName && (
                <p className="text-xs text-danger mt-1">{errors.roomName.message}</p>
              )}
            </div>

            {/* Problem */}
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                Problem
              </label>
              <select {...register('problem')} className="select-field w-full py-2.5 text-sm">
                {PROBLEMS_SHORT.map(p => (
                  <option key={`create-prob-${p.id}`} value={p.id}>{p.label}</option>
                ))}
              </select>
            </div>

            {/* Language + Max participants */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Language
                </label>
                <select {...register('language')} className="select-field w-full py-2.5 text-sm">
                  <option value="python">Python</option>
                  <option value="javascript">JavaScript</option>
                  <option value="java">Java</option>
                  <option value="cpp">C++</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Max Participants
                </label>
                <select {...register('maxParticipants')} className="select-field w-full py-2.5 text-sm">
                  <option value="2">2 people</option>
                  <option value="3">3 people</option>
                  <option value="4">4 people</option>
                  <option value="6">6 people</option>
                </select>
              </div>
            </div>

            {/* Visibility */}
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                Visibility
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['public', 'private'] as const).map(v => (
                  <label key={`vis-${v}`} className="flex items-center gap-2 p-2.5 rounded-lg border border-border cursor-pointer hover:border-primary/50 transition-all has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <input {...register('visibility')} type="radio" value={v} className="hidden" />
                    {v === 'public' ? <Globe size={14} className="text-muted-foreground" /> : <Lock size={14} className="text-muted-foreground" />}
                    <span className="text-sm font-medium text-foreground capitalize">{v}</span>
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" className="btn-submit w-full justify-center py-2.5">
              Create Room
            </button>
          </form>
        ) : (
          <div className="px-5 py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-success/10 border border-success/20 flex items-center justify-center mx-auto">
              <Check size={20} className="text-success" />
            </div>
            <div>
              <p className="text-base font-semibold text-foreground">Room Created!</p>
              <p className="text-sm text-muted-foreground mt-1">Share this code with your teammates</p>
            </div>
            <div className="flex items-center gap-2 bg-secondary border border-border rounded-lg px-4 py-3">
              <span className="flex-1 text-center font-mono text-2xl font-bold text-foreground tracking-[0.3em]">
                {GENERATED_CODE}
              </span>
              <button onClick={copyCode} className="w-8 h-8 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all">
                {copied ? <Check size={14} className="text-success" /> : <Copy size={14} />}
              </button>
            </div>
            <button
              onClick={onClose}
              className="btn-run w-full justify-center py-2.5"
            >
              Go to Room
            </button>
          </div>
        )}
      </div>
    </div>
  );
}