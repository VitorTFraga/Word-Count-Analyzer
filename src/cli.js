import fs from 'fs'
import path from 'path'
import {Command} from 'commander'
import chalk from 'chalk'
import { wordCounter } from './index.js'
import { counterOrganizer } from './helpers.js'
import treatingEnoent from './errors/errFunction.js'

const program = new Command();

program
    .version('0.0.1')
    .option('-t, --text <string>', 'path from where the text is coming.')
    .option('-d, --destination <string>', 'path where the result will be at.')
    .action((command)=>{

        const {text, destination}=command;
        if(!text || !destination){

            console.error(chalk.red('err: one or two arguments is missing.'))
            return
        }

        const pathText = path.resolve(text)
        const pathDestination = path.resolve(destination)

        try{

            readFileFunction(pathText, pathDestination)
            console.log(chalk.green("file sucessfuly created!"));
            
        }catch(err){

            console.log(chalk.red('someting went wrong: '), err);
            
        }
    })

program.parse()

function readFileFunction (text, destination){

    fs.readFile(text, 'utf-8', (err, textFile)=>{

        try {
            if (err) {
                throw err
            }

            const result = wordCounter(textFile)
            writeFileFunction(result, destination)
        } catch (err) {
            treatingEnoent(err);
        }
    })            
}

async function writeFileFunction(wordlist,adress){

    const newAdress = `${adress}/result.txt`
    const stringedWordArr = counterOrganizer(wordlist)

    try {
        
      await fs.promises.writeFile(newAdress, stringedWordArr)  
    } catch (err) {
        throw err
    }
}