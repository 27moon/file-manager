import readline from 'readline';
import {read} from './basicOperations/read.js'
import {createFile} from './basicOperations/createFile.js'
import {createDir} from './basicOperations/createDir.js'
import {rename} from './basicOperations/rename.js'
import {copy} from './basicOperations/copy.js'
import {move} from './basicOperations/move.js'
import {deleteFile} from './basicOperations/delete.js'
import {compress} from './compression/compress.js'
import {decompress} from './compression/decompress.js'
import {calculateHash} from './hash/hash.js'
import {commandsOS} from './OSinfo/commands.js'

const parseArgs = () => {
  const args = process.argv.slice(2);
  const userNameFound = args.find(arg => arg.startsWith('--username='));
  const userName = userNameFound ? userNameFound.split('=')[1] : 'Anonymous';
  console.log(`Welcome to the File Manager, ${userName}!`)
  console.log(`You are currently in ${process.cwd()}`);


  const rl = readline.createInterface({
    input: process.stdin, 
    output: process.stdout,
    prompt: '>'
})
  rl.prompt();

  rl.on('line', async (command) => {
    const [typedCommand, arg1, arg2] = command.trim().split(/\s+/);
try {
    if (typedCommand === '.exit') {
      rl.close();
  }
    else if (typedCommand === 'cat') {
      await  read(arg1);
    }
    else if (typedCommand === 'add') {
      await createFile(arg1);
    }
    else if (typedCommand === 'mkdir') {
      await createDir(arg1);
    }
    else if (typedCommand === 'rn') {
      await rename(arg1, arg2);
    }
    else if (typedCommand === 'cp') {
      await copy(arg1, arg2);
    }
    else if (typedCommand === 'mv') {
      await move(arg1, arg2);
    }
    else if (typedCommand === 'rm') {
      await deleteFile(arg1);
    }
    else if (typedCommand === 'compress') {
      await compress(arg1, arg2);
    }
    else if (typedCommand === 'decompress') {
      await decompress(arg1, arg2);
    }
    else if (typedCommand === 'hash') {
      await calculateHash(arg1);
    } 
    else if (typedCommand === 'os') {
      await commandsOS(arg1);
    }
    else {
       console.log('Invalid input');
    }
    console.log(`You are currently in ${process.cwd()}`);
    rl.prompt();
  } catch {
     console.log('Operation failed');
  }
})

  rl.on('close', () => {
    console.log(`Thank you for using File Manager, ${userName}, goodbye!`);
});
};

parseArgs();