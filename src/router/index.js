import { createRouter, createWebHashHistory } from 'vue-router'
import Loja from '../views/Loja.vue'
import Conta from '../views/Conta.vue'
import Admin from '../views/Admin.vue'
import Entregador from '../views/Entregador.vue'

const routes = [
  { path: '/', component: Loja, meta: { tela: 'inicio' } },
  { path: '/catalogo', component: Loja, meta: { tela: 'catalogo' } },
  { path: '/produto/:id', component: Loja, meta: { tela: 'produto' } },
  { path: '/carrinho', component: Loja, meta: { tela: 'carrinho' } },
  { path: '/checkout', component: Loja, meta: { tela: 'checkout' } },
  { path: '/confirmacao', component: Loja, meta: { tela: 'confirmacao' } },
  { path: '/login', component: Conta, meta: { tela: 'login' } },
  { path: '/cadastro', component: Conta, meta: { tela: 'cadastro' } },
  { path: '/conta', component: Conta, meta: { tela: 'conta' } },
  { path: '/pedidos', component: Conta, meta: { tela: 'pedidos' } },
  { path: '/admin', component: Admin, meta: { tela: 'painel' } },
  { path: '/admin/produtos', component: Admin, meta: { tela: 'produtos' } },
  { path: '/admin/pedidos', component: Admin, meta: { tela: 'pedidos' } },
  { path: '/entregador', component: Entregador },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]
export default createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 })
})
