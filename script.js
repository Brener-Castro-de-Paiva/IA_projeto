// 1. Ano automático no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();

// 2. Curiosidades (array local para treinar JS, sem backend)
const curiosidades = [
  "O termo 'Inteligência Artificial' foi cunhado em 1956, na Conferência de Dartmouth.",
  "Redes neurais artificiais foram inspiradas no funcionamento do cérebro humano.",
  "O AlphaGo venceu o campeão mundial de Go em 2016 usando aprendizado por reforço.",
  "Modelos de linguagem como o GPT aprendem padrões estatísticos a partir de bilhões de textos.",
  "A IA já ajuda a detectar câncer em exames de imagem com precisão comparável à de especialistas."
];

let indiceAtual = 0;
const textoCuriosidade = document.getElementById('texto-curiosidade');
const btnCuriosidade = document.getElementById('btn-curiosidade');

function mostrarCuriosidade() {
  textoCuriosidade.textContent = curiosidades[indiceAtual];
  indiceAtual = (indiceAtual + 1) % curiosidades.length;
}

mostrarCuriosidade();
btnCuriosidade.addEventListener('click', mostrarCuriosidade);

// 3. Integração com Supabase (Mural de Ideias)
const SUPABASE_URL = 'https://jmxtodoxnwoebsjttuld.supabase.co';
const SUPABASE_KEY = 'sb_publishable_YDupmBrVEm6i00kIkodNqA_gfNxOKq_';

const { createClient } = supabase;
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_KEY);

const form = document.getElementById('form-ideia');
const lista = document.getElementById('lista-ideias');
const mensagem = document.getElementById('mensagem-mural');
const botao = document.getElementById('btn-enviar');

// Função para carregar ideias do banco
async function carregarIdeias() {
  const { data, error } = await supabaseClient
    .from('mural_ia')
    .select('*')
    .order('criado_em', { ascending: false });

  if (error) {
    console.error('Erro ao carregar:', error);
    return;
  }

  lista.innerHTML = '';
  data.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = `${item.autor}: ${item.ideia}`;
    lista.appendChild(li);
  });
}

// Enviar nova ideia
form.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const autor = document.getElementById('autor').value.trim();
  const ideia = document.getElementById('ideia').value.trim();

  if (!autor || !ideia) return;

  botao.disabled = true;
  botao.textContent = 'Enviando...';
  mensagem.textContent = '';

  try {
    const { error } = await supabaseClient
      .from('mural_ia')
      .insert({ autor, ideia });

    if (error) throw error;

    mensagem.textContent = 'Ideia enviada com sucesso!';
    mensagem.style.color = '#4ade80';
    form.reset();
    await carregarIdeias();
  } catch (erro) {
    console.error(erro);
    mensagem.textContent = 'Erro ao enviar. Verifique o console.';
    mensagem.style.color = '#f87171';
  } finally {
    botao.disabled = false;
    botao.textContent = 'Enviar ideia';
  }
});

// Carrega ao abrir
carregarIdeias();