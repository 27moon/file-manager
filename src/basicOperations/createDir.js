import fsPromises from 'fs/promises';
import path from 'path';

export const createDir = async (folderName) => {
    if (!folderName) {
      console.log('Invalid input');
      return;
  }
    try {
        const currentWorkingDirectory = process.cwd();
        const dirPath = path.join(currentWorkingDirectory, folderName);

        await fsPromises.mkdir(dirPath);
    } catch {
        console.log('Operation failed')
    }
};
