const btncadastrar = document.getElementById('btncadastrar');
const btnlogin = document.getElementById('btnlogin');

btncadastrar.addEventListener('click', () => {
    const nome = document.getElementById('nome').value
    const email = document.getElementById('email').value
    const senha = document.getElementById('senha').value
    const confsenha = document.getElementById('confsenha').value

    alert(`nome: ${nome}\nemail: ${email}\nsenha: ${senha}\nconfsenha: ${confsenha}`)
})

btnlogin.addEventListener('click', () => {
    const nome = document.getElementById('nome').value
    const senha = document.getElementById('senha').value

    alert(`nome: ${nome}\nsenha: ${senha}`)
})