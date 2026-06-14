import React, { useState } from 'react';
import { Plus, Edit3, Trash2, Package, Check, X, ShieldAlert, Sparkles, Image, RefreshCw, AlertCircle, Heart } from 'lucide-react';
import { Product } from '../types';

interface AdminDashboardViewProps {
  products: Product[];
  onSaveProducts: (updatedProducts: Product[]) => void;
  onSelectProduct: (product: Product) => void;
}

export default function AdminDashboardView({ products, onSaveProducts, onSelectProduct }: AdminDashboardViewProps) {
  // Editing state
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form states (used for both Add and Edit)
  const [formData, setFormData] = useState({
    title: '',
    scientificName: '',
    category: 'wellness',
    price: 0,
    discount: 0,
    image: '',
    shortDetail: '',
    longDetail: '',
    dosage: '1 capsule twice daily with warm food',
    benefitsText: '',
    isOutOfStock: false,
    rating: 4.8
  });

  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Help convert standard google drive links automatically to web-usable embed URLs
  const convertDriveUrl = (url: string): string => {
    if (!url) return '';
    const cleanUrl = url.trim();
    try {
      // Direct file sharing link
      // Pattern: drive.google.com/file/d/FILE_ID/view...
      const fileIdMatch = cleanUrl.match(/\/file\/d\/([a-zA-Z0-9-_]+)/);
      if (fileIdMatch && fileIdMatch[1]) {
        return `https://lh3.googleusercontent.com/d/${fileIdMatch[1]}`;
      }
      
      // Open / uc links
      // Pattern: id=FILE_ID
      const idMatch = cleanUrl.match(/[?&]id=([a-zA-Z0-9-_]+)/);
      if (idMatch && idMatch[1]) {
        return `https://lh3.googleusercontent.com/d/${idMatch[1]}`;
      }
    } catch (e) {
      console.error("Failed to convert drive link", e);
    }
    return cleanUrl;
  };

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  // Populate form for editing
  const handleStartEdit = (prod: Product) => {
    setEditingProductId(prod.id);
    setFormData({
      title: prod.title,
      scientificName: prod.scientificName || '',
      category: prod.category,
      price: prod.price,
      discount: prod.discount || 0,
      image: prod.image,
      shortDetail: prod.shortDetail,
      longDetail: prod.longDetail || '',
      dosage: prod.dosage || '1 capsule twice daily with warm food',
      benefitsText: prod.benefits.join(', '),
      isOutOfStock: !!prod.isOutOfStock,
      rating: prod.rating || 4.8
    });
    setShowAddForm(false);
  };

  // Reset form fields
  const handleResetForm = () => {
    setFormData({
      title: '',
      scientificName: '',
      category: 'wellness',
      price: 0,
      discount: 0,
      image: '',
      shortDetail: '',
      longDetail: '',
      dosage: '1 capsule twice daily with warm food',
      benefitsText: '',
      isOutOfStock: false,
      rating: 4.8
    });
    setEditingProductId(null);
    setShowAddForm(false);
  };

  // Submit Handler for Add / Edit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.image || !formData.shortDetail) {
      showNotification('error', 'All core fields (Title, Image Link, and Short Summary) are required.');
      return;
    }

    const processedImage = convertDriveUrl(formData.image);
    const benefitsArray = formData.benefitsText
      .split(',')
      .map(b => b.trim())
      .filter(Boolean);

    if (benefitsArray.length === 0) {
      benefitsArray.push('Handcrafted customized botanical composite');
    }

    if (editingProductId) {
      // EDIT existing product
      const updated = products.map(p => {
        if (p.id === editingProductId) {
          return {
            ...p,
            title: formData.title,
            scientificName: formData.scientificName,
            category: formData.category,
            price: Number(formData.price),
            discount: Number(formData.discount),
            image: processedImage,
            shortDetail: formData.shortDetail,
            longDetail: formData.longDetail,
            dosage: formData.dosage,
            benefits: benefitsArray,
            isOutOfStock: formData.isOutOfStock,
            rating: Number(formData.rating)
          };
        }
        return p;
      });
      onSaveProducts(updated);
      showNotification('success', `"${formData.title}" updated successfully.`);
    } else {
      // ADD new product
      const newProduct: Product = {
        id: `formulation-${Date.now()}`,
        title: formData.title,
        scientificName: formData.scientificName,
        category: formData.category,
        price: Number(formData.price),
        discount: Number(formData.discount),
        image: processedImage,
        shortDetail: formData.shortDetail,
        longDetail: formData.longDetail,
        dosage: formData.dosage,
        benefits: benefitsArray,
        isOutOfStock: formData.isOutOfStock,
        rating: Number(formData.rating)
      };
      onSaveProducts([newProduct, ...products]);
      showNotification('success', `"${formData.title}" added to active apothecary list.`);
    }

    handleResetForm();
  };

  // Quick toggle out of stock status
  const handleToggleStock = (prodId: string) => {
    const updated = products.map(p => {
      if (p.id === prodId) {
        return { ...p, isOutOfStock: !p.isOutOfStock };
      }
      return p;
    });
    onSaveProducts(updated);
    showNotification('success', 'Product inventory status updated.');
  };

  // Delete product entry
  const handleDeleteProduct = (prodId: string, title: string) => {
    if (confirm(`Are you absolutely sure you want to delete "${title}" from the primary medical catalog?`)) {
      const updated = products.filter(p => p.id !== prodId);
      onSaveProducts(updated);
      showNotification('success', `"${title}" has been removed.`);
    }
  };

  // Stats Counters
  const totalFormulations = products.length;
  const outOfStockCount = products.filter(p => p.isOutOfStock).length;
  const activeStockCount = totalFormulations - outOfStockCount;

  return (
    <div id="vaidya-admin-desk-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans text-left">
      
      {/* 1. Header Hero section */}
      <div className="bg-gradient-to-tr from-[#1E3B2C] to-[#2E5A44] rounded-3xl p-6 sm:p-10 text-[#FCFAF2] shadow-xl relative overflow-hidden mb-10">
        <div className="absolute top-0 right-0 p-10 opacity-10">
          <Package className="h-64 w-64" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest bg-yellow-450 text-neutral-900 px-3 py-1 rounded-full uppercase">
              Vaidya Administrative Portal
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight">
              Apothecary Management Desk
            </h1>
            <p className="text-xs sm:text-sm text-[#EAEFD9] max-w-xl">
              Regulate your system-wide combos, edit raw botanical ingredients, fine-tune pricing, apply patient discounts, and customize active cataloging configurations securely.
            </p>
          </div>
          <button
            onClick={() => {
              handleResetForm();
              setShowAddForm(true);
            }}
            className="flex items-center gap-2 self-start md:self-center px-6 py-3.5 bg-[#FAF8F0] hover:bg-[#F3EFE3] text-[#2E5A44] text-xs font-bold font-mono tracking-wider uppercase rounded-xl transition-all shadow-md cursor-pointer shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Formulation</span>
          </button>
        </div>
      </div>

      {/* Primary Notifications banner */}
      {notification && (
        <div 
          className={`mb-6 p-4 rounded-xl flex items-center space-x-3 text-xs font-bold animate-pulse font-mono ${
            notification.type === 'success' 
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
              : 'bg-rose-50 text-rose-800 border border-rose-250'
          }`}
        >
          <AlertCircle className="h-4.5 w-4.5 shrink-0" />
          <span>{notification.message}</span>
        </div>
      )}

      {/* 2. Overarching Metrics Cards Group */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="bg-[#FAF8F2] border border-[#E9E4D4] p-6 rounded-2xl flex items-center space-x-4">
          <div className="p-3 bg-[#EAEFD9] rounded-xl text-[#2E5A44]">
            <Package className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-[10px] text-gray-500 font-mono tracking-widest uppercase font-bold">Cataloged Products</span>
            <strong className="text-2xl text-[#1E3B2C] font-serif">{totalFormulations} Formulas</strong>
          </div>
        </div>

        <div className="bg-[#FAF8F2] border border-[#E9E4D4] p-6 rounded-2xl flex items-center space-x-4">
          <div className="p-3 bg-emerald-50 rounded-xl text-[#1E3B2C]">
            <Check className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-[10px] text-gray-500 font-mono tracking-widest uppercase font-bold">Active in Stock</span>
            <strong className="text-2xl text-[#2E5A44] font-serif">{activeStockCount} Formulas</strong>
          </div>
        </div>

        <div className="bg-[#FAF8F2] border border-[#E9E4D4] p-6 rounded-2xl flex items-center space-x-4">
          <div className="p-3 bg-rose-50 rounded-xl text-rose-700">
            <X className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-[10px] text-gray-400 font-mono tracking-widest uppercase font-bold">Out of Stock Labels</span>
            <strong className="text-2xl text-rose-800 font-serif">{outOfStockCount} Formulas</strong>
          </div>
        </div>
      </div>

      {/* 3. Add or Edit Product Form panel */}
      {(showAddForm || editingProductId) && (
        <div className="mb-12 bg-[#FAF8F2] border-[#E8E2D2] border-2 rounded-3xl p-6 sm:p-8 shadow-md">
          <div className="flex items-center justify-between border-b border-[#E8E2D2] pb-4 mb-6">
            <h2 className="font-serif text-xl font-bold text-[#1E3B2C] flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#9A7D46]" />
              <span>{editingProductId ? 'Edit cataloged formulation details' : 'Register New Botanical Formulation'}</span>
            </h2>
            <button 
              onClick={handleResetForm}
              className="p-1.5 bg-gray-100 hover:bg-gray-250 text-gray-500 rounded-lg"
              title="Close editor form"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 text-xs sm:text-sm font-semibold">
            
            {/* Row 1: Title & category */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="block text-[#1E3B2C] uppercase tracking-wider font-mono text-[10px]">Product Name / Title*</label>
                <input 
                  type="text" 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="e.g. Navara Red Rice Face Scrub"
                  className="w-full bg-white border border-[#E8E2D2] p-3 rounded-xl text-gray-800 font-medium font-sans focus:outline-[#2E5A44]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[#1E3B2C] uppercase tracking-wider font-mono text-[10px]">Therapeutic Category*</label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full bg-white border border-[#E8E2D2] p-3 rounded-xl text-gray-800 font-sans focus:outline-[#2E5A44]"
                >
                  <option value="cosmetics">Skin & Hair Care (Cosmetics)</option>
                  <option value="immunity">Weight & Immunity</option>
                  <option value="wellness">Daily Health</option>
                  <option value="supplements">Supplements</option>
                  <option value="medicine">Medicine</option>
                </select>
              </div>
            </div>

            {/* Row 2: Scientific Name & Pricing & discount */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="space-y-1.5">
                <label className="block text-[#1E3B2C] uppercase tracking-wider font-mono text-[10px]">Scientific Botanical Name (Optional)</label>
                <input 
                  type="text" 
                  value={formData.scientificName}
                  onChange={(e) => setFormData({...formData, scientificName: e.target.value})}
                  placeholder="e.g. Oryza sativa var. Navara"
                  className="w-full bg-white border border-[#E8E2D2] p-3 rounded-xl text-gray-800 font-medium font-serif italic focus:outline-[#2E5A44]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[#1E3B2C] uppercase tracking-wider font-mono text-[10px]">Price (INR ₹)*</label>
                <input 
                  type="number" 
                  value={formData.price}
                  onChange={(e) => setFormData({...formData, price: Number(e.target.value)})}
                  placeholder="e.g. 450"
                  className="w-full bg-white border border-[#E8E2D2] p-3 rounded-xl text-gray-800 font-medium font-mono focus:outline-[#2E5A44]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[#1E3B2C] uppercase tracking-wider font-mono text-[10px]">Active discount (%)</label>
                <input 
                  type="number" 
                  value={formData.discount}
                  onChange={(e) => setFormData({...formData, discount: Number(e.target.value)})}
                  placeholder="15"
                  className="w-full bg-white border border-[#E8E2D2] p-3 rounded-xl text-gray-800 font-medium font-mono focus:outline-[#2E5A44]"
                />
              </div>
            </div>

            {/* Row 3: Image link with conversion hints */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-[#1E3B2C] uppercase tracking-wider font-mono text-[10px]">Formulation Image Link*</label>
                <span className="text-[10px] text-[#8A795D] font-mono">Google Drive sharing files automatically converted</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <div className="relative sm:col-span-10">
                  <input 
                    type="text" 
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    placeholder="https://drive.google.com/file/d/... or generic URL"
                    className="w-full bg-white border border-[#E8E2D2] pl-10 pr-3 py-3 rounded-xl text-gray-800 font-medium font-mono focus:outline-[#2E5A44]"
                  />
                  <Image className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400" />
                </div>
                {formData.image && (
                  <div className="sm:col-span-2 flex justify-center">
                    <img 
                      referrerPolicy="no-referrer"
                      src={convertDriveUrl(formData.image)} 
                      alt="Formulation Preview" 
                      className="h-12 w-12 rounded-lg object-cover border border-[#E8E2D2] bg-gray-50 bg-center"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=120"; // clean placeholder on raw error
                      }}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Row 4: Descriptions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="block text-[#1E3B2C] uppercase tracking-wider font-mono text-[10px]">Short Summary (Grid Display)*</label>
                <input 
                  type="text" 
                  value={formData.shortDetail}
                  onChange={(e) => setFormData({...formData, shortDetail: e.target.value})}
                  placeholder="e.g. Cellular recovery formula fortified with freshly crushed rice lipids."
                  className="w-full bg-white border border-[#E8E2D2] p-3 rounded-xl text-gray-800 font-medium font-sans focus:outline-[#2E5A44]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[#1E3B2C] uppercase tracking-wider font-mono text-[10px]">Suggested Usage / Daily Dosage</label>
                <input 
                  type="text" 
                  value={formData.dosage}
                  onChange={(e) => setFormData({...formData, dosage: e.target.value})}
                  placeholder="e.g. Applying locally on targeted area or 1 Capsule twice daily"
                  className="w-full bg-white border border-[#E8E2D2] p-3 rounded-xl text-gray-800 font-medium font-sans focus:outline-[#2E5A44]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[#1E3B2C] uppercase tracking-wider font-mono text-[10px]">Long In-Depth Formula Specification</label>
              <textarea 
                value={formData.longDetail}
                onChange={(e) => setFormData({...formData, longDetail: e.target.value})}
                placeholder="Details of the botanical synthesis, historical significance or medical formulation instructions."
                rows={4}
                className="w-full bg-white border border-[#E8E2D2] p-3 rounded-xl text-gray-800 font-medium font-sans focus:outline-[#2E5A44] leading-relaxed resize-none"
              />
            </div>

            {/* Benefits text (comma separated) */}
            <div className="space-y-1.5">
              <label className="block text-[#1E3B2C] uppercase tracking-wider font-mono text-[10px]">Therapeutic Benefits Checklist (Comma-separated)</label>
              <input 
                type="text" 
                value={formData.benefitsText}
                onChange={(e) => setFormData({...formData, benefitsText: e.target.value})}
                placeholder="e.g. Reduces dermal friction, Infuses rich vitamin B elements, Calms active eczema"
                className="w-full bg-white border border-[#E8E2D2] p-3 rounded-xl text-gray-800 font-medium font-sans focus:outline-[#2E5A44]"
              />
            </div>

            <div className="flex items-center space-x-3 bg-stone-150 p-3 rounded-xl w-fit border border-[#E3DCBF]">
              <input 
                type="checkbox" 
                id="out-of-stock-input-checkbox"
                checked={formData.isOutOfStock}
                onChange={(e) => setFormData({...formData, isOutOfStock: e.target.checked})}
                className="h-4.5 w-4.5 accent-[#2E5A44] cursor-pointer"
              />
              <label htmlFor="out-of-stock-input-checkbox" className="font-mono text-[11px] uppercase tracking-wider text-[#1E3B2C] cursor-pointer select-none font-bold">
                Mark as out of stock instantly
              </label>
            </div>

            <div className="pt-4 border-t border-[#EAE2CE] flex justify-end space-x-3 font-semibold">
              <button 
                type="button"
                onClick={handleResetForm}
                className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs rounded-xl cursor-pointer"
              >
                Cancel change
              </button>
              <button 
                type="submit"
                className="px-6 py-2.5 bg-[#2E5A44] text-white hover:bg-[#1E3B2C] text-xs font-mono font-bold uppercase tracking-wider rounded-xl cursor-pointer shadow-sm"
              >
                {editingProductId ? 'Apply core modifications' : 'Publish to apothecary catalog'}
              </button>
            </div>

          </form>
        </div>
      )}

      {/* 4. Main Products List Table / Cards for Management */}
      <div className="bg-[#FAF8F2] border border-[#E9E4D4] rounded-3xl overflow-hidden shadow-sm">
        
        <div className="p-6 bg-[#FAF6EC] border-b border-[#E9E4D4] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="font-serif text-lg font-bold text-[#1E3B2C]">
              Vaidya Formulation Records
            </h2>
            <p className="text-[11px] text-gray-500 font-mono tracking-wider uppercase mt-0.5">
              Currently registered dynamic items in physical inventory
            </p>
          </div>
          <span className="text-[11px] font-mono text-[#8A795D] bg-[#F3EFE3] px-3 py-1 rounded-full font-bold">
            Showing {products.length} registered formulas
          </span>
        </div>

        {products.length === 0 ? (
          <div className="p-20 text-center text-gray-500 text-sm font-semibold">
            All formulations are deleted. Click "Add New Formulation" to populate.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse font-sans text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#EFEBE0]/40 text-[#1E3B2C] uppercase text-[10px] tracking-wider font-mono border-b border-[#E9E4D4]">
                  <th className="p-4">Ingredients Card</th>
                  <th className="p-4">Scientific Name / Cat</th>
                  <th className="p-4">Base price</th>
                  <th className="p-4">Discount</th>
                  <th className="p-4 font-mono text-center">In Stock Status</th>
                  <th className="p-4 text-right">Administrative Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E4D4] font-medium text-gray-700">
                {products.map((prod) => (
                  <tr key={prod.id} className={`hover:bg-amber-50/20 transition-colors ${prod.isOutOfStock ? 'bg-stone-50/50' : ''}`}>
                    
                    {/* Item title card */}
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <img 
                          referrerPolicy="no-referrer"
                          src={prod.image} 
                          alt={prod.title} 
                          className="h-12 w-12 rounded-lg object-cover border border-[#DCDBCC]"
                        />
                        <div>
                          <strong 
                            onClick={() => onSelectProduct(prod)}
                            className="block font-serif text-sm font-bold text-[#1E3B2C] hover:text-[#2E5A44] transition-colors cursor-pointer line-clamp-1"
                          >
                            {prod.title}
                          </strong>
                          <span className="text-[10px] text-gray-500 line-clamp-1">{prod.shortDetail}</span>
                        </div>
                      </div>
                    </td>

                    {/* Scientific info / category */}
                    <td className="p-4 whitespace-nowrap">
                      {prod.scientificName ? (
                        <span className="block font-serif italic text-[#8A795D] font-bold text-xs">{prod.scientificName}</span>
                      ) : (
                        <span className="block italic text-gray-400">Not defined</span>
                      )}
                      <span className="inline-block text-[9px] font-mono uppercase bg-[#2E5A44]/10 text-[#2E5A44] px-2 py-0.5 rounded-full font-bold mt-1">
                        {prod.category}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="p-4 font-mono text-[#2E5A44] font-extrabold text-sm whitespace-nowrap">
                      ₹{prod.price}
                    </td>

                    {/* Discount */}
                    <td className="p-4 whitespace-nowrap">
                      {prod.discount && prod.discount > 0 ? (
                        <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded font-mono">
                          -{prod.discount}% OFF
                        </span>
                      ) : (
                        <span className="text-gray-400 font-mono text-[11px]">-</span>
                      )}
                    </td>

                    {/* Stock Status toggle button */}
                    <td className="p-4 font-mono text-center">
                      <button
                        onClick={() => handleToggleStock(prod.id)}
                        className={`px-3 py-1.5 rounded-full font-bold uppercase text-[9px] tracking-wider transition-all inline-flex items-center gap-1 cursor-pointer hover:scale-102 ${
                          prod.isOutOfStock 
                            ? 'bg-rose-150 border border-rose-300 text-rose-800' 
                            : 'bg-emerald-100 border border-emerald-300 text-emerald-800'
                        }`}
                        title="Click to toggle packaging availability status"
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${prod.isOutOfStock ? 'bg-rose-600' : 'bg-emerald-600'} animate-pulse`} />
                        <span>{prod.isOutOfStock ? 'OUT OF STOCK' : 'ACTIVE IN STOCK'}</span>
                      </button>
                    </td>

                    {/* Custom editor triggers */}
                    <td className="p-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end space-x-2">
                        {deleteConfirmId === prod.id ? (
                          <div className="flex items-center space-x-1.5 bg-rose-50 border border-rose-205 p-1 rounded-xl text-xs">
                            <span className="text-rose-800 font-bold px-1 font-mono">Delete?</span>
                            <button
                              onClick={() => {
                                const updated = products.filter(p => p.id !== prod.id);
                                onSaveProducts(updated);
                                setDeleteConfirmId(null);
                                showNotification('success', `"${prod.title}" has been removed.`);
                              }}
                              className="px-2.5 py-1 bg-rose-600 text-white rounded-lg font-bold hover:bg-rose-700 cursor-pointer text-[10px]"
                            >
                              Yes
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(null)}
                              className="px-2.5 py-1 bg-gray-200 text-gray-700 rounded-lg font-bold hover:bg-gray-300 cursor-pointer text-[10px]"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <>
                            <button
                              onClick={() => handleStartEdit(prod)}
                              className="p-2 text-[#2E5A44] bg-[#2E5A44]/10 hover:bg-[#2E5A44] hover:text-white rounded-lg transition-colors cursor-pointer"
                              title="Edit formulation fields"
                            >
                              <Edit3 className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(prod.id)}
                              className="p-2 text-rose-750 bg-rose-50 hover:bg-rose-600 hover:text-white rounded-lg transition-colors cursor-pointer"
                              title="Purge formulation"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

    </div>
  );
}
