    const container = document.getElementById('containerInicio');
    const etapas = Array.from(document.querySelectorAll('.subContInicio'));
    let etapa = -1;

    container.addEventListener('click', () => {
        if (etapa >= 0 && etapa < etapas.length) {
            etapas[etapa].classList.remove('active');
        }

        etapa++;

        if (etapa >= etapas.length) {
            etapa = -1;
            return;
        }

        etapas[etapa].classList.add('active');
    });

    const imgCarta = document.querySelector('.img-carta');
    const divConteudo = document.querySelector('.conteudo-proposta');

    imgCarta.addEventListener('click', () => {
        divConteudo.classList.add('active');
    }); 

    function fuga(){
        const botaoNao = document.getElementById('nao');
        const container = document.querySelector('.conteudo-proposta');

    const larguraContainer = container.clientWidth;
    const alturaContainer = container.clientHeight;

    const larguraBotao = botaoNao.offsetWidth;
    const alturaBotao = botaoNao.offsetHeight;

    const maxX = larguraContainer - larguraBotao;
    const maxY = alturaContainer - alturaBotao;

    const posicaoX = Math.floor(Math.random() * maxX);
    const posicaoY = Math.floor(Math.random() * maxY);

    botaoNao.style.left = posicaoX + 'px';
    botaoNao.style.top = posicaoY + 'px';
}

document.getElementById('sim').addEventListener('click', function(e) {

  const alvo = document.getElementById('polaroid2');

  // Reinicia a animação sempre que clicar
  alvo.classList.remove('animate');
  void alvo.offsetWidth; // força reflow
  alvo.classList.add('animate');
});

function baixar() {
    const caminho = 'img/presentinhos.rar'
    const nome = 'presente.rar'

    const link = document.createElement('a')
    link.href = caminho
    link.download = nome
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
}

