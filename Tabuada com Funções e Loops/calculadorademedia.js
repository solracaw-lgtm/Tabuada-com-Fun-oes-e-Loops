function calcularMediaESituacao(notas) {
  // Verifica se o array é válido e não está vazio
  if (!Array.isArray(notas) || notas.length === 0) {
    return { media: 0, situacao: "Sem notas válidas" };
  }

  // Soma das notas
  const soma = notas.reduce((acumulador, nota) => acumulador + nota, 0);

  // Cálculo da média
  const media = soma / notas.length;

  // Arredondamento da média para 2 casas decimais
  const mediaArredondada = parseFloat(media.toFixed(2));

  // Determinação da situação do aluno
  const situacao = mediaArredondada >= 7 ? "Aprovado" : "Reprovado";

  // Retorna um objeto com média e situação
  return {
    media: mediaArredondada,
    situacao: situacao
  };
}

// Exemplo de uso
const notasDoAluno = [6.5, 8.0, 7.5, 9.0];
const resultado = calcularMediaESituacao(notasDoAluno);
console.log(resultado);
