import { useState } from 'react';
import { Save, Bell, Shield, Palette, Globe, Database } from 'lucide-react';

export const Settings = () => {
  const [settings, setSettings] = useState({
    notification: {
      orderAlert: true,
      lowStockAlert: true,
      dailyReport: false
    },
    security: {
      sessionTimeout: 30,
      twoFactorAuth: false,
      passwordExpiry: 90
    },
    appearance: {
      theme: 'light',
      language: 'zh-CN',
      fontSize: 'medium'
    }
  });

  const handleSave = () => {
    alert('设置已保存');
  };

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">系统设置</h2>
        <button
          onClick={handleSave}
          className="flex items-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Save className="h-5 w-5" />
          <span>保存设置</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3 mb-4">
              <Bell className="h-6 w-6 text-blue-500" />
              <h3 className="text-lg font-bold text-gray-800">通知设置</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">订单提醒</p>
                  <p className="text-sm text-gray-500">新订单时发送通知</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.notification.orderAlert}
                    onChange={(e) => setSettings({ ...settings, notification: { ...settings.notification, orderAlert: e.target.checked } })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">库存预警</p>
                  <p className="text-sm text-gray-500">库存低于阈值时提醒</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.notification.lowStockAlert}
                    onChange={(e) => setSettings({ ...settings, notification: { ...settings.notification, lowStockAlert: e.target.checked } })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">日报推送</p>
                  <p className="text-sm text-gray-500">每天发送营业日报</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.notification.dailyReport}
                    onChange={(e) => setSettings({ ...settings, notification: { ...settings.notification, dailyReport: e.target.checked } })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="h-6 w-6 text-green-500" />
              <h3 className="text-lg font-bold text-gray-800">安全设置</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">会话超时时间（分钟）</label>
                <input
                  type="number"
                  value={settings.security.sessionTimeout}
                  onChange={(e) => setSettings({ ...settings, security: { ...settings.security, sessionTimeout: Number(e.target.value) } })}
                  className="w-full max-w-xs px-3 py-2 border border-gray-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">密码有效期（天）</label>
                <input
                  type="number"
                  value={settings.security.passwordExpiry}
                  onChange={(e) => setSettings({ ...settings, security: { ...settings.security, passwordExpiry: Number(e.target.value) } })}
                  className="w-full max-w-xs px-3 py-2 border border-gray-200 rounded-lg"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">双因素认证</p>
                  <p className="text-sm text-gray-500">登录时需要额外验证</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.security.twoFactorAuth}
                    onChange={(e) => setSettings({ ...settings, security: { ...settings.security, twoFactorAuth: e.target.checked } })}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3 mb-4">
              <Palette className="h-6 w-6 text-purple-500" />
              <h3 className="text-lg font-bold text-gray-800">外观设置</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">主题</label>
                <div className="flex space-x-3">
                  {['light', 'dark', 'system'].map((theme) => (
                    <button
                      key={theme}
                      onClick={() => setSettings({ ...settings, appearance: { ...settings.appearance, theme } })}
                      className={`px-4 py-2 rounded-lg border-2 transition-all ${
                        settings.appearance.theme === theme
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {theme === 'light' ? '浅色' : theme === 'dark' ? '深色' : '系统'}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">语言</label>
                <select
                  value={settings.appearance.language}
                  onChange={(e) => setSettings({ ...settings, appearance: { ...settings.appearance, language: e.target.value } })}
                  className="w-full max-w-xs px-3 py-2 border border-gray-200 rounded-lg"
                >
                  <option value="zh-CN">中文</option>
                  <option value="en-US">English</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">字体大小</label>
                <select
                  value={settings.appearance.fontSize}
                  onChange={(e) => setSettings({ ...settings, appearance: { ...settings.appearance, fontSize: e.target.value } })}
                  className="w-full max-w-xs px-3 py-2 border border-gray-200 rounded-lg"
                >
                  <option value="small">小</option>
                  <option value="medium">中</option>
                  <option value="large">大</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-primary-500 to-orange-500 rounded-xl p-6 text-white">
            <div className="flex items-center space-x-3 mb-4">
              <Database className="h-6 w-6" />
              <h3 className="text-lg font-bold">系统信息</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-white/80">系统版本</span>
                <span className="font-medium">v1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">数据库</span>
                <span className="font-medium">JSON Server</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">运行状态</span>
                <span className="font-medium flex items-center">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                  正常运行
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">最后更新</span>
                <span className="font-medium">2024-01-15</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center space-x-3 mb-4">
              <Globe className="h-6 w-6 text-blue-500" />
              <h3 className="text-lg font-bold text-gray-800">快捷操作</h3>
            </div>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                <span className="font-medium text-gray-700">导出数据</span>
              </button>
              <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                <span className="font-medium text-gray-700">备份数据库</span>
              </button>
              <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                <span className="font-medium text-gray-700">清除缓存</span>
              </button>
              <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-red-50 rounded-lg transition-colors">
                <span className="font-medium text-red-500">重置设置</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
