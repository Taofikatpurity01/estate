"use client";
import React, { useState, useEffect } from 'react';
import { Search, Home, MapPin, Bed, Bath, Square, Phone, Mail, User, Plus, X, Edit2, Trash2 } from 'lucide-react';


interface Listing {
  id: string;
  title: string;
  type: 'rent' | 'sale' | 'offer';
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  parking: boolean;
  furnished: boolean;
  description: string;
  image: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone: string;
  ownerId: string;
  createdAt: number;
}

interface User {
  id: string;
  name: string;
  email: string;
}

const ListingApp: React.FC = () => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [filteredListings, setFilteredListings] = useState<Listing[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState({
    rent: true,
    sale: true,
    offer: false
  });
  const [amenitiesFilter, setAmenitiesFilter] = useState({
    parking: false,
    furnished: false
  });
  const [sortBy, setSortBy] = useState('priceHighToLow');
  const [showModal, setShowModal] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [editingListing, setEditingListing] = useState<Listing | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    type: 'rent' as 'rent' | 'sale' | 'offer',
    price: '',
    location: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    parking: false,
    furnished: false,
    description: '',
    image: '',
    ownerName: '',
    ownerEmail: '',
    ownerPhone: ''
  });

  // Initialize with sample data and mock user
  useEffect(() => {
    const sampleListings: Listing[] = [
      {
        id: '1',
        title: 'Modern 3BR Apartment in Lekki',
        type: 'rent',
        price: 2500000,
        location: 'Lekki Phase 1, Lagos',
        bedrooms: 3,
        bathrooms: 2,
        area: 120,
        parking: true,
        furnished: true,
        description: 'Beautiful modern apartment with ocean view',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400',
        ownerName: 'John Doe',
        ownerEmail: 'john@example.com',
        ownerPhone: '+234 801 234 5678',
        ownerId: 'user1',
        createdAt: Date.now()
      },
      {
        id: '2',
        title: '5BR Detached Duplex for Sale',
        type: 'sale',
        price: 85000000,
        location: 'Ikoyi, Lagos',
        bedrooms: 5,
        bathrooms: 4,
        area: 350,
        parking: true,
        furnished: false,
        description: 'Luxurious duplex in a premium location',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400',
        ownerName: 'Jane Smith',
        ownerEmail: 'jane@example.com',
        ownerPhone: '+234 802 345 6789',
        ownerId: 'user2',
        createdAt: Date.now() - 86400000
      }
    ];
    setListings(sampleListings);
    
    // Mock current user
    setCurrentUser({ id: 'user1', name: 'John Doe', email: 'john@example.com' });
    setIsSignedIn(true);
  }, []);

  // Filter and sort listings
  useEffect(() => {
    let filtered = listings.filter(listing => {
      const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          listing.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter[listing.type];
      const matchesAmenities = (!amenitiesFilter.parking || listing.parking) &&
                              (!amenitiesFilter.furnished || listing.furnished);
      return matchesSearch && matchesType && matchesAmenities;
    });

    // Sort
    filtered.sort((a, b) => {
      switch(sortBy) {
        case 'priceHighToLow':
          return b.price - a.price;
        case 'priceLowToHigh':
          return a.price - b.price;
        case 'newest':
          return b.createdAt - a.createdAt;
        default:
          return 0;
      }
    });

    setFilteredListings(filtered);
  }, [listings, searchTerm, typeFilter, amenitiesFilter, sortBy]);

  const handleAddListing = () => {
    if (!isSignedIn) {
      alert('Please sign in to add a listing');
      return;
    }
    setEditingListing(null);
    setFormData({
      title: '',
      type: 'rent',
      price: '',
      location: '',
      bedrooms: '',
      bathrooms: '',
      area: '',
      parking: false,
      furnished: false,
      description: '',
      image: '',
      ownerName: currentUser?.name || '',
      ownerEmail: currentUser?.email || '',
      ownerPhone: ''
    });
    setShowModal(true);
  };

  const handleEditListing = (listing: Listing) => {
    setEditingListing(listing);
    setFormData({
      title: listing.title,
      type: listing.type,
      price: listing.price.toString(),
      location: listing.location,
      bedrooms: listing.bedrooms.toString(),
      bathrooms: listing.bathrooms.toString(),
      area: listing.area.toString(),
      parking: listing.parking,
      furnished: listing.furnished,
      description: listing.description,
      image: listing.image,
      ownerName: listing.ownerName,
      ownerEmail: listing.ownerEmail,
      ownerPhone: listing.ownerPhone
    });
    setShowModal(true);
  };

  const handleDeleteListing = (id: string) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      setListings(listings.filter(l => l.id !== id));
    }
  };

  const handleSubmit = () => {
    
    const newListing: Listing = {
      id: editingListing?.id || Date.now().toString(),
      title: formData.title,
      type: formData.type,
      price: parseFloat(formData.price),
      location: formData.location,
      bedrooms: parseInt(formData.bedrooms),
      bathrooms: parseInt(formData.bathrooms),
      area: parseFloat(formData.area),
      parking: formData.parking,
      furnished: formData.furnished,
      description: formData.description,
      image: formData.image || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400',
      ownerName: formData.ownerName,
      ownerEmail: formData.ownerEmail,
      ownerPhone: formData.ownerPhone,
      ownerId: currentUser?.id || '',
      createdAt: editingListing?.createdAt || Date.now()
    };

    if (editingListing) {
      setListings(listings.map(l => l.id === editingListing.id ? newListing : l));
    } else {
      setListings([newListing, ...listings]);
    }
    
    setShowModal(false);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(price);
  };

  const isOwner = (listing: Listing) => {
    return currentUser && listing.ownerId === currentUser.id;
  };

  return (
    <div className="min-h-screen bg-gray-50 w-full">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Home className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">
                <span className="text-blue-600">Tabernacle</span>Estate
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Home</span>
              <span className="text-gray-600">About</span>
              {isSignedIn ? (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-700">{currentUser?.name}</span>
                  <button
                    onClick={handleAddListing}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Listing</span>
                  </button>
                </div>
              ) : (
                <span className="text-gray-600">Sign in</span>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1 bg-white rounded-lg shadow p-6 h-fit">
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Term:
              </label>
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">Type:</label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={typeFilter.rent && typeFilter.sale}
                    onChange={(e) => setTypeFilter({ ...typeFilter, rent: e.target.checked, sale: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="ml-2 text-gray-700">Rent & Sale</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={typeFilter.rent}
                    onChange={(e) => setTypeFilter({ ...typeFilter, rent: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="ml-2 text-gray-700">Rent</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={typeFilter.sale}
                    onChange={(e) => setTypeFilter({ ...typeFilter, sale: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="ml-2 text-gray-700">Sale</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={typeFilter.offer}
                    onChange={(e) => setTypeFilter({ ...typeFilter, offer: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="ml-2 text-gray-700">Offer</span>
                </label>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">Amenities:</label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={amenitiesFilter.parking}
                    onChange={(e) => setAmenitiesFilter({ ...amenitiesFilter, parking: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="ml-2 text-gray-700">Parking</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={amenitiesFilter.furnished}
                    onChange={(e) => setAmenitiesFilter({ ...amenitiesFilter, furnished: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="ml-2 text-gray-700">Furnished</span>
                </label>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="priceHighToLow">Price high to low</option>
                <option value="priceLowToHigh">Price low to high</option>
                <option value="newest">Newest first</option>
              </select>
            </div>

            <button className="w-full bg-slate-700 text-white py-3 rounded-lg hover:bg-slate-800 transition">
              SEARCH
            </button>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Listing results:</h2>
            
            {filteredListings.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg shadow">
                <p className="text-gray-500">No listings found matching your criteria</p>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredListings.map((listing) => (
                  <div key={listing.id} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition">
                    <div className="md:flex">
                      <div className="md:w-1/3">
                        <img
                          src={listing.image}
                          alt={listing.title}
                          className="w-full h-64 object-cover"
                        />
                      </div>
                      <div className="md:w-2/3 p-6">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">{listing.title}</h3>
                            <div className="flex items-center text-gray-600 mb-2">
                              <MapPin className="w-4 h-4 mr-1" />
                              <span className="text-sm">{listing.location}</span>
                            </div>
                          </div>
                          {isOwner(listing) && (
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleEditListing(listing)}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteListing(listing.id)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </div>
                        
                        <p className="text-2xl font-bold text-blue-600 mb-3">
                          {formatPrice(listing.price)}
                          {listing.type === 'rent' && <span className="text-sm font-normal text-gray-600">/year</span>}
                        </p>

                        <div className="flex flex-wrap gap-4 mb-4">
                          <div className="flex items-center text-gray-700">
                            <Bed className="w-5 h-5 mr-1" />
                            <span>{listing.bedrooms} Beds</span>
                          </div>
                          <div className="flex items-center text-gray-700">
                            <Bath className="w-5 h-5 mr-1" />
                            <span>{listing.bathrooms} Baths</span>
                          </div>
                          <div className="flex items-center text-gray-700">
                            <Square className="w-5 h-5 mr-1" />
                            <span>{listing.area} sqm</span>
                          </div>
                        </div>

                        <div className="flex gap-2 mb-4">
                          <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full uppercase">
                            {listing.type}
                          </span>
                          {listing.parking && (
                            <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                              Parking
                            </span>
                          )}
                          {listing.furnished && (
                            <span className="px-3 py-1 bg-purple-100 text-purple-800 text-xs font-semibold rounded-full">
                              Furnished
                            </span>
                          )}
                        </div>

                        <p className="text-gray-600 text-sm mb-4">{listing.description}</p>

                        {isOwner(listing) ? (
                          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <p className="text-sm font-semibold text-green-800 mb-2">Your Listing - Contact Info:</p>
                            <div className="space-y-1 text-sm text-gray-700">
                              <div className="flex items-center">
                                <User className="w-4 h-4 mr-2 text-green-600" />
                                <span>{listing.ownerName}</span>
                              </div>
                              <div className="flex items-center">
                                <Phone className="w-4 h-4 mr-2 text-green-600" />
                                <span>{listing.ownerPhone}</span>
                              </div>
                              <div className="flex items-center">
                                <Mail className="w-4 h-4 mr-2 text-green-600" />
                                <span>{listing.ownerEmail}</span>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <p className="text-sm text-blue-800">
                              <strong>Interested?</strong> Contact the site administrator to get in touch with the property owner.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Add/Edit Listing Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-900">
                {editingListing ? 'Edit Listing' : 'Add New Listing'}
              </h3>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as 'rent' | 'sale' | 'offer' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="rent">Rent</option>
                    <option value="sale">Sale</option>
                    <option value="offer">Offer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price (₦)</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bedrooms</label>
                  <input
                    type="number"
                    required
                    value={formData.bedrooms}
                    onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bathrooms</label>
                  <input
                    type="number"
                    required
                    value={formData.bathrooms}
                    onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Area (sqm)</label>
                  <input
                    type="number"
                    required
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.parking}
                    onChange={(e) => setFormData({ ...formData, parking: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="ml-2 text-gray-700">Parking</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.furnished}
                    onChange={(e) => setFormData({ ...formData, furnished: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="ml-2 text-gray-700">Furnished</span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  required
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="border-t pt-4">
                <h4 className="font-semibold text-gray-900 mb-3">Contact Information</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Owner Name</label>
                    <input
                      type="text"
                      required
                      value={formData.ownerName}
                      onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.ownerEmail}
                      onChange={(e) => setFormData({ ...formData, ownerEmail: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input
                      type="tel"
                      required
                      value={formData.ownerPhone}
                      onChange={(e) => setFormData({ ...formData, ownerPhone: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editingListing ? 'Update Listing' : 'Add Listing'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListingApp;