import fsPromises from 'fs/promises';
import path from 'path';

export const createFile = async (fileName) => {
    try {
        const currentWorkingDirectory = process.cwd();
        const filePath = path.join(currentWorkingDirectory, fileName);

        await fsPromises.writeFile(filePath, '', { flag: 'wx' });
    } catch {
        console.log('Operation failed')
    }
};
