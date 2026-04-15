import prompt from 'prompt';
import promptSchemaMain from "./prompts-schema/schema-main.js";

import createPassword from './services/password/create.js';
import createQrCode from './services/qr-code/create.js';


async function main() {
    
    prompt.get(promptSchemaMain, async (err, choose) => {

        if (err) console.log(chalk.red.bold("Erro"));

        if (choose.select == 1) await createQrCode();
        if (choose.select == 2) await createPassword();

    })
    prompt.start();
}
main();