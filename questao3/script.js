let livrosEmprestados = 2;
let diasAtraso = 0;

console.log("Teste com 2 livros:");
if (livrosEmprestados < 3 && diasAtraso === 0) {
	console.log("Empréstimo autorizado");
} else {
	console.log("Empréstimo bloqueado");
}

livrosEmprestados = 3;
diasAtraso = 2;

console.log("Teste com 3 livros:");
if (livrosEmprestados < 3 && diasAtraso === 0) {
	console.log("Empréstimo autorizado");
} else {
	console.log("Empréstimo bloqueado");
}