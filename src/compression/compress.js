import fs from 'fs';
import zlib from 'zlib';
import path from 'path';
import { pipeline } from 'stream/promises';

export const compress = async (pathToFile, destinationPath) => {
  try {
    const fileName = path.basename(pathToFile);
    const destination = path.join(destinationPath, `${fileName}.br`);

   await pipeline(
      fs.createReadStream(pathToFile),
      zlib.createBrotliCompress(),
      fs.createWriteStream(destination)
    );

  } catch {
    console.log('Operation failed');
  }
};