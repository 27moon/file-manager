import fs from 'fs';
import path from 'path';
import { pipeline } from 'stream/promises';


export const copy = async (pathToFile, newDirPath) => {
    if (!pathToFile || !newDirPath) {
      console.log('Invalid input');
      return;
    }
    try {
       const stats = await fs.promises.stat(pathToFile);
           if (!stats.isFile()) {
            console.log('Not a file');
            return;
    }
    const fileName = path.basename(pathToFile);
    const destinationPath = path.join(newDirPath, fileName);

    const readableStream = fs.createReadStream(pathToFile);
    const writableStream = fs.createWriteStream(destinationPath);

         await pipeline(readableStream, writableStream);
    } catch {
        console.log('Operation failed');
  }
};