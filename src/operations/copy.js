import fs from 'fs';
import path from 'path';
import { pipeline } from 'stream/promises';


export const copy = async (pathToFile, newDirPath) => {
    const fileName = path.basename(pathToFile);
    const destinationPath = path.join(newDirPath, fileName);

    const readableStream = fs.createReadStream(pathToFile);
    const writableStream = fs.createWriteStream(destinationPath);

    try {
         await pipeline(readableStream, writableStream);
    } catch (error) {
        console.log('Operation failed');
  }
};