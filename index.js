artes = [
  {
  id: 0,
  titulo: "Ronald Cadar",
  img: "./images/ronald_cadar.png",
  descricao: "Toda derrota antes da morte é psicológica.",
  profissao: "Major da PMERJ · Ex-BOPE · Instrutor de Tiro",
  resumo: "Formado no confronto real, não em palco. Liderança forjada sob pressão extrema, onde decisões erradas custam vidas. Defende honra, responsabilidade absoluta e controle emocional em ambientes hostis.",
  
  biografia: `Ronald Cadar é Major da Polícia Militar do Estado do Rio de Janeiro, 
  com mais de 19 anos de serviço e atuação direta em operações de alto risco. 
  Tornou-se conhecido por sua passagem pelo BOPE, unidade de elite especializada 
  em combate urbano, gerenciamento de crises e ações contra o crime organizado.
  
  Atuou em operações emblemáticas, incluindo a prisão de líderes do tráfico, 
  onde ficou marcado por sua conduta ética ao recusar tentativas de suborno 
  milionárias. Sua carreira foi construída sob ambientes de estresse extremo, 
  onde disciplina, clareza mental e liderança não são conceitos teóricos, 
  mas requisitos de sobrevivência.
  
  Além da atuação operacional, é instrutor de tiro certificado pela Polícia Federal, 
  sniper e formador de agentes. Após anos no campo de batalha urbano, passou a 
  compartilhar sua experiência com civis e empresas, traduzindo princípios 
  militares em liderança prática, tomada de decisão sob pressão e responsabilidade pessoal.
  
  Filosofia: "A mente decide antes do corpo. Se você perde o controle emocional, 
  a derrota já aconteceu — mesmo que ainda esteja vivo."`,
  
  videoUrl: "https://www.youtube.com/embed/-wdep4SABrI?si=HgLdr8DVxPG3WeV_", // palestra/entrevista representativa
  
  conquistas: [
    "Major da Polícia Militar do RJ",
    "Operador do BOPE",
    "Instrutor de tiro certificado pela PF",
    "Atuação em operações reais de alto risco",
    "Palestrante em liderança e gestão de crises"
  ]
},

  {
  id: 1,
  titulo: "David Goggins",
  img: "./images/theydontmeson.jpg",
  descricao: "O sofrimento é o verdadeiro teste da vida.",
  profissao: "Ex-Navy SEAL · Ultramaratonista · Autor",
  resumo: "Transformou uma vida comum e autodestrutiva em disciplina extrema. Defende que mente fraca cria uma vida fraca e que o sofrimento voluntário é a forja do caráter.",
  biografia: `David Goggins nasceu em Buffalo, NY, em 1975. Viveu uma infância traumática 
  marcada por abuso e racismo. Aos 24 anos, pesava 135kg e trabalhava como dedetizador. 
  
  Decidiu mudar radicalmente: emagreceu 50kg em 3 meses para entrar nos Navy SEALs. 
  Completou o infame Hell Week TRÊS VEZES (a maioria desiste na primeira). 
  
  Após carreira militar, tornou-se ultramaratonista, correndo mais de 60 provas de 100+ milhas. 
  Detém recordes em pull-ups (4.030 em 17h). Hoje é palestrante motivacional e autor do 
  best-seller "Can't Hurt Me".
  
  Filosofia: "O sofrimento é uma escolha. Quando você abraça o desconforto, 
  você descobre quem realmente é."`,
  
  videoUrl: "https://www.youtube.com/embed/5tSTk1083VY", // Entrevista icônica
  
  conquistas: [
    "Completou Hell Week 3 vezes",
    "Recorde mundial de pull-ups",
    "60+ ultramaratonas de 100 milhas",
    "Best-seller do NY Times"
  ]
},
{
  id: 2,
  titulo: "Jocko Willink",
  img: "./images/jocko_wilink.jpg",
  descricao: "Quanto mais disciplinado você é mais livre se torna.",
  profissao: "Ex-Navy SEAL · Comandante SEAL Team 3 · Autor · Podcaster",
  
  biografia: `Jocko Willink serviu 20 anos nos Navy SEALs, incluindo comando da SEAL Team 3 Task Unit Bruiser durante a Batalha de Ramadi (2006) — uma das operações mais intensas da Guerra do Iraque.
  
  Sua unidade recebeu a Presidential Unit Citation e a Navy Commendation Medal. Após deixar o serviço ativo, co-fundou a Echelon Front, empresa de consultoria em liderança que treina executivos e equipes usando princípios militares de liderança extrema.
  
  Autor de best-sellers como "Extreme Ownership" (co-escrito com Leif Babin), "Discipline Equals Freedom" e "The Dichotomy of Leadership". Seu podcast "Jocko Podcast" tem milhões de downloads, cobrindo liderança, história militar, jiu-jitsu e filosofia de vida.
  
  Praticante de Brazilian Jiu-Jitsu (faixa-preta), acorda todos os dias às 4:30 da manhã e posta foto do relógio nas redes sociais — símbolo de sua filosofia de disciplina implacável.
  
  Filosofia central: "Discipline equals freedom" — quanto mais disciplinado você é, mais livre você se torna. Não espere motivação, construa sistemas.`,
  
  videoUrl: "https://www.youtube.com/embed/ljqra3BcqWM", // Jocko no Joe Rogan - episódio clássico
  
  conquistas: [
    "Comandou SEAL Team 3 Task Unit Bruiser em Ramadi",
    "Presidential Unit Citation e Silver Star",
    "Best-seller NY Times com 'Extreme Ownership'",
    "Podcast com 300+ milhões de downloads",
    "Faixa-preta de Brazilian Jiu-Jitsu",
    "Co-fundador da Echelon Front"
  ]
}
];

//para a tela de carregamento
window.addEventListener('load', ()=>{
  document.getElementById('loading').style.display = 'none';
})

// Pega os elementos
const modal = document.getElementById("modal");
const closeBtn = document.querySelector(".close"); // O 'x'

//modal
const title = document.getElementById("titleModal");
const imgModal = document.getElementById("imgModal");
const descricao = document.getElementById("desModal");

  


// Função para abrir o modal
function abrirModal(id) {
  modal.style.display = "block";
  const pessoa = artes[id];
  
  // Dados básicos
  title.textContent = pessoa.titulo;
  imgModal.src = pessoa.img;
  document.getElementById('profissaoModal').textContent = pessoa.profissao;
  document.getElementById('fraseModal').textContent = `"${pessoa.descricao}"`;
  
  // Biografia
  document.getElementById('biografiaModal').textContent = pessoa.biografia;
  
  // Conquistas (lista)
  const listaConquistas = document.getElementById('conquistasModal');
  listaConquistas.innerHTML = ''; // limpa
  pessoa.conquistas.forEach(conquista => {
    const li = document.createElement('li');
    li.textContent = conquista;
    listaConquistas.appendChild(li);
  });
  
  // Vídeo do YouTube
  const videoContainer = document.getElementById('videoContainer');
  videoContainer.innerHTML = `
    <iframe 
       
      src="${pessoa.videoUrl}" 
      frameborder="0" 
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
      allowfullscreen>
    </iframe>
  `;
}

// Função para fechar o modal
function fecharModal() {
  modal.style.display = "none"; // Oculta o modal
}

// Evento para o botão de fechar (o 'x')
closeBtn.addEventListener("click", fecharModal);

// Fecha o modal se o usuário clicar fora dele (no overlay)
window.addEventListener("click", function (event) {
  if (event.target == modal) {
    // Verifica se o clique foi no fundo escuro (overlay)
    fecharModal();
  }
});

// Opcional: Fechar com a tecla Esc
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.style.display === "block") {
    fecharModal();
  }
});

//cria no envolver os cards
const section = document.querySelector('.inspirations');

artes.forEach((pessoa) => {
    const div = document.createElement('div');
    div.classList.add('envolver');

    const h2 = document.createElement('h2');
    h2.textContent = pessoa.titulo;
    h2.classList.add('titulo');

    const p = document.createElement('p');
    p.textContent = pessoa.descricao;
    p.classList.add('descricao')

    const img = document.createElement('img');
    img.src = pessoa.img;
    img.classList.add('img');
    
    const button = document.createElement('button');
    button.id = pessoa.id;
    button.classList.add('openModalBtn');
    button.textContent = 'Conhecer';

    button.addEventListener('click', ()=>{
        abrirModal(pessoa.id)
    })
    div.appendChild(h2);
    div.appendChild(img);
    div.appendChild(p);
    div.appendChild(button);

    section.appendChild(div);
});

//criando animação para a hero section
const titulo = document.getElementById("titulo");
const titulos = [
  "Eles não aceitaram limites.",
  "Gigantes não nascem. São forjados.",
  "Dor é o preço da evolução."
];

let indiceAtual = 0;
let indiceCaracter = 0;
let excluindo = false;

const velocidadeDigitacao = 100;
const velocidadeExclusao = 50;
const pausa = 500;

function typeWriter() {
  const textoAtual = titulos[indiceAtual];

  if (!excluindo) {
    titulo.innerHTML = textoAtual.substring(0, indiceCaracter + 1);
    indiceCaracter++;

    if (indiceCaracter === textoAtual.length) {
      setTimeout(() => excluindo = true, pausa);
    }
  } else {
    titulo.innerHTML = textoAtual.substring(0, indiceCaracter - 1);
    indiceCaracter--;

    if (indiceCaracter === 0) {
      excluindo = false;
      indiceAtual = (indiceAtual + 1) % titulos.length;
    }
  }

  const velocidade = excluindo ? velocidadeExclusao : velocidadeDigitacao;
  setTimeout(typeWriter, velocidade);
}

typeWriter();

//animação pros cards
const observador = new IntersectionObserver((entries)=>{
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('aparecer');
    }
  });
});

document.querySelectorAll('.envolver').forEach(card => {
  observador.observe(card);
})

//botao dark/light

const btnDark = document.querySelector('.btn-muda');
let modoDark = true;

btnDark.addEventListener('click', () =>{
  modoDark = !modoDark;
  //se o modo dark estiver ativo
  if(modoDark){
    document.documentElement.classList.remove('light');
    btnDark.textContent = 'Modo Light';
  } else{
    document.documentElement.classList.add('light');
    btnDark.textContent = 'Modo Dark';
  }
})

// function para o menu
function toggleMenu() {
  document.getElementById('menu').classList.toggle('ativo');
}