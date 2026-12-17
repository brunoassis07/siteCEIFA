# ⛪ CEIFA — Site da Igreja

Site desenvolvido para a **CEIFA – Igreja Comunidade de Integração da Família**, em Uberaba-MG.
Reúne as principais informações da igreja em um só lugar para membros e visitantes.

---

## ✨ Seções

- **Início** com o cartão "Próximo encontro", calculado pela programação (e avisa no domingo de Santa Ceia)
- **Quem somos** e **liderança pastoral**
- **Programação** da semana, com o dia de hoje em destaque
- **Células** com filtro por dia e rota no Google Maps
- **Planeje sua visita**: dicas para quem vem pela primeira vez, mapa e "Como chegar"
- **Contato** e redes sociais
- Layout **responsivo** e acessível

## ✏️ Como editar

Programação, células, endereço, pastores e Instagram ficam em `scr/conteudo.js`.
O passo a passo está em [scr/LEIA-ME.md](scr/LEIA-ME.md).

## 🛠️ Tecnologias

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)

## 📁 Estrutura

```
scr/
├── index.html
├── conteudo.js  # programação, células e contatos (edite aqui)
├── styles.css   # visual (cores no topo, em :root)
├── script.js    # funcionamento
├── img/         # logo e fotos dos pastores
├── LEIA-ME.md   # guia de edição
└── server.js    # servidor local em Node.js
```

## 🚀 Rodando localmente

```bash
git clone https://github.com/brunopansani-dev/site-ceifa.git
cd site-ceifa/scr
node server.js
```

---

Desenvolvido por **[Bruno Pansani](https://github.com/brunopansani-dev)**
