// Cache simples em memória: guarda cada resposta por 10 minutos
const DEZ_MINUTOS = 10 * 60 * 1000;
const memoria = new Map();

function salvar(chave, valor) {
  memoria.set(chave, { valor, expiraEm: Date.now() + DEZ_MINUTOS });
}

function buscar(chave) {
  const item = memoria.get(chave);
  if (!item) return null;

  // Se já expirou, apaga e trata como se não existisse
  if (Date.now() > item.expiraEm) {
    memoria.delete(chave);
    return null;
  }
  return item.valor;
}

module.exports = { salvar, buscar };
