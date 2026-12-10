import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowLeft, ArrowRight, Check, ChevronDown, Clock3, Heart, MapPin, Minus, Plus, Search, ShoppingBag, SlidersHorizontal, Sparkles, Star, X } from 'lucide-react';
import './styles.css';
import './mobile.css';

const categories = [
  { name: 'All', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=240&q=80' },
  { name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=240&q=80' },
  { name: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=240&q=80' },
  { name: 'Biryani', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=240&q=80' },
  { name: 'Healthy', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=240&q=80' },
  { name: 'Desserts', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=240&q=80' },
  { name: 'Asian', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=240&q=80' },
];

const restaurants = [
  { id: 1, name: 'The Pizza Bakery', cuisine: 'Pizza, Italian, Pasta', category: 'Pizza', rating: '4.8', time: '25-30 min', price: 249, dish: 'Margherita pizza', offer: '50% OFF up to ₹100', image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=800&q=80', color: 'coral' },
  { id: 2, name: 'Burger & Co.', cuisine: 'Burgers, American, Fast Food', category: 'Burgers', rating: '4.6', time: '20-25 min', price: 199, dish: 'Classic cheeseburger', offer: 'FREE DELIVERY', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80', color: 'green' },
  { id: 3, name: 'Biryani House', cuisine: 'Biryani, North Indian, Kebabs', category: 'Biryani', rating: '4.7', time: '30-35 min', price: 279, dish: 'Chicken biryani', offer: '₹125 OFF above ₹399', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80', color: 'coral' },
  { id: 4, name: 'The Green Bowl', cuisine: 'Healthy, Salads, Bowls', category: 'Healthy', rating: '4.9', time: '20-30 min', price: 229, dish: 'Garden goodness bowl', offer: '20% OFF up to ₹80', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80', color: 'green' },
  { id: 5, name: 'Sweet Truth', cuisine: 'Desserts, Cakes, Bakery', category: 'Desserts', rating: '4.8', time: '25-35 min', price: 179, dish: 'Chocolate celebration cake', offer: '30% OFF up to ₹100', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80', color: 'coral' },
  { id: 6, name: 'The Noodle Story', cuisine: 'Asian, Chinese, Noodles', category: 'Asian', rating: '4.5', time: '30-40 min', price: 219, dish: 'Signature noodles', offer: 'FREE DELIVERY', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80', color: 'green' },
];

function App() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [sort, setSort] = useState('Recommended');
  const [location, setLocation] = useState('Indiranagar, Bangalore');
  const [editingLocation, setEditingLocation] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const filtered = restaurants.filter((restaurant) => {
    const matchesCategory = category === 'All' || restaurant.category === category;
    const matchesSearch = `${restaurant.name} ${restaurant.cuisine} ${restaurant.dish}`.toLowerCase().includes(search.toLowerCase().trim());
    return matchesCategory && matchesSearch && (!showFavorites || favorites.includes(restaurant.id));
  }).sort((first, second) => sort === 'Rating' ? Number(second.rating) - Number(first.rating) : sort === 'Delivery time' ? parseInt(first.time) - parseInt(second.time) : 0);
  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  const total = restaurants.reduce((sum, restaurant) => sum + restaurant.price * (cart[restaurant.id] || 0), 0);

  function changeQuantity(id, amount) {
    setOrderPlaced(false);
    setCart((current) => {
      const next = { ...current, [id]: Math.max(0, (current[id] || 0) + amount) };
      if (!next[id]) delete next[id];
      return next;
    });
  }

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="#home" aria-label="goodfood home"><span className="brand-mark"><span>g</span></span>goodfood<span className="brand-dot">.</span></a>
          <div className="location-wrap">
            <MapPin size={19} className="location-icon" />
            <div className="location-text"><span>DELIVERING TO</span>{editingLocation ? <input autoFocus aria-label="Delivery location" value={location} onChange={(event) => setLocation(event.target.value)} onBlur={() => setEditingLocation(false)} onKeyDown={(event) => event.key === 'Enter' && setEditingLocation(false)} /> : <button onClick={() => setEditingLocation(true)}>{location || 'Set your location'} <ChevronDown size={14} /></button>}</div>
          </div>
          <nav className="nav-actions" aria-label="Main navigation">
            <button className={`nav-link ${showFavorites ? 'active' : ''}`} onClick={() => setShowFavorites(!showFavorites)}><Heart size={19} fill={showFavorites ? 'currentColor' : 'none'} /> <span>Favorites</span></button>
            <button className="cart-button" onClick={() => setCartOpen(true)}><ShoppingBag size={19} /><span>Cart</span><b>{cartCount}</b></button>
          </nav>
        </div>
      </header>

      <main id="home">
        <section className="hero shell">
          <div className="hero-copy">
            <div className="hero-eyebrow"><Sparkles size={15} /> GOOD FOOD, GOOD MOOD</div>
            <h1>Your cravings,<br /><em>delivered.</em></h1>
            <p>The best meals from your favorite local spots, delivered right to your door.</p>
            <label className="search-box"><Search size={21} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search for restaurants or dishes" /><span>Search</span></label>
            <div className="hero-note"><span className="note-icon"><Check size={12} /></span> Great food is just a few clicks away</div>
          </div>
          <div className="hero-image" role="img" aria-label="A delicious spread of food" />
          <div className="hero-stamp"><span>MADE FOR</span><strong>food<br />lovers</strong><span>✳</span></div>
        </section>

        <section className="categories shell" aria-labelledby="categories-heading">
          <div className="section-heading"><div><span className="eyebrow">A LITTLE SOMETHING FOR EVERYONE</span><h2 id="categories-heading">What's on your mind?</h2></div><div className="heading-note">Pick a craving <ArrowDown size={16} /></div></div>
          <div className="category-list">{categories.map((item) => <button key={item.name} className={`category ${category === item.name ? 'selected' : ''}`} onClick={() => setCategory(item.name)}><span className="category-image"><img src={item.image} alt="" /></span><span>{item.name}</span></button>)}</div>
        </section>

        <section className="restaurants shell" aria-labelledby="restaurants-heading">
          <div className="section-heading restaurant-heading"><div><span className="eyebrow">THE GOOD STUFF, NEAR YOU</span><h2 id="restaurants-heading">{showFavorites ? 'Your favorites' : 'Restaurants to love'} <span className="heading-spark">✳</span></h2><p>Handpicked spots for your next great meal.</p></div><label className="sort-control"><SlidersHorizontal size={16} /><span>Sort by:</span><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort restaurants"><option>Recommended</option><option>Rating</option><option>Delivery time</option></select><ChevronDown size={14} /></label></div>
          <div className="results-line"><span>{filtered.length} {filtered.length === 1 ? 'place' : 'places'} to explore</span><span>DELIVERING HAPPINESS, DAILY <span className="tiny-star">✳</span></span></div>
          {filtered.length ? <div className="restaurant-grid">{filtered.map((restaurant) => <article className="restaurant-card" key={restaurant.id}>
            <button className="card-image-button" onClick={() => setSelected(restaurant)} aria-label={`View ${restaurant.name}`}><img src={restaurant.image} alt={restaurant.dish} /><span className={`offer ${restaurant.color}`}>{restaurant.offer}</span></button>
            <button className={`favorite-button ${favorites.includes(restaurant.id) ? 'is-favorite' : ''}`} onClick={() => toggleFavorite(restaurant.id)} aria-label={`${favorites.includes(restaurant.id) ? 'Remove' : 'Add'} ${restaurant.name} ${favorites.includes(restaurant.id) ? 'from' : 'to'} favorites`}><Heart size={19} fill={favorites.includes(restaurant.id) ? 'currentColor' : 'none'} /></button>
            <button className="card-info" onClick={() => setSelected(restaurant)}><span className="card-title"><strong>{restaurant.name}</strong><span className="rating"><Star size={12} fill="currentColor" /> {restaurant.rating}</span></span><span className="cuisine">{restaurant.cuisine}</span><span className="card-bottom"><span><Clock3 size={15} /> {restaurant.time}</span><span className="dot-separator">•</span><span>₹{restaurant.price} for one</span><ArrowRight size={18} className="card-arrow" /></span></button>
          </article>)}</div> : <div className="empty-state"><Search size={28} /><h3>No places found</h3><p>Try another search or explore a different craving.</p><button onClick={() => { setSearch(''); setCategory('All'); setShowFavorites(false); }}>See all restaurants</button></div>}
        </section>
      </main>
      <footer><div className="shell footer-inner"><a className="brand footer-brand" href="#home"><span className="brand-mark"><span>g</span></span>goodfood<span className="brand-dot">.</span></a><p>Good food. Good mood. Good days.</p><span>Made for hungry people, everywhere.</span></div></footer>

      {selected && <div className="overlay" onClick={() => setSelected(null)}><div className="modal restaurant-modal" role="dialog" aria-modal="true" aria-label={selected.name} onClick={(event) => event.stopPropagation()}><button className="close-button" onClick={() => setSelected(null)} aria-label="Close"><X size={20} /></button><img className="modal-image" src={selected.image} alt={selected.dish} /><div className="modal-content"><span className="eyebrow">YOUR NEXT GREAT MEAL</span><h2>{selected.name}</h2><p>{selected.cuisine}</p><div className="modal-meta"><span className="rating"><Star size={12} fill="currentColor" /> {selected.rating}</span><span><Clock3 size={16} /> {selected.time}</span></div><div className="menu-divider" /><span className="eyebrow">POPULAR RIGHT NOW</span><div className="menu-item"><div><strong>{selected.dish}</strong><p>Freshly prepared, just for you.</p><b>₹{selected.price}</b></div><button className="add-button" onClick={() => changeQuantity(selected.id, 1)}><Plus size={16} /> ADD {cart[selected.id] ? `(${cart[selected.id]})` : ''}</button></div><button className="view-cart" onClick={() => { setSelected(null); setCartOpen(true); }}>View cart <ArrowRight size={18} /></button></div></div></div>}

      {cartOpen && <div className="overlay" onClick={() => setCartOpen(false)}><aside className="cart-panel" role="dialog" aria-modal="true" aria-label="Your cart" onClick={(event) => event.stopPropagation()}><div className="cart-header"><div><span className="eyebrow">SOMETHING GOOD IS COMING</span><h2>Your cart</h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close cart"><X size={21} /></button></div>{orderPlaced ? <div className="cart-empty"><span className="empty-bag success"><Check size={28} /></span><h3>Order placed!</h3><p>Your demo order is confirmed. Thanks for stopping by.</p><button onClick={() => { setOrderPlaced(false); setCartOpen(false); }}>Explore more</button></div> : cartCount === 0 ? <div className="cart-empty"><span className="empty-bag"><ShoppingBag size={28} /></span><h3>Your cart is empty</h3><p>Looks like it's time to find something delicious.</p><button onClick={() => setCartOpen(false)}><ArrowLeft size={16} /> Explore restaurants</button></div> : <><div className="cart-items">{restaurants.filter((restaurant) => cart[restaurant.id]).map((restaurant) => <div className="cart-item" key={restaurant.id}><img src={restaurant.image} alt="" /><div className="cart-item-info"><strong>{restaurant.dish}</strong><span>{restaurant.name}</span><b>₹{restaurant.price * cart[restaurant.id]}</b></div><div className="quantity"><button onClick={() => changeQuantity(restaurant.id, -1)} aria-label={`Remove one ${restaurant.dish}`}><Minus size={14} /></button><span>{cart[restaurant.id]}</span><button onClick={() => changeQuantity(restaurant.id, 1)} aria-label={`Add one ${restaurant.dish}`}><Plus size={14} /></button></div></div>)}</div><div className="cart-summary"><div><span>Subtotal</span><strong>₹{total}</strong></div><p>Delivery charges calculated at checkout.</p><button onClick={() => { setCart({}); setOrderPlaced(true); }}>Place demo order <ArrowRight size={18} /></button><small>This is a demo. No payment will be collected.</small></div></>}</aside></div>}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);