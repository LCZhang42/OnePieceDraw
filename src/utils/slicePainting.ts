import * as FileSystem from 'expo-file-system';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';

const CACHE_DIR = `${FileSystem.cacheDirectory}painting_pieces/`;

async function ensureCacheDir() {
  const dirInfo = await FileSystem.getInfoAsync(CACHE_DIR);
  if (!dirInfo.exists) {
    await FileSystem.makeDirectoryAsync(CACHE_DIR, { intermediates: true });
  }
}

async function downloadImage(url: string): Promise<string> {
  const filename = url.split('/').pop() || 'image.jpg';
  const localUri = `${CACHE_DIR}${filename}`;

  const fileInfo = await FileSystem.getInfoAsync(localUri);
  if (fileInfo.exists) {
    return localUri;
  }

  const downloadResult = await FileSystem.downloadAsync(url, localUri);
  return downloadResult.uri;
}

export async function slicePaintingPiece(
  imageUrl: string,
  gridSize: number,
  row: number,
  col: number
): Promise<string> {
  try {
    await ensureCacheDir();

    const localImageUri = await downloadImage(imageUrl);

    const pieceFilename = `${imageUrl.split('/').pop()}_${row}_${col}.jpg`;
    const pieceUri = `${CACHE_DIR}${pieceFilename}`;

    const cachedPiece = await FileSystem.getInfoAsync(pieceUri);
    if (cachedPiece.exists) {
      return pieceUri;
    }

    const imageInfo = await FileSystem.getInfoAsync(localImageUri);
    if (!imageInfo.exists) {
      throw new Error('Image not found');
    }

    const pieceWidth = 1 / gridSize;
    const pieceHeight = 1 / gridSize;

    const result = await manipulateAsync(
      localImageUri,
      [
        {
          crop: {
            originX: col * pieceWidth,
            originY: row * pieceHeight,
            width: pieceWidth,
            height: pieceHeight,
          },
        },
      ],
      { compress: 0.8, format: SaveFormat.JPEG }
    );

    await FileSystem.moveAsync({
      from: result.uri,
      to: pieceUri,
    });

    return pieceUri;
  } catch (error) {
    console.error('Error slicing painting piece:', error);
    throw error;
  }
}
