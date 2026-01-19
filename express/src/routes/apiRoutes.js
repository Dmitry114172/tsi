import express from 'express';
import pool from '../config/database.js';

const router = express.Router();

// Проверка подключения к БД
const testDatabaseConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Успешное подключение к MySQL базе данных');
    
    const [tables] = await connection.query('SHOW TABLES');
    console.log(`📊 Найдено таблиц: ${tables.length}`);
    
    tables.forEach(table => {
      console.log(`   - ${table.Tables_in_tsivolga}`);
    });
    
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Ошибка подключения к MySQL:', error.message);
    return false;
  }
};

// ========== API ENDPOINTS ==========

// 1. Health check (обновленный)
router.get('/health', async (req, res) => {
  try {
    const dbConnected = await testDatabaseConnection();
    
    // Проверяем таблицы
    const [tables] = await pool.query('SHOW TABLES');
    const tableList = tables.map(t => t.Tables_in_tsivolga);
    
    // Проверяем количество записей в основных таблицах
    const counts = {};
    const tablesToCheck = [
      'development_stages',
      'hero', 
      'hero_features',
      'menu',
      'services',
      'portfolio_pages'
    ];
    
    for (const tableName of tablesToCheck) {
      if (tableList.includes(tableName)) {
        const [result] = await pool.query(`SELECT COUNT(*) as count FROM ${tableName}`);
        counts[tableName] = result[0].count;
      }
    }
    
    res.json({
      status: 'OK',
      service: 'Landing Page API',
      database: dbConnected ? 'Connected' : 'Disconnected',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
      tables: tableList,
      tableCounts: counts,
      endpoints: {
        menu: 'GET /api/menu',
        hero: 'GET /api/hero',
        stages: 'GET /api/development-stages',
        services: 'GET /api/services',
        marquee: 'GET /api/marquee',
        portfolio: 'GET /api/portfolio',
        portfolioItem: 'GET /api/portfolio/:slug',
        portfolioCategories: 'GET /api/portfolio-categories',
        portfolioByType: 'GET /api/portfolio/type/:type',
        contact: 'POST /api/contact',
        quickContact: 'POST /api/quick-contact'
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'ERROR',
      error: error.message
    });
  }
});

// 2. Получить меню (без изменений)
router.get('/menu', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT name, href 
      FROM menu 
      WHERE is_active = 1 
      ORDER BY sort_order ASC
    `);
    
    res.json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Ошибка получения меню:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении данных меню'
    });
  }
});

// 3. Получить данные для hero секции (без изменений)
router.get('/hero', async (req, res) => {
  try {
    // Получаем заголовок
    const [heroRows] = await pool.query('SELECT title FROM hero LIMIT 1');
    
    // Получаем фичи
    const [featureRows] = await pool.query(`
      SELECT icon, text, sort_order 
      FROM hero_features 
      ORDER BY sort_order ASC
    `);
    
    // Получаем изображения
    const [imageRows] = await pool.query(`
      SELECT image_path, alt_text, css_class 
      FROM hero_images 
      ORDER BY sort_order ASC
    `);
    
    res.json({
      success: true,
      data: {
        title: heroRows[0]?.title || '',
        features: featureRows,
        images: imageRows
      }
    });
  } catch (error) {
    console.error('Ошибка получения hero данных:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении данных главной секции'
    });
  }
});

// 4. Получить этапы разработки (без изменений)
router.get('/development-stages', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        image_path, 
        title, 
        description, 
        stage_number
      FROM development_stages 
      WHERE is_active = 1 
      ORDER BY sort_order ASC
    `);
    
    res.json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Ошибка получения этапов:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении этапов разработки'
    });
  }
});

// 5. Получить услуги (без изменений)
router.get('/services', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        icon_path, 
        title, 
        description
      FROM services 
      WHERE is_active = 1 
      ORDER BY sort_order ASC
    `);
    
    res.json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Ошибка получения услуг:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении услуг'
    });
  }
});

// 6. Получить данные для бегущей строки (без изменений)
router.get('/marquee', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT text FROM marquee 
      ORDER BY sort_order ASC
    `);
    
    const marqueeTexts = rows.map(row => row.text);
    
    res.json({
      success: true,
      data: marqueeTexts
    });
  } catch (error) {
    console.error('Ошибка получения marquee данных:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении данных бегущей строки'
    });
  }
});

// 7. Получить категории портфолио (обновлено)
router.get('/portfolio-categories', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        id,
        name,
        slug,
        description,
        sort_order
      FROM portfolio_categories 
      WHERE is_active = 1 
      ORDER BY sort_order ASC
    `);
    
    // Получаем количество проектов для каждой категории
    for (let category of rows) {
      const [countResult] = await pool.query(
        `SELECT COUNT(*) as count FROM portfolio_pages 
         WHERE project_type = ? AND is_published = 1`,
        [category.slug.replace('-', '_')]
      );
      category.project_count = countResult[0].count;
    }
    
    res.json({
      success: true,
      data: rows
    });
  } catch (error) {
    console.error('Ошибка получения категорий портфолио:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении категорий портфолио'
    });
  }
});

// 8. Получить портфолио (список) - УПРОЩЕННЫЙ
router.get('/portfolio', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const offset = (page - 1) * limit;
    
    // Получаем общее количество
    const [totalResult] = await pool.query(
      'SELECT COUNT(*) as total FROM portfolio_pages WHERE is_published = 1'
    );
    const total = totalResult[0].total;
    
    // Получаем проекты
    const [portfolioItems] = await pool.query(`
      SELECT 
        id,
        work_title,
        work_domain,
        work_link,
        preview_image,
        mobile_preview,
        work_description,
        slug,
        project_type,
        sort_order,
        created_at
      FROM portfolio_pages 
      WHERE is_published = 1 
      ORDER BY sort_order ASC, created_at DESC
      LIMIT ? OFFSET ?
    `, [limit, offset]);
    
    // Получаем теги для каждого проекта
    for (let item of portfolioItems) {
      const [tags] = await pool.query(
        'SELECT tag_name FROM portfolio_tags WHERE portfolio_page_id = ? ORDER BY sort_order ASC',
        [item.id]
      );
      item.tags = tags.map(tag => tag.tag_name);
    }
    
    res.json({
      success: true,
      data: portfolioItems,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Ошибка получения портфолио:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении портфолио'
    });
  }
});

// 9. Получить конкретный проект портфолио - УПРОЩЕННЫЙ
router.get('/portfolio/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    
    const [items] = await pool.query(`
      SELECT 
        id,
        work_title,
        work_domain,
        work_link,
        preview_image,
        mobile_preview,
        work_description,
        full_description,
        meta_title,
        meta_description,
        meta_keywords,
        og_title,
        og_description,
        og_image,
        canonical_url,
        robots,
        published_date,
        slug,
        project_type,
        created_at
      FROM portfolio_pages 
      WHERE slug = ? AND is_published = 1
      LIMIT 1
    `, [slug]);
    
    if (items.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Проект не найден'
      });
    }
    
    const item = items[0];
    
    // Получаем теги
    const [tags] = await pool.query(
      'SELECT tag_name FROM portfolio_tags WHERE portfolio_page_id = ? ORDER BY sort_order ASC',
      [item.id]
    );
    
    // Получаем изображения
    const [images] = await pool.query(
      `SELECT 
        id, 
        image_path, 
        alt_text,
        sort_order
      FROM portfolio_images 
      WHERE portfolio_page_id = ? 
      ORDER BY sort_order ASC`,
      [item.id]
    );
    
    // Получаем похожие проекты
    const [similarProjects] = await pool.query(`
      SELECT 
        id,
        work_title,
        preview_image,
        slug,
        project_type
      FROM portfolio_pages 
      WHERE project_type = ? 
        AND is_published = 1 
        AND id != ?
      ORDER BY sort_order ASC
      LIMIT 3
    `, [item.project_type, item.id]);
    
    item.tags = tags.map(tag => tag.tag_name);
    item.images = images;
    item.similar_projects = similarProjects;
    
    res.json({
      success: true,
      data: item
    });
  } catch (error) {
    console.error('Ошибка получения проекта:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении проекта'
    });
  }
});

// 10. Получить портфолио по типу проекта (вместо категории)
router.get('/portfolio/type/:type', async (req, res) => {
  try {
    const { type } = req.params;
    
    // Маппинг типов
    const typeMapping = {
      'landing': 'landing',
      'corporate': 'corporate',
      'shop': 'shop',
      'catalog': 'catalog',
      'site-card': 'site-card',
      'other': 'other'
    };
    
    const mappedType = typeMapping[type] || 'other';
    
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const offset = (page - 1) * limit;
    
    // Получаем общее количество
    const [totalResult] = await pool.query(
      'SELECT COUNT(*) as total FROM portfolio_pages WHERE project_type = ? AND is_published = 1',
      [mappedType]
    );
    const total = totalResult[0].total;
    
    // Получаем проекты этого типа
    const [portfolioItems] = await pool.query(`
      SELECT 
        id,
        work_title,
        work_domain,
        work_link,
        preview_image,
        mobile_preview,
        work_description,
        slug,
        project_type,
        sort_order,
        created_at
      FROM portfolio_pages 
      WHERE project_type = ? AND is_published = 1
      ORDER BY sort_order ASC, created_at DESC
      LIMIT ? OFFSET ?
    `, [mappedType, limit, offset]);
    
    // Получаем теги для каждого проекта
    for (let item of portfolioItems) {
      const [tags] = await pool.query(
        'SELECT tag_name FROM portfolio_tags WHERE portfolio_page_id = ? ORDER BY sort_order ASC',
        [item.id]
      );
      item.tags = tags.map(tag => tag.tag_name);
    }
    
    res.json({
      success: true,
      data: {
        type: mappedType,
        projects: portfolioItems
      },
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Ошибка получения портфолио по типу:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении портфолио по типу'
    });
  }
});

// 11. Получить последние проекты (заменяет популярные)
router.get('/portfolio/latest', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 6;
    
    const [latestProjects] = await pool.query(`
      SELECT 
        id,
        work_title,
        work_domain,
        preview_image,
        mobile_preview,
        slug,
        project_type,
        created_at
      FROM portfolio_pages 
      WHERE is_published = 1
      ORDER BY created_at DESC
      LIMIT ?
    `, [limit]);
    
    // Получаем теги для каждого проекта
    for (let item of latestProjects) {
      const [tags] = await pool.query(
        'SELECT tag_name FROM portfolio_tags WHERE portfolio_page_id = ? ORDER BY sort_order ASC',
        [item.id]
      );
      item.tags = tags.map(tag => tag.tag_name);
    }
    
    res.json({
      success: true,
      data: latestProjects
    });
  } catch (error) {
    console.error('Ошибка получения последних проектов:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении последних проектов'
    });
  }
});

// 12. Поиск по портфолио (обновленный)
router.get('/portfolio/search', async (req, res) => {
  try {
    const { query, type } = req.query;
    
    if (!query || query.trim().length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Поисковый запрос должен содержать минимум 2 символа'
      });
    }
    
    const searchQuery = `%${query}%`;
    let sql = `
      SELECT DISTINCT
        p.id,
        p.work_title,
        p.work_domain,
        p.preview_image,
        p.slug,
        p.work_description,
        p.project_type
      FROM portfolio_pages p
      LEFT JOIN portfolio_tags t ON p.id = t.portfolio_page_id
      WHERE p.is_published = 1 
        AND (p.work_title LIKE ? 
          OR p.work_domain LIKE ? 
          OR p.work_description LIKE ?
          OR t.tag_name LIKE ?)
    `;
    
    const params = [searchQuery, searchQuery, searchQuery, searchQuery];
    
    if (type) {
      sql += ` AND p.project_type = ?`;
      params.push(type);
    }
    
    sql += ` ORDER BY p.sort_order ASC LIMIT 20`;
    
    const [results] = await pool.query(sql, params);
    
    // Получаем теги для найденных проектов
    for (let item of results) {
      const [tags] = await pool.query(
        'SELECT tag_name FROM portfolio_tags WHERE portfolio_page_id = ? ORDER BY sort_order ASC',
        [item.id]
      );
      item.tags = tags.map(tag => tag.tag_name);
    }
    
    res.json({
      success: true,
      data: results,
      count: results.length
    });
  } catch (error) {
    console.error('Ошибка поиска по портфолио:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при поиске по портфолио'
    });
  }
});

// 13. Получить все теги портфолио
router.get('/portfolio/tags', async (req, res) => {
  try {
    const [tags] = await pool.query(`
      SELECT DISTINCT tag_name, COUNT(*) as count
      FROM portfolio_tags t
      INNER JOIN portfolio_pages p ON t.portfolio_page_id = p.id
      WHERE p.is_published = 1
      GROUP BY tag_name
      ORDER BY count DESC, tag_name ASC
    `);
    
    res.json({
      success: true,
      data: tags
    });
  } catch (error) {
    console.error('Ошибка получения тегов:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении тегов портфолио'
    });
  }
});

// 14. Получить проекты по тегу
router.get('/portfolio/tag/:tag', async (req, res) => {
  try {
    const { tag } = req.params;
    
    const [projects] = await pool.query(`
      SELECT DISTINCT
        p.id,
        p.work_title,
        p.work_domain,
        p.preview_image,
        p.slug,
        p.project_type
      FROM portfolio_pages p
      INNER JOIN portfolio_tags t ON p.id = t.portfolio_page_id
      WHERE p.is_published = 1 AND t.tag_name = ?
      ORDER BY p.sort_order ASC
    `, [tag]);
    
    // Получаем теги для каждого проекта
    for (let item of projects) {
      const [tags] = await pool.query(
        'SELECT tag_name FROM portfolio_tags WHERE portfolio_page_id = ? AND tag_name != ? ORDER BY sort_order ASC',
        [item.id, tag]
      );
      item.tags = tags.map(tag => tag.tag_name);
    }
    
    res.json({
      success: true,
      data: {
        tag: tag,
        projects: projects,
        count: projects.length
      }
    });
  } catch (error) {
    console.error('Ошибка получения проектов по тегу:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении проектов по тегу'
    });
  }
});

// 15. Статистика портфолио
router.get('/portfolio/stats', async (req, res) => {
  try {
    // Общая статистика
    const [totalProjects] = await pool.query(
      'SELECT COUNT(*) as total FROM portfolio_pages WHERE is_published = 1'
    );
    
    // Статистика по типам
    const [typeStats] = await pool.query(`
      SELECT 
        project_type,
        COUNT(*) as count
      FROM portfolio_pages 
      WHERE is_published = 1
      GROUP BY project_type
      ORDER BY count DESC
    `);
    
    // Статистика по тегам
    const [tagStats] = await pool.query(`
      SELECT 
        t.tag_name,
        COUNT(*) as count
      FROM portfolio_tags t
      INNER JOIN portfolio_pages p ON t.portfolio_page_id = p.id
      WHERE p.is_published = 1
      GROUP BY t.tag_name
      ORDER BY count DESC
      LIMIT 10
    `);
    
    res.json({
      success: true,
      data: {
        total_projects: totalProjects[0].total,
        by_type: typeStats,
        popular_tags: tagStats
      }
    });
  } catch (error) {
    console.error('Ошибка получения статистики:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении статистики портфолио'
    });
  }
});

// 16. Отправка контактной формы (без изменений)
router.post('/contact', async (req, res) => {
  try {
    const { name, phone, email, message, projectType, budget } = req.body;
    
    // Валидация
    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        error: 'Имя и телефон обязательны для заполнения'
      });
    }
    
    // Логируем полученную заявку
    console.log('📧 Новая заявка:', {
      name,
      phone,
      email: email || 'не указан',
      projectType: projectType || 'не указан',
      budget: budget || 'не указан',
      time: new Date().toLocaleString('ru-RU')
    });
    
    res.json({
      success: true,
      message: 'Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.',
      data: {
        name,
        phone,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Ошибка отправки формы:', error);
    res.status(500).json({
      success: false,
      error: 'Произошла ошибка при отправке формы'
    });
  }
});

// 17. Быстрая заявка (без изменений)
router.post('/quick-contact', async (req, res) => {
  try {
    const { name, phone } = req.body;
    
    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        error: 'Имя и телефон обязательны'
      });
    }
    
    console.log('📞 Быстрая заявка:', { 
      name, 
      phone,
      time: new Date().toLocaleString('ru-RU')
    });
    
    res.json({
      success: true,
      message: 'Заявка на обратный звонок принята!'
    });
  } catch (error) {
    console.error('Ошибка быстрой заявки:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при отправке заявки'
    });
  }
});

// 18. Получить данные для главной страницы портфолио
router.get('/portfolio-home', async (req, res) => {
  try {
    const [listPage] = await pool.query(`
      SELECT 
        page_title,
        page_description,
        h1_text,
        intro_text,
        meta_title,
        meta_description
      FROM portfolio_list_pages 
      WHERE is_active = 1 
      LIMIT 1
    `);
    
    // Получаем последние проекты для превью
    const [featuredProjects] = await pool.query(`
      SELECT 
        id,
        work_title,
        preview_image,
        mobile_preview,
        slug,
        project_type
      FROM portfolio_pages 
      WHERE is_published = 1
      ORDER BY sort_order ASC, created_at DESC
      LIMIT 4
    `);
    
    // Получаем статистику
    const [totalProjects] = await pool.query(
      'SELECT COUNT(*) as total FROM portfolio_pages WHERE is_published = 1'
    );
    
    const [categories] = await pool.query(`
      SELECT name, slug, description 
      FROM portfolio_categories 
      WHERE is_active = 1 
      ORDER BY sort_order ASC
      LIMIT 5
    `);
    
    res.json({
      success: true,
      data: {
        page_info: listPage[0] || {},
        featured_projects: featuredProjects,
        stats: {
          total_projects: totalProjects[0].total,
          categories_count: categories.length
        },
        categories: categories
      }
    });
  } catch (error) {
    console.error('Ошибка получения данных главной портфолио:', error);
    res.status(500).json({
      success: false,
      error: 'Ошибка при получении данных главной портфолио'
    });
  }
});

export default router;