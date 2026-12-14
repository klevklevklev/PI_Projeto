# Modelo conceitual de dados — Cereal e Vida

## Objetivo

O protótipo estático representa uma loja virtual de produtos naturais com três ambientes: Internet (cliente), Intranet (administrador e funcionários) e Extranet (entregador). Nesta etapa, os dados são demonstrativos e ficam apenas na memória da aplicação. As entidades e relacionamentos abaixo servem de base ao desenvolvimento futuro do banco de dados; não são tabelas SQLite implementadas.

## Diagrama entidade-relacionamento

```mermaid
erDiagram
    CLIENTE {
        string nome
        string telefone
        string senha
        date aniversario
        boolean aceiteTermos
    }
    ENDERECO {
        string logradouro
        string numero
        string complemento
        string bairro
        string cidade
        string cep
    }
    CATEGORIA {
        string nome
        string descricao
    }
    PRODUTO {
        string nome
        string descricao
        decimal preco
        string caracteristicas
        string imagem
    }
    CARRINHO {
        datetime criadoEm
        string situacao
    }
    ITEM_CARRINHO {
        int quantidade
        decimal valorUnitario
    }
    PEDIDO {
        datetime dataPedido
        decimal valorTotal
        string status
        string tipoRecebimento
        datetime agendamento
    }
    ITEM_PEDIDO {
        int quantidade
        decimal valorUnitario
    }
    PAGAMENTO {
        string forma
        decimal valor
        string situacao
        datetime confirmadoEm
    }
    CUPOM {
        string codigo
        decimal percentualDesconto
        date inicioValidade
        date fimValidade
        boolean utilizado
    }
    AVALIACAO {
        int nota
        string comentario
        date dataAvaliacao
    }
    ADMINISTRADOR {
        string nome
        string telefone
        string senha
    }
    ENTREGADOR {
        string nome
        string telefone
    }
    ENTREGA {
        decimal taxa
        datetime previsao
        string status
    }
    SOLICITACAO_NOTA {
        string emailDestino
        date dataSolicitacao
        string situacao
    }

    CLIENTE ||--|{ ENDERECO : cadastra
    CLIENTE ||--o{ CARRINHO : possui
    CARRINHO ||--o{ ITEM_CARRINHO : contem
    PRODUTO ||--o{ ITEM_CARRINHO : compoe
    CATEGORIA ||--o{ PRODUTO : classifica
    CLIENTE ||--o{ PEDIDO : realiza
    PEDIDO ||--|{ ITEM_PEDIDO : contem
    PRODUTO ||--o{ ITEM_PEDIDO : compoe
    PEDIDO ||--|| PAGAMENTO : possui
    CLIENTE ||--o{ CUPOM : recebe
    CUPOM o|--o| PEDIDO : utilizado_em
    CLIENTE ||--o{ AVALIACAO : escreve
    PRODUTO ||--o{ AVALIACAO : recebe
    ADMINISTRADOR ||--o{ PRODUTO : cadastra
    PEDIDO ||--o| ENTREGA : gera
    ENDERECO ||--o{ ENTREGA : destino
    ENTREGADOR o|--o{ ENTREGA : realiza
    PEDIDO ||--o{ SOLICITACAO_NOTA : permite
```

## Cardinalidades

- Um cliente cadastra um ou mais endereços; cada endereço pertence a um cliente.
- Um cliente pode possuir nenhum ou vários carrinhos ao longo do tempo.
- Um carrinho pode conter nenhum ou vários itens; cada item pertence a um carrinho e corresponde a um produto.
- Uma categoria pode reunir nenhum ou vários produtos; cada produto pertence a uma categoria.
- Um cliente pode realizar nenhum ou vários pedidos.
- Um pedido contém um ou vários itens, cada um relacionado a um produto.
- Um pedido possui um pagamento previsto, que pode estar pendente ou confirmado.
- Um cliente pode receber nenhum ou vários cupons. Cada pedido utiliza no máximo um cupom e cada cupom de aniversário é utilizado uma única vez.
- Um cliente pode escrever avaliações de vários produtos, e um produto pode receber várias avaliações.
- Um administrador pode cadastrar vários produtos.
- Um pedido de delivery gera uma entrega; um pedido de retirada não precisa de entrega.
- Cada entrega possui um endereço de destino. Um entregador pode realizar várias entregas; antes da atribuição de entregador, uma entrega pode ficar sem profissional designado.
- Um pedido pode ter solicitações de nota fiscal, desde que esteja pago e concluído.

## Regras de negócio representadas

- Cadastro e login por número de telefone.
- Pedido mínimo de R$ 20,00 e no máximo 10 unidades por produto.
- Delivery apenas no município de Santos, com taxa fixa de R$ 8,99.
- Pagamento por PIX, crédito sem parcelamento, débito ou dinheiro.
- Cupom de aniversário com desconto de 10%, válido durante sete dias e de uso único, em compras a partir de R$ 50,00.
- Solicitação de nota fiscal após confirmação do pagamento e conclusão do pedido.
- O horário de delivery definido nos requisitos acadêmicos é de segunda a sexta-feira, das 09h às 19h; aos sábados, das 09h às 17h.

## Escopo desta etapa

O modelo é conceitual e não define tabelas físicas. No sistema futuro, as senhas deverão ser armazenadas por meio de hashes seguros, e as regras de negócio, permissões, validação de pagamentos, autenticação, proteção de dados e persistência deverão ser implementadas no backend. O protótipo não garante todas as regras comerciais nem realiza cobranças ou envios de mensagens reais.
