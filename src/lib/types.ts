export type AreaKey = 'geometry' | 'moduli' | 'dynamics';

export interface Area {
  label: string;
  color: string;
}

export interface Place {
  name: string;
  address: string;
}

export interface Talk {
  id: string;
  /** Local Paris date, YYYY-MM-DD */
  date: string;
  /** Paris time, HH:MM */
  start: string;
  /** Paris time, HH:MM, or empty when not announced */
  end: string;
  type: 'seminar' | 'conference';
  /** Main area, used for the colour */
  area: AreaKey;
  tags: AreaKey[];
  title: string;
  speaker: string;
  affiliation: string;
  series: string;
  /** Key into RadarData.places, or empty */
  place: string;
  room: string;
  abstract: string;
  url: string;
}

export interface Source {
  name: string;
  url: string;
  note: string;
}

export interface RadarData {
  updated: string;
  window: { from: string; to: string };
  timezone: string;
  areas: Record<AreaKey, Area>;
  places: Record<string, Place>;
  events: Talk[];
  sources: Source[];
}
