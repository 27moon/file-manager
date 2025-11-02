import fs from 'fs';
import path from 'path';
import { pipeline } from 'stream/promises';
import fsPromises from 'fs/promises';

export const move = async (pathToFile, newDirPath) => {
    const fileName = path.basename(pathToFile);
    const destinationPath = path.join(newDirPath, fileName);

    const readableStream = fs.createReadStream(pathToFile);
    const writableStream = fs.createWriteStream(destinationPath);

    try {
        await pipeline(readableStream, writableStream);
        await fsPromises.unlink(pathToFile);
    } catch (error) {
        console.log('Operation failed');
  }
};