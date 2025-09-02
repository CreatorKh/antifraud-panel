import React, { useMemo, useState } from "react";

// ==============================================
// Bank Anti-fraud Admin – Example Site (stable)
// Dashboards + Rules + Inline Operations + Sidebar + Credit (DTI) + Reports
// + Cards in app + card-based filters + P2P from->to + employee highlight
// Plain React (no TS). Self-contained. Extended tests. ASCII-safe.
// ==============================================

// ---------------- Icons ----------------
const Icon = {
  Search: (p = {}) => (
    <svg viewBox="0 0 24 24" className={"w-5 h-5 "+(p.className||"")} fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg>
  ),
  Download: (p = {}) => (
    <svg viewBox="0 0 24 24" className={"w-5 h-5 "+(p.className||"")} fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
  ),
  Users: (p = {}) => (
    <svg viewBox="0 0 24 24" className={"w-5 h-5 "+(p.className||"")} fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  ),
  Card: (p = {}) => (
    <svg viewBox="0 0 24 24" className={"w-5 h-5 "+(p.className||"")} fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/><path d="M6 15h2"/><path d="M10 15h4"/></svg>
  ),
  Alert: (p = {}) => (
    <svg viewBox="0 0 24 24" className={"w-5 h-5 "+(p.className||"")} fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
  ),
  Settings: (p = {}) => (
    <svg viewBox="0 0 24 24" className={"w-5 h-5 "+(p.className||"")} fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c0 .67.39 1.28 1 1.51H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
  ),
  Phone: () => (<svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.11 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.88.37 1.73.72 2.53a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.55-1.27a2 2 0 0 1 2.11-.45c.8.35 1.65.6 2.53.72A2 2 0 0 1 22 16.92z"/></svg>),
  Mail: () => (<svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16v16H4z"/><path d="M22 6l-10 7L2 6"/></svg>),
  Home: () => (<svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12l9-9 9 9"/><path d="M9 21V9h6v12"/></svg>),
};

// ---------------- UI primitives ----------------
function Badge({children, color = "gray"}){
  const map = { gray:"bg-gray-100 text-gray-700", green:"bg-green-100 text-green-700", red:"bg-red-100 text-red-700", yellow:"bg-yellow-100 text-yellow-700", blue:"bg-blue-100 text-blue-700", purple:"bg-purple-100 text-purple-700" };
  return <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${map[color]||map.gray}`}>{children}</span>
}
function Card({children, className = ""}){
  return <div className={`bg-white shadow-sm rounded-2xl border border-gray-200 ${className}`}>{children}</div>
}
function SectionTitle({title, right}){
  return (
    <div className="flex items-center justify-between mb-3">
      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">{title}</h3>
      {right}
    </div>
  )
}

// ---------------- Risk Gauge ----------------
function RiskGauge({score = 0}){
  const s = Math.max(0, Math.min(100, Number(score)||0));
  const color = s < 40 ? "#16a34a" : s < 70 ? "#f59e0b" : "#dc2626";
  return (
    <div className="relative w-24 h-24" title={`Risk ${s}`}>
      <div className="absolute inset-0 rounded-full" style={{background:`conic-gradient(${color} ${s*3.6}deg,#e5e7eb 0)`}}/>
      <div className="absolute inset-1 bg-white rounded-full flex items-center justify-center border border-gray-200">
        <div className="text-center"><div className="text-lg font-bold">{s}</div><div className="text-[10px] text-gray-500">RISK</div></div>
      </div>
    </div>
  )
}

// ---------------- Small charts ----------------
function MiniBars({data = []}){
  const total = Math.max(1, data.reduce((a,b)=>a+(Number(b.value)||0),0));
  return (
    <div className="space-y-2">
      {data.map(d=> (
        <div key={d.label} className="flex items-center gap-2">
          <div className="w-24 text-xs text-gray-600">{d.label}</div>
          <div className="flex-1 h-2 rounded bg-gray-100 overflow-hidden">
            <div className="h-full bg-blue-500" style={{width: `${(Number(d.value)||0)/total*100}%`}}/>
          </div>
          <div className="w-10 text-right text-xs text-gray-600">{Number(d.value)||0}</div>
        </div>
      ))}
    </div>
  )
}

// ---------------- Helpers ----------------
function calcAge(dob){ if(!dob) return null; const d=new Date(dob); const n=new Date(); let a=n.getFullYear()-d.getFullYear(); const m=n.getMonth()-d.getMonth(); if(m<0||(m===0&&n.getDate()<d.getDate())) a--; return a; }
function riskCategory(score){ const s=Number(score)||0; if(s>=70) return {label:'Высокий', color:'red'}; if(s>=40) return {label:'Средний', color:'yellow'}; return {label:'Низкий', color:'green'}; }

// New op shape: support cards and P2P from->to + employee flags
function makeOps(){
  const now=new Date();
  const types=['P2P','Purchase','CashOut','TopUp'];
  const channels=['Web','Mobile','ATM','POS'];
  const statuses=['Approved','Declined','Reversed','Pending'];
  const merchants=['UZPAY','MARKET24','GLOBUS','SAMARKAND MART','TASHKENT COFFEE'];
  const cards=['9860 **** **** 1234','4274 **** **** 5678','8600 **** **** 4455'];
  const arr = [];
  for(let i=0;i<100;i++){
    const d = new Date(now.getTime()-i*60*60*1000 - i*17*1000);
    const risk = Math.floor(Math.random()*100);
    const amount = Math.floor(Math.random()*900)+20;
    const type = types[i%types.length];
    const isP2P = type==='P2P';
    const fromCard = cards[i%cards.length];
    const toCard = cards[(i+1)%cards.length];
    const employeeFrom = Math.random()<0.07; // 7% from employee
    const employeeTo = Math.random()<0.07;   // 7% to employee
    arr.push({
      id:`OP-${1000+i}`,
      ts:d.toISOString().slice(0,16).replace('T',' '),
      type,
      channel: channels[i%channels.length],
      amount,
      currency: i%5===0?'USD':'UZS',
      status: statuses[i%statuses.length],
      risk,
      merchant: merchants[i%merchants.length],
      isP2P,
      fromCard: fromCard,
      toCard: isP2P? toCard : null,
      employeeFrom,
      employeeTo
    });
  }
  return arr;
}
function toCSV(rows){ if(!rows || !rows.length) return ''; const cols=Object.keys(rows[0]); const esc=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"'; const head=cols.map(esc).join(','); const body=rows.map(r=> cols.map(c=>esc(r[c])).join(',')).join('\n'); return head+'\n'+body; }
function downloadCSV(rows, filename){ const csv=toCSV(rows); const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'}); const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url); }

// ---------------- Client Header ----------------
function ClientHeader({client = {}}){
  const age = calcAge(client.dob);
  const cat = riskCategory(client.risk);
  const lastLoginTime = client.lastLogin && client.lastLogin.time ? client.lastLogin.time : '—';
  const lastLoginGeo = client.lastLogin && client.lastLogin.geo ? client.lastLogin.geo : '';
  const passSeries = client.passport && client.passport.series ? client.passport.series : '—';
  const passNum = client.passport && client.passport.number ? client.passport.number : '';
  const passIssued = client.passport && client.passport.issued ? client.passport.issued : '—';
  const passExp = client.passport && client.passport.expires ? client.passport.expires : '—';
  return (
    <Card className={`p-6 ${cat.color==='red'?'ring-2 ring-red-200':cat.color==='yellow'?'ring-2 ring-yellow-200':'ring-2 ring-green-200'}`}>
      <div className="flex items-start gap-4">
        <div className="shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-500 text-white flex items-center justify-center text-xl font-bold">{client.initials||'ID'}</div>
        <div className="min-w-0 flex-1 grid md:grid-cols-[1.5fr_1.1fr_240px] gap-4 items-start">
          <div className="min-w-0">
            <div className="text-lg font-semibold text-gray-900 truncate">{client.name||'—'} {client.vip? <Badge color="blue">VIP</Badge>: null}</div>
            <div className="text-xs text-gray-500">Тип: {client.type||'—'}</div>
            <div className="text-sm text-gray-600 mt-1">ClientID: {client.id||'—'} • Рег.: {client.registered||'—'}</div>
            <div className="text-sm text-gray-600">Возраст / ДР: {age==null?'—':age} / {client.dob||'—'}</div>
            <div className="text-sm text-gray-600">Гражданство / Страна: {client.citizenship||'—'}</div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-gray-700 text-sm">
              <span className="inline-flex items-center gap-1"><Icon.Phone/> {client.phone||'—'}</span>
              <span className="inline-flex items-center gap-1 truncate"><Icon.Mail/> <span className="truncate max-w-[200px]">{client.email||'—'}</span></span>
              <span className="inline-flex items-center gap-1 truncate"><Icon.Home/> <span className="truncate max-w-[260px]">{client.address||'—'}</span></span>
            </div>
          </div>
          <div className="text-sm text-gray-700 space-y-1 min-w-0">
            <div className="whitespace-nowrap">PINFL: <b>{client.pinfl||'—'}</b></div>
            <div className="whitespace-nowrap">Последний вход: {lastLoginTime} • {lastLoginGeo}</div>
            <div className="whitespace-nowrap">Текущий IP: <b>{client.currentIP||'—'}</b></div>
            <div className="whitespace-nowrap">Паспорт: <b>{passSeries} {passNum}</b> • Выдан: {passIssued} • До: {passExp}</div>
            <div className="whitespace-nowrap">Основной банк / PSP: <b>{client.psp||'—'}</b></div>
          </div>
          <div className="flex items-center justify-end gap-4 md:w-[240px] shrink-0 text-right leading-tight">
            <div className="text-center">
              <RiskGauge score={client.risk}/>
              <div className="text-xs mt-1">Категория: <Badge color={cat.color}>{cat.label}</Badge></div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

// ---------------- Financial profile ----------------
function FinancialProfile({summary = {}, cards = [], types = []}){
  const safe = { avgMonthly:0, count30d:0, sum30d:0, regions:[], suspicious:false, psp:'—', freq:0, usdShare:0, ...summary };
  return (
    <Card className="p-5">
      <SectionTitle title="Финансово-платежный профиль" right={<Badge color={safe.suspicious? 'yellow':'green'}>{safe.suspicious? 'Подозрительные операции':'OK'}</Badge>} />
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="space-y-2 text-sm text-gray-700">
          <div>Средний месячный оборот: <b>{Number(safe.avgMonthly).toLocaleString()} UZS</b></div>
          <div>Операций (30д): <b>{safe.count30d}</b> • Сумма: <b>{Number(safe.sum30d).toLocaleString()} UZS</b></div>
          <div>Регионы: {(safe.regions||[]).join(', ')}</div>
          <div className="mt-3">
            <div className="font-semibold text-gray-800 mb-1">Карты в приложении</div>
            <ul className="space-y-1">
              {cards.map(c=> (
                <li key={c.mask} className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
                  <span className="text-sm">{c.brand} • {c.mask} • {c.bank}</span>
                  <Badge color={c.primary? 'blue':'gray'}>{c.primary? 'Основная':'Доп.'}</Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-600 mb-2">Типы транзакций</div>
          <MiniBars data={types}/>
        </div>
        <div className="text-sm text-gray-700">
          <div className="font-semibold mb-1">Краткий summary</div>
          <ul className="list-disc pl-5 space-y-1">
            <li>Основной PSP: <b>{safe.psp}</b></li>
            <li>Частота покупок: {safe.freq} / нед.</li>
            <li>USD доля: {safe.usdShare}%</li>
          </ul>
        </div>
      </div>
    </Card>
  )
}

// ---------------- Behavioral profile ----------------
function BehavioralProfile({devices = [], logins = [], anomalies = []}){
  return (
    <Card className="p-5">
      <SectionTitle title="Поведенческий профиль" />
      <div className="grid lg:grid-cols-3 gap-6 text-sm">
        <div>
          <div className="font-semibold mb-1">IP / Входы</div>
          <ul className="space-y-1 text-gray-700">
            {logins.map((l,i)=> <li key={i} className="flex justify-between"><span>{l.time}</span><span className="text-gray-500">{l.geo} • {l.ip}</span></li>)}
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-1">Устройства</div>
          <ul className="space-y-1 text-gray-700">
            {devices.map((d,i)=> (
              <li key={i} className="flex justify-between">
                <span>{d.label}</span>
                <span>{d.suspicious? <Badge color="yellow">suspicious</Badge>: <Badge color="green">ok</Badge>}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-1">Аномалии</div>
          <ul className="space-y-1 text-gray-700">
            {anomalies.map((a,i)=> <li key={i}>• {a}</li>)}
          </ul>
        </div>
      </div>
      <div className="mt-4 h-28 bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 rounded-xl flex items-center justify-center text-xs text-gray-500">Карта входов (placeholder)</div>
    </Card>
  )
}

// ---------------- Incidents timeline ----------------
function IncidentsTimeline({items = []}){
  return (
    <Card className="p-5">
      <SectionTitle title="История инцидентов" />
      <ol className="relative border-l border-gray-200 pl-4 space-y-4">
        {items.map((it,i)=> (
          <li key={i} className="ml-2">
            <div className="absolute -left-1.5 mt-1 w-3 h-3 rounded-full bg-blue-500"/>
            <div className="text-xs text-gray-500">{it.date}</div>
            <div className="font-medium text-gray-800">{it.title}</div>
            <div className="text-sm text-gray-600">{it.desc}</div>
            {it.action && <div className="mt-1"><Badge color="yellow">{it.action}</Badge></div>}
          </li>
        ))}
      </ol>
    </Card>
  )
}

// ---------------- Actions panel ----------------
function ActionPanel(){
  return (
    <Card className="p-5">
      <SectionTitle title="Действия" />
      <div className="flex flex-wrap gap-2">
        <button className="px-3 py-2 rounded-xl bg-red-600 text-white text-sm">Заблокировать клиента</button>
        <button className="px-3 py-2 rounded-xl bg-amber-500 text-white text-sm">Запросить KYC/AML</button>
        <button className="px-3 py-2 rounded-xl bg-blue-600 text-white text-sm">Уведомить поддержку</button>
        <button className="px-3 py-2 rounded-xl border border-gray-300 text-sm">Добавить комментарий</button>
      </div>
    </Card>
  )
}

// ---------------- Operations table ----------------
function CardBadge({text, employee}){
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-xs ${employee? 'border-purple-300 bg-purple-50 text-purple-700':'border-gray-200 bg-gray-50 text-gray-700'}`}>
      <span className="font-mono">{text}</span>
      {employee? <Badge color="purple">EMP</Badge>: null}
    </span>
  )
}

function OperationsTable({rows = []}){
  return (
    <Card className="p-4 overflow-auto">
      <table className="min-w-full text-sm text-left">
        <thead className="bg-gray-50 text-xs text-gray-500">
          <tr>
            <th className="px-3 py-2">Время</th>
            <th className="px-3 py-2">ID</th>
            <th className="px-3 py-2">Тип</th>
            <th className="px-3 py-2">Канал</th>
            <th className="px-3 py-2">Карты</th>
            <th className="px-3 py-2 text-right">Сумма</th>
            <th className="px-3 py-2">Статус</th>
            <th className="px-3 py-2">Риск</th>
            <th className="px-3 py-2">Мерчант</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {rows.map(op=> (
            <tr key={op.id} className="hover:bg-blue-50">
              <td className="px-3 py-2 font-mono text-xs whitespace-nowrap">{op.ts}</td>
              <td className="px-3 py-2 font-mono text-xs">{op.id}</td>
              <td className="px-3 py-2">{op.type}</td>
              <td className="px-3 py-2">{op.channel}</td>
              <td className="px-3 py-2">
                {op.isP2P ? (
                  <div className="flex items-center gap-1 flex-wrap">
                    <CardBadge text={op.fromCard} employee={op.employeeFrom}/>
                    <span className="text-gray-400">→</span>
                    <CardBadge text={op.toCard} employee={op.employeeTo}/>
                  </div>
                ) : (
                  <CardBadge text={op.fromCard} employee={op.employeeFrom}/>
                )}
              </td>
              <td className="px-3 py-2 text-right font-mono">{Number(op.amount).toLocaleString()} {op.currency}</td>
              <td className="px-3 py-2">{op.status}</td>
              <td className="px-3 py-2"><Badge color={op.risk>=70?'red':op.risk>=40?'yellow':'green'}>{op.risk}</Badge></td>
              <td className="px-3 py-2">{op.merchant}</td>
            </tr>
          ))}
          {!rows.length && (
            <tr><td className="px-3 py-4 text-center text-gray-500" colSpan={9}>Нет данных</td></tr>
          )}
        </tbody>
      </table>
    </Card>
  )
}

// ---------------- Filters ----------------
function Filters({onlyHigh, setOnlyHigh, type, setType, status, setStatus, card, setCard, onlyP2P, setOnlyP2P, onlyEmployee, setOnlyEmployee, cardOptions = []}){
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <label className="inline-flex items-center gap-2 text-sm text-gray-700 bg-gray-100 rounded-xl px-3 py-1">
        <input type="checkbox" checked={!!onlyHigh} onChange={e=>setOnlyHigh(e.target.checked)}/>
        High risk
      </label>
      <label className="inline-flex items-center gap-2 text-sm text-gray-700 bg-gray-100 rounded-xl px-3 py-1">
        <input type="checkbox" checked={!!onlyP2P} onChange={e=>setOnlyP2P(e.target.checked)}/>
        Только P2P
      </label>
      <label className="inline-flex items-center gap-2 text-sm text-gray-700 bg-gray-100 rounded-xl px-3 py-1">
        <input type="checkbox" checked={!!onlyEmployee} onChange={e=>setOnlyEmployee(e.target.checked)}/>
        Сотрудники банка
      </label>
      <select value={type} onChange={e=>setType(e.target.value)} className="text-sm border border-gray-300 rounded-xl px-2 py-1">
        <option value="">Тип</option>
        <option>P2P</option>
        <option>Purchase</option>
        <option>CashOut</option>
        <option>TopUp</option>
      </select>
      <select value={status} onChange={e=>setStatus(e.target.value)} className="text-sm border border-gray-300 rounded-xl px-2 py-1">
        <option value="">Статус</option>
        <option>Approved</option>
        <option>Declined</option>
        <option>Reversed</option>
        <option>Pending</option>
      </select>
      <select value={card} onChange={e=>setCard(e.target.value)} className="text-sm border border-gray-300 rounded-xl px-2 py-1">
        <option value="">Карта: все</option>
        {cardOptions.map(c=> <option key={c} value={c}>{c}</option>)}
      </select>
      <button onClick={()=>{setType(''); setStatus(''); setOnlyHigh(false); setCard(''); setOnlyP2P(false); setOnlyEmployee(false);}} className="text-sm px-3 py-1 rounded-xl border border-gray-300 hover:bg-gray-100">Сброс</button>
    </div>
  )
}

// ---------------- Credit helpers + profile ----------------
function calcDTI(incomeUZS = 0, liabilitiesUZS = 0){ const inc=Math.max(0,Number(incomeUZS)||0); const liab=Math.max(0,Number(liabilitiesUZS)||0); if(!inc) return 0; return +(liab/inc).toFixed(2); }
function creditDecision(props){
  const bureauScore = props && props.bureauScore ? props.bureauScore : 0;
  const dti = props && props.dti ? props.dti : 0;
  const risk = props && props.risk ? props.risk : 0;
  const reasons=[]; if(dti>0.6) reasons.push('Высокий DTI'); if(bureauScore<550) reasons.push('Низкий скоринг бюро'); if(risk>=80) reasons.push('Высокий антифрод-риск');
  let label='Предварительно одобрить', color='green'; if(reasons.length){label='Ручная проверка'; color='yellow';} if(dti>0.8||bureauScore<450||risk>=90){label='Отказать'; color='red';}
  return {label,color,reasons};
}
function CreditProfile({credit = {}, risk = 0}){
  const safe={score:0, limit:0, activeLoans:0, overdue:false, history:[], employment:'—', incomeUZS:0, liabilitiesUZS:0, bureauScore:0, ...credit};
  const dti = calcDTI(safe.incomeUZS, safe.liabilitiesUZS);
  const decision = creditDecision({bureauScore: (safe.bureauScore||safe.score), dti: dti, risk: risk});
  return (
    <Card className="p-5">
      <SectionTitle title="Кредитный профиль" right={<div className="flex items-center gap-2"><span className="text-sm">Решение:</span><Badge color={decision.color}>{decision.label}</Badge></div>} />
      <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-700">
        <div className="space-y-1">
          <div>Занятость: <b>{safe.employment}</b></div>
          <div>Доход / мес: <b>{Number(safe.incomeUZS).toLocaleString()} UZS</b></div>
          <div>Обязательства / мес: <b>{Number(safe.liabilitiesUZS).toLocaleString()} UZS</b></div>
          <div className="flex items-center gap-2"><span>DTI:</span> <b>{(dti*100).toFixed(0)}%</b>
            <div className="flex-1 h-2 rounded bg-gray-100 overflow-hidden max-w-[160px]"><div className="h-full" style={{width:`${Math.min(100, dti*100)}%`, background: dti<0.4?'#16a34a': dti<0.6?'#f59e0b':'#dc2626'}}></div></div>
          </div>
          <div>Скоринг бюро: <b>{safe.bureauScore || safe.score}</b></div>
        </div>
        <div className="space-y-1">
          <div>Кредитный лимит: <b>{Number(safe.limit).toLocaleString()} UZS</b></div>
          <div>Активные кредиты: <b>{safe.activeLoans}</b></div>
          <div>Статус: {safe.overdue? <Badge color="red">Просрочка</Badge>:<Badge color="green">Норма</Badge>}</div>
          <div className="text-xs text-gray-600 mt-2">Антифрод: если DTI ≥ 60% и Risk ≥ 70, эскалация.</div>
        </div>
        <div>
          <div className="font-semibold mb-1">История кредитов</div>
          <ul className="list-disc pl-5 space-y-1">
            {safe.history.map((h,i)=>(<li key={i}>{h.date} • {h.product} • {Number(h.amount||0).toLocaleString()} UZS • {h.status}</li>))}
            {!safe.history.length && <li>Нет данных</li>}
          </ul>
        </div>
      </div>
    </Card>
  )
}

// ---------------- Reports (upgraded) ----------------
function ReportsPanelX({rows = [], credit = {}, clientRisk = 0}){
  const total = rows.reduce((a,b)=>a + (Number(b.amount)||0),0);
  const high = rows.filter(r=>Number(r.risk)>=70).length;
  const declined = rows.filter(r=>r.status==='Declined').length;
  const usdShare = Math.round((rows.filter(r=>r.currency==='USD').length/Math.max(1,rows.length))*100);

  const safe = {employment:'—', incomeUZS:0, liabilitiesUZS:0, bureauScore:0, ...credit};
  const dti = calcDTI(safe.incomeUZS, safe.liabilitiesUZS);
  const crossEscalate = (dti>0.6 && clientRisk>=70) || (safe.bureauScore<550 && clientRisk>=60);
  const dtiBand = dti<0.4? '<40%': dti<0.6? '40-60%': dti<0.8? '60-80%': '≥80%';

  const downloadOps = ()=>downloadCSV(rows,'operations.csv');
  const downloadCredit = ()=>downloadCSV([
    {metric:'employment', value:safe.employment},
    {metric:'incomeUZS', value:safe.incomeUZS},
    {metric:'liabilitiesUZS', value:safe.liabilitiesUZS},
    {metric:'DTI', value:dti},
    {metric:'bureauScore', value:safe.bureauScore},
    {metric:'clientRisk', value:clientRisk},
    {metric:'crossEscalate', value:crossEscalate}
  ], 'credit_profile.csv');

  return (
    <Card className="p-5">
      <SectionTitle title="Отчетность (сводка)" right={<div className="flex items-center gap-2"><button onClick={downloadOps} className="px-3 py-1.5 border rounded-lg text-sm">Экспорт операций CSV</button><button onClick={downloadCredit} className="px-3 py-1.5 border rounded-lg text-sm">Экспорт кредит CSV</button></div>} />
      <div className="grid md:grid-cols-6 gap-4">
        <Card className="p-4 text-center"><div className="text-xs text-gray-500">Обороты (UZS)</div><div className="text-xl font-semibold">{Math.round(total).toLocaleString()}</div></Card>
        <Card className="p-4 text-center"><div className="text-xs text-gray-500">Высокий риск ≥70</div><div className="text-xl font-semibold">{high}</div></Card>
        <Card className="p-4 text-center"><div className="text-xs text-gray-500">Отклонено</div><div className="text-xl font-semibold">{declined}</div></Card>
        <Card className="p-4 text-center"><div className="text-xs text-gray-500">USD доля</div><div className="text-xl font-semibold">{usdShare}%</div></Card>
        <Card className="p-4 text-center"><div className="text-xs text-gray-500">DTI</div><div className="text-xl font-semibold">{(dti*100).toFixed(0)}% <span className="text-xs text-gray-500">({dtiBand})</span></div></Card>
        <Card className="p-4 text-center"><div className="text-xs text-gray-500">Бюро скоринг</div><div className="text-xl font-semibold">{safe.bureauScore||'—'}</div></Card>
      </div>
      <div className="mt-4 grid md:grid-cols-2 gap-4">
        <Card className="p-4">
          <div className="text-sm font-semibold mb-2">Антифрод × Кредит</div>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>DTI ≥ 60% и Risk ≥ 70 — Эскалация</li>
            <li>Скоринг бюро &lt; 550 и Risk ≥ 60 — Ручная проверка</li>
          </ul>
          <div className="mt-2">Статус клиента: {crossEscalate? <Badge color="red">Эскалация</Badge> : <Badge color="green">OK</Badge>}</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm font-semibold mb-2">Распределение по типам (демо)</div>
          <MiniBars data={[
            {label:'P2P', value: rows.filter(r=>r.type==='P2P').length},
            {label:'Покупки', value: rows.filter(r=>r.type==='Purchase').length},
            {label:'Вывод', value: rows.filter(r=>r.type==='CashOut').length},
          ]}/>
        </Card>
      </div>
    </Card>
  )
}

// ---------------- Rules Config ----------------
function RulesConfig({rules = {velocity10m:4, highAmountUZS:800, riskBlock:90, geoImpossible:true, vpnDetection:true}, setRules}){
  return (
    <Card className="p-5">
      <SectionTitle title="Правила антифрода (настройки)" right={<Badge color="blue">Demo</Badge>} />
      <div className="grid md:grid-cols-2 gap-4 text-sm">
        <div className="space-y-2">
          <label className="flex items-center justify-between gap-2"><span>Velocity за 10 мин</span><input type="number" min={1} className="border rounded-lg px-2 py-1 w-24" value={rules.velocity10m} onChange={e=>setRules({...rules, velocity10m: Number(e.target.value)})}/></label>
          <label className="flex items-center justify-between gap-2"><span>High amount UZS</span><input type="number" min={0} className="border rounded-lg px-2 py-1 w-24" value={rules.highAmountUZS} onChange={e=>setRules({...rules, highAmountUZS: Number(e.target.value)})}/></label>
        </div>
        <div className="space-y-3">
          <label className="flex items-center gap-2"><input type="checkbox" checked={!!rules.geoImpossible} onChange={e=>setRules({...rules, geoImpossible:e.target.checked})}/> Impossible travel</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={!!rules.vpnDetection} onChange={e=>setRules({...rules, vpnDetection:e.target.checked})}/> VPN / Proxy / TOR</label>
          <label className="flex items-center gap-2 w-full"><span className="mr-auto">Порог авто-блокировки</span><input type="range" min={50} max={100} value={rules.riskBlock} onChange={e=>setRules({...rules, riskBlock:Number(e.target.value)})}/><span className="w-10 text-right">{rules.riskBlock}</span></label>
        </div>
      </div>
    </Card>
  )
}

// ---------------- Sidebar ----------------
function Sidebar({current, setTab, setQ}){
  const Item = ({k, label, icon}) => (
    <button onClick={()=>setTab(k)} className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm ${current===k? 'bg-blue-600 text-white':'text-gray-700 hover:bg-gray-200/60'}`}>
      <span>{icon}</span>
      <span>{label}</span>
    </button>
  );
  return (
    <aside className="space-y-2">
      <div className="bg-white rounded-2xl border border-gray-200 p-3">
        <div className="relative mb-2">
          <Icon.Search className="absolute left-2 top-2.5 text-gray-400"/>
          <input placeholder="Поиск по ID / PINFL" onChange={e=>setQ(e.target.value)} className="pl-8 pr-3 py-2 rounded-xl border border-gray-300 text-sm w-full"/>
        </div>
        <Item k="profile" label="Клиент" icon={<Icon.Users/>}/>
        <Item k="transactions" label="Операции" icon={<Icon.Card/>}/>
        <Item k="incidents" label="Инциденты" icon={<Icon.Alert/>}/>
        <Item k="rules" label="Правила" icon={<Icon.Settings/>}/>
        <Item k="reports" label="Отчеты" icon={<Icon.Download/>}/>
      </div>
    </aside>
  )
}

// ---------------- Tests ----------------
function runTests(rows){
  const out = [];
  const sample=[{a:1,b:'x'},{a:2,b:'y'}];
  const csv=toCSV(sample);
  out.push({name:'CSV lines == 3', ok: csv.split('\n').length===3});
  out.push({name:'CSV no trailing newline', ok: !toCSV([{a:1}]).endsWith('\n')});
  const amountIsNum = !!(rows[0] && typeof rows[0].amount === 'number');
  out.push({name:'Amount is number', ok: amountIsNum});
  out.push({name:'CSV escapes quotes', ok: toCSV([{x:'a"b',y:1}]).includes('"a""b"')});
  const head = toCSV([{x:1,y:2}]).split('\n')[0];
  out.push({name:'CSV header has 2 cols', ok: head.split(',').length===2});
  out.push({name:'riskCategory(85) => Высокий', ok: riskCategory(85).label==='Высокий'});
  out.push({name:'Risk in 0..100', ok: rows.every(r=> r.risk>=0 && r.risk<=100)});
  out.push({name:'makeOps exists', ok: typeof makeOps==='function' && Array.isArray(makeOps())});
  // New: P2P shape
  const mo = makeOps()[0];
  out.push({name:'Op has fromCard', ok: !!mo.fromCard});
  out.push({name:'P2P implies toCard', ok: mo.isP2P ? mo.toCard!=null : true});
  // Filter logic sanity
  const fake=[{risk:80,type:'P2P',status:'Declined',fromCard:'A',toCard:'B',isP2P:true,employeeFrom:true,employeeTo:false,amount:1},{risk:10,type:'Purchase',status:'Approved',fromCard:'C',isP2P:false,employeeFrom:false,amount:2}];
  const onlyEmp = fake.filter(r=> (r.employeeFrom||r.employeeTo)).length===1;
  out.push({name:'Employee filter baseline', ok: onlyEmp});
  // Extra tests for CSV correctness
  out.push({name:'CSV 2 rows -> 3 lines', ok: toCSV([{a:1},{a:2}]).split('\n').length===3});
  out.push({name:'CSV empty -> empty string', ok: toCSV([])==='' });
  return out;
}

// ---------------- Main App ----------------
export default function AntiFraudAdmin(){
  const [q,setQ]=useState('');
  const [onlyHigh,setOnlyHigh] = useState(false);
  const [onlyP2P,setOnlyP2P] = useState(false);
  const [onlyEmployee,setOnlyEmployee] = useState(false);
  const [type,setType] = useState('');
  const [status,setStatus] = useState('');
  const [card,setCard] = useState('');
  const [tab,setTab] = useState('profile');
  const [rules,setRules] = useState({ velocity10m:4, highAmountUZS:800, riskBlock:90, geoImpossible:true, vpnDetection:true });

  const ops = useMemo(()=> makeOps(), []);
  const base = useMemo(()=> (ops||[]).filter(op=> q? (op.id+op.merchant+(op.fromCard||'')+(op.toCard||'')).toLowerCase().includes(q.toLowerCase()):true), [ops,q]).sort((a,b)=> b.ts.localeCompare(a.ts));
  const rows = useMemo(()=> (base||[]).filter(op=>{
    const okHigh = onlyHigh? op.risk>=70 : true;
    const okType = type? op.type===type : true;
    const okStatus = status? op.status===status : true;
    const okP2P = onlyP2P? !!op.isP2P : true;
    const okCard = card? (op.fromCard===card || op.toCard===card) : true;
    const okEmp = onlyEmployee? (op.employeeFrom || op.employeeTo) : true;
    return okHigh && okType && okStatus && okP2P && okCard && okEmp;
  }), [base,onlyHigh,type,status,onlyP2P,card,onlyEmployee]);
  const tests = useMemo(()=> runTests(rows), [rows]);

  const client={
    initials:'AQ', name:'Abdulloh Qodirov', id:'CL-102938', registered:'2024-11-03', dob:'1997-04-21',
    citizenship:'UZ', phone:'+998 90 123-45-67', email:'abdulloh@example.uz', address:'Toshkent, Mirzo-Ulugbek', type:'Физ. лицо', vip:true,
    pinfl:'30204123456789', risk:72, lastLogin:{time:'2025-08-26 19:42', geo:'Riga, LV'}, psp:'Asaka Bank', company:null,
    currentIP:'178.12.34.10', passport:{series:'AA', number:'1234567', issued:'2022-05-14', authority:'MIA Toshkent', expires:'2032-05-14'}
  };
  const financial={
    avgMonthly:15000000, count30d:rows.length, sum30d:Math.round(rows.reduce((a,b)=>a+(Number(b.amount)||0),0)), regions:['Tashkent','Samarkand','Bukhara'], suspicious:rows.some(r=>r.risk>=80),
    psp:'Asaka Bank', freq:Math.max(1,Math.round(rows.length/4)), usdShare:Math.round((rows.filter(r=>r.currency==='USD').length/Math.max(1,rows.length))*100),
  };
  const cardsList=['9860 **** **** 1234','4274 **** **** 5678','8600 **** **** 4455'];
  const cards=cardsList.map((m,i)=>({brand:i===1?'VISA':'HUMO',mask:m,bank:i===1?'Ipak Yuli Bank':'Asaka Bank',primary:i===0}));
  const behavioral={
    devices:[{label:'Mobile iOS',suspicious:false},{label:'Web/PC Win10',suspicious:false},{label:'Android unknown',suspicious:true}],
    logins:[{time:'2025-08-26 19:42',geo:'Riga, LV',ip:'178.12.34.10'},{time:'2025-08-25 10:15',geo:'Tashkent, UZ',ip:'94.45.67.89'},{time:'2025-08-24 18:30',geo:'Tashkent, UZ',ip:'94.45.67.89'}],
    anomalies:['Нетипичный вход (Riga, LV)','Резкое изменение объема транзакций','Превышение лимита за 10 минут (3)']
  };
  const incidents=[
    {date:'2025-08-26',title:'Подозрительная активность',desc:'P2P переводы 1.2 млн UZS за 15 минут.',action:'Alert'},
    {date:'2025-07-10',title:'Изменение контактных данных',desc:'Email обновлен',action:null},
    {date:'2025-06-05',title:'Высокий кредитный риск',desc:'Запрос на новый кредит.',action:'Escalate'},
  ];
  const creditData={
    score:680, limit:50000000, activeLoans:2, overdue:false, employment:'Full-time', incomeUZS:12000000, liabilitiesUZS:3500000, bureauScore:712,
    history:[ {date:'2024-06-01', product:'Потребительский', amount:10000000, status:'Закрыт'}, {date:'2025-03-15', product:'Кредитная карта', amount:20000000, status:'Активен'} ]
  };

  const dashboardMap={
    profile: (
      <div className="space-y-4">
        <div className="grid lg:grid-cols-2 gap-4">
          <ActionPanel/>
          <IncidentsTimeline items={incidents}/>
        </div>
        <FinancialProfile summary={financial} cards={cards} types={[{label:'P2P',value:35},{label:'Purchase',value:50},{label:'CashOut',value:10},{label:'TopUp',value:5}]}/>
        <BehavioralProfile devices={behavioral.devices} logins={behavioral.logins} anomalies={behavioral.anomalies}/>
        <CreditProfile credit={creditData} risk={client.risk}/>
      </div>
    ),
    transactions: (
      <div className="space-y-4">
        <Card className="p-4"><Filters {...{onlyHigh,setOnlyHigh,type,setType,status,setStatus, card,setCard, onlyP2P,setOnlyP2P, onlyEmployee,setOnlyEmployee, cardOptions:cardsList}}/></Card>
        <OperationsTable rows={rows}/>
      </div>
    ),
    incidents: (
      <div className="space-y-4">
        <IncidentsTimeline items={incidents}/>
        <OperationsTable rows={rows.filter(r=>r.risk>=70)}/>
      </div>
    ),
    rules: (
      <div className="space-y-4">
        <RulesConfig rules={rules} setRules={setRules}/>
        <Card className="p-5">
          <SectionTitle title="Тесты и проверки" right={<Badge>Внутренние</Badge>} />
          <ul className="grid md:grid-cols-2 gap-2 text-sm text-gray-700">
            {tests.map(t=> <li key={t.name} className="flex items-center gap-2"><span>{t.name}</span><span className={`w-2 h-2 rounded-full ${t.ok?'bg-green-500':'bg-red-500'}`}/></li>)}
          </ul>
        </Card>
      </div>
    ),
    reports: (
      <ReportsPanelX rows={ops} credit={creditData} clientRisk={client.risk}/>
    )
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 font-sans text-gray-800 antialiased">
      <div className="max-w-[1400px] mx-auto">
        <h1 className="text-xl font-bold mb-4 flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-blue-600/10 text-blue-600 flex items-center justify-center"><Icon.Alert/></div> Bank Anti-fraud Admin</h1>
        <div className="grid lg:grid-cols-[280px_1fr] gap-4 items-start">
          <Sidebar current={tab} setTab={setTab} setQ={setQ}/>
          <div className="space-y-4">
            <ClientHeader client={client}/>
            {dashboardMap[tab]}
          </div>
        </div>
      </div>
    </div>
  )
}
