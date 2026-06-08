import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, User, AlertCircle, LogIn } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useNavigate } from 'react-router-dom';

const API_BASE = '/api';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (data.success) {
        login(data.token, data.user);
        navigate('/admin/console');
      } else {
        setError(data.error || '登录失败');
      }
    } catch (err) {
      setError('网络错误，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <div className="bg-field-surface/80 backdrop-blur-sm border border-field-border rounded-2xl p-10 shadow-field">
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
              className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-field-accent-blue to-field-accent-purple flex items-center justify-center shadow-fieldGlowPurple"
            >
              <Lock className="w-10 h-10 text-white" />
            </motion.div>
            <h1 className="text-3xl font-bold text-field-text mb-2">管理员登录</h1>
            <p className="text-field-text-muted">请输入账号密码登录管理后台</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-field-text-muted mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  用户名
                </label>
                <Input
                  value={username}
                  onChange={setUsername}
                  placeholder="请输入用户名"
                />
              </div>

              <div>
                <label className="block text-sm text-field-text-muted mb-2">
                  <Lock className="w-4 h-4 inline mr-2" />
                  密码
                </label>
                <Input
                  value={password}
                  onChange={setPassword}
                  type="password"
                  placeholder="请输入密码"
                />
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 text-field-accent-pink text-sm bg-field-accent-pink/10 px-4 py-3 rounded-xl"
              >
                <AlertCircle className="w-5 h-5" />
                <span>{error}</span>
              </motion.div>
            )}

            <Button
              type="submit"
              disabled={isLoading || !username || !password}
              className="w-full"
              size="lg"
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                />
              ) : (
                <>
                  <LogIn className="w-5 h-5 mr-2" />
                  登录
                </>
              )}
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-field-text-muted">
            <p>默认账号: admin / admin123</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
