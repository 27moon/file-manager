import fsPromises from 'fs/promises';
import path from 'path';

export const rename = async (pathToFile, newFileName) => {
    if (!pathToFile || !newFileName) {
      console.log('Invalid input');
      return;
  }
    const dir = path.dirname(pathToFile);
    const extension = path.extname(pathToFile);
    const newName = path.extname(newFileName) ? newFileName : newFileName + extension;
    const newPath = path.join(dir, newName);

    try {
        await fsPromises.rename(pathToFile, newPath);
    } catch (error) {
        console.log('Operation failed');
  }
};