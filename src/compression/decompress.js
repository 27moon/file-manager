import fs from 'fs';
import zlib from 'zlib';
import path from 'path';
import { pipeline } from 'stream/promises';

export const decompress = async (pathToFile, destinationPath) => {
  try {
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