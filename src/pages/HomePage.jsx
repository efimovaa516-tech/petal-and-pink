import {useCallback,useEffect,useMemo,useState} from 'react';
import {getProducts} from '../api/client';
import useDebounce from '../hooks/useDebounce';
import ProductCard from '../components/ProductCard/ProductCard';
import FilterBar from '../components/FilterBar/FilterBar';
import {Loading,ErrorState,EmptyState} from '../components/StatusView/StatusView';
import styles from './HomePage.module.css';
export default function HomePage(){
 const [products,setProducts]=useState([]);const [status,setStatus]=useState('idle');const [error,setError]=useState('');const [reload,setReload]=useState(0);
 const [search,setSearch]=useState('');const debouncedSearch=useDebounce(search,300);const [category,setCategory]=useState('Все');const [minPrice,setMinPrice]=useState('');const [maxPrice,setMaxPrice]=useState('');const [onlyStock,setOnlyStock]=useState(false);
 const load=useCallback(async(signal,query)=>{setStatus('loading');setError('');try{const data=await getProducts(signal,query);setProducts(data);setStatus('success');}catch(e){if(e.name!=='AbortError'){setError('Не удалось загрузить каталог.');setStatus('error');}}},[]);
 useEffect(()=>{const controller=new AbortController();load(controller.signal,debouncedSearch);return()=>controller.abort();},[load,reload,debouncedSearch]);
 const categories=useMemo(()=>[...new Set(products.map(p=>p.category))],[products]);
 const rangeError= minPrice!==''&&Number(minPrice)<0?'Минимальная цена не может быть отрицательной.':maxPrice!==''&&Number(maxPrice)<0?'Максимальная цена не может быть отрицательной.':minPrice!==''&&maxPrice!==''&&Number(minPrice)>Number(maxPrice)?'Цена «от» не может быть больше цены «до».':'';
 // Контрольный вопрос 1: живой поиск запускает новый запрос после debounce; каждый запрос получает AbortSignal.
 // Cleanup useEffect вызывает abort() для предыдущего запроса, чтобы его устаревший ответ не обновил каталог.
 const filtered=useMemo(()=>products.filter(p=>(category==='Все'||p.category===category)&&(!minPrice||p.price>=Number(minPrice))&&(!maxPrice||p.price<=Number(maxPrice))&&(!onlyStock||p.inStock)),[products,debouncedSearch,category,minPrice,maxPrice,onlyStock]);
 return <div className="container"><section className={styles.hero}><div><span className={styles.eyebrow}>PETAL & PINK · МАГАЗИН ДЛЯ ТЕБЯ</span><h1>Маленькие радости.<br/><em>Каждый день.</em></h1><p>Красивые и полезные находки, которые добавляют немного нежности в обычный день.</p><a className={styles.heroLink} href="#catalog">Смотреть каталог <span>↓</span></a></div><div className={styles.heroArt}><div className={styles.artCircle}></div><div className={styles.artCard}>P<span>♡</span><small>LOVE<br/>YOURSELF</small></div><div className={styles.artTag}>MADE<br/>WITH LOVE</div></div></section><section id="catalog" className={styles.catalog}><div className={styles.heading}><div><span className={styles.eyebrow}>НАША ПОДБОРКА</span><h2 className="section-title">Каталог товаров</h2></div><span className="muted">{filtered.length} товаров</span></div><FilterBar {...{search,setSearch,category,setCategory,minPrice,setMinPrice,maxPrice,setMaxPrice,onlyStock,setOnlyStock,categories,rangeError}}/>{status==='loading'&&<Loading/>}{status==='error'&&<ErrorState message={error} onRetry={()=>setReload(x=>x+1)}/>}{status==='success'&&!rangeError&&(filtered.length?<div className={styles.grid}>{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<EmptyState/>)}{rangeError&&<EmptyState/>}</section></div>
}
