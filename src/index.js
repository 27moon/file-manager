import readline from 'readline';

const parseArgs = () => {
  const args = process.argv.slice(2);
  const userNameFound = args.find(arg => arg.startsWith('--username='));
  const userName = userNameFound ? userNameFound.split('=')[1] : 'Anonymous';
  console.log(`Welcome to the File Manager, ${userName}!`)


  const rl = readline.createInterface({
    input: process.stdin, 
    output: process.stdout,
})
  rl.on('line', (command) => {
    const typedText = command.trim();
    if (typedText === '.exit') {
      rl.close();
  }
})
  rl.on('close', () => {
    console.log(`Thank you for using File Manager, ${userName}, goodbye!`);
});
};

parseArgs();