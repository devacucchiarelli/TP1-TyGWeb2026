const frases = [
    "Hay dos formas de hacer una página web: bien y con divs anidados hasta el infinito.",
    "Funciona en mi máquina.",
    "Todo iba bien hasta que apareció el CSS."
];

const indice = Math.floor(Math.random() * frases.length);

document.getElementById("frase").textContent = frases[indice];

const btnGatos = document.getElementById("btnGatos");

btnGatos.addEventListener("click", async () => {

    try {

        const respuesta = await fetch("https://catfact.ninja/fact");

        const datos = await respuesta.json();

        document.getElementById("resultadoAPI").innerHTML = `
            <h2>🐱 Datos de gatos</h2>
            <p>${datos.fact}</p>
        `;

    } catch (error) {

        document.getElementById("resultadoAPI").innerHTML = `
            <p>Error al obtener datos de la API.</p>
        `;

        console.error(error);
    }

});

const btnJuegos = document.getElementById("btnJuegos");

btnJuegos.addEventListener("click", async () => {

    try {

        const respuesta = await fetch("https://www.freetogame.com/api/games");

        const juegos = await respuesta.json();

        let html = `
    <h2>🎮 Recomendaciones aleatorias</h2>
    <ul>
`;

    for(let i = 0; i < 5; i++){

        const indiceAleatorio =
        Math.floor(Math.random() * juegos.length);

         html += `
         <li>${juegos[indiceAleatorio].title}</li>
        `;
    }

    html += `
    </ul>
    `;

        document.getElementById("resultadoAPI").innerHTML = html;

    } catch(error){

        document.getElementById("resultadoAPI").innerHTML = `
            <p>Error al obtener videojuegos.</p>
        `;

        console.error(error);
    }

});