import fsPromises from 'fs/promises';

export const deleteFile = async (pathToFile) => {
    try {
        await fsPromises.unlink(pathToFile);
    } catch (error) {
        console.log('Operation failed');
  }
};