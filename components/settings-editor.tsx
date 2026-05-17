'use client';

import { useMemo, useState } from 'react';
import { Camera, Mail, MapPin, Phone, Save, ShieldUser } from 'lucide-react';
import { profileDefaults } from '@/lib/mock-data';

const initialForm = {
  name: profileDefaults.name,
  role: profileDefaults.role,
  location: profileDefaults.location,
  country: profileDefaults.country,
  status: profileDefaults.status,
  phone: profileDefaults.phone,
  email: profileDefaults.email,
  timezone: profileDefaults.timezone
};

export function SettingsEditor() {
  const [form, setForm] = useState(initialForm);
  const [savedAt, setSavedAt] = useState('');

  const initials = useMemo(
    () =>
      form.name
        .split(' ')
        .map((part) => part[0])
        .slice(0, 2)
        .join(''),
    [form.name]
  );

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  }

  return (
    <section className="grid gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(360px,0.7fr)]">
      <div className="space-y-5">
        <div>
          <p className="section-label">Account settings</p>
          <h1 className="page-title mt-2">Profile</h1>
          <p className="subtle-text mt-3 max-w-2xl">
            Ajusta la información del perfil y ve el resultado al instante en la tarjeta de vista previa.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="panel space-y-5 p-6">
          <div className="flex items-center gap-4 rounded-[1.5rem] border border-dashed border-sky-200 bg-sky-50/60 p-4">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-slate-900 to-slate-500 text-lg font-bold text-white">
              {initials}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-slate-900">Foto de perfil</p>
              <p className="text-sm text-slate-500">Usa una imagen limpia y reconocible para la entrega.</p>
            </div>
            <button type="button" className="button-secondary gap-2">
              <Camera className="h-4 w-4" />
              Change
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">Nombre completo</span>
              <input className="input-base" value={form.name} onChange={(event) => updateField('name', event.target.value)} />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">Rol</span>
              <input className="input-base" value={form.role} onChange={(event) => updateField('role', event.target.value)} />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">Ubicación</span>
              <input className="input-base" value={form.location} onChange={(event) => updateField('location', event.target.value)} />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">País</span>
              <input className="input-base" value={form.country} onChange={(event) => updateField('country', event.target.value)} />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">Estado</span>
              <input className="input-base" value={form.status} onChange={(event) => updateField('status', event.target.value)} />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">Zona horaria</span>
              <input className="input-base" value={form.timezone} onChange={(event) => updateField('timezone', event.target.value)} />
            </label>
            <label className="space-y-2 md:col-span-2">
              <span className="text-sm font-medium text-slate-700">Correo electrónico</span>
              <input
                type="email"
                className="input-base"
                value={form.email}
                onChange={(event) => updateField('email', event.target.value)}
              />
            </label>
            <label className="space-y-2 md:col-span-2">
              <span className="text-sm font-medium text-slate-700">Teléfono</span>
              <input className="input-base" value={form.phone} onChange={(event) => updateField('phone', event.target.value)} />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
            <p className="text-sm text-slate-500">
              {savedAt ? `Último guardado: ${savedAt}` : 'Los cambios se reflejan en la vista previa en tiempo real.'}
            </p>
            <button type="submit" className="button-primary gap-2">
              <Save className="h-4 w-4" />
              Guardar cambios
            </button>
          </div>
        </form>
      </div>

      <aside className="panel flex flex-col items-center p-6 text-center">
        <div className="mb-4 grid h-36 w-36 place-items-center rounded-full border-[6px] border-fuchsia-500/80 bg-gradient-to-br from-slate-900 to-slate-600 text-4xl font-bold text-white shadow-soft">
          {initials}
        </div>
        <h2 className="font-display text-2xl font-semibold text-slate-900">{form.name}</h2>
        <p className="mt-2 text-sm text-slate-500">{form.location}</p>
        <p className="text-sm text-slate-500">{form.country}</p>

        <div className="mt-6 w-full space-y-3 border-t border-border pt-6 text-left">
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
            <ShieldUser className="h-4 w-4 text-slate-500" />
            <span className="text-sm text-slate-700">{form.role}</span>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
            <MapPin className="h-4 w-4 text-slate-500" />
            <span className="text-sm text-slate-700">{form.status}</span>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
            <Phone className="h-4 w-4 text-slate-500" />
            <span className="text-sm text-slate-700">{form.phone}</span>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
            <Mail className="h-4 w-4 text-slate-500" />
            <span className="text-sm text-slate-700">{form.email}</span>
          </div>
        </div>
      </aside>
    </section>
  );
}
