export const teams = [
  { id: 'LIO', name: 'Lions', color: '#e76f51' },
  { id: 'TIG', name: 'Tigers', color: '#f4a261' },
  { id: 'EAG', name: 'Eagles', color: '#2a9d8f' },
  { id: 'SHA', name: 'Sharks', color: '#264653' },
  { id: 'PAN', name: 'Panthers', color: '#6d597a' },
  { id: 'WOL', name: 'Wolves', color: '#457b9d' }
];

export const fixtures = [
  {
    id: 'M1',
    home: 'LIO',
    away: 'TIG',
    kickoff: '2026-01-24T18:30:00Z',
    venue: 'Sunrise Arena',
    stadium: { name: 'Sunrise Arena', city: 'Sun City', lat: -0.1807, lng: -78.4678 },
    odds: { home: 1.9, draw: 3.4, away: 2.2 }
  },
  {
    id: 'M2',
    home: 'EAG',
    away: 'SHA',
    kickoff: '2026-01-25T20:00:00Z',
    venue: 'Harbor Stadium',
    stadium: { name: 'Harbor Stadium', city: 'Harbor Town', lat: 40.7128, lng: -74.006 },
    odds: { home: 2.1, draw: 3.2, away: 1.8 }
  },
  {
    id: 'M3',
    home: 'PAN',
    away: 'WOL',
    kickoff: '2026-01-26T16:00:00Z',
    venue: 'Forest Field',
    stadium: { name: 'Forest Field', city: 'Forest City', lat: 51.5074, lng: -0.1278 },
    odds: { home: 2.4, draw: 3.3, away: 1.7 }
  }
];
