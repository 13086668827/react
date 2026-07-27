import { ShoppingCart, User, LogOut, ChefHat } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  title: string;
}

export const Header = ({ title }: HeaderProps) => {
  const { user, logout } = useAuth();
  const { totalCount } = useCart();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-primary-500 p-2 rounded-lg">
              <ChefHat className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-800">{title}</h1>
          </div>

          <div className="flex items-center space-x-4">
            {user && (
              <>
                <div className="relative cursor-pointer">
                  <ShoppingCart className="h-6 w-6 text-gray-600" />
                  {totalCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                      {totalCount}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center space-x-2 bg-gray-100 px-3 py-2 rounded-full">
                  <User className="h-5 w-5 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">{user.name}</span>
                  <span className="text-xs bg-primary-100 text-primary-600 px-2 py-0.5 rounded-full">
                    {user.role === 'admin' ? '管理员' : '用户'}
                  </span>
                </div>

                <button
                  onClick={logout}
                  className="flex items-center space-x-1 text-gray-600 hover:text-red-500 transition-colors px-3 py-2 rounded-lg hover:bg-red-50"
                >
                  <LogOut className="h-5 w-5" />
                  <span className="text-sm font-medium">退出</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
