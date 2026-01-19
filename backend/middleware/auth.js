import jwt from 'jsonwebtoken';
import constants from '../config/constants.js';
import logger from '../utils/logger.js';

// Middleware для проверки JWT токена
const authenticateToken = (req, res, next) => {
    try {
        // Получаем токен из заголовка Authorization
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1]; // Формат: Bearer TOKEN
        
        if (!token) {
            return res.status(401).json({
                error: 'Требуется аутентификация',
                message: 'Токен не предоставлен'
            });
        }
        
        // Верифицируем токен
        jwt.verify(token, constants.JWT_SECRET, (err, user) => {
            if (err) {
                logger.warn('Невалидный токен:', { error: err.message });
                return res.status(403).json({
                    error: 'Доступ запрещен',
                    message: 'Недействительный токен'
                });
            }
            
            // Сохраняем информацию о пользователе в запросе
            req.user = user;
            next();
        });
    } catch (error) {
        logger.error('Ошибка аутентификации:', error);
        return res.status(500).json({
            error: 'Ошибка аутентификации',
            message: 'Внутренняя ошибка сервера'
        });
    }
};

// Middleware для проверки ролей пользователя
const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        try {
            if (!req.user) {
                return res.status(401).json({
                    error: 'Требуется аутентификация'
                });
            }
            
            const userRole = req.user.role || 'user';
            
            if (!allowedRoles.includes(userRole)) {
                return res.status(403).json({
                    error: 'Доступ запрещен',
                    message: 'Недостаточно прав'
                });
            }
            
            next();
        } catch (error) {
            logger.error('Ошибка авторизации:', error);
            return res.status(500).json({
                error: 'Ошибка авторизации',
                message: 'Внутренняя ошибка сервера'
            });
        }
    };
};

// Middleware для проверки администраторского API ключа
const authenticateAdmin = (req, res, next) => {
    try {
        const apiKey = req.headers['x-api-key'] || req.query.apiKey;
        
        if (!apiKey) {
            return res.status(401).json({
                error: 'Требуется API ключ',
                message: 'API ключ не предоставлен'
            });
        }
        
        if (apiKey !== constants.ADMIN_API_KEY) {
            logger.warn('Неверный API ключ:', { ip: req.ip });
            return res.status(403).json({
                error: 'Доступ запрещен',
                message: 'Неверный API ключ'
            });
        }
        
        next();
    } catch (error) {
        logger.error('Ошибка проверки API ключа:', error);
        return res.status(500).json({
            error: 'Ошибка аутентификации',
            message: 'Внутренняя ошибка сервера'
        });
    }
};

// Middleware для проверки CSRF токена
const verifyCsrf = (req, res, next) => {
    try {
        // В production режиме проверяем CSRF токен
        if (constants.NODE_ENV === 'production') {
            const csrfToken = req.headers['x-csrf-token'] || req.body._csrf;
            const sessionToken = req.session.csrfToken;
            
            if (!csrfToken || csrfToken !== sessionToken) {
                return res.status(403).json({
                    error: 'Доступ запрещен',
                    message: 'Недействительный CSRF токен'
                });
            }
        }
        
        next();
    } catch (error) {
        logger.error('Ошибка проверки CSRF:', error);
        return res.status(500).json({
            error: 'Ошибка безопасности',
            message: 'Внутренняя ошибка сервера'
        });
    }
};

// Алиасы для совместимости
export const requireAuth = authenticateToken;
export const requireAdmin = authorizeRoles('admin');

export {
    authenticateToken,
    authorizeRoles,
    authenticateAdmin,
    verifyCsrf,
    requireAuth,
    requireAdmin
};

// Экспорт по умолчанию для совместимости
export default authenticateToken;