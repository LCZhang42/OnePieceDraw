import { Painting, Piece } from '../types';

function generatePieces(paintingId: string, gridSize: number): Piece[] {
  const pieces: Piece[] = [];
  
  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      pieces.push({
        id: `${paintingId}_${row}_${col}`,
        row,
        col,
        status: 'available',
      });
    }
  }
  
  return pieces;
}

export function seedPaintings(): Painting[] {
  const paintings: Painting[] = [
    {
      id: 'starry-night',
      title: 'The Starry Night',
      artist: 'Vincent van Gogh',
      year: '1889',
      wikimediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1280px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg',
      gridSize: 4,
      pieces: [],
    },
    {
      id: 'mona-lisa',
      title: 'Mona Lisa',
      artist: 'Leonardo da Vinci',
      year: '1503',
      wikimediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/687px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg',
      gridSize: 4,
      pieces: [],
    },
    {
      id: 'girl-pearl-earring',
      title: 'Girl with a Pearl Earring',
      artist: 'Johannes Vermeer',
      year: '1665',
      wikimediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/1665_Girl_with_a_Pearl_Earring.jpg/800px-1665_Girl_with_a_Pearl_Earring.jpg',
      gridSize: 4,
      pieces: [],
    },
    {
      id: 'great-wave',
      title: 'The Great Wave off Kanagawa',
      artist: 'Katsushika Hokusai',
      year: '1831',
      wikimediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/The_Great_Wave_off_Kanagawa.jpg/1280px-The_Great_Wave_off_Kanagawa.jpg',
      gridSize: 4,
      pieces: [],
    },
    {
      id: 'scream',
      title: 'The Scream',
      artist: 'Edvard Munch',
      year: '1893',
      wikimediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Edvard_Munch%2C_1893%2C_The_Scream%2C_oil%2C_tempera_and_pastel_on_cardboard%2C_91_x_73_cm%2C_National_Gallery_of_Norway.jpg/800px-Edvard_Munch%2C_1893%2C_The_Scream%2C_oil%2C_tempera_and_pastel_on_cardboard%2C_91_x_73_cm%2C_National_Gallery_of_Norway.jpg',
      gridSize: 4,
      pieces: [],
    },
    {
      id: 'birth-venus',
      title: 'The Birth of Venus',
      artist: 'Sandro Botticelli',
      year: '1485',
      wikimediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg/1280px-Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg',
      gridSize: 4,
      pieces: [],
    },
    {
      id: 'last-supper',
      title: 'The Last Supper',
      artist: 'Leonardo da Vinci',
      year: '1498',
      wikimediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/%C3%9Altima_Cena_-_Da_Vinci_5.jpg/1280px-%C3%9Altima_Cena_-_Da_Vinci_5.jpg',
      gridSize: 6,
      pieces: [],
    },
    {
      id: 'creation-adam',
      title: 'The Creation of Adam',
      artist: 'Michelangelo',
      year: '1512',
      wikimediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg/1280px-Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg',
      gridSize: 6,
      pieces: [],
    },
    {
      id: 'guernica',
      title: 'Guernica',
      artist: 'Pablo Picasso',
      year: '1937',
      wikimediaUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/7/74/PicassoGuernica.jpg/1280px-PicassoGuernica.jpg',
      gridSize: 6,
      pieces: [],
    },
    {
      id: 'persistence-memory',
      title: 'The Persistence of Memory',
      artist: 'Salvador Dalí',
      year: '1931',
      wikimediaUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/dd/The_Persistence_of_Memory.jpg/1280px-The_Persistence_of_Memory.jpg',
      gridSize: 4,
      pieces: [],
    },
    {
      id: 'night-watch',
      title: 'The Night Watch',
      artist: 'Rembrandt',
      year: '1642',
      wikimediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/The_Night_Watch_-_HD.jpg/1280px-The_Night_Watch_-_HD.jpg',
      gridSize: 6,
      pieces: [],
    },
    {
      id: 'kiss',
      title: 'The Kiss',
      artist: 'Gustav Klimt',
      year: '1908',
      wikimediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Gustav_Klimt_016.jpg/800px-Gustav_Klimt_016.jpg',
      gridSize: 4,
      pieces: [],
    },
    {
      id: 'american-gothic',
      title: 'American Gothic',
      artist: 'Grant Wood',
      year: '1930',
      wikimediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Grant_Wood_-_American_Gothic_-_Google_Art_Project.jpg/800px-Grant_Wood_-_American_Gothic_-_Google_Art_Project.jpg',
      gridSize: 4,
      pieces: [],
    },
    {
      id: 'sunflowers',
      title: 'Sunflowers',
      artist: 'Vincent van Gogh',
      year: '1888',
      wikimediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Vincent_Willem_van_Gogh_128.jpg/800px-Vincent_Willem_van_Gogh_128.jpg',
      gridSize: 4,
      pieces: [],
    },
    {
      id: 'water-lilies',
      title: 'Water Lilies',
      artist: 'Claude Monet',
      year: '1916',
      wikimediaUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Claude_Monet_-_Water_Lilies_-_1906%2C_Ryerson.jpg/1280px-Claude_Monet_-_Water_Lilies_-_1906%2C_Ryerson.jpg',
      gridSize: 4,
      pieces: [],
    },
  ];

  paintings.forEach((painting) => {
    painting.pieces = generatePieces(painting.id, painting.gridSize);
  });

  return paintings;
}
