 import inquirer from 'inquirer';
 import fs from 'fs';
 import qr from 'qr-image';

  inquirer
  .prompt([
    
    {message : "What is the URL you want to convert to a QR code?",
        name : "url",
    }

  ])
  .then((answers) => {
    const url = answers.url;
    var qr_svg = qr.image(url);
    qr_svg.pipe(fs.createWriteStream('ourQR.png'));
    

    fs.writeFile('message.txt', url, (err) => {
    if (err) throw err;
    console.log('The file has been saved!');
         }); 
  })
  .catch((error) => {
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
    } else {
      // Something else went wrong
    }
  });