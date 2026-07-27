import { Home, Utensils, ShoppingBag, BarChart3, Settings, Users } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  collapsed?: boolean;
}

const adminMenuItems = [
  { path: '/', icon: Home, label: '首页' },
  { path: '/menu', icon: Utensils, label: '菜品管理' },
  { path: '/orders', icon: ShoppingBag, label: '订单管理' },
  { path: '/stats', icon: BarChart3, label: '数据统计' },
  { path: '/users', icon: Users, label: '用户管理' },
  { path: '/settings', icon: Settings, label: '系统设置' },
];

const userMenuItems = [
  { path: '/', icon: Home, label: '首页点餐' },
  { path: '/orders', icon: ShoppingBag, label: '我的订单' },
];

export const Sidebar = ({ collapsed = false }: SidebarProps) => {
  const { user } = useAuth();
  const menuItems = user?.role === 'admin' ? adminMenuItems : userMenuItems;

  return (
    <aside className={`bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
      <nav className="flex-1 py-4">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-500 text-white shadow-md'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`
                }
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {!collapsed && <span className="font-medium">{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {!collapsed && (
        <div className="p-4 border-t border-gray-200">
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500">当前用户</p>
            <p className="text-sm font-medium text-gray-700">{user?.name}</p>
            <p className="text-xs text-gray-500">{user?.role === 'admin' ? '管理员权限' : '普通用户'}</p>
          </div>
        </div>
      )}
    </aside>
  );
};
