import chalk from "chalk";

const promptSchemaMain = [
 
    {

        name: "select",
        description: chalk.yellow.bold("Selecione a ferramenta \n (1-Gerar QR Code, 2-Gerar Senha)"),
        pattern: /^[1-2]$/,
        message: chalk.red.bold.italic("Escolha entre 1 e 2"),
        required: true,
    }
    
];

export default promptSchemaMain;