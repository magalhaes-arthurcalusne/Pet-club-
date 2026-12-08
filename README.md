# Pet Club

## Sobre o projeto

O Pet Club é um projeto independente de site para uma loja fictícia de produtos para animais de estimação. Ele está sendo desenvolvido como um projeto de aprendizagem, com tecnologias web básicas e um serviço de banco de dados na nuvem.

A proposta é criar uma página simples para apresentar a loja e oferecer um canal de contato. O projeto ainda está em desenvolvimento e não realiza vendas pela internet.

## O que o site faz hoje

- Apresenta o Pet Club na página inicial, com uma imagem de um golden retriever e uma breve apresentação da loja.
- Oferece uma navegação lateral que pode ser aberta e fechada no computador e no celular.
- Abre a página de Suporte a partir do menu e do botão da página inicial.
- Permite enviar uma mensagem pelo formulário de suporte. O formulário pede nome, e-mail, telefone, assunto e mensagem.
- Salva as mensagens enviadas na tabela `support_message`, no banco de dados do Supabase.
- Mostra uma confirmação depois que o Supabase informa que a mensagem foi salva.

As áreas de Produtos e Carrinho aparecem no menu como “Em breve”. Elas ainda não têm páginas nem funções de compra.

## Tecnologias

- **HTML** organiza o conteúdo e os formulários das páginas.
- **CSS** define as cores, os estilos e a adaptação do layout para diferentes tamanhos de tela.
- **JavaScript** controla a navegação lateral, aumenta o campo de mensagem enquanto a pessoa digita e envia os dados do formulário.
- **Supabase** fornece o banco de dados PostgreSQL hospedado na nuvem. O formulário usa a biblioteca JavaScript do Supabase para gravar os contatos na tabela `support_message`.

O site não usa um framework de interface. As páginas são arquivos HTML, CSS e JavaScript conectados diretamente ao Supabase.

## Arquivos principais

- `index.html` contém a página inicial.
- `support.html` contém as perguntas frequentes e o formulário de suporte.
- `style.css` contém os estilos compartilhados pelas páginas.
- `script.js` controla o menu e o envio do formulário.
- `assets/` guarda o favicon e os ícones usados no site.

## Como abrir o projeto

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Inicie a página `index.html` com uma extensão de servidor local, como o Live Server.
4. Use uma conexão com a internet para carregar a biblioteca do Supabase e enviar mensagens pelo formulário.

A configuração pública de conexão com o projeto Supabase fica no `script.js`. A chave usada no navegador é a chave publicável. Uma chave secreta de serviço não deve ser colocada no código do site.

## Próximos passos

Produtos e Carrinho estão planejados para etapas futuras. A prioridade atual é concluir e apresentar a página inicial e o suporte com o formulário conectado ao banco de dados.
