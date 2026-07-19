export type ContactType = 'person' | 'place';

export interface Contact {
  id: string;
  name: string;
  subtitle: string;
  emoji: string;
  color: string;
  bg: string;
  type: ContactType;
  // Categorías disponibles para este contacto
  categories: string[];
  // Shortcuts por categoría
  shortcuts: Record<string, Shortcut[]>;
  // Sugerencias de IA de ejemplo (se sobreescriben con respuestas reales)
  exampleSuggestions: string[];
  // Ubicación GPS opcional para detección automática
  location?: { lat: number; lng: number; radiusMeters: number };
}

export interface Shortcut {
  id: string;
  text: string;
  trigger: 'single' | 'double' | 'long'; // tipo de clic
  icon: string; // nombre de icono (Ionicons)
  urgent?: boolean;
  wide?: boolean; // ocupa las dos columnas
}

export const DEFAULT_CONTACTS: Contact[] = [
  {
    id: 'jorge',
    name: 'Jorge',
    subtitle: 'Amigo',
    emoji: 'JO',
    color: '#007AFF',
    bg: 'rgba(0,122,255,0.1)',
    type: 'person',
    categories: ['Social', 'Básico', 'Urgente'],
    shortcuts: {
      Social: [
        { id: 's1', text: '¿Qué tal todo?', trigger: 'single', icon: 'happy-outline' },
        { id: 's2', text: 'Te llamo luego', trigger: 'single', icon: 'call-outline' },
        { id: 's3', text: 'Quedamos mañana', trigger: 'double', icon: 'calendar-outline' },
        { id: 's4', text: 'Vale, genial', trigger: 'single', icon: 'checkmark-outline' },
      ],
      Básico: [
        { id: 'b1', text: 'Sí', trigger: 'single', icon: 'checkmark-outline' },
        { id: 'b2', text: 'No', trigger: 'single', icon: 'close-outline' },
        { id: 'b3', text: 'Gracias', trigger: 'single', icon: 'heart-outline' },
        { id: 'b4', text: 'Un momento', trigger: 'double', icon: 'time-outline' },
      ],
      Urgente: [
        { id: 'u1', text: 'Necesito ayuda', trigger: 'long', icon: 'alert-circle-outline', urgent: true, wide: true },
        { id: 'u2', text: 'Llama al 112', trigger: 'long', icon: 'call-outline', urgent: true },
        { id: 'u3', text: 'Tengo dolor', trigger: 'single', icon: 'medkit-outline', urgent: true },
      ],
    },
    exampleSuggestions: [
      '¿Quedamos mañana?',
      'Estoy bien, gracias por preguntar',
      'Necesito contarte algo',
    ],
  },
  {
    id: 'carnicero',
    name: 'Carnicero',
    subtitle: 'Mercado',
    emoji: '🥩',
    color: '#FF3B30',
    bg: 'rgba(255,59,48,0.1)',
    type: 'place',
    categories: ['Pedido', 'Básico', 'Urgente'],
    shortcuts: {
      Pedido: [
        { id: 'p1', text: '500 g de pechuga', trigger: 'single', icon: 'restaurant-outline' },
        { id: 'p2', text: '1 kg de ternera picada', trigger: 'single', icon: 'restaurant-outline' },
        { id: 'p3', text: 'Costillas, sin hueso', trigger: 'double', icon: 'restaurant-outline' },
        { id: 'p4', text: '¿Tiene lomo fresco?', trigger: 'double', icon: 'search-outline' },
        { id: 'p5', text: 'Envuélvamelo, por favor', trigger: 'single', icon: 'cube-outline' },
        { id: 'p6', text: '¿Cuánto es en total?', trigger: 'single', icon: 'cash-outline' },
      ],
      Básico: [
        { id: 'b1', text: 'Buenos días', trigger: 'single', icon: 'sunny-outline' },
        { id: 'b2', text: 'Gracias', trigger: 'single', icon: 'heart-outline' },
        { id: 'b3', text: 'Pago con tarjeta', trigger: 'single', icon: 'card-outline' },
        { id: 'b4', text: '¿Tiene algo de oferta?', trigger: 'double', icon: 'pricetag-outline' },
      ],
      Urgente: [
        { id: 'u1', text: 'Necesito ayuda', trigger: 'long', icon: 'alert-circle-outline', urgent: true, wide: true },
        { id: 'u2', text: 'Llama al 112', trigger: 'long', icon: 'call-outline', urgent: true },
      ],
    },
    exampleSuggestions: [
      '500 g de pechuga fileteada, por favor',
      '¿Tiene costillas de cerdo hoy?',
      'Póngame lo de siempre',
    ],
  },
  {
    id: 'cafeteria',
    name: 'Cafetería',
    subtitle: 'Bar de siempre',
    emoji: '☕',
    color: '#FF9500',
    bg: 'rgba(255,149,0,0.1)',
    type: 'place',
    categories: ['Pedido', 'Básico', 'Urgente'],
    shortcuts: {
      Pedido: [
        { id: 'p1', text: 'Café con leche', trigger: 'single', icon: 'cafe-outline' },
        { id: 'p2', text: 'Cortado, por favor', trigger: 'single', icon: 'cafe-outline' },
        { id: 'p3', text: 'Zumo de naranja', trigger: 'double', icon: 'nutrition-outline' },
        { id: 'p4', text: 'Un sándwich mixto', trigger: 'double', icon: 'fast-food-outline' },
        { id: 'p5', text: 'La cuenta, por favor', trigger: 'single', icon: 'receipt-outline' },
        { id: 'p6', text: '¿Tiene bollería?', trigger: 'double', icon: 'search-outline' },
      ],
      Básico: [
        { id: 'b1', text: 'Buenos días', trigger: 'single', icon: 'sunny-outline' },
        { id: 'b2', text: 'Gracias', trigger: 'single', icon: 'heart-outline' },
        { id: 'b3', text: 'Con poco azúcar', trigger: 'single', icon: 'cafe-outline' },
        { id: 'b4', text: 'Para llevar', trigger: 'double', icon: 'bag-outline' },
      ],
      Urgente: [
        { id: 'u1', text: 'Necesito ayuda', trigger: 'long', icon: 'alert-circle-outline', urgent: true, wide: true },
        { id: 'u2', text: 'Llama al 112', trigger: 'long', icon: 'call-outline', urgent: true },
      ],
    },
    exampleSuggestions: [
      'Café con leche, por favor',
      'La cuenta cuando pueda',
      '¿Tiene mesa libre?',
    ],
  },
  {
    id: 'medico',
    name: 'Médico',
    subtitle: 'Clínica',
    emoji: '🩺',
    color: '#34C759',
    bg: 'rgba(52,199,89,0.1)',
    type: 'place',
    categories: ['Síntomas', 'Básico', 'Urgente'],
    shortcuts: {
      Síntomas: [
        { id: 's1', text: 'Me duele la cabeza', trigger: 'single', icon: 'body-outline' },
        { id: 's2', text: 'Tengo dolor en el pecho', trigger: 'long', icon: 'heart-outline', urgent: true },
        { id: 's3', text: 'No puedo dormir bien', trigger: 'single', icon: 'moon-outline' },
        { id: 's4', text: 'Tengo náuseas', trigger: 'single', icon: 'medical-outline' },
        { id: 's5', text: 'El dolor es un 7/10', trigger: 'double', icon: 'stats-chart-outline' },
        { id: 's6', text: 'Hace 3 días que tengo esto', trigger: 'double', icon: 'calendar-outline' },
      ],
      Básico: [
        { id: 'b1', text: 'Sí', trigger: 'single', icon: 'checkmark-outline' },
        { id: 'b2', text: 'No', trigger: 'single', icon: 'close-outline' },
        { id: 'b3', text: 'No entiendo', trigger: 'single', icon: 'help-outline' },
        { id: 'b4', text: '¿Puede repetirlo?', trigger: 'double', icon: 'repeat-outline' },
      ],
      Urgente: [
        { id: 'u1', text: 'Necesito ayuda urgente', trigger: 'long', icon: 'alert-circle-outline', urgent: true, wide: true },
        { id: 'u2', text: 'Llama al 112', trigger: 'long', icon: 'call-outline', urgent: true },
        { id: 'u3', text: 'Tengo mucho dolor', trigger: 'single', icon: 'medkit-outline', urgent: true },
      ],
    },
    exampleSuggestions: [
      'Llevo tres días con dolor de cabeza',
      'El dolor empeora por la noche',
      'Necesito que me recete algo',
    ],
  },
  {
    id: 'mama',
    name: 'Mamá',
    subtitle: 'Familia',
    emoji: 'MA',
    color: '#AF52DE',
    bg: 'rgba(175,82,222,0.1)',
    type: 'person',
    categories: ['Casa', 'Básico', 'Urgente'],
    shortcuts: {
      Casa: [
        { id: 'c1', text: 'Tengo hambre', trigger: 'single', icon: 'nutrition-outline' },
        { id: 'c2', text: 'Quiero agua', trigger: 'single', icon: 'water-outline' },
        { id: 'c3', text: 'Necesito ir al baño', trigger: 'single', icon: 'walk-outline' },
        { id: 'c4', text: 'Quiero dormir', trigger: 'double', icon: 'moon-outline' },
        { id: 'c5', text: 'Tengo frío', trigger: 'double', icon: 'snow-outline' },
        { id: 'c6', text: 'Tengo calor', trigger: 'double', icon: 'sunny-outline' },
      ],
      Básico: [
        { id: 'b1', text: 'Sí', trigger: 'single', icon: 'checkmark-outline' },
        { id: 'b2', text: 'No', trigger: 'single', icon: 'close-outline' },
        { id: 'b3', text: 'Gracias', trigger: 'single', icon: 'heart-outline' },
        { id: 'b4', text: 'Te quiero', trigger: 'single', icon: 'heart' },
      ],
      Urgente: [
        { id: 'u1', text: 'Necesito ayuda', trigger: 'long', icon: 'alert-circle-outline', urgent: true, wide: true },
        { id: 'u2', text: 'Llama al médico', trigger: 'long', icon: 'medical-outline', urgent: true },
        { id: 'u3', text: 'Tengo mucho dolor', trigger: 'single', icon: 'medkit-outline', urgent: true },
      ],
    },
    exampleSuggestions: [
      'Tengo hambre, ¿qué hay para comer?',
      '¿Puedes ayudarme con esto?',
      'Estoy bien, gracias',
    ],
  },
];
