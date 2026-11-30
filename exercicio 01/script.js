function fazerChamada() {
    let alunos = [];
    let nome;

    while (true) {
        nome = prompt("Digite o nome do aluno (ou deixe vazio para terminar):");

        if (nome == null || nome.trim() == "") {
            break;
        }

        alunos.push(nome);
    }

    return alunos;
}

function exibirAlunos(alunos) {
    alert("Lista de alunos:\n" + alunos.join("\n"));
}

let turma = fazerChamada();

exibirAlunos(turma);