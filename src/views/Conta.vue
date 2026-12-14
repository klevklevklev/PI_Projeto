<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { cliente, pedidos, avaliacoes, produtos, moeda } from '../data/demo'
const route = useRoute()
const router = useRouter()
const tela = computed(() => route.meta.tela)
const mensagem = ref('')
const senha = ref('')
const aceite = ref(false)
const email = ref('')
const pedidoNota = ref('')
const nota = ref(5)
const comentario = ref('')
const produtoAvaliado = ref('')
const meusPedidos = computed(() => pedidos.filter(p => p.meu))
const pedidosPagos = computed(() => meusPedidos.value.filter(p => p.pago && p.status === 'Concluído'))
function entrar() { cliente.logado = true; senha.value = ''; router.push('/conta') }
function cadastrar() { if (aceite.value) entrar() }
function sair() { cliente.logado = false; router.push('/login') }
function avaliar() {
  avaliacoes.push({ produto: produtoAvaliado.value, nota: Number(nota.value), comentario: comentario.value })
  mensagem.value = 'Avaliação registrada na demonstração.'
  comentario.value = ''
}
function solicitarNota() { mensagem.value = 'Solicitação de nota fiscal ' + pedidoNota.value + ' simulada. Nenhum e-mail foi enviado.' }
</script>
<template>
  <div v-if="tela === 'login'" class="painel formulario formulario-central">
    <span class="etiqueta">ÁREA DO CLIENTE</span><h1>Minha conta</h1><p>Acesse sua conta pelo telefone.</p>
    <form class="formulario" @submit.prevent="entrar">
      <label for="telefone-login">Telefone</label><input id="telefone-login" v-model="cliente.telefone" type="tel" required placeholder="(13) 99999-9999" />
      <label for="senha-login">Senha</label><input id="senha-login" v-model="senha" type="password" required />
      <button>Entrar</button>
    </form>
    <button class="secundario" @click="mensagem = 'Recuperação de senha por telefone: simulação.'">Esqueci minha senha</button>
    <RouterLink to="/cadastro">Ainda não sou cliente — cadastrar</RouterLink>
    <RouterLink to="/conta">Acessar conta demonstrativa</RouterLink>
    <p class="mensagem" role="status">{{ mensagem }}</p><small>Protótipo sem autenticação real. Não informe dados pessoais verdadeiros.</small>
  </div>
  <div v-else-if="tela === 'cadastro'" class="painel formulario formulario-central">
    <span class="etiqueta">ÁREA DO CLIENTE</span><h1>Criar cadastro</h1>
    <form class="formulario" @submit.prevent="cadastrar">
      <label for="nome">Nome completo</label><input id="nome" v-model="cliente.nome" required />
      <label for="telefone">Telefone</label><input id="telefone" v-model="cliente.telefone" type="tel" required />
      <label for="endereco">Endereço</label><input id="endereco" v-model="cliente.endereco" required />
      <label for="aniversario">Data de aniversário</label><input id="aniversario" v-model="cliente.aniversario" type="date" required />
      <label for="senha">Senha</label><input id="senha" v-model="senha" type="password" minlength="8" pattern="(?=.*[A-Za-z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}" required />
      <small>Mínimo de oito caracteres, contendo letras, números e símbolos.</small>
      <label class="check"><input type="checkbox" v-model="aceite" required /> Aceito os termos de uso e a política de privacidade (demonstrativos).</label>
      <button>Cadastrar</button>
    </form><small>Utilize apenas dados fictícios.</small>
  </div>
  <div v-else-if="tela === 'conta'">
    <h1>Minha conta</h1>
    <div class="duas-colunas">
      <form class="painel formulario" @submit.prevent="mensagem = 'Dados atualizados na demonstração.'">
        <h2>Dados pessoais</h2><label for="nome-conta">Nome</label><input id="nome-conta" v-model="cliente.nome" />
        <label for="tel-conta">Telefone</label><input id="tel-conta" v-model="cliente.telefone" type="tel" />
        <label for="end-conta">Endereço</label><input id="end-conta" v-model="cliente.endereco" />
        <label for="nasc-conta">Aniversário</label><input id="nasc-conta" v-model="cliente.aniversario" type="date" />
        <button>Salvar alterações</button><p class="mensagem" role="status">{{ mensagem }}</p>
      </form>
      <div class="painel"><h2>Meus benefícios</h2><p>Cupom de aniversário: 10% de desconto em compras a partir de R$ 50,00. Validade de sete dias e uso único, conforme as regras do projeto.</p><RouterLink to="/pedidos" class="botao">Meus pedidos</RouterLink><button class="secundario" @click="sair">Sair da conta</button></div>
    </div>
  </div>
  <div v-else>
    <h1>Meus pedidos</h1>
    <div v-for="p in meusPedidos" :key="p.id" class="painel pedido">
      <div class="titulo-secao"><h3>Pedido #{{ p.id }}</h3><span class="status">{{ p.status }}</span></div><p>{{ p.tipo }} • {{ p.pagamento }}</p><strong>{{ moeda(p.total) }}</strong>
    </div>
    <div class="duas-colunas">
      <form class="painel formulario" @submit.prevent="solicitarNota"><h2>Solicitar nota fiscal</h2><small>Somente pedidos concluídos e pagos.</small>
        <label for="pedido-nota">Pedido</label><select id="pedido-nota" v-model="pedidoNota" required><option disabled value="">Selecione</option><option v-for="p in pedidosPagos" :key="p.id" :value="p.id">Pedido #{{ p.id }}</option></select>
        <label for="email-nota">E-mail para envio</label><input id="email-nota" v-model="email" type="email" required placeholder="exemplo@exemplo.com" /><button :disabled="!pedidosPagos.length">Solicitar</button>
      </form>
      <form class="painel formulario" @submit.prevent="avaliar"><h2>Avaliar um produto</h2><label for="produto-avaliado">Produto</label><select id="produto-avaliado" v-model="produtoAvaliado" required><option disabled value="">Selecione</option><option v-for="p in produtos" :key="p.id">{{ p.nome }}</option></select><label for="nota">Nota</label><select id="nota" v-model="nota"><option v-for="n in 5" :key="n" :value="n">{{ n }} estrela(s)</option></select><label for="comentario">Comentário</label><textarea id="comentario" v-model="comentario" placeholder="Sua opinião"></textarea><button>Enviar avaliação</button></form>
    </div><p class="mensagem" role="status">{{ mensagem }}</p>
  </div>
</template>
