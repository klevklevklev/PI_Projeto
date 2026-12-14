<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import { produtos, pedidos, avaliacoes, moeda } from '../data/demo'
const route = useRoute()
const tela = computed(() => route.meta.tela)
const faturamento = computed(() => pedidos.filter(p => p.pago).reduce((s,p) => s + p.total,0))
const editando = ref(null)
const form = reactive({ nome: '', categoria: '', preco: '', descricao: '' })
function limpar() { editando.value = null; Object.assign(form, { nome: '', categoria: '', preco: '', descricao: '' }) }
function editar(p) { editando.value = p.id; Object.assign(form, { nome: p.nome, categoria: p.categoria, preco: p.preco, descricao: p.descricao }) }
function salvar() {
  if (editando.value !== null) Object.assign(produtos.find(p => p.id === editando.value), form, { preco: Number(form.preco) })
  else produtos.push({ ...form, id: Date.now(), preco: Number(form.preco), icone: '🌿', foto: '' })
  limpar()
}
function excluir(id) { const i = produtos.findIndex(p => p.id === id); if(i >= 0) produtos.splice(i, 1) }
</script>
<template>
  <div class="area-interna">
    <aside><span class="etiqueta clara">INTRANET</span><h2>Administração</h2><RouterLink to="/admin">Visão geral</RouterLink><RouterLink to="/admin/produtos">Gerenciar produtos</RouterLink><RouterLink to="/admin/pedidos">Gerenciar pedidos</RouterLink><RouterLink to="/">Voltar à loja</RouterLink></aside>
    <section>
      <template v-if="tela === 'painel'">
        <h1>Painel administrativo</h1><p>Indicadores demonstrativos da loja.</p>
        <div class="indicadores"><div class="painel"><small>Pedidos registrados</small><h2>{{ pedidos.length }}</h2></div><div class="painel"><small>Vendas pagas</small><h2>{{ moeda(faturamento) }}</h2></div><div class="painel"><small>Produtos</small><h2>{{ produtos.length }}</h2></div></div>
        <div class="painel"><h2>Avaliações dos clientes</h2><div v-for="(a,i) in avaliacoes" :key="i" class="review"><strong>{{ a.produto }}</strong><span class="estrelas">{{ '★'.repeat(a.nota) }}</span><p>{{ a.comentario }}</p></div></div>
      </template>
      <template v-else-if="tela === 'produtos'">
        <h1>Gerenciar produtos</h1>
        <form class="painel formulario" @submit.prevent="salvar"><h2>{{ editando ? 'Editar produto' : 'Cadastrar produto' }}</h2>
          <label for="nome-prod">Nome</label><input id="nome-prod" v-model="form.nome" required />
          <label for="cat-prod">Categoria</label><input id="cat-prod" v-model="form.categoria" required />
          <label for="preco-prod">Preço</label><input id="preco-prod" v-model="form.preco" type="number" step=".01" min=".01" required />
          <label for="desc-prod">Descrição</label><textarea id="desc-prod" v-model="form.descricao" required></textarea><button>Salvar produto</button><button class="secundario" type="button" @click="limpar">Cancelar</button>
        </form>
        <div v-for="p in produtos" :key="p.id" class="painel linha-admin"><div><strong>{{ p.nome }}</strong><p>{{ moeda(p.preco) }}</p></div><button @click="editar(p)">Editar</button><button class="secundario" @click="excluir(p.id)">Remover</button></div>
      </template>
      <template v-else>
        <h1>Gerenciamento de pedidos</h1>
        <div v-for="p in pedidos" :key="p.id" class="painel formulario"><h3>Pedido #{{ p.id }} — {{ p.cliente }}</h3><p>{{ p.tipo }} | {{ p.pagamento }} | {{ moeda(p.total) }}</p><label :for="'status-' + p.id">Status</label><select :id="'status-' + p.id" v-model="p.status"><option>Recebido</option><option>Em preparo</option><option>Pronto</option><option>Saiu para entrega</option><option>Concluído</option><option>Cancelado</option></select><label class="check"><input type="checkbox" v-model="p.pago" /> Pagamento confirmado (simulação)</label></div>
      </template>
    </section>
  </div>
</template>
