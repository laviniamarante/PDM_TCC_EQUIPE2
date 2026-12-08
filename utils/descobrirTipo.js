
function descobrirTipo(item) {
  const status =
    item.contrato?.situacao_contrato?.situacao
      ?.trim()
      .toLowerCase();

  if (status === "vencido") {
    return "vencido";
  }

  if (status === "pendente") {
    return "pendente";
  }

  return "ativo";
}

module.exports = descobrirTipo;
