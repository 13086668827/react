import { useState, useEffect } from 'react';
import { TrendingUp, ShoppingCart, Users, DollarSign, PieChart } from 'lucide-react';
import { dishApi, orderApi, authApi } from '../services/api';
import type { Dish } from '../types';

export const Statistics = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalDishes: 0,
    totalUsers: 0,
    todayOrders: 0,
    todayRevenue: 0,
    avgOrderValue: 0,
    topDish: null as Dish | null
  });

  const [loading, setLoading] = useState(true);
  const [categoryStats, setCategoryStats] = useState<{ name: string; count: number; revenue: number }[]>([]);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      const [orders, dishes, users] = await Promise.all([
        orderApi.getAll(),
        dishApi.getAll(),
        authApi.getUserById(1).then(() => authApi.getUserById(2)).catch(() => [])
      ]);

      const completedOrders = orders.filter(o => o.status === 'completed');
      const totalRevenue = completedOrders.reduce((sum, o) => sum + o.totalAmount, 0);

      const today = new Date().toLocaleDateString('zh-CN');
      const todayOrders = orders.filter(o => o.createTime.startsWith(today));
      const todayRevenue = todayOrders.reduce((sum, o) => sum + o.totalAmount, 0);

      const avgOrderValue = completedOrders.length > 0 ? Math.round(totalRevenue / completedOrders.length) : 0;

      const dishSales: Record<number, number> = {};
      orders.forEach(order => {
        order.items.forEach(item => {
          dishSales[item.dishId] = (dishSales[item.dishId] || 0) + item.quantity;
        });
      });

      let topDish = null;
      let maxSales = 0;
      Object.entries(dishSales).forEach(([dishId, sales]) => {
        if (sales > maxSales) {
          maxSales = sales;
          topDish = dishes.find(d => d.id === Number(dishId)) || null;
        }
      });

      const categoryMap = new Map<number, { name: string; count: number; revenue: number }>();
      orders.forEach(order => {
        order.items.forEach(item => {
          const dish = dishes.find(d => d.id === item.dishId);
          if (dish) {
            const existing = categoryMap.get(dish.categoryId) || { name: '', count: 0, revenue: 0 };
            categoryMap.set(dish.categoryId, {
              name: dish.categoryId.toString(),
              count: existing.count + item.quantity,
              revenue: existing.revenue + item.price * item.quantity
            });
          }
        });
      });

      const categoryStatsList = Array.from(categoryMap.values());

      setStats({
        totalOrders: orders.length,
        totalRevenue,
        totalDishes: dishes.length,
        totalUsers: Array.isArray(users) ? users.length : 3,
        todayOrders: todayOrders.length,
        todayRevenue,
        avgOrderValue,
        topDish
      });

      setCategoryStats(categoryStatsList);
    } catch {
      console.error('Failed to fetch statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const statCards = [
    { 
      label: '总订单数', 
      value: stats.totalOrders, 
      icon: ShoppingCart, 
      color: 'bg-blue-500',
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-500'
    },
    { 
      label: '总收入', 
      value: `¥${stats.totalRevenue}`, 
      icon: DollarSign, 
      color: 'bg-green-500',
      bgColor: 'bg-green-100',
      iconColor: 'text-green-500'
    },
    { 
      label: '菜品数量', 
      value: stats.totalDishes, 
      icon: PieChart, 
      color: 'bg-purple-500',
      bgColor: 'bg-purple-100',
      iconColor: 'text-purple-500'
    },
    { 
      label: '用户数量', 
      value: stats.totalUsers, 
      icon: Users, 
      color: 'bg-orange-500',
      bgColor: 'bg-orange-100',
      iconColor: 'text-orange-500'
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">数据统计</h2>
        <button
          onClick={fetchStatistics}
          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium"
        >
          刷新数据
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map((card, index) => (
          <div key={index} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">{card.label}</p>
                <p className="text-2xl font-bold text-gray-800">{card.value}</p>
              </div>
              <div className={`w-12 h-12 ${card.bgColor} rounded-full flex items-center justify-center`}>
                <card.icon className={`h-6 w-6 ${card.iconColor}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">今日数据</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500 mb-1">今日订单</p>
              <p className="text-3xl font-bold text-blue-500">{stats.todayOrders}</p>
              <div className="flex items-center justify-center mt-2 text-sm">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-green-500">+12%</span>
              </div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-500 mb-1">今日收入</p>
              <p className="text-3xl font-bold text-green-500">¥{stats.todayRevenue}</p>
              <div className="flex items-center justify-center mt-2 text-sm">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-green-500">+8%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-4">订单平均金额</h3>
          <div className="flex items-center justify-center h-32">
            <div className="text-center">
              <p className="text-5xl font-bold text-primary-500">¥{stats.avgOrderValue}</p>
              <p className="text-sm text-gray-500 mt-2">平均每单消费</p>
            </div>
          </div>
        </div>
      </div>

      {stats.topDish && (
        <div className="bg-gradient-to-r from-primary-500 to-orange-500 rounded-xl p-6 mb-6 text-white">
          <h3 className="text-lg font-bold mb-4 flex items-center">
            <TrendingUp className="h-5 w-5 mr-2" />
            热销菜品
          </h3>
          <div className="flex items-center space-x-4">
            <img
              src={stats.topDish.image}
              alt={stats.topDish.name}
              className="w-24 h-24 object-cover rounded-lg shadow-lg"
            />
            <div>
              <h4 className="text-xl font-bold">{stats.topDish.name}</h4>
              <p className="text-white/80 text-sm">{stats.topDish.description}</p>
              <div className="flex items-center space-x-4 mt-2">
                <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                  价格：¥{stats.topDish.price}
                </span>
                <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                  销量：{stats.topDish.sales}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4">分类统计</h3>
        <div className="space-y-4">
          {categoryStats.length > 0 ? (
            categoryStats.map((stat, index) => {
              const maxRevenue = Math.max(...categoryStats.map(c => c.revenue));
              const percentage = (stat.revenue / maxRevenue) * 100;
              const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500'];

              return (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">{stat.name}</span>
                    <span className="text-gray-800 font-medium">¥{stat.revenue}</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${colors[index % colors.length]} rounded-full transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-center text-gray-500 py-8">暂无数据</p>
          )}
        </div>
      </div>
    </div>
  );
};
