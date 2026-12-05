import { VERBI_ITEMS } from './vocab/verbi';
import { OGGETTI_CASA_ITEMS } from './vocab/oggetti_casa';
import { CIBO_BAR_ITEMS } from './vocab/cibo_bar';
import { CITTA_TRASPORTI_ITEMS } from './vocab/citta_trasporti';
import { PERSONE_TEMPO_ITEMS, AGGETTIVI_CONNETTORI_ITEMS } from './vocab/persone_aggettivi';

export type VocabCategory =
  | 'verbi'
  | 'oggetti_casa'
  | 'cibo_bar'
  | 'citta_trasporti'
  | 'persone_tempo'
  | 'aggettivi_connettori';

export interface NounVocabItem {
  kind: 'noun';
  id: string;
  category: Exclude<VocabCategory, 'verbi' | 'aggettivi_connettori'>;
  it: string;
  article: string;
  plural: string;
  gender: 'm' | 'f';
  es: string;
  emoji: string;
  exampleIt: string;
  exampleEs: string;
}

export interface ConjugationSet {
  io: string;
  tu: string;
  lui_lei: string;
  noi: string;
  voi: string;
  loro: string;
}

export interface VerbVocabItem {
  kind: 'verb';
  id: string;
  category: 'verbi';
  infinitive: string;
  type: string;
  es: string;
  emoji: string;
  auxiliary: 'avere' | 'essere';
  participle: string;
  present: ConjugationSet;
  passatoProssimo: ConjugationSet;
  exampleIt: string;
  exampleEs: string;
}

export interface AdjVocabItem {
  kind: 'adj';
  id: string;
  category: 'aggettivi_connettori';
  it: string;
  es: string;
  emoji: string;
  exampleIt: string;
  exampleEs: string;
}

export type VocabEntry = NounVocabItem | VerbVocabItem | AdjVocabItem;

export const VOCAB_CATEGORIES: { id: VocabCategory | 'all'; label: string; emoji: string }[] = [
  { id: 'all', label: 'Todo', emoji: '📚' },
  { id: 'verbi', label: 'Verbos', emoji: '⚡' },
  { id: 'oggetti_casa', label: 'Objetos y Casa', emoji: '🔑' },
  { id: 'cibo_bar', label: 'Comida y Bar', emoji: '🍝' },
  { id: 'citta_trasporti', label: 'Ciudad y Transporte', emoji: '🚆' },
  { id: 'persone_tempo', label: 'Personas y Tiempo', emoji: '🕒' },
  { id: 'aggettivi_connettori', label: 'Adjetivos y Conectores', emoji: '💬' }
];

export const VOCAB_BANK: VocabEntry[] = [
  ...VERBI_ITEMS,
  ...OGGETTI_CASA_ITEMS,
  ...CIBO_BAR_ITEMS,
  ...CITTA_TRASPORTI_ITEMS,
  ...PERSONE_TEMPO_ITEMS,
  ...AGGETTIVI_CONNETTORI_ITEMS
];