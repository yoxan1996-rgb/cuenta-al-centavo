const test=require('node:test')
const assert=require('node:assert/strict')
const {splitBill,distribute}=require('./core')
test('un centavo entre tres personas',()=>assert.deepEqual(distribute(1,[1,1,1]),[1,0,0]))
test('descuenta antes de calcular propina',()=>{
  const bill=splitBill('A,B','pan; 10,00; A\nagua; 5; *','5','10')
  assert.equal(bill.total,1100)
  assert.equal(bill.people.reduce((s,p)=>s+p.total,0),1100)
})
test('solo paga quien participa',()=>assert.equal(splitBill('A,B','pan; 4; B','0','20').people[0].total,0))
test('no se pierden centavos en 500 repartos',()=>{
  for(let n=0;n<500;n++)assert.equal(distribute(n,[3,7,11,0,31]).reduce((x,y)=>x+y),n)
})
test('evita duplicados y nombres inexistentes',()=>{
  for(const s of ['A,a','X'])assert.throws(()=>splitBill('A,B','pan; 5; '+s,'0','0'))
})
test('descuento completo',()=>assert.equal(splitBill('A','pan; 5; A','5','10').total,0))
