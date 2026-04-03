'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  Save, 
  X,
  MapPin,
  Clock,
  Car,
  DollarSign,
  ArrowLeft
} from 'lucide-react';

interface Package {
  id: number;
  title: string;
  description: string;
  from_location: string;
  to_location: string;
  distance_km: number;
  duration_hours: number;
  vehicle_type: string;
  vehicle_model: string;
  vehicle_image?: string;
  price_per_km: number;
  base_price: number;
  total_price: number;
  inclusions: string[];
  exclusions: string[];
  highlights: string[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export default function AdminPackages() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPackage, setEditingPackage] = useState<Package | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    from_location: '',
    to_location: '',
    distance_km: 0,
    duration_hours: 0,
    vehicle_type: '',
    vehicle_model: '',
    vehicle_image: '',
    price_per_km: 0,
    base_price: 0,
    inclusions: [''],
    exclusions: [''],
    highlights: [''],
    is_active: true
  });
  const router = useRouter();

  const fetchPackages = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/packages?admin=true');
      if (response.ok) {
        const data = await response.json();
        setPackages(data.packages);
      } else if (response.status === 401) {
        router.push('/admin/login');
      }
    } catch (error) {
      console.error('Failed to fetch packages:', error);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchPackages();
  }, [fetchPackages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const packageData = {
      ...formData,
      inclusions: formData.inclusions.filter(item => item.trim()),
      exclusions: formData.exclusions.filter(item => item.trim()),
      highlights: formData.highlights.filter(item => item.trim())
    };

    try {
      const url = editingPackage ? '/api/admin/packages' : '/api/admin/packages';
      const method = editingPackage ? 'PUT' : 'POST';
      
      const requestData = editingPackage 
        ? { ...packageData, id: editingPackage.id }
        : packageData;

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      if (response.ok) {
        fetchPackages();
        resetForm();
      }
    } catch (error) {
      console.error('Failed to save package:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this package?')) {
      try {
        const response = await fetch(`/api/admin/packages?id=${id}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          fetchPackages();
        }
      } catch (error) {
        console.error('Failed to delete package:', error);
      }
    }
  };

  const togglePackageStatus = async (pkg: Package) => {
    try {
      const response = await fetch('/api/admin/packages', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: pkg.id,
          is_active: !pkg.is_active
        }),
      });

      if (response.ok) {
        fetchPackages();
      }
    } catch (error) {
      console.error('Failed to toggle package status:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      from_location: '',
      to_location: '',
      distance_km: 0,
      duration_hours: 0,
      vehicle_type: '',
      vehicle_model: '',
      vehicle_image: '',
      price_per_km: 0,
      base_price: 0,
      inclusions: [''],
      exclusions: [''],
      highlights: [''],
      is_active: true
    });
    setEditingPackage(null);
    setShowForm(false);
  };

  const startEdit = (pkg: Package) => {
    setEditingPackage(pkg);
    setFormData({
      title: pkg.title,
      description: pkg.description,
      from_location: pkg.from_location,
      to_location: pkg.to_location,
      distance_km: pkg.distance_km,
      duration_hours: pkg.duration_hours,
      vehicle_type: pkg.vehicle_type,
      vehicle_model: pkg.vehicle_model,
      vehicle_image: pkg.vehicle_image || '',
      price_per_km: pkg.price_per_km,
      base_price: pkg.base_price,
      inclusions: pkg.inclusions.length ? pkg.inclusions : [''],
      exclusions: pkg.exclusions.length ? pkg.exclusions : [''],
      highlights: pkg.highlights.length ? pkg.highlights : [''],
      is_active: pkg.is_active
    });
    setShowForm(true);
  };

  const addArrayItem = (field: 'inclusions' | 'exclusions' | 'highlights') => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
  };

  const updateArrayItem = (field: 'inclusions' | 'exclusions' | 'highlights', index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const removeArrayItem = (field: 'inclusions' | 'exclusions' | 'highlights', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading packages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/admin/dashboard')}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Dashboard</span>
              </button>
              <h1 className="text-xl font-semibold text-gray-900">Manage Packages</h1>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Package</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{pkg.title}</h3>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => togglePackageStatus(pkg)}
                      className={`p-1 rounded ${pkg.is_active ? 'text-green-600' : 'text-gray-400'}`}
                    >
                      {pkg.is_active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => startEdit(pkg)}
                      className="p-1 text-blue-600 hover:text-blue-800"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(pkg.id)}
                      className="p-1 text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4">{pkg.description}</p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>{pkg.from_location} → {pkg.to_location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>{pkg.distance_km} km • {pkg.duration_hours} hours</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Car className="w-4 h-4 text-gray-400" />
                    <span>{pkg.vehicle_type} - {pkg.vehicle_model}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="w-4 h-4 text-gray-400" />
                    <span>₹{pkg.total_price}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    pkg.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {pkg.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {editingPackage ? 'Edit Package' : 'Add New Package'}
                  </h2>
                  <button
                    onClick={resetForm}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Package Title
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Vehicle Type
                      </label>
                      <select
                        required
                        value={formData.vehicle_type}
                        onChange={(e) => setFormData({ ...formData, vehicle_type: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      >
                        <option value="">Select Vehicle Type</option>
                        <option value="Sedan">Sedan</option>
                        <option value="SUV">SUV</option>
                        <option value="Hatchback">Hatchback</option>
                        <option value="Tempo Traveller">Tempo Traveller</option>
                        <option value="Bus">Bus</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        From Location
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.from_location}
                        onChange={(e) => setFormData({ ...formData, from_location: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        To Location
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.to_location}
                        onChange={(e) => setFormData({ ...formData, to_location: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Distance (KM)
                      </label>
                      <input
                        type="number"
                        required
                        min="1"
                        value={formData.distance_km}
                        onChange={(e) => setFormData({ ...formData, distance_km: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Duration (Hours)
                      </label>
                      <input
                        type="number"
                        required
                        min="1"
                        value={formData.duration_hours}
                        onChange={(e) => setFormData({ ...formData, duration_hours: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Vehicle Model
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.vehicle_model}
                        onChange={(e) => setFormData({ ...formData, vehicle_model: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Vehicle Image URL
                      </label>
                      <input
                        type="url"
                        value={formData.vehicle_image}
                        onChange={(e) => setFormData({ ...formData, vehicle_image: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Base Price (₹)
                      </label>
                      <input
                        type="number"
                        required
                        min="0"
                        value={formData.base_price}
                        onChange={(e) => setFormData({ ...formData, base_price: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Price per KM (₹)
                      </label>
                      <input
                        type="number"
                        required
                        min="0"
                        value={formData.price_per_km}
                        onChange={(e) => setFormData({ ...formData, price_per_km: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>

                  {/* Dynamic Arrays */}
                  {['inclusions', 'exclusions', 'highlights'].map((field) => (
                    <div key={field}>
                      <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                        {field}
                      </label>
                      {(formData[field as 'inclusions' | 'exclusions' | 'highlights'] as string[]).map((item: string, index: number) => (
                        <div key={index} className="flex items-center space-x-2 mb-2">
                          <input
                            type="text"
                            value={item}
                            onChange={(e) => updateArrayItem(field as any, index, e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            placeholder={`Enter ${field.slice(0, -1)}`}
                          />
                          <button
                            type="button"
                            onClick={() => removeArrayItem(field as any, index)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => addArrayItem(field as any)}
                        className="text-indigo-600 hover:text-indigo-800 text-sm"
                      >
                        + Add {field.slice(0, -1)}
                      </button>
                    </div>
                  ))}

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="is_active"
                      checked={formData.is_active}
                      onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                    />
                    <label htmlFor="is_active" className="ml-2 block text-sm text-gray-900">
                      Active Package
                    </label>
                  </div>

                  <div className="flex justify-end space-x-4">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                    >
                      <Save className="w-4 h-4" />
                      <span>{editingPackage ? 'Update' : 'Create'} Package</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}