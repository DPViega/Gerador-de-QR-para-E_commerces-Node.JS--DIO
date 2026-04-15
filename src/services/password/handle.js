import permittedCharacters from "./utils/permitted-characters.js";

export default async function handlePassword() {
    
    let characters = [];
    let password = "";


    const passowrdLength = process.env.password_length;
    characters = await permittedCharacters();


    for(let i = 0; i < passowrdLength; i++) {
        const index = Math.floor(Math.random() * characters.length)
        password += characters[index];
    }

    return password;

}