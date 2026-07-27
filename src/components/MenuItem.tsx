import { Plus, Minus, Flame } from 'lucide-react';
import type { Dish } from '../types';
import { useCart } from '../context/CartContext';

interface MenuItemProps {
  dish: Dish;
}

export const MenuItem = ({ dish }: MenuItemProps) => {
  const { items, addItem, updateQuantity } = useCart();
  const cartItem = items.find(item => item.dishId === dish.id);
  const quantity = cartItem?.quantity || 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {dish.isRecommended && (
          <div className="absolute top-2 left-2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center space-x-1">
            <Flame className="h-3 w-3" />
            <span>推荐</span>
          </div>
        )}
        {dish.stock < 10 && dish.stock > 0 && (
          <div className="absolute top-2 right-2 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            仅剩{dish.stock}份
          </div>
        )}
        {dish.stock === 0 && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white text-lg font-bold">已售罄</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-1">{dish.name}</h3>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">{dish.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary-500">¥{dish.price}</span>
            <span className="text-xs text-gray-400">已售{dish.sales}</span>
          </div>

          {dish.stock > 0 && (
            <div className="flex items-center space-x-2">
              {quantity > 0 && (
                <>
                  <button
                    onClick={() => updateQuantity(dish.id, quantity - 1)}
                    className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                  >
                    <Minus className="h-4 w-4 text-gray-600" />
                  </button>
                  <span className="w-6 text-center font-medium">{quantity}</span>
                </>
              )}
              <button
                onClick={() => addItem(dish)}
                className="w-8 h-8 rounded-full bg-primary-500 hover:bg-primary-600 flex items-center justify-center transition-colors"
              >
                <Plus className="h-4 w-4 text-white" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
