const editor = document.getElementById('editor');

// Campos e botão do editor
const entradaTitulo = document.getElementById('entradaTitulo');
const entradaCorpo = document.getElementById('entradaCorpo');
const postar = document.getElementById('postar');

postar.addEventListener('click', () => {
  // 1. Lê e limpa os campos
  const titulo = entradaTitulo.value.trim();
  const corpo = entradaCorpo.value.trim();

  // 2. Se faltar título ou corpo, não publica
  if (titulo === '' || corpo === '') return;

  // 3. Cria o contêiner de cada postagem
  const novaPostagem = document.createElement('div');
  novaPostagem.className = 'postagem';

  // 4. Cria o título para a postagem
  const novoTitulo = document.createElement('h2');
  novoTitulo.className = 'postagem-titulo';
  novoTitulo.textContent = titulo;

  // 5. Cria o corpo (parágrafo) para a postagem
  const novoCorpo = document.createElement('p');
  novoCorpo.className = 'postagem-corpo';
  novoCorpo.textContent = corpo;

  // 6. Monta a hierarquia: div.postagem > h2 + p
  novaPostagem.appendChild(novoTitulo);
  novaPostagem.appendChild(novoCorpo);

  // 7. Insere acima de #editor (embaixo das anteriores)
  editor.before(novaPostagem);

  // 8. Limpa os campos e devolve o foco ao título
  entradaTitulo.value = '';
  entradaCorpo.value = '';
  entradaTitulo.focus();
});