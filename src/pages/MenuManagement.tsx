import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye, Search, X } from 'lucide-react';
import { dishApi, categoryApi } from '../services/api';
import type { Dish, Category } from '../types';

export const MenuManagement = () => {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [editingDish, setEditingDish] = useState<Dish | null>(null);
  const [viewingDish, setViewingDish] = useState<Dish | null>(null);
  const [formData, setFormData] = useState<Omit<Dish, 'id'> | Partial<Dish>>({
    name: '',
    description: '',
    price: 0,
    image: '',
    categoryId: 1,
    stock: 100,
    sales: 0,
    isRecommended: false
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [dishesData, categoriesData] = await Promise.all([
        dishApi.getAll(),
        categoryApi.getAll()
      ]);
      setDishes(dishesData);
      setCategories(categoriesData);
    } catch {
      console.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const filteredDishes = dishes.filter(dish => {
    const matchesCategory = selectedCategory === 0 || dish.categoryId === selectedCategory;
    const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleOpenModal = (dish?: Dish) => {
    if (dish) {
      setEditingDish(dish);
      setFormData(dish);
    } else {
      setEditingDish(null);
      setFormData({
        name: '',
        description: '',
        price: 0,
        image: '',
        categoryId: 1,
        stock: 100,
        sales: 0,
        isRecommended: false
      });
    }
    setIsModalOpen(true);
  };

  const handleOpenViewModal = (dish: Dish) => {
    setViewingDish(dish);
    setIsViewModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingDish) {
        await dishApi.update(editingDish.id, formData);
      } else {
        await dishApi.create(formData as Omit<Dish, 'id'>);
      }
      setIsModalOpen(false);
      fetchData();
    } catch {
      alert('操作失败');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('确定要删除这个菜品吗？')) {
      try {
        await dishApi.delete(id);
        fetchData();
      } catch {
        alert('删除失败');
      }
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">菜品管理</h2>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>添加菜品</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-wrap gap-4 mb-6">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="搜索菜品..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(Number(e.target.value))}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value={0}>全部分类</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">图片</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">名称</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">分类</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">价格</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">库存</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">销量</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">推荐</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">操作</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center">
                    <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto" />
                  </td>
                </tr>
              ) : filteredDishes.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-gray-500">
                    暂无菜品
                  </td>
                </tr>
              ) : (
                filteredDishes.map(dish => (
                  <tr key={dish.id} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-4">
                      <img src={dish.image} alt={dish.name} className="w-12 h-12 object-cover rounded-lg" />
                    </td>
                    <td className="px-4 py-4 font-medium text-gray-800">{dish.name}</td>
                    <td className="px-4 py-4 text-gray-600">
                      {categories.find(c => c.id === dish.categoryId)?.name || '-'}
                    </td>
                    <td className="px-4 py-4 text-primary-500 font-bold">¥{dish.price}</td>
                    <td className="px-4 py-4 text-gray-600">{dish.stock}</td>
                    <td className="px-4 py-4 text-gray-600">{dish.sales}</td>
                    <td className="px-4 py-4">
                      {dish.isRecommended ? (
                        <span className="text-green-500 text-sm">是</span>
                      ) : (
                        <span className="text-gray-400 text-sm">否</span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleOpenViewModal(dish)}
                          className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                          title="查看"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleOpenModal(dish)}
                          className="p-2 text-green-500 hover:bg-green-50 rounded-lg transition-colors"
                          title="编辑"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(dish.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="删除"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsModalOpen(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-xl font-bold">{editingDish ? '编辑菜品' : '添加菜品'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">菜品名称</label>
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">描述</label>
                <textarea
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">价格</label>
                <input
                  type="number"
                  value={formData.price || 0}
                  onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">图片URL</label>
                <input
                  type="text"
                  value={formData.image || ''}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">分类</label>
                <select
                  value={formData.categoryId || 1}
                  onChange={(e) => setFormData({ ...formData, categoryId: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">库存</label>
                <input
                  type="number"
                  value={formData.stock || 100}
                  onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                />
              </div>
              <div>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={formData.isRecommended || false}
                    onChange={(e) => setFormData({ ...formData, isRecommended: e.target.checked })}
                    className="rounded"
                  />
                  <span className="text-sm font-medium">推荐菜品</span>
                </label>
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600"
                >
                  {editingDish ? '保存修改' : '添加菜品'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isViewModalOpen && viewingDish && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsViewModalOpen(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-xl font-bold">菜品详情</h3>
              <button onClick={() => setIsViewModalOpen(false)} className="p-2 hover:bg-gray-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4">
              <img src={viewingDish.image} alt={viewingDish.name} className="w-full h-64 object-cover rounded-lg mb-4" />
              <h4 className="text-xl font-bold text-gray-800 mb-2">{viewingDish.name}</h4>
              <p className="text-gray-600 mb-4">{viewingDish.description}</p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-500">价格</span>
                  <span className="text-primary-500 font-bold text-xl">¥{viewingDish.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">分类</span>
                  <span className="text-gray-800">{categories.find(c => c.id === viewingDish.categoryId)?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">库存</span>
                  <span className="text-gray-800">{viewingDish.stock}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">销量</span>
                  <span className="text-gray-800">{viewingDish.sales}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">推荐</span>
                  <span className={viewingDish.isRecommended ? 'text-green-500' : 'text-gray-400'}>
                    {viewingDish.isRecommended ? '是' : '否'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
