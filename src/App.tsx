import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomeView from './components/HomeView';
import ProductDetailModal from './components/ProductDetailModal';
import ProductDetailPage from './components/ProductDetailPage';
import PatientDashboard from './components/PatientDashboard';
import DoctorDashboard from './components/DoctorDashboard';
import CheckoutView from './components/CheckoutView';
import TreatmentsView from './components/TreatmentsView';
import ContactView from './components/ContactView';
import LoginView from './components/LoginView';
import PrakrutiInfoView from './components/PrakrutiInfoView';
import AdminDashboardView from './components/AdminDashboardView';
import Footer from './components/Footer';
import { Product, Appointment } from './types';
import { PRODUCTS, DOCTORS } from './data';
import { Search, Sparkles, Filter, Star, BookOpen, ShoppingBag, BadgeAlert } from 'lucide-react';
import { 
  fetchProductsFromFirestore, 
  saveProductToFirestore, 
  deleteProductFromFirestore,
  fetchAppointmentsFromFirestore,
  saveAppointmentToFirestore 
} from './firebase';

const DEFAULT_APPOINTMENTS: Appointment[] = [
  {
    id: "AYUR-920485",
    patientName: "Rahul Mehta",
    patientAge: 29,
    patientOccupation: "Software Engineer",
    patientAddress: "A-504, Prestige Lakeside Habitat, Varthur, Bangalore",
    chiefComplaint: "Severe hair fall, thinning around the temples under heavy workload stress. Also, persistent flatulence and sour belching after late dinners.",
    prakruti: "Pitta-Vata",
    pregnant: false,
    status: "Checked",
    type: "Online",
    date: "2026-06-11",
    time: "11:30 AM",
    contactNumber: "+91 94562 20185",
    diagnosisNotes: "Excess Pitta heat in cellular rasa dhatu causing scalp dehydration and weak follicles. Elevated stress levels are affecting digestive Agni (Tikshnagni).",
    recommendedMedicines: ["Keshya Hair Fall Control Combo", "Medhya Rasayana Brain Booster"],
    followUpDate: "2026-06-25",
    checkedAt: "11/06/2026"
  },
  {
    id: "AYUR-184920",
    patientName: "Snehita Patel",
    patientAge: 32,
    patientOccupation: "Yoga Instructor & Teacher",
    patientAddress: "Nalanda Niketan, Sector-2, Gandhinagar",
    chiefComplaint: "Chronic dry throat, pain in knees and ankle joints during active early training, and light sleep (wakes up frequently at 3:00 AM).",
    prakruti: "Vata",
    pregnant: false,
    status: "Waiting",
    type: "Offline",
    date: "2026-06-16",
    time: "02:30 PM",
    contactNumber: "+91 90123 45678"
  }
];

export default function App() {
  // Synchronized user role state supporting admin role
  const [currentRole, setCurrentRole] = useState<'guest' | 'patient' | 'doctor' | 'admin'>(() => {
    const saved = localStorage.getItem('ayurveez_role');
    if (saved === 'admin' || saved === 'patient' || saved === 'doctor') {
      return saved;
    }
    return 'guest';
  });

  const [activeTab, setActiveTab] = useState<string>(() => {
    const savedRole = localStorage.getItem('ayurveez_role');
    if (savedRole === 'admin') return 'admin-dashboard';
    if (savedRole === 'patient') return 'patient-dashboard';
    if (savedRole === 'doctor') return 'doctor-dashboard';
    return 'home';
  });

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Dynamic products list catalog persisted across refreshes
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('ayurveez_products');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.length > 0) return parsed;
      } catch (e) {
        console.error("Failed parsing preserved products", e);
      }
    }
    return PRODUCTS;
  });

  const handleSaveProducts = async (updatedProducts: Product[]) => {
    const previousProducts = products;
    setProducts(updatedProducts);
    localStorage.setItem('ayurveez_products', JSON.stringify(updatedProducts));

    try {
      const currentIds = new Set(updatedProducts.map(p => p.id));
      for (const oldProd of previousProducts) {
        if (!currentIds.has(oldProd.id)) {
          deleteProductFromFirestore(oldProd.id).catch(err => {
            console.error("Error deleting product from Firestore:", err);
          });
        }
      }
      for (const prod of updatedProducts) {
        saveProductToFirestore(prod).catch(err => {
          console.error("Error saving product to Firestore:", err);
        });
      }
    } catch (e) {
      console.error("Failed synchronization to Firestore", e);
    }
  };

  const handleSaveRating = async (productId: string, newRating: number) => {
    const updated = products.map(prod => {
      if (prod.id === productId) {
        const currentRating = prod.rating || 4.8;
        const blendedRating = Math.round(((currentRating * 9 + newRating) / 10) * 10) / 10;
        return {
          ...prod,
          rating: blendedRating
        };
      }
      return prod;
    });
    await handleSaveProducts(updated);
  };

  const handleSwitchRole = (role: 'guest' | 'patient' | 'doctor' | 'admin') => {
    setCurrentRole(role);
    localStorage.setItem('ayurveez_role', role);
  };

  // Cart Management
  const [cart, setCart] = useState<Product[]>(() => {
    const savedCart = localStorage.getItem('ayurveez_cart');
    if (savedCart) {
      try { return JSON.parse(savedCart); } catch (e) { return []; }
    }
    return [];
  });

  // Local notification banner for products added to cart
  const [cartNotification, setCartNotification] = useState<string | null>(null);

  // Sync cart to localstorage
  useEffect(() => {
    localStorage.setItem('ayurveez_cart', JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (product: Product) => {
    if (product.isOutOfStock) return;
    setCart(prev => [...prev, product]);
    setCartNotification(`✓ "${product.title}" added to your Apothecary Cart!`);
    setTimeout(() => {
      setCartNotification(null);
    }, 4000);
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleRemoveOneFromCart = (id: string) => {
    setCart(prev => {
      const idx = prev.findIndex(item => item.id === id);
      if (idx > -1) {
        const nextCart = [...prev];
        nextCart.splice(idx, 1);
        return nextCart;
      }
      return prev;
    });
  };

  const handleClearCart = () => {
    setCart([]);
  };
  
  // Initialize from LocalStorage or backup default list of appointments
  const [appointments, _setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('ayurveez_appointments');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return DEFAULT_APPOINTMENTS; }
    }
    return DEFAULT_APPOINTMENTS;
  });

  // Interceptor wrapper to automatically sync local edits back to live Firestore
  const setAppointments = (
    value: Appointment[] | ((prev: Appointment[]) => Appointment[])
  ) => {
    if (typeof value === 'function') {
      _setAppointments(prev => {
        const nextValue = value(prev);
        localStorage.setItem('ayurveez_appointments', JSON.stringify(nextValue));
        for (const appt of nextValue) {
          saveAppointmentToFirestore(appt).catch(e => {
            console.error("Error syncing appointment changes to Firestore:", e);
          });
        }
        return nextValue;
      });
    } else {
      const nextValue = value;
      _setAppointments(nextValue);
      localStorage.setItem('ayurveez_appointments', JSON.stringify(nextValue));
      for (const appt of nextValue) {
        saveAppointmentToFirestore(appt).catch(e => {
          console.error("Error syncing appointment changes to Firestore:", e);
        });
      }
    }
  };

  const [patientName, setPatientName] = useState<string>("Rahul Mehta");

  // Save changes to localStorage on appointments update
  useEffect(() => {
    localStorage.setItem('ayurveez_appointments', JSON.stringify(appointments));
  }, [appointments]);

  // Sync state with online Firestore backend silently
  useEffect(() => {
    async function loadFirebaseData() {
      try {
        console.log("Synchronizing catalog with Firestore database...");
        const dbProducts = await fetchProductsFromFirestore();
        if (dbProducts && dbProducts.length > 0) {
          setProducts(dbProducts);
          localStorage.setItem('ayurveez_products', JSON.stringify(dbProducts));
        }

        const dbAppts = await fetchAppointmentsFromFirestore(DEFAULT_APPOINTMENTS);
        if (dbAppts && dbAppts.length > 0) {
          _setAppointments(dbAppts);
          localStorage.setItem('ayurveez_appointments', JSON.stringify(dbAppts));
        }
      } catch (err) {
        console.error("Failed to prefetch Firestore database entries:", err);
      }
    }
    loadFirebaseData();
  }, []);

  // Product Grid Category filter
  const [productCategoryFilter, setProductCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredProducts = products.filter(prod => {
    const matchesCat = productCategoryFilter === 'all' || prod.category === productCategoryFilter;
    const matchesSearch = prod.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          prod.shortDetail.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div id="ayurveez-root-container" className="min-h-screen bg-[#FCFAF5] font-sans antialiased text-[#2E3C32] flex flex-col justify-between">
      
      {/* 1. Header with custom scrolling ticker and alternating banner */}
      <Header 
        currentRole={currentRole}
        onSwitchRole={(role) => {
          handleSwitchRole(role);
          if (role === 'admin') {
            setActiveTab('admin-dashboard');
          } else if (role === 'patient') {
            setActiveTab('patient-dashboard');
          } else if (role === 'doctor') {
            setActiveTab('doctor-dashboard');
          } else {
            setActiveTab('home');
          }
        }}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        patientName={patientName}
        cartCount={cart.length}
        onSelectCategory={(cat) => setProductCategoryFilter(cat)}
      />

      {/* 2. Success Alert Box for Cart updates */}
      {cartNotification && (
        <div className="fixed top-20 right-4 sm:right-8 z-50 max-w-sm w-full bg-[#2E5A44] text-white border border-[#C5D59A] px-4.5 py-3 rounded-2xl shadow-xl animate-bounce-subtle flex items-center justify-between font-sans text-xs">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="h-4 w-4 text-[#C5D59A]" />
            <span className="font-bold">{cartNotification}</span>
          </div>
          <button 
            onClick={() => setActiveTab('checkout')}
            className="ml-3.5 text-[10px] font-mono tracking-widest uppercase font-bold text-white bg-white/10 hover:bg-white/20 px-2 py-1 rounded cursor-pointer"
          >
            Checkout
          </button>
        </div>
      )}

      {/* 3. Main content body viewport with sticky offset spacing */}
      <main id="primary-content-viewport" className="flex-grow pt-0 transition-all duration-300">
               {/* Navigation router control switcher */}
        {activeTab === 'home' ? (
          <HomeView 
            products={products}
            onSelectProduct={(product) => {
              setSelectedProduct(product);
              setActiveTab('product-detail');
            }}
            onSelectPatientTab={() => {
              setActiveTab('login');
            }}
            onSelectDoctorTab={() => {
              setActiveTab('login');
            }}
            cart={cart}
            onAddToCart={handleAddToCart}
            onRemoveOneFromCart={handleRemoveOneFromCart}
            onViewMoreProducts={() => setActiveTab('products')}
          />
        ) : activeTab === 'products' ? (
          <div id="product-grid-section" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section title */}
            <div className="border-b border-[#E8E2D2] pb-6 mb-12 text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold font-mono tracking-widest text-[#9A7D46] uppercase block mb-1">
                APOTHECARY RANGE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E3B2C]">
                Clean Classical Ayurvedic Formulations
              </h2>
            </div>

            {/* Search & Category Filter toolbar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-[#F5F2E7] border border-[#E4DDCE] p-4 rounded-2xl mb-8 font-semibold">
              {/* Search bar */}
              <div className="relative w-full sm:max-w-sm text-xs">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                <input 
                  type="text"
                  placeholder="Search herbal compounds, botanicals..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-white rounded-xl border border-[#DCD5C4] focus:outline-hidden text-[#1E3B2C]"
                />
              </div>

              {/* Category switcher */}
              <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 font-bold text-xs uppercase tracking-wider font-semibold">
                {[
                  { key: 'all', label: 'All Combos' },
                  { key: 'medicine', label: 'Medicine' },
                  { key: 'supplements', label: 'Supplements' },
                  { key: 'immunity', label: 'Immunity Shield' },
                  { key: 'cosmetics', label: 'Skin & Beauty' },
                  { key: 'wellness', label: 'Daily Wellness' }
                ].map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => setProductCategoryFilter(tab.key)}
                    className="px-3.5 py-1.5 rounded-lg border transition-all cursor-pointer border-[#DCDBCC] bg-white text-gray-650 hover:bg-[#FCFAF2]"
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Products Cards Grid */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 text-gray-500 text-sm font-semibold">
                No matching botanical formulations cataloged. Try selecting another category filter.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((prod) => {
                  const qty = cart.filter(item => item.id === prod.id).length;
                  return (
                    <div 
                      key={prod.id}
                      id={`product-card-${prod.id}`}
                      className={`bg-white rounded-3xl overflow-hidden border border-[#ECE5D4] flex flex-col justify-between hover:shadow-lg hover:border-[#2E5A44]/30 transition-all duration-300 relative ${prod.isOutOfStock ? 'opacity-85' : ''}`}
                    >
                      <div 
                        className="cursor-pointer group flex-grow"
                        onClick={() => {
                          setSelectedProduct(prod);
                          setActiveTab('product-detail');
                        }}
                      >
                        {/* Modified to use perfect aspect ratio and object-contain, so complete image is beautifully visible on all responsive devices */}
                        <div className="h-64 sm:h-72 w-full relative overflow-hidden bg-white border-b border-[#ECE5D4] p-4 flex items-center justify-center">
                          <img 
                            referrerPolicy="no-referrer" 
                            src={prod.image} 
                            alt={prod.title} 
                            className="max-h-full max-w-full object-contain shrink-0 group-hover:scale-105 transition-transform duration-300" 
                          />
                          <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                            <span className="bg-emerald-950 text-white font-mono text-[9px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full">
                              {prod.category}
                            </span>
                            {prod.isOutOfStock && (
                              <span className="bg-rose-700 text-white font-mono text-[9px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full z-10 animate-pulse">
                                Out of stock
                              </span>
                            )}
                            {prod.discount && prod.discount > 0 ? (
                              <span className="bg-amber-500 text-stone-900 font-mono text-[9px] uppercase tracking-wider font-bold px-2.5 py-0.5 rounded-full z-10 font-bold font-semibold">
                                -{prod.discount}% OFF
                              </span>
                            ) : null}
                          </div>
                        </div>

                        <div className="p-6">
                          <div className="flex items-center text-[#D4AF37] space-x-0.5 text-xs mb-1.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`h-3 w-3 ${i < Math.floor(prod.rating) ? 'fill-[#D4AF37] text-transparent' : 'text-gray-200'}`} />
                            ))}
                            <span className="text-[10px] bg-sky-55 text-sky-850 px-1.5 py-0.5 rounded-sm font-bold font-mono ml-2">Verified</span>
                          </div>

                          <h3 className="font-serif text-lg font-bold text-[#1E3B2C] leading-snug mb-1 group-hover:text-[#2E5A44] transition-colors">
                            {prod.title}
                          </h3>

                          <p className="text-xs text-gray-650 leading-relaxed line-clamp-2">
                            {prod.shortDetail}
                          </p>
                        </div>
                      </div>

                      <div className="p-6 border-t border-[#F2EDE1] flex justify-between items-center bg-[#FCFAF5] font-semibold">
                        <div className="flex flex-col">
                          <span className="text-lg font-bold text-[#2E5A44]">₹{prod.price}</span>
                          {prod.discount && prod.discount > 0 ? (
                            <span className="text-[10px] line-through text-gray-400 font-mono">
                              ₹{Math.round(prod.price * (1 + prod.discount / 100))}
                            </span>
                          ) : null}
                        </div>
                        
                        {prod.isOutOfStock ? (
                          <span className="text-[10px] uppercase font-mono font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-100">
                            Sold Out
                          </span>
                        ) : qty === 0 ? (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddToCart(prod);
                            }}
                            className="bg-[#2E5A44] text-white hover:bg-[#1E3B2C] px-4 py-2 font-bold rounded-xl text-xs transition-colors cursor-pointer flex items-center gap-1 shadow-xs font-mono tracking-wide"
                            id={`add-to-cart-direct-${prod.id}`}
                          >
                            + Add to Cart
                          </button>
                        ) : (
                          /* Interactive quantity controllers / selector graphics identical to home page for instant visual catalog feedback */
                          <div 
                            className="flex items-center justify-between border border-[#2E5A44] text-[#2E5A44] bg-white rounded-xl overflow-hidden h-9 w-28 shadow-3xs"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveOneFromCart(prod.id);
                              }}
                              className="w-10 h-full flex items-center justify-center hover:bg-[#2E5A44]/10 transition-colors font-bold text-sm cursor-pointer"
                              title="Reduce quantity by 1"
                            >
                              -
                            </button>
                            <span className="font-mono font-extrabold text-xs select-none text-[#1E3B2C]">{qty}</span>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAddToCart(prod);
                              }}
                              className="w-10 h-full flex items-center justify-center hover:bg-[#2E5A44]/10 transition-colors font-bold text-sm cursor-pointer"
                              title="Increase quantity by 1"
                            >
                              +
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : activeTab === 'treatments' ? (
          <TreatmentsView />
        ) : activeTab === 'prakruti-info' ? (
          <PrakrutiInfoView 
            onStartQuiz={() => {
              if (currentRole === 'patient') {
                setActiveTab('patient-dashboard');
              } else {
                setActiveTab('login');
              }
            }} 
          />
        ) : activeTab === 'contact' ? (
          <ContactView />
        ) : activeTab === 'login' ? (
          <LoginView 
            onLoginSuccess={(role, name) => {
              handleSwitchRole(role);
              if (role === 'admin') {
                setActiveTab('admin-dashboard');
              } else if (role === 'patient') {
                setPatientName(name || 'Rahul Mehta');
                setActiveTab('patient-dashboard');
              } else {
                setActiveTab('doctor-dashboard');
              }
            }} 
            onGoBack={() => setActiveTab('home')}
          />
        ) : activeTab === 'checkout' ? (
          <CheckoutView 
            cart={cart}
            onRemoveFromCart={handleRemoveFromCart}
            onClearCart={handleClearCart}
            onGoBack={() => setActiveTab('products')}
          />
        ) : activeTab === 'product-detail' && selectedProduct ? (
          <ProductDetailPage 
            product={selectedProduct}
            onGoBack={() => setActiveTab('products')}
            cart={cart}
            onAddToCart={handleAddToCart}
            onRemoveOneFromCart={handleRemoveOneFromCart}
            onBookNow={() => {
              if (currentRole === 'guest') {
                setActiveTab('login');
              } else {
                setActiveTab('patient-dashboard');
              }
            }}
            onSaveRating={handleSaveRating}
          />
        ) : currentRole === 'patient' && activeTab === 'patient-dashboard' ? (
          <PatientDashboard 
            onSelectProduct={(product) => {
              setSelectedProduct(product);
              setActiveTab('product-detail');
            }}
            appointments={appointments}
            setAppointments={setAppointments}
            patientName={patientName}
          />
        ) : currentRole === 'doctor' && activeTab === 'doctor-dashboard' ? (
          <DoctorDashboard 
            appointments={appointments}
            setAppointments={setAppointments}
          />
        ) : currentRole === 'admin' && activeTab === 'admin-dashboard' ? (
          <AdminDashboardView 
            products={products}
            onSaveProducts={handleSaveProducts}
            onSelectProduct={(product) => {
              setSelectedProduct(product);
              setActiveTab('product-detail');
            }}
          />
        ) : (
          <div className="py-20 text-center text-xs font-mono">
            <BadgeAlert className="h-10 w-10 text-red-500 mx-auto mb-3" />
            <span>Unauthorized portal access role. Disconnect and re-login.</span>
          </div>
        )}

      </main>

      {/* 4. Global standard Footer on all subviews */}
      <Footer onNavigate={(tab) => {
        setCurrentRole('guest');
        setActiveTab(tab);
      }} />

      {/* Floating WhatsApp fixed action in bottom right as requested */}
      <a 
        href="https://wa.me/918271890090?text=Hy,%20Query%20About%20Ayurveez%20Healthcare!" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-3.5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer group animate-pulse-subtle" 
        title="Chat on WhatsApp"
        id="whatsapp-floating-btn"
      >
        <svg className="h-6.5 w-6.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}
