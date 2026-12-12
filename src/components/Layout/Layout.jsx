import {NavLink,Outlet} from 'react-router-dom';
import {useCart} from '../../context/CartContext';
import styles from './Layout.module.css';
export default function Layout(){const {count}=useCart();return <div className={styles.layout}><header className={styles.header}><div className="container"><NavLink to="/" className={styles.logo}><span className={styles.logoMark}>P</span> petal<span>& pink</span></NavLink><nav className={styles.nav}><NavLink to="/">Каталог</NavLink><NavLink to="/cart" className={styles.cartLink}>Корзина <b>{count}</b></NavLink></nav></div></header><main><Outlet/></main><footer className={styles.footer}><div className="container">© 2026 Petal & Pink · Интернет-магазин</div></footer></div>}
