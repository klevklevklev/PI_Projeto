import { reactive, computed } from 'vue'
import alecrim from '../assets/alecrim.webp'
import alho from '../assets/alho.webp'

export const produtos = reactive([
  { id: 1, nome: 'Alecrim - 100 g', categoria: 'Temperos e especiarias', preco: 2.99, foto: alecrim, icone: '🌿', descricao: 'Erva aromática de sabor marcante, ideal para temperar carnes e outras receitas.' },
  { id: 2, nome: 'Alho em pó - 100 g', categoria: 'Temperos e especiarias', preco: 6.99, foto: alho, icone: '🧄', descricao: 'Tempero de sabor intenso e aroma característico do alho.' },
  { id: 3, nome: 'Granola artesanal - 250 g', categoria: 'Cereais', preco: 18.90, foto: '', icone: '🌾', descricao: 'Mistura crocante de cereais selecionados.' },
  { id: 4, nome: 'Castanha de caju - 200 g', categoria: 'Castanhas', preco: 24.90, foto: '', icone: '🥜', descricao: 'Castanhas selecionadas para lanches e receitas.' },
  { id: 5, nome: 'Chia - 150 g', categoria: 'Sementes', preco: 12.90, foto: '', icone: '🌱', descricao: 'Sementes de chia para complementar suas receitas.' },
  { id: 6, nome: 'Aveia em flocos - 250 g', categoria: 'Farináceos', preco: 9.90, foto: '', icone: '🌾', descricao: 'Aveia em flocos para mingaus, frutas e preparações.' }
])

export const cliente = reactive({
  nome: 'Cliente demonstração', telefone: '', endereco: '', aniversario: '', logado: false
})
export const carrinho = reactive([])
export const pedidos = reactive([
  { id: 1001, cliente: 'Cliente demonstração', meu: true, total: 58.89, status: 'Concluído', tipo: 'Delivery', endereco: 'Gonzaga, Santos', pagamento: 'PIX', pago: true },
  { id: 1002, cliente: 'Maria Silva', meu: false, total: 39.90, status: 'Em preparo', tipo: 'Delivery', endereco: 'Macuco, Santos', pagamento: 'Cartão de crédito', pago: false },
  { id: 1003, cliente: 'João Santos', meu: false, total: 28.90, status: 'Recebido', tipo: 'Retirada', endereco: 'Retirada na loja', pagamento: 'Dinheiro', pago: false }
])
export const avaliacoes = reactive([
  { produto: 'Granola artesanal', nota: 5, comentario: 'Produto excelente!' }
])
export const subtotal = computed(() => carrinho.reduce((s, i) => s + i.preco * i.quantidade, 0))
export const quantidade = computed(() => carrinho.reduce((s, i) => s + i.quantidade, 0))
export const moeda = v => Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
export function adicionar(p) {
  const item = carrinho.find(i => i.id === p.id)
  if (item) item.quantidade = Math.min(10, item.quantidade + 1)
  else carrinho.push({ ...p, quantidade: 1 })
}
export function alterarQuantidade(item, valor) {
  item.quantidade = Math.min(10, Math.max(1, Number(valor) || 1))
}
export function remover(id) {
  const i = carrinho.findIndex(p => p.id === id)
  if (i >= 0) carrinho.splice(i, 1)
}
