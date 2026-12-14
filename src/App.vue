<script setup>
import { quantidade, cliente } from './data/demo'
import logo from './assets/logo-cereal.png'
</script>
<template>
  <header>
    <div class="topo"><div class="container faixa"><span>Produtos naturais em Santos, SP</span><span>Delivery • Pedido mínimo R$ 20,00</span></div></div>
    <div class="container navegacao">
      <RouterLink to="/" class="marca">
        <img :src="logo" alt="Logotipo Cereal e Vida" />
        <div><strong>Cereal e Vida</strong><small>PRODUTOS NATURAIS</small></div>
      </RouterLink>
      <nav aria-label="Menu principal">
        <RouterLink to="/">Início</RouterLink>
        <RouterLink to="/catalogo">Produtos</RouterLink>
        <RouterLink :to="cliente.logado ? '/conta' : '/login'">Minha conta</RouterLink>
        <RouterLink to="/carrinho" class="nav-carrinho">Carrinho <span>{{ quantidade }}</span></RouterLink>
      </nav>
    </div>
  </header>
  <main class="container conteudo"><RouterView /></main>
  <footer>
    <div class="container rodape">
      <div class="marca marca-rodape"><img :src="logo" alt="Cereal e Vida" /><div><strong>Cereal e Vida</strong><p>Produtos naturais em Santos - SP.</p></div></div>
      <div><h3>Contato</h3><p>Rua Luís Gama, 272, Santos - SP</p><a href="https://wa.me/551332245900" target="_blank" rel="noopener">(13) 3224-5900</a><a href="https://www.instagram.com/cerealevida/" target="_blank" rel="noopener">Instagram</a></div>
      <div><h3>Áreas demonstrativas</h3><RouterLink to="/admin">Intranet — Administração</RouterLink><RouterLink to="/entregador">Extranet — Entregador</RouterLink><RouterLink to="/pedidos">Meus pedidos</RouterLink></div>
    </div>
    <div class="container rodape-nota">Projeto Integrador · Protótipo acadêmico · Não realiza vendas reais.</div>
  </footer>
</template>
