# Pulse Board

Frontend en Next.js + Tailwind para presentar una implantación funcional de tres pantallas principales:

- Dashboard con gráfica de pastel y métricas resumidas.
- Tasks con tablero Kanban de tres columnas.
- Settings con perfil editable y vista previa en vivo.

## Tecnologías

- Next.js 14
- React 18
- Tailwind CSS
- Recharts
- Lucide React

## Cómo funciona

El proyecto usa App Router y una estructura de componentes reutilizables:

- `app/dashboard/page.tsx` monta el resumen general.
- `app/tasks/page.tsx` monta el tablero Kanban.
- `app/settings/page.tsx` monta el editor de perfil.
- `components/app-shell.tsx` comparte el header, sidebar y navegación.
- `components/dashboard-pie-chart.tsx` dibuja la gráfica principal.
- `components/task-board.tsx` renderiza el Kanban.
- `components/settings-editor.tsx` administra el formulario del perfil.

## Ejecución local

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Build de producción

```bash
npm run build
npm run start
```

## Estructura útil para explicar la implantación

- El sistema es 100% frontend y no depende de API ni base de datos.
- Los datos son mockeados en `lib/mock-data.ts` para que la demo sea estable.
- La navegación entre secciones está resuelta por rutas de Next.js.
- La edición del perfil funciona con estado local en el navegador.

## Puntos para tu informe

- Entorno utilizado: desarrollo local con Next.js.
- Despliegue sugerido: Vercel o Netlify con `npm run build`.
- Validación funcional: navegación, gráfica, tablero Kanban y edición de perfil.
