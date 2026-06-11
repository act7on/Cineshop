// ============================================
// CineShop - Movie Purchasing Site
// Simulated React + Django + MySQL Architecture
// Built by a Rookie Student with ❤️
// ============================================

// --- DATABASE SIMULATION (MySQL equivalent) ---
const DB = {
  movies: [
    {
      id: 1, title: "Quantum Horizons", year: 2024, rating: 8.7,
      price: 14.99, genre: ["Sci-Fi", "Thriller"], duration: "2h 28m",
      director: "Elena Vasquez", cast: ["Chris Hemsworth", "Lupita Nyong'o", "Oscar Isaac"],
      description: "A quantum physicist discovers a portal to parallel dimensions, but each jump threatens to collapse reality itself. A mind-bending thriller that redefines the genre.",
      image: "http://static.photos/technology/640x360/1",
      featured: true, stock: 50, sold: 2340
    },
    {
      id: 2, title: "The Last Garden", year: 2024, rating: 9.1,
      price: 19.99, genre: ["Drama", "Romance"], duration: "2h 15m",
      director: "Park Chan-wook", cast: ["Saoirse Ronan", "Andrew Garfield"],
      description: "In a world where nature is dying, two botanists fight to save the last living garden while discovering love blooming between them.",
      image: "http://static.photos/nature/640x360/2",
      featured: true, stock: 35, sold: 3120
    },
    {
      id: 3, title: "Neon Samurai", year: 2024, rating: 8.4,
      price: 12.99, genre: ["Action", "Sci-Fi"], duration: "2h 05m",
      director: "Riley Scott", cast: ["John Boyega", "Rinko Kikuchi", "Idris Elba"],
      description: "In a cyberpunk Tokyo, a rogue samurai battles corporate overlords with a plasma katana and raw determination.",
      image: "http://static.photos/abstract/640x360/3",
      featured: true, stock: 100, sold: 1890
    },
    {
      id: 4, title: "Echoes of Tomorrow", year: 2023, rating: 7.8,
      price: 9.99, genre: ["Thriller", "Mystery"], duration: "1h 52m",
      director: "Jordan Peele", cast: ["Daniel Kaluuya", "Florence Pugh"],
      description: "A woman starts receiving messages from her future self, warning of a catastrophic event. But can she trust herself?",
      image: "http://static.photos/vintage/640x360/4",
      featured: false, stock: 80, sold: 1560
    },
    {
      id: 5, title: "Galactic Paws", year: 2024, rating: 8.9,
      price: 16.99, genre: ["Animation", "Comedy"], duration: "1h 45m",
      director: "Hayao Miyazaki", cast: ["Zendaya (voice)", "Ryan Reynolds (voice)"],
      description: "A space-faring cat and her loyal dog copilot must save the universe from an evil hamster empire. Hilarious and heartwarming!",
      image: "http://static.photos/minimal/640x360/5",
      featured: false, stock: 200, sold: 4210
    },
    {
      id: 6, title: "Scarlet Protocol", year: 2023, rating: 8.2,
      price: 11.99, genre: ["Action", "Thriller"], duration: "2h 10m",
      director: "David Leitch", cast: ["Margot Robbie", "Pedro Pascal", "Simu Liu"],
      description: "An ex-spy is pulled back into the game when a shadowy organization threatens global security with stolen weapon tech.",
      image: "http://static.photos/red/640x360/6",
      featured: false, stock: 60, sold: 2780
    },
    {
      id: 7, title: "Deep Blue Mystery", year: 2024, rating: 7.5,
      price: 10.99, genre: ["Mystery", "Adventure"], duration: "2h 20m",
      director: "James Cameron", cast: ["Cate Blanchett", "Jason Momoa"],
      description: "A deep-sea expedition uncovers an ancient underwater civilization with secrets that could change human history forever.",
      image: "http://static.photos/blue/640x360/7",
      featured: false, stock: 45, sold: 1230
    },
    {
      id: 8, title: "The Comedian", year: 2024, rating: 8.0,
      price: 8.99, genre: ["Comedy", "Drama"], duration: "1h 58m",
      director: "Greta Gerwig", cast: ["Margot Robbie", "Ryan Gosling", "Awkwafina"],
      description: "A stand-up comedian's life unravels hilariously when she accidentally becomes a viral sensation for all the wrong reasons.",
      image: "http://static.photos/people/640x360/8",
      featured: false, stock: 150, sold: 3450
    },
    {
      id: 9, title: "Frozen Wasteland", year: 2023, rating: 7.9,
      price: 13.99, genre: ["Horror", "Thriller"], duration: "1h 48m",
      director: "Ari Aster", cast: ["Toni Collette", "Adam Driver"],
      description: "Stranded in an Arctic research station, scientists discover they're not alone—and what's outside wants in.",
      image: "http://static.photos/monochrome/640x360/9",
      featured: false, stock: 70, sold: 1670
    },
    {
      id: 10, title: "Dragon Empire", year: 2024, rating: 8.6,
      price: 15.99, genre: ["Fantasy", "Adventure"], duration: "2h 35m",
      director: "Denis Villeneuve", cast: ["Timothée Chalamet", "Zendaya", "Javier Bardem"],
      description: "In a world where dragons choose their riders, a young outcast rises to unite warring kingdoms against an ancient darkness.",
      image: "http://static.photos/nature/640x360/10",
      featured: false, stock: 90, sold: 2900
    },
    {
      id: 11, title: "Code Black", year: 2024, rating: 8.3,
      price: 12.99, genre: ["Thriller", "Sci-Fi"], duration: "2h 02m",
      director: "Christopher Nolan", cast: ["Robert Pattinson", "Anya Taylor-Joy"],
      description: "A hacker discovers an AI that has been secretly running the world's governments. Now someone wants her dead.",
      image: "http://static.photos/technology/640x360/11",
      featured: false, stock: 55, sold: 2100
    },
    {
      id: 12, title: "Love in Kyoto", year: 2024, rating: 7.6,
      price: 9.99, genre: ["Romance", "Drama"], duration: "1h 55m",
      director: "Celine Song", cast: ["Gemma Chan", "Steven Yeun"],
      description: "Two childhood friends reunite in Kyoto after 20 years, discovering that some connections transcend time and distance.",
      image: "http://static.photos/travel/640x360/12",
      featured: false, stock: 120, sold: 1890
    }
  ],

  users: JSON.parse(localStorage.getItem('cineshop_users') || '[]'),
  currentUser: JSON.parse(localStorage.getItem('cineshop_current_user') || 'null'),
  orders: JSON.parse(localStorage.getItem('cineshop_orders') || '[]'),

  save() {
    localStorage.setItem('cineshop_users', JSON.stringify(this.users));
    localStorage.setItem('cineshop_current_user', JSON.stringify(this.currentUser));
    localStorage.setItem('cineshop_orders', JSON.stringify(this.orders));
  }
};

// --- STATE MANAGEMENT (React-like) ---
const State = {
  cart: JSON.parse(localStorage.getItem('cineshop_cart') || '[]'),
  view: 'home',
  selectedMovie: null,
  searchQuery: '',
  selectedGenre: 'All',
  showCart: false,
  showAuth: false,
  authMode: 'login',
  showCheckout: false,
  showOrders: false,
  notification: null,

  notify(message, type = 'success') {
    this.notification = { message, type };
    render();
    setTimeout(() => { this.notification = null; render(); }, 3000);
  },

  addToCart(movieId) {
    const exists = this.cart.find(item => item.id === movieId);
    if (exists) {
      this.notify('Already in your cart!', 'warning');
      return;
    }
    const movie = DB.movies.find(m => m.id === movieId);
    this.cart.push({ ...movie, qty: 1 });
    localStorage.setItem('cineshop_cart', JSON.stringify(this.cart));
    this.notify(`${movie.title} added to cart! 🛒`);
    render();
  },

  removeFromCart(movieId) {
    this.cart = this.cart.filter(item => item.id !== movieId);
    localStorage.setItem('cineshop_cart', JSON.stringify(this.cart));
    render();
  },

  getCartTotal() {
    return this.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  },

  getCartCount() {
    return this.cart.reduce((sum, item) => sum + item.qty, 0);
  },

  checkout(paymentData) {
    if (!DB.currentUser) {
      this.showAuth = true;
      this.showCheckout = false;
      this.notify('Please login to complete purchase', 'error');
      render();
      return;
    }
    const order = {
      id: Date.now(),
      userId: DB.currentUser.email,
      items: [...this.cart],
      total: this.getCartTotal(),
      date: new Date().toISOString(),
      ...paymentData
    };
    DB.orders.push(order);
    DB.save();
    this.cart = [];
    localStorage.setItem('cineshop_cart', JSON.stringify(this.cart));
    this.showCheckout = false;
    this.showCart = false;
    this.notify('Purchase complete! 🎉 Enjoy your movies!');
    render();
  },

  login(email, password) {
    const user = DB.users.find(u => u.email === email && u.password === password);
    if (user) {
      DB.currentUser = user;
      DB.save();
      this.showAuth = false;
      this.notify(`Welcome back, ${user.name}! 👋`);
      render();
    } else {
      this.notify('Invalid email or password', 'error');
      render();
    }
  },

  register(name, email, password) {
    if (DB.users.find(u => u.email === email)) {
      this.notify('Email already registered', 'error');
      render();
      return;
    }
    const user = { name, email, password, joined: new Date().toISOString() };
    DB.users.push(user);
    DB.currentUser = user;
    DB.save();
    this.showAuth = false;
    this.notify(`Welcome to CineShop, ${name}! 🎬`);
    render();
  },

  logout() {
    DB.currentUser = null;
    DB.save();
    this.notify('Logged out successfully');
    render();
  }
};

// --- COMPONENT: Toast Notification ---
function ToastComponent() {
  if (!State.notification) return '';
  const { message, type } = State.notification;
  const colors = {
    success: 'bg-green-600',
    error: 'bg-red-600',
    warning: 'bg-yellow-600'
  };
  const icons = {
    success: 'check-circle',
    error: 'x-circle',
    warning: 'alert-triangle'
  };
  return `
    <div class="fixed top-4 right-4 z-[100] toast">
      <div class="${colors[type]} text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 min-w-[300px]">
        <i data-lucide="${icons[type]}" class="w-5 h-5 flex-shrink-0"></i>
        <span class="font-medium">${message}</span>
      </div>
    </div>
  `;
}

// --- COMPONENT: Navbar ---
function NavbarComponent() {
  const cartCount = State.getCartCount();
  const user = DB.currentUser;

  return `
    <nav class="glass sticky top-0 z-50 px-4 md:px-8 py-3">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <div class="flex items-center gap-2 cursor-pointer" onclick="State.view='home'; State.selectedMovie=null; render();">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
            <i data-lucide="clapperboard" class="w-5 h-5 text-white"></i>
          </div>
          <span class="text-xl md:text-2xl font-bold bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent font-display">
            CineShop
          </span>
        </div>

        <div class="hidden md:flex items-center gap-6">
          <button onclick="State.view='home'; State.selectedMovie=null; render();"
            class="text-dark-300 hover:text-white transition font-medium">Home</button>
          <button onclick="State.view='catalog'; State.selectedMovie=null; render();"
            class="text-dark-300 hover:text-white transition font-medium">Catalog</button>
          <button onclick="State.showOrders=true; render();"
            class="text-dark-300 hover:text-white transition font-medium">My Orders</button>
        </div>

        <div class="flex items-center gap-3">
          <button onclick="State.showCart=true; render();"
            class="relative p-2 hover:bg-dark-800 rounded-xl transition group">
            <i data-lucide="shopping-cart" class="w-5 h-5 text-dark-300 group-hover:text-brand-400 transition"></i>
            ${cartCount > 0 ? `
              <span class="absolute -top-1 -right-1 w-5 h-5 bg-brand-500 text-white text-xs rounded-full flex items-center justify-center font-bold badge-bounce">
                ${cartCount}
              </span>` : ''}
          </button>

          ${user ? `
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold text-sm">
                ${user.name.charAt(0).toUpperCase()}
              </div>
              <div class="hidden md:block">
                <div class="text-sm font-medium text-white">${user.name}</div>
                <button onclick="State.logout();" class="text-xs text-dark-400 hover:text-brand-400 transition">Logout</button>
              </div>
            </div>
          ` : `
            <button onclick="State.showAuth=true; State.authMode='login'; render();"
              class="btn-primary text-white px-4 py-2 rounded-xl font-medium text-sm flex items-center gap-2">
              <i data-lucide="log-in" class="w-4 h-4"></i>
              <span class="hidden sm:inline">Login</span>
            </button>
          `}
        </div>
      </div>
    </nav>
  `;
}

// --- COMPONENT: Hero Section ---
function HeroComponent() {
  const featured = DB.movies.filter(m => m.featured);
  const heroMovie = featured[Math.floor(Math.random() * featured.length)] || DB.movies[0];

  return `
    <section class="relative min-h-[85vh] flex items-center overflow-hidden">
      <div class="absolute inset-0">
        <img src="${heroMovie.image}" alt="${heroMovie.title}" class="w-full h-full object-cover opacity-30">
        <div class="absolute inset-0 bg-gradient-to-r from-dark-950 via-dark-950/80 to-transparent"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent"></div>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20">
        <div class="max-w-2xl slide-up">
          <div class="flex items-center gap-2 mb-4">
            <span class="px-3 py-1 bg-brand-500 text-white text-xs font-bold rounded-full flex items-center gap-1">
              <i data-lucide="flame" class="w-3 h-3"></i> TRENDING
            </span>
            <span class="px-3 py-1 bg-dark-800 text-dark-300 text-xs font-bold rounded-full">${heroMovie.year}</span>
          </div>

          <h1 class="text-5xl md:text-7xl font-display font-900 mb-4 leading-tight">
            ${heroMovie.title}
          </h1>

          <div class="flex items-center gap-4 mb-6 text-dark-300">
            <span class="flex items-center gap-1">
              <i data-lucide="star" class="w-4 h-4 star fill-yellow-400"></i>
              <span class="text-white font-semibold">${heroMovie.rating}</span>
            </span>
            <span>${heroMovie.duration}</span>
            <span>${heroMovie.director}</span>
          </div>

          <p class="text-dark-300 text-lg mb-4 leading-relaxed max-w-xl">${heroMovie.description}</p>

          <div class="flex flex-wrap gap-2 mb-8">
            ${heroMovie.genre.map(g => `
              <span class="px-3 py-1 rounded-full text-xs font-medium bg-dark-800 text-dark-300 border border-dark-700">${g}</span>
            `).join('')}
          </div>

          <div class="flex items-center gap-4 flex-wrap">
            <button onclick="State.addToCart(${heroMovie.id})"
              class="btn-primary text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-2 text-lg">
              <i data-lucide="shopping-cart" class="w-5 h-5"></i>
              Buy Now — $${heroMovie.price}
            </button>
            <button onclick="State.selectedMovie=${heroMovie.id}; render();"
              class="px-8 py-3 rounded-xl font-semibold flex items-center gap-2 text-lg border border-dark-600 text-white hover:bg-dark-800 transition">
              <i data-lucide="info" class="w-5 h-5"></i>
              Details
            </button>
          </div>
        </div>
      </div>

      <!-- Floating stats -->
      <div class="absolute bottom-8 right-8 hidden lg:flex gap-6">
        <div class="glass rounded-2xl p-5 text-center floating" style="animation-delay: 0s;">
          <div class="text-3xl font-bold text-brand-400">50K+</div>
          <div class="text-dark-400 text-sm">Happy Users</div>
        </div>
        <div class="glass rounded-2xl p-5 text-center floating" style="animation-delay: 0.5s;">
          <div class="text-3xl font-bold text-brand-400">12K+</div>
          <div class="text-dark-400 text-sm">Movies Sold</div>
        </div>
        <div class="glass rounded-2xl p-5 text-center floating" style="animation-delay: 1s;">
          <div class="text-3xl font-bold text-brand-400">4.9</div>
          <div class="text-dark-400 text-sm">Avg Rating</div>
        </div>
      </div>
    </section>
  `;
}

// --- COMPONENT: Genre Filter ---
function GenreFilterComponent() {
  const allGenres = ['All', ...new Set(DB.movies.flatMap(m => m.genre))];

  return `
    <div class="flex flex-wrap gap-2 mb-8">
      ${allGenres.map(genre => `
        <button onclick="State.selectedGenre='${genre}'; render();"
          class="genre-pill px-4 py-2 rounded-full text-sm font-medium border border-dark-700
            ${State.selectedGenre === genre ? 'active bg-brand-500 text-white border-brand-500' : 'text-dark-300 bg-dark-800/50 hover:text-white'}">
          ${genre}
        </button>
      `).join('')}
    </div>
  `;
}

// --- COMPONENT: Movie Card ---
function MovieCardComponent(movie) {
  const stars = '★'.repeat(Math.round(movie.rating / 2)) + '☆'.repeat(5 - Math.round(movie.rating / 2));

  return `
    <div class="card-hover group relative rounded-2xl overflow-hidden bg-dark-800 border border-dark-700/50 cursor-pointer"
      onclick="State.selectedMovie=${movie.id}; render(); window.scrollTo({top:0,behavior:'smooth'});">
      <div class="relative aspect-[2/3] overflow-hidden">
        <img src="${movie.image}" alt="${movie.title}" class="card-image w-full h-full object-cover transition-transform duration-500">
        <div class="card-overlay absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent opacity-0 transition-opacity duration-300 flex flex-col justify-end p-4">
          <button onclick="event.stopPropagation(); State.addToCart(${movie.id});"
            class="btn-primary text-white px-4 py-2 rounded-xl font-semibold text-sm flex items-center gap-2 mb-2 mx-auto">
            <i data-lucide="shopping-cart" class="w-4 h-4"></i> Add to Cart
          </button>
          <button onclick="event.stopPropagation(); State.selectedMovie=${movie.id}; render(); window.scrollTo({top:0,behavior:'smooth'});"
            class="px-4 py-2 rounded-xl font-semibold text-sm flex items-center gap-2 mx-auto border border-dark-500 text-white hover:bg-dark-700 transition">
            <i data-lucide="play-circle" class="w-4 h-4"></i> View Details
          </button>
        </div>
        ${movie.featured ? `
          <div class="absolute top-3 left-3 px-2 py-1 bg-brand-500 text-white text-xs font-bold rounded-lg flex items-center gap-1">
            <i data-lucide="flame" class="w-3 h-3"></i> HIT
          </div>` : ''}
        <div class="absolute top-3 right-3 price-tag px-2 py-1 text-white text-sm font-bold rounded-lg shadow-lg">
          $${movie.price}
        </div>
      </div>
      <div class="p-4">
        <h3 class="font-semibold text-white text-lg mb-1 truncate">${movie.title}</h3>
        <div class="flex items-center gap-2 text-sm text-dark-400 mb-2">
          <span>${movie.year}</span>
          <span>•</span>
          <span class="flex items-center gap-1">
            <i data-lucide="star" class="w-3 h-3 text-yellow-400 fill-yellow-400"></i>
            ${movie.rating}
          </span>
        </div>
        <div class="flex flex-wrap gap-1">
          ${movie.genre.slice(0, 2).map(g => `
            <span class="px-2 py-0.5 rounded-md text-xs bg-dark-700 text-dark-300">${g}</span>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// --- COMPONENT: Movie Detail Page ---
function MovieDetailComponent(movie) {
  return `
    <section class="min-h-screen pt-4 pb-20">
      <div class="relative">
        <div class="absolute inset-0">
          <img src="${movie.image}" alt="${movie.title}" class="w-full h-full object-cover opacity-20 blur-sm">
          <div class="absolute inset-0 bg-gradient-to-b from-dark-950/80 to-dark-950"></div>
        </div>

        <div class="relative max-w-7xl mx-auto px-4 md:px-8 py-10">
          <button onclick="State.selectedMovie=null; render(); window.scrollTo({top:0,behavior:'smooth'});"
            class="flex items-center gap-2 text-dark-400 hover:text-white transition mb-6">
            <i data-lucide="arrow-left" class="w-4 h-4"></i> Back to catalog
          </button>

          <div class="grid md:grid-cols-[300px_1fr] gap-8 lg:gap-12">
            <!-- Poster -->
            <div class="slide-up">
              <div class="relative rounded-2xl overflow-hidden shadow-2xl glow">
                <img src="${movie.image}" alt="${movie.title}" class="w-full aspect-[2/3] object-cover">
                <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark-950 to-transparent p-4">
                  <div class="price-tag inline-block px-4 py-2 rounded-xl text-white font-bold text-xl shadow-lg">
                    $${movie.price}
                  </div>
                </div>
              </div>
            </div>

            <!-- Info -->
            <div class="slide-up" style="animation-delay: 0.1s;">
              <div class="flex items-center gap-2 mb-3">
                ${movie.featured ? '<span class="px-2 py-1 bg-brand-500 text-white text-xs font-bold rounded-lg">🔥 HIT</span>' : ''}
                <span class="px-2 py-1 bg-dark-800 text-dark-300 text-xs font-bold rounded-lg">${movie.year}</span>
              </div>

              <h1 class="text-4xl md:text-5xl font-display font-900 text-white mb-4">${movie.title}</h1>

              <div class="flex flex-wrap items-center gap-4 mb-6 text-dark-300">
                <span class="flex items-center gap-1">
                  <i data-lucide="star" class="w-5 h-5 text-yellow-400 fill-yellow-400"></i>
                  <span class="text-white font-bold text-lg">${movie.rating}</span>
                  <span>/10</span>
                </span>
                <span class="flex items-center gap-1"><i data-lucide="clock" class="w-4 h-4"></i> ${movie.duration}</span>
                <span class="flex items-center gap-1"><i data-lucide="film" class="w-4 h-4"></i> ${movie.director}</span>
                <span class="flex items-center gap-1"><i data-lucide="package" class="w-4 h-4"></i> ${movie.sold.toLocaleString()} sold</span>
              </div>

              <div class="flex flex-wrap gap-2 mb-6">
                ${movie.genre.map(g => `
                  <span class="px-3 py-1.5 rounded-full text-sm font-medium bg-dark-800 text-dark-200 border border-dark-600">${g}</span>
                `).join('')}
              </div>

              <p class="text-dark-300 text-lg leading-relaxed mb-8">${movie.description}</p>

              <!-- Cast -->
              <div class="mb-8">
                <h3 class="text-white font-semibold text-lg mb-3 flex items-center gap-2">
                  <i data-lucide="users" class="w-5 h-5 text-brand-400"></i> Cast
                </h3>
                <div class="flex flex-wrap gap-2">
                  ${movie.cast.map(actor => `
                    <span class="px-3 py-1.5 rounded-xl text-sm bg-dark-800/80 text-dark-200 border border-dark-700 flex items-center gap-2">
                      <div class="w-6 h-6 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs font-bold">
                        ${actor.charAt(0)}
                      </div>
                      ${actor}
                    </span>
                  `).join('')}
                </div>
              </div>

              <!-- Purchase Actions -->
              <div class="flex flex-wrap gap-4">
                <button onclick="State.addToCart(${movie.id})"
                  class="btn-primary text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-3 shadow-xl">
                  <i data-lucide="shopping-cart" class="w-5 h-5"></i>
                  Add to Cart — $${movie.price}
                </button>
                <button onclick="State.addToCart(${movie.id}); State.showCart=true; render();"
                  class="px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-3 border border-dark-600 text-white hover:bg-dark-800 transition">
                  <i data-lucide="credit-card" class="w-5 h-5"></i>
                  Buy Now
                </button>
              </div>

              <!-- Stock Info -->
              <div class="mt-6 flex items-center gap-2 text-dark-400 text-sm">
                <div class="w-2 h-2 rounded-full ${movie.stock > 50 ? 'bg-green-500' : 'bg-yellow-500'} pulse-dot"></div>
                ${movie.stock > 50 ? 'In Stock' : `Only ${movie.stock} left!`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

// --- COMPONENT: Catalog Section ---
function CatalogSectionComponent() {
  let movies = [...DB.movies];

  if (State.searchQuery) {
    const q = State.searchQuery.toLowerCase();
    movies = movies.filter(m =>
      m.title.toLowerCase().includes(q) ||
      m.director.toLowerCase().includes(q) ||
      m.cast.some(c => c.toLowerCase().includes(q)) ||
      m.genre.some(g => g.toLowerCase().includes(q))
    );
  }

  if (State.selectedGenre !== 'All') {
    movies = movies.filter(m => m.genre.includes(State.selectedGenre));
  }

  return `
    <section class="max-w-7xl mx-auto px-4 md:px-8 py-10">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 class="text-3xl md:text-4xl font-display font-bold text-white">Movie Catalog</h2>
          <p class="text-dark-400 mt-1">${movies.length} movies found</p>
        </div>
        <div class="relative w-full md:w-80">
          <i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400"></i>
          <input type="text" placeholder="Search movies, directors, cast..."
            value="${State.searchQuery}"
            oninput="State.searchQuery=this.value; render();"
            class="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white placeholder-dark-500 focus:outline-none search-glow focus:border-brand-500 transition">
        </div>
      </div>

      ${GenreFilterComponent()}

      ${movies.length === 0 ? `
        <div class="text-center py-20">
          <i data-lucide="search-x" class="w-16 h-16 text-dark-600 mx-auto mb-4"></i>
          <h3 class="text-xl font-semibold text-dark-400">No movies found</h3>
          <p class="text-dark-500 mt-2">Try a different search or genre</p>
        </div>
      ` : `
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          ${movies.map(m => MovieCardComponent(m)).join('')}
        </div>
      `}
    </section>
  `;
}

// --- COMPONENT: Cart Sidebar ---
function CartSidebarComponent() {
  if (!State.showCart) return '';

  return `
    <div class="modal-overlay fixed inset-0 bg-black/60 z-50" onclick="State.showCart=false; render();">
      <div class="modal-content absolute right-0 top-0 bottom-0 w-full max-w-md bg-dark-900 border-l border-dark-700 flex flex-col"
        onclick="event.stopPropagation();">
        
        <!-- Header -->
        <div class="flex items-center justify-between p-6 border-b border-dark-700">
          <h2 class="text-xl font-bold text-white flex items-center gap-2">
            <i data-lucide="shopping-cart" class="w-5 h-5 text-brand-400"></i>
            Your Cart <span class="text-dark-400 font-normal">(${State.getCartCount()})</span>
          </h2>
          <button onclick="State.showCart=false; render();" class="p-2 hover:bg-dark-800 rounded-lg transition">
            <i data-lucide="x" class="w-5 h-5 text-dark-400"></i>
          </button>
        </div>

        <!-- Items -->
        <div class="flex-1 overflow-y-auto p-4">
          ${State.cart.length === 0 ? `
            <div class="text-center py-16">
              <i data-lucide="shopping-bag" class="w-16 h-16 text-dark-600 mx-auto mb-4"></i>
              <h3 class="text-lg font-semibold text-dark-400">Your cart is empty</h3>
              <p class="text-dark-500 mt-2 text-sm">Browse our catalog and add some movies!</p>
              <button onclick="State.showCart=false; State.view='catalog'; render();"
                class="btn-primary text-white px-6 py-2 rounded-xl font-medium mt-4 inline-flex items-center gap-2">
                <i data-lucide="film" class="w-4 h-4"></i> Browse Movies
              </button>
            </div>
          ` : State.cart.map(item => `
            <div class="flex gap-3 p-3 rounded-xl bg-dark-800/50 border border-dark-700/50 mb-3">
              <img src="${item.image}" alt="${item.title}" class="w-16 h-20 object-cover rounded-lg flex-shrink-0">
              <div class="flex-1 min-w-0">
                <h4 class="text-white font-medium text-sm truncate">${item.title}</h4>
                <p class="text-dark-400 text-xs mt-0.5">${item.year} • ${item.genre[0]}</p>
                <p class="text-brand-400 font-bold mt-1">$${item.price}</p>
              </div>
              <button onclick="State.removeFromCart(${item.id});"
                class="p-1.5 hover:bg-dark-700 rounded-lg transition self-start">
                <i data-lucide="trash-2" class="w-4 h-4 text-dark-500 hover:text-red-400"></i>
              </button>
            </div>
          `).join('')}
        </div>

        <!-- Footer -->
        ${State.cart.length > 0 ? `
          <div class="border-t border-dark-700 p-6 space-y-4">
            <div class="flex justify-between text-dark-300">
              <span>Subtotal</span>
              <span>$${State.getCartTotal().toFixed(2)}</span>
            </div>
            <div class="flex justify-between text-white font-bold text-lg">
              <span>Total</span>
              <span class="text-brand-400">$${State.getCartTotal().toFixed(2)}</span>
            </div>
            <button onclick="State.showCart=false; State.showCheckout=true; render();"
              class="btn-primary w-full text-white py-3 rounded-xl font-bold text-lg flex items-center justify-center gap-2">
              <i data-lucide="credit-card" class="w-5 h-5"></i>
              Proceed to Checkout
            </button>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

// --- COMPONENT: Auth Modal ---
function AuthModalComponent() {
  if (!State.showAuth) return '';

  const isLogin = State.authMode === 'login';

  return `
    <div class="modal-overlay fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
      onclick="State.showAuth=false; render();">
      <div class="modal-content glass rounded-2xl p-8 w-full max-w-md"
        onclick="event.stopPropagation();">
        
        <div class="text-center mb-6">
          <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center mx-auto mb-4">
            <i data-lucide="${isLogin ? 'log-in' : 'user-plus'}" class="w-8 h-8 text-white"></i>
          </div>
          <h2 class="text-2xl font-bold text-white">${isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p class="text-dark-400 mt-1">${isLogin ? 'Login to your CineShop account' : 'Join CineShop today'}</p>
        </div>

        <form onsubmit="handleAuth(event);" class="space-y-4">
          ${!isLogin ? `
            <div>
              <label class="text-dark-300 text-sm font-medium mb-1 block">Full Name</label>
              <div class="relative">
                <i data-lucide="user" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500"></i>
                <input type="text" name="name" required placeholder="John Doe"
                  class="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white placeholder-dark-500 focus:outline-none focus:border-brand-500 transition">
              </div>
            </div>
          ` : ''}
          <div>
            <label class="text-dark-300 text-sm font-medium mb-1 block">Email</label>
            <div class="relative">
              <i data-lucide="mail" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500"></i>
              <input type="email" name="email" required placeholder="you@example.com"
                class="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white placeholder-dark-500 focus:outline-none focus:border-brand-500 transition">
            </div>
          </div>
          <div>
            <label class="text-dark-300 text-sm font-medium mb-1 block">Password</label>
            <div class="relative">
              <i data-lucide="lock" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500"></i>
              <input type="password" name="password" required placeholder="••••••••" minlength="6"
                class="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white placeholder-dark-500 focus:outline-none focus:border-brand-500 transition">
            </div>
          </div>

          <button type="submit"
            class="btn-primary w-full text-white py-3 rounded-xl font-bold text-lg">
            ${isLogin ? 'Login' : 'Create Account'}
          </button>
        </form>

        <div class="text-center mt-4">
          <span class="text-dark-400 text-sm">
            ${isLogin ? "Don't have an account?" : "Already have an account?"}
            <button onclick="State.authMode='${isLogin ? 'register' : 'login'}'; render();"
              class="text-brand-400 hover:text-brand-300 font-semibold ml-1">
              ${isLogin ? 'Sign Up' : 'Login'}
            </button>
          </span>
        </div>
      </div>
    </div>
  `;
}

// --- COMPONENT: Checkout Modal ---
function CheckoutModalComponent() {
  if (!State.showCheckout) return '';

  return `
    <div class="modal-overlay fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
      onclick="State.showCheckout=false; render();">
      <div class="modal-content glass rounded-2xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto"
        onclick="event.stopPropagation();">
        
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-white flex items-center gap-2">
            <i data-lucide="credit-card" class="w-6 h-6 text-brand-400"></i> Checkout
          </h2>
          <button onclick="State.showCheckout=false; render();" class="p-2 hover:bg-dark-800 rounded-lg transition">
            <i data-lucide="x" class="w-5 h-5 text-dark-400"></i>
          </button>
        </div>

        <!-- Order Summary -->
        <div class="bg-dark-800/50 rounded-xl p-4 mb-6">
          <h3 class="text-dark-300 text-sm font-semibold mb-3 uppercase tracking-wider">Order Summary</h3>
          ${State.cart.map(item => `
            <div class="flex justify-between items-center py-2 border-b border-dark-700/50 last:border-0">
              <span class="text-white text-sm">${item.title}</span>
              <span class="text-brand-400 font-semibold">$${item.price}</span>
            </div>
          `).join('')}
          <div class="flex justify-between items-center pt-3 mt-2 border-t border-dark-600">
            <span class="text-white font-bold">Total</span>
            <span class="text-brand-400 font-bold text-xl">$${State.getCartTotal().toFixed(2)}</span>
          </div>
        </div>

        ${!DB.currentUser ? `
          <div class="bg-yellow-900/30 border border-yellow-700/50 rounded-xl p-4 mb-6">
            <p class="text-yellow-300 text-sm flex items-center gap-2">
              <i data-lucide="alert-triangle" class="w-4 h-4"></i>
              Please login to complete your purchase
            </p>
            <button onclick="State.showCheckout=false; State.showAuth=true; State.authMode='login'; render();"
              class="btn-primary text-white px-4 py-2 rounded-xl font-medium mt-2 text-sm inline-flex items-center gap-2">
              <i data-lucide="log-in" class="w-4 h-4"></i> Login Now
            </button>
          </div>
        ` : `
          <form onsubmit="handleCheckout(event);" class="space-y-4">
            <div>
              <label class="text-dark-300 text-sm font-medium mb-1 block">Card Number</label>
              <div class="relative">
                <i data-lucide="credit-card" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500"></i>
                <input type="text" name="card" required placeholder="4242 4242 4242 4242" maxlength="19"
                  class="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white placeholder-dark-500 focus:outline-none focus:border-brand-500 transition">
              </div>
            </div>
            <div>
              <label class="text-dark-300 text-sm font-medium mb-1 block">Cardholder Name</label>
              <input type="text" name="cardName" required placeholder="John Doe"
                class="w-full px-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white placeholder-dark-500 focus:outline-none focus:border-brand-500 transition">
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="text-dark-300 text-sm font-medium mb-1 block">Expiry</label>
                <input type="text" name="expiry" required placeholder="MM/YY" maxlength="5"
                  class="w-full px-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white placeholder-dark-500 focus:outline-none focus:border-brand-500 transition">
              </div>
              <div>
                <label class="text-dark-300 text-sm font-medium mb-1 block">CVV</label>
                <input type="text" name="cvv" required placeholder="123" maxlength="3"
                  class="w-full px-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white placeholder-dark-500 focus:outline-none focus:border-brand-500 transition">
              </div>
            </div>
            <button type="submit"
              class="btn-primary w-full text-white py-3 rounded-xl font-bold text-lg flex items-center justify-center gap-2">
              <i data-lucide="lock" class="w-5 h-5"></i>
              Pay $${State.getCartTotal().toFixed(2)}
            </button>
          </form>
        `}
      </div>
    </div>
  `;
}

// --- COMPONENT: Orders Modal ---
function OrdersModalComponent() {
  if (!State.showOrders) return '';

  const userOrders = DB.orders.filter(o => DB.currentUser && o.userId === DB.currentUser.email);

  return `
    <div class="modal-overlay fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
      onclick="State.showOrders=false; render();">
      <div class="modal-content glass rounded-2xl p-6 md:p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onclick="event.stopPropagation();">
        
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-white flex items-center gap-2">
            <i data-lucide="package" class="w-6 h-6 text-brand-400"></i> My Orders
          </h2>
          <button onclick="State.showOrders=false; render();" class="p-2 hover:bg-dark-800 rounded-lg transition">
            <i data-lucide="x" class="w-5 h-5 text-dark-400"></i>
          </button>
        </div>

        ${!DB.currentUser ? `
          <div class="text-center py-12">
            <i data-lucide="lock" class="w-16 h-16 text-dark-600 mx-auto mb-4"></i>
            <h3 class="text-lg font-semibold text-dark-400">Login Required</h3>
            <p class="text-dark-500 mt-2 text-sm">Please login to view your orders</p>
            <button onclick="State.showOrders=false; State.showAuth=true; State.authMode='login'; render();"
              class="btn-primary text-white px-6 py-2 rounded-xl font-medium mt-4 inline-flex items-center gap-2">
              <i data-lucide="log-in" class="w-4 h-4"></i> Login
            </button>
          </div>
        ` : userOrders.length === 0 ? `
          <div class="text-center py-12">
            <i data-lucide="package-x" class="w-16 h-16 text-dark-600 mx-auto mb-4"></i>
            <h3 class="text-lg font-semibold text-dark-400">No orders yet</h3>
            <p class="text-dark-500 mt-2 text-sm">Your purchase history will appear here</p>
            <button onclick="State.showOrders=false; State.view='catalog'; render();"
              class="btn-primary text-white px-6 py-2 rounded-xl font-medium mt-4 inline-flex items-center gap-2">
              <i data-lucide="film" class="w-4 h-4"></i> Browse Movies
            </button>
          </div>
        ` : userOrders.map(order => `
          <div class="bg-dark-800/50 rounded-xl p-4 mb-4 border border-dark-700/50">
            <div class="flex justify-between items-start mb-3">
              <div>
                <span class="text-dark-400 text-xs">Order #${order.id}</span>
                <div class="text-dark-500 text-xs mt-1">${new Date(order.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
              </div>
              <span class="px-3 py-1 bg-green-900/50 text-green-400 text-xs font-bold rounded-lg flex items-center gap-1">
                <i data-lucide="check-circle" class="w-3 h-3"></i> Completed
              </span>
            </div>
            ${order.items.map(item => `
              <div class="flex items-center gap-3 py-2 border-t border-dark-700/30">
                <img src="${item.image}" alt="${item.title}" class="w-10 h-14 object-cover rounded">
                <div class="flex-1">
                  <div class="text-white text-sm font-medium">${item.title}</div>
                  <div class="text-dark-400 text-xs">${item.year} • ${item.genre[0]}</div>
                </div>
                <span class="text-brand-400 font-semibold text-sm">$${item.price}</span>
              </div>
            `).join('')}
            <div class="flex justify-between items-center pt-3 mt-2 border-t border-dark-600">
              <span class="text-white font-bold">Total</span>
              <span class="text-brand-400 font-bold text-lg">$${order.total.toFixed(2)}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// --- COMPONENT: Footer ---
function FooterComponent() {
  return `
    <footer class="bg-dark-950 border-t border-dark-800 mt-20">
      <div class="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div class="md:col-span-2">
            <div class="flex items-center gap-2 mb-4">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                <i data-lucide="clapperboard" class="w-5 h-5 text-white"></i>
              </div>
              <span class="text-xl font-bold bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent font-display">CineShop</span>
            </div>
            <p class="text-dark-400 max-w-sm leading-relaxed">
              Your ultimate destination for purchasing digital movies. Built with ❤️ by a rookie student using React, Django, MySQL, HTML & CSS.
            </p>
            <div class="flex gap-3 mt-4">
              <a href="#" class="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center text-dark-400 hover:bg-brand-500 hover:text-white transition">
                <i data-lucide="twitter" class="w-4 h-4"></i>
              </a>
              <a href="#" class="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center text-dark-400 hover:bg-brand-500 hover:text-white transition">
                <i data-lucide="instagram" class="w-4 h-4"></i>
              </a>
              <a href="#" class="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center text-dark-400 hover:bg-brand-500 hover:text-white transition">
                <i data-lucide="github" class="w-4 h-4"></i>
              </a>
            </div>
          </div>
          <div>
            <h4 class="text-white font-semibold mb-4">Quick Links</h4>
            <ul class="space-y-2">
              <li><a href="#" onclick="State.view='home'; State.selectedMovie=null; render(); return false;" class="text-dark-400 hover:text-brand-400 transition text-sm">Home</a></li>
              <li><a href="#" onclick="State.view='catalog'; State.selectedMovie=null; render(); return false;" class="text-dark-400 hover:text-brand-400 transition text-sm">Catalog</a></li>
              <li><a href="#" onclick="State.showOrders=true; render(); return false;" class="text-dark-400 hover:text-brand-400 transition text-sm">My Orders</a></li>
            </ul>
          </div>
          <div>
            <h4 class="text-white font-semibold mb-4">Tech Stack</h4>
            <ul class="space-y-2 text-sm text-dark-400">
              <li class="flex items-center gap-2"><i data-lucide="code-2" class="w-3 h-3 text-brand-400"></i> React.js</li>
              <li class="flex items-center gap-2"><i data-lucide="server" class="w-3 h-3 text-brand-400"></i> Django</li>
              <li class="flex items-center gap-2"><i data-lucide="database" class="w-3 h-3 text-brand-400"></i> MySQL</li>
              <li class="flex items-center gap-2"><i data-lucide="palette" class="w-3 h-3 text-brand-400"></i> Tailwind CSS</li>
            </ul>
          </div>
        </div>
        <div class="border-t border-dark-800 pt-6 text-center text-dark-500 text-sm">
          © 2024 CineShop. Made with ❤️ by a Rookie Student. All rights reserved.
        </div>
      </div>
    </footer>
  `;
}

// --- MAIN RENDER FUNCTION ---
function render() {
  const app = document.getElementById('app');

  let mainContent = '';

  if (State.selectedMovie) {
    const movie = DB.movies.find(m => m.id === State.selectedMovie);
    if (movie) {
      mainContent = MovieDetailComponent(movie);
    }
  } else if (State.view === 'catalog') {
    mainContent = CatalogSectionComponent();
  } else {
    // Home view
    mainContent = `
      ${HeroComponent()}

      <!-- Stats bar -->
      <section class="max-w-7xl mx-auto px-4 md:px-8 -mt-8 relative z-20">
        <div class="glass rounded-2xl p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="text-center">
            <div class="text-2xl md:text-3xl font-bold text-brand-400">12</div>
            <div class="text-dark-400 text-sm">Movies Available</div>
          </div>
          <div class="text-center">
            <div class="text-2xl md:text-3xl font-bold text-brand-400">6</div>
            <div class="text-dark-400 text-sm">Genres</div>
          </div>
          <div class="text-center">
            <div class="text-2xl md:text-3xl font-bold text-brand-400">4.9</div>
            <div class="text-dark-400 text-sm">Avg Rating</div>
          </div>
          <div class="text-center">
            <div class="text-2xl md:text-3xl font-bold text-brand-400">50K+</div>
            <div class="text-dark-400 text-sm">Happy Customers</div>
          </div>
        </div>
      </section>

      <!-- Trending Section -->
      <section class="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h2 class="text-3xl md:text-4xl font-display font-bold text-white flex items-center gap-3">
              <span class="text-brand-400">🔥</span> Trending Now
            </h2>
            <p class="text-dark-400 mt-1">Most popular movies this week</p>
          </div>
          <button onclick="State.view='catalog'; render();"
            class="hidden md:flex items-center gap-2 text-brand-400 hover:text-brand-300 font-semibold transition">
            View All <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          ${DB.movies.sort((a, b) => b.sold - a.sold).slice(0, 5).map(m => MovieCardComponent(m)).join('')}
        </div>
      </section>

      ${CatalogSectionComponent()}
    `;
  }

  app.innerHTML = `
    ${NavbarComponent()}
    <main>${mainContent}</main>
    ${FooterComponent()}
    ${CartSidebarComponent()}
    ${AuthModalComponent()}
    ${CheckoutModalComponent()}
    ${OrdersModalComponent()}
    ${ToastComponent()}
  `;

  // Re-initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

// --- EVENT HANDLERS ---
function handleAuth(event) {
  event.preventDefault();
  const form = event.target;
  const email = form.email.value;
  const password = form.password.value;

  if (State.authMode === 'login') {
    State.login(email, password);
  } else {
    const name = form.name.value;
    State.register(name, email, password);
  }
  form.reset();
}

function handleCheckout(event) {
  event.preventDefault();
  const form = event.target;
  const paymentData = {
    cardLast4: form.card.value.replace(/\s/g, '').slice(-4),
    cardName: form.cardName.value
  };
  State.checkout(paymentData);
  form.reset();
}

// --- INITIALIZE APP ---
document.addEventListener('DOMContentLoaded', () => {
  render();
});