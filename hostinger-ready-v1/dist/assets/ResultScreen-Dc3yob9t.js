import{j as t}from"./motion-D0bohn1h.js";import{r as x,i as Z,T as G,e as A,j as Q,E as H,P as ee}from"./icons-D-_a9iVg.js";import{C as g,a as h,b as te,B,P as se}from"./index-BUZoh1VH.js";import{d as ie,s as ne,c as re}from"./assessment-Dq7xHqS0.js";import{_ as K}from"./pdf-Coc9h3yF.js";import{c as ae,a as w}from"./content-BPK2b7bB.js";import{R as oe,a as le,P as ce,b as de,c as pe,d as fe}from"./charts-DDwSeIiW.js";const W="dbd-lead-sync-v1";function U(e){return JSON.stringify(e||{})}function Y(){try{const e=window.localStorage.getItem(W);return e?JSON.parse(e):null}catch{return null}}function ue(e){try{window.localStorage.setItem(W,JSON.stringify(e))}catch{}}function me(e){const s=Y(),i=U(e);return s?.fingerprint===i&&s?.leadId?s:null}async function ge(e,s,i={}){const n=U(e),r=Y();if(r?.fingerprint===n&&r?.leadId)return{success:!0,cached:!0,lead_id:r.leadId};const d={meta:{submitted_at:new Date().toISOString(),app_version:i.appVersion||"frontend-v1",source:i.source||"netlify-web",locale:navigator.language||"ar-EG",timezone:Intl.DateTimeFormat().resolvedOptions().timeZone||"Africa/Cairo",user_agent:navigator.userAgent},answers:e,client_scores:s},f=await fetch("/api/assessment/submit",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(d)}),u=await f.json();if(!f.ok)throw new Error(u.error||"ASSESSMENT_SUBMIT_FAILED");return ue({fingerprint:n,leadId:u.lead_id,overallScore:u.overall_score,weakestArea:u.weakest_area,syncedAt:new Date().toISOString()}),u}const T=210,M=297,O=794,J=1123,he=1.35,xe=1.6,a={navy:"#0f172a",indigo:"#4338ca",blue:"#1d4ed8",green:"#0f766e",slate:"#334155",light:"#f8fafc",border:"#dbe4f0"};async function be({clinicName:e,answers:s,scores:i,diagnosis:n,solutionSet:r,executionPlan:d,clinicContextNotes:f,supportRecommendation:u,reportDate:D,radarElement:N,onProgress:k}){const[{default:p},{jsPDF:m}]=await Promise.all([K(()=>import("./canvas-DXEQVQnt.js"),[]),K(()=>import("./pdf-Coc9h3yF.js").then(j=>j.j),[])]);k?.(8,"جاري تجهيز صفحات التقرير");const l=N?await ve(N,p,k):null,P=ye({clinicName:e,answers:s,scores:i,diagnosis:n,solutionSet:r,executionPlan:d,clinicContextNotes:f,supportRecommendation:u,reportDate:D,chartImage:l});document.body.appendChild(P);try{await Be(P);const j=Array.from(P.querySelectorAll(".pdf-report-page")),S=new m({orientation:"p",unit:"mm",format:"a4",compress:!0});for(let b=0;b<j.length;b+=1){const R=j[b];k?.(20+Math.round(b/Math.max(j.length,1)*70),`جاري إنشاء صفحة ${_(b+1)}`);const I=(await p(R,{scale:he,backgroundColor:"#ffffff",useCORS:!0,windowWidth:O,windowHeight:J,logging:!1})).toDataURL("image/jpeg",.84);b>0&&S.addPage(),S.addImage(I,"JPEG",0,0,T,M,void 0,"FAST"),Ae(S,R)}k?.(95,"جاري حفظ التقرير");const C=Te(e||"DBD-Clinic-Report");S.save(`${C}-DBD-Professional-Report.pdf`)}finally{P.remove()}}async function ve(e,s,i){return i?.(14,"جاري تجهيز مخطط الأداء"),(await s(e,{scale:xe,backgroundColor:"#ffffff",useCORS:!0,logging:!1})).toDataURL("image/png")}function ye(e){const s=document.createElement("div");return s.className="pdf-export-shell",s.style.position="fixed",s.style.left="-20000px",s.style.top="0",s.style.width=`${O}px`,s.style.background="#ffffff",s.style.zIndex="-1",s.innerHTML=`
    <style>
      .pdf-export-shell, .pdf-export-shell * {
        box-sizing: border-box;
        font-family: Tahoma, Arial, sans-serif;
        text-shadow: none !important;
      }
      .pdf-report-page {
        width: ${O}px;
        height: ${J}px;
        padding: 56px 56px 48px;
        background: #ffffff;
        color: ${a.navy};
        position: relative;
        overflow: hidden;
        direction: rtl;
      }
      .pdf-page-cover {
        background:
          radial-gradient(circle at top right, rgba(67,56,202,.08), transparent 30%),
          radial-gradient(circle at bottom left, rgba(15,118,110,.07), transparent 34%),
          #ffffff;
      }
      .pdf-cover-logo {
        width: 124px;
        height: auto;
        display: block;
        margin-inline-start: auto;
        margin-bottom: 36px;
      }
      .pdf-cover-kicker {
        color: ${a.indigo};
        font-size: 18px;
        font-weight: 700;
        margin-bottom: 18px;
      }
      .pdf-cover-title {
        font-size: 33px;
        line-height: 1.35;
        margin: 0 0 14px;
        font-weight: 700;
        color: ${a.navy};
      }
      .pdf-cover-subtitle {
        font-size: 19px;
        color: ${a.slate};
        margin: 0 0 34px;
      }
      .pdf-hero-grid, .pdf-meta-grid, .pdf-results-grid, .pdf-course-grid {
        display: grid;
        gap: 16px;
      }
      .pdf-hero-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .pdf-meta-grid, .pdf-results-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .pdf-course-grid {
        grid-template-columns: 1fr;
      }
      .pdf-stat-card, .pdf-panel, .pdf-course-card, .pdf-summary-card {
        border: 1px solid ${a.border};
        border-radius: 24px;
        background: #ffffff;
        padding: 18px 20px;
      }
      .pdf-stat-card {
        background: linear-gradient(180deg, #ffffff 0%, #f8fbff 100%);
      }
      .pdf-stat-label {
        font-size: 14px;
        color: ${a.slate};
        margin-bottom: 8px;
        font-weight: 600;
      }
      .pdf-stat-value {
        font-size: 29px;
        font-weight: 700;
        color: ${a.navy};
      }
      .pdf-title {
        font-size: 26px;
        font-weight: 700;
        margin: 0 0 12px;
        color: ${a.navy};
      }
      .pdf-subtitle {
        font-size: 15px;
        color: ${a.slate};
        margin: 0 0 18px;
        line-height: 1.9;
      }
      .pdf-overall-score {
        font-size: 58px;
        font-weight: 700;
        color: ${a.indigo};
        line-height: 1;
        margin: 0 0 8px;
      }
      .pdf-status-pill {
        display: inline-block;
        padding: 8px 14px;
        border-radius: 999px;
        font-size: 13px;
        font-weight: 700;
        margin-bottom: 16px;
      }
      .pdf-list, .pdf-numbered-list {
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .pdf-list li, .pdf-numbered-list li {
        font-size: 14px;
        line-height: 1.9;
        color: ${a.navy};
        margin-bottom: 10px;
        padding: 10px 12px;
        border-radius: 16px;
        background: ${a.light};
      }
      .pdf-numbered-list li::before {
        content: attr(data-step);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        margin-inline-start: 10px;
        border-radius: 999px;
        background: ${a.navy};
        color: white;
        font-size: 12px;
        font-weight: 700;
      }
      .pdf-chart-box {
        border: 1px solid ${a.border};
        border-radius: 24px;
        background: #ffffff;
        padding: 20px;
        text-align: center;
      }
      .pdf-chart-image {
        width: 100%;
        max-width: 300px;
        height: auto;
      }
      .pdf-score-table {
        width: 100%;
        border-collapse: collapse;
      }
      .pdf-score-table th,
      .pdf-score-table td {
        border-bottom: 1px solid ${a.border};
        padding: 10px 0;
        text-align: right;
        font-size: 14px;
        color: ${a.navy};
        vertical-align: top;
      }
      .pdf-score-table th {
        color: ${a.slate};
        font-size: 13px;
        font-weight: 700;
      }
      .pdf-score-badge {
        display: inline-block;
        border-radius: 999px;
        padding: 6px 10px;
        font-size: 12px;
        font-weight: 700;
      }
      .pdf-gap {
        font-size: 13px;
        color: ${a.slate};
        line-height: 1.8;
      }
      .pdf-recommendation-card {
        border: 1px solid ${a.border};
        background: linear-gradient(180deg, #ffffff 0%, #fafcff 100%);
        border-radius: 22px;
        padding: 16px 18px;
        margin-bottom: 12px;
      }
      .pdf-recommendation-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        margin-bottom: 10px;
      }
      .pdf-recommendation-title {
        font-size: 18px;
        font-weight: 700;
        color: ${a.navy};
      }
      .pdf-recommendation-meta {
        font-size: 12px;
        color: ${a.indigo};
        font-weight: 700;
      }
      .pdf-recommendation-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px 16px;
      }
      .pdf-field-label {
        font-size: 12px;
        color: ${a.slate};
        font-weight: 700;
        margin-bottom: 4px;
      }
      .pdf-field-copy {
        font-size: 13px;
        color: ${a.navy};
        line-height: 1.8;
      }
      .pdf-course-card {
        background: linear-gradient(180deg, #ffffff 0%, #fbfdff 100%);
      }
      .pdf-course-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
        margin-bottom: 10px;
      }
      .pdf-course-title {
        font-size: 18px;
        font-weight: 700;
        color: ${a.navy};
        margin-bottom: 4px;
      }
      .pdf-course-subtitle {
        font-size: 13px;
        color: ${a.slate};
        line-height: 1.8;
      }
      .pdf-course-price {
        font-size: 13px;
        color: ${a.green};
        font-weight: 700;
      }
      .pdf-course-copy {
        font-size: 13px;
        color: ${a.navy};
        line-height: 1.9;
        margin: 0 0 10px;
      }
      .pdf-course-benefits {
        margin: 0 0 12px;
        padding: 0;
        list-style: none;
      }
      .pdf-course-benefits li {
        font-size: 13px;
        color: ${a.slate};
        margin-bottom: 6px;
      }
      .pdf-link {
        color: ${a.blue};
        text-decoration: underline;
        font-size: 13px;
        font-weight: 700;
      }
      .pdf-action-plan {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px;
      }
      .pdf-action-card {
        border-radius: 20px;
        border: 1px solid ${a.border};
        background: #ffffff;
        padding: 16px;
      }
      .pdf-action-phase {
        color: ${a.indigo};
        font-size: 16px;
        font-weight: 700;
        margin-bottom: 10px;
      }
      .pdf-footer {
        position: absolute;
        right: 56px;
        left: 56px;
        bottom: 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 16px;
        border-top: 1px solid ${a.border};
        padding-top: 10px;
        font-size: 11px;
        color: ${a.slate};
      }
      .pdf-footer-left {
        direction: ltr;
      }
      .pdf-divider {
        height: 1px;
        background: ${a.border};
        margin: 16px 0;
      }
    </style>
    ${je(e)}
    ${ke(e)}
    ${we(e)}
    ${$e(e)}
    ${Ne(e)}
    ${Se(e)}
    ${ze(e)}
  `,s}function je(e){const s=e.answers.person_name?o(e.answers.person_name):"غير محدد",i=o($(e.reportDate)),n=o(e.clinicName),r=`${window.location.origin}/dbd-logo.png`;return`
    <section class="pdf-report-page pdf-page-cover">
      <img class="pdf-cover-logo" src="${o(r)}" alt="DBD Logo" />
      <div class="pdf-cover-kicker">DBD Clinic Assessment Report</div>
      <h1 class="pdf-cover-title">${n}</h1>
      <p class="pdf-cover-subtitle">Your Path to Excellence</p>
      <div class="pdf-hero-grid">
        <div class="pdf-stat-card">
          <div class="pdf-stat-label">اسم الطبيب / المسؤول</div>
          <div class="pdf-stat-value" style="font-size:22px">${s}</div>
        </div>
        <div class="pdf-stat-card">
          <div class="pdf-stat-label">تاريخ التقرير</div>
          <div class="pdf-stat-value" style="font-size:22px">${i}</div>
        </div>
      </div>
      <div style="margin-top:42px" class="pdf-panel">
        <h2 class="pdf-title" style="font-size:22px">نظرة سريعة</h2>
        <p class="pdf-subtitle">
          هذا التقرير يضع صورة واضحة لوضع العيادة الحالي، ويحدد أكبر فجوة مؤثرة على النمو،
          ويقترح خطوات عملية وبرامج تعليمية وروابط مباشرة للتنفيذ.
        </p>
      </div>
      ${z(1,$(e.reportDate))}
    </section>
  `}function ke(e){const s=Ee(e.scores.overall),i=De(e),n=Pe(e);return`
    <section class="pdf-report-page">
      <h2 class="pdf-title">Executive Summary</h2>
      <div class="pdf-summary-card" style="margin-bottom:18px">
        <div class="pdf-overall-score">${_(e.scores.overall)}%</div>
        <div class="pdf-status-pill" style="background:${s.background};color:${s.color}">
          ${o(s.label)}
        </div>
        <p class="pdf-subtitle" style="margin-bottom:0">
          ${o(`أكبر أولوية حالية هي ${e.diagnosis.weakestLabel}، والتحسن في هذا الجانب سيرفع استقرار الأداء العام.`)}
        </p>
      </div>
      <div class="pdf-results-grid">
        <div class="pdf-panel">
          <h3 class="pdf-title" style="font-size:20px">Key Findings</h3>
          <ul class="pdf-list">
            ${i.map(r=>`<li>${o(r)}</li>`).join("")}
          </ul>
        </div>
        <div class="pdf-panel">
          <h3 class="pdf-title" style="font-size:20px">Recommended Actions</h3>
          <ul class="pdf-list">
            ${n.map(r=>`<li>${o(r)}</li>`).join("")}
          </ul>
        </div>
      </div>
      ${z(2,$(e.reportDate))}
    </section>
  `}function we(e){const s=_e(e);return`
    <section class="pdf-report-page">
      <h2 class="pdf-title">Detailed Results</h2>
      <div class="pdf-results-grid" style="align-items:start">
        <div>${e.chartImage?`<div class="pdf-chart-box"><img class="pdf-chart-image" src="${e.chartImage}" alt="Radar Chart" /></div>`:'<div class="pdf-chart-box"><div class="pdf-subtitle" style="margin:0">Radar chart unavailable</div></div>'}</div>
        <div class="pdf-panel">
          <table class="pdf-score-table">
            <thead>
              <tr>
                <th>القسم</th>
                <th>النسبة</th>
                <th>الحالة</th>
                <th>الفجوة</th>
              </tr>
            </thead>
            <tbody>
              ${s}
            </tbody>
          </table>
        </div>
      </div>
      ${z(3,$(e.reportDate))}
    </section>
  `}function $e(e){return`
    <section class="pdf-report-page">
      <h2 class="pdf-title">Recommendations</h2>
      <p class="pdf-subtitle">التوصيات التالية مرتبة حسب الأولوية، مع توضيح السبب والحل والتأثير المتوقع والإطار الزمني.</p>
      ${Ce(e).map((i,n)=>`
        <div class="pdf-recommendation-card">
          <div class="pdf-recommendation-head">
            <div class="pdf-recommendation-title">${o(i.problem)}</div>
            <div class="pdf-recommendation-meta">الأولوية ${_(n+1)}</div>
          </div>
          <div class="pdf-recommendation-grid">
            <div>
              <div class="pdf-field-label">السبب</div>
              <div class="pdf-field-copy">${o(i.reason)}</div>
            </div>
            <div>
              <div class="pdf-field-label">الحل</div>
              <div class="pdf-field-copy">${o(i.solution)}</div>
            </div>
            <div>
              <div class="pdf-field-label">التأثير المتوقع</div>
              <div class="pdf-field-copy">${o(i.impact)}</div>
            </div>
            <div>
              <div class="pdf-field-label">الإطار الزمني</div>
              <div class="pdf-field-copy">${o(i.timeline)}</div>
            </div>
          </div>
        </div>
      `).join("")}
      ${z(4,$(e.reportDate))}
    </section>
  `}function Ne(e){return`
    <section class="pdf-report-page">
      <h2 class="pdf-title">Recommended Courses</h2>
      <p class="pdf-subtitle">جميع الروابط التالية قابلة للنقر مباشرة من داخل ملف PDF.</p>
      <div class="pdf-course-grid">
        ${[{...e.solutionSet.course,tag:"Most Recommended"},{...e.solutionSet.bundle,tag:"Bundle 6 Courses Online"},{...e.solutionSet.consultation,tag:"Direct Consultation"}].map(i=>`
          <div class="pdf-course-card">
            <div class="pdf-course-head">
              <div>
                <div class="pdf-course-title">${o(i.title)}</div>
                <div class="pdf-course-subtitle">${o(i.titleAr||"")}</div>
              </div>
              <div class="pdf-course-price">${o(i.tag)}</div>
            </div>
            <p class="pdf-course-copy">${o(i.benefit||i.description||"")}</p>
            <ul class="pdf-course-benefits">
              ${(i.outcome||[]).map(n=>`<li>• ${o(n)}</li>`).join("")}
            </ul>
            <div class="pdf-divider"></div>
            <div class="pdf-course-head" style="align-items:center;margin-bottom:0">
              <div class="pdf-course-price">${o(i.priceLabel||i.lectures||"")}</div>
              <a class="pdf-link" href="${o(i.link)}" data-pdf-link="${o(i.link)}">${o(i.link)}</a>
            </div>
          </div>
        `).join("")}
      </div>
      ${z(5,$(e.reportDate))}
    </section>
  `}function Se(e){return`
    <section class="pdf-report-page">
      <h2 class="pdf-title">Action Plan</h2>
      <p class="pdf-subtitle">خطة تنفيذ مختصرة على 4 أسابيع ثم شهري 2 و3 مع ناتج قابل للقياس.</p>
      <div class="pdf-action-plan">
        ${Re(e.executionPlan).map(i=>`
          <div class="pdf-action-card">
            <div class="pdf-action-phase">${o(i.phase)}</div>
            <div class="pdf-field-copy">${o(i.step)}</div>
            <div class="pdf-divider"></div>
            <div class="pdf-field-label">Measurable Outcome</div>
            <div class="pdf-field-copy">${o(i.outcome)}</div>
          </div>
        `).join("")}
      </div>
      ${z(6,$(e.reportDate))}
    </section>
  `}function ze(e){const s="https://wa.link/6gp7kv";return`
    <section class="pdf-report-page pdf-page-cover">
      <div class="pdf-panel" style="margin-top:90px; text-align:center; padding:32px 28px">
        <div class="pdf-cover-kicker">DBD Exclusive Offer</div>
        <h2 class="pdf-cover-title" style="font-size:30px; margin-bottom:18px">الخطوة التالية مع DBD</h2>
        <p class="pdf-cover-subtitle" style="margin-bottom:28px">
          تواصل على الواتساب واحصل على خصم خاص على
          <strong> Bundle 6 Courses Full DBD Program</strong>
        </p>
        <div style="display:inline-block; padding:16px 22px; border-radius:18px; background:${a.navy};">
          <a
            class="pdf-link"
            href="${o(s)}"
            data-pdf-link="${o(s)}"
            style="color:#ffffff; text-decoration:none; font-size:16px;"
          >
            تواصل معنا الآن عبر واتساب
          </a>
        </div>
      </div>
      ${z(7,$(e.reportDate))}
    </section>
  `}function z(e,s){return`
    <footer class="pdf-footer">
      <div>© DBD ${new Date().getFullYear()} | Dentalbusinessdevelopment.net</div>
      <div>${o(s)}</div>
      <div class="pdf-footer-left">Page ${e}</div>
    </footer>
  `}function De(e){return[...[`الدرجة الكلية الحالية هي ${_(e.scores.overall)}% مع فجوة أوضح في ${e.diagnosis.weakestLabel}.`,e.diagnosis.explanation,q(e.scores.overall)],...e.clinicContextNotes].slice(0,5)}function Pe(e){return[e.executionPlan[0],e.executionPlan[1],e.supportRecommendation.body].filter(Boolean).slice(0,4)}function _e(e){const s={marketing:"التسويق",operations:"التشغيل",finance:"المال",team:"الفريق",patient:"تجربة المريض"};return e.diagnosis.ordered.map(([i,n])=>{const r=Ie(n);return`
      <tr>
        <td>${o(s[i])}</td>
        <td>${_(n)}%</td>
        <td><span class="pdf-score-badge" style="background:${r.background};color:${r.color}">${o(r.label)}</span></td>
        <td class="pdf-gap">${o(Le(i,n,e.diagnosis.weakestKey))}</td>
      </tr>
    `}).join("")}function Ce(e){const s=e.diagnosis.weakestLabel,i=[e.diagnosis.explanation,q(e.scores.overall),e.supportRecommendation.body];return e.executionPlan.slice(0,3).map((n,r)=>({problem:r===0?`الأولوية الأساسية: ${s}`:`خطوة تحسين ${_(r+1)}`,reason:i[r]||i[0],solution:n,impact:r===0?"رفع الاستقرار والنتائج في المحور الأضعف خلال فترة قصيرة.":"تحسين تدريجي وقابل للقياس في الأداء العام.",timeline:r===0?"أول 30 يوم":r===1?"30 - 60 يوم":"60 - 90 يوم"}))}function Re(e){return["Week 1","Week 2","Week 3","Week 4","Month 2","Month 3"].map((i,n)=>({phase:i,step:e[n%e.length]||"ابدأ بخطوة تشغيلية واضحة وراجع أثرها أسبوعيًا.",outcome:n<4?"وضوح أكبر في التنفيذ وقياس أولي للنتائج.":"تحسن ملموس في الاستقرار والنمو والقدرة على اتخاذ القرار."}))}function Ae(e,s){const i=s.getBoundingClientRect();Array.from(s.querySelectorAll("[data-pdf-link]")).forEach(r=>{const d=r.getAttribute("data-pdf-link");if(!d)return;const f=r.getBoundingClientRect(),u=(f.left-i.left)/i.width*T,D=(f.top-i.top)/i.height*M,N=f.width/i.width*T,k=f.height/i.height*M;e.link(u,D,N,k,{url:d})})}async function Be(e){const s=Array.from(e.querySelectorAll("img"));await Promise.all(s.map(i=>i.complete?Promise.resolve():new Promise(n=>{i.addEventListener("load",n,{once:!0}),i.addEventListener("error",n,{once:!0})})))}function Ee(e){return e>=80?{label:"Excellent",background:"#dcfce7",color:"#166534"}:e>=60?{label:"Good",background:"#dbeafe",color:"#1d4ed8"}:{label:"Needs Improvement",background:"#fee2e2",color:"#b91c1c"}}function Ie(e){return e>=80?{label:"قوي",background:"#dcfce7",color:"#166534"}:e>=60?{label:"متوسط",background:"#fef3c7",color:"#92400e"}:{label:"ضعيف",background:"#fee2e2",color:"#b91c1c"}}function Le(e,s,i){return e===i&&s<60?"هذا المحور يحتاج أولوية فورية لأنه الأكثر تأثيرًا على استقرار النمو الحالي.":s>=95?"الأداء هنا ممتاز جدًا، والأولوية هي الحفاظ على هذا المستوى وتثبيت الممارسات الحالية.":s>=80?"هذا المحور قوي حاليًا، ويحتاج فقط إلى متابعة ذكية وتحسينات دقيقة عند الحاجة.":s>=60?"يوجد أساس جيد هنا، لكن ما زالت هناك فرصة واضحة لرفع الكفاءة والنتيجة.":s>=40?"هذا المحور دون المستوى المطلوب ويحتاج إلى خطة تحسين مركزة خلال الفترة القادمة.":"هذا المحور يمثل فجوة مؤثرة حاليًا ويحتاج تدخلًا مباشرًا وسريعًا."}function q(e){return e>=80?"العيادة لديها أساس قوي، وتحتاج إلى تحسينات دقيقة لتسريع النمو.":e>=60?"العيادة في وضع جيد نسبيًا لكن ما زالت تحتاج إلى ضبط الأولويات وبناء نظام أكثر ثباتًا.":"العيادة تحتاج إلى تدخل منظم وسريع لمعالجة الفجوات الأساسية المؤثرة على النمو والربحية."}function $(e){const s=e instanceof Date?e:new Date;return new Intl.DateTimeFormat("ar-EG",{year:"numeric",month:"long",day:"numeric"}).format(s)}function _(e){return Number(e).toLocaleString("ar-EG")}function Te(e){return String(e).replace(/[\\/:*?"<>|]/g,"-").trim()||"DBD-Clinic-Report"}function o(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Me(e){return e<40?{label:"حرج",tone:{background:"#fee2e2",color:"#b91c1c",border:"#fecaca"}}:e<70?{label:"متوسط",tone:{background:"#fef3c7",color:"#b45309",border:"#fde68a"}}:{label:"جيد",tone:{background:"#dcfce7",color:"#15803d",border:"#bbf7d0"}}}function Oe(e){const s={marketing:"التسويق",operations:"التشغيل",finance:"المال",team:"الفريق",patient:"تجربة المريض"},i={marketing:"عدم وجود نظام واضح لجذب المرضى أو قياس العائد يجعل النمو غير مستقر.",operations:"المشكلة التشغيلية تؤثر مباشرة على المواعيد والكفاءة واستغلال الطاقة الحالية.",finance:"الضعف المالي ينعكس على الربحية والاستقرار والتوسع المستقبلي.",team:"بدون فريق واضح وقيادة فعالة، يصعب الحفاظ على مستوى أداء ثابت داخل العيادة.",patient:"تجربة المريض الضعيفة تقلل الولاء وتؤثر على العودة والإحالات بشكل مباشر."},n=Object.entries(e).filter(([d])=>d!=="overall").sort((d,f)=>d[1]-f[1]),r=n[0][0];return{weakestKey:r,weakestLabel:s[r],explanation:i[r],ordered:n}}function Fe(e){return e<40?"critical":e<60?"weak":e<80?"developing":"strong"}function Ge(e,s){const i=Fe(s[e]),r={marketing:{critical:[2,1,7],weak:[2,7],developing:[2,3],strong:[7]},operations:{critical:[4,7],weak:[4,5],developing:[4,7],strong:[7]},finance:{critical:[6,7],weak:[6,1],developing:[6,7],strong:[7]},team:{critical:[5,7],weak:[5,1],developing:[5,7],strong:[7]},patient:{critical:[3,4,7],weak:[3,7],developing:[3,2],strong:[7]}}[e]?.[i]||[7];return w.filter(d=>r.includes(d.id))}function He(e){return{marketing:"العيادة قد تخسر نسبة كبيرة من المرضى المحتملين بسبب غياب نظام جذب وتحويل واضح.",operations:"ضعف التشغيل يؤدي إلى إهدار في المواعيد والطاقة الحالية ويؤثر مباشرة على الإيراد.",finance:"القرارات المالية غير الواضحة قد تخفي ضعف الربحية الحقيقي حتى مع وجود حركة داخل العيادة.",team:"ضعف الفريق أو القيادة يستهلك وقت الإدارة ويؤثر على ثبات الأداء اليومي.",patient:"تجربة المريض الضعيفة تقلل العودة والإحالات وتؤثر على قبول الحالات الجديدة."}[e]||"هذه النقطة تحتاج إلى تدخل واضح حتى لا تعطل نمو العيادة."}function Ke(e){return{marketing:"إذا لم يتم تحسين هذا الجانب قريبًا، سيظل تدفق المرضى غير مستقر حتى مع زيادة الإنفاق.",operations:"أي تأخير في تحسين هذا الجانب سيبقي العشوائية التشغيلية ويمنع العيادة من الاستفادة الكاملة من مواردها.",finance:"التأخير في ضبط هذا الجانب قد يؤدي إلى استمرار تسعير غير دقيق أو ضعف في السيطرة على الربحية.",team:"ترك هذا الجانب دون تطوير يزيد الضغط على الإدارة ويؤخر بناء فريق يمكن الاعتماد عليه.",patient:"كل فترة تمر دون تحسين هذا الجانب تعني فرصًا ضائعة في الاحتفاظ بالمرضى ورفع القبول."}[e]||"هذا الجانب يحتاج إلى تحرك قريب حتى لا يتحول إلى عائق أكبر."}function We(){return new Date().toLocaleDateString("en-GB",{year:"numeric",month:"long",day:"numeric"})}function Ue(e){return{marketing:["حدد عرضًا واضحًا للعيادة ورسالة مختصرة تشرح لماذا يختارك المريض.","اختر قناتين فقط للتسويق خلال الشهر القادم وابدأ بقياس النتائج أسبوعيًا.","اطلب من كل مريض راضٍ تقييمًا أو إحالة بشكل منظم."],operations:["أنشئ قائمة متابعة يومية للحجوزات والتأكيد قبل الموعد بيوم.","حدد 3 إجراءات تشغيلية أساسية واكتبها بشكل مبسط للفريق.","راجع حالات عدم الحضور أسبوعيًا لمعرفة السبب الأكثر تكرارًا."],finance:["راجع أسعار أكثر 5 خدمات تقدمها وقارنها بتكلفتها الفعلية.","تابع المصروفات الثابتة والمتغيرة أسبوعيًا بدل الاكتفاء بالمراجعة الشهرية.","ابدأ بقياس الإيراد لكل كرسي أو لكل يوم عمل لمعرفة الأداء الحقيقي."],team:["حدد مسؤولية واضحة لكل فرد في الفريق حتى لا تتداخل المهام.","اعقد اجتماعًا قصيرًا أسبوعيًا لمراجعة الأولويات والمشكلات.","ابدأ بتقديم feedback بسيط ومنتظم بدل الانتظار حتى تتراكم الأخطاء."],patient:["اطلب feedback سريعًا من المرضى بعد الزيارة بشكل ثابت.","جهز طريقة أوضح لشرح الخطة العلاجية والتكلفة والخطوات التالية.","أنشئ قائمة متابعة للمرضى غير العائدين أو للحالات غير المكتملة."]}[e]||["ابدأ بتحديد المشكلة الأهم داخل العيادة وركز عليها لمدة 30 يومًا.","ضع قياسًا بسيطًا لمتابعة التحسن أسبوعيًا.","اختر خطوة تنفيذية واحدة فقط وابدأ بها فورًا."]}function Ye(e){const i=Object.entries(e).filter(([n])=>n!=="overall").sort((n,r)=>n[1]-r[1])[0][0];return i==="marketing"?w.find(n=>n.id===2):i==="operations"?w.find(n=>n.id===4):i==="finance"?w.find(n=>n.id===6):i==="team"?w.find(n=>n.id===5):i==="patient"?w.find(n=>n.id===3):w.find(n=>n.id===7)}function Je(e,s){return Ge(e,s)[0]||Ye(s)}function qe(){return w.find(e=>e.id===7)}function Ve(e,s){const i=Je(e.weakestKey,s),n=qe(),r=s.overall,d={marketing:"سيساعدك على بناء قناة جذب أوضح ورفع جودة الاستفسارات وتحويلها إلى حجوزات فعلية بشكل أسرع.",operations:"سيساعدك على تقليل الهدر في المواعيد وبناء نظام تشغيلي يومي أكثر ثباتًا وسهولة في المتابعة.",finance:"سيساعدك على تحسين التسعير والربحية وفهم الأرقام التي تؤثر مباشرة على القرار المالي داخل العيادة.",team:"سيساعدك على تنظيم الفريق وتوضيح المسؤوليات وتقليل الضغط اليومي على الإدارة أو المالك.",patient:"سيساعدك على رفع قبول الحالات وتحسين تجربة المريض بما يزيد العودة والإحالات."},f=r<45?"أنسب عندما تكون التحديات متداخلة في أكثر من محور وتحتاج لمسار شامل بدل علاج نقطة واحدة فقط.":"أنسب إذا كنت تريد تسريع التطوير في أكثر من محور معًا بدل الاكتفاء بحل جزئي محدود.",u=r>=65?"أنسب إذا كنت قريبًا من مستوى جيد وتحتاج قرارًا سريعًا وخطة تنفيذ مخصصة بدل الدخول في برنامج طويل.":"أنسب إذا كنت تريد تشخيصًا مباشرًا وترتيب أولويات التنفيذ داخل عيادتك وفق ظروفها الفعلية.";return{course:{...i,label:"الكورس الأكثر ترشيحًا لك الآن",benefit:d[e.weakestKey]||"سيساعدك على معالجة الفجوة الأوضح في التقرير بخطوات عملية قابلة للتنفيذ."},bundle:{...n,label:"البرنامج الكامل (Bundle)",benefit:f},consultation:{...ae,label:"الاستشارة المباشرة",benefit:u}}}function Xe(e){const s=[];return ie(e.country)&&s.push("العيادة تعمل داخل سوق خليجي، لذلك التسعير، التأمين، والتقسيط تؤثر مباشرة على التحويل والربحية."),e.clinic_years==="أكثر من 7 سنوات"&&e.monthly_revenue==="أقل من المتوقع بوضوح"?s.push("عمر العيادة كبير نسبيًا لكن الإيراد أقل من المتوقع، وهذا يشير عادةً إلى مشكلة أعمق من مجرد مرحلة تأسيس."):e.clinic_years==="أقل من سنة"&&e.monthly_revenue==="أقل من المتوقع بوضوح"&&s.push("العيادة ما زالت في مرحلة تأسيس، لذلك ضعف الإيراد الحالي ليس إشارة سلبية بنفس قوة العيادات الأقدم."),e.chairs==="7+"&&["لا يوجد فريق واضح","1–5 أفراد","1–3 أفراد","1–2 فرد"].includes(e.team_size)&&s.push("هناك اتساع تشغيلي واضح مقارنة بحجم الفريق الحالي، ما يخلق ضغطًا يوميًا ويخفض جودة المتابعة."),e.installments==="لا"&&s.push("غياب حلول الدفع المرن قد يقلل قبول الحالات المتوسطة والكبيرة."),e.insurance_model==="نعم بشكل أساسي"&&e.gulf_pricing_mix!=="نعم وواضح"&&s.push("الاعتماد على التأمين دون تسعير واضح بين القنوات قد يضعف الهوامش ويشوّش القرار المالي."),s}function Ze(e){return{marketing:["خلال 30 يومًا: حدد عرض القيمة، نوع المرضى المستهدفين، وأهم قناتين جذب فقط.","خلال 60 يومًا: فعّل تتبع المصدر، كلفة المريض المحتمل، ونسبة التحويل من الاستفسار إلى حجز.","خلال 90 يومًا: اضبط الرسائل التسويقية والميزانية بناءً على النتائج الفعلية وليس الانطباع."],operations:["خلال 30 يومًا: راجع مسار المريض من الاتصال حتى إتمام الزيارة وحدد نقاط التعطل.","خلال 60 يومًا: طبّق نظام تأكيد ومتابعة وعدم حضور مع SOPs واضحة للفريق.","خلال 90 يومًا: اربط كل كرسي أو غرفة بمؤشرات أداء أسبوعية ومسؤول مباشر."],finance:["خلال 30 يومًا: اجمع صورة واضحة للإيراد، الخصومات، التسعير، والمصروفات الأساسية.","خلال 60 يومًا: أعد هيكلة التسعير، سياسات الدفع، وخيارات التقسيط أو التأمين عند الحاجة.","خلال 90 يومًا: ابدأ مراجعة شهرية للربحية حسب الخدمة والطبيب والقناة البيعية."],team:["خلال 30 يومًا: وضّح الهيكل، الأدوار، والمسؤوليات اليومية لكل فرد في الفريق.","خلال 60 يومًا: أنشئ طبقة متابعة أو إشراف إن كان حجم التشغيل أكبر من تحكم المالك وحده.","خلال 90 يومًا: اربط تقييم الأداء بمؤشرات واضحة واجتماعات مراجعة ثابتة."],patient:["خلال 30 يومًا: حسّن تجربة ما قبل الزيارة وما بعدها ونقاط المتابعة الأساسية.","خلال 60 يومًا: طبّق نظام feedback واسترجاع للحالات غير المكتملة والمرضى غير العائدين.","خلال 90 يومًا: ابنِ رحلة ولاء وإحالات تجعل تجربة المريض مصدر نمو مستمر."]}[e]||[]}function Qe(e){return e.overall<45?{title:"الدعم الأنسب الآن: البرنامج الكامل",body:"لأن التحديات متداخلة في أكثر من محور، فالباندل الكامل هو المسار الأنسب لبناء نظام متكامل بدل علاج نقطة واحدة فقط."}:e.overall<65?{title:"الدعم الأنسب الآن: كورس متخصص + متابعة تنفيذ",body:"الأنسب هو البدء بالكورس المتعلق بأضعف محور، ثم استخدام الاستشارة لتسريع التطبيق داخل عيادتك حسب ظروفها الفعلية."}:{title:"الدعم الأنسب الآن: استشارة مركزة أو كورس محدد",body:"العيادة ليست بعيدة عن الأداء الجيد، لذلك قد تكفي استشارة عملية مركزة أو كورس محدد لسد الفجوة الحالية بسرعة."}}const et={marketing:"التسويق",operations:"التشغيل",finance:"المال",team:"الفريق",patient:"تجربة المريض"};function lt({answers:e}){const s=x.useRef(null),i=x.useRef(null),[n,r]=x.useState(!1),[d,f]=x.useState({value:0,message:""}),[u,D]=x.useState(null),[N,k]=x.useState(()=>me(e)),p=x.useMemo(()=>ne(e),[e]),m=x.useMemo(()=>Oe(p),[p]),l=x.useMemo(()=>Ve(m,p),[m,p]),P=re[e.country],j=x.useMemo(()=>Xe(e),[e]),S=x.useMemo(()=>Ze(m.weakestKey),[m.weakestKey]),C=x.useMemo(()=>Qe(p),[p]),b=e.clinic_name||"العيادة",R=We(),E=[e.phone_country_code||P?.dialCode,e.phone_number].filter(Boolean).join(" "),I=[{subject:"التسويق",score:p.marketing},{subject:"التشغيل",score:p.operations},{subject:"المال",score:p.finance},{subject:"الفريق",score:p.team},{subject:"المريض",score:p.patient}],F=(c,v)=>{D({type:c,text:v}),window.setTimeout(()=>D(null),3600)};x.useEffect(()=>{let c=!1;return(async()=>{if(!N?.leadId)try{const y=await ge(e,p,{appVersion:"v13-final",source:"netlify-web"});c||k({leadId:y.lead_id,overallScore:y.overall_score,weakestArea:y.weakest_area})}catch(y){console.warn("Lead sync skipped:",y.message)}})(),()=>{c=!0}},[e,N?.leadId,p]);const V=async()=>{if(!n){r(!0),f({value:5,message:"جاري تجهيز بيانات التقرير"});try{await be({clinicName:b,answers:e,scores:p,diagnosis:m,solutionSet:l,executionPlan:S,clinicContextNotes:j,supportRecommendation:C,reportDate:new Date,radarElement:i.current,onProgress:(c,v)=>f({value:c,message:v})}),F("success","تم إنشاء التقرير الاحترافي بنجاح.")}catch(c){console.error(c),F("error","حدثت مشكلة أثناء إنشاء ملف PDF. حاول مرة أخرى.")}finally{f({value:0,message:""}),r(!1)}}},X=encodeURIComponent(`تقرير DBD الخاص بـ ${b} جاهز. يمكنك تنزيله ومراجعته ثم اتخاذ الخطوة التالية المناسبة.`);return t.jsxs("div",{className:"stack-4",children:[n&&t.jsx(g,{className:"export-status-card",children:t.jsxs(h,{className:"stack-2",children:[t.jsxs("div",{className:"row-between",children:[t.jsx("strong",{children:"جاري إنشاء التقرير الاحترافي"}),t.jsxs("span",{className:"small muted",children:[d.value,"%"]})]}),t.jsx("div",{className:"progress-wrap",children:t.jsx("div",{className:"progress-bar",style:{width:`${d.value}%`}})}),t.jsx("p",{className:"small muted",style:{margin:0},children:d.message||"جاري المعالجة..."})]})}),u&&t.jsx("div",{className:`report-toast report-toast-${u.type}`,children:u.text}),t.jsxs("div",{className:"grid-2",children:[t.jsx(te,{variant:"outline",onClick:V,disabled:n,children:n?"جاري تجهيز PDF...":"تنزيل التقرير PDF"}),t.jsx("a",{className:"btn btn-outline linkish",href:`https://wa.me/?text=${X}`,target:"_blank",rel:"noreferrer",children:"مشاركة عبر واتساب"})]}),t.jsxs("div",{ref:s,className:"report-frame stack-4 report-print-surface",children:[t.jsx(g,{className:"card-dark",children:t.jsxs(h,{children:[t.jsxs("div",{className:"row-between",style:{marginBottom:12},children:[t.jsx(B,{dark:!0,children:"تقرير التقييم"}),t.jsx(Z,{size:18})]}),t.jsxs("h2",{className:"report-main-score",style:{margin:"0 0 8px",fontSize:28},children:["تقييم عيادتك: ",p.overall,"%"]}),t.jsxs("p",{style:{color:"#d1d5db",margin:0,lineHeight:1.8},children:["العيادة لديها فرصة واضحة للتحسين، والبداية الصحيحة يجب أن تكون من: ",m.weakestLabel,"."]})]})}),t.jsx(g,{children:t.jsx(h,{children:t.jsxs("div",{className:"report-details-grid",children:[t.jsxs("div",{className:"report-detail-item",children:[t.jsx("div",{className:"report-detail-label",children:"اسم العيادة"}),t.jsx("div",{className:"report-detail-value",children:b})]}),t.jsxs("div",{className:"report-detail-item",children:[t.jsx("div",{className:"report-detail-label",children:"الشخص المسؤول"}),t.jsx("div",{className:"report-detail-value",children:e.person_name||"غير محدد"})]}),t.jsxs("div",{className:"report-detail-item",children:[t.jsx("div",{className:"report-detail-label",children:"الدور"}),t.jsx("div",{className:"report-detail-value",children:Array.isArray(e.person_role)&&e.person_role.length>0?e.person_role.join(" - "):"غير محدد"})]}),e.country&&t.jsxs("div",{className:"report-detail-item",children:[t.jsx("div",{className:"report-detail-label",children:"الدولة / المدينة"}),t.jsxs("div",{className:"report-detail-value",children:[e.country,e.city?` - ${e.city}`:""]})]}),E&&t.jsxs("div",{className:"report-detail-item",children:[t.jsx("div",{className:"report-detail-label",children:"رقم التواصل"}),t.jsx("div",{className:"report-detail-value",dir:"ltr",children:E})]}),t.jsxs("div",{className:"report-detail-item",children:[t.jsx("div",{className:"report-detail-label",children:"تاريخ إنشاء التقرير"}),t.jsx("div",{className:"report-detail-value",children:R})]})]})})}),t.jsx(g,{children:t.jsxs(h,{className:"stack-3",children:[t.jsx("h3",{className:"report-section-title",style:{margin:0,fontSize:18},children:"أكبر نقطة ضعف حالية"}),t.jsxs("div",{className:"report-callout report-callout-danger",children:[t.jsxs("div",{className:"row-between report-callout-title report-callout-title-danger",style:{justifyContent:"flex-start",gap:8,marginBottom:8},children:[t.jsx(G,{size:16}),t.jsxs("strong",{children:["الأولوية رقم 1: ",m.weakestLabel]})]}),t.jsx("p",{className:"report-callout-copy",children:m.explanation})]})]})}),t.jsx(g,{children:t.jsxs(h,{className:"stack-3",children:[t.jsx("h3",{className:"report-section-title",style:{margin:0,fontSize:18},children:"التأثير الحالي"}),t.jsx("div",{className:"report-callout report-callout-warning",children:t.jsx("p",{className:"report-callout-copy report-callout-copy-warning",children:He(m.weakestKey)})})]})}),t.jsx(g,{children:t.jsxs(h,{className:"stack-3",children:[t.jsx("h3",{className:"report-section-title",style:{margin:0,fontSize:18},children:"سبب أهمية التحرك الآن"}),t.jsx("div",{className:"report-callout report-callout-danger",children:t.jsx("p",{className:"report-callout-copy report-callout-copy-danger",children:Ke(m.weakestKey)})})]})}),t.jsx(g,{children:t.jsxs(h,{className:"stack-3",children:[t.jsx("h3",{style:{margin:0,fontSize:18},children:"خريطة الأداء"}),t.jsx("div",{ref:i,style:{height:280,background:"#ffffff"},children:t.jsx(oe,{width:"100%",height:"100%",children:t.jsxs(le,{data:I,children:[t.jsx(ce,{}),t.jsx(de,{dataKey:"subject"}),t.jsx(pe,{domain:[0,100]}),t.jsx(fe,{dataKey:"score",stroke:"#111827",fill:"#111827",fillOpacity:.25})]})})})]})}),t.jsx("div",{className:"stack-3",children:m.ordered.map(([c,v])=>{const y=Me(v);return t.jsx(g,{children:t.jsxs(h,{children:[t.jsxs("div",{className:"row-between",style:{marginBottom:8},children:[t.jsx("span",{className:"badge badge-soft",style:{background:y.tone.background,color:y.tone.color,borderColor:y.tone.border},children:y.label}),t.jsx("h3",{style:{margin:0,fontSize:17},children:et[c]})]}),t.jsxs("div",{className:"report-score-value",style:{fontSize:28,marginBottom:10},children:[v,"%"]}),t.jsx(se,{value:v})]})},c)})}),j.length>0&&t.jsx(g,{children:t.jsxs(h,{className:"stack-3",children:[t.jsx("h3",{style:{margin:0,fontSize:18},children:"قراءة مخصصة لوضع العيادة"}),j.map(c=>t.jsxs("div",{className:"row-between",style:{justifyContent:"flex-start",alignItems:"flex-start",gap:10,background:"#f8fafc",borderRadius:18,padding:12},children:[t.jsx(G,{size:16,style:{marginTop:4}}),t.jsx("p",{style:{margin:0,lineHeight:1.8,fontSize:14},children:c})]},c))]})}),t.jsx(g,{children:t.jsxs(h,{className:"stack-3",children:[t.jsx("h3",{style:{margin:0,fontSize:18},children:"خطوات مجانية تبدأ بها من اليوم"}),t.jsx("p",{className:"small muted",style:{margin:0},children:"هذه خطوات أولية عملية يمكنك تنفيذها مباشرة قبل شراء أي كورس أو حجز استشارة."}),Ue(m.weakestKey).map((c,v)=>t.jsxs("div",{className:"row-between",style:{justifyContent:"flex-start",alignItems:"flex-start",gap:10,background:"#f8fafc",borderRadius:18,padding:12},children:[t.jsx(A,{size:16,style:{marginTop:4}}),t.jsx("p",{style:{margin:0,lineHeight:1.8,fontSize:14},children:c})]},`${m.weakestKey}-${v}`))]})}),t.jsx(g,{children:t.jsxs(h,{className:"stack-3",children:[t.jsx("h3",{style:{margin:0,fontSize:18},children:"خطة تنفيذ عملية 30 / 60 / 90 يوم"}),t.jsx("p",{className:"small muted",style:{margin:0},children:"هذه الخطة مبنية على أضعف محور في التقييم حتى يكون التحرك مركزًا وقابلًا للتنفيذ."}),S.map(c=>t.jsxs("div",{className:"row-between",style:{justifyContent:"flex-start",alignItems:"flex-start",gap:10,background:"#f9fafb",borderRadius:18,padding:12},children:[t.jsx(Q,{size:16,style:{marginTop:4}}),t.jsx("p",{style:{margin:0,lineHeight:1.8,fontSize:14},children:c})]},c))]})}),t.jsx(g,{children:t.jsxs(h,{className:"stack-3",children:[t.jsx("h3",{style:{margin:0,fontSize:18},children:C.title}),t.jsx("div",{className:"report-support-box",children:t.jsx("p",{style:{margin:0,lineHeight:1.9,color:"#1e3a8a"},children:C.body})}),t.jsx("p",{className:"small muted",style:{margin:0},children:"يمكننا مساعدتك في التنفيذ من خلال استشارة مخصصة، أو كورس متخصص، أو البرنامج الكامل إذا كانت التحديات متداخلة."})]})}),t.jsx(g,{children:t.jsxs(h,{className:"stack-3",children:[t.jsx("h3",{style:{margin:0,fontSize:18},children:"أفضل الخطوات المقترحة لك الآن"}),t.jsx("p",{className:"small muted",style:{margin:0},children:"هذه التوصيات مرتبة لتسهيل القرار: كورس متخصص للمشكلة الرئيسية، ثم البرنامج الكامل، ثم الاستشارة إذا كنت تريد توجيهًا مباشرًا."}),l.course&&t.jsxs("div",{className:"report-offer-card report-offer-card-primary",children:[t.jsxs("div",{className:"row-between",style:{alignItems:"flex-start",gap:12,marginBottom:10},children:[t.jsxs("div",{children:[t.jsx("div",{style:{fontSize:18,fontWeight:700,marginBottom:4},children:l.course.title}),t.jsx("div",{className:"report-offer-subtitle",children:l.course.titleAr})]}),t.jsx(B,{style:{background:"#4f46e5",color:"white"},children:"الترشيح الأقوى"})]}),t.jsx("p",{className:"report-offer-text",children:l.course.description}),t.jsxs("p",{className:"report-offer-benefit",children:[t.jsx("strong",{children:"حجم الاستفادة:"})," ",l.course.benefit]}),t.jsx("div",{className:"stack-2",style:{marginBottom:12},children:l.course.outcome.map(c=>t.jsxs("div",{className:"row-between",style:{justifyContent:"flex-start",gap:8},children:[t.jsx(A,{size:16}),t.jsx("span",{className:"small",children:c})]},c))}),t.jsxs("div",{className:"row-between small muted",style:{marginBottom:14},children:[t.jsx("span",{children:l.course.lectures}),t.jsx("span",{children:l.course.duration})]}),t.jsx("div",{children:t.jsxs("button",{type:"button",className:"btn btn-primary linkish","data-pdf-link":l.course.link,onClick:()=>L(l.course.link),children:[l.course.cta," ",t.jsx(H,{size:16})]})})]})]})}),t.jsx(g,{children:t.jsxs(h,{className:"stack-3",children:[t.jsx("h3",{style:{margin:0,fontSize:18},children:"البرنامج الكامل والاستشارة"}),t.jsx("p",{className:"small muted",style:{margin:0},children:"إذا كانت المشكلة أوسع من محور واحد أو كنت تريد قرارًا أسرع، فهذا هو المسار المناسب بعد قراءة التقرير."}),t.jsxs("div",{className:"report-offer-card report-offer-card-bundle",style:{marginBottom:14},children:[t.jsxs("div",{className:"row-between",style:{alignItems:"flex-start",gap:12,marginBottom:10},children:[t.jsxs("div",{children:[t.jsx("div",{style:{fontSize:18,fontWeight:700,marginBottom:4},children:l.bundle.title}),t.jsx("div",{className:"report-offer-subtitle",children:l.bundle.titleAr})]}),t.jsx(B,{style:{background:"#6d28d9",color:"white"},children:"Bundle 6 Courses"})]}),t.jsx("p",{className:"report-offer-text",children:l.bundle.description}),t.jsxs("p",{className:"report-offer-benefit",children:[t.jsx("strong",{children:"حجم الاستفادة:"})," ",l.bundle.benefit]}),t.jsx("div",{className:"stack-2",style:{marginBottom:12},children:l.bundle.outcome.map(c=>t.jsxs("div",{className:"row-between",style:{justifyContent:"flex-start",gap:8},children:[t.jsx(A,{size:16}),t.jsx("span",{className:"small",children:c})]},c))}),t.jsx("div",{children:t.jsxs("button",{type:"button",className:"btn btn-primary linkish",style:{background:"#6d28d9"},"data-pdf-link":l.bundle.link,onClick:()=>L(l.bundle.link),children:[l.bundle.cta," ",t.jsx(H,{size:16})]})})]}),t.jsxs("div",{className:"report-offer-card report-offer-card-consultation",children:[t.jsxs("div",{className:"row-between",style:{alignItems:"flex-start",gap:12,marginBottom:10},children:[t.jsxs("div",{children:[t.jsx("div",{style:{fontSize:18,fontWeight:700,marginBottom:4},children:l.consultation.title}),t.jsx("div",{className:"report-offer-subtitle",children:l.consultation.titleAr})]}),t.jsx(B,{style:{background:"#0f766e",color:"white"},children:"استشارة"})]}),t.jsx("p",{className:"report-offer-text",children:l.consultation.description}),t.jsxs("p",{className:"report-offer-benefit",children:[t.jsx("strong",{children:"حجم الاستفادة:"})," ",l.consultation.benefit]}),t.jsx("div",{className:"stack-2",style:{marginBottom:12},children:l.consultation.outcome.map(c=>t.jsxs("div",{className:"row-between",style:{justifyContent:"flex-start",gap:8},children:[t.jsx(A,{size:16}),t.jsx("span",{className:"small",children:c})]},c))}),t.jsx("div",{children:t.jsxs("button",{type:"button",className:"btn btn-primary linkish",style:{background:"#0f766e"},"data-pdf-link":l.consultation.link,onClick:()=>L(l.consultation.link),children:[l.consultation.cta," ",t.jsx(ee,{size:16})]})})]})]})})]})]})}function L(e){if(window.open(e,"_blank","noopener,noreferrer"))return;const i=document.createElement("a");i.href=e,i.target="_blank",i.rel="noopener noreferrer",document.body.appendChild(i),i.click(),i.remove(),window.setTimeout(()=>{document.visibilityState==="visible"&&window.location.assign(e)},400)}export{lt as default};
