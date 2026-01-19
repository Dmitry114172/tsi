-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Хост: localhost
-- Время создания: Дек 21 2025 г., 17:27
-- Версия сервера: 8.0.39
-- Версия PHP: 8.2.25

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- База данных: `tsivolga`
--

-- --------------------------------------------------------

--
-- Структура таблицы `development_stages`
--

CREATE TABLE `development_stages` (
  `id` int NOT NULL,
  `image_path` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `title` varchar(200) COLLATE utf8mb4_general_ci NOT NULL,
  `description` text COLLATE utf8mb4_general_ci NOT NULL,
  `stage_number` int DEFAULT '0',
  `sort_order` int DEFAULT '0',
  `is_active` tinyint(1) DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `development_stages`
--

INSERT INTO `development_stages` (`id`, `image_path`, `title`, `description`, `stage_number`, `sort_order`, `is_active`) VALUES
(1, '/img/dev-img1.png', 'Сбор требований', 'Детальное изучение требований, ресурсов и исходной информации по проекту и формирование технического задания на разработку ПО.', 1, 1, 1),
(2, '/img/dev-img2.png', 'UI/UX Дизайн', 'Разработка современного функционального и удобного дизайна с применением новейших инструментов.', 2, 2, 1),
(3, '/img/dev-img3.png', 'Прототип (MVP)', 'В результате проектирования формируется прототип и отправляется для разработки продукта', 3, 3, 1),
(4, '/img/dev-img4.png', 'Разработка', 'Процесс разработки системы интеллектуального учета, мобильного приложения или веб-сайта в режиме максимальной прозрачности.', 4, 4, 1),
(5, '/img/dev-img5.png', 'Тестирование', 'В ходе тестовых запусков обеспечиваем полную отказоустойчивость продукта.', 5, 5, 1),
(6, '/img/dev-img6.png', 'Развертывание', 'Запуск готового продукта в работу (ИСУ, сайта, приложения).', 6, 6, 1),
(7, '/img/dev-img7.png', 'Поддержка и обслуживание', 'Обеспечиваем полную техническую поддержку и сопровождение по всем вопросам, возникающим после развертывания.', 7, 7, 1);

-- --------------------------------------------------------

--
-- Структура таблицы `hero`
--

CREATE TABLE `hero` (
  `id` int NOT NULL,
  `title` text COLLATE utf8mb4_general_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `hero`
--

INSERT INTO `hero` (`id`, `title`) VALUES
(1, 'Разработка <span class=\"span\">лендингов</span> <br /> и <span class=\"span\">квиз-сайтов</span>, которые <span class=\"span\">привлекают</span> клиентов как <span class=\"span\">магнит</span>');

-- --------------------------------------------------------

--
-- Структура таблицы `hero_features`
--

CREATE TABLE `hero_features` (
  `id` int NOT NULL,
  `icon` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `text` text COLLATE utf8mb4_general_ci NOT NULL,
  `sort_order` int DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `hero_features`
--

INSERT INTO `hero_features` (`id`, `icon`, `text`, `sort_order`) VALUES
(1, 'day_3.svg', 'Срок разработки от <span class=\"span\">3-х дней</span>', 1),
(2, 'money_icon.svg', 'Стоимость от <span class=\"span\">4999 ₽</span>', 2),
(3, 'cup.svg', 'Подберем подходящее <span class=\"span\">решение</span> с учетом целей и возможностей', 3),
(4, 'rocket.svg', 'Знаем, как решить вашу <span class=\"span\">задачу</span> оптимальным способом', 4);

-- --------------------------------------------------------

--
-- Структура таблицы `hero_images`
--

CREATE TABLE `hero_images` (
  `id` int NOT NULL,
  `image_path` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `alt_text` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `css_class` varchar(100) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `sort_order` int DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `hero_images`
--

INSERT INTO `hero_images` (`id`, `image_path`, `alt_text`, `css_class`, `sort_order`) VALUES
(1, '/img/hero-right.webp', 'Разработка лендингов и квиз-сайтов', 'hero__right-img', 1),
(2, '/img/engine_icon.webp', 'Разработка лендингов и квиз-сайтов', 'hero__right-img1', 2),
(3, '/img/rocket_icon.webp', 'Разработка лендингов и квиз-сайтов', 'hero__right-img2', 3),
(4, '/img/earth_icon.webp', 'Разработка лендингов и квиз-сайтов', 'hero__right-img3', 4);

-- --------------------------------------------------------

--
-- Структура таблицы `marquee`
--

CREATE TABLE `marquee` (
  `id` int NOT NULL,
  `text` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `sort_order` int DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `marquee`
--

INSERT INTO `marquee` (`id`, `text`, `sort_order`) VALUES
(1, 'всего от 4 999₽', 1),
(2, 'готово за 3 дня', 2),
(3, 'работаем на результат', 3),
(4, 'уже завтра сайт начнёт приносить клиентов', 4),
(5, 'бесплатная консультация', 5),
(6, 'гарантия качества', 6),
(7, 'индивидуальный подход', 7),
(8, 'высокая конверсия', 8);

-- --------------------------------------------------------

--
-- Структура таблицы `menu`
--

CREATE TABLE `menu` (
  `id` int NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `href` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `sort_order` int DEFAULT '0',
  `is_active` tinyint(1) DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `menu`
--

INSERT INTO `menu` (`id`, `name`, `href`, `sort_order`, `is_active`) VALUES
(1, 'О нас', '#about', 1, 1),
(2, 'Этапы', '#work', 2, 1),
(3, 'Портфолио', 'portfolio', 3, 1),
(4, 'Прайс', '#price', 4, 1),
(5, 'Контакты', '#footer', 5, 1);

-- --------------------------------------------------------

--
-- Структура таблицы `portfolio_categories`
--

CREATE TABLE `portfolio_categories` (
  `id` int NOT NULL,
  `name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `slug` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `sort_order` int DEFAULT '0',
  `is_active` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `portfolio_categories`
--

INSERT INTO `portfolio_categories` (`id`, `name`, `slug`, `description`, `sort_order`, `is_active`, `created_at`) VALUES
(1, 'Landing page', 'landing-page', 'Одностраничные сайты для продвижения товаров и услуг', 1, 1, '2025-12-18 17:25:54'),
(2, 'Корпоративный сайт', 'corporate-site', 'Многостраничные сайты для компаний и организаций', 2, 1, '2025-12-18 17:25:54'),
(3, 'Сайт каталог', 'catalog-site', 'Сайты-каталоги товаров или услуг', 3, 1, '2025-12-18 17:25:54'),
(4, 'Сайт-визитка', 'site-card', 'Небольшие сайты для представления компании или специалиста', 4, 1, '2025-12-18 17:25:54'),
(5, 'Интернет-магазин', 'online-shop', 'Полнофункциональные интернет-магазины', 5, 1, '2025-12-18 17:25:54');

-- --------------------------------------------------------

--
-- Структура таблицы `portfolio_images`
--

CREATE TABLE `portfolio_images` (
  `id` int NOT NULL,
  `portfolio_page_id` int NOT NULL,
  `image_path` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `alt_text` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `image_type` enum('design','preview','other') COLLATE utf8mb4_general_ci DEFAULT 'design',
  `sort_order` int DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `portfolio_images`
--

INSERT INTO `portfolio_images` (`id`, `portfolio_page_id`, `image_path`, `alt_text`, `image_type`, `sort_order`) VALUES
(1, 1, '/img/malyshev-main.jpg', 'Разработка личного сайта для адвоката по уголовным и гражданским делам', 'design', 1),
(2, 1, '/img/malyshev-service.jpg', 'Разработка личного сайта для адвоката по уголовным и гражданским делам', 'design', 2),
(3, 1, '/img/malyshev-blog.jpg', 'Разработка личного сайта для адвоката по уголовным и гражданским делам', 'design', 3),
(4, 1, '/img/malyshev-contacts.jpg', 'Разработка личного сайта для адвоката по уголовным и гражданским делам', 'design', 4),
(5, 3, '/img/remont-tv-full.jpeg', 'Разработка личного сайта', 'design', 1);

-- --------------------------------------------------------

--
-- Структура таблицы `portfolio_list_pages`
--

CREATE TABLE `portfolio_list_pages` (
  `id` int NOT NULL,
  `page_title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL DEFAULT 'Наши работы',
  `page_description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `meta_title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `meta_description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `meta_keywords` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `h1_text` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT 'Наши работы',
  `intro_text` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `og_title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `og_description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `og_image` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `canonical_url` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `robots` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT 'index, follow',
  `is_active` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `portfolio_list_pages`
--

INSERT INTO `portfolio_list_pages` (`id`, `page_title`, `page_description`, `meta_title`, `meta_description`, `meta_keywords`, `h1_text`, `intro_text`, `og_title`, `og_description`, `og_image`, `canonical_url`, `robots`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Наши работы - Портфолио веб-студии', 'Портфолио выполненных проектов по разработке сайтов, лендингов, интернет-магазинов и корпоративных сайтов', 'Портфолио - Примеры работ по созданию сайтов | Веб-студия', 'Примеры выполненных проектов по разработке сайтов, лендингов, интернет-магазинов. Посмотрите наше портфолио работ.', 'портфолио, примеры работ, создание сайтов, разработка лендингов, веб-студия, кейсы', 'Наши работы', 'Здесь представлены наши лучшие работы по разработке сайтов различных типов: от лендингов до интернет-магазинов.', 'Портфолио работ веб-студии', 'Посмотрите примеры наших работ по разработке сайтов, лендингов и интернет-магазинов', '/img/portfolio-og.jpg', '/portfolio', 'index, follow', 1, '2025-12-18 17:25:53', '2025-12-18 17:25:53');

-- --------------------------------------------------------

--
-- Структура таблицы `portfolio_pages`
--

CREATE TABLE `portfolio_pages` (
  `id` int NOT NULL,
  `work_title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `work_domain` varchar(100) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `work_link` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `preview_image` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `mobile_preview` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `work_description` text COLLATE utf8mb4_general_ci,
  `full_description` text COLLATE utf8mb4_general_ci,
  `meta_title` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `meta_description` text COLLATE utf8mb4_general_ci,
  `meta_keywords` text COLLATE utf8mb4_general_ci,
  `og_title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `og_description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `og_image` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `twitter_title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `twitter_description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci,
  `twitter_image` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `canonical_url` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `robots` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT 'index, follow',
  `published_date` date DEFAULT NULL,
  `updated_date` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `slug` varchar(100) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `project_type` enum('landing','corporate','shop','catalog','site-card','other') CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT 'other',
  `sort_order` int DEFAULT '0',
  `is_published` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `portfolio_pages`
--

INSERT INTO `portfolio_pages` (`id`, `work_title`, `work_domain`, `work_link`, `preview_image`, `mobile_preview`, `work_description`, `full_description`, `meta_title`, `meta_description`, `meta_keywords`, `og_title`, `og_description`, `og_image`, `twitter_title`, `twitter_description`, `twitter_image`, `canonical_url`, `robots`, `published_date`, `updated_date`, `slug`, `project_type`, `sort_order`, `is_published`, `created_at`) VALUES
(1, 'Разработка личного сайта для адвоката по уголовным и гражданским делам', 'malyshev-sy.ru', 'https://malyshev-sy.ru', '/img/malyshev-anons.jpg', '/img/landmob.png', '<p>Личный сайта для адвоката по уголовным и гражданским делам — Малышев С. Ю.</p><ul><li>Современный и удобный дизайн</li><li>Адаптивная верстка под мобильные разрешения</li><li>Простая и понятная структура страниц</li><li>Базовая SEO-оптимизация сайта</li><li>Уникальные фото (профессиональная фотосессия)</li></ul>', '<p>Личный сайт для адвоката по уголовным и гражданским делам был разработан в выдержанном стиле. На сайте представлена удобная навигация. Специалисты агентства организовали и провели профессиональную фотосессию для наполнения сайта.</p>', 'Разработка сайта для адвоката - Малышев С.Ю. | Портфолио', 'Заказали разработку личного сайта для адвоката по уголовным и гражданским делам. Современный дизайн, адаптивная верстка, SEO-оптимизация. Примеры работ в портфолио.', 'разработка сайта адвоката, создание сайта юриста, портфолио web разработки, сайт под ключ, адаптивный дизайн', 'Разработка сайта для адвоката - Малышев С.Ю.', 'Заказали разработку личного сайта для адвоката по уголовным и гражданским делам. Современный дизайн, адаптивная верстка, SEO-оптимизация.', '/img/malyshev-og.jpg', NULL, NULL, NULL, NULL, 'index, follow', '2025-12-13', '2025-12-18 19:30:10', 'malyshev-sy-ru', 'corporate', 1, 1, '2025-12-13 18:42:41'),
(3, 'Разработка личного сайта ', 'https://ремонт-тв52.рф/', 'https://ремонт-тв52.рф/', '/img/imglap2.png', '/img/landmob2.png', '<ul><li>Современный и удобный дизайн</li><li>Адаптивная верстка под мобильные разрешения</li><li>Простая и понятная структура страниц</li><li>Базовая SEO-оптимизация сайта</li><li>Уникальные фото (профессиональная фотосессия)</li></ul>', '<p> На сайте представлена удобная навигация. Специалисты агентства организовали и провели профессиональную фотосессию для наполнения сайта.</p>', 'Разработка сайта ', 'Заказали разработку личного сайта Современный дизайн, адаптивная верстка, SEO-оптимизация. Примеры работ в портфолио.', 'разработка сайта , создание сайта юриста, портфолио web разработки, сайт под ключ, адаптивный дизайн', 'Разработка сайта ', 'Заказали разработку  сайта . Современный дизайн, адаптивная верстка, SEO-оптимизация.', '/img/imglap2.png', NULL, NULL, NULL, NULL, 'index, follow', '2025-12-13', '2025-12-18 19:30:10', 'remont', 'corporate', 1, 1, '2025-12-13 18:42:41');

-- --------------------------------------------------------

--
-- Структура таблицы `portfolio_tags`
--

CREATE TABLE `portfolio_tags` (
  `id` int NOT NULL,
  `portfolio_page_id` int NOT NULL,
  `tag_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL,
  `is_filter` tinyint(1) DEFAULT '1',
  `sort_order` int DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `portfolio_tags`
--

INSERT INTO `portfolio_tags` (`id`, `portfolio_page_id`, `tag_name`, `is_filter`, `sort_order`) VALUES
(1, 1, 'Прототипирование', 1, 1),
(2, 1, 'Дизайн', 1, 2),
(3, 1, 'Разработка', 1, 3),
(4, 3, 'Разработка', 1, 3),
(5, 3, 'Дизайн', 1, 2);

-- --------------------------------------------------------

--
-- Структура таблицы `portfolio_views`
--

CREATE TABLE `portfolio_views` (
  `id` int NOT NULL,
  `portfolio_page_id` int NOT NULL,
  `view_date` date NOT NULL,
  `view_count` int DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Структура таблицы `services`
--

CREATE TABLE `services` (
  `id` int NOT NULL,
  `icon_path` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `title` varchar(200) COLLATE utf8mb4_general_ci NOT NULL,
  `description` text COLLATE utf8mb4_general_ci NOT NULL,
  `sort_order` int DEFAULT '0',
  `is_active` tinyint(1) DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `services`
--

INSERT INTO `services` (`id`, `icon_path`, `title`, `description`, `sort_order`, `is_active`) VALUES
(1, '/img/svg/mobile.svg', 'Разработка мобильных приложений', 'Разрабатываем сайты персонально под ваш бизнес. Анализируем рынок и целевую аудиторию в соответствии с задачами, которые вы хотите решить с помощью веб-сайта.', 1, 1),
(2, '/img/svg/web.svg', 'Web разработка', 'Создаём web-сервисы для любого направления бизнеса: продажи, коммуникации, управление, серверную часть и API, гибкие административные инструменты для управления приложениями и сбора статистики.', 2, 1),
(3, '/img/svg/project.svg', 'Проектирование интерфейсов', 'Вы получаете продукт, привлекательный для пользователей и функциональный для вас.', 3, 1);

-- --------------------------------------------------------

--
-- Дублирующая структура для представления `vw_development_stages`
-- (См. Ниже фактическое представление)
--
CREATE TABLE `vw_development_stages` (
`image_path` varchar(255)
,`title` varchar(200)
,`description` text
,`stage_number` int
);

-- --------------------------------------------------------

--
-- Дублирующая структура для представления `vw_hero`
-- (См. Ниже фактическое представление)
--
CREATE TABLE `vw_hero` (
`title` text
,`icon` varchar(100)
,`feature_text` text
);

-- --------------------------------------------------------

--
-- Дублирующая структура для представления `vw_hero_images`
-- (См. Ниже фактическое представление)
--
CREATE TABLE `vw_hero_images` (
`image_path` varchar(255)
,`alt_text` varchar(255)
,`css_class` varchar(100)
);

-- --------------------------------------------------------

--
-- Дублирующая структура для представления `vw_marquee`
-- (См. Ниже фактическое представление)
--
CREATE TABLE `vw_marquee` (
`text` varchar(255)
);

-- --------------------------------------------------------

--
-- Дублирующая структура для представления `vw_menu`
-- (См. Ниже фактическое представление)
--
CREATE TABLE `vw_menu` (
`name` varchar(100)
,`href` varchar(255)
);

-- --------------------------------------------------------

--
-- Дублирующая структура для представления `vw_portfolio_list`
-- (См. Ниже фактическое представление)
--
CREATE TABLE `vw_portfolio_list` (
`id` int
,`title` varchar(255)
,`imgLap` varchar(255)
,`imgMob` varchar(255)
,`slug` varchar(100)
,`category` enum('landing','corporate','shop','catalog','site-card','other')
,`tags_string` text
,`tags_json` json
);

-- --------------------------------------------------------

--
-- Дублирующая структура для представления `vw_portfolio_page`
-- (См. Ниже фактическое представление)
--
CREATE TABLE `vw_portfolio_page` (
`id` int
,`work_title` varchar(255)
,`work_domain` varchar(100)
,`work_link` varchar(255)
,`preview_image` varchar(255)
,`mobile_preview` varchar(255)
,`work_description` text
,`full_description` text
,`meta_title` varchar(255)
,`meta_description` text
,`meta_keywords` text
,`og_title` varchar(255)
,`og_description` text
,`og_image` varchar(255)
,`twitter_title` varchar(255)
,`twitter_description` text
,`twitter_image` varchar(255)
,`canonical_url` varchar(255)
,`robots` varchar(100)
,`published_date` date
,`slug` varchar(100)
,`project_type` enum('landing','corporate','shop','catalog','site-card','other')
,`tags` text
);

-- --------------------------------------------------------

--
-- Дублирующая структура для представления `vw_services`
-- (См. Ниже фактическое представление)
--
CREATE TABLE `vw_services` (
`icon_path` varchar(255)
,`title` varchar(200)
,`description` text
);

-- --------------------------------------------------------

--
-- Структура для представления `vw_development_stages`
--
DROP TABLE IF EXISTS `vw_development_stages`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vw_development_stages`  AS SELECT `development_stages`.`image_path` AS `image_path`, `development_stages`.`title` AS `title`, `development_stages`.`description` AS `description`, `development_stages`.`stage_number` AS `stage_number` FROM `development_stages` WHERE (`development_stages`.`is_active` = true) ORDER BY `development_stages`.`sort_order` ASC ;

-- --------------------------------------------------------

--
-- Структура для представления `vw_hero`
--
DROP TABLE IF EXISTS `vw_hero`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vw_hero`  AS SELECT `h`.`title` AS `title`, `hf`.`icon` AS `icon`, `hf`.`text` AS `feature_text` FROM (`hero` `h` join `hero_features` `hf`) ORDER BY `hf`.`sort_order` ASC ;

-- --------------------------------------------------------

--
-- Структура для представления `vw_hero_images`
--
DROP TABLE IF EXISTS `vw_hero_images`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vw_hero_images`  AS SELECT `hero_images`.`image_path` AS `image_path`, `hero_images`.`alt_text` AS `alt_text`, `hero_images`.`css_class` AS `css_class` FROM `hero_images` ORDER BY `hero_images`.`sort_order` ASC ;

-- --------------------------------------------------------

--
-- Структура для представления `vw_marquee`
--
DROP TABLE IF EXISTS `vw_marquee`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vw_marquee`  AS SELECT `marquee`.`text` AS `text` FROM `marquee` ORDER BY `marquee`.`sort_order` ASC ;

-- --------------------------------------------------------

--
-- Структура для представления `vw_menu`
--
DROP TABLE IF EXISTS `vw_menu`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vw_menu`  AS SELECT `menu`.`name` AS `name`, `menu`.`href` AS `href` FROM `menu` WHERE (`menu`.`is_active` = true) ORDER BY `menu`.`sort_order` ASC ;

-- --------------------------------------------------------

--
-- Структура для представления `vw_portfolio_list`
--
DROP TABLE IF EXISTS `vw_portfolio_list`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vw_portfolio_list`  AS SELECT `p`.`id` AS `id`, `p`.`work_title` AS `title`, `p`.`preview_image` AS `imgLap`, `p`.`mobile_preview` AS `imgMob`, `p`.`slug` AS `slug`, `p`.`project_type` AS `category`, group_concat(distinct `pt`.`tag_name` separator ', ') AS `tags_string`, json_arrayagg(`pt`.`tag_name`) AS `tags_json` FROM (`portfolio_pages` `p` left join `portfolio_tags` `pt` on(((`p`.`id` = `pt`.`portfolio_page_id`) and (`pt`.`is_filter` = 1)))) WHERE (`p`.`is_published` = true) GROUP BY `p`.`id` ORDER BY `p`.`sort_order` ASC ;

-- --------------------------------------------------------

--
-- Структура для представления `vw_portfolio_page`
--
DROP TABLE IF EXISTS `vw_portfolio_page`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vw_portfolio_page`  AS SELECT `p`.`id` AS `id`, `p`.`work_title` AS `work_title`, `p`.`work_domain` AS `work_domain`, `p`.`work_link` AS `work_link`, `p`.`preview_image` AS `preview_image`, `p`.`mobile_preview` AS `mobile_preview`, `p`.`work_description` AS `work_description`, `p`.`full_description` AS `full_description`, `p`.`meta_title` AS `meta_title`, `p`.`meta_description` AS `meta_description`, `p`.`meta_keywords` AS `meta_keywords`, `p`.`og_title` AS `og_title`, `p`.`og_description` AS `og_description`, `p`.`og_image` AS `og_image`, `p`.`twitter_title` AS `twitter_title`, `p`.`twitter_description` AS `twitter_description`, `p`.`twitter_image` AS `twitter_image`, `p`.`canonical_url` AS `canonical_url`, `p`.`robots` AS `robots`, `p`.`published_date` AS `published_date`, `p`.`slug` AS `slug`, `p`.`project_type` AS `project_type`, group_concat(distinct `pt`.`tag_name` order by `pt`.`sort_order` ASC separator ', ') AS `tags` FROM (`portfolio_pages` `p` left join `portfolio_tags` `pt` on((`p`.`id` = `pt`.`portfolio_page_id`))) WHERE (`p`.`is_published` = true) GROUP BY `p`.`id` ORDER BY `p`.`sort_order` ASC ;

-- --------------------------------------------------------

--
-- Структура для представления `vw_services`
--
DROP TABLE IF EXISTS `vw_services`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vw_services`  AS SELECT `services`.`icon_path` AS `icon_path`, `services`.`title` AS `title`, `services`.`description` AS `description` FROM `services` WHERE (`services`.`is_active` = true) ORDER BY `services`.`sort_order` ASC ;

--
-- Индексы сохранённых таблиц
--

--
-- Индексы таблицы `development_stages`
--
ALTER TABLE `development_stages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_dev_stages_order` (`sort_order`),
  ADD KEY `idx_dev_stages_number` (`stage_number`),
  ADD KEY `idx_dev_stages_active` (`is_active`);

--
-- Индексы таблицы `hero`
--
ALTER TABLE `hero`
  ADD PRIMARY KEY (`id`);

--
-- Индексы таблицы `hero_features`
--
ALTER TABLE `hero_features`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_hero_features_order` (`sort_order`);

--
-- Индексы таблицы `hero_images`
--
ALTER TABLE `hero_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_hero_images_order` (`sort_order`);

--
-- Индексы таблицы `marquee`
--
ALTER TABLE `marquee`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_marquee_order` (`sort_order`);

--
-- Индексы таблицы `menu`
--
ALTER TABLE `menu`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_menu_order` (`sort_order`);

--
-- Индексы таблицы `portfolio_categories`
--
ALTER TABLE `portfolio_categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`),
  ADD KEY `idx_active_order` (`is_active`,`sort_order`);

--
-- Индексы таблицы `portfolio_images`
--
ALTER TABLE `portfolio_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_portfolio_images_page` (`portfolio_page_id`),
  ADD KEY `idx_portfolio_images_type` (`image_type`),
  ADD KEY `idx_portfolio_images_order` (`sort_order`);

--
-- Индексы таблицы `portfolio_list_pages`
--
ALTER TABLE `portfolio_list_pages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_active` (`is_active`);

--
-- Индексы таблицы `portfolio_pages`
--
ALTER TABLE `portfolio_pages`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`),
  ADD KEY `idx_portfolio_slug` (`slug`),
  ADD KEY `idx_portfolio_published` (`is_published`),
  ADD KEY `idx_portfolio_order` (`sort_order`),
  ADD KEY `idx_portfolio_type` (`project_type`),
  ADD KEY `idx_portfolio_slug_active` (`slug`,`is_published`),
  ADD KEY `idx_portfolio_published_date` (`published_date`,`is_published`);

--
-- Индексы таблицы `portfolio_tags`
--
ALTER TABLE `portfolio_tags`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_portfolio_page` (`portfolio_page_id`),
  ADD KEY `idx_tags_filter` (`is_filter`,`sort_order`);

--
-- Индексы таблицы `portfolio_views`
--
ALTER TABLE `portfolio_views`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `idx_portfolio_date` (`portfolio_page_id`,`view_date`),
  ADD KEY `idx_view_date` (`view_date`);

--
-- Индексы таблицы `services`
--
ALTER TABLE `services`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_services_order` (`sort_order`),
  ADD KEY `idx_services_active` (`is_active`);

--
-- AUTO_INCREMENT для сохранённых таблиц
--

--
-- AUTO_INCREMENT для таблицы `development_stages`
--
ALTER TABLE `development_stages`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT для таблицы `hero`
--
ALTER TABLE `hero`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT для таблицы `hero_features`
--
ALTER TABLE `hero_features`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT для таблицы `hero_images`
--
ALTER TABLE `hero_images`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT для таблицы `marquee`
--
ALTER TABLE `marquee`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT для таблицы `menu`
--
ALTER TABLE `menu`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT для таблицы `portfolio_categories`
--
ALTER TABLE `portfolio_categories`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT для таблицы `portfolio_images`
--
ALTER TABLE `portfolio_images`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT для таблицы `portfolio_list_pages`
--
ALTER TABLE `portfolio_list_pages`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT для таблицы `portfolio_pages`
--
ALTER TABLE `portfolio_pages`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT для таблицы `portfolio_tags`
--
ALTER TABLE `portfolio_tags`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT для таблицы `portfolio_views`
--
ALTER TABLE `portfolio_views`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT для таблицы `services`
--
ALTER TABLE `services`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Ограничения внешнего ключа сохраненных таблиц
--

--
-- Ограничения внешнего ключа таблицы `portfolio_images`
--
ALTER TABLE `portfolio_images`
  ADD CONSTRAINT `portfolio_images_ibfk_1` FOREIGN KEY (`portfolio_page_id`) REFERENCES `portfolio_pages` (`id`) ON DELETE CASCADE;

--
-- Ограничения внешнего ключа таблицы `portfolio_tags`
--
ALTER TABLE `portfolio_tags`
  ADD CONSTRAINT `portfolio_tags_ibfk_1` FOREIGN KEY (`portfolio_page_id`) REFERENCES `portfolio_pages` (`id`) ON DELETE CASCADE;

--
-- Ограничения внешнего ключа таблицы `portfolio_views`
--
ALTER TABLE `portfolio_views`
  ADD CONSTRAINT `fk_portfolio_views_page` FOREIGN KEY (`portfolio_page_id`) REFERENCES `portfolio_pages` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
