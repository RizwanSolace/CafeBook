import { useState } from 'react';
import { ArrowDownRight, ArrowRight, ChevronDown, Coffee, Facebook, Instagram, Mail, Menu, Quote, Sparkles, Twitter, Wind, X } from 'lucide-react';

type Category = { name: string; description: string; image: string; size: 'large' | 'standard' };
type Book = { title: string; author: string; category: string; price: string; image: string; accent: string };
type Author = { name: string; genre: string; image: string };
type Aroma = { note: string; detail: string };

const photo = {
  hero: 'https://images.pexels.com/photos/904616/pexels-photo-904616.jpeg?auto=compress&cs=tinysrgb&w=1800',
  shelves: 'https://images.pexels.com/photos/34149049/pexels-photo-34149049.jpeg?auto=compress&cs=tinysrgb&w=1100',
  haven: 'https://images.pexels.com/photos/13278838/pexels-photo-13278838.jpeg?auto=compress&cs=tinysrgb&w=1500',
  reading: 'https://images.pexels.com/photos/5864350/pexels-photo-5864350.jpeg?auto=compress&cs=tinysrgb&w=1200',
  table: 'https://images.pexels.com/photos/192928/pexels-photo-192928.jpeg?auto=compress&cs=tinysrgb&w=1000',
  aroma: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=1200',
};

const categories: Category[] = [
  { name: 'Fiction', description: 'New worlds, familiar feelings, unforgettable voices.', image: 'https://images.pexels.com/photos/176103/pexels-photo-176103.jpeg?auto=compress&cs=tinysrgb&w=850', size: 'large' },
  { name: 'Non-Fiction', description: 'Ideas to live with, learn from, and return to.', image: 'https://images.pexels.com/photos/6554538/pexels-photo-6554538.jpeg?auto=compress&cs=tinysrgb&w=850', size: 'standard' },
  { name: 'Mystery & Thriller', description: 'One more chapter. Then one more.', image: 'https://images.pexels.com/photos/9490662/pexels-photo-9490662.jpeg?auto=compress&cs=tinysrgb&w=850', size: 'standard' },
  { name: 'Romance', description: 'Stories of the heart, in all its weather.', image: 'https://images.pexels.com/photos/20360856/pexels-photo-20360856.jpeg?auto=compress&cs=tinysrgb&w=850', size: 'large' },
  { name: 'Classics', description: 'The books that made the bookshelves.', image: 'https://images.pexels.com/photos/7095568/pexels-photo-7095568.jpeg?auto=compress&cs=tinysrgb&w=850', size: 'standard' },
  { name: 'Self Development', description: 'Small shifts, lasting change.', image: 'https://images.pexels.com/photos/192928/pexels-photo-192928.jpeg?auto=compress&cs=tinysrgb&w=850', size: 'standard' },
  { name: 'Poetry', description: 'A little more beauty in the everyday.', image: 'https://images.pexels.com/photos/35428646/pexels-photo-35428646.jpeg?auto=compress&cs=tinysrgb&w=850', size: 'standard' },
  { name: "Children's Books", description: 'For the readers just beginning to wander.', image: 'https://images.pexels.com/photos/9490662/pexels-photo-9490662.jpeg?auto=compress&cs=tinysrgb&w=850', size: 'large' },
];

const books: Book[] = [
  { title: 'The Midnight Library', author: 'Matt Haig', category: 'Fiction', price: 'A$24.99', image: 'https://images.pexels.com/photos/176103/pexels-photo-176103.jpeg?auto=compress&cs=tinysrgb&w=650', accent: '#68715b' },
  { title: 'The Alchemist', author: 'Paulo Coelho', category: 'Classics', price: 'A$19.99', image: 'https://images.pexels.com/photos/9490662/pexels-photo-9490662.jpeg?auto=compress&cs=tinysrgb&w=650', accent: '#a97654' },
  { title: 'Atomic Habits', author: 'James Clear', category: 'Self Development', price: 'A$29.99', image: 'https://images.pexels.com/photos/6554538/pexels-photo-6554538.jpeg?auto=compress&cs=tinysrgb&w=650', accent: '#7d8068' },
  { title: 'Norwegian Wood', author: 'Haruki Murakami', category: 'Fiction', price: 'A$22.99', image: 'https://images.pexels.com/photos/20360856/pexels-photo-20360856.jpeg?auto=compress&cs=tinysrgb&w=650', accent: '#9f7660' },
  { title: 'Pride and Prejudice', author: 'Jane Austen', category: 'Classics', price: 'A$18.99', image: 'https://images.pexels.com/photos/7095568/pexels-photo-7095568.jpeg?auto=compress&cs=tinysrgb&w=650', accent: '#5f6d5d' },
  { title: 'The Book Thief', author: 'Markus Zusak', category: 'Historical Fiction', price: 'A$21.99', image: 'https://images.pexels.com/photos/192928/pexels-photo-192928.jpeg?auto=compress&cs=tinysrgb&w=650', accent: '#896e5b' },
];

const authors: Author[] = [
  { name: 'Mira Bellamy', genre: 'Literary fiction', image: 'https://images.pexels.com/photos/7968065/pexels-photo-7968065.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Clara Wren', genre: 'Poetry & essays', image: 'https://images.pexels.com/photos/38637994/pexels-photo-38637994.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { name: 'Theo Hart', genre: 'Memoir', image: 'https://images.pexels.com/photos/35428646/pexels-photo-35428646.jpeg?auto=compress&cs=tinysrgb&w=600' },
];

const aromaNotes: Aroma[] = [
  { note: 'Fresh espresso', detail: 'A roasted, caramel warmth near the counter.' },
  { note: 'Cinnamon pastry', detail: 'Soft spice drifting through the reading tables.' },
  { note: 'Old pages', detail: 'Paper, ink, and wooden shelves after rain.' },
];

function Logo({ light = false }: { light?: boolean }) {
  return <div className={`logo ${light ? 'logo-light' : ''}`}><img className="logo-mark" src="/cozy-quill-logo-dark.png" alt="" /><span><strong>The Cozy Quill</strong><small>Cafe bookshop</small></span></div>;
}

function SectionLabel({ children, light = false }: { children: string; light?: boolean }) {
  return <span className={`section-label ${light ? 'section-label-light' : ''}`}>{children}</span>;
}

function App() { //work
  const [menuOpen, setMenuOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const goTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); };

  return <div className="bookstore-page">
    <header className="site-nav">
      <button className="mobile-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation">{menuOpen ? <X size={23} /> : <Menu size={23} />}</button>
      <button className="nav-brand" onClick={() => goTo('home')}><Logo light /></button>
      <nav className={menuOpen ? 'nav-menu nav-menu-open' : 'nav-menu'}>
        <button onClick={() => goTo('home')}>Home</button><button className="current" onClick={() => goTo('books')}>Books</button><button onClick={() => goTo('collections')}>Collections</button><button onClick={() => goTo('aroma')}>Cafe Aroma</button><button onClick={() => goTo('authors')}>Authors</button><button onClick={() => goTo('about')}>About</button><button onClick={() => goTo('contact')}>Contact</button>
      </nav>
      <button className="nav-note" onClick={() => goTo('blind-date')}>A little shop for big stories <ArrowDownRight size={16} /></button>
    </header>

    <main>
      <section id="home" className="book-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(34,25,19,.82), rgba(34,25,19,.34), rgba(34,25,19,.1)), url(${photo.hero})` }}>
        <div className="hero-copy"><div className="hero-title-lockup"><img src="/cozy-quill-logo-dark.png" alt="The Cozy Quill logo" /><SectionLabel light>Cafe bookshop · Est. 2014</SectionLabel></div><h1>Coffee, Books<br /><em>& Quiet Corners.</em></h1><p>Discover thoughtfully chosen books with fresh espresso, warm pastry, and a table waiting by the shelves.</p><div className="hero-scent"><Coffee size={17} /><span>Fresh espresso, cinnamon pastry, polished wood, and the quiet perfume of paper.</span></div><div className="hero-buttons"><button className="paper-button" onClick={() => goTo('books')}>Explore books <ArrowRight size={16} /></button><button className="quiet-button" onClick={() => goTo('aroma')}>Cafe aroma</button></div></div><div className="hero-cafe-scene" aria-label="Coffee and books at The Cozy Quill"><img className="hero-scene-main" src={photo.aroma} alt="Fresh coffee in a cafe" /><img className="hero-scene-book" src={photo.table} alt="Books beside a cafe table" /><span><Wind size={15} /> roasted coffee meets new pages</span></div><div className="hero-side-note">A cafe bookshop for<br /><em>the beautifully curious</em></div><div className="hero-scroll">Scroll to wander <ChevronDown size={14} /></div>
      </section>

      <section className="welcome-section paper-section torn-section" id="about"><div className="welcome-copy"><SectionLabel>A note from our shelves</SectionLabel><h2>Welcome to<br /><em>The Bookshop</em></h2><p>From timeless classics to contemporary favourites, every book on our shelves has been chosen with readers in mind.</p><p>We believe a bookshop should feel like an invitation: take your time, browse a little longer, and leave with something you didn't know you were looking for.</p><div className="handwritten"><Quote size={20} /><span>Every shelf holds a story waiting to be discovered.</span><small>— Mara, bookseller</small></div></div><div className="welcome-image framed-image"><img src={photo.shelves} alt="Warm wooden bookstore shelves filled with books" /><span className="image-stamp">The Cozy<br />Quill</span></div></section>

      <section className="aroma-section" id="aroma"><div className="aroma-image"><img src={photo.aroma} alt="Fresh coffee with steam in a cozy cafe" /><span><Wind size={16} /> Morning roast on the air</span></div><div className="aroma-copy"><SectionLabel>Cafe atmosphere</SectionLabel><h2>The Smell of<br /><em>a Story Starting</em></h2><p>Step inside and the cafe meets you first: roasted beans, warm pastry, polished wood, and pages turning slowly beside a cup.</p><div className="aroma-notes">{aromaNotes.map((item, index) => <article key={item.note}><strong>0{index + 1}</strong><div><h3>{item.note}</h3><p>{item.detail}</p></div></article>)}</div><button className="underlined-link aroma-link" onClick={() => goTo('contact')}>Reserve a table by the shelves <Sparkles size={15} /></button></div></section>

      <section className="shelves-section olive-section" id="collections"><div className="section-heading-row"><div><SectionLabel light>Find your next chapter</SectionLabel><h2>Explore the <em>Shelves</em></h2></div><p>There is a different kind of magic<br />waiting on every shelf.</p></div><div className="category-grid">{categories.map((category, index) => <button className={`category-card category-${category.size}`} key={category.name} onClick={() => goTo('books')}><img src={category.image} alt={`${category.name} books`} /><div className="category-shade" /><div className="category-content"><span>0{index + 1}</span><h3>{category.name}</h3><p>{category.description}</p><strong>Explore <ArrowRight size={14} /></strong></div></button>)}</div></section>

      <section className="featured-section paper-section torn-section" id="books"><div className="section-heading-row dark-row"><div><SectionLabel>Carefully chosen</SectionLabel><h2>On Our <em>Shelves</em></h2></div><p>Books to read, gift, underline,<br />and keep close.</p></div><div className="book-grid">{books.map((book, index) => <article className="book-tile" key={book.title}><div className="book-art" style={{ backgroundColor: book.accent }}><img src={book.image} alt={`${book.title} book cover`} /><span className="book-ribbon">The Cozy Quill</span><span className="book-number">0{index + 1}</span></div><div className="book-info"><span>{book.category}</span><h3>{book.title}</h3><p>{book.author}</p><div><strong>{book.price}</strong><button onClick={() => goTo('contact')}>View book <ArrowRight size={14} /></button></div></div></article>)}</div><button className="underlined-link" onClick={() => goTo('contact')}>Browse the full bookshop <ArrowRight size={16} /></button></section>

      <section className="blind-date-section" id="blind-date"><div className="blind-date-art"><div className="paper-scrap scrap-top">A story chosen<br />especially for you</div><div className="mystery-book"><div className="mystery-cover"><span>The Cozy Quill</span><strong>Read<br />without<br />knowing.</strong><small>A BLIND DATE<br />WITH A BOOK</small></div><div className="twine" /></div><div className="paper-scrap scrap-bottom">Genre · Mood · A little mystery</div></div><div className="blind-date-copy"><SectionLabel light>Our most curious parcel</SectionLabel><h2>Blind Date<br /><em>With a Book</em></h2><p className="blind-lead">Choose your preferences. Leave the title to us.</p><p>Tell us what you like to read, the kind of mood you’re in, and we’ll wrap up a story we think you’ll love. A little serendipity, sent in the post.</p><div className="clues"><span>01 · A secret title</span><span>02 · A personal note</span><span>03 · A story to keep</span></div><div className="blind-footer"><strong>A$29.99</strong><button className="paper-button" onClick={() => goTo('contact')}>Discover the experience <ArrowRight size={15} /></button></div></div></section>

      <section className="picks-section paper-section"><div className="section-heading-row dark-row"><div><SectionLabel>Notes in the margins</SectionLabel><h2>From Our <em>Booksellers</em></h2></div><p>The personal recommendations<br />we’re taking home ourselves.</p></div><div className="picks-grid"><article className="pick-feature"><img src={photo.table} alt="Stack of books in warm afternoon light" /><div className="pick-caption"><span>01 · Mara recommends</span><h3>A quiet afternoon<br /><em>in good company</em></h3><p>“The kind of story that makes you look up from the page and notice the light has changed.”</p><strong>The Midnight Library · Matt Haig</strong></div></article><div className="pick-list"><article><span>02</span><div><h3>The Summer Book</h3><p>Tove Jansson</p><small>“For salt air, small islands, and the wisdom of grandmothers.”</small></div></article><article><span>03</span><div><h3>Tomorrow, and Tomorrow, and Tomorrow</h3><p>Gabrielle Zevin</p><small>“A friendship story with enough heart to fill a whole bookshelf.”</small></div></article><article><span>04</span><div><h3>The Book of Delights</h3><p>Ross Gay</p><small>“Tiny celebrations for days that need a little more noticing.”</small></div></article></div></div></section>

      <section className="haven-section olive-section" id="about"><div className="haven-image"><img src={photo.haven} alt="Atmospheric reading room with wooden shelves and a leather chair" /><span>Come in, stay awhile</span></div><div className="haven-copy"><SectionLabel light>More than a place to buy books</SectionLabel><h2>A Haven<br /><em>for Readers</em></h2><p>The Cozy Quill is more than a place to buy books. It is a place to slow down, browse a little longer, discover something unexpected and find your next favourite story.</p><div className="haven-features"><div><strong>01</strong><span>Curated<br />Collections</span></div><div><strong>02</strong><span>Independent<br />Authors</span></div><div><strong>03</strong><span>Reading<br />Recommendations</span></div><div><strong>04</strong><span>Literary<br />Events</span></div></div></div></section>

      <section className="community-section paper-section" id="authors"><div className="section-heading-row dark-row"><div><SectionLabel>Words worth sharing</SectionLabel><h2>Stories & Their <em>Creators</em></h2></div><p>Meet a few of the voices<br />we love to place in your hands.</p></div><div className="community-layout"><div className="author-grid">{authors.map((author) => <article className="author-tile" key={author.name}><img src={author.image} alt={author.name} /><div><span>{author.genre}</span><h3>{author.name}</h3><button>Discover their work <ArrowRight size={14} /></button></div></article>)}</div><aside className="community-card"><SectionLabel>In the community</SectionLabel><h3>There’s always<br /><em>room at the table.</em></h3><ul><li><span>Book Clubs</span><ArrowRight size={15} /></li><li><span>Author Events</span><ArrowRight size={15} /></li><li><span>Reading Groups</span><ArrowRight size={15} /></li></ul><img src={photo.reading} alt="Cozy armchair beside a bookshelf" /></aside></div></section>

      <section className="newsletter-section"><div><SectionLabel light>A letter from our shelves</SectionLabel><h2>Stay in the <em>Story</em></h2><p>New books, thoughtful recommendations and literary discoveries from The Cozy Quill.</p></div>{subscribed ? <div className="success-message">Thank you for joining our reading list.</div> : <form onSubmit={(event) => { event.preventDefault(); if (email) setSubscribed(true); }}><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" required /><button>Subscribe <ArrowRight size={15} /></button></form>}</section>
    </main>

    <footer className="bookstore-footer" id="contact"><div className="footer-grid"><div className="footer-brand"><Logo /><p>Independent booksellers<br />for curious minds.</p><div className="social-row"><a href="#" aria-label="Instagram"><Instagram size={16} /></a><a href="#" aria-label="Facebook"><Facebook size={16} /></a><a href="#" aria-label="Twitter"><Twitter size={16} /></a></div></div><div><h4>Explore</h4><button onClick={() => goTo('books')}>Books</button><button onClick={() => goTo('collections')}>Collections</button><button onClick={() => goTo('authors')}>Authors</button></div><div><h4>The Cozy Quill</h4><button onClick={() => goTo('about')}>About</button><button onClick={() => goTo('contact')}>Contact</button><button onClick={() => goTo('blind-date')}>Blind Date With a Book</button></div><div className="footer-contact"><h4>Come say hello</h4><p>14 Quill Lane<br />Brunswick East, VIC</p><p><Mail size={14} /> hello@thecozyquill.au</p></div></div><div className="footer-bottom"><span>© 2024 The Cozy Quill</span><span>Stories worth keeping.</span></div></footer>
  </div>;
}

export default App;
