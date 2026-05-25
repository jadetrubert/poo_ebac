const alunos = [
  { nome: 'Ana', nota: 8 },
  { nome: 'Bruno', nota: 5 },
  { nome: 'Carla', nota: 6 },
  { nome: 'Diego', nota: 9 },
  { nome: 'Elaine', nota: 4 }
];

const filtrarAlunosAprovados = listaDeAlunos => listaDeAlunos.filter(aluno => aluno.nota >= 6);

const alunosAprovados = filtrarAlunosAprovados(alunos);

console.log('Alunos aprovados:');
alunosAprovados.forEach(aluno => {
  console.log(`${aluno.nome} - Nota: ${aluno.nota}`);
});
