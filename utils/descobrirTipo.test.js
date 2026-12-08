
const descobrirTipo = require("./descobrirTipo");

describe("Testes da função descobrirTipo", () => {

  test("Deve retornar vencido quando o contrato estiver vencido", () => {
    const item = {
      contrato: {
        situacao_contrato: {
          situacao: "vencido"
        }
      }
    };

    expect(descobrirTipo(item)).toBe("vencido");
  });

  test("Deve retornar pendente quando o contrato estiver pendente", () => {
    const item = {
      contrato: {
        situacao_contrato: {
          situacao: "pendente"
        }
      }
    };

    expect(descobrirTipo(item)).toBe("pendente");
  });

  test("Deve retornar ativo quando o contrato estiver ativo", () => {
    const item = {
      contrato: {
        situacao_contrato: {
          situacao: "ativo"
        }
      }
    };

    expect(descobrirTipo(item)).toBe("ativo");
  });

  test("Deve retornar ativo para outras situações", () => {
    const item = {
      contrato: {
        situacao_contrato: {
          situacao: "cancelado"
        }
      }
    };

    expect(descobrirTipo(item)).toBe("ativo");
  });

  test("Deve reconhecer situações com letras maiúsculas", () => {
    const item = {
      contrato: {
        situacao_contrato: {
          situacao: "VENCIDO"
        }
      }
    };

    expect(descobrirTipo(item)).toBe("vencido");
  });

  test("Deve ignorar espaços antes e depois da situação", () => {
    const item = {
      contrato: {
        situacao_contrato: {
          situacao: "  pendente  "
        }
      }
    };

    expect(descobrirTipo(item)).toBe("pendente");
  });

  test("Deve retornar ativo quando não existir contrato", () => {
    const item = {
      contrato: null
    };

    expect(descobrirTipo(item)).toBe("ativo");
  });

  test("Deve retornar ativo quando a situação não estiver informada", () => {
    const item = {
      contrato: {
        situacao_contrato: null
      }
    };

    expect(descobrirTipo(item)).toBe("ativo");
  });

});
