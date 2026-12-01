(()=>{
const S=window.SDG,$=i=>document.getElementById(i),D=S.D,M=S.M;
const G={1:'No poverty',2:'Zero hunger',3:'Good health and well-being',4:'Quality education',5:'Gender equality',6:'Clean water and sanitation',7:'Affordable and clean energy',8:'Decent work and economic growth',9:'Industry, innovation and infrastructure',10:'Reduced inequalities',11:'Sustainable cities and communities',12:'Responsible consumption and production',13:'Climate action',14:'Life below water',15:'Life on land',16:'Peace, justice and strong institutions',17:'Partnerships for the goals'};
const DW='https://dewan.selangor.gov.my/question/';
const SRC={murn:['DOSM, SDG Indicators Selangor 2023, Table 11 (MURNInets)','https://storage.dosm.gov.my/sdg/sdg_2023_selangor.pdf'],sdg:['DOSM, SDG Indicators Selangor 2023','https://storage.dosm.gov.my/sdg/sdg_2023_selangor.pdf'],dewan64:['State Assembly, question 64, April 2026','https://dewan.selangor.gov.my/wp-content/uploads/2026/05/no-64-b.pdf'],est:['Our estimate from question 64 and DOSM Table 11','#method'],hies:['DOSM household income survey, open data','https://storage.dosm.gov.my/hies/hies_district.csv'],amen:['DOSM household amenities, open data','https://storage.dosm.gov.my/hies/hh_access_amenities.csv'],lfs:['DOSM labour force by district, open data','https://storage.dosm.gov.my/labour/lfs_district.csv'],gfw:['Global Forest Watch, Malaysia 2001 to 2020','https://gfw2-data.s3.amazonaws.com/country-pages/country_stats/download/MYS.xlsx'],crime:['Royal Malaysia Police, data.gov.my','https://storage.data.gov.my/publicsafety/crime_district.csv']};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const f=(v,dp)=>v.toLocaleString('en-MY',{minimumFractionDigits:dp,maximumFractionDigits:dp});
const fm=(m,v)=>f(v,m.dp)+(m.unit[0]==='%'?'%':'');
const RAMP=['#cde2fb','#9ec5f4','#6da7ec','#3987e5','#256abf','#184f95','#0d366b'].map(h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)));
const MINR={water:5,cook:5,net:5,mmr:5};
function col(t){t=Math.max(0,Math.min(1,t))*(RAMP.length-1);const i=Math.min(RAMP.length-2,Math.floor(t)),k=t-i;return'rgb('+RAMP[i].map((a,j)=>Math.round(a+(RAMP[i+1][j]-a)*k))+')'}
function need(m,d){const v=D.map(x=>m.v[x]),mn=Math.min(...v),mx=Math.max(...v),r=Math.max(mx-mn,MINR[m.id]||0)||1;return m.bad==='hi'?(m.v[d]-mn)/r:(mx-m.v[d])/r}
let cur=M.find(m=>m.id==='reckg'),goal=12,sel=null;
const map=L.map('map',{zoomSnap:.25,minZoom:7.5,maxZoom:17,scrollWheelZoom:false});
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
const LP={'Sabak Bernam':[3.72,101.03],'Hulu Selangor':[3.56,101.62],'Kuala Selangor':[3.36,101.32],'Gombak':[3.28,101.67],'Klang':[3.06,101.36],'Petaling':[3.1,101.55],'Hulu Langat':[3.05,101.84],'Kuala Langat':[2.82,101.5],'Sepang':[2.75,101.7]};
const poly={},lab={};
D.forEach(d=>{poly[d]=L.polygon(S.geo[d].map(r=>[r]),{color:'#fff',weight:1.5,fillOpacity:.88}).addTo(map).on('click',()=>pick(d));
 lab[d]=L.tooltip({permanent:true,direction:'center',className:'dl',interactive:false}).setLatLng(LP[d]).setContent('').addTo(map)});
const all=L.featureGroup(Object.values(poly));map.fitBounds(all.getBounds(),{padding:[14,14]});
const KN={c:'Recycling centre',b:'Recycling bin or container',w:'Landfill or transfer station'},SN={o:'OpenStreetMap',k:'KDEB Waste Management',d:'State Assembly, November 2024'};
const pg=L.layerGroup();S.pts.forEach(p=>L.marker([p[3],p[4]],{icon:L.divIcon({className:'',html:'<div class="pt '+p[0]+'"></div>',iconSize:[13,13]}),title:p[1]||KN[p[0]]}).bindPopup('<b'+(p[1]?' translate="no"':'')+'>'+esc(p[1]||KN[p[0]])+'</b><p>'+KN[p[0]]+'</p><p>'+p[2]+'</p><p><span>Source:</span> '+SN[p[6]]+'</p>'+(p[5]?'<p>Position approximate</p>':'')).addTo(pg));
$('pts').onchange=()=>{$('pts').checked?pg.addTo(map):pg.remove();legend()};if(innerWidth<600)$('pts').checked=false;else pg.addTo(map);
$('goals').innerHTML=Object.keys(G).map(g=>{const has=M.some(m=>m.goal==g);return'<button type="button" data-g="'+g+'"'+(has?'':' class="none"')+' aria-label="'+g+' '+G[g]+'" title="'+G[g]+'">'+g+'</button>'}).join('');
$('goals').onclick=e=>{const b=e.target.closest('button');if(!b)return;goal=+b.dataset.g;const o=M.filter(m=>m.goal===goal);cur=goal===12?M.find(m=>m.id==='reckg'):o[0]||null;draw()};
$('ms').onchange=()=>{cur=M.find(m=>m.id===$('ms').value);goal=cur.goal;draw()};
function pick(d){sel=sel===d?null:d;draw();if(sel&&innerWidth<961)$('pf')&&$('pf').scrollIntoView({block:'start'})}
function legend(){const k=$('pts').checked?'<div class="k">'+Object.keys(KN).map(x=>'<span><i class="pt '+x+'"></i><span>'+KN[x]+'</span></span>').join('')+'</div>':'';
 if(!cur){$('lg').innerHTML='<span>No district figures</span>'+k;return}
 const v=D.map(d=>cur.v[d]),b=cur.bad==='hi'?Math.min(...v):Math.max(...v),w=cur.bad==='hi'?Math.max(...v):Math.min(...v);
 $('lg').innerHTML='<span>Darker needs more attention</span><div class="g"></div><div class="e"><span>'+fm(cur,b)+'</span><span>'+fm(cur,w)+'</span></div>'+k}
function draw(){
 document.querySelectorAll('#goals button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g==goal));
 $('gname').innerHTML='<span>'+G[goal]+'</span>';
 $('ms').innerHTML=(cur?'':'<option value="" selected>No district data</option>')+Object.keys(G).filter(g=>M.some(m=>m.goal==g)).map(g=>'<optgroup label="SDG '+g+'">'+M.filter(m=>m.goal==g).map(m=>'<option value="'+m.id+'"'+(m===cur?' selected':'')+'>'+m.name+'</option>').join('')+'</optgroup>').join('');
 D.forEach(d=>{poly[d].setStyle({fillColor:cur?col(need(cur,d)):'#d7d6e4',color:sel===d?'#f97316':'#fff',weight:sel===d?4:1.5});lab[d].setContent('<span class="'+(cur&&need(cur,d)>.48?'w':'')+'"><span translate="no">'+d+'</span>'+(cur?'<b>'+fm(cur,cur.v[d])+'</b>':'')+'</span>')});if(sel)poly[sel].bringToFront();
 legend();panel()}
function panel(){let h='';
 if(!cur){const q=GM.filter(x=>x[2].split('.')[0]==goal);h='<h3>No district figures found for this goal</h3><p class="cap">What we would ask for first:</p>'+(q.length?q.map(x=>'<p><b>'+x[0]+'</b></p><p class="cap">'+x[1]+'</p>').join(''):'')}
 else{const o=[...D].sort((a,b)=>need(cur,b)-need(cur,a)),mx=Math.max(...D.map(d=>cur.v[d]),cur.state);
 h='<h3>'+cur.name+'</h3><p class="cap"><span>'+cur.unit+'</span>, <span>'+cur.year+'</span> · <span>SDG '+cur.ind+'</span> · <a href="'+SRC[cur.src][1]+'"'+(cur.src==='est'?'':' target="_blank" rel="noopener"')+'>'+SRC[cur.src][0]+'</a></p>'+o.map(d=>'<button type="button" class="rk" data-d="'+d+'" aria-pressed="'+(sel===d)+'"><span translate="no">'+d+'</span><div class="trk"><i style="width:'+cur.v[d]/mx*100+'%"></i><u style="left:calc('+cur.state/mx*100+'% - 1px)"></u></div><em>'+fm(cur,cur.v[d])+'</em></button>').join('')+'<p class="note"><span style="display:inline-block;width:2px;height:12px;background:var(--pink);vertical-align:-1px;margin-right:6px"></span><span>Selangor</span> <b>'+fm(cur,cur.state)+'</b></p>'+(cur.note?'<p class="note">'+cur.note+'</p>':'')}
 if(sel){h+='<div class="pf" id="pf"><div class="hd"><h3 translate="no">'+sel+'</h3><button type="button" class="x">Close</button></div><table><thead><tr><th>Measure</th><th class="n">District</th><th class="n">Selangor</th><th>Compared</th></tr></thead><tbody>'+M.map(m=>{const diff=m.v[sel]-m.state,eq=Math.abs(diff)<.5*10**-m.dp,ok=m.bad==='hi'?diff<0:diff>0;return'<tr><td><span>'+m.name+'</span>, <span>'+m.year+'</span></td><td class="n">'+fm(m,m.v[sel])+'</td><td class="n">'+fm(m,m.state)+'</td><td><span class="st '+(eq?'e':ok?'a':'z')+'">'+(eq?'= <span>Same</span>':ok?'▲ <span>Ahead</span>':'▼ <span>Behind</span>')+'</span></td></tr>'}).join('')+'</tbody></table><p class="note"><span>Registered e-waste collection points named by place, 2024:</span> <b>'+S.ew[sel]+'</b></p></div>'}
 $('panel').innerHTML=h;const x=$('panel').querySelector('.x');if(x)x.onclick=()=>pick(sel)}
$('panel').addEventListener('click',e=>{const b=e.target.closest('.rk');if(b)pick(b.dataset.d)});
/* councils */
const cs=[...S.C].sort((a,b)=>b.t25-a.t25),cm=Math.max(...cs.map(c=>Math.max(c.t25,c.t24))),est=c=>c.t25/(c.t25+c.mc[2])*100;
$('cb').innerHTML=cs.map(c=>'<div class="cb" data-tip="'+c.name+'|'+f(c.t24,0)+'|'+f(c.t25,0)+'"><b translate="no">'+c.name+'</b><div class="p"><i style="width:'+c.t24/cm*100+'%"></i><i style="width:'+c.t25/cm*100+'%"></i></div><em>'+f(c.t25,0)+'<small><span>from</span> '+f(c.t24,0)+'</small></em></div>').join('');
$('ct').innerHTML=cs.map(c=>'<tr><td><b translate="no">'+c.name+'</b></td><td class="n">'+f(c.q26,0)+'</td><td class="n">'+f(est(c),1)+'%</td><td class="n">'+f(c.mr[2]/c.mc[2]*100,1)+'%</td></tr>').join('');
const tip=$('tip');$('cb').onmousemove=e=>{const r=e.target.closest('.cb');if(!r){tip.style.display='none';return}const[a,b,c]=r.dataset.tip.split('|');tip.innerHTML='<b translate="no">'+a+'</b>2024: '+b+' t<br>2025: '+c+' t';tip.style.display='block';tip.style.left=Math.min(e.clientX+14,innerWidth-190)+'px';tip.style.top=e.clientY+14+'px'};$('cb').onmouseleave=()=>tip.style.display='none';
/* gap */
const R={},W={};D.forEach(d=>{R[d]=0;W[d]=0});S.C.forEach(c=>{R[c.d]+=c.t25;W[c.d]+=c.t25+c.mc[2]});
function gap(){const t=+$('tg').value/100;$('tgo').textContent=Math.round(t*100)+'%';let X=0,P=0,rr=0,ww=0;const rows=D.map(d=>{const x=Math.max(0,t*W[d]-R[d]);X+=x;P+=S.pop[d];rr+=R[d];ww+=W[d];return[d,R[d]/W[d]*100,x,x*1000/S.pop[d]/52]}).sort((a,b)=>b[2]-a[2]);
 $('gt').innerHTML=rows.concat([['Selangor',rr/ww*100,X,X*1000/P/52]]).map((r,i)=>'<tr'+(i===rows.length?' style="font-weight:800"':'')+'><td translate="no">'+r[0]+'</td><td class="n">'+f(r[1],1)+'%</td><td class="n">'+f(r[2],0)+'</td><td class="n">'+f(r[3],2)+'</td></tr>').join('')}
$('tg').oninput=gap;gap();
/* metrics: name, how, sdg, today, target, status */
const T={1:['t1','Published'],2:['t2','Published, conflicting'],3:['t3','Not published']};
const PM=[
['Recycling rate','Recycled tonnes ÷ (recycled + landfilled + burned for energy), by weighbridge. One formula for all 12 councils.','11.6.1','7.84% (2025)','20% in 2026, 30% by 2035',2],
['Recyclables per person','Recycled tonnes ÷ residents, per year.','12.5.1','25.1 kg (2025)','78 kg by 2035 (proposed, equals 30%)',1],
['Waste collected for disposal per person','Tonnes landfilled or burned ÷ residents ÷ days.','12.5.1','0.83 kg a day (first quarter of 2026)','0.65 kg a day (proposed)',1],
['Door-to-door coverage','Homes on a SELKitar round ÷ all occupied homes.','11.6.1','207,774 or 421,517 homes','80% of landed homes (proposed)',2],
['Strata coverage','Strata homes with a collection point ÷ all strata homes.','11.6.1','Not published','50% by 2028 (proposed)',3],
['Participation rate','Homes setting out recyclables at least once in four weeks ÷ homes covered, from truck logs.','12.5.1','Not published','60% (proposed)',3],
['Yield per covered home','SELKitar kg ÷ homes covered, per month.','12.5.1','0.14 kg or 1.6 kg','8 kg (proposed)',2],
['Contamination rate','Rejected kg ÷ kg collected, at the sorting centre.','12.5.1','Not published','Under 10% (proposed)',3],
['Cost per tonne recovered','Programme spending ÷ tonnes collected.','12.5.1','RM570 or RM12,795','Set after one year of clean data',2],
['Drop-off access','Residents within 2 km of a recycling point ÷ all residents.','11.6.1','347 facilities, no location list','90% urban, 60% rural (proposed)',3],
['E-waste per person','Household e-waste kg ÷ residents, per year.','12.4.2','27.2 tonnes collected by end 2025','0.5 kg (proposed)',1],
['Food waste diverted','Tonnes composted or digested, by council.','12.3.1','Not published','10% of collected waste by 2030 (proposed)',3]];
const GM=[
['Child stunting','Children under 5 below −2 SD height for age, from clinic records, by district.','2.2.1','State figure only','Ministry of Health',3],
['Fixed broadband coverage','Premises passed by fibre ÷ all premises, by district.','9.c.1','No district table found','MCMC',3],
['People affected by floods','People registered at relief centres per 100,000 residents, per year.','13.1.1','1,382 in Selangor (2023)','Welfare Department and NADMA',3],
['Low-carbon council plans','Councils with a published emissions inventory ÷ 12.','13.2.2','No district table found','Councils and SCAC',3],
['River water quality','River monitoring stations rated clean ÷ all stations, by district.','6.3.2','No district table found','Department of Environment and LUAS',3],
['Mangrove area','Hectares of mangrove in Sabak Bernam, Kuala Selangor, Klang, Kuala Langat and Sepang, per year.','14.5.1','No district table found','Selangor Forestry Department',3],
['Plastic caught in rivers','Tonnes removed by river traps, by catchment.','14.1.1','No district table found','LUAS and SMG',3]];
const H=['Metric','How to calculate it','SDG','Today','Target','Data status'];
const row=(r,h5)=>'<tr>'+['<span>'+r[0]+'</span>','<span>'+r[1]+'</span>',r[2],'<span>'+r[3]+'</span>','<span>'+r[4]+'</span>','<span class="tag '+T[r[5]][0]+'">'+T[r[5]][1]+'</span>'].map((c,i)=>'<td data-h="'+(i===4?h5:H[i])+'">'+c+'</td>').join('')+'</tr>';
$('pm').innerHTML=PM.map(r=>row(r,'Target')).join('');$('gm').innerHTML=GM.map(r=>row(r,'Who holds it')).join('');
/* sources */
const SL=[['DOSM, SDG Indicators Selangor 2023','https://storage.dosm.gov.my/sdg/sdg_2023_selangor.pdf'],['DOSM household income survey, open data','https://storage.dosm.gov.my/hies/hies_district.csv'],['DOSM labour force by district, open data','https://storage.dosm.gov.my/labour/lfs_district.csv'],['DOSM household amenities, open data','https://storage.dosm.gov.my/hies/hh_access_amenities.csv'],['DOSM population by district, open data','https://storage.dosm.gov.my/population/population_district.csv'],['Royal Malaysia Police, data.gov.my','https://storage.data.gov.my/publicsafety/crime_district.csv'],['Global Forest Watch, Malaysia 2001 to 2020','https://gfw2-data.s3.amazonaws.com/country-pages/country_stats/download/MYS.xlsx'],
['State Assembly: recyclables by council, April 2026',DW+'kitar-semula-10/'],['State Assembly: waste per day and 7.84% rate, April 2026',DW+'pengurusan-sampah-dan-kitar-semula/'],['State Assembly: SELKitar 295,984 kg, April 2026',DW+'program-selkitar-2/'],['State Assembly: SELKitar 6,647,248 kg and RM3.787 million, April 2026',DW+'program-selkitar-3/'],['State Assembly: 15% rate and 20% target for 2026, November 2025',DW+'pengurusan-sisa-pepejal-kitar-semula/'],['State Assembly: 2024 tonnes and 10.21% rate, July 2025',DW+'pengurusan-sisa-pepejal-45/'],['State Assembly: Petaling Jaya waste collected, April 2026',DW+'kutipan-sampah-9/'],['State Assembly: 2022 recycling weights, March 2023',DW+'pengasingan-sampah-dan-kitar-semula/'],['State Assembly: 347 facilities',DW+'pelan-induk-sisa-pepejal-dan-pembersihan-awam/'],['State Assembly: recycling centres in Petaling Jaya, November 2024',DW+'pusat-kitar-semula-dan-pusat-pengumpulan-e-waste/'],['State Assembly: registered e-waste points, 2024',DW+'e-waste/'],['KDEB Waste Management recycling centres','https://www.kdebwm.com/our-services/circular-economy-and-recycling-initiatives/'],['The Star: e-waste 27.2 tonnes, 9 February 2026','https://www.thestar.com.my/metro/metro-news/2026/02/09/sgor-waste-recovery-rises-despite-low-personal-impact'],['OpenStreetMap contributors','https://www.openstreetmap.org/copyright']];
$('src').innerHTML=SL.map(s=>'<li><a href="'+s[1]+'" target="_blank" rel="noopener">'+s[0]+'</a></li>').join('');
draw();
})();
