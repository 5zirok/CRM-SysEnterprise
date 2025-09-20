import { useState } from 'react';

export default function Home() {
  const [code, setCode] = useState('');
  const [lines, setLines] = useState<any[]>([]);
  const [sum, setSum] = useState(0);

  const addLine = () => {
    if(!code) return;
    const item = { sku: code, name: code, qty: 1, price: 100 };
    setLines([...lines, item]);
    setSum(sum + item.price);
    setCode('');
  };

  const submitSale = async () => {
    const res = await fetch(process.env.NEXT_PUBLIC_API_BASE + '/api/pos/sale', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ lines, totals: { sum } })
    });
    const data = await res.json();
    alert('Чек: ' + (data.receiptId || 'ошибка'));
    setLines([]); setSum(0);
  };

  return (
    <main style={{maxWidth: 720, margin:'40px auto', fontFamily: 'sans-serif'}}>
      <h1>POS (SSR Starter)</h1>
      <form onSubmit={(e)=>{e.preventDefault(); addLine();}}>
        <input autoFocus value={code} onChange={e=>setCode(e.target.value)} placeholder="Сканируйте штрих-код" />
        <button type="submit">Добавить</button>
      </form>
      <ul>
        {lines.map((l, i)=>(<li key={i}>{l.sku} — {l.price} ₴</li>))}
      </ul>
      <div style={{marginTop: 16}}>Итого: <b>{sum} ₴</b></div>
      <button onClick={submitSale} disabled={!lines.length}>Оплатить</button>
    </main>
  );
}