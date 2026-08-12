//--   arquivo: controller/ctlHello.js

const hello = (req, res) => (async () => {
 res.json({ status: "ok", "mensagem": "Olá segundo!" });
})();

//-- Em requisições GET não há corpo (body), então o dado vem pela URL
const helloUserGet = (request, res) => (async () =>{
    const { username } = request.params
    res.json({ status: "ok", "nomeusuario": username });
} )();

const helloUserPost = (request, res) => (async () =>{
    const { username } = request.body
    res.json({ status: "ok", "nomeusuario": username });
} )();

module.exports = {
    hello,
    helloUserGet,
    helloUserPost,
}