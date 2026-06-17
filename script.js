
let dados=[];
fetch('resultados.csv')
.then(r=>r.text())
.then(t=>{
 const linhas=t.trim().split(/\r?\n/);
 const cab=linhas.shift().split(',');
 dados=linhas.map(l=>{
   const c=l.split(',');
   let o={}; cab.forEach((h,i)=>o[h]=c[i]); return o;
 });
 render(dados);
});

function render(lista){
 const tb=document.querySelector('tbody');
 tb.innerHTML='';
 lista.forEach(r=>{
 tb.innerHTML+=`<tr>
 <td>${r.coloc}</td>
 <td>${r.numero}</td>
 <td>${r.atleta}</td>
 <td>${r.equipe}</td>
 <td>${r.liquido}</td>
 <td>${r.bruto}</td>
 </tr>`;
 });
}
document.getElementById('pesquisa').addEventListener('input',e=>{
 const q=e.target.value.toLowerCase();
 render(dados.filter(x=>Object.values(x).join(' ').toLowerCase().includes(q)));
});
