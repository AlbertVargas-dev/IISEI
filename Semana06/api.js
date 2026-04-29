const claveApi = '2ce5dedd5fbd4757a89162059262904';
const idioma = 'es';
const ciudad = 'Arequipa';


const apiClimaActual = `https://api.weatherapi.com/v1/current.json?q=${ciudad}&lang=${idioma}&key=${claveApi}`;

const response = await fetch(apiClimaActual);
let data = await response.json();

console.log(data);