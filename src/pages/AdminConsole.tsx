import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Plus,
  Trash2,
  Edit,
  Upload,
  LogOut,
  Video,
  AlertCircle,
  CheckCircle,
  Sparkles,
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { useNavigate } from 'react-router-dom';

const API_BASE = '/api';

interface Report {
  id: number;
  title: string;
  videoUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export default function AdminConsole() {
  const { isAuthenticated, logout, token } = useAuthStore();
  const navigate = useNavigate();
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingReport, setEditingReport] = useState<Report | null>(null);
  const [title, setTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin');
      return;
    }
    fetchReports();
  }, [isAuthenticated, navigate]);

  const fetchReports = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE}/reports`);
      const data = await response.json();
      if (data.success) {
        setReports(data.data);
      }
    } catch (err) {
      showMessage('error', '获取专报列表失败');
    } finally {
      setIsLoading(false);
    }
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.name.endsWith('.html')) {
        showMessage('error', '只支持HTML文件');
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleCreate = async () => {
    if (!title) {
      showMessage('error', '请输入专报名称');
      return;
    }
    if (!selectedFile && !editingReport) {
      showMessage('error', '请选择HTML文件');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('title', title);
      if (videoUrl) formData.append('videoUrl', videoUrl);
      if (selectedFile) formData.append('htmlFile', selectedFile);

      const url = editingReport
        ? `${API_BASE}/reports/${editingReport.id}`
        : `${API_BASE}/reports`;

      const response = await fetch(url, {
        method: editingReport ? 'PUT' : 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        showMessage('success', editingReport ? '专报更新成功' : '专报创建成功');
        setShowModal(false);
        resetForm();
        fetchReports();
      } else {
        showMessage('error', data.error || '操作失败');
      }
    } catch (err) {
      showMessage('error', '网络错误');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除这个专报吗？')) return;

    try {
      const response = await fetch(`${API_BASE}/reports/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (data.success) {
        showMessage('success', '专报已删除');
        fetchReports();
      } else {
        showMessage('error', data.error || '删除失败');
      }
    } catch (err) {
      showMessage('error', '网络错误');
    }
  };

  const openEditModal = (report: Report) => {
    setEditingReport(report);
    setTitle(report.title);
    setVideoUrl(report.videoUrl || '');
    setShowModal(true);
  };

  const resetForm = () => {
    setEditingReport(null);
    setTitle('');
    setVideoUrl('');
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const openCreateModal = () => {
    resetForm();
    setShowModal(true);
  };

  return (
    <div className="min-h-screen gradient-bg">
      <header className="bg-field-surface/80 backdrop-blur-sm border-b border-field-border">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl font-bold text-field-text"
          >
            <Sparkles className="w-6 h-6 inline mr-3 text-field-accent-purple" />
            专报管理控制台
          </motion.h1>

          <Button onClick={handleLogout} variant="ghost" size="lg">
            <LogOut className="w-5 h-5 mr-2" />
            退出登录
          </Button>
        </div>
      </header>

      {message && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`fixed top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-xl flex items-center gap-3 ${
            message.type === 'success'
              ? 'bg-field-accent-blue/20 text-field-accent-blue border border-field-accent-blue/30'
              : 'bg-field-accent-pink/20 text-field-accent-pink border border-field-accent-pink/30'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle className="w-5 h-5" />
          ) : (
            <AlertCircle className="w-5 h-5" />
          )}
          <span className="text-base font-medium">{message.text}</span>
        </motion.div>
      )}

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <Button onClick={openCreateModal} size="lg">
            <Plus className="w-5 h-5 mr-2" />
            新增专报
          </Button>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="w-10 h-10 border-4 border-field-accent-blue border-t-transparent rounded-full"
            />
          </div>
        ) : reports.length === 0 ? (
          <div className="bg-field-surface/80 backdrop-blur-sm border border-field-border rounded-2xl p-16 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-field-accent-blue to-field-accent-purple flex items-center justify-center">
              <FileText className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-field-text mb-3">暂无专报</h2>
            <p className="text-field-text-muted">点击上方按钮新增专报</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.map((report, index) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="bg-field-surface/80 backdrop-blur-sm border border-field-border rounded-2xl p-6 hover:shadow-fieldGlow hover:border-field-accent-blue/50 transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-field-text truncate mb-2">
                        {report.title}
                      </h3>
                      <p className="text-sm text-field-text-muted">
                        创建于 {new Date(report.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-field-accent-blue to-field-accent-purple flex items-center justify-center flex-shrink-0 ml-4">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {report.videoUrl && (
                    <div className="flex items-center gap-2 text-sm text-field-accent-blue mb-4 truncate">
                      <Video className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">{report.videoUrl}</span>
                    </div>
                  )}

                  <div className="flex gap-3 mt-4 pt-4 border-t border-field-border">
                    <Button
                      onClick={() => openEditModal(report)}
                      variant="secondary"
                      size="sm"
                      className="flex-1"
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      编辑
                    </Button>
                    <Button
                      onClick={() => handleDelete(report.id)}
                      variant="danger"
                      size="sm"
                      className="flex-1"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      删除
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          resetForm();
        }}
        title={editingReport ? '编辑专报' : '新增专报'}
      >
        <div className="space-y-6">
          <div>
            <label className="block text-base text-field-text-muted mb-3">专报名称</label>
            <Input
              value={title}
              onChange={setTitle}
              placeholder="如：第一期、第二期"
            />
          </div>

          <div>
            <label className="block text-base text-field-text-muted mb-3">视频链接（可选）</label>
            <Input
              value={videoUrl}
              onChange={setVideoUrl}
              placeholder="https://..."
            />
          </div>

          <div>
            <label className="block text-base text-field-text-muted mb-3">
              HTML文件 {!editingReport && <span className="text-field-accent-pink">*</span>}
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-field-border rounded-xl p-8 cursor-pointer hover:border-field-accent-blue hover:bg-field-accent-blue/5 transition-all duration-300"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".html"
                onChange={handleFileSelect}
                className="hidden"
              />
              <div className="flex flex-col items-center gap-3 text-base text-field-text-muted">
                <Upload className="w-8 h-8 text-field-accent-blue" />
                <span>
                  {selectedFile ? selectedFile.name : '点击选择HTML文件'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              onClick={() => {
                setShowModal(false);
                resetForm();
              }}
              variant="ghost"
              size="lg"
              className="flex-1"
            >
              取消
            </Button>
            <Button onClick={handleCreate} size="lg" className="flex-1">
              {editingReport ? '保存' : '创建'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
