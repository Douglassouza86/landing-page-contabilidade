# Valedouro Contabilidade

Landing page de um escritório de contabilidade, feita para o celular e com pedido de orçamento pelo WhatsApp.

**[Ver a página](https://douglassouza86.github.io/landing-page-contabilidade/)**

> Projeto demonstrativo. A Valedouro é uma empresa fictícia.

[![Navegação pela página: abertura, serviços, guia de impostos explicada, formulário e versão para celular](apresentacao/valedouro.gif)](https://douglassouza86.github.io/landing-page-contabilidade/)

<p>
  <img src="apresentacao/desktop.webp" width="76%" alt="Página no computador: título, foto e início do orçamento">
  <img src="apresentacao/celular.webp" width="22%" alt="A mesma página no celular">
</p>

## Problema

Quem tem uma empresa pequena recebe guias cheias de siglas e nem sempre entende o que está pagando. Na hora de procurar um contador, precisa saber rápido o que o escritório faz e como pedir um orçamento, quase sempre pelo celular.

## Solução

- **Uma guia de impostos que se explica.** Conforme a pessoa rola a página, cada sigla é traduzida para uma linguagem comum. Isso demonstra o atendimento em vez de só prometer.
- **Orçamento em poucos passos.** A pessoa escolhe o tipo de empresa e o serviço logo no começo, e o formulário já chega preenchido.
- **Mensagem à vista.** O texto se monta ao lado do formulário, e o WhatsApp abre com ele pronto para enviar.
- **Privacidade simples.** A página não guarda os dados do formulário nem os envia a um servidor.

## Destaques técnicos

- **Leve:** cerca de 70 KB transferidos no primeiro carregamento no celular, sem nenhuma biblioteca.
- **Acessível:** funciona pelo teclado, com foco visível, erros em texto e contraste mínimo de 4,5:1. O conteúdo continua legível sem JavaScript.
- **Adaptável:** testada de 320 a 1920 px. Com a letra do navegador em 200%, a guia deixa de ficar fixa para não cortar o texto.
- **Movimento com função:** as animações explicam ou confirmam uma ação e são reduzidas para quem prefere menos movimento.
- **Tema em variáveis CSS:** cores, cantos, sombras e tamanhos de letra ficam no início do arquivo de estilo, o que facilita aplicar outra identidade visual.

## Lighthouse

Modo celular, Lighthouse 13.9, medido na página publicada em 27/12/2026 (mediana de 5 execuções).

| Desempenho | Acessibilidade | Práticas recomendadas | SEO |
|:---:|:---:|:---:|:---:|
| 97 | 100 | 100 | 63 |

A nota de SEO é baixa de propósito: como a empresa não existe, a página usa `noindex` para ficar fora dos buscadores. Esse foi o único item de SEO reprovado. No site de um cliente, basta remover essa linha.

## Tecnologias

HTML, CSS e JavaScript puros, publicados no GitHub Pages.

Para rodar no seu computador, com Python instalado:

```bash
python -m http.server 3000
```

Depois, abra `http://localhost:3000`.

## Créditos e aviso

- **Foto:** [Tim Douglas, no Pexels](https://www.pexels.com/photo/smiling-employee-with-tablet-at-counter-in-bakery-6205520/), com o fundo removido. A pessoa retratada não tem relação com o projeto.
- **Fonte:** [Inter](https://github.com/rsms/inter), sob a [licença OFL](fontes/OFL.txt).
- **Empresa fictícia:** nome, logo, contatos e valores são ilustrativos. A guia de impostos é um exemplo e não serve como orientação contábil.

Desenvolvido por [Douglas](https://github.com/Douglassouza86).
