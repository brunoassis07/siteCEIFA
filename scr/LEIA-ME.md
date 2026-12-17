# Site da Igreja CEIFA: como editar

Site em HTML, CSS e JavaScript puros, sem instalar nada. Abra no VS Code, edite e salve.

## Arquivos

| Arquivo | Para que serve | Mexe com frequência? |
|---|---|---|
| `conteudo.js` | **Programação, células, endereço, pastores, Instagram** | Sim, quase tudo fica aqui |
| `index.html` | Estrutura da página e textos fixos (título, "Quem somos") | Às vezes |
| `styles.css` | Visual. As **cores** ficam no topo, em `:root` | Raramente |
| `script.js` | Funcionamento (menu, próximo encontro, filtro das células) | Não precisa |
| `img/` | Logo e fotos dos pastores | Ao trocar fotos |

## Tarefas comuns

**Mudar horário de culto:** em `conteudo.js`, procure `programacao`.
Cada linha é um encontro: `{ dia: 0, hora: '10:00', nome: 'Culto' }` (0 = domingo, 1 = segunda... 6 = sábado).
O cartão "Próximo encontro" do topo do site é calculado sozinho a partir dessa lista.

**Adicionar ou tirar uma célula:** em `conteudo.js`, procure `celulas` e copie ou apague um bloco.
Os botões de filtro (Terça, Quinta, Sábado...) aparecem sozinhos conforme os dias que existirem.
Para uma célula com público específico, use `publico: 'Jovens e adolescentes'`.

**Trocar a foto de um pastor:** coloque a foto nova em `img/` e mude o caminho em `foto: 'img/nome-da-foto.png'`.
Fotos quadradas ficam melhores.

**Mostrar um botão de WhatsApp:** em `conteudo.js`, preencha `whatsapp: '5534999999999'`.
Enquanto estiver vazio, o botão fica escondido.

**Mudar o aviso da Santa Ceia:** em `avisoEspecial`. No 1º domingo do mês, o cartão "Próximo encontro" já mostra "Culto de Santa Ceia" sozinho.

**Mudar a cor dourada:** em `styles.css`, altere `--dourado` no topo do arquivo.

## Cuidados
- Textos ficam entre aspas simples: `'assim'`. Se o texto tiver apóstrofo, use `\'`.
- Cada item de uma lista termina com vírgula.
- Se algo sumir do site depois de uma edição, quase sempre é uma vírgula ou aspa faltando em `conteudo.js`.
