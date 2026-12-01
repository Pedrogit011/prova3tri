function classificarTemperatura(temperatura) {
	if (temperatura < 20) {
		return "Frio";
	} else if (temperatura >= 20 && temperatura <= 29) {
		return "Agradável";
	} else if (temperatura > 30) {
		return "Quente";
	} else {
		return "Temperatura sem classificação";
	}
}

let temperatura = 30;
console.log(`Temperatura ${temperatura}: ${classificarTemperatura(temperatura)}`);

temperatura = 19;
console.log(`Temperatura ${temperatura}: ${classificarTemperatura(temperatura)}`);

temperatura = 20;
console.log(`Temperatura ${temperatura}: ${classificarTemperatura(temperatura)}`);


