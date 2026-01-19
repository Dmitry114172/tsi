import constants from '../config/constants.js';
import securityConfig from '../config/security.js';
import { sanitize } from '../utils/sanitize.js';
import logger from '../utils/logger.js';

const securityMiddleware = (req, res, next) => {
    try {
        // Заголовки безопасности
        Object.entries(securityConfig.securityHeaders).forEach(([header, value]) => {
            res.setHeader(header, value);
        });

        // Sanitize входных данных
        if (req.body) {
            req.body = sanitize(req.body);
        }
        if (req.query) {
            req.query = sanitize(req.query);
        }
        if (req.params) {
            req.params = sanitize(req.params);
        }

        // Логирование подозрительных запросов
        const suspiciousPatterns = [
            /<script.*?>.*?<\/script>/gi,
            /javascript:/gi,
            /on\w+\s*=/gi,
            /union.*select/gi,
            /drop.*table/gi,
            /insert.*into/gi,
            /delete.*from/gi,
            /--/gi,
            /\/\*.*\*\//gi
        ];

        const requestString = JSON.stringify({
            body: req.body,
            query: req.query,
            params: req.params,
            headers: req.headers
        }).toLowerCase();

        const hasSuspiciousPattern = suspiciousPatterns.some(pattern => 
            pattern.test(requestString)
        );

        if (hasSuspiciousPattern) {
            logger.warn('Обнаружен подозрительный запрос', {
                ip: req.ip,
                method: req.method,
                url: req.originalUrl,
                userAgent: req.headers['user-agent']
            });
        }

        // Примечание: Проверка API ключа для админских эндпоинтов 
        // выполняется через middleware/auth.js (authenticateAdmin)
        // Дублирование удалено для упрощения кода

        next();
    } catch (error) {
        logger.error('Security middleware error:', error);
        next(error);
    }
};

// Middleware для валидации ID
const validateId = (req, res, next) => {
    const { id } = req.params;
    
    if (!id || isNaN(parseInt(id, 10)) || parseInt(id, 10) < 1) {
        return res.status(400).json({
            error: 'Некорректный ID',
            message: 'ID должен быть положительным целым числом'
        });
    }
    
    req.params.id = parseInt(id, 10);
    next();
};

export default securityMiddleware;
export { validateId };
