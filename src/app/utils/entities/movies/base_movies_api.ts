import { BaseMovie, OscarEnum } from '../../../models/movie-model';

export const baseMoviesApi: BaseMovie[] = [
  {
    title: 'A Ghost Story',
    director: ' David Lowery',
    actors: [
      {
        name: 'Rooney Mara',
      },
      {
        name: 'Casey Affleck',
      },
      {
        name: 'Rob Morgan',
      },
      {
        name: 'Will Oldham',
      },
      {
        name: 'Liz Staub',
      },
      {
        name: 'Kenneesaw',
      },
    ],
    coverUrl: '/movies_pictures/72f40728a446.jpg',
    releaseDate: '2017-07-07',
    length: 92,
    genre: ['Fantastique'],
    saga: '',
    description:
      "Un homme mort revient comme fantôme drapé d'un drap blanc et observe le temps défiler dans la maison qu'il partageait avec sa femme.",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'The Punisher: One Last Kill',
    director: ' Reinaldo Marcus Green',
    actors: [
      {
        name: 'Jon Bernthal',
      },
      {
        name: 'Jason Clarke',
      },
      {
        name: 'Ebon Moss-Bachrach',
      },
      {
        name: 'Ben Barnes',
      },
      {
        name: 'Giorgia Whigham',
      },
      {
        name: 'Josh Stewart',
      },
    ],
    coverUrl: '/movies_pictures/the_punisher_one_last_kill_1.webp',
    releaseDate: '2026-05-12',
    length: 51,
    genre: ['Action'],
    saga: 'Marvel Cinematic Universe',
    description:
      'Frank Castle mène une dernière mission de vengeance contre le crime organisé dans un nouveau chapitre de la franchise.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Michael',
    director: 'Antoine Fuqua',
    actors: [
      {
        name: 'Jaafar Jackson',
      },
      {
        name: 'Miles Teller',
      },
      {
        name: 'Colman Domingo',
      },
      {
        name: 'Laura Harrier',
      },
      {
        name: 'Kellan Lutz',
      },
      {
        name: 'Nafessa Williams',
      },
      {
        name: 'Tamala Jones',
      },
    ],
    coverUrl: '/movies_pictures/70879e704be5.jpg',
    releaseDate: '2026-04-22',
    length: 127,
    genre: ['Biographie'],
    saga: '',
    description:
      'Biopic consacré à Michael Jackson, retraçant les moments clés de la carrière et de la vie du roi de la pop.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Jim Queen',
    director: 'Marco Nguyen, Nicolas Athané',
    actors: [
      {
        name: 'Alex Ramirez',
      },
      {
        name: 'Jérémy Gillet',
      },
      {
        name: 'François Sagat',
      },
      {
        name: 'Marion Cotillard',
      },
      {
        name: 'Vincent Lacoste',
      },
      {
        name: 'Adèle Haenel',
      },
    ],
    coverUrl: '/movies_pictures/0f7896f12a65.jpg',
    releaseDate: '2026-06-17',
    length: 80,
    genre: ['Comédie', 'Animation'],
    saga: '',
    description:
      'Comédie française suivant les aventures décalées de Jim Queen dans un univers satirique et burlesque.',
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Fjord',
    director: 'Cristian Mungiu',
    actors: [
      {
        name: 'Sebastian Stan',
      },
      {
        name: 'Renate Reinsve',
      },
      {
        name: 'Nikolaj Lie Kaas',
      },
      {
        name: 'Elliott Crosset Hove',
      },
      {
        name: 'Sofie Gråbøl',
      },
      {
        name: 'Lene Maria Christensen',
      },
    ],
    coverUrl: '/movies_pictures/784531c5c7d4.jpg',
    releaseDate: '2026-08-19',
    length: 146,
    genre: ['Drame'],
    saga: '',
    description:
      "Drame de Cristian Mungiu explorant les tensions familiales et sociales dans un village isolé au bord d'un fjord.",
    fromEntity: null,
    countryOrigin: ['Norvège', 'Roumanie'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Her Private Hell',
    director: 'Nicolas Winding Refn',
    actors: [
      {
        name: 'Sophie Thatcher',
      },
      {
        name: 'Charles Melton',
      },
      {
        name: 'Diego Calva',
      },
      {
        name: 'Havana Rose Liu',
      },
      {
        name: 'Jack Kilmer',
      },
      {
        name: 'Tom Rhys Harries',
      },
    ],
    coverUrl: '/movies_pictures/bebaade5bcc5.jpg',
    releaseDate: '',
    length: 109,
    genre: ['Science Fiction', 'Drame'],
    saga: '',
    description:
      'Thriller de Nicolas Winding Refn plongeant une femme dans un cauchemar psychologique aux frontières du réel.',
    fromEntity: null,
    countryOrigin: ['États-Unis', 'Danemark'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Hope',
    director: 'Na Hong-jin',
    actors: [
      {
        name: 'Jung-Min Hwang',
      },
      {
        name: 'In-sung Zo',
      },
      {
        name: 'Jung Ho-Yeon',
      },
      {
        name: 'Michael Fassbender',
      },
      {
        name: 'Alicia Vikander',
      },
      {
        name: 'Park Hae-joon',
      },
      {
        name: 'Yoon Je-moon',
      },
    ],
    coverUrl: '/movies_pictures/316a7f4961c3.jpg',
    releaseDate: '',
    length: 140,
    genre: ['Science Fiction', 'Fantastique', 'Horreur'],
    saga: '',
    description:
      'Film coréen de Na Hong-jin mêlant enquête policière et horreur dans une communauté rurale secrète.',
    fromEntity: null,
    countryOrigin: ['Corée du Sud'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Paper Tiger',
    director: 'James Gray',
    actors: [
      {
        name: 'Miles Teller',
      },
      {
        name: 'Adam Driver',
      },
      {
        name: 'Scarlett Johansson',
      },
      {
        name: 'Michael Gandolfini',
      },
      {
        name: 'Liev Schreiber',
      },
      {
        name: 'Teyonah Parris',
      },
    ],
    coverUrl: '/movies_pictures/7c9da7dd2b00.jpg',
    releaseDate: '',
    length: 115,
    genre: ['Thriller', 'Drame'],
    saga: '',
    description:
      "Drame de James Gray centré sur une figure paternelle complexe et les liens familiaux dans l'Amérique contemporaine.",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Le Château d'Arioka",
    director: 'Kiyoshi Kurosawa',
    actors: [
      {
        name: 'Ryōta Miyadate',
      },
      {
        name: 'Masahiro Motoki',
      },
      {
        name: 'Masaki Suda',
      },
      {
        name: 'Munetaka Aoki',
      },
      {
        name: 'Yuriko Yoshitaka',
      },
      {
        name: 'Joe Odagiri',
      },
      {
        name: 'Tasuku Emoto',
      },
    ],
    coverUrl: '/movies_pictures/f8084b2e106c.jpg',
    releaseDate: '',
    length: 147,
    genre: ['Historique'],
    saga: '',
    description:
      "Film de Kiyoshi Kurosawa mêlant fantastique et mélancolie autour d'un château hanté par des secrets familiaux.",
    fromEntity: null,
    countryOrigin: ['Japon'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Diamond',
    director: 'Andy Garcia',
    actors: [
      {
        name: 'Andy Garcia',
      },
      {
        name: 'Danny Huston',
      },
      {
        name: 'Brendan Fraser',
      },
      {
        name: 'Dustin Hoffman',
      },
      {
        name: 'Bill Muray',
      },
      {
        name: 'Rosemarie Dewitt',
      },
      {
        name: 'Bill Murray',
      },
    ],
    coverUrl: '/movies_pictures/da906b8bfce7.jpg',
    releaseDate: '',
    length: 116,
    genre: ['Policier'],
    saga: '',
    description:
      "Drame d'Andy Garcia sur l'ambition, la trahison et les liens familiaux dans le monde des affaires.",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'La Bataille de Gaulle : L’âge de fer',
    director: 'Antonin Baudry',
    actors: [
      {
        name: 'Simon Abkarian',
      },
      {
        name: 'Florian Lesieur',
      },
      {
        name: 'Benoît Magimel',
      },
      {
        name: 'Mathieu Kassovitz',
      },
      {
        name: 'Niels Schneider',
      },
      {
        name: 'Anamaria Vartolomei',
      },
    ],
    coverUrl: '/movies_pictures/2855890bb215.jpg',
    releaseDate: '2026-06-03',
    length: 160,
    genre: ['Historique', 'Guerre', 'Biographie'],
    saga: '',
    description:
      'Adaptation historique retraçant une période décisive de la vie du général de Gaulle pendant la Seconde Guerre mondiale.',
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Roma Elastica',
    director: 'Bertrand Mandico',
    actors: [
      {
        name: 'Marion Cotillard',
      },
      {
        name: 'Noémie Merlant',
      },
      {
        name: 'Vincent Macaigne',
      },
      {
        name: 'Elina Löwensöhn',
      },
      {
        name: 'Pauline Étienne',
      },
      {
        name: 'Jean-Baptiste Morillon',
      },
    ],
    coverUrl: '/movies_pictures/265723a40f7a.webp',
    releaseDate: '2026-12-23',
    length: 107,
    genre: ['Drame'],
    saga: '',
    description:
      'Film onirique de Bertrand Mandico mêlant fantasy baroque, costumes extravagants et récit initiatique.',
    fromEntity: null,
    countryOrigin: ['France', 'Italie'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "L'Inconnue",
    director: 'Arthur Harari',
    actors: [
      {
        name: 'Léa Seydoux',
      },
      {
        name: 'Niels Schneider',
      },
      {
        name: 'Vincent Macaigne',
      },
      {
        name: 'Adèle Exarchopoulos',
      },
      {
        name: 'Jean-Pierre Darroussin',
      },
      {
        name: 'Sara Giraudeau',
      },
    ],
    coverUrl: '/movies_pictures/8bd6673bf2da.webp',
    releaseDate: '2026-08-26',
    length: 160,
    genre: ['Drame'],
    saga: '',
    description:
      "Drame d'Arthur Harari explorant l'identité et la mémoire à travers le portrait d'une femme énigmatique.",
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Le Vertige',
    director: 'Quentin Dupieux',
    actors: [
      {
        name: 'Alain Chabat',
      },
      {
        name: 'Jonathan Cohen',
      },
      {
        name: 'Anaïs Demoustier',
      },
      {
        name: 'Vincent Macaigne',
      },
      {
        name: 'Benoît Poelvoorde',
      },
      {
        name: 'Gringe',
      },
    ],
    coverUrl: '/movies_pictures/bc88653611e1.jpg',
    releaseDate: '2026-06-10',
    length: 66,
    genre: ['Comédie', 'Science Fiction'],
    saga: '',
    description:
      'Comédie absurde de Quentin Dupieux où un personnage est confronté à une perte vertigineuse de repères.',
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'La Bola Negra',
    director: 'Javier Calvo, Javier Ambrossi',
    actors: [
      {
        name: 'Guitarricadelafuente',
      },
      {
        name: 'Carlos González',
      },
      {
        name: 'Miguel Bernardeau',
      },
      {
        name: 'Penélope Cruz',
      },
      {
        name: 'Milo Quifes',
      },
      {
        name: 'Glenn Close',
      },
    ],
    coverUrl: '/movies_pictures/cddcc2444f92.jpg',
    releaseDate: '',
    length: 154,
    genre: ['Drame', 'Historique'],
    saga: '',
    description:
      'Thriller espagnol de Javier Calvo et Javier Ambrossi mêlant suspense et éléments surnaturels.',
    fromEntity: null,
    countryOrigin: ['Espagne'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'The End of It',
    director: 'Maria Martínez Bayona',
    actors: [
      {
        name: 'Rebecca Hall',
      },
      {
        name: 'Noomie Rapace',
      },
      {
        name: 'Gael Garcia Bernal',
      },
      {
        name: 'Gael García Bernal',
      },
      {
        name: 'Stellan Skarsgård',
      },
      {
        name: 'Nikolaj Lie Kaas',
      },
      {
        name: 'Clara Rugaard',
      },
    ],
    coverUrl: '/movies_pictures/7af12c4520c2.jpg',
    releaseDate: '',
    length: 102,
    genre: ['Science Fiction', 'Drame'],
    saga: '',
    description:
      "Drame intime sur une relation amoureuse qui s'achève et les conséquences émotionnelles de la séparation.",
    fromEntity: null,
    countryOrigin: ['Royaume-Uni'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Histoires de la Nuit',
    director: 'Léa Mysius',
    actors: [
      {
        name: 'Bastien Bouillon',
      },
      {
        name: 'Benoît Magimel',
      },
      {
        name: 'Hafsia Herzi',
      },
      {
        name: 'Monica Bellucci',
      },
      {
        name: 'Vincent Lacoste',
      },
      {
        name: 'Adèle Exarchopoulos',
      },
    ],
    coverUrl: '/movies_pictures/f185e5587a69.jpg',
    releaseDate: '2026-09-16',
    length: 114,
    genre: ['Thriller'],
    saga: '',
    description:
      'Film de Léa Mysius composé de récits nocturnes entrelacés explorant la jeunesse et le désir.',
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Victorian Psycho',
    director: 'Zachary Wigon',
    actors: [
      {
        name: 'Maika Monroe',
      },
      {
        name: 'Ruth Wilson',
      },
      {
        name: 'Thomasin McKenzie',
      },
      {
        name: 'Jason Isaacs',
      },
      {
        name: 'Amy De Bhrún',
      },
      {
        name: 'Jacobi Jupe',
      },
      {
        name: 'Katherine Moran',
      },
    ],
    coverUrl: '/movies_pictures/9974bbdb125e.jpg',
    releaseDate: '',
    length: 90,
    genre: ['Horreur'],
    saga: '',
    description:
      "Thriller horrifique dans l'Angleterre victorienne où un tueur en série sème la terreur dans la haute société.",
    fromEntity: null,
    countryOrigin: ['États-Unis', 'Royaume-Uni'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "L'Objet du Délit",
    director: 'Agnès Jaoui',
    actors: [
      {
        name: 'Agnès Jaoui',
      },
      {
        name: 'Daniel Auteuil',
      },
      {
        name: 'Eye Haidara',
      },
      {
        name: 'Claire Chust',
      },
      {
        name: 'Oussama Kheddam',
      },
      {
        name: 'Lucie Gallo',
      },
    ],
    coverUrl: '/movies_pictures/3fe30017be8f.jpg',
    releaseDate: '2026-05-27',
    length: 133,
    genre: ['Comédie'],
    saga: '',
    description:
      "Comédie d'Agnès Jaoui où une enquête policière autour d'un objet volé révèle les hypocrisies d'une bourgeoisie.",
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Mandalorian & Grogu',
    director: 'Jon Favreau',
    actors: [
      {
        name: 'Pedro Pascal',
      },
      {
        name: 'Segourney Weaver',
      },
      {
        name: 'Jeremy Allen White',
      },
      {
        name: 'Sigourney Weaver',
      },
      {
        name: 'Bill Burr',
      },
      {
        name: 'Giancarlo Esposito',
      },
      {
        name: 'Emily Swallow',
      },
    ],
    coverUrl: '/movies_pictures/2d9327df78e4.jpg',
    releaseDate: '2026-05-20',
    length: 132,
    genre: ['Action', 'Science Fiction', 'Aventure'],
    saga: 'Star Wars',
    description:
      "Le chasseur de primes Mando et le petit Grogu partent en mission dans une aventure cinématographique de l'univers Star Wars.",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Ladies First',
    director: 'Thea Sharrock',
    actors: [
      {
        name: 'Sacha Baron Cohen',
      },
      {
        name: 'Rosamund Pike',
      },
      {
        name: 'Richard E. Grant',
      },
      {
        name: 'Emily Mortimer',
      },
      {
        name: 'Charles Dance',
      },
      {
        name: 'Fiona Shaw',
      },
      {
        name: 'Tom Davis',
      },
    ],
    coverUrl: '/movies_pictures/acd0f921b4e3.jpg',
    releaseDate: '2026-05-22',
    length: 93,
    genre: ['Comédie'],
    saga: '',
    description:
      'Drame sportif sur une joueuse de cricket qui brise les barrières du genre dans un pays conservateur.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Who',
    director: 'Wil Aime',
    actors: [
      {
        name: 'Wil Aime',
      },
      {
        name: 'Pierre Niney',
      },
      {
        name: 'Adèle Exarchopoulos',
      },
      {
        name: 'Vincent Lacoste',
      },
      {
        name: 'Gilles Lellouche',
      },
      {
        name: 'François Civil',
      },
    ],
    coverUrl: '/movies_pictures/ed73601b85b9.jpg',
    releaseDate: '2026-05-28',
    length: 130,
    genre: ['Thriller'],
    saga: '',
    description:
      "Thriller français de Wil Aime où un groupe d'inconnus doit découvrir qui parmi eux est le traître.",
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "L'Abandon",
    director: 'Vincent Garenq',
    actors: [
      {
        name: 'Antoine Reinartz',
      },
      {
        name: 'Emmanuelle Bercot',
      },
      {
        name: 'Vincent Lacoste',
      },
      {
        name: 'India Hair',
      },
      {
        name: 'Jean-Pierre Darroussin',
      },
      {
        name: 'Adèle Haenel',
      },
    ],
    coverUrl: '/movies_pictures/1b1ec9782ecd.jpg',
    releaseDate: '2026-05-13',
    length: 100,
    genre: ['Drame'],
    saga: '',
    description:
      'Drame de Vincent Garenq sur une femme confrontée au départ brutal de son compagnon et à ses conséquences.',
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Ceux qui comptent',
    director: 'Jean-Baptiste Leonetti',
    actors: [
      {
        name: 'Sandrine Kiberlain',
      },
      {
        name: 'Pierre Lottin',
      },
      {
        name: 'Vincent Lacoste',
      },
      {
        name: 'Jean-Pierre Darroussin',
      },
      {
        name: 'Denis Podalydès',
      },
      {
        name: 'Zabou Breitman',
      },
    ],
    coverUrl: '/movies_pictures/b973d5ee21da.jpg',
    releaseDate: '2026-03-25',
    length: 98,
    genre: ['Comédie', 'Drame'],
    saga: '',
    description:
      'Film de Jean-Baptiste Leonetti sur des personnages ordinaires dont les destins se croisent dans une crise sociale.',
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'The Bride!',
    director: 'Maggie Gyllenhaal',
    actors: [
      {
        name: 'Jessie Buckley',
      },
      {
        name: 'Christian Bale',
      },
      {
        name: 'Peter Sarsgaard',
      },
      {
        name: 'Annette Bening',
      },
      {
        name: 'Julianne Moore',
      },
      {
        name: 'Josh Hartnett',
      },
    ],
    coverUrl: '/movies_pictures/c59cf1742a94.jpg',
    releaseDate: '2026-03-06',
    length: 126,
    genre: ['Horreur', 'Drame'],
    saga: '',
    description:
      'Réinterprétation du mythe de Frankenstein par Maggie Gyllenhaal, centrée sur la créature féminine.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'The World of Love',
    director: 'Yoon Ga-eun',
    actors: [
      {
        name: 'Seo Su-bin',
      },
      {
        name: 'Jang Hye-jin',
      },
      {
        name: 'Kim Go-eun',
      },
      {
        name: 'Park Hae-joon',
      },
      {
        name: 'Lee Jung-eun',
      },
      {
        name: 'Kim Mi-kyung',
      },
    ],
    coverUrl: '/movies_pictures/4b800d685331.jpg',
    releaseDate: '2025-10-22',
    length: 119,
    genre: ['Drame'],
    saga: '',
    description:
      "Drame sud-coréen de Yoon Ga-eun sur les relations familiales et les choix de vie d'une jeune femme.",
    fromEntity: null,
    countryOrigin: ['Corée du Sud'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Plus fort que moi',
    director: 'Kirk Jones',
    actors: [
      {
        name: 'Robert Aramayo',
      },
      {
        name: 'Shirley Henderson',
      },
      {
        name: 'James McArdle',
      },
      {
        name: 'Thomasin McKenzie',
      },
      {
        name: 'Adrian Lester',
      },
      {
        name: 'Amrita Acharia',
      },
    ],
    coverUrl: '/movies_pictures/90d2c928bfb0.jpg',
    releaseDate: '2026-04-01',
    length: 121,
    genre: ['Biographie', 'Drame'],
    saga: '',
    description:
      "Comédie dramatique de Kirk Jones sur un homme ordinaire qui découvre des forces insoupçonnées face à l'adversité.",
    fromEntity: null,
    countryOrigin: ['Royaume-Uni'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Rue Málaga',
    director: 'Maryam Touzani',
    actors: [
      {
        name: 'Carmen Maura',
      },
      {
        name: 'Marta Etura',
      },
      {
        name: 'Nadia Kounda',
      },
      {
        name: 'Hafsia Herzi',
      },
      {
        name: 'Vincent Lacoste',
      },
      {
        name: 'Niels Schneider',
      },
    ],
    coverUrl: '/movies_pictures/012aa766ab5a.jpg',
    releaseDate: '2025-01-01',
    length: 110,
    genre: ['Drame'],
    saga: '',
    description:
      "Drame de Maryam Touzani sur l'amitié et la résilience de femmes marocaines dans un quartier populaire.",
    fromEntity: null,
    countryOrigin: ['Maroc', 'France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'La fille du train',
    director: 'Tate Taylor',
    actors: [
      {
        name: 'Emily Blunt',
      },
      {
        name: 'Rebecca Ferguson',
      },
      {
        name: 'Haley Bennett',
      },
      {
        name: 'Justin Theroux',
      },
      {
        name: 'Luke Evans',
      },
      {
        name: 'Allison Janney',
      },
      {
        name: 'Lisa Kudrow',
      },
    ],
    coverUrl: '/movies_pictures/6ceb7ad2fcdf.jpg',
    releaseDate: '2016-10-26',
    length: 112,
    genre: ['Thriller'],
    saga: '',
    description:
      "Rachel, alcoolique, croit avoir vu un crime depuis son train quotidien et se retrouve au cœur d'une enquête.",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Fabricant de larmes',
    director: 'Alessandro Genovesi',
    actors: [
      {
        name: 'Caterina Ferioli',
      },
      {
        name: 'Simone Baldasseroni',
      },
      {
        name: 'Chiara Primaria',
      },
      {
        name: 'Antonio Griffo',
      },
      {
        name: 'Eugenia Turilli',
      },
      {
        name: 'Giuseppe Maggio',
      },
    ],
    coverUrl: '/movies_pictures/e8e216b1735e.jpeg',
    releaseDate: '2024-04-04',
    length: 103,
    genre: ['Romance', 'Drame'],
    saga: '',
    description:
      "Comédie italienne sur un homme qui fabrique des larmes artificielles pour des cérémonies et découvre l'émotion véritable.",
    fromEntity: null,
    countryOrigin: ['Italie'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Aucun autre choix',
    director: 'Park Chan-wook',
    actors: [
      {
        name: 'Lee Byung-hun',
      },
      {
        name: 'Son Ye-jin',
      },
      {
        name: 'Park Hee-soon',
      },
      {
        name: 'Lee Sung-min',
      },
      {
        name: 'Kim Min-jae',
      },
      {
        name: 'Jo Woo-jin',
      },
    ],
    coverUrl: '/movies_pictures/d63213f345d6.jpg',
    releaseDate: '2026-02-11',
    length: 139,
    genre: ['Thriller', 'Comédie'],
    saga: '',
    description:
      'Thriller de Park Chan-wook où un homme au chômage bascule dans la violence après une humiliation.',
    fromEntity: null,
    countryOrigin: ['Corée du Sud'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Un jour avec mon père',
    director: 'Akinola Davies Jr.',
    actors: [
      {
        name: 'Ṣọpẹ́ Dìrísù',
      },
      {
        name: 'Godwin Chiemerie Egbo',
      },
      {
        name: 'Gbemisola Ikumelo',
      },
      {
        name: 'Wunmi Mosaku',
      },
      {
        name: 'Kobna Holdbrook-Smith',
      },
      {
        name: 'Franc Ashman',
      },
    ],
    coverUrl: '/movies_pictures/71e7926a151d.jpg',
    releaseDate: '2026-03-26',
    length: 94,
    genre: ['Drame'],
    saga: '',
    description:
      'Drame sur une journée décisive entre un père et son enfant, explorant le pardon et la réconciliation.',
    fromEntity: null,
    countryOrigin: ['Royaume-Uni', 'Nigeria'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Die, My Love',
    director: 'Lynne Ramsay',
    actors: [
      {
        name: 'Jennifer Lawrence',
      },
      {
        name: 'Robert Pattinson',
      },
      {
        name: 'LaKeith Stanfield',
      },
      {
        name: 'Amy Adams',
      },
      {
        name: 'Chloë Sevigny',
      },
      {
        name: 'Barry Keoghan',
      },
    ],
    coverUrl: '/movies_pictures/373f654a29dd.jpg',
    releaseDate: '2026-04-29',
    length: 119,
    genre: ['Drame'],
    saga: '',
    description:
      'Drame psychologique de Lynne Ramsay sur une femme en proie à la dépression dans un isolement rural.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Ce qu'il reste de nous",
    director: 'Cherien Dabis',
    actors: [
      {
        name: 'Saleh Bakri',
      },
      {
        name: 'Cherien Dabis',
      },
      {
        name: 'Elia Suleiman',
      },
      {
        name: 'Hiam Abbass',
      },
      {
        name: 'Ali Suliman',
      },
      {
        name: 'Kamel El Basha',
      },
    ],
    coverUrl: '/movies_pictures/1f28413d0981.webp',
    releaseDate: '2026-03-11',
    length: 145,
    genre: ['Drame'],
    saga: '',
    description:
      "Drame de Cherien Dabis sur une famille palestinienne confrontée à la guerre et à l'exil.",
    fromEntity: null,
    countryOrigin: ['Palestine', 'États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'À contre-sens',
    director: 'Domingo González',
    actors: [
      {
        name: 'Nicole Wallace',
      },
      {
        name: 'Gabriel Guevara',
      },
      {
        name: 'Martina Carrió',
      },
      {
        name: 'Iván Sánchez',
      },
      {
        name: 'Goya Toledo',
      },
      {
        name: 'Victor Varona',
      },
      {
        name: "Martina D'Antiochia",
      },
    ],
    coverUrl: '/movies_pictures/310306cec8f6.jpg',
    releaseDate: '2023-06-08',
    length: 118,
    genre: ['Drame', 'Romance'],
    saga: '',
    description:
      "Romance espagnole où une étudiante tombe amoureuse du beau-père de sa sœur lors d'un été à la mer.",
    fromEntity: null,
    countryOrigin: ['Espagne'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'À contre-sens : Londres',
    director: 'Charlotte Fassler, Dani Girdwood',
    actors: [
      {
        name: 'Asha Banks',
      },
      {
        name: 'Matthew Broome',
      },
      {
        name: 'Freddy Carter',
      },
      {
        name: 'Madeline Cumber',
      },
      {
        name: 'Jayda Eyles',
      },
      {
        name: 'Lara Rossi',
      },
    ],
    coverUrl: '/movies_pictures/e5bf731054f2.jpg',
    releaseDate: '2025-02-13',
    length: 119,
    genre: ['Drame', 'Romance'],
    saga: '',
    description:
      'Suite romantique se déroulant à Londres où de nouveaux personnages vivent une passion interdite.',
    fromEntity: null,
    countryOrigin: ['Royaume-Uni'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Saltburn',
    director: 'Emerald Fennell',
    actors: [
      {
        name: 'Barry Keoghan',
      },
      {
        name: 'Jacob Elordi',
      },
      {
        name: 'Rosamund Pike',
      },
      {
        name: 'Richard E. Grant',
      },
      {
        name: 'Archie Madekwe',
      },
      {
        name: 'Carey Mulligan',
      },
      {
        name: 'Paul Rhys',
      },
    ],
    coverUrl: '/movies_pictures/51abd0166810.jpg',
    releaseDate: '2023-11-17',
    length: 131,
    genre: ['Thriller', 'Drame'],
    saga: '',
    description:
      "Un étudiant obsédé par un camarade aristocrate s'infiltre dans sa famille lors d'un été dans leur manoir.",
    fromEntity: null,
    countryOrigin: ['Royaume-Uni'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Chien de la casse',
    director: 'Jean-Baptiste Durand',
    actors: [
      {
        name: 'Raphaël Quenard',
      },
      {
        name: 'Jean-Baptiste Durand',
      },
      {
        name: 'Adèle Exarchopoulos',
      },
      {
        name: 'Francis Renaud',
      },
      {
        name: 'Tom Leeb',
      },
      {
        name: 'India Hair',
      },
      {
        name: 'Clémence Sabbagh',
      },
    ],
    coverUrl: '/movies_pictures/0a3168c616a1.jpg',
    releaseDate: '2023-04-19',
    length: 93,
    genre: ['Comédie', 'Drame'],
    saga: '',
    description:
      'Comédie noire française sur deux amis qui montent une escroquerie dans leur village du Sud-Ouest.',
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Oiseaux de paradis',
    director: 'Sarah Adina Smith',
    actors: [
      {
        name: 'Kristine Frøseth',
      },
      {
        name: 'Diana Silvers',
      },
      {
        name: 'Carla Langley',
      },
      {
        name: 'Paul Wesley',
      },
      {
        name: 'Ebony Obsidian',
      },
      {
        name: 'Gail Soltys',
      },
    ],
    coverUrl: '/movies_pictures/9791a5b241cc.jpg',
    releaseDate: '2021-09-24',
    length: 113,
    genre: ['Drame'],
    saga: '',
    description:
      'Drame sur deux sœurs danseuses qui rêvent de rejoindre une troupe de ballet prestigieuse à Las Vegas.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Kadaver',
    director: 'Jarand Herdal',
    actors: [
      {
        name: 'Gitte Witt',
      },
      {
        name: 'Thomas Gullestad',
      },
      {
        name: 'Thorbjørn Harr',
      },
      {
        name: 'Maria Granlund',
      },
      {
        name: 'Jonatan Rodriguez',
      },
      {
        name: 'Tage Bautz-Forrest',
      },
    ],
    coverUrl: '/movies_pictures/a83793b129c5.jpg',
    releaseDate: '2020-10-22',
    length: 86,
    genre: ['Horreur'],
    saga: '',
    description:
      'Horreur norvégienne où une famille affamée accepte un dîner gratuit dans un théâtre qui cache une monstruosité.',
    fromEntity: null,
    countryOrigin: ['Norvège'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Je veux juste en finir',
    director: 'Charlie Kaufman',
    actors: [
      {
        name: 'Jessie Buckley',
      },
      {
        name: 'Jesse Plemons',
      },
      {
        name: 'Toni Collette',
      },
      {
        name: 'David Thewlis',
      },
      {
        name: 'Colby Minifie',
      },
      {
        name: 'Abby McEnany',
      },
    ],
    coverUrl: '/movies_pictures/71f2a44e32c1.jpg',
    releaseDate: '2020-09-04',
    length: 134,
    genre: ['Drame', 'Thriller'],
    saga: '',
    description:
      'Adaptation de Charlie Kaufman où une femme traverse un road trip intérieur hanté par la dépression et le temps.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Doctor Sleep',
    director: 'Mike Flanagan',
    actors: [
      {
        name: 'Ewan McGregor',
      },
      {
        name: 'Rebecca Ferguson',
      },
      {
        name: 'Kyliegh Curran',
      },
      {
        name: 'Cliff Curtis',
      },
      {
        name: 'Carl Lumbly',
      },
      {
        name: 'Emily Alyn Lind',
      },
      {
        name: 'Jocelin Donahue',
      },
    ],
    coverUrl: '/movies_pictures/ae5e879f088f.jpg',
    releaseDate: '2019-11-08',
    length: 152,
    genre: ['Horreur'],
    saga: '',
    description:
      'Danny Torrance, devenu adulte, protège une jeune télépathe des True Knot, secte qui se nourrit de pouvoirs psychiques.',
    fromEntity: {
      entityType: 'book',
      title: 'Docteur Sleep',
      secondEntityKey: 'Stephen King',
    },
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Paradise Hills',
    director: 'Alice Waddington',
    actors: [
      {
        name: 'Emma Roberts',
      },
      {
        name: 'Danielle Macdonald',
      },
      {
        name: 'Awkwafina',
      },
      {
        name: 'Milla Jovovich',
      },
      {
        name: 'Jeremy Irvine',
      },
      {
        name: 'Eiza González',
      },
    ],
    coverUrl: '/movies_pictures/e3ac1c612d61.jpg',
    releaseDate: '2019-08-30',
    length: 95,
    genre: ['Science Fiction'],
    saga: '',
    description:
      'Une jeune femme est internée dans un centre de relooking luxueux qui cache des expériences dystopiques.',
    fromEntity: null,
    countryOrigin: ['Espagne'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Première Année',
    director: 'Thomas Lilti',
    actors: [
      {
        name: 'Vincent Lacoste',
      },
      {
        name: 'Antoine Reinartz',
      },
      {
        name: 'Reda Kateb',
      },
      {
        name: 'Paul Kircher',
      },
      {
        name: 'Louise Bourgoin',
      },
      {
        name: 'Philippine Velge',
      },
    ],
    coverUrl: '/movies_pictures/a1938a458a49.jpg',
    releaseDate: '2018-09-12',
    length: 105,
    genre: ['Comédie', 'Drame'],
    saga: '',
    description:
      'Drame de Thomas Lilti suivant des étudiants en médecine confrontés à la dureté de leurs premières gardes hospitalières.',
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Manchester by the Sea',
    director: 'Kenneth Lonergan',
    actors: [
      {
        name: 'Casey Affleck',
      },
      {
        name: 'Michelle Williams',
      },
      {
        name: 'Kyle Chandler',
      },
      {
        name: 'Lucas Hedges',
      },
      {
        name: 'Gretchen Mol',
      },
      {
        name: 'C.J. Wilson',
      },
      {
        name: 'Matthew Broderick',
      },
    ],
    coverUrl: '/movies_pictures/d6e244b6deaf.jpg',
    releaseDate: '2016-11-18',
    length: 137,
    genre: ['Drame'],
    saga: '',
    description:
      "Un homme brisé par un drame familial doit s'occuper de son neveu et affronter son passé à Manchester.",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [
      { type: OscarEnum.OSCAR_BEST_ACTOR, year: 2017 },
      { type: OscarEnum.OSCAR_BEST_ORIGINAL_SCREENPLAY, year: 2017 },
    ],
  },

  {
    title: 'Melancholia',
    director: 'Lars von Trier',
    actors: [
      {
        name: 'Kirsten Dunst',
      },
      {
        name: 'Charlotte Gainsbourg',
      },
      {
        name: 'Kiefer Sutherland',
      },
      {
        name: 'Alexander Skarsgård',
      },
      {
        name: 'Stellan Skarsgård',
      },
      {
        name: 'Charlotte Rampling',
      },
      {
        name: 'John Hurt',
      },
    ],
    coverUrl: '/movies_pictures/3e062e76ba1c.jpg',
    releaseDate: '2011-05-26',
    length: 136,
    genre: ['Drame', 'Science Fiction'],
    saga: '',
    description:
      "Deux sœurs affrontent une planète qui s'approche de la Terre pendant qu'une noce sombre se déroule dans un château.",
    fromEntity: null,
    countryOrigin: ['Danemark'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Une vie volée',
    director: 'James Mangold',
    actors: [
      {
        name: 'Winona Ryder',
      },
      {
        name: 'Angelina Jolie',
      },
      {
        name: 'Brittany Murphy',
      },
      {
        name: 'Clea DuVall',
      },
      {
        name: 'Elisabeth Moss',
      },
      {
        name: 'Whoopi Goldberg',
      },
      {
        name: 'Jared Leto',
      },
    ],
    coverUrl: '/movies_pictures/acd67cb359c8.jpg',
    releaseDate: '1999-12-21',
    length: 127,
    genre: ['Drame'],
    saga: '',
    description:
      "Une jeune femme découvre qu'une autre personne a volé son identité et mène une enquête pour reprendre sa vie.",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Quand Harry rencontre Sally',
    director: 'Rob Reiner',
    actors: [
      {
        name: 'Billy Crystal',
      },
      {
        name: 'Meg Ryan',
      },
      {
        name: 'Carrie Fisher',
      },
      {
        name: 'Bruno Kirby',
      },
      {
        name: 'Steven Ford',
      },
      {
        name: 'Lisa Jane Persky',
      },
      {
        name: 'Tracy Reiner',
      },
    ],
    coverUrl: '/movies_pictures/43e292fa7628.jpg',
    releaseDate: '1989-07-21',
    length: 96,
    genre: ['Comédie', 'Romance'],
    saga: '',
    description:
      'Harry et Sally se croisent régulièrement sur dix ans à New York et se demandent si hommes et femmes peuvent être amis.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Marcel le coquillage (avec ses chaussures)',
    director: 'Dean Fleischer Camp',
    actors: [
      {
        name: 'Jenny Slate',
      },
      {
        name: 'Rosa Salazar',
      },
      {
        name: 'Isabella Rossellini',
      },
      {
        name: 'Thomas Middleditch',
      },
      {
        name: 'Paul Sun-Hyung Lee',
      },
      {
        name: 'Lesley Davison',
      },
    ],
    coverUrl: '/movies_pictures/b7a752f38069.jpg',
    releaseDate: '2021-09-03',
    length: 90,
    genre: ['Comédie', 'Animation'],
    saga: '',
    description:
      'Un minuscule coquillage vivant dans une maison Airbnb filme sa vie et cherche sa famille disparue.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Mommy',
    director: 'Xavier Dolan',
    actors: [
      {
        name: 'Anne Dorval',
      },
      {
        name: 'Antoine Olivier Pilon',
      },
      {
        name: 'Suzanne Clément',
      },
      {
        name: 'Patrick Huard',
      },
      {
        name: 'Natalie Hamel',
      },
      {
        name: 'Isabelle McAlpine',
      },
    ],
    coverUrl: '/movies_pictures/594426aed075.jpg',
    releaseDate: '2014-09-19',
    length: 138,
    genre: ['Drame'],
    saga: '',
    description:
      'Une mère veuve élève seule son fils turbulent à Montréal dans un drame intense au format carré 1:1.',
    fromEntity: null,
    countryOrigin: ['Canada'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'La Faille',
    director: 'Gregory Hoblit',
    actors: [
      {
        name: 'Anthony Hopkins',
      },
      {
        name: 'Ryan Gosling',
      },
      {
        name: 'Rosamund Pike',
      },
      {
        name: 'David Strathairn',
      },
      {
        name: 'Embeth Davidtz',
      },
      {
        name: 'Billy Burke',
      },
      {
        name: 'Bob Gunton',
      },
    ],
    coverUrl: '/movies_pictures/d89cd27049db.jpg',
    releaseDate: '2007-05-09',
    length: 112,
    genre: ['Thriller'],
    saga: '',
    description:
      "Un procureur semble avoir commis le crime parfait jusqu'à ce qu'un inspecteur acharné le mette au défi sur le pont.",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Crocodile Dundee',
    director: 'Peter Faiman',
    actors: [
      {
        name: 'Paul Hogan',
      },
      {
        name: 'Linda Kozlowski',
      },
      {
        name: 'John Meillon',
      },
      {
        name: 'David Gulpilil',
      },
      {
        name: 'Steve Rackman',
      },
      {
        name: 'Gerry Skilton',
      },
      {
        name: 'Ritchie Singer',
      },
    ],
    coverUrl: '/movies_pictures/d33311228929.jpg',
    releaseDate: '1986-04-30',
    length: 97,
    genre: ['Comédie', 'Aventure'],
    saga: 'Crocodile Dundee',
    description:
      'Un chasseur australien des Outback découvre New York et sa culture urbaine dans une comédie culturelle.',
    fromEntity: null,
    countryOrigin: ['Australie', 'États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Crocodile Dundee 2',
    director: 'John Cornell',
    actors: [
      {
        name: 'Paul Hogan',
      },
      {
        name: 'Linda Kozlowski',
      },
      {
        name: 'Ernie Dingo',
      },
      {
        name: 'Hechter Ushkowitz',
      },
      {
        name: 'Kenneth Mars',
      },
      {
        name: 'Steve Rackman',
      },
      {
        name: 'Gerry Skilton',
      },
    ],
    coverUrl: '/movies_pictures/c79ed332dda4.jpg',
    releaseDate: '1988-05-25',
    length: 111,
    genre: ['Comédie', 'Aventure'],
    saga: 'Crocodile Dundee',
    description:
      'Mick Dundee retourne en Australie où sa compagne est kidnappée par des trafiquants de drogue.',
    fromEntity: null,
    countryOrigin: ['Australie', 'États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Crocodile Dundee 3',
    director: 'Simon Wincer',
    actors: [
      {
        name: 'Paul Hogan',
      },
      {
        name: 'Linda Kozlowski',
      },
      {
        name: 'Serge Cockburn',
      },
      {
        name: 'Alec Wilson',
      },
      {
        name: 'Jonathan Bauman',
      },
      {
        name: 'Steve Rackman',
      },
      {
        name: 'Gerry Skilton',
      },
    ],
    coverUrl: '/movies_pictures/fe990d84d0a3.webp',
    releaseDate: '2001-04-20',
    length: 95,
    genre: ['Comédie', 'Aventure'],
    saga: 'Crocodile Dundee',
    description:
      "Mick Dundee s'installe à Los Angeles et affronte des trafiquants qui menacent sa famille.",
    fromEntity: null,
    countryOrigin: ['Australie', 'États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Disclosure Day',
    director: 'Steven Spielberg',
    actors: [
      {
        name: "Josh O'Connor",
      },
      {
        name: 'Emily Blunt',
      },
      {
        name: 'Colin Firth',
      },
      {
        name: 'Colman Domingo',
      },
      {
        name: 'Eve Hewson',
      },
      {
        name: 'Wyatt Russel',
      },
    ],
    coverUrl: '/movies_pictures/2f6a59fee250.jpg',
    releaseDate: '2026-06-10',
    length: 145,
    genre: ['Science Fiction'],
    saga: '',
    description:
      "Steven Spielberg explore une révélation mondiale sur l'existence extraterrestre et ses conséquences pour l'humanité.",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Regretting You',
    director: 'Josh Boone',
    actors: [
      {
        name: 'McKenna Grace',
      },
      {
        name: 'Mason Thames',
      },
      {
        name: 'Allison Williams',
      },
      {
        name: 'Dave Franco',
      },
    ],
    coverUrl: '/movies_pictures/f8dd255928c7.jpg',
    releaseDate: '2025-10-29',
    length: 117,
    genre: ['Comédie', 'Romance', 'Drame'],
    saga: '',
    description:
      'Une mère et sa fille reconstruisent leur relation après un accident qui révèle des secrets de couple.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'The Christophers',
    director: 'Steven Soderbergh',
    actors: [
      {
        name: 'Ian McKellen',
      },
      {
        name: 'Michaela Coel',
      },
      {
        name: 'James Corden',
      },
      {
        name: 'Jessica Gunning',
      },
    ],
    coverUrl: '/movies_pictures/the_christophers.jpg',
    releaseDate: '2025-09-07',
    length: 100,
    genre: ['Comédie', 'Drame'],
    saga: '',
    description:
      "Steven Soderbergh réunit une famille dysfonctionnelle autour d'un événement qui force chacun à affronter son passé.",
    fromEntity: null,
    countryOrigin: ['États-Unis', 'Royaume-Uni'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Backrooms',
    director: ' Kane Parsons',
    actors: [
      {
        name: 'Chiwetel Ejiofor',
      },
      {
        name: 'Renate Reinsve',
      },
      {
        name: 'Mark Duplass',
      },
      {
        name: 'Finn Bennett',
      },
      {
        name: 'Lukita Maxwell',
      },
    ],
    coverUrl: '/movies_pictures/82dc6197b09a.jpg',
    releaseDate: '2026-06-17',
    length: 111,
    genre: ['Horreur'],
    saga: '',
    description:
      "Des explorateurs urbains piégés dans les Backrooms, labyrinthe de bureaux jaunes infinis, tentent d'en sortir vivants.",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Toy Story 5',
    director: 'Andrew Stanton',
    actors: [
      {
        name: 'Tom Hanks',
      },
      {
        name: 'Joan Crusack',
      },
      {
        name: 'Tim Allen',
      },
      {
        name: 'Greta Lee',
      },
    ],
    coverUrl: '/movies_pictures/c45e6629bf16.jpg',
    releaseDate: '2026-06-17',
    length: 102,
    genre: ['Jeunesse', 'Animation'],
    saga: 'Toy Story',
    description:
      'Woody, Buzz et les jouets affrontent une nouvelle aventure qui remet en question leur place dans la vie de leurs enfants.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Supergirl',
    director: 'Craig Gillespie',
    actors: [
      {
        name: 'Milly Alcock',
      },
      {
        name: 'Jason Momoa',
      },
      {
        name: 'David Corenswet',
      },
      {
        name: 'Eve Ridley',
      },
      {
        name: 'Matthias Schoenaerts',
      },
    ],
    coverUrl: '/movies_pictures/e90e07bc4ee9.jpg',
    releaseDate: '2026-07-01',
    length: 110,
    genre: ['Action', 'Fantastique'],
    saga: 'DCU',
    description:
      'Kara Zor-El, cousine de Superman, protège la Terre et découvre son destin de super-héroïne.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Wonder',
    director: 'Stephen Chbosky',
    actors: [
      {
        name: 'Jacob Tremblay',
      },
      {
        name: 'Julia Roberts',
      },
      {
        name: 'Owen Wilson',
      },
      {
        name: 'Izabela Vodovic',
      },
    ],
    coverUrl: '/movies_pictures/7c6878beb1bb.jpg',
    releaseDate: '2017-12-20',
    length: 111,
    genre: ['Drame'],
    saga: '',
    description:
      "August Pullman, garçon atteint de malformation faciale, intègre l'école primaire et touche ceux qui l'entourent.",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Fonzy',
    director: 'Isabelle Doval',
    actors: [
      {
        name: 'José Garcia',
      },
      {
        name: 'Audrey Fleurot',
      },
      {
        name: 'Lucien Jean-Baptisten Gérard Hernandez',
      },
      {
        name: 'Alice Belaidi',
      },
      {
        name: 'Hugo Dessioux',
      },
      {
        name: 'François Civil',
      },
    ],
    coverUrl: '/movies_pictures/1ea94f6e6484.jpg',
    releaseDate: '2013-10-30',
    length: 103,
    genre: ['Comédie'],
    saga: '',
    description:
      'Comédie française sur un séducteur invétéré qui doit affronter la responsabilité quand sa compagne tombe enceinte.',
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "La Bataille de Gaulle : J'écris ton nom",
    director: 'Antonin Baudry',
    actors: [
      {
        name: 'Simon Abkarian',
      },
      {
        name: 'Niels Schneider',
      },
      {
        name: 'Simon Russell Beale',
      },
      {
        name: 'Anamaria Vartolomei',
      },
      {
        name: 'Thierry Lhermitte',
      },
    ],
    coverUrl: '/movies_pictures/160df29a67c5.jpg',
    releaseDate: '2026-06-26',
    length: 160,
    genre: ['Historique', 'Guerre', 'Biographie'],
    saga: '',
    description:
      "Deuxième volet du diptyque d'Antonin Baudry sur le général de Gaulle et son appel du 18 juin.",
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Marche ou Crève',
    director: 'Francis Lawrence',
    actors: [
      {
        name: 'Cooper Alexander',
      },
      {
        name: 'David Jonsson',
      },
      {
        name: 'Mark Hamill',
      },
      {
        name: 'Ben Wang',
      },
      {
        name: 'Judy Greer',
      },
      {
        name: 'Tut Nyuot',
      },
    ],
    coverUrl: '/movies_pictures/68c4cdcbbf72.jpg',
    releaseDate: '2025-09-10',
    length: 108,
    genre: ['Dystopie'],
    saga: '',
    description:
      "Adaptation du roman de Stephen King où des adolescents doivent marcher sans s'arrêter sous peine d'être abattus.",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Les Maîtres de l'univers",
    director: 'Travis Knight',
    actors: [
      {
        name: 'Nicholas Galitzine',
      },
      {
        name: 'Jared Leto',
      },
      {
        name: 'Camila Mendes',
      },
      {
        name: 'Idris Elba',
      },
      {
        name: 'Alison Brie',
      },
      {
        name: 'James Purefoy',
      },
      {
        name: 'Morena Baccarin',
      },
      {
        name: 'Jóhannes Haukur Jóhannesson',
      },
      {
        name: 'Charlotte Riley',
      },
      {
        name: 'Kristen Wiig',
      },
    ],
    coverUrl: '/movies_pictures/678063418d0b.jpg',
    releaseDate: '2026-06-05',
    length: 140,
    genre: ['Action', 'Fantastique', 'Aventure'],
    saga: "Les Maîtres de l'univers",
    description:
      'He-Man défend Eternia contre Skeletor dans une adaptation live-action de la célèbre franchise des années 80.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Les Spécialistes',
    director: 'Guy Ritchie',
    actors: [
      {
        name: 'Henry Cavill',
      },
      {
        name: 'Jack Gyllenhaal',
      },
      {
        name: 'Eiza Gonzales',
      },
      {
        name: 'Rosamund Pike',
      },
    ],
    coverUrl: '/movies_pictures/c55a7eb093c4.jpg',
    releaseDate: '2026-05-15',
    length: 94,
    genre: ['Action'],
    saga: '',
    description:
      'Guy Ritchie réunit une équipe de criminels spécialisés pour un casse impossible aux enjeux internationaux.',
    fromEntity: null,
    countryOrigin: ['États-Unis', 'Royaume-Uni'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Un ours dans le Jura',
    director: 'Franck Dubosc',
    actors: [
      {
        name: 'Franck Dubosc',
      },
      {
        name: 'Laure Calamy',
      },
      {
        name: 'Benoît Poelvoorde',
      },
      {
        name: 'Joséphine de Meaux',
      },
    ],
    coverUrl: '/movies_pictures/a870d5ca2919.jpg',
    releaseDate: '2025-01-01',
    length: 113,
    genre: ['Comédie', 'Thriller'],
    saga: '',
    description:
      'Comédie de Franck Dubosc où un ours des Pyrénées débarque dans un village jurassien et bouleverse la vie locale.',
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Chainsaw Man, le film : L'arc de Reze",
    director: 'Tatsuya Yoshihara',
    actors: [
      {
        name: 'Kikunosuke Toya',
      },
      {
        name: 'Shôgo Sakata',
      },
      {
        name: 'Reina Ueda',
      },
      {
        name: 'Natsuki Hanae',
      },
    ],
    coverUrl: '/movies_pictures/6f58a488e996.jpg',
    releaseDate: '2025-10-22',
    length: 101,
    genre: ['Animation'],
    saga: 'Chainsaw Man',
    description:
      "Denji et sa tronçonneuse affrontent Reze, Bomb Devil, dans un arc d'action surnaturelle adapté du manga.",
    fromEntity: null,
    countryOrigin: ['Japon'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Le Grand Jeu',
    director: ' Aaron Sorkin',
    actors: [
      {
        name: 'Jessica Chastain',
      },
      {
        name: 'Idris Elba',
      },
      {
        name: 'Kevin Costner',
      },
      {
        name: 'Michael Cera',
      },
      {
        name: 'Jeremy Strong',
      },
    ],
    coverUrl: '/movies_pictures/d762a53455b9.jpg',
    releaseDate: '2017-09-08',
    length: 140,
    genre: ['Thriller', 'Drame'],
    saga: '',
    description:
      'Molly Bloom, ex-skieuse olympique, dirige un empire de parties de poker clandestines fréquentées par célébrités et criminels.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'GOAT : Rêver plus Haut',
    director: 'Tyree Dillihay, Adam Rosette',
    actors: [
      {
        name: 'Caleb McLaughlin',
      },
      {
        name: 'Gabrielle Union',
      },
      {
        name: 'Stephen Curry',
      },
      {
        name: 'Aaron Pierre',
      },
      {
        name: 'Nicola Coughlan',
      },
      {
        name: 'David Harbour',
      },
    ],
    coverUrl: '/movies_pictures/0d17b97be616.jpg',
    releaseDate: '2026-02-11',
    length: 100,
    genre: ['Jeunesse', 'Animation'],
    saga: '',
    description:
      'Animation sportive sur une chèvre qui rêve de jouer au football américain contre toute attente.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Kill Bill: The Whole Bloody Affair',
    director: 'Quentin Tarantino',
    actors: [
      {
        name: 'Uma Thurman',
      },
      {
        name: 'Lucy Liu',
      },
      {
        name: 'David Carradine',
      },
      {
        name: 'Julie Dreyfus',
      },
      {
        name: 'Daryl Hannah',
      },
      {
        name: 'Michael Madsen',
      },
      {
        name: 'Vivica A. Fox',
      },
    ],
    coverUrl: '/movies_pictures/4cc89e9112aa.jpg',
    releaseDate: '2026-07-08',
    length: 274,
    genre: ['Action'],
    saga: '',
    description:
      'Version intégrale des deux volumes de Kill Bill, réunissant la vendetta complète de la Mariée contre Bill.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'La Plateforme',
    director: 'Galder Gaztelu-Urrutia',
    actors: [
      {
        name: 'Iván Massagué',
      },
      {
        name: 'Zorion Eguileor',
      },
      {
        name: 'Antonia San Juan',
      },
      {
        name: 'Emilio Buale',
      },
    ],
    coverUrl: '/movies_pictures/bf44437e5dd7.jpg',
    releaseDate: '2019-11-08',
    length: 94,
    genre: ['Thriller', 'Horreur', 'Dystopie', 'Drame', 'Mystère'],
    saga: '',
    description: '',
    fromEntity: null,
    countryOrigin: ['Espagne'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Digger',
    director: ' Alejandro González Iñárritu',
    actors: [
      {
        name: 'Tom Cruise',
      },
      {
        name: 'Riz Ahmed',
      },
      {
        name: 'John Goodman',
      },
      {
        name: 'Sandra Hüller',
      },
      {
        name: 'Jesse Plemons',
      },
      {
        name: "Emma D'Arcy",
      },
      {
        name: 'Sophie Wilde',
      },
      {
        name: 'Burn Goreman',
      },
    ],
    coverUrl: '/movies_pictures/80dac1af5896.jpg',
    releaseDate: '2026-09-30',
    length: 129,
    genre: ['Comédie', 'Drame'],
    saga: '',
    description: '',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'La Plateforme 2',
    director: ' Galder Gaztelu-Urrutia',
    actors: [
      {
        name: 'Milena Smit',
      },
      {
        name: 'Natalia Tena',
      },
      {
        name: 'Hovik Keuchkerian',
      },
    ],
    coverUrl: '/movies_pictures/128ef31c1d88.jpg',
    releaseDate: '2024-10-04',
    length: 100,
    genre: ['Horreur', 'Dystopie'],
    saga: '',
    description: '',
    fromEntity: null,
    countryOrigin: ['Espagne'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Animals',
    director: 'Ben Affleck',
    actors: [
      {
        name: 'Ben Affleck',
      },
      {
        name: 'Kerry Washington',
      },
      {
        name: 'Gillian Anderson',
      },
      {
        name: 'Steven Yeun',
      },
    ],
    coverUrl:
      '/movies_pictures/ac09ef84cb50.jpg',
    releaseDate: '2026-10-09',
    length: 106,
    genre: ['Thriller'],
    saga: '',
    description: '',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'The Social Reckoning',
    director: 'Aaron Sorkin',
    actors: [
      {
        name: 'Mikey Madison',
      },
      {
        name: 'Jeremy Allen White',
      },
      {
        name: 'Jeremy Strong',
      },
      {
        name: 'Betty Gilpin',
      },
      {
        name: 'Bill Burr',
      },
      {
        name: 'Wunmi Mosaku',
      },
      {
        name: 'Billy Magnussen',
      },
    ],
    coverUrl:
      '/movies_pictures/bf3772f135c8.webp',
    releaseDate: '2026-10-09',
    length: 112,
    genre: ['Drame', 'Thriller'],
    saga: '',
    description:
      "Frances Haugen, jeune ingénieure chez Facebook, s'associe au journaliste Jeff Horwitz pour révéler les secrets les mieux gardés du réseau social.",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Sacrifice',
    director: 'Romain Gavras',
    actors: [
      {
        name: 'Chris Evans',
      },
      {
        name: 'Anya Taylor-Joy',
      },
      {
        name: 'Vincent Cassel',
      },
      {
        name: 'Salma Hayek',
      },
      {
        name: 'John Malkovich',
      },
    ],
    coverUrl:
      '/movies_pictures/c29a6a53ac80.jpg',
    releaseDate: '2026-10-16',
    length: 103,
    genre: ['Comédie', 'Drame'],
    saga: '',
    description: '',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Raison et Sentiments',
    director: 'Georgia Oakley',
    actors: [
      {
        name: 'Daisy Edgar-Jones',
      },
      {
        name: 'Esmé Creed-Miles',
      },
      {
        name: 'Caitríona Balfe',
      },
      {
        name: 'Frank Dillane',
      },
      {
        name: 'Herbert Nordrum',
      },
      {
        name: 'George MacKay',
      },
      {
        name: 'Fiona Shaw',
      },
    ],
    coverUrl:
      '/movies_pictures/e7b4d5a6c666.jpg',
    releaseDate: '2026-09-23',
    length: 132,
    genre: ['Drame', 'Romance', 'Historique'],
    saga: '',
    description:
      "Privées d'héritage après la mort de leur père, Elinor et Marianne Dashwood affrontent amours et conventions dans l'Angleterre géorgienne.",
    fromEntity: {
      entityType: 'book',
      title: 'Raison et sentiments',
      secondEntityKey: 'Jane Austen',
    },
    countryOrigin: ['Royaume-Uni', 'États-Unis'],
    oscars: [],
    selectDisplayOrder: 0,
  },
  {
    title: 'Primetime',
    director: 'Lance Oppenheim',
    actors: [
      {
        name: 'Robert Pattinson',
      },
      {
        name: 'Merritt Wever',
      },
      {
        name: 'Skyler Gisondo',
      },
    ],
    coverUrl:
      '/movies_pictures/d774bda9d992.jpg',
    releaseDate: '2026-09-23',
    length: 110,
    genre: ['Thriller', 'Drame'],
    saga: '',
    description: '',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Clayface',
    director: 'James Watkins',
    actors: [
      {
        name: 'Tom Rhys Harries',
      },
      {
        name: 'Naomi Ackie',
      },
      {
        name: 'Max Minghella',
      },
      {
        name: 'Eddie Marsan',
      },
      {
        name: 'Joshua James',
      },
    ],
    coverUrl:
      '/movies_pictures/c8537d5fce1b.jpg',
    releaseDate: '2026-10-21',
    length: 108,
    genre: ['Thriller', 'Horreur'],
    saga: 'DCU',
    description: '',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Karma',
    director: 'Guillaume Canet',
    actors: [
      {
        name: 'Marion Cotillard',
      },
      {
        name: 'Denis Ménochet',
      },
      {
        name: 'Leonardo Sbaraglia',
      },
    ],
    coverUrl:
      '/movies_pictures/8fadeed11b48.jpg',
    releaseDate: '2026-10-21',
    length: 140,
    genre: ['Drame'],
    saga: '',
    description: '',
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: 'Les Miserables',
    director: ' Fred Cavayé',
    actors: [
      {
        name: 'Vincent Lindon',
      },
      {
        name: 'Tahar Rahim',
      },
      {
        name: 'Noémie Merlant',
      },
      {
        name: 'Benjamin Lavernhe',
      },
      {
        name: 'Camille Cottin',
      },
      {
        name: 'Vassili Schneider',
      },
      {
        name: 'Megan Northam',
      },
    ],
    coverUrl:
      '/movies_pictures/744b3253475f.jpg',
    releaseDate: '2026-10-14',
    length: 174,
    genre: ['Policier', 'Drame', 'Historique'],
    saga: '',
    description: '',
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "L'Amour de ta Vie",
    director: 'Rachel Morrison',
    actors: [
      {
        name: 'Margaret Qualley',
      },
      {
        name: 'Gabriel Basso',
      },
      {
        name: 'Aaron Pierre',
      },
      {
        name: 'Patrick Schwarzenegger',
      },
    ],
    coverUrl:
      '/movies_pictures/80706f7517d7.jpg',
    releaseDate: '2026-10-14',
    length: 109,
    genre: ['Romance', 'Drame'],
    saga: '',
    description: '',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Si tu m'écoutes",
    director: 'Leah McKendrick',
    actors: [
      {
        name: 'Zoey Deutch',
      },
      {
        name: 'Nick Robinson',
      },
      {
        name: 'Nick Offerman',
      },
      {
        name: 'Lukas Gage',
      },
      {
        name: 'Harry Shum Jr.',
      },
      {
        name: 'Ciara Bravo',
      },
    ],
    coverUrl: '/movies_pictures/0228aa16bed6.jpg',
    releaseDate: '2026-06-19',
    length: 115,
    genre: ['Romance', 'Comédie'],
    saga: '',
    description:
      'Pour affronter la mort de sa sœur, Jill lui laisse des messages vocaux. Le numéro est réattribué à un inconnu, qui tombe amoureux de sa voix.',
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "The Love Hypothesis",
    director: "Claire Scanlon",
    actors: [
      {
        name: "Lili Reinhart",
      },
      {
        name: "Tom Bateman",
      },
      {
        name: "Rachel Marsh",
      },
      {
        name: "Arty Froushan",
      },
      {
        name: "Nicholas Duvernay",
      },
    ],
    coverUrl: "/movies_pictures/dacba28a4f27.jpg",
    releaseDate: "2026-09-23",
    length: 112,
    genre: ['Comédie', 'Romance'],
    saga: "",
    description: "",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Godzilla Minus Zero",
    director: "Takashi Yamazaki",
    actors: [
      {
        name: "Ryūnosuke Kamiki",
      },
      {
        name: "Minami Hamabe",
      },
      {
        name: "Miou Tanaka",
      },
      {
        name: "Yuki Yamada",
      },
      {
        name: "Hidetaka Yoshioka",
      },
      {
        name: "Sakura Andô",
      },
    ],
    coverUrl: "/movies_pictures/50d91c26c49f.jpg",
    releaseDate: "2026-11-04",
    length: 135,
    genre: ['Action', 'Science Fiction', 'Drame', 'Catastrophe'],
    saga: "Godzilla",
    description: "",
    fromEntity: null,
    countryOrigin: ['Japon'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "La carte qui mène jusqu'à toi",
    director: "Lasse Hallström",
    actors: [
      {
        name: "Madelyn Cline",
      },
      {
        name: "K. J. Apa",
      },
      {
        name: "Sofia Wylie",
      },
      {
        name: "Madison Thompson",
      },
    ],
    coverUrl: "/movies_pictures/36faef67e323.jpg",
    releaseDate: "2025-08-20",
    length: 98,
    genre: ['Romance'],
    saga: "",
    description: "",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Rental Family",
    director: " Hikari",
    actors: [
      {
        name: "Brendan Fraser",
      },
      {
        name: "Takehiro Hira",
      },
      {
        name: "Mari Yamamoto",
      },
      {
        name: "Shannon Mahina Gorman",
      },
      {
        name: "Akira Emoto",
      },
      {
        name: "Shino Shinozaki",
      },
    ],
    coverUrl: "/movies_pictures/19041b76a7aa.jpg",
    releaseDate: "2026-02-04",
    length: 110,
    genre: ['Comédie', 'Drame'],
    saga: "",
    description: "",
    fromEntity: null,
    countryOrigin: ['États-Unis', 'Japon'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Send Help",
    director: "Sam Raimi",
    actors: [
      {
        name: "Rachel McAdams",
      },
      {
        name: "Dylan O'Brien",
      },
    ],
    coverUrl: "/movies_pictures/bd03cbb4ab43.jpg",
    releaseDate: "2026-02-11",
    length: 113,
    genre: ['Horreur'],
    saga: "",
    description: "",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Hunger Games : Lever de soleil sur la moisson",
    director: "Francis Lawrence",
    actors: [
      {
        name: "Joseph Zada",
      },
      {
        name: "Mckenna Grace",
      },
      {
        name: "Ralph Fiennes",
      },
      {
        name: "Jesse Plemons",
      },
      {
        name: "Elle Fanning",
      },
      {
        name: "Glenn Close",
      },
    ],
    coverUrl: "/movies_pictures/0979e4c18c9f.jpg",
    releaseDate: "2026-11-18",
    length: 158,
    genre: ['Fantastique', 'Dystopie', 'Drame'],
    saga: "Hunger Games",
    description: "",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "I Play Rocky",
    director: "Peter Farrelly",
    actors: [
      {
        name: "Anthony Ippolito",
      },
      {
        name: "AnnaSophia Robb",
      },
      {
        name: "Toby Kebbell",
      },
      {
        name: "Jay Duplass",
      },
      {
        name: "P.J Byrne",
      },
    ],
    coverUrl: "/uploaded_pictures/a661c05258d7.jpg",
    releaseDate: "2026-12-23",
    length: 128,
    genre: ['Biographie'],
    saga: "Rocky",
    description: "",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "À bicyclette !",
    director: "Mathias Mlekuz",
    actors: [
      {
        name: "Mathias Mlekuz",
      },
      {
        name: "Philippe Rebbot",
      },
      {
        name: "Josef Mlekuz",
      },
    ],
    coverUrl: "/movies_pictures/5ada583cc7ea.jpg",
    releaseDate: "2025-02-26",
    length: 89,
    genre: ['Comédie', 'Drame'],
    saga: "",
    description: "",
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Comment Braquer une Banque",
    director: "David Leitch",
    actors: [
      {
        name: "Nicholas Hoult",
      },
      {
        name: "Zoë Kravitz",
      },
      {
        name: "Pete Davidson",
      },
      {
        name: "Rhenzy Feliz",
      },
      {
        name: "Anna Sawai",
      },
      {
        name: "John C. Reilly",
      },
    ],
    coverUrl: "/movies_pictures/fcb97799c5e9.jpg",
    releaseDate: "2026-11-11",
    length: 122,
    genre: ['Action', 'Comédie'],
    saga: "",
    description: "",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Les Nouvelles Mésaventures de Cliff Booth",
    director: "David Fincher",
    actors: [
      {
        name: "Bras Pitt",
      },
      {
        name: "Elizabeth Debicki",
      },
      {
        name: "Scott Caan",
      },
      {
        name: "Yahya Abdul-Mateen II",
      },
      {
        name: "Carla Gugino",
      },
    ],
    coverUrl: "/uploaded_pictures/8d611c84744f.jpg",
    releaseDate: "2026-12-23",
    length: 141,
    genre: ['Action', 'Comédie'],
    saga: "",
    description: "",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Dune : Partie 3",
    director: "Denis Villeneuve",
    actors: [
      {
        name: "Timothé Chalamet",
      },
      {
        name: "Zendaya",
      },
      {
        name: "Robert Pattinson",
      },
      {
        name: "Anya Taylor Joy",
      },
      {
        name: "Jason Momoa",
      },
      {
        name: "Florence Pugh",
      },
    ],
    coverUrl: "https://fr.web.img2.acsta.net/img/21/29/2129fe829e43bdd836a3219ee3636b3c.jpg",
    releaseDate: "2026-12-16",
    length: 150,
    genre: ['Science Fiction'],
    saga: "Dune",
    description: "",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Avengers Doomsday",
    director: "Joe Russo, Anthony Russo",
    actors: [
      {
        name: "Chris Evans",
      },
      {
        name: "Chris Hemsworth",
      },
      {
        name: "Robert Downey Jr",
      },
      {
        name: "Pedro Pascal",
      },
      {
        name: "Anthony Mackie",
      },
      {
        name: "Sébastien Stan",
      },
      {
        name: "Florence Pugh",
      },
      {
        name: "Ian Mckellen",
      },
      {
        name: "James Marsden",
      },
      {
        name: "Paul Rudd",
      },
      {
        name: "Tom Hiddleston",
      },
      {
        name: "Vanessa Kirby",
      },
      {
        name: "Channing Tatum",
      },
      {
        name: "Leticia Wright",
      },
      {
        name: "Patrick Stewart",
      },
      {
        name: "Hugh Jackman",
      },
      {
        name: "Ryan Reynolds",
      },
      {
        name: "Tobey Maguire",
      }
    ],
    coverUrl: "https://lumiere-a.akamaihd.net/v1/images/p_avengersdoomsday_fr_7dbffca5.jpeg?region=0%2C0%2C540%2C810",
    releaseDate: "2026-12-16",
    length: 150,
    genre: ['Action'],
    saga: "Marvel Cinematic Universe",
    description: "",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Ray Gunn",
    director: "Brad Bird",
    actors: [
      {
        name: "Sam Rockwell",
      },
      {
        name: "Scarlett Johansson",
      },
    ],
    coverUrl: "https://m.media-amazon.com/images/M/MV5BNzBiOThmMTMtNTM4Zi00MDE2LWEyNmQtZTU0M2Q0NTM1NTU4XkEyXkFqcGc@._V1_.jpg",
    releaseDate: "2026-12-18",
    length: 120,
    genre: ['Science Fiction', 'Policier'],
    saga: "",
    description: "",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Wildwood : La Prophétie de la forêt",
    director: "Travis Knight",
    actors: [
      {
        name: "Peyton Elizabeth Lee",
      },
      {
        name: "Jacobb Tremblay",
      },
      {
        name: "Jake Johnson",
      },
      {
        name: "Awkwafina",
      },
      {
        name: "Carey Mulligan",
      },
      {
        name: "Mahershala Ali",
      },
    ],
    coverUrl: "https://m.media-amazon.com/images/M/MV5BYWQwYzQ4NjMtMWQ4MS00MzU1LTgzODUtMTUwYjAwOTBjNjFmXkEyXkFqcGc@._V1_.jpg",
    releaseDate: "2026-12-09",
    length: 132,
    genre: ['Fantastique', 'Animation'],
    saga: "",
    description: "",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Pour le plaisir",
    director: "Reem Kherici",
    actors: [
      {
        name: "Alexandra Lamy",
      },
      {
        name: "François Cluzet",
      },
      {
        name: "Reem Kherici",
      },
      {
        name: "Mitty Hazanavicius",
      },
      {
        name: "Kyan Khojandi",
      },
      {
        name: "Delphine Baril",
      },
      {
        name: "Camille Aumont Carnel",
      },
      {
        name: "François-Xavier Demaison",
      },
    ],
    coverUrl: "https://fr.web.img4.acsta.net/img/fe/a2/fea2774a98df8c1101bafd7896f82b68.jpg",
    releaseDate: "2026-05-06",
    length: 86,
    genre: ['Comédie'],
    saga: "",
    description: "",
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Les Orphelins",
    director: "Olivier Schneider",
    actors: [
      {
        name: "Alban Lenoir",
      },
      {
        name: "Dali Benssalah",
      },
      {
        name: "Sonia Faidi",
      },
    ],
    coverUrl: "https://fr.web.img3.acsta.net/img/7e/a7/7ea7087a78f8f39183c83eb32423afb9.jpg",
    releaseDate: "2025-08-20",
    length: 95,
    genre: ['Action'],
    saga: "",
    description: "",
    fromEntity: null,
    countryOrigin: ['France'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "Jumanji : Bienvenue dans notre monde",
    director: "Jake Kasdan",
    actors: [
      {
        name: "Dwayne Johnson",
      },
      {
        name: "Jack Black",
      },
      {
        name: "Kevin Hart",
      },
      {
        name: "Karen Gillan",
      },
      {
        name: "Nick Jonas",
      },
      {
        name: "Danny DeVito",
      },
      {
        name: "Alex Wolff",
      },
      {
        name: "Morgan Turner",
      },
      {
        name: "Ser'Darius Blain",
      },
      {
        name: "Madison Iseman",
      },
      {
        name: "Rhys Darby",
      },
      {
        name: "Lamorne Morris",
      },
      {
        name: "Bebe Neuwirth",
      },
    ],
    coverUrl: "https://fr.web.img4.acsta.net/img/22/8f/228f67224e6ed8c4b53925421847d4e0.jpg",
    releaseDate: "2026-12-23",
    length: 121,
    genre: ['Comédie', 'Fantastique', 'Jeunesse'],
    saga: "Jumanji",
    description: "",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },

  {
    title: "You Can See Everything",
    director: "Nathan Fielder, Lance Oppenheim",
    actors: [
      {
        name: "Nathan Fielder",
      },
      {
        name: "Elizabeth Holmes",
      },
      {
        name: "Amanda Seyfried",
      },
      {
        name: "Billy Evans",
      },
      {
        name: "Christopher Abbott",
      },
    ],
    coverUrl: "https://m.media-amazon.com/images/M/MV5BMDkwNGRiNjYtZTQ4MC00MWFhLWI3MjYtNzk1MDY2ZTNiY2Q4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    releaseDate: "2026-12-30",
    length: 174,
    genre: ['Documentaire'],
    saga: "",
    description: "",
    fromEntity: null,
    countryOrigin: ['États-Unis'],
    selectDisplayOrder: 0,
    oscars: [],
  },
];
