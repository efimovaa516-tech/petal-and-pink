export function Loading(){return <div className="muted" style={{padding:'50px 10px',textAlign:'center'}}>Загружаем каталог…</div>}
export function ErrorState({message,onRetry}){return <div style={{padding:40,textAlign:'center'}}><p role="alert">{message}</p><button className="btn" onClick={onRetry}>Повторить</button></div>}
export function EmptyState(){return <div className="muted" style={{padding:45,textAlign:'center'}}>Ничего не найдено. Попробуйте изменить фильтры.</div>}
