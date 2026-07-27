import { ShoppingCart, Trash2, Minus, Plus, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderApi } from '../services/api';
import { useState } from 'react';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Cart = ({ isOpen, onClose }: CartProps) => {
  const { items, totalAmount, updateQuantity, removeItem, clearCart } = useCart();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleCheckout = async () => {
    if (!user || items.length === 0) return;

    setIsSubmitting(true);
    try {
      await orderApi.create({
        userId: user.id,
        userName: user.name,
        items: items.map(item => ({
          dishId: item.dishId,
          dishName: item.dishName,
          quantity: item.quantity,
          price: item.price
        })),
        totalAmount,
        status: 'pending',
        createTime: new Date().toLocaleString('zh-CN'),
        completeTime: null
      });
      
      clearCart();
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onClose();
      }, 2000);
    } catch {
      alert('下单失败，请重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      
      <div className="relative w-full max-w-md bg-white shadow-2xl flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <ShoppingCart className="h-5 w-5 text-primary-500" />
            <h2 className="text-lg font-bold text-gray-800">购物车</h2>
            <span className="text-sm text-gray-500">({items.length}件商品)</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {showSuccess && (
          <div className="bg-green-50 text-green-700 p-4 text-center font-medium">
            下单成功！正在跳转...
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <ShoppingCart className="h-16 w-16 mb-4 opacity-50" />
              <p>购物车是空的</p>
              <p className="text-sm">快去挑选美味吧</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.dishId} className="flex items-center space-x-3 bg-gray-50 rounded-lg p-3">
                  <img
                    src={item.image}
                    alt={item.dishName}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-800 truncate">{item.dishName}</h4>
                    <p className="text-primary-500 font-bold">¥{item.price}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateQuantity(item.dishId, item.quantity - 1)}
                      className="w-7 h-7 rounded-full bg-white border border-gray-200 hover:bg-gray-100 flex items-center justify-center"
                    >
                      <Minus className="h-4 w-4 text-gray-600" />
                    </button>
                    <span className="w-6 text-center font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.dishId, item.quantity + 1)}
                      className="w-7 h-7 rounded-full bg-primary-500 hover:bg-primary-600 flex items-center justify-center"
                    >
                      <Plus className="h-4 w-4 text-white" />
                    </button>
                    <button
                      onClick={() => removeItem(item.dishId)}
                      className="w-7 h-7 rounded-full bg-red-50 hover:bg-red-100 flex items-center justify-center ml-2"
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gray-200 p-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600">合计</span>
              <span className="text-2xl font-bold text-primary-500">¥{totalAmount}</span>
            </div>
            <button
              onClick={handleCheckout}
              disabled={isSubmitting}
              className="w-full py-3 bg-primary-500 hover:bg-primary-600 disabled:bg-gray-300 text-white font-bold rounded-lg transition-colors flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>提交中...</span>
                </>
              ) : (
                <span>立即下单</span>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
