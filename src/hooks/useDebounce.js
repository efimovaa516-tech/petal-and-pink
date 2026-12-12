import {useEffect,useState} from 'react';
// Контрольный вопрос 2: useDebounce откладывает обновление значения на 300 мс.
// clearTimeout отменяет предыдущий таймер, если пользователь продолжает печатать.
export default function useDebounce(value,delay=300){
 const [debounced,setDebounced]=useState(value);
 useEffect(()=>{const timer=setTimeout(()=>setDebounced(value),delay);return()=>clearTimeout(timer);},[value,delay]);
 return debounced;
}
