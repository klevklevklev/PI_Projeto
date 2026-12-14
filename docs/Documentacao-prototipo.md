# Protótipo webapp — Cereal e Vida

## Descrição

Versão inicial navegável de um e-commerce de produtos naturais. O objetivo é demonstrar a organização das interfaces e o fluxo de uso antes do desenvolvimento de um sistema completo. A identidade visual utiliza o roxo e o dourado do logotipo enviado pela loja como referência. Os preços e dados não confirmados são fictícios.

## Tecnologias

- Vue.js 3: componentes e interfaces.
- Vite: ambiente de desenvolvimento e build.
- HTML, CSS e JavaScript: estrutura, estilos e interações.
- Vue Router: navegação por hash, compatível com hospedagem estática.
- Git e GitHub: versionamento.
- GitHub Actions e GitHub Pages: publicação automatizada.
- GitHub Wiki: documentação.
- Mermaid: diagrama do modelo conceitual de dados.

## Estrutura

- src/components: componente reutilizável de cartão de produto.
- src/views: interfaces da loja, conta, administração e entregador.
- src/data: dados e estados demonstrativos.
- src/router: configuração da navegação.
- src/assets: logotipo e imagens de referência.
- src/style.css: padrões visuais e responsividade.

## Ambientes e fluxo de navegação

| Ambiente | Perfil | Telas |
|---|---|---|
| Internet | Cliente | Início, catálogo, detalhes, carrinho, checkout, confirmação, login, cadastro, conta e histórico |
| Intranet | Administrador/funcionário | Painel administrativo, gerenciamento de produtos e pedidos |
| Extranet | Entregador | Pedidos destinados à entrega e atualização demonstrativa de status |

```mermaid
flowchart TD
    I[Início] --> C[Catálogo]
    C --> D[Detalhes]
    D --> CA[Carrinho]
    CA --> F[Checkout]
    F --> P[Confirmação]
    P --> H[Meus pedidos]
    I --> L[Login]
    L --> R[Cadastro]
    L --> A[Minha conta]
    A --> H
    I --> ADM[Intranet]
    ADM --> GP[Gestão de produtos]
    ADM --> GPE[Gestão de pedidos]
    I --> E[Extranet]
    E --> EN[Atualização de entregas]
```

## Execução local

No diretório do projeto, execute `npm install` caso necessário e depois `npm run dev`. Utilize `npm run build` para gerar os arquivos estáticos. O workflow preexistente publica o build da branch principal no GitHub Pages.

## Limitações

As operações representam simulações em memória. Nenhuma senha, pagamento ou dado é persistido, e os dados são reiniciados ao recarregar a aplicação. Não há banco de dados, autenticação real, integração financeira, validação real de endereços ou controle de acesso. O frontend demonstra parte dos requisitos; as regras e integrações completas serão desenvolvidas nas próximas etapas.
