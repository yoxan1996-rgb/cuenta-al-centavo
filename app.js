'use strict'
const $=id=>document.getElementById(id)
const out=$('out')
function add(parent,tag,text,cls=''){
  const el=document.createElement(tag)
  el.textContent=text
  el.className=cls
  parent.append(el)
  return el
}
function reset(){
  out.replaceChildren()
  $('error').textContent=''
  $('copy').hidden=true
  $('copy').textContent='Copiar resumen'
}
$('copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText(out.innerText)
    $('copy').textContent='Copiado'
  }catch{
    const range=document.createRange()
    range.selectNodeContents(out)
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    $('copy').textContent='Seleccionado · Ctrl/Cmd + C'
  }
}
const money=n=>'$'+(n/100).toFixed(2)
function refresh(){
  reset()
  try{
    const bill=splitBill(...['people','items','discount','tip'].map(id=>$(id).value))
    add(out,'strong',money(bill.total))
    add(out,'p','Subtotal '+money(bill.gross)+' · Descuento '+money(bill.off)+' · Propina '+money(bill.extra),'muted')
    for(const p of bill.people){
      const card=add(out,'div','','item')
      const line=add(card,'div','','line')
      add(line,'b',p.name)
      add(line,'b',money(p.total))
      add(card,'small',money(p.subtotal)+' − '+money(p.discount)+' + '+money(p.tip))
    }
    add(out,'p','La propina se calcula después del descuento. Los centavos sobrantes se asignan por mayor residuo.','muted')
    $('copy').hidden=false
  }catch(e){$('error').textContent=e.message}
}
$('go').onclick=refresh
$('clear').onclick=()=>{
  for(const id of ['people','items','discount','tip'])$(id).value=''
  reset()
  $('people').focus()
}
document.querySelector('section').oninput=reset
refresh()
