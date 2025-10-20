const products = [
  { id: 'p1', name: 'Café Arábica', category: 'Bebidas', price: 12.5, stock: 10, img: 'assets/product1.jpg', desc: 'Café de origen 100% arábica, tueste medio.' },
  { id: 'p2', name: 'Mermelada de Fresa', category: 'Alimentos', price: 6.0, stock: 5, img: 'assets/product2.jpg', desc: 'Hecha en casa con fruta natural.' },
  { id: 'p3', name: 'Jabón Artesanal', category: 'Hogar', price: 4.5, stock: 20, img: 'assets/product3.jpg', desc: 'Suave y sin químicos agresivos.' },
  { id: 'p4', name: 'Té Verde', category: 'Bebidas', price: 8.0, stock: 0, img: 'assets/product4.jpg', desc: 'Hoja suelta, aroma fresco.' }
]

let state = {
  query: '',
  category: '',
  favorites: new Set(JSON.parse(localStorage.getItem('favs') || '[]')),
  showingFavs: false
}

const grid = document.getElementById('grid')
const searchInput = document.getElementById('search')
const categorySelect = document.getElementById('category')
const empty = document.getElementById('empty')
const favCount = document.getElementById('fav-count')
const viewFavsBtn = document.getElementById('view-favs')

const modal = document.getElementById('modal')
const modalTitle = document.getElementById('modal-title')
const modalDesc = document.getElementById('modal-desc')
const modalImg = document.getElementById('modal-img')
const modalPrice = document.getElementById('modal-price')
const modalStock = document.getElementById('modal-stock')
const modalFavBtn = document.getElementById('modal-fav')
let lastFocusedEl = null
let currentModalId = null

function init(){
  populateCategories()
  bindEvents()
  render()
  updateFavCount()
}

function populateCategories(){
  const cats = Array.from(new Set(products.map(p=>p.category)))
  cats.forEach(c=>{
    const opt = document.createElement('option')
    opt.value = c
    opt.textContent = c
    categorySelect.appendChild(opt)
  })
}

function bindEvents(){
  searchInput.addEventListener('input', e=>{
    state.query = e.target.value.toLowerCase()
    render()
  })
  categorySelect.addEventListener('change', e=>{
    state.category = e.target.value
    render()
  })
  viewFavsBtn.addEventListener('click', ()=>{
    state.showingFavs = !state.showingFavs
    viewFavsBtn.setAttribute('aria-pressed', String(state.showingFavs))
    render()
  })
  modal.addEventListener('click', e=>{
    if(e.target.dataset.action === 'close') closeModal()
  })
  document.addEventListener('keydown', e=>{
    if(e.key === 'Escape' && modal.getAttribute('aria-hidden')==='false') closeModal()
  })
}

function render(){
  const list = products.filter(p=>{
    if(state.showingFavs && !state.favorites.has(p.id)) return false
    if(state.category && p.category !== state.category) return false
    if(state.query && !p.name.toLowerCase().includes(state.query) && !p.desc.toLowerCase().includes(state.query)) return false
    return true
  })

  grid.innerHTML = ''
  if(list.length === 0){ empty.hidden = false } else { empty.hidden = true }

  list.forEach(p=>{
    const card = document.createElement('article')
    card.className = 'card'
    card.setAttribute('role','listitem')

    const img = document.createElement('img')
    img.src = p.img
    img.alt = p.name
    img.loading = 'lazy'
    img.width = 400
    img.height = 300

    const h3 = document.createElement('h3')
    h3.textContent = p.name

    const price = document.createElement('p')
    price.className = 'price'
    price.textContent = `$${p.price.toFixed(2)}`

    const actions = document.createElement('div')
    actions.className = 'actions'

    const viewBtn = document.createElement('button')
    viewBtn.textContent = 'Ver'
    viewBtn.addEventListener('click', ()=>openModal(p.id))

    const favBtn = document.createElement('button')
    favBtn.className='favorite-btn'
    favBtn.setAttribute('aria-pressed', state.favorites.has(p.id))
    favBtn.textContent = state.favorites.has(p.id) ? '★' : '☆'
    favBtn.addEventListener('click', ()=> toggleFav(p.id, favBtn))

    actions.append(viewBtn, favBtn)

    card.append(img,h3,price,actions)
    grid.appendChild(card)
  })
}

function toggleFav(id, btnEl){
  if(state.favorites.has(id)){
    state.favorites.delete(id)
    btnEl.textContent = '☆'
    btnEl.setAttribute('aria-pressed','false')
  } else {
    state.favorites.add(id)
    btnEl.textContent = '★'
    btnEl.setAttribute('aria-pressed','true')
  }
  persistFavs()
  updateFavCount()
}

function persistFavs(){
  localStorage.setItem('favs', JSON.stringify(Array.from(state.favorites)))
}

function updateFavCount(){
  favCount.textContent = state.favorites.size
}

function openModal(id){
  const p = products.find(x=>x.id===id)
  if(!p) return
  currentModalId = id
  lastFocusedEl = document.activeElement
  modalTitle.textContent = p.name
  modalDesc.textContent = p.desc
  modalImg.src = p.img
  modalImg.alt = p.name
  modalPrice.textContent = `$${p.price.toFixed(2)}`
  modalStock.textContent = p.stock
  modalFavBtn.textContent = state.favorites.has(id) ? 'Quitar de favoritos' : 'Añadir a favoritos'

  modal.setAttribute('aria-hidden','false')
  const closeBtn = modal.querySelector('.modal-close')
  closeBtn.focus()

  modalFavBtn.onclick = ()=>{
    if(state.favorites.has(id)){
      state.favorites.delete(id)
    } else {
      state.favorites.add(id)
    }
    persistFavs()
    updateFavCount()
    modalFavBtn.textContent = state.favorites.has(id) ? 'Quitar de favoritos' : 'Añadir a favoritos'
    render()
  }
}

function closeModal(){
  modal.setAttribute('aria-hidden','true')
  currentModalId = null
  if(lastFocusedEl) lastFocusedEl.focus()
}

init()