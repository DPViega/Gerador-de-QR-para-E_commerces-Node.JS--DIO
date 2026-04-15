# Gerador de QR Code e Senhas para E-commerces (Node.js)

Este projeto é resultado do **Desafio de Projeto** do bootcamp da [DIO](https://www.dio.me/).

## 📝 Descrição

Desenvolva um gerador de QR Codes personalizado para e-commerces utilizando **Node.js**, executado diretamente no terminal. O projeto utiliza Node.js para facilitar a criação de QR Codes de forma prática e rápida, sem a necessidade de uma interface gráfica, proporcionando uma experiência eficiente para gerar QR Codes de links de produtos, permitindo acesso direto a páginas de vendas online. 

Além da geração de QR Code, a ferramenta também possui uma funcionalidade auxiliar para **Gerar Senhas** seguras.

## 📚 O que aprendi neste módulo

Durante o desenvolvimento deste projeto e nas aulas do módulo que o antecederam, explorei e coloquei em prática os seguintes conceitos:

- **Gerenciando Pacotes com Node:** Instalação e manipulação de dependências usando o NPM (como `prompt`, `chalk` e `qrcode-terminal`).
- **NPM Scripts em Node.js:** Criação e execução de scripts utilitários dentro do `package.json` para facilitar o fluxo de trabalho (exemplo: `npm run start`).
- **Gerenciando Variáveis de Ambientes com NPM:** Uso do recurso nativo do Node.js (`--env-file`) para a leitura de `.env` e segurança em configuração de variáveis.
- **Estruturação de Projeto modular:** Configuração do Node para trabalhar com ES Modules (`"type": "module"`) e separação de responsabilidades no código.

## 🚀 Como executar o projeto

1. Clone o repositório ou baixe os arquivos.
2. É necessário ter o Node.js instalado na sua máquina (versão nativa que suporte `--env-file` é recomendada, como a V20+).
3. Instale as dependências executando o comando abaixo na pasta raiz do projeto:

```bash
npm install
```

4. Configure o arquivo `.env` na raiz do seu projeto. Exemplo para as senhas e configurações:
```env
password_length=15
uppercase_letters=true
lowercase_letters=true
numbers=true
special_characters=true
```

5. Inicie a aplicação com o script configurado no NPM:

```bash
npm run start
```

## 🛠️ Tecnologias Utilizadas

- **Node.js**
- **NPM**
- **Chalk:** Para estilização no terminal.
- **Prompt:** Para interação do usuário através de perguntas no CLI.
- **Qrcode-terminal:** Para renderizar o QR Code gerado diretamente no próprio terminal.
