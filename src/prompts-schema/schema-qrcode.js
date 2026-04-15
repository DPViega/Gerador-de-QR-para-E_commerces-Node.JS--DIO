import chalk from "chalk";

const promptSchemaQRCode = [
    {
        name: "link",
        description: chalk.yellow("Digite o link para gerar o QR Code"),
        required: true
    },
    {
        name:"type",
        description: chalk.yellow("Qual o tipo de QR Code? (1-IMG) (2-Terminal) "),
        pattern: /^[1-2]+$/,
        message: chalk.red.inverse("Erro: Escolha apenas 1 ou 2"),
        required: true
    }
];

export default promptSchemaQRCode;