//--   arquivo: controller/calculadora.js

//@ Converte o valor recebido para número. Devolve NaN se não for um número válido.
const paraNumero = (valor) => {
    if (typeof valor === "number") return valor;
    if (typeof valor === "string" && valor.trim() !== "") return Number(valor);
    return NaN;
};

//@ Valida o corpo da requisição e devolve os dois números já convertidos
const validaNumeros = (corpo) => {
    const { num1, num2 } = corpo ?? {};

    if (num1 === undefined || num2 === undefined)
        return { ok: false, mensagem: "Informe os campos num1 e num2." };

    const n1 = paraNumero(num1);
    const n2 = paraNumero(num2);

    if (!Number.isFinite(n1) || !Number.isFinite(n2))
        return { ok: false, mensagem: "Os campos num1 e num2 devem ser números." };

    return { ok: true, n1, n2 };
};

//@ Resposta padrão quando a requisição está inválida
const erro = (res, mensagem) => res.status(400).json({ status: "erro", mensagem });

const somar = (req, res) => (async () => {
    const dados = validaNumeros(req.body);
    if (!dados.ok) return erro(res, dados.mensagem);

    res.json({
        status: "ok",
        operacao: "somar",
        num1: dados.n1,
        num2: dados.n2,
        resultado: dados.n1 + dados.n2,
    });
})();

const subtrair = (req, res) => (async () => {
    const dados = validaNumeros(req.body);
    if (!dados.ok) return erro(res, dados.mensagem);

    res.json({
        status: "ok",
        operacao: "subtrair",
        num1: dados.n1,
        num2: dados.n2,
        resultado: dados.n1 - dados.n2,
    });
})();

const multiplicar = (req, res) => (async () => {
    const dados = validaNumeros(req.body);
    if (!dados.ok) return erro(res, dados.mensagem);

    res.json({
        status: "ok",
        operacao: "multiplicar",
        num1: dados.n1,
        num2: dados.n2,
        resultado: dados.n1 * dados.n2,
    });
})();

const dividir = (req, res) => (async () => {
    const dados = validaNumeros(req.body);
    if (!dados.ok) return erro(res, dados.mensagem);

    //@ Divisão por zero não existe na matemática, então avisamos o cliente
    if (dados.n2 === 0) return erro(res, "Não é possível dividir por zero.");

    res.json({
        status: "ok",
        operacao: "dividir",
        num1: dados.n1,
        num2: dados.n2,
        resultado: dados.n1 / dados.n2,
    });
})();

module.exports = {
    somar,
    subtrair,
    multiplicar,
    dividir,
}
