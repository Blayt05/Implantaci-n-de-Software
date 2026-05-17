import { BarChart3, CheckCircle2, Clock3, LayoutDashboard, Settings, Users2 } from 'lucide-react';

export const navigation = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/tasks', label: 'Tasks', icon: Users2 },
  { href: '/settings', label: 'Settings', icon: Settings }
];

export const summaryStats = [
  { label: 'Completadas', value: '32%', tone: 'teal' },
  { label: 'En pausa', value: '25%', tone: 'indigo' },
  { label: 'En progreso', value: '25%', tone: 'sky' },
  { label: 'Pendientes', value: '18%', tone: 'rose' }
];

export const chartData = [
  { name: 'Completed', value: 32, color: '#0f766e' },
  { name: 'On Hold', value: 25, color: '#6366f1' },
  { name: 'On Progress', value: 25, color: '#38bdf8' },
  { name: 'Pending', value: 18, color: '#f97316' }
];

export const dashboardHighlights = [
  {
    title: 'Entrega del sprint',
    value: '87%',
    detail: 'Cierre estimado en 4 días hábiles',
    icon: CheckCircle2
  },
  {
    title: 'Bloqueos activos',
    value: '03',
    detail: 'Revisar dependencias de diseño',
    icon: Clock3
  },
  {
    title: 'Tareas visibles',
    value: '18',
    detail: 'Trabajo repartido en 3 columnas',
    icon: BarChart3
  }
];

export const kanbanColumns = [
  {
    title: 'Backlog',
    accent: 'from-blue-500/10 to-cyan-500/10',
    tasks: [
      {
        title: 'Especificación de Requerimientos',
        description: 'Documentar funcionalidades principales y criterios de aceptación para el MVP.',
        stats: '8 docs',
        date: '10 Days',
        people: ['IS', 'DV', 'JG']
      },
      {
        title: 'Arquitectura de Sistema',
        description: 'Definir la estructura general, patrones de diseño y componentes reutilizables.',
        stats: '5 docs',
        date: '10 Days',
        people: ['DS', 'RM', 'KL']
      },
      {
        title: 'Plan de Testing',
        description: 'Estrategia de pruebas, casos de uso críticos y criterios de validación.',
        stats: '6 docs',
        date: '10 Days',
        people: ['QA', 'JV', 'MG']
      }
    ]
  },
  {
    title: 'In progress',
    accent: 'from-purple-500/10 to-indigo-500/10',
    tasks: [
      {
        title: 'Desarrollo Frontend',
        description: 'Implementación de componentes UI, navegación y estado global con Next.js.',
        stats: '12 docs',
        date: '8 Days',
        people: ['IS', 'DV', 'RM']
      },
      {
        title: 'Integración de APIs',
        description: 'Conectar endpoints backend, manejo de errores y validación de datos.',
        stats: '7 docs',
        date: '8 Days',
        people: ['DS', 'JG', 'RL']
      },
      {
        title: 'Seguridad y Autenticación',
        description: 'Implementar JWT, validaciones de permisos y protección de datos sensibles.',
        stats: '6 docs',
        date: '8 Days',
        people: ['KL', 'MG', 'JV']
      }
    ]
  },
  {
    title: 'Completed',
    accent: 'from-green-500/10 to-emerald-500/10',
    tasks: [
      {
        title: 'Base de Datos Diseñada',
        description: 'Esquema normalizado, índices y relaciones validadas en producción.',
        stats: '4 docs',
        date: 'Completed',
        people: ['IS', 'DS', 'KL']
      },
      {
        title: 'Configuración DevOps',
        description: 'Pipeline CI/CD, logs centralizados y métricas de monitoreo en vivo.',
        stats: '5 docs',
        date: 'Completed',
        people: ['RM', 'JG', 'QA']
      },
      {
        title: 'Documentación Técnica',
        description: 'Guías de instalación, API docs y runbooks para soporte en producción.',
        stats: '8 docs',
        date: 'Completed',
        people: ['DV', 'MG', 'JV']
      }
    ]
  }
];

export const profileDefaults = {
  name: 'Dev Engineer',
  role: 'Software Architect',
  location: 'México',
  country: 'México',
  status: 'active-development',
  phone: '+52 1234567890',
  email: 'dev@implantacion.com',
  timezone: 'CST -6'
};
