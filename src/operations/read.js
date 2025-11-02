import fs from 'fs';
import { once } from 'events';

export const read = async (filePath) => {
  try {
    const readStream = fs.createReadStream(filePath, { encoding: 'utf-8' });

    readStream.pipe(process.stdout);
    await once(readStream, 'end');

    console.log('');
  } catch (error) {
   console.log('Operation failed');
  }
};