import { useState, useEffect } from 'react';
import { Search, Flame, Utensils, UtensilsCrossed, Coffee, Cookie, ShoppingCart } from 'lucide-react';
import { MenuItem } from '../components/MenuItem';
import { Cart } from '../components/Cart';
import { useCart } from '../context/CartContext';
import { dishApi, categoryApi } from '../services/api';
import type { Dish, Category } from '../types';

const iconMap: Record<string, React.ElementType> = {
  Flame,
  Utensils,
  UtensilsCrossed,
  Coffee,
  Bread: Cookie
};

export const Home = () => {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const { totalCount } = useCart();

  useEffect(() => {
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
    fetchData();
  }, []);

  const filteredDishes = dishes.filter(dish => {
    const matchesCategory = selectedCategory === 0 || dish.categoryId === selectedCategory;
    const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dish.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const recommendedDishes = dishes.filter(d => d.isRecommended);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="bg-gradient-to-r from-primary-500 to-orange-500 text-white p-8">
        <h2 className="text-2xl font-bold mb-2">欢迎光临</h2>
        <p className="text-white/80">挑选您喜爱的美食</p>
      </div>

      <div className="p-6">
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="搜索菜品..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div className="flex space-x-3 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedCategory(0)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
              selectedCategory === 0
                ? 'bg-primary-500 text-white shadow-md'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <span className="text-lg">🍽️</span>
            <span>全部</span>
          </button>
          {categories.map(category => {
            const Icon = iconMap[category.icon] || Utensils;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                  selectedCategory === category.id
                    ? 'bg-primary-500 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {selectedCategory === 0 && recommendedDishes.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              <Flame className="h-5 w-5 text-orange-500 mr-2" />
              热门推荐
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {recommendedDishes.map(dish => (
                <MenuItem key={dish.id} dish={dish} />
              ))}
            </div>
          </div>
        )}

        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            {selectedCategory === 0 ? '全部菜品' : categories.find(c => c.id === selectedCategory)?.name}
          </h3>
          
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filteredDishes.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Utensils className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p>暂无菜品</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredDishes.map(dish => (
                <MenuItem key={dish.id} dish={dish} />
              ))}
            </div>
          )}
        </div>
      </div>

      <button
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-6 right-6 bg-primary-500 text-white w-16 h-16 rounded-full shadow-lg hover:bg-primary-600 transition-colors flex items-center justify-center z-40"
      >
        <ShoppingCart className="h-6 w-6" />
        {totalCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
            {totalCount}
          </span>
        )}
      </button>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};
