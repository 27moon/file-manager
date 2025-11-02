import os from 'os';

export const commandsOS = async(flag) => {
    try {
      if (!flag) {
        console.log('Invalid input');
        return;
    } 
    if (flag === '--homedir') {
        console.log(os.homedir())
    }
    else if (flag === '--username') {
        const userInfo = os.userInfo();
        const username = userInfo.username;
        console.log(username);
    }
    else if (flag === '--architecture') {
      console.log(os.arch());
    }
    else if (flag === '--EOL') {
      console.log(JSON.stringify(os.EOL));
    } 
    else if (flag === '--cpus') {
       const cpus = os.cpus();
       const cpuCount = cpus.length;
       console.log(`overall amount of CPUS: ${cpuCount}`);

       for (let i = 0; i < cpus.length; i +=1) {
          console.log(`${cpus[i].model}, ${(cpus[i].speed / 1000).toFixed(2)} GHz`)
       }
    }  else {console.log('Invalid input')};
} catch {
    console.log('Operation failed');
}
}