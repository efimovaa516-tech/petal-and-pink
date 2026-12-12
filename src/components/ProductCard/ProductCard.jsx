import {Link} from 'react-router-dom';
import {formatPrice} from '../../utils/calculations';
import {useCart} from '../../context/CartContext';
import styles from './ProductCard.module.css';
export default function ProductCard({product}){const {addItem}=useCart();return <article className={styles.card}><Link to={`/product/${product.id}`} className={styles.imageWrap}><img src={product.image} alt={product.title} onError={e=>{e.currentTarget.src='/placeholder.svg';}}/><span className={styles.rating}>★ {product.rating}</span></Link><div className={styles.body}><span className={styles.category}>{product.category}</span><Link to={`/product/${product.id}`}><h3>{product.title}</h3></Link><div className={styles.bottom}><strong>{formatPrice(product.price)}</strong><button className="btn" disabled={!product.inStock} onClick={()=>addItem(product)}>{product.inStock?'В корзину':'Нет в наличии'}</button></div></div></article>}
