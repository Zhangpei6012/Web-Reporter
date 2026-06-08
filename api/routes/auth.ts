import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { initDatabase, getAdminUserByUsername } from '../db/index.js';
import { generateToken, authMiddleware, AuthRequest } from '../middleware/auth.js';

const router = Router();

router.post('/login', async (req: Request, res: Response): Promise<void> => {
  try {
    await initDatabase();
    
    const { username, password } = req.body;
    
    if (!username || !password) {
      res.status(400).json({
        success: false,
        error: '请输入用户名和密码',
      });
      return;
    }
    
    const user = getAdminUserByUsername(username);
    
    if (!user) {
      res.status(401).json({
        success: false,
        error: '用户名或密码错误',
      });
      return;
    }
    
    const isValidPassword = bcrypt.compareSync(password, user.password);
    
    if (!isValidPassword) {
      res.status(401).json({
        success: false,
        error: '用户名或密码错误',
      });
      return;
    }
    
    const token = generateToken({ id: user.id, username: user.username });
    
    res.json({
      success: true,
      message: '登录成功',
      token,
      user: {
        id: user.id,
        username: user.username,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      error: '服务器内部错误',
    });
  }
});

router.post('/logout', (req: Request, res: Response): void => {
  res.json({
    success: true,
    message: '已退出登录',
  });
});

router.get('/check', authMiddleware, (req: AuthRequest, res: Response): void => {
  res.json({
    success: true,
    user: req.user,
  });
});

export default router;