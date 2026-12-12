// Асинхронный mock-API: структура позволяет заменить источник на fetch без изменения UI.
const products = [
 {id:1,title:'Наушники Studio Pro',category:'Электроника',price:8490,inStock:true,rating:4.9,image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700',description:'Беспроводные наушники с чистым звучанием, активным шумоподавлением и комфортной посадкой.'},
 {id:2,title:'Смарт-часы Pulse',category:'Электроника',price:6290,inStock:true,rating:4.7,image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700',description:'Умные часы для повседневных задач, активности и контроля уведомлений.'},
 {id:3,title:'Рюкзак Urban',category:'Аксессуары',price:3590,inStock:true,rating:4.8,image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700',description:'Вместительный городской рюкзак с отделением для ноутбука и водоотталкивающей тканью.'},
 {id:4,title:'Настольная лампа Glow',category:'Для дома',price:2790,inStock:false,rating:4.6,image:'https://images.unsplash.com/photo-150 ಉಪ',description:'Лаконичная лампа с мягким светом для рабочего стола и уютного интерьера.'},
 {id:5,title:'Клавиатура механическая',category:'Электроника',price:5190,inStock:true,rating:4.9,image:'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700',description:'Механическая клавиатура с приятным ходом клавиш и лаконичным дизайном.'},
 {id:6,title:'Керамическая ваза',category:'Для дома',price:1890,inStock:true,rating:4.5,image:'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=700',description:'Минималистичная керамическая ваза, которая дополнит современный интерьер.'},
 {id:7,title:'Солнцезащитные очки',category:'Аксессуары',price:2490,inStock:true,rating:4.7,image:'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700',description:'Универсальная модель на каждый день с защитой от ультрафиолета.'},
 {id:8,title:'Портативная колонка',category:'Электроника',price:4390,inStock:false,rating:4.8,image:'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700',description:'Компактная колонка с насыщенным звуком для дома и поездок.'}
];
const wait = (signal) => new Promise((resolve,reject)=>{const timer=setTimeout(resolve,280);signal?.addEventListener('abort',()=>{clearTimeout(timer);reject(new DOMException('Запрос отменён','AbortError'));},{once:true});});
export async function getProducts(signal,query=''){await wait(signal);const q=query.trim().toLowerCase();return products.filter(p=>p.title.toLowerCase().includes(q)).map(p=>({...p}));}
export async function getProductById(id,signal){await wait(signal);return products.find(p=>p.id===Number(id))||null;}
