import { Track, Beat, NewsArticle, OtherArtistTrack } from '../types';

// Audio samples (royalty free audio URLs)
const SAMPLE_AUDIO_1 = 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3';
const SAMPLE_AUDIO_2 = 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a7315b.mp3?filename=hip-hop-rock-beat-11118.mp3';
const SAMPLE_AUDIO_3 = 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=trap-future-bass-royalty-free-music-10871.mp3';
const SAMPLE_AUDIO_4 = 'https://cdn.pixabay.com/download/audio/2022/10/14/audio_9939f13e77.mp3?filename=groovy-ambient-hip-hop-124902.mp3';

export const INITIAL_TRACKS: Track[] = [
  {
    id: 'track-1',
    title: 'Energia do Gueto',
    artist: 'Melo Record Squad ft. MC Ktrua',
    album: 'Som do Gueto Volume 1',
    genre: 'Kuduro',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_3,
    duration: '03:15',
    releaseDate: '2026-07-20',
    downloadsCount: 4280,
    playsCount: 22400,
    freeDownload: true,
    lyrics: `[Intro: Melo Music Record]
Dá o passo, sente o batidão! Kuduro de elite do Gueto!

[Refrão]
Pula, dança, sente a pressão
Melo Music Record no comando do som
Do subúrbio pro mundo, vibração sem fim
Kuduro pesadão feito pra mim e pra ti!`,
    spotifyUrl: 'https://spotify.com',
    youtubeUrl: 'https://youtube.com',
    description: 'Faixa com o ritmo frenético e contagiante do Kuduro com o selo e peso da Melo Record.'
  },
  {
    id: 'track-2',
    title: 'Sentimento & Paixão',
    artist: 'Bia Flow & DJ Melo',
    album: 'Kizomba Sessions',
    genre: 'Kizomba',
    coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_1,
    duration: '03:50',
    releaseDate: '2026-08-01',
    downloadsCount: 3120,
    playsCount: 16800,
    freeDownload: true,
    lyrics: `Encosta devagar, deixa a música rolar
Kizomba suave no ar pra nos embalar
Nossa dança é poesia, toque de calor
Melo Music Record cantando o amor...`,
    spotifyUrl: 'https://spotify.com',
    youtubeUrl: 'https://youtube.com',
    description: 'Um Kizomba envolvente, suave e romantizado com vocais aveludados e linha de baixo calorosa.'
  },
  {
    id: 'track-3',
    title: 'Raízes do Semba',
    artist: 'Mestre Kalunga & Melo Beats',
    album: 'Cultura & Tradição',
    genre: 'Semba',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_2,
    duration: '04:05',
    releaseDate: '2026-06-12',
    downloadsCount: 2950,
    playsCount: 14300,
    freeDownload: true,
    lyrics: `O batuque ancestral ressoa no peito
Semba de verdade com todo respeito
A percussão swinga na cadência do amor
Celebrando nossa arte e nosso valor!`,
    spotifyUrl: 'https://spotify.com',
    youtubeUrl: 'https://youtube.com',
    description: 'Fusão moderna e autêntica de Semba tradicional com arranjos de estúdio contemporâneos.'
  },
  {
    id: 'track-4',
    title: 'Dança Caliente',
    artist: 'Tati M. & Prod. Melo',
    album: 'Noites Quentes EP',
    genre: 'Tarrachinha',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_4,
    duration: '03:30',
    releaseDate: '2026-07-28',
    downloadsCount: 3890,
    playsCount: 19700,
    freeDownload: true,
    lyrics: `Ritmo lento, Tarrachinha no ar
Sente o grave bater devagar...`,
    spotifyUrl: 'https://spotify.com',
    youtubeUrl: 'https://youtube.com',
    description: 'Tarrachinha com graves profundos e batida sensual perfeita para pistas e bailes.'
  },
  {
    id: 'track-5',
    title: 'Tribal Gueto Beats',
    artist: 'DJ Melo & Afro Roots',
    album: 'House Nation',
    genre: 'Afro House',
    coverUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_3,
    duration: '04:15',
    releaseDate: '2026-07-10',
    downloadsCount: 5120,
    playsCount: 28900,
    freeDownload: true,
    description: 'Afro House com percussão orgânica e sintetizadores hipnóticos de alta energia.'
  },
  {
    id: 'track-6',
    title: 'Vibe Africana',
    artist: 'Jay B & Melo Record',
    album: 'Afro Vibe 2026',
    genre: 'Afrobeats',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_2,
    duration: '03:10',
    releaseDate: '2026-08-04',
    downloadsCount: 4700,
    playsCount: 24100,
    freeDownload: true,
    description: 'Afrobeats dançante e solar, mesclando guitarras rítmicas com vocais contagiantes.'
  },
  {
    id: 'track-7',
    title: 'Piano do Gueto',
    artist: 'Amapiano Kings ft. MC Ktrua',
    album: 'Log Drum Vol. 1',
    genre: 'Amapiano',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_4,
    duration: '04:00',
    releaseDate: '2026-08-02',
    downloadsCount: 6200,
    playsCount: 31000,
    freeDownload: true,
    description: 'Amapiano de alta precisão com os característicos graves de Log Drum e pianos envolventes.'
  },
  {
    id: 'track-8',
    title: 'Visão de Quebrada',
    artist: 'MC Ktrua & Ghetto Boss',
    album: 'Melo Trap Vol. 2',
    genre: 'Trap',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_1,
    duration: '03:25',
    releaseDate: '2026-06-25',
    downloadsCount: 5800,
    playsCount: 29800,
    freeDownload: true,
    description: 'Trap pesado com 808 marcante e rimas afiadas sobre superação e foco.'
  },
  {
    id: 'track-9',
    title: 'Hip-Hop Sagrado',
    artist: 'Banca Melo Record Squad',
    album: 'A Origem do Rap',
    genre: 'Hip-Hop / Rap',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_2,
    duration: '03:40',
    releaseDate: '2026-05-18',
    downloadsCount: 4900,
    playsCount: 21500,
    freeDownload: true,
    description: 'Clássico Hip-Hop / Rap de batida marcante e poesia consciente.'
  },
  {
    id: 'track-10',
    title: 'Voz da Alma',
    artist: 'Samyra Flow & Bia Flow',
    album: 'Smooth R&B',
    genre: 'R&B',
    coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_3,
    duration: '03:20',
    releaseDate: '2026-07-05',
    downloadsCount: 3400,
    playsCount: 17200,
    freeDownload: true,
    description: 'R&B moderno com vocais em harmonia e melodia apaixonante.'
  }
];

export const INITIAL_BEATS: Beat[] = [
  {
    id: 'beat-1',
    title: 'Kuduro Fast Beat - 135 BPM',
    producer: 'Melo Beats',
    genre: 'Kuduro',
    bpm: 135,
    musicalKey: 'D Menor',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_3,
    mp3Price: 89.00,
    wavPrice: 179.00,
    stemsPrice: 329.00,
    exclusivePrice: 850.00,
    tags: ['Kuduro', 'Pista', 'Energético', 'Subúrbio'],
    duration: '03:00',
    playsCount: 4100
  },
  {
    id: 'beat-2',
    title: 'Kizomba Passion - Smooth Vibe',
    producer: 'Melo Beats & Golden Keys',
    genre: 'Kizomba',
    bpm: 95,
    musicalKey: 'A Menor',
    coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_1,
    mp3Price: 99.00,
    wavPrice: 189.00,
    stemsPrice: 349.00,
    exclusivePrice: 899.00,
    tags: ['Kizomba', 'Romântico', 'Zouk Touch', 'Gueto Love'],
    duration: '03:20',
    playsCount: 3450
  },
  {
    id: 'beat-3',
    title: 'Semba Groove Ancestral',
    producer: 'Melo Beats',
    genre: 'Semba',
    bpm: 108,
    musicalKey: 'G Maior',
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_2,
    mp3Price: 89.00,
    wavPrice: 169.00,
    stemsPrice: 299.00,
    exclusivePrice: 799.00,
    tags: ['Semba', 'Percussivo', 'Tradicional', 'Ginga'],
    duration: '03:15',
    playsCount: 2900
  },
  {
    id: 'beat-4',
    title: 'Tarrachinha Slow Flow',
    producer: 'Melo Beats',
    genre: 'Tarrachinha',
    bpm: 88,
    musicalKey: 'C# Menor',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_4,
    mp3Price: 99.00,
    wavPrice: 189.00,
    stemsPrice: 349.00,
    exclusivePrice: 850.00,
    tags: ['Tarrachinha', 'SubBass', 'Sensual', 'Noite'],
    duration: '03:05',
    playsCount: 3980
  },
  {
    id: 'beat-5',
    title: 'Afro House Tribal Fire',
    producer: 'Melo Beats',
    genre: 'Afro House',
    bpm: 122,
    musicalKey: 'E Menor',
    coverUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_3,
    mp3Price: 119.00,
    wavPrice: 219.00,
    stemsPrice: 399.00,
    exclusivePrice: 999.00,
    tags: ['Afro House', 'Drums', 'Club', 'Banger'],
    duration: '03:40',
    playsCount: 5200
  },
  {
    id: 'beat-6',
    title: 'Afrobeats Sunset Gold',
    producer: 'Melo Beats',
    genre: 'Afrobeats',
    bpm: 102,
    musicalKey: 'B Maior',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_2,
    mp3Price: 109.00,
    wavPrice: 199.00,
    stemsPrice: 369.00,
    exclusivePrice: 950.00,
    tags: ['Afrobeats', 'Guitar', 'Hit', 'Summer'],
    duration: '02:55',
    playsCount: 4800
  },
  {
    id: 'beat-7',
    title: 'Amapiano LogDrum Banger',
    producer: 'Melo Beats',
    genre: 'Amapiano',
    bpm: 112,
    musicalKey: 'F# Menor',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_4,
    mp3Price: 129.00,
    wavPrice: 239.00,
    stemsPrice: 429.00,
    exclusivePrice: 1100.00,
    tags: ['Amapiano', 'Log Drum', 'Piano Chords', 'Groove'],
    duration: '03:30',
    playsCount: 6100
  },
  {
    id: 'beat-8',
    title: 'Dark Trap Subúrbio 808',
    producer: 'Melo Beats',
    genre: 'Trap',
    bpm: 140,
    musicalKey: 'C# Menor',
    coverUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_3,
    mp3Price: 99.00,
    wavPrice: 189.00,
    stemsPrice: 349.00,
    exclusivePrice: 899.00,
    tags: ['Trap', '808 Heavy', 'Melódico', 'Trap Bruto'],
    duration: '02:45',
    playsCount: 5400
  },
  {
    id: 'beat-9',
    title: 'Boom Bap / Hip-Hop 90s Street',
    producer: 'Melo Beats',
    genre: 'Hip-Hop / Rap',
    bpm: 92,
    musicalKey: 'A Menor',
    coverUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_1,
    mp3Price: 89.00,
    wavPrice: 169.00,
    stemsPrice: 299.00,
    exclusivePrice: 799.00,
    tags: ['Hip-Hop', 'Rap', 'Vinyl Sample', 'Clássico'],
    duration: '03:15',
    playsCount: 4200
  },
  {
    id: 'beat-10',
    title: 'Velvet R&B Soul Beat',
    producer: 'Melo Beats',
    genre: 'R&B',
    bpm: 85,
    musicalKey: 'D Maior',
    coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_3,
    mp3Price: 99.00,
    wavPrice: 189.00,
    stemsPrice: 349.00,
    exclusivePrice: 850.00,
    tags: ['R&B', 'Soul', 'Suave', 'Vocal Chords'],
    duration: '03:10',
    playsCount: 3600
  }
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Melo Music Record Anuncia Expansão do Catálogo com Kuduro, Amapiano e Kizomba',
    category: 'Lançamentos',
    excerpt: 'A gravadora Som do Gueto integra novos ritmos afro-urbanos em seu acervo e abre espaço para beatmakers e MCs de todas as vertentes.',
    content: `A Melo Music Record dá mais um grande passo na valorização da música urbana global. A produtora acaba de integrar ao seu catálogo oficial ritmos de forte presença na cultura periférica e lusófona: Kuduro, Kizomba, Semba, Tarrachinha, Afro House, Afrobeats e Amapiano, somando-se ao consagrado catálogo de Trap, Hip-Hop e R&B.

O produtor fundado ressalta que o objetivo do selo Som do Gueto é unificar as expressões rítmicas do asfalto e da favela, oferecendo infraestrutura de estúdio de alta qualidade para artistas locais e internacionais.

"A música não tem fronteiras. O Kuduro, o Amapiano e a Kizomba dialogam diretamente com o Trap e o Hip-Hop. Nosso estúdio agora conta com presets, timbres e engenharia de áudio dedicada a cada um desses estilos", declarou a direção da gravadora.`,
    coverUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800&auto=format&fit=crop',
    author: 'Redação Som do Gueto',
    publishedAt: '2026-08-08',
    readTime: '3 min',
    isFeatured: true
  },
  {
    id: 'news-2',
    title: 'Guia de Produção Musical: Como Fazer Beats de Kuduro, Amapiano e Afro House',
    category: 'Produção Musical',
    excerpt: 'Confira as dicas essenciais da equipe Melo Beats sobre timbragem de Log Drums, percussão afro e arranjos acelerados.',
    content: `A produção de gêneros africanos e afro-urbanos exige domínio do swing percussivo e timbres específicos.

Dicas da equipe Melo Beats:
1. Amapiano: O segredo está no Log Drum (um baixo sintético percussivo com síntese FM) e nos acordes de piano de jazz de tom suave.
2. Kuduro: Trabalhe em BPMs acelerados (130-140) com caixas secas, pratos cortados e batidas percussivas frenéticas.
3. Kizomba & Tarrachinha: Destaque o baixo sub-bass profundo com ritmo sincopado e andamento cadenciado.`,
    coverUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop',
    author: 'Melo Beats Staff',
    publishedAt: '2026-08-03',
    readTime: '5 min',
    isFeatured: false
  },
  {
    id: 'news-3',
    title: 'Entrevista Exclusiva: Produtora Melo Record Revela Bastidores das Gravações',
    category: 'Entrevistas',
    excerpt: 'Conheça o estúdio de gravação, mixagem e masterização onde nascem os sucessos do Som do Gueto.',
    content: `Em uma conversa com os engenheiros de som da Produtora Melo Music Record, conhecemos os equipamentos valvulados e plugins utilizados no tratamento vocal de Trap, Afrobeats e Kizomba.

"A gente trabalha a voz do artista respeitando a sua essência e sotaque. É a união da técnica com a emoção do gueto", comentou o chefe de áudio.`,
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=800&auto=format&fit=crop',
    author: 'Lucas Gueto',
    publishedAt: '2026-07-28',
    readTime: '4 min',
    isFeatured: false
  }
];

export const INITIAL_OTHER_ARTISTS: OtherArtistTrack[] = [
  {
    id: 'artist-1',
    artistName: 'MC Bruninho ZN',
    songTitle: 'Kuduro do Asfalto',
    genre: 'Kuduro',
    coverUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_3,
    artistBio: 'Talento emergente da Zona Norte trazendo a batida do Kuduro para as festas da comunidade.',
    cityState: 'São Paulo, SP',
    downloadsCount: 1820,
    instagramUrl: 'https://instagram.com',
    youtubeUrl: 'https://youtube.com',
    addedAt: '2026-07-10'
  },
  {
    id: 'artist-2',
    artistName: 'Samyra Flow',
    songTitle: 'Espelho de Kizomba',
    genre: 'Kizomba',
    coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_1,
    artistBio: 'Cantora e compositora de vozes marcantes trazendo o frescor do R&B e Kizomba contemporâneo.',
    cityState: 'Salvador, BA',
    downloadsCount: 1480,
    instagramUrl: 'https://instagram.com',
    youtubeUrl: 'https://youtube.com',
    addedAt: '2026-07-22'
  },
  {
    id: 'artist-3',
    artistName: 'Afro Beats Nordeste',
    songTitle: 'Amapiano da Praia',
    genre: 'Amapiano',
    coverUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=800&auto=format&fit=crop',
    audioUrl: SAMPLE_AUDIO_4,
    artistBio: 'Coletivo nordestino fundindo graves do Amapiano e Afrobeats com instrumentos regionais.',
    cityState: 'Recife, PE',
    downloadsCount: 2650,
    instagramUrl: 'https://instagram.com',
    youtubeUrl: 'https://youtube.com',
    addedAt: '2026-08-02'
  }
];
