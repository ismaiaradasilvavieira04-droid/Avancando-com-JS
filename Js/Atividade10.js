let tentativa = 1;
let senha;
let cadastro = "alura";

while (tentativa <= 3) {
    senha = prompt("Informe sua senha:");

    if (senha === cadastro) {
        console.log("Correto.");
        break;
    } else {
        if (tentativa === 3) {
            console.log("Tá errado isso ai.");
        } else {
            console.log(`Isso tá errado, Tentativa ${tentativa} de 3.`);
        }
    }

    tentativa++;
}
