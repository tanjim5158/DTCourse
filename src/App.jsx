import React, { useState } from 'react';
import { BookOpen, FileText, Search, User, ShoppingBag, CheckCircle, X, Trash2 } from 'lucide-react';

const App = () => {
  const [items, setItems] = useState([
    { id: 1, title: 'Introduction to Modern Design', author: 'Dr. Sarah Green', type: 'Course', files: 12, price: 990, enrolled: false },
    { id: 2, title: 'Advanced PDF Management & Notes', author: 'Mark Stevens', type: 'PDF Bundle', files: 5, price: 120, enrolled: true },
    { id: 3, title: 'Sustainable Architecture 101', author: 'Elena Forest', type: 'Course', files: 8, price: 990, enrolled: false },
    { id: 4, title: 'Typography Essentials Guide', author: 'Design Team', type: 'PDF Bundle', files: 1, price: 120, enrolled: false },
  ]);

  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState('Courses');
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (item) => {
    if (!cart.some((cartItem) => cartItem.id === item.id)) {
      setCart([...cart, item]);
      setNotification(`${item.title} has been added to your cart!`);
    } else {
      setNotification(`${item.title} is already in your cart!`);
    }
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  const filteredItems = items
    .filter(item => (activeTab === 'Courses' ? item.type === 'Course' : item.type === 'PDF Bundle'))
    .filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="min-h-screen bg-white text-slate-800 relative">
      {/* Custom Middle Notification Modal */}
      {notification && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/20 backdrop-blur-xs">
          <div className="bg-premium text-white px-8 py-6 rounded-2xl shadow-2xl flex items-center gap-4 border border-emerald-400 max-w-md mx-4 text-center">
            <div className="bg-white/20 p-2 rounded-full">
              <CheckCircle size={28} className="text-white" />
            </div>
            <div>
              <h4 className="font-bold text-lg">Cart Update</h4>
              <p className="text-emerald-100 text-sm mt-0.5">{notification}</p>
            </div>
          </div>
        </div>
      )}

      {/* Slide-over Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
          <div className="w-full sm:w-[420px] bg-white h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto transition-transform">
            <div>
              <div className="flex justify-between items-center pb-6 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="bg-premium text-white p-2 rounded-xl">
                    <ShoppingBag size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Your Cart ({cart.length})</h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors"
                >
                  <X size={22} />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="text-center py-20">
                  <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <ShoppingBag size={28} />
                  </div>
                  <p className="text-slate-600 font-medium">Your cart is empty</p>
                  <p className="text-slate-400 text-sm mt-1">Add some courses or PDFs to start learning.</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100 mt-4">
                  {cart.map((item) => (
                    <div key={item.id} className="py-4 flex justify-between items-center gap-4">
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                        <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full inline-block mt-1">
                          {item.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-extrabold text-slate-900 text-sm">{item.price} BDT</span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-6 border-t border-slate-100">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-slate-600 font-medium">Total Amount:</span>
                  <span className="text-2xl font-extrabold text-slate-900">{totalPrice} BDT</span>
                </div>
                <button
                  onClick={() => {
                    alert('Checkout functionality coming soon!');
                    setIsCartOpen(false);
                  }}
                  className="w-full bg-premium hover:bg-premium-dark text-white font-bold py-3.5 rounded-2xl transition-colors shadow-md text-center block"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="border-b border-slate-100 sticky top-0 bg-white/90 backdrop-blur-md z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 text-premium font-bold text-xl cursor-pointer">
              <div className="bg-premium text-white p-1.5 rounded-lg">
                <BookOpen size={24} />
              </div>
              <span className="tracking-tight text-premium-dark">EduGreen</span>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <button
                onClick={() => setActiveTab('Courses')}
                className={`font-medium transition-colors ${activeTab === 'Courses' ? 'text-premium' : 'text-slate-600 hover:text-premium'}`}
              >
                Courses
              </button>
              <button
                onClick={() => setActiveTab('Resources')}
                className={`font-medium transition-colors ${activeTab === 'Resources' ? 'text-premium' : 'text-slate-600 hover:text-premium'}`}
              >
                Resources
              </button>
              <a href="#" className="text-slate-600 hover:text-premium transition-colors">My Library</a>
              <button
                onClick={() => setIsCartOpen(true)}
                className="bg-premium hover:bg-premium-dark text-white px-5 py-2 rounded-full font-medium transition-all shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <ShoppingBag size={16} /> Cart ({cart.length})
              </button>
            </div>

            {/* Mobile Cart Button */}
            <div className="md:hidden flex items-center gap-4">
              <button
                onClick={() => setIsCartOpen(true)}
                className="bg-premium text-white px-4 py-2 rounded-full font-medium text-sm flex items-center gap-1.5"
              >
                <ShoppingBag size={16} /> Cart ({cart.length})
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
          {activeTab === 'Courses' ? 'Master New Skills' : 'Deep Dive into Resources'}
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
          Browse our curated {activeTab.toLowerCase()} to find the knowledge you need.
        </p>

        <div className="max-w-xl mx-auto relative mb-8">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
            <Search size={20} />
          </span>
          <input
            type="text"
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:border-premium focus:ring-1 focus:ring-premium text-slate-800 transition-all shadow-sm"
            placeholder={`Search ${activeTab.toLowerCase()}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </header>

      {/* Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="group bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-premium/20 transition-all flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl ${item.type === 'Course' ? 'bg-premium-light text-premium' : 'bg-emerald-50 text-emerald-700'}`}>
                    {item.type === 'Course' ? <BookOpen size={24} /> : <FileText size={24} />}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                    {item.type}
                  </span>
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-premium transition-colors">
                  {item.title}
                </h4>
                <p className="text-slate-500 text-sm mb-6 flex items-center gap-1">
                  <User size={14} /> {item.author}
                </p>
              </div>

              <div>
                <div className="flex justify-between items-center pt-4 border-t border-slate-100 mb-4">
                  <span className="text-slate-500 text-sm">{item.files} Resources</span>
                  <span className="text-lg font-extrabold text-slate-900">{item.price} BDT</span>
                </div>

                {item.enrolled ? (
                  <button className="w-full bg-emerald-50 text-emerald-700 font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 cursor-default">
                    <CheckCircle size={18} /> Accessed
                  </button>
                ) : (
                  <button
                    onClick={() => addToCart(item)}
                    className="w-full bg-premium hover:bg-premium-dark text-white font-semibold py-2.5 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag size={18} /> Add to Cart
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default App;
