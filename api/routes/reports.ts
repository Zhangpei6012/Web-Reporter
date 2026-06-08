import { Router, Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import multer from 'multer';
import {
  initDatabase,
  getAllReports,
  getReportById,
  createReport,
  updateReport,
  deleteReport,
  saveDatabase,
} from '../db/index.js';
import { authMiddleware, AuthRequest } from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = Router();

const reportsDir = path.join(__dirname, '../../public/reports');

if (!fs.existsSync(reportsDir)) {
  fs.mkdirSync(reportsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: reportsDir,
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const ext = path.extname(file.originalname);
    cb(null, `report_${timestamp}${ext}`);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'text/html' || file.originalname.endsWith('.html')) {
      cb(null, true);
    } else {
      cb(new Error('只支持HTML文件'));
    }
  },
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

router.get('/', async (req: Request, res: Response): Promise<void> => {
  try {
    await initDatabase();
    const reports = getAllReports();
    
    res.json({
      success: true,
      data: reports.map(r => ({
        id: r.id,
        title: r.title,
        videoUrl: r.video_url,
        createdAt: r.created_at,
        updatedAt: r.updated_at,
      })),
    });
  } catch (error) {
    console.error('Get reports error:', error);
    res.status(500).json({
      success: false,
      error: '获取专报列表失败',
    });
  }
});

router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    await initDatabase();
    const id = parseInt(req.params.id);
    const report = getReportById(id);
    
    if (!report) {
      res.status(404).json({
        success: false,
        error: '专报不存在',
      });
      return;
    }
    
    res.json({
      success: true,
      data: {
        id: report.id,
        title: report.title,
        videoUrl: report.video_url,
        createdAt: report.created_at,
        updatedAt: report.updated_at,
      },
    });
  } catch (error) {
    console.error('Get report error:', error);
    res.status(500).json({
      success: false,
      error: '获取专报详情失败',
    });
  }
});

function extractHtmlContent(htmlContent: string): { styles: string; body: string } {
  const styleMatches = htmlContent.match(/<style[^>]*>([\s\S]*?)<\/style>/gi);
  let styles = '';
  if (styleMatches) {
    styleMatches.forEach(styleTag => {
      const contentMatch = styleTag.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
      if (contentMatch && contentMatch[1]) {
        styles += contentMatch[1] + '\n';
      }
    });
  }
  
  const bodyMatch = htmlContent.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  let body = htmlContent;
  if (bodyMatch && bodyMatch[1]) {
    body = bodyMatch[1].trim();
  }
  
  return { styles, body };
}

router.get('/:id/content', async (req: Request, res: Response): Promise<void> => {
  try {
    await initDatabase();
    const id = parseInt(req.params.id);
    const report = getReportById(id);
    
    if (!report) {
      res.status(404).json({
        success: false,
        error: '专报不存在',
      });
      return;
    }
    
    const filePath = path.join(__dirname, '../../public', report.html_path);
    
    if (!fs.existsSync(filePath)) {
      res.status(404).json({
        success: false,
        error: '专报文件不存在',
      });
      return;
    }
    
    const content = fs.readFileSync(filePath, 'utf-8');
    const { styles, body } = extractHtmlContent(content);
    
    res.json({
      success: true,
      data: {
        content: body,
        styles: styles,
        videoUrl: report.video_url,
      },
    });
  } catch (error) {
    console.error('Get report content error:', error);
    res.status(500).json({
      success: false,
      error: '获取专报内容失败',
    });
  }
});

router.post('/', authMiddleware, upload.single('htmlFile'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await initDatabase();
    
    console.log('Creating report - Body:', req.body);
    console.log('Creating report - File:', req.file);
    
    const { title, videoUrl } = req.body;
    
    if (!title) {
      res.status(400).json({
        success: false,
        error: '请输入专报名称',
      });
      return;
    }
    
    if (!req.file) {
      res.status(400).json({
        success: false,
        error: '请上传HTML文件',
      });
      return;
    }
    
    const htmlPath = `reports/${req.file.filename}`;
    const report = createReport(title, htmlPath, videoUrl);
    
    console.log('Report created:', report);
    
    res.json({
      success: true,
      message: '专报创建成功',
      data: {
        id: report.id,
        title: report.title,
        videoUrl: report.video_url,
      },
    });
  } catch (error) {
    console.error('Create report error:', error);
    res.status(500).json({
      success: false,
      error: '创建专报失败: ' + (error as Error).message,
    });
  }
});

router.put('/:id', authMiddleware, upload.single('htmlFile'), async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await initDatabase();
    
    const id = parseInt(req.params.id);
    const { title, videoUrl } = req.body;
    
    const existingReport = getReportById(id);
    
    if (!existingReport) {
      res.status(404).json({
        success: false,
        error: '专报不存在',
      });
      return;
    }
    
    if (req.file) {
      const oldFilePath = path.join(__dirname, '../../public', existingReport.html_path);
      if (fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath);
      }
      
      const htmlPath = `reports/${req.file.filename}`;
      const db = (await initDatabase());
      db.run(
        'UPDATE reports SET title = ?, html_path = ?, video_url = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [title || existingReport.title, htmlPath, videoUrl !== undefined ? videoUrl : existingReport.video_url, id]
      );
      saveDatabase();
    } else {
      updateReport(id, title, videoUrl);
    }
    
    const updatedReport = getReportById(id);
    
    res.json({
      success: true,
      message: '专报更新成功',
      data: {
        id: updatedReport!.id,
        title: updatedReport!.title,
        videoUrl: updatedReport!.video_url,
      },
    });
  } catch (error) {
    console.error('Update report error:', error);
    res.status(500).json({
      success: false,
      error: '更新专报失败',
    });
  }
});

router.delete('/:id', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await initDatabase();
    
    const id = parseInt(req.params.id);
    const report = getReportById(id);
    
    if (!report) {
      res.status(404).json({
        success: false,
        error: '专报不存在',
      });
      return;
    }
    
    const filePath = path.join(__dirname, '../../public', report.html_path);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    
    deleteReport(id);
    
    res.json({
      success: true,
      message: '专报已删除',
    });
  } catch (error) {
    console.error('Delete report error:', error);
    res.status(500).json({
      success: false,
      error: '删除专报失败',
    });
  }
});

export default router;