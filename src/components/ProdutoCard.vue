<script setup>
import { adicionar, moeda } from '../data/demo'
defineProps({ produto: { type: Object, required: true } })
</script>
<template>
  <article class="produto">
    <RouterLink :to="'/produto/' + produto.id" class="foto-produto">
      <img v-if="produto.foto" :src="produto.foto" :alt="produto.nome" />
      <span v-else aria-hidden="true">{{ produto.icone }}</span>
    </RouterLink>
    <small class="categoria">{{ produto.categoria }}</small>
    <RouterLink :to="'/produto/' + produto.id" class="nome-produto"><h3>{{ produto.nome }}</h3></RouterLink>
    <strong class="preco">{{ moeda(produto.preco) }}</strong>
    <button @click="adicionar(produto)">Adicionar ao carrinho</button>
  </article>
</template>
