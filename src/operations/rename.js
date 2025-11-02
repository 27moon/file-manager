import fsPromises from 'fs/promises';
import path from 'path';

export const rename = async (pathToFile, newFileName) => {
    const dir = path.dirname(pathToFile);
    const newPath = path.join(dir, newFileName);

    try {
        await fsPromises.rename(pathToFile, newPath);
    } catch (error) {
        console.log('Operation failed');
  }
};