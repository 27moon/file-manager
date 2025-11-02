import fsPromises from 'fs/promises';

export const deleteFile = async (pathToFile) => {
    if (!pathToFile) {
      console.log('Invalid input');
      return;
  }
    try {
        await fsPromises.unlink(pathToFile);
    } catch (error) {
        console.log('Operation failed');
  }
};