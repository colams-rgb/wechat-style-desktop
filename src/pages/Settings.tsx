import { useState, useEffect } from 'react';
import { Sun, Moon, Monitor, Database, Save, CheckCircle, AlertCircle } from 'lucide-react';
import { useAppStore } from '@/store/app';
import { mysqlApi } from '@/api';
import type { ThemeMode, MySqlConfig } from '@/types';
import { cn } from '@/lib/utils';

export default function Settings() {
  const { theme, setTheme } = useAppStore();
  const [mysqlConfig, setMysqlConfig] = useState<MySqlConfig>({
    host: 'localhost',
    port: 3306,
    user: '',
    password: '',
    database: '',
    enabled: false,
  });
  const [testStatus, setTestStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  useEffect(() => {
    loadMysqlConfig();
  }, []);

  const loadMysqlConfig = async () => {
    try {
      const config = await mysqlApi.getConfig();
      setMysqlConfig(config);
    } catch (error) {
      console.error('Failed to load MySQL config:', error);
    }
  };

  const handleTestConnection = async () => {
    setTestStatus('loading');
    try {
      const success = await mysqlApi.testConnection(mysqlConfig);
      setTestStatus(success ? 'success' : 'error');
    } catch (error) {
      console.error('Test connection error:', error);
      setTestStatus('error');
    }
    setTimeout(() => setTestStatus('idle'), 3000);
  };

  const handleSaveConfig = async () => {
    setSaveStatus('loading');
    try {
      await mysqlApi.saveConfig(mysqlConfig);
      setSaveStatus('success');
    } catch (error) {
      console.error('Failed to save MySQL config:', error);
      setSaveStatus('error');
    }
    setTimeout(() => setSaveStatus('idle'), 3000);
  };

  const themes: { key: ThemeMode; label: string; icon: typeof Sun }[] = [
    { key: 'light', label: '浅色', icon: Sun },
    { key: 'dark', label: '深色', icon: Moon },
    { key: 'system', label: '跟随系统', icon: Monitor },
  ];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-white dark:bg-gray-900">
      <div className="h-14 flex items-center px-6 border-b border-wechat-border dark:border-wechat-borderDark">
        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">系统设置</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        <section>
          <h2 className="text-base font-medium mb-4 text-gray-900 dark:text-gray-100">外观设置</h2>
          <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">主题模式</p>
            <div className="flex gap-3">
              {themes.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setTheme(key)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
                    theme === key
                      ? 'bg-wechat-green text-white'
                      : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-wechat-green'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-base font-medium mb-4 flex items-center gap-2 text-gray-900 dark:text-gray-100">
            <Database className="w-5 h-5" />
            MySQL 远程连接
          </h2>
          <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">启用远程 MySQL</span>
              <button
                onClick={() => setMysqlConfig({ ...mysqlConfig, enabled: !mysqlConfig.enabled })}
                className={cn(
                  'w-12 h-6 rounded-full transition-colors relative',
                  mysqlConfig.enabled ? 'bg-wechat-green' : 'bg-gray-300 dark:bg-gray-600'
                )}
              >
                <div
                  className={cn(
                    'absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all',
                    mysqlConfig.enabled ? 'left-6' : 'left-0.5'
                  )}
                />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">主机地址 (Host)</label>
                <input
                  type="text"
                  value={mysqlConfig.host}
                  onChange={(e) => setMysqlConfig({ ...mysqlConfig, host: e.target.value })}
                  disabled={!mysqlConfig.enabled}
                  className={cn(
                    'w-full px-3 py-2 rounded text-sm outline-none',
                    'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700',
                    'text-gray-900 dark:text-gray-100 focus:border-wechat-green',
                    'disabled:opacity-50 disabled:cursor-not-allowed'
                  )}
                  placeholder="localhost"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">端口 (Port)</label>
                <input
                  type="number"
                  value={mysqlConfig.port}
                  onChange={(e) => setMysqlConfig({ ...mysqlConfig, port: parseInt(e.target.value) || 3306 })}
                  disabled={!mysqlConfig.enabled}
                  className={cn(
                    'w-full px-3 py-2 rounded text-sm outline-none',
                    'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700',
                    'text-gray-900 dark:text-gray-100 focus:border-wechat-green',
                    'disabled:opacity-50 disabled:cursor-not-allowed'
                  )}
                  placeholder="3306"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">用户名 (User)</label>
                <input
                  type="text"
                  value={mysqlConfig.user}
                  onChange={(e) => setMysqlConfig({ ...mysqlConfig, user: e.target.value })}
                  disabled={!mysqlConfig.enabled}
                  className={cn(
                    'w-full px-3 py-2 rounded text-sm outline-none',
                    'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700',
                    'text-gray-900 dark:text-gray-100 focus:border-wechat-green',
                    'disabled:opacity-50 disabled:cursor-not-allowed'
                  )}
                  placeholder="root"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">密码 (Password)</label>
                <input
                  type="password"
                  value={mysqlConfig.password}
                  onChange={(e) => setMysqlConfig({ ...mysqlConfig, password: e.target.value })}
                  disabled={!mysqlConfig.enabled}
                  className={cn(
                    'w-full px-3 py-2 rounded text-sm outline-none',
                    'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700',
                    'text-gray-900 dark:text-gray-100 focus:border-wechat-green',
                    'disabled:opacity-50 disabled:cursor-not-allowed'
                  )}
                  placeholder="••••••••"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-xs text-gray-500 mb-1">数据库名 (Database)</label>
                <input
                  type="text"
                  value={mysqlConfig.database}
                  onChange={(e) => setMysqlConfig({ ...mysqlConfig, database: e.target.value })}
                  disabled={!mysqlConfig.enabled}
                  className={cn(
                    'w-full px-3 py-2 rounded text-sm outline-none',
                    'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700',
                    'text-gray-900 dark:text-gray-100 focus:border-wechat-green',
                    'disabled:opacity-50 disabled:cursor-not-allowed'
                  )}
                  placeholder="my_database"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={handleTestConnection}
                disabled={!mysqlConfig.enabled || testStatus === 'loading'}
                className={cn(
                  'px-4 py-1.5 rounded text-sm font-medium transition-colors',
                  'border border-gray-200 dark:border-gray-700',
                  'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700',
                  'disabled:opacity-50 disabled:cursor-not-allowed'
                )}
              >
                {testStatus === 'loading' ? '测试中...' : '测试连接'}
              </button>

              {testStatus === 'success' && (
                <span className="flex items-center gap-1 text-sm text-green-500">
                  <CheckCircle className="w-4 h-4" />
                  连接成功
                </span>
              )}
              {testStatus === 'error' && (
                <span className="flex items-center gap-1 text-sm text-red-500">
                  <AlertCircle className="w-4 h-4" />
                  连接失败
                </span>
              )}

              <button
                onClick={handleSaveConfig}
                disabled={saveStatus === 'loading'}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded text-sm font-medium bg-wechat-green text-white hover:bg-wechat-greenHover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Save className="w-4 h-4" />
                {saveStatus === 'loading' ? '保存中...' : '保存设置'}
              </button>
            </div>

            {saveStatus === 'success' && (
              <p className="text-sm text-green-500 text-center">设置已保存</p>
            )}
            {saveStatus === 'error' && (
              <p className="text-sm text-red-500 text-center">保存失败</p>
            )}
          </div>
        </section>

        <section>
          <h2 className="text-base font-medium mb-4 text-gray-900 dark:text-gray-100">关于</h2>
          <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              WeChat Style Desktop v0.1.0
            </p>
            <p className="text-xs text-gray-400 mt-1">
              基于 Tauri 2.0 + React + TypeScript 构建
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
