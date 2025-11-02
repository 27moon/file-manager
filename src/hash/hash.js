import fs from 'fs';
import crypto from 'crypto';

export const calculateHash = async (pathToFile) => {
    if (!pathToFile) {
      console.log('Invalid input');
      return;
  }
    try {
        const hash = crypto.createHash('sha256');
        const readStream = fs.createReadStream(pathToFile);
        
        readStream.on('data', (chunk) => {
        hash.update(chunk);
    })
    readStream.on('end', () => {
    const result = hash.digest('hex');
    console.log(result);
    })
    readStream.on('error', () => console.log('Operation failed'));
    } catch {
        console.log('Operation failed');
    }
};