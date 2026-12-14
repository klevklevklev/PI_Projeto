<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import logo from '../assets/logo-cereal.png'
import ProdutoCard from '../components/ProdutoCard.vue'
import { produtos, carrinho, cliente, pedidos, subtotal, adicionar, remover, alterarQuantidade, moeda } from '../data/demo'

const route = useRoute()
const router = useRouter()
const tela = computed(() => route.meta.tela)
const busca = ref('')
const categoria = ref('Todas')
const categorias = computed(() => ['Todas', ...new Set(produtos.map(p => p.categoria))])
const filtrados = computed(() => produtos.filter(p => (categoria.value === 'Todas' || p.categoria === categoria.value) && (p.nome + ' ' + p.categoria).toLowerCase().includes(busca.value.toLowerCase())))
const produto = computed(() => produtos.find(p => p.id === Number(route.params.id)))
const tipo = ref('Delivery')
const endereco = ref('')
const pagamento = ref('PIX')
const cupom = ref('')
const cupomAplicado = ref(false)
const mensagem = ref('')
const dataEntrega = ref('')
const horaEntrega = ref('')
const taxa = computed(() => tipo.value === 'Delivery' ? 8.99 : 0)
const desconto = computed(() => cupomAplicado.value && subtotal.value >= 50 ? subtotal.value * .1 : 0)
const total = computed(() => subtotal.value - desconto.value + taxa.value)

function aplicarCupom() {
  cupomAplicado.value = cupom.value.trim().toUpperCase() === 'ANIVERSARIO' && subtotal.value >= 50
  mensagem.value = cupomAplicado.value ? 'Cupom demonstrativo de 10% aplicado.' : 'Cupom inválido ou compra inferior a R$ 50,00.'
}

function finalizar() {
  if (carrinho.length === 0 || subtotal.value < 20) {
    mensagem.value = 'O pedido deve conter produtos e atingir o mínimo de R$ 20,00.'
    return
  }
  if (tipo.value === 'Delivery' && !endereco.value.trim()) {
    mensagem.value = 'Informe um endereço em Santos.'
    return
  }
  pedidos.push({
    id: Date.now() % 1000000, cliente: cliente.nome || 'Cliente demonstração', meu: true,
    total: total.value, status: 'Recebido', tipo: tipo.value,
    endereco: tipo.value === 'Delivery' ? endereco.value + ', Santos' : 'Retirada na loja',
    pagamento: pagamento.value, pago: false, dataEntrega: dataEntrega.value, horaEntrega: horaEntrega.value
  })
  carrinho.splice(0)
  cupomAplicado.value = false
  mensagem.value = ''
  router.push('/confirmacao')
}
</script>
<template>
  <div v-if="tela === 'inicio'">
    <section class="hero">
      <div class="hero-texto"><span class="etiqueta">CEREAL E VIDA</span><h1>Sua loja natural em Santos.</h1><p>Temperos, cereais, sementes, castanhas e produtos para a sua rotina.</p><RouterLink to="/catalogo" class="botao">Conheça nossos produtos →</RouterLink></div>
      <div class="hero-marca"><div class="circulo"><img :src="logo" alt="Cereal e Vida Produtos Naturais" /></div></div>
    </section>
    <div class="beneficios"><div><span>✦</span> Produtos selecionados</div><div><span>✦</span> Entregas em Santos</div><div><span>✦</span> Retirada na loja</div></div>
    <div class="titulo-secao"><div><h2>Produtos em destaque</h2><p>Conheça nossa seleção.</p></div><RouterLink to="/catalogo">Ver catálogo completo →</RouterLink></div>
    <div class="produtos"><ProdutoCard v-for="p in produtos.slice(0,3)" :key="p.id" :produto="p" /></div>
    <section class="banner-contato"><div><h2>Compre com praticidade</h2><p>Escolha delivery ou retirada no local.</p></div><RouterLink to="/catalogo" class="botao">Fazer meu pedido</RouterLink></section>
  </div>

  <div v-else-if="tela === 'catalogo'">
    <div class="titulo-pagina"><span class="etiqueta">CATÁLOGO</span><h1>Nossos produtos</h1><p>Encontre seus produtos naturais favoritos.</p></div>
    <div class="filtros"><label class="sr-only" for="busca">Buscar produtos</label><input id="busca" v-model="busca" placeholder="Buscar produto ou categoria..." /><label class="sr-only" for="categoria">Categoria</label><select id="categoria" v-model="categoria"><option v-for="c in categorias" :key="c">{{ c }}</option></select></div>
    <div class="produtos"><ProdutoCard v-for="p in filtrados" :key="p.id" :produto="p" /></div>
    <p v-if="!filtrados.length" class="painel">Nenhum produto encontrado.</p>
  </div>

  <div v-else-if="tela === 'produto'">
    <RouterLink to="/catalogo" class="voltar">← Voltar ao catálogo</RouterLink>
    <div v-if="produto" class="duas-colunas">
      <div class="foto-produto foto-grande"><img v-if="produto.foto" :src="produto.foto" :alt="produto.nome" /><span v-else>{{ produto.icone }}</span></div>
      <div class="painel detalhe"><small class="categoria">{{ produto.categoria }}</small><h1>{{ produto.nome }}</h1><p>{{ produto.descricao }}</p><h2 class="preco">{{ moeda(produto.preco) }}</h2><button @click="adicionar(produto)">Adicionar ao carrinho</button><RouterLink to="/carrinho" class="botao secundario">Ir ao carrinho</RouterLink></div>
    </div><p v-else>Produto não encontrado.</p>
  </div>

  <div v-else-if="tela === 'carrinho'">
    <h1>Meu carrinho</h1>
    <div v-if="carrinho.length" class="painel">
      <div v-for="item in carrinho" :key="item.id" class="item-carrinho">
        <div class="mini-foto"><img v-if="item.foto" :src="item.foto" :alt="item.nome" /><span v-else>{{ item.icone }}</span></div>
        <div><h3>{{ item.nome }}</h3><p>{{ moeda(item.preco) }}</p></div>
        <input type="number" min="1" max="10" :aria-label="'Quantidade de ' + item.nome" :value="item.quantidade" @change="alterarQuantidade(item, $event.target.value)" />
        <strong>{{ moeda(item.preco * item.quantidade) }}</strong><button class="secundario" @click="remover(item.id)">Remover</button>
      </div>
      <div class="resumo-carrinho"><div><h2>Subtotal: {{ moeda(subtotal) }}</h2><p>Pedido mínimo de R$ 20,00.</p></div><RouterLink to="/checkout" class="botao">Continuar compra</RouterLink></div>
    </div>
    <div v-else class="painel central"><h2>Seu carrinho está vazio.</h2><p>Explore os produtos da Cereal e Vida.</p><RouterLink to="/catalogo" class="botao">Ver produtos</RouterLink></div>
  </div>

  <div v-else-if="tela === 'checkout'">
    <h1>Finalizar pedido</h1>
    <div class="duas-colunas">
      <form class="painel formulario" @submit.prevent="finalizar">
        <h2>Entrega e pagamento</h2>
        <label for="tipo">Forma de recebimento</label><select id="tipo" v-model="tipo"><option>Delivery</option><option>Retirada</option></select>
        <template v-if="tipo === 'Delivery'"><label for="endereco">Endereço em Santos</label><input id="endereco" v-model="endereco" required placeholder="Rua, número e bairro" /><small>Taxa fixa de R$ 8,99 em Santos.</small></template>
        <label for="data">Data de agendamento (opcional)</label><input id="data" type="date" v-model="dataEntrega" />
        <label for="horario">Horário de agendamento (opcional)</label><input id="horario" type="time" v-model="horaEntrega" />
        <label for="pagamento">Forma de pagamento</label><select id="pagamento" v-model="pagamento"><option>PIX</option><option>Cartão de crédito</option><option>Cartão de débito</option><option>Dinheiro</option></select>
        <small>Pagamento demonstrativo. Não há parcelamento no cartão de crédito.</small>
        <button type="submit">Confirmar pedido</button>
      </form>
      <div class="painel formulario">
        <h2>Resumo da compra</h2><div v-for="i in carrinho" :key="i.id" class="linha"><span>{{ i.quantidade }} × {{ i.nome }}</span><strong>{{ moeda(i.preco * i.quantidade) }}</strong></div>
        <hr class="divisor" /><div class="linha"><span>Subtotal</span><strong>{{ moeda(subtotal) }}</strong></div><div class="linha"><span>Entrega</span><strong>{{ moeda(taxa) }}</strong></div><div class="linha"><span>Desconto</span><strong>{{ moeda(desconto) }}</strong></div>
        <label for="cupom">Cupom demonstrativo</label><input id="cupom" v-model="cupom" placeholder="ANIVERSARIO" /><button class="secundario" @click="aplicarCupom">Aplicar cupom</button>
        <div class="linha"><h2>Total</h2><h2 class="preco">{{ moeda(total) }}</h2></div><small v-if="tipo === 'Delivery'">Previsão demonstrativa: até 60 minutos.</small><p class="mensagem" role="status">{{ mensagem }}</p>
      </div>
    </div>
  </div>

  <div v-else-if="tela === 'confirmacao'" class="painel central"><div class="sucesso">✓</div><h1>Pedido registrado!</h1><p>Seu pedido demonstrativo foi realizado com sucesso.</p><RouterLink to="/pedidos" class="botao">Acompanhar pedido</RouterLink><RouterLink to="/catalogo" class="botao secundario">Continuar comprando</RouterLink></div>
</template>
