import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, FileText } from 'lucide-react';
import { useReportStore } from '@/stores/reportStore';
import { Tabs } from '@/components/ui/Tabs';
import { Card } from '@/components/ui/Card';
import logoSrc from '@/assets/log.svg';

export default function Home() {
  const { reports, currentReport, reportContent, reportStyles, isLoading, fetchReports, setCurrentReport } = useReportStore();
  const [iframeSrc, setIframeSrc] = useState<string>('');

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  useEffect(() => {
    if (reportContent && reportStyles) {
      const fullHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    ${reportStyles}
  </style>
</head>
<body>
  ${reportContent}
</body>
</html>`;

      const blob = new Blob([fullHtml], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      setIframeSrc(url);

      return () => {
        URL.revokeObjectURL(url);
      };
    } else {
      setIframeSrc('');
    }
  }, [reportContent, reportStyles]);

  const handleVideoClick = () => {
    if (currentReport?.videoUrl) {
      window.open(currentReport.videoUrl, '_blank');
    }
  };

  if (isLoading && reports.length === 0) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-field-accent-blue border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (reports.length === 0) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-field-accent-blue to-field-accent-purple flex items-center justify-center">
            <FileText className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-field-text mb-3">暂无专报</h2>
          <p className="text-field-text-muted">请等待管理员上传专报内容</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg">
      <div className="px-6 py-12">
        <div className="max-w-6xl mx-auto mb-12">
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="w-20 h-20 rounded-2xl bg-gradient-to-r from-field-accent-blue via-field-accent-purple to-field-accent-pink flex items-center justify-center shadow-fieldGlowPurple p-3"
              >
                <img src={logoSrc} alt="Logo" className="w-full h-full" />
              </motion.div>
              <div>
                <h1 className="text-5xl font-black bg-gradient-to-r from-field-accent-blue via-field-accent-purple to-field-accent-pink bg-clip-text text-transparent">
                  AI前沿瞭望塔
                </h1>
                <p className="text-field-text-muted text-xl font-medium mt-2 w-fit">雷达全开，捕获AI新动向</p>
              </div>
            </div>

            <div className="w-full h-px bg-field-border mb-6"></div>

            {reports.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Tabs
                  tabs={reports.map(r => ({ id: r.id, label: r.title }))}
                  activeTab={currentReport?.id || reports[0]?.id}
                  onChange={(id) => setCurrentReport(reports.find(r => r.id === id) || null)}
                />
              </motion.div>
            )}
          </motion.header>
        </div>

        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mx-auto"
          style={{ maxWidth: '1400px' }}
        >
          {isLoading ? (
            <Card className="min-h-[60vh] flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 border-3 border-field-accent-blue border-t-transparent rounded-full"
              />
            </Card>
          ) : iframeSrc ? (
            <div className="bg-field-surface/80 backdrop-blur-sm border border-field-border rounded-2xl overflow-hidden shadow-field">
              <iframe
                src={iframeSrc}
                title={currentReport?.title || '专报内容'}
                className="w-full min-h-[80vh] border-none"
                sandbox="allow-scripts"
              />
            </div>
          ) : (
            <Card className="min-h-[60vh] flex items-center justify-center">
              <p className="text-field-text-muted text-lg">加载内容中...</p>
            </Card>
          )}
        </motion.main>

        {currentReport?.videoUrl && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="fixed bottom-8 right-8 z-50"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleVideoClick}
              className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-field-accent-blue to-field-accent-purple text-white rounded-full text-base font-medium shadow-fieldGlowPurple"
            >
              <Play className="w-5 h-5" />
              <span>点击查看视频版本</span>
            </motion.button>
          </motion.div>
        )}

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 pt-8 border-t border-field-border text-center"
        >
          <p className="text-field-text-muted flex items-center justify-center gap-3">
            <img src={logoSrc} alt="Logo" className="w-6 h-6" />
            人工智能前沿洞察 By 流程部AI团队
          </p>
        </motion.footer>
      </div>
    </div>
  );
}
