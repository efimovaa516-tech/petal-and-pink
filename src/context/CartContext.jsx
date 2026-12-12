import {createContext,useContext,useEffect,useMemo,useState} from 'react';
const CartContext=createContext(null);
const STORAGE_KEY='north-shop-cart-v1';
function loadCart(){
 // Контрольный вопрос 3: ленивая инициализация — чтение localStorage выполняется только при первом рендере.
 try{const raw=localStorage.getItem(STORAGE_KEY);const parsed=raw?JSON.parse(raw):[];return Array.isArray(parsed)?parsed:[];}
 catch(error){console.warn('Не удалось прочитать корзину:',error);return [];}
}
export function CartProvider({children}){
 const [items,setItems]=useState(()=>loadCart());
 useEffect(()=>{try{localStorage.setItem(STORAGE_KEY,JSON.stringify(items));}catch(error){console.warn('Не удалось сохранить корзину:',error);}},[items]);
 const addItem=(product)=>setItems(current=>{const found=current.find(x=>x.productId===product.id);return found?current.map(x=>x.productId===product.id?{...x,quantity:x.quantity+1}:x):[...current,{productId:product.id,title:product.title,price:product.price,image:product.image,quantity:1}];});
 const changeQuantity=(id,delta)=>setItems(current=>current.map(x=>x.productId===id?{...x,quantity:Math.max(1,x.quantity+delta)}:x));
 const removeItem=id=>setItems(current=>current.filter(x=>x.productId!==id));
 const clearCart=()=>setItems([]);
 const value=useMemo(()=>({items,addItem,changeQuantity,removeItem,clearCart,count:items.reduce((sum,x)=>sum+x.quantity,0)}),[items]);
 // Контрольный вопрос 4: Context API даёт страницам общий доступ к корзине без передачи props через каждый уровень.
 return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart(){const value=useContext(CartContext);if(!value)throw new Error('useCart должен использоваться внутри CartProvider');return value;}
