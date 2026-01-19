 import express from 'express';
import { validateId } from '../middleware/security.js';

// Импорт контроллеров
import portfolioController from '../controllers/portfolioController.js';
import heroController from '../controllers/heroController.js';
import menuController from '../controllers/menuController.js';
import servicesController from '../controllers/servicesController.js';
import stagesController from '../controllers/stagesController.js';
import marqueeController from '../controllers/marqueeController.js';

// Импорт middleware авторизации
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = express.Router();


// ========== PUBLIC ROUTES ==========

// Меню
router.get('/menu', menuController.getAll);
router.get('/menu/active', menuController.getActive);
router.get('/menu/tree', menuController.getTree);
router.get('/menu/:id', validateId, menuController.getById);
router.get('/menu/slug/:slug', menuController.getBySlug);

// Hero секция
router.get('/hero', heroController.getAll);
router.get('/hero/active', heroController.getActive);
router.get('/hero/:id', validateId, heroController.getById);

// Бегущая строка
router.get('/marquee', marqueeController.getAll);
router.get('/marquee/active', marqueeController.getActive);
router.get('/marquee/random', marqueeController.getRandom);
router.get('/marquee/:id', validateId, marqueeController.getById);

// Услуги
router.get('/services', servicesController.getAll);
router.get('/services/active', servicesController.getActive);
router.get('/services/featured', servicesController.getFeatured);
router.get('/services/:id', validateId, servicesController.getById);

// Этапы разработки
router.get('/stages', stagesController.getAll);
router.get('/stages/active', stagesController.getActive);
router.get('/stages/ordered', stagesController.getOrdered);
router.get('/stages/:id', validateId, stagesController.getById);
router.get('/stages/step/:stepNumber', stagesController.getByStepNumber);

// Портфолио
router.get('/portfolio', portfolioController.getAll);
router.get('/portfolio/featured', portfolioController.getFeatured);
router.get('/portfolio/categories', portfolioController.getCategories);
router.get('/portfolio/:id', validateId, portfolioController.getById);

// ========== PROTECTED ROUTES ==========

// Аутентификация middleware
router.use('/admin*', requireAuth);
router.use('/admin*', requireAdmin);

// Админ: Меню
router.post('/admin/menu', menuController.create);
router.put('/admin/menu/:id', validateId, menuController.update);
router.delete('/admin/menu/:id', validateId, menuController.delete);
router.patch('/admin/menu/:id/toggle', validateId, menuController.toggleActive);
router.patch('/admin/menu/:id/order', validateId, menuController.updateOrder);

// Админ: Hero
router.post('/admin/hero', heroController.create);
router.put('/admin/hero/:id', validateId, heroController.update);
router.delete('/admin/hero/:id', validateId, heroController.delete);
router.patch('/admin/hero/:id/toggle', validateId, heroController.toggleActive);
router.patch('/admin/hero/:id/order', validateId, heroController.updateOrder);

// Админ: Бегущая строка
router.post('/admin/marquee', marqueeController.create);
router.put('/admin/marquee/:id', validateId, marqueeController.update);
router.delete('/admin/marquee/:id', validateId, marqueeController.delete);
router.patch('/admin/marquee/:id/toggle', validateId, marqueeController.toggleActive);
router.patch('/admin/marquee/:id/order', validateId, marqueeController.updateOrder);

// Админ: Услуги
router.post('/admin/services', servicesController.create);
router.put('/admin/services/:id', validateId, servicesController.update);
router.delete('/admin/services/:id', validateId, servicesController.delete);
router.patch('/admin/services/:id/toggle', validateId, servicesController.toggleActive);
router.patch('/admin/services/:id/order', validateId, servicesController.updateOrder);

// Админ: Этапы
router.post('/admin/stages', stagesController.create);
router.put('/admin/stages/:id', validateId, stagesController.update);
router.delete('/admin/stages/:id', validateId, stagesController.delete);
router.patch('/admin/stages/:id/toggle', validateId, stagesController.toggleActive);
router.patch('/admin/stages/:id/order', validateId, stagesController.updateOrder);

// Админ: Портфолио
// Валидация выполняется в routes/portfolio.js через validateRequest middleware
router.post('/admin/portfolio', portfolioController.create);
router.put('/admin/portfolio/:id', validateId, portfolioController.update);
router.delete('/admin/portfolio/:id', validateId, portfolioController.delete);
router.patch('/admin/portfolio/:id/order', validateId, portfolioController.updateOrder);

export default router;
