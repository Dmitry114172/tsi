 import express from 'express';
import { validateRequest, commonValidators } from '../middleware/validation.js';
import { body, param } from 'express-validator';
import menuController from '../controllers/menuController.js';
import constants from '../config/constants.js';

const router = express.Router();

// Валидаторы для меню
const menuValidators = {
    create: [
        body('title')
            .trim()
            .isLength({ min: 2, max: 50 })
            .withMessage('Название должно содержать от 2 до 50 символов'),
        body('slug')
            .trim()
            .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
            .withMessage('Slug может содержать только латинские буквы, цифры и дефисы'),
        body('url')
            .optional()
            .trim()
            .isLength({ max: 200 })
            .withMessage('URL не должен превышать 200 символов'),
        body('icon')
            .optional()
            .trim()
            .isLength({ max: 100 })
            .withMessage('Название иконки не должно превышать 100 символов'),
        body('parentId')
            .optional()
            .isInt({ min: 0 })
            .withMessage('ID родителя должен быть положительным числом'),
        body('isActive')
            .optional()
            .isBoolean()
            .withMessage('isActive должен быть boolean'),
        body('order')
            .optional()
            .isInt({ min: 0 })
            .withMessage('Порядок должен быть положительным числом'),
        body('target')
            .optional()
            .isIn(['_self', '_blank'])
            .withMessage('Target должен быть _self или _blank')
    ],
    
    update: [
        commonValidators.id,
        body('title')
            .optional()
            .trim()
            .isLength({ min: 2, max: 50 }),
        body('slug')
            .optional()
            .trim()
            .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
        body('url')
            .optional()
            .trim()
            .isLength({ max: 200 }),
        body('icon')
            .optional()
            .trim()
            .isLength({ max: 100 }),
        body('parentId')
            .optional()
            .isInt({ min: 0 }),
        body('isActive')
            .optional()
            .isBoolean(),
        body('order')
            .optional()
            .isInt({ min: 0 }),
        body('target')
            .optional()
            .isIn(['_self', '_blank'])
    ]
};

// Роуты меню
router.route('/')
    .get(menuController.getAll)
    .post(
        validateRequest(menuValidators.create),
        menuController.create
    );

router.route('/:id')
    .get(
        validateRequest([commonValidators.id]),
        menuController.getById
    )
    .put(
        validateRequest(menuValidators.update),
        menuController.update
    )
    .delete(
        validateRequest([commonValidators.id]),
        menuController.delete
    );

// Специальные роуты
router.get('/tree/tree', menuController.getTree);

router.get('/active/active', menuController.getActive);

router.patch('/:id/toggle',
    validateRequest([commonValidators.id]),
    menuController.toggleActive
);

router.patch('/:id/order',
    validateRequest([
        commonValidators.id,
        body('order')
            .isInt({ min: 0 })
            .withMessage('Порядок должен быть положительным числом')
    ]),
    menuController.updateOrder
);

router.get('/slug/:slug',
    validateRequest([
        param('slug')
            .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
            .withMessage('Некорректный формат slug')
    ]),
    menuController.getBySlug
);

export default router;
