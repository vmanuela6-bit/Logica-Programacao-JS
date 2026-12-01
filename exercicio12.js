let tempFahrenheit = Number(prompt("Digite a temperatura em graus Fahrenheit:"));
let tempCelsius = ((tempFahrenheit - 32) / 9) * 5;

alert("A temperatura em Celsius é: " + tempCelsius.toFixed(1) + "°C");
