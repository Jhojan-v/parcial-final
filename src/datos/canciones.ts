export type Cancion = {
  id: string
  titulo: string
  artista: string
  genero: string
  escuchas: number
}

export const cancionesIniciales: Cancion[] = [
  {
    id: 'newjeans-jersey-club',
    titulo: 'NewJeans - Jersey Club',
    artista: 'NovaX',
    genero: 'Jersey club',
    escuchas: 15120,
  },
  {
    id: 'the-lost-soul-down-x-lost-soul',
    titulo: 'The Lost Soul Down X Lost Soul',
    artista: 'NBSPLV',
    genero: 'Dark wave',
    escuchas: 14580,
  },
  {
    id: 'given-up-third-encore-session',
    titulo: 'Given Up - Third Encore Session',
    artista: 'Linkin Park',
    genero: 'Alternative rock',
    escuchas: 13890,
  },
  {
    id: 'puffin-on-zootiez',
    titulo: 'PUFFIN ON ZOOTIEZ',
    artista: 'Future',
    genero: 'Hip hop',
    escuchas: 13040,
  },
  {
    id: 'airplane-mode',
    titulo: 'Airplane Mode',
    artista: 'Limbo',
    genero: 'Holo',
    escuchas: 12670,
  },
  {
    id: 'on-genialen-slowed-reverb',
    titulo: 'Он гениален (slowed + reverb)',
    artista: 'WOKAWONA',
    genero: 'Remix',
    escuchas: 11980,
  },
  {
    id: 'work',
    titulo: 'Work',
    artista: 'Rihanna, Drake',
    genero: 'Pop',
    escuchas: 11230,
  },
  {
    id: 'babydoll',
    titulo: 'Babydoll',
    artista: 'Dominic Fike',
    genero: 'Indie pop',
    escuchas: 10860,
  },
  {
    id: 'obsessed',
    titulo: 'Obsessed',
    artista: 'Mariah Carey',
    genero: 'R&B',
    escuchas: 10340,
  },
  {
    id: 'que-lloro',
    titulo: 'Que Lloro',
    artista: 'Sin Bandera',
    genero: 'Balada',
    escuchas: 9820,
  },
]

export const relacionesIniciales: Array<[string, string]> = [
  ['newjeans-jersey-club', 'the-lost-soul-down-x-lost-soul'],
  ['newjeans-jersey-club', 'airplane-mode'],
  ['the-lost-soul-down-x-lost-soul', 'on-genialen-slowed-reverb'],
  ['given-up-third-encore-session', 'puffin-on-zootiez'],
  ['given-up-third-encore-session', 'work'],
  ['puffin-on-zootiez', 'work'],
  ['airplane-mode', 'babydoll'],
  ['babydoll', 'obsessed'],
  ['obsessed', 'que-lloro'],
  ['que-lloro', 'work'],
]
