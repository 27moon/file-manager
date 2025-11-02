import fs from 'fs';
import zlib from 'zlib';
import path from 'path';
import { pipeline } from 'stream/promises';

export const decompress = async (pathToFile, destinationPath) => {
  if (!pathToFile || !destinationPath) {
    console.log('Invalid input');
    return;
  }
  try {
    const stats = await fs.promises.stat(pathToFile);
    if (!stats.isFile()) {
      console.log('Not a file');
      return;
     }   
    const fileName = path.basename(pathToFile, '.br');
    const destination = path.join(destinationPath, fileName);

    await pipeline(
      fs.createReadStream(pathToFile),
      zlib.createBrotliDecompress(),
      fs.createWriteStream(destination)
    );

  } catch {
     console.log('Operation failed');
  }
};