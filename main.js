let temp = new Temperature(25);

let fahrenheit = temp.toFahrenheit();
let kelvin = temp.toKelvin();

let output = document.getElementById("output");
output.innerHTML = `Nhiệt độ: ${temp.celsius}°C<br>
→ Fahrenheit: ${fahrenheit.toFixed(2)}°F<br>
→ Kelvin: ${kelvin.toFixed(2)} K`;
