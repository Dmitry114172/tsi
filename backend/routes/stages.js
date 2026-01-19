 import express from 'express';
import { validateRequest, commonValidators } from '../middleware/validation.js';
import { body, param } from 'express-validator';
import stagesController from '../controllers/stagesController.js';

const router = express.Router();

// Валидаторы для этапов
const stagesValidators = {
    create: [
        body('title')
            .trim()
            .isLength({ min: 3, max: 200 })
            .withMessage('Заголовок должен содержать от 3 до 200 символов'),
        body('description')
            .trim()
            .isLength({ min: 10, max: 1000 })
            .withMessage('Описание должно содержать от 10 до 1000 символов'),
        body('stepNumber')
            .isInt({ min: 1 })
            .withMessage('Номер этапа должен быть положительным числом')
            .toInt(),
        body('icon')
            .optional()
            .trim()
            .isLength({ max: 100 })
            .withMessage('Название иконки не должно превышать 100 символов'),
        body('image')
            .optional()
            .isURL()
            .withMessage('Некорректный URL изображения'),
        body('duration')
            .optional()
            .trim()
            .isLength({ max: 50 })
            .withMessage('Длительность не должна превышать 50 символов'),
        body('isActive')
            .optional()
            .isBoolean()
            .withMessage('isActive должен быть boolean'),
        body('order')
            .optional()
            .isInt({ min: 0 })
            .withMessage('Порядок должен быть положительным числом')
    ],
    
    update: [
        commonValidators.id,
        body('title')
            .optional()
            .trim()
            .isLength({ min: 3, max: 200 }),
        body('description')
            .optional()
            .trim()
            .isLength({ min: 10, max: 1000 }),
        body('stepNumber')
            .optional()
            .isInt({ min: 1 })
            .toInt(),
        body('icon')
            .optional()
            .trim()
            .isLength({ max: 100 }),
        body('image')
            .optional()
            .isURL(),
        body('duration')
            .optional()
            .trim()
            .isLength({ max: 50 }),
        body('isActive')
            .optional()
            .isBoolean(),
        body('order')
            .optional()
            .isInt({ min: 0 })
    ]
};

// Роуты этапов
router.route('/')
    .get(stagesController.getAll)
    .post(
        validateRequest(stagesValidators.create),
        stagesController.create
    );

router.route('/:id')
    .get(
        validateRequest([commonValidators.id]),
        stagesController.getById
    )
    .put(
        validateRequest(stagesValidators.update),
        stagesController.update
    )
    .delete(
        validateRequest([commonValidators.id]),
        stagesController.delete
    );

// Специальные роуты
router.get('/ordered/ordered', stagesController.getOrdered);

router.get('/active/active', stagesController.getActive);

router.patch('/:id/toggle',
    validateRequest([commonValidators.id]),
    stagesController.toggleActive
);

router.patch('/:id/order',
    validateRequest([
        commonValidators.id,
        body('order')
            .isInt({ min: 0 })
            .withMessage('Порядок должен быть положительным числом')
    ]),
    stagesController.updateOrder
);

router.get('/step/:stepNumber',
    validateRequest([
        param('stepNumber')
            .isInt({ min: 1 })
            .withMessage('Номер этапа должен быть положительным числом')
    ]),
    stagesController.getByStepNumber
);

export default router;
