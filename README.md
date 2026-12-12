# Petal & Pink — интернет-магазин (Лабораторная работа №10, вариант 1)

Одностраничное приложение интернет-магазина на React 19 и Vite. В проекте есть каталог товаров, поиск и комбинированные фильтры, страницы товаров, корзина с изменением количества, скидкой и НДС, а также форма оформления заказа с валидацией.

## Технологический стек
- React 19, React DOM 19
- Vite
- JavaScript (ES-модули)
- react-router-dom
- CSS Modules, CSS Grid, Flexbox
- Context API, React Hooks, localStorage
- AbortController / AbortSignal, async mock-API
- oxlint

## Маршруты
- `/` — каталог, живой поиск, фильтры по категории и цене, наличие.
- `/product/:id` — карточка товара.
- `/cart` — корзина, CRUD позиций, скидка, НДС и итог.
- `/checkout` — оформление заказа и валидация формы.
- `*` — страница 404.

## Структура
- `src/api` — асинхронный источник товаров.
- `src/components` — переиспользуемые компоненты интерфейса.
- `src/context` — глобальное состояние корзины и localStorage.
- `src/hooks` — пользовательские хуки, включая useDebounce.
- `src/pages` — страницы приложения.
- `src/utils` — расчёты и валидация.
- `src/styles` — глобальные CSS-переменные.

## Запуск
Требуется Node.js актуальной LTS-версии.

```bash
npm install
npm run dev
```

Проверка перед сдачей:

```bash
npm run lint
npm run build
```

## Данные
Используется асинхронный mock-API (`src/api/client.js`), поэтому API-ключ не нужен. Корзина сохраняется в `localStorage` под ключом `north-shop-cart-v1`. Для сброса корзины удалите этот ключ в DevTools → Application → Local Storage.

## Контрольные вопросы — где показывать код
В исходниках добавлены комментарии `Контрольный вопрос N`:
1. `src/pages/HomePage.jsx` — AbortController, AbortSignal и cleanup useEffect (отмена устаревшего запроса).
2. `src/hooks/useDebounce.js` — задержка 300 мс и clearTimeout.
3. `src/context/CartContext.jsx` — ленивая инициализация useState, чтение JSON с try/catch.
4. `src/context/CartContext.jsx` — createContext, Provider и useCart.
5. `src/pages/CartPage.jsx` — useMemo для суммы, скидки, НДС и итога.
6. `src/pages/CheckoutPage.jsx` — noValidate, touched, onBlur, onSubmit и ARIA-атрибуты.
7. `src/pages/ProductPage.jsx` — useParams, useNavigate и useLocation для динамической страницы товара и возврата.

> Примечание: расчёт скидки — 5% при сумме товаров от 10 000 ₽; НДС в учебном примере — 12%. Это демонстрационные правила проекта.
