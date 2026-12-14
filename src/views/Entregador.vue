<script setup>
import { computed } from 'vue'
import { pedidos } from '../data/demo'
const entregas = computed(() => pedidos.filter(p => p.tipo === 'Delivery' && !['Concluído', 'Cancelado'].includes(p.status)))
</script>
<template>
  <section><span class="etiqueta">EXTRANET</span><h1>Área do entregador</h1><p>Pedidos destinados à entrega em Santos.</p>
    <div class="produtos"><article v-for="p in entregas" :key="p.id" class="painel formulario"><h2>Pedido #{{ p.id }}</h2><p><strong>Cliente:</strong> {{ p.cliente }}</p><p><strong>Endereço:</strong> {{ p.endereco }}</p><span class="status">{{ p.status }}</span><button @click="p.status = 'Saiu para entrega'" :disabled="p.status === 'Saiu para entrega'">Iniciar entrega</button><button class="secundario" :disabled="p.status !== 'Saiu para entrega'" @click="p.status = 'Concluído'">Confirmar entrega</button></article></div>
    <p v-if="!entregas.length" class="painel">Nenhuma entrega pendente.</p>
  </section>
</template>
