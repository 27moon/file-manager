import fsPromises from 'fs/promises';
import path from 'path';

export const createFile = async (fileName) => {
    if (!fileName) {
      console.log('Invalid input');
      return;
  }
    try {
        const currentWorkingDirectory = process.cwd();
        const filePath = path.join(currentWorkingDirectory, fileName);

        await fsPromises.writeFile(filePath, '', { flag: 'wx' });
    } catch {
        console.log('Operation failed')
    }
};
