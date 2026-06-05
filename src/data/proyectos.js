import { projects } from './links'

export const proyectos = [
  {
    nombre: 'Academic Management System',
    descripcion: 'Sistema de gestión académica construido con React y arquitectura por capas. Proyecto colaborativo que permite administrar estudiantes, cursos y calificaciones.',
    tech: ['React', 'JavaScript', 'CSS'],
    github: projects.academicManagement,
    tipo: 'colaborativo',
  },
  {
    nombre: 'City Builder Game',
    descripcion: 'Juego de construcción de ciudades desarrollado con JavaScript puro usando canvas/SVG. Proyecto colaborativo enfocado en lógica de juego sin frameworks.',
    tech: ['JavaScript', 'Canvas', 'SVG'],
    github: projects.cityBuilder,
    tipo: 'colaborativo',
  },
  {
    nombre: 'ReplyFast Chatbot',
    descripcion: 'Chatbot para WhatsApp integrado con OpenAI. Automatiza respuestas para negocios locales usando n8n como motor de flujos. Actualmente en producción con clientes reales.',
    tech: ['n8n', 'WhatsApp API', 'OpenAI'],
    github: null,
    tipo: 'personal',
  },
  {
    nombre: 'Pomodoro App',
    descripcion: 'Temporizador Pomodoro construido desde cero con JavaScript puro. Sin dependencias externas, enfocado en simplicidad y rendimiento.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    github: projects.pomodoro,
    tipo: 'personal',
  },
]
