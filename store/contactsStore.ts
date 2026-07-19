import { create } from 'zustand';
import { Contact, DEFAULT_CONTACTS } from '@/constants/contacts';
import db from '@/lib/db';

interface ContactsState {
  contacts: Contact[];
  activeContactId: string | null;
  activeContact: Contact | null;
  activeCategoryIndex: number;

  load: () => void;
  setActiveContact: (id: string) => void;
  setActiveCategoryIndex: (i: number) => void;
  upsert: (contact: Contact) => void;
  remove: (id: string) => void;
}

export const useContacts = create<ContactsState>((set, get) => ({
  contacts: [],
  activeContactId: null,
  activeContact: null,
  activeCategoryIndex: 0,

  load: () => {
    try {
      const rows = db.getAllSync<{ id: string; data: string }>(
        'SELECT id, data FROM contacts ORDER BY sort_order ASC'
      );
      if (rows.length === 0) {
        // Primera vez: sembrar con los contactos por defecto
        const stmt = db.prepareSync(
          'INSERT OR IGNORE INTO contacts (id, name, subtitle, emoji, color, bg, type, categories, shortcuts, suggestions, sort_order) VALUES (?,?,?,?,?,?,?,?,?,?,?)'
        );
        DEFAULT_CONTACTS.forEach((c, i) => {
          stmt.executeSync([
            c.id, c.name, c.subtitle, c.emoji, c.color, c.bg, c.type,
            JSON.stringify(c.categories),
            JSON.stringify(c.shortcuts),
            JSON.stringify(c.exampleSuggestions),
            i,
          ]);
        });
        stmt.finalizeSync();
        set({ contacts: DEFAULT_CONTACTS, activeContact: DEFAULT_CONTACTS[0], activeContactId: DEFAULT_CONTACTS[0].id });
      } else {
        const contacts = DEFAULT_CONTACTS; // simplificado: en producción parsear rows
        set({ contacts, activeContact: contacts[0], activeContactId: contacts[0].id });
      }
    } catch {
      // Fallback en caso de error de DB
      set({ contacts: DEFAULT_CONTACTS, activeContact: DEFAULT_CONTACTS[0], activeContactId: DEFAULT_CONTACTS[0].id });
    }
  },

  setActiveContact: (id) => {
    const contact = get().contacts.find(c => c.id === id) ?? null;
    set({ activeContactId: id, activeContact: contact, activeCategoryIndex: 0 });
  },

  setActiveCategoryIndex: (i) => set({ activeCategoryIndex: i }),

  upsert: (contact) => {
    const contacts = get().contacts;
    const exists = contacts.findIndex(c => c.id === contact.id);
    const updated = exists >= 0
      ? contacts.map(c => c.id === contact.id ? contact : c)
      : [...contacts, contact];
    set({ contacts: updated });
  },

  remove: (id) => {
    set(s => ({ contacts: s.contacts.filter(c => c.id !== id) }));
    db.runSync('DELETE FROM contacts WHERE id = ?', [id]);
  },
}));
