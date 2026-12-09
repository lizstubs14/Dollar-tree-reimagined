import { useMemo, useState } from 'react'
import { ArrowRight, Barcode, Bell, ChevronDown, MapPin, Menu, Search, SlidersHorizontal, Store, TrendingDown, X } from 'lucide-react'

type StorePrice = { name: string; short: string; price: number; accent: string }
type Product = { id: number; name: string; detail: string; unit: string; category: string; image: string; stores: StorePrice[] }

const products: Product[] = [
  { id: 1, name: 'Whole Milk', detail: 'Lucerne · 1 gallon', unit: '$/gal', category: 'Dairy', image: '🥛', stores: [{ name:'Grocery Outlet',short:'GO',price:3.49,accent:'#13784a'},{name:'Vons',short:'V',price:4.79,accent:'#ef8c22'},{name:'Stater Bros',short:'S',price:4.29,accent:'#dc3434'},{name:'Dollar Tree',short:'DT',price:5.25,accent:'#168b45'}] },
  { id: 2, name: 'Large Eggs', detail: 'Eggland’s Best · 18 ct', unit: '$/dozen', category: 'Dairy', image: '🥚', stores: [{ name:'Grocery Outlet',short:'GO',price:5.99,accent:'#13784a'},{name:'Vons',short:'V',price:7.49,accent:'#ef8c22'},{name:'Stater Bros',short:'S',price:6.79,accent:'#dc3434'},{name:'Dollar Tree',short:'DT',price:8.25,accent:'#168b45'}] },
  { id: 3, name: 'Sourdough Bread', detail: 'Local bakery · 24 oz', unit: '$/loaf', category: 'Bakery', image: '🍞', stores: [{ name:'Grocery Outlet',short:'GO',price:3.29,accent:'#13784a'},{name:'Vons',short:'V',price:3.49,accent:'#ef8c22'},{name:'Stater Bros',short:'S',price:3.19,accent:'#dc3434'},{name:'Dollar Tree',short:'DT',price:5.00,accent:'#168b45'}] },
  { id: 4, name: 'Chicken Breast', detail: 'Boneless · per pound', unit: '$/lb', category: 'Meat', image: '🍗', stores: [{ name:'Grocery Outlet',short:'GO',price:3.99,accent:'#13784a'},{name:'Vons',short:'V',price:5.99,accent:'#ef8c22'},{name:'Stater Bros',short:'S',price:4.49,accent:'#dc3434'},{name:'Dollar Tree',short:'DT',price:6.50,accent:'#168b45'}] },
  { id: 5, name: 'Avocado', detail: 'Fresh Hass · each', unit: '$/each', category: 'Produce', image: '🥑', stores: [{ name:'Grocery Outlet',short:'GO',price:0.89,accent:'#13784a'},{name:'Vons',short:'V',price:1.49,accent:'#ef8c22'},{name:'Stater Bros',short:'S',price:1.19,accent:'#dc3434'},{name:'Dollar Tree',short:'DT',price:1.25,accent:'#168b45'}] },
  { id: 6, name: 'Ground Coffee', detail: 'Folgers Classic Roast · 30.5 oz', unit: '$/oz', category: 'Pantry', image: '☕', stores: [{ name:'Grocery Outlet',short:'GO',price:8.99,accent:'#13784a'},{name:'Vons',short:'V',price:11.99,accent:'#ef8c22'},{name:'Stater Bros',short:'S',price:10.49,accent:'#dc3434'},{name:'Dollar Tree',short:'DT',price:12.00,accent:'#168b45'}] },
]

const categories = ['All', 'Dairy', 'Produce', 'Bakery', 'Meat', 'Pantry']

function money(n: number) { return `$${n.toFixed(2)}` }

export default function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState<'low'|'name'>('low')
  const [menuOpen, setMenuOpen] = useState(false)
  const [alerts, setAlerts] = useState(true)

  const filtered = useMemo(() => {
    const list = products.filter(p =>
      (category === 'All' || p.category === category) &&
      `${p.name} ${p.detail}`.toLowerCase().includes(query.toLowerCase())
    )
    return [...list].sort((a,b) => sort === 'name' ? a.name.localeCompare(b.name) : Math.min(...a.stores.map(s=>s.price))-Math.min(...b.stores.map(s=>s.price)))
  }, [query, category, sort])

  const lowCount = products.filter(p => p.stores[0].price === Math.min(...p.stores.map(s => s.price))).length

  return (
    <div className="app">
      <header className="topbar">
        <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Menu /></button>
        <div className="brand"><div className="brand-mark">G</div><span>GrocerGuide</span></div>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <button className="nav-close" aria-label="Close menu" onClick={() => setMenuOpen(false)}><X /></button>
          <a className="active" href="#compare">Compare</a>
          <a href="#stores">Stores</a>
          <a href="#savings">My savings</a>
        </nav>
        <div className="header-actions">
          <button className={alerts ? 'bell active' : 'bell'} aria-label="Toggle price alerts" onClick={() => setAlerts(v=>!v)}><Bell /><span /></button>
          <button className="location"><MapPin /> <span>Big Bear Lake</span> <ChevronDown /></button>
        </div>
      </header>

      {menuOpen && <button className="nav-backdrop" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}

      <main>
        <section className="hero">
          <div>
            <p className="eyebrow"><span /> LIVE LOCAL PRICES</p>
            <h1>Find the best price,<br/><em>without the guesswork.</em></h1>
            <p className="subtitle">Compare everyday groceries across your neighborhood stores.</p>
          </div>
          <div className="savings-card">
            <div className="savings-icon"><TrendingDown /></div>
            <div><span>Best local savings today</span><strong>$18.42</strong></div>
          </div>
        </section>

        <section className="search-section">
          <div className="search-row">
            <label className="search-box">
              <Search />
              <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products, brands, or UPC…" />
              {query && <button aria-label="Clear search" onClick={()=>setQuery('')}><X /></button>}
            </label>
            <button className="scan-button"><Barcode /> Scan a product</button>
          </div>
          <div className="filters">
            <div className="categories">
              {categories.map(c => <button key={c} className={category===c?'selected':''} onClick={()=>setCategory(c)}>{c}</button>)}
            </div>
            <button className="sort-button" onClick={()=>setSort(v=>v==='low'?'name':'low')}><SlidersHorizontal /> Sort: {sort==='low'?'Best price':'Name'}</button>
          </div>
        </section>

        <section className="comparison" id="compare">
          <div className="section-heading">
            <div><p className="eyebrow dark">TODAY'S COMPARISON</p><h2>{filtered.length} products tracked nearby</h2></div>
            <div className="best-count"><span>{lowCount}</span> best deal{lowCount===1?'':'s'} at Grocery Outlet</div>
          </div>

          <div className="product-table">
            <div className="table-head">
              <div>Product</div><div>Grocery Outlet</div><div>Vons</div><div>Stater Bros</div><div>Dollar Tree</div><div></div>
            </div>
            {filtered.map(p => {
              const lowest = Math.min(...p.stores.map(s=>s.price))
              return <article className="product-row" key={p.id}>
                <div className="product-info">
                  <div className="product-image">{p.image}</div>
                  <div><strong>{p.name}</strong><span>{p.detail}</span></div>
                </div>
                {p.stores.map(s => {
                  const isLow = s.price === lowest
                  const gap = s.price-lowest
                  return <div className={isLow?'price-cell low':'price-cell'} key={s.name}>
                    <strong>{money(s.price)}</strong>
                    {isLow && <span className="deal"><TrendingDown /> Best price</span>}
                    {!isLow && <span className="gap">+{gap.toFixed(2)} more</span>}
                  </div>
                })}
                <button className="row-arrow" aria-label={`View ${p.name}`}><ArrowRight /></button>
              </article>
            })}
            {filtered.length===0 && <div className="empty"><Search /><strong>No products found</strong><span>Try another search or category.</span></div>}
          </div>
        </section>

        <section className="stores" id="stores">
          <p className="eyebrow dark">NEARBY STORES</p>
          <div className="store-grid">
            {[['Grocery Outlet','421 W Big Bear Blvd','Our home store','#13784a'],['Vons','42155 Big Bear Blvd','1.2 mi away','#ef8c22'],['Stater Bros','660 W 4th St','2.4 mi away','#dc3434'],['Dollar Tree','40825 Big Bear Blvd','0.8 mi away','#168b45']].map(([name,address,distance,color])=>
              <article className="store-card" key={name as string}><div className="store-logo" style={{background:color as string}}><Store /></div><div><strong>{name}</strong><span>{address}</span></div><p>{distance}</p></article>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
