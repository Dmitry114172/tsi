 import constants from '../config/constants.js';

// Форматирование успешного ответа
export const formatResponse = (data, meta = {}, success = true) => {
    const response = {
        success,
        data,
        meta: {
            timestamp: new Date().toISOString(),
            ...meta
        }
    };
    
    // Добавляем информацию о версии API
    if (constants.APP_VERSION) {
        response.meta.version = constants.APP_VERSION;
    }
    
    // Добавляем информацию об окружении (только в development)
    if (constants.NODE_ENV === 'development') {
        response.meta.environment = constants.NODE_ENV;
    }
    
    return response;
};

// Форматирование ошибки
export const formatError = (message, details = null, code = 'ERROR') => {
    const error = {
        success: false,
        error: {
            code,
            message,
            timestamp: new Date().toISOString()
        }
    };
    
    if (details) {
        error.error.details = details;
    }
    
    // Добавляем информацию для отладки в development
    if (constants.NODE_ENV === 'development' && details?.stack) {
        error.error.stack = details.stack;
    }
    
    return error;
};

// Пагинация
export const paginate = (total, page, limit) => {
    const totalPages = Math.ceil(total / limit);
    const currentPage = Math.max(1, Math.min(page, totalPages));
    
    return {
        total,
        totalPages,
        currentPage,
        pageSize: limit,
        hasNext: currentPage < totalPages,
        hasPrev: currentPage > 1,
        nextPage: currentPage < totalPages ? currentPage + 1 : null,
        prevPage: currentPage > 1 ? currentPage - 1 : null
    };
};

// Форматирование ответа с пагинацией
export const formatPaginatedResponse = (items, total, page, limit, meta = {}) => {
    const pagination = paginate(total, page, limit);
    
    return formatResponse(items, {
        pagination,
        ...meta
    });
};

// Успешные ответы (шаблоны)
export const successResponses = {
    created: (data, message = 'Запись успешно создана') => {
        return formatResponse(data, { message });
    },
    
    updated: (data, message = 'Запись успешно обновлена') => {
        return formatResponse(data, { message });
    },
    
    deleted: (message = 'Запись успешно удалена') => {
        return formatResponse(null, { message });
    },
    
    retrieved: (data, message = 'Данные успешно получены') => {
        return formatResponse(data, { message });
    },
    
    list: (items, total, page, limit, message = 'Список успешно получен') => {
        return formatPaginatedResponse(items, total, page, limit, { message });
    }
};

// Ошибки (шаблоны)
export const errorResponses = {
    notFound: (resource = 'Ресурс') => {
        return formatError(`${resource} не найден`, null, 'NOT_FOUND');
    },
    
    badRequest: (message = 'Некорректный запрос', details = null) => {
        return formatError(message, details, 'BAD_REQUEST');
    },
    
    unauthorized: (message = 'Требуется авторизация') => {
        return formatError(message, null, 'UNAUTHORIZED');
    },
    
    forbidden: (message = 'Доступ запрещен') => {
        return formatError(message, null, 'FORBIDDEN');
    },
    
    validation: (errors, message = 'Ошибка валидации') => {
        return formatError(message, errors, 'VALIDATION_ERROR');
    },
    
    conflict: (message = 'Конфликт данных', details = null) => {
        return formatError(message, details, 'CONFLICT');
    },
    
    internal: (message = 'Внутренняя ошибка сервера') => {
        return formatError(message, null, 'INTERNAL_ERROR');
    },
    
    tooManyRequests: (message = 'Слишком много запросов') => {
        return formatError(message, null, 'TOO_MANY_REQUESTS');
    },
    
    fileTooLarge: (maxSize) => {
        const message = `Размер файла превышает ${maxSize} байт`;
        return formatError(message, null, 'FILE_TOO_LARGE');
    },
    
    invalidFileType: (allowedTypes) => {
        const message = `Недопустимый тип файла. Разрешены: ${allowedTypes.join(', ')}`;
        return formatError(message, null, 'INVALID_FILE_TYPE');
    }
};

// Middleware для обработки успешных ответов
export const successHandler = (req, res, next) => {
    // Сохраняем оригинальный метод res.json
    const originalJson = res.json;
    
    // Переопределяем res.json для форматирования всех успешных ответов
    res.json = function(data) {
        // Если ответ уже отформатирован (имеет success поле), используем как есть
        if (data && typeof data === 'object' && 'success' in data) {
            return originalJson.call(this, data);
        }
        
        // Если это ошибка (statusCode >= 400), используем как есть
        if (res.statusCode >= 400) {
            return originalJson.call(this, data);
        }
        
        // Форматируем успешный ответ
        const formatted = formatResponse(data);
        return originalJson.call(this, formatted);
    };
    
    next();
};

// Примечание: errorHandler middleware находится в middleware/errorHandler.js
// Этот файл содержит только утилиты для форматирования ответов

// Хелпер для отправки файлов
export const sendFile = (res, filePath, fileName, contentType = 'application/octet-stream') => {
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.sendFile(filePath, (err) => {
        if (err) {
            console.error('Ошибка отправки файла:', err);
            if (!res.headersSent) {
                res.status(500).json(errorResponses.internal());
            }
        }
    });
};

// Хелпер для отправки JSON файла
export const sendJsonFile = (res, data, fileName) => {
    const jsonString = JSON.stringify(data, null, 2);
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.send(jsonString);
};

// Хелпер для проверки и отправки ответа
export const sendResponse = (res, data, statusCode = 200) => {
    if (!data) {
        return res.status(404).json(errorResponses.notFound());
    }
    
    return res.status(statusCode).json(formatResponse(data));
};

// Экспорт по умолчанию
export default {
    formatResponse,
    formatError,
    paginate,
    formatPaginatedResponse,
    successResponses,
    errorResponses,
    successHandler,
    sendFile,
    sendJsonFile,
    sendResponse
};
