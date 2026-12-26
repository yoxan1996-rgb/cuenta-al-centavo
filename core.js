'use strict'
function units(value){
  const match=/^(\d{1,7})(?:[.,](\d{1,2}))?$/.exec(value.trim())
  if(!match)throw Error('Usa importes positivos con hasta dos decimales, sin separador de miles.')
  return Number(match[1])*100+Number((match[2]||'').padEnd(2,'0'))
}
// Largest remainders, with stable ties in the order of the participant list.
function distribute(total,weights){
  const sum=BigInt(weights.reduce((a,b)=>a+b,0))
  if(!sum)return weights.map(()=>0)
  const rows=weights.map((w,i)=>{
    const product=BigInt(total)*BigInt(w)
    return {i,n:Number(product/sum),rest:product%sum}
  })
  const result=rows.map(r=>r.n)
  const left=total-result.reduce((a,b)=>a+b,0)
  rows.sort((a,b)=>Number(b.rest-a.rest))
  for(const r of rows.slice(0,left))result[r.i]++
  return result
}
function splitBill(list,text,discount,tip){
  const names=list.split(',').map(x=>x.trim())
  const norm=s=>s.trim().toLowerCase()
  const ids=names.map(norm)
  if(ids.some(s=>!s||s.includes(';')||s.includes('*'))||new Set(ids).size!==ids.length||ids.length>50)
    throw Error('Escribe de 1 a 50 nombres distintos, sin * ni punto y coma.')
  const subtotal=names.map(()=>0)
  const lines=text.trim().split(/\r?\n/)
  if(lines.length>200)throw Error('Máximo de 200 consumos.')
  lines.forEach((line,i)=>{
    const cols=line.split(';').map(s=>s.trim())
    const fail=()=>{throw Error('Revisa el concepto, importe y nombres de la línea '+(i+1)+'.')}
    if(cols.length!==3||!cols[0])fail()
    const group=cols[2]==='*'?ids:cols[2].split(',').map(norm)
    if(group.some(n=>!ids.includes(n))||new Set(group).size!==group.length)fail()
    const shares=distribute(units(cols[1]),ids.map(n=>Number(group.includes(n))))
    shares.forEach((n,j)=>subtotal[j]+=n)
  })
  const gross=subtotal.reduce((a,b)=>a+b,0),off=units(discount||'0'),rate=units(tip||'0')
  if(off>gross||rate>10000)throw Error('Revisa el descuento o la propina (0 a 100%).')
  const discounts=distribute(off,subtotal)
  const net=subtotal.map((n,i)=>n-discounts[i])
  const extra=Number((BigInt(gross-off)*BigInt(rate)+5000n)/10000n)
  const tips=distribute(extra,net)
  return {total:gross-off+extra,gross,off,extra,people:names.map((name,i)=>({name,subtotal:subtotal[i],discount:discounts[i],tip:tips[i],total:net[i]+tips[i]}))}
}
if(typeof module!=='undefined')module.exports={splitBill,distribute}
