'use strict';
const menus=[['machines','🔍','機種検索','機種別の情報'],['time','🕐','今から打つなら','時間帯別の条件一覧'],['morning','☀️','朝一ランキング','リセット条件別'],['zones','🎯','ゾーン','ゾーン情報'],['setting','📊','設定判別','機種別カウンター'],['theory','🧠','内部仕様・仮説','根拠と検証情報'],['ledger','💰','収支管理','記録と集計'],['preferences','⚙️','設定','交換率・閉店時間']];
const view=document.getElementById('view');
function render(){const key=location.hash.slice(1);const menu=menus.find(m=>m[0]===key);if(key==='preferences'){renderPreferences();return;}if(!menu){view.innerHTML='<h1>ホーム</h1><p class="muted">メニューを選択してください</p><div class="grid">'+menus.map(m=>`<button type="button" class="tile" data-route="${m[0]}"><span class="icon" aria-hidden="true">${m[1]}</span><strong>${m[2]}</strong><small>${m[3]}</small></button>`).join('')+'</div>';return;}view.innerHTML=`<button type="button" class="back" data-route="home">← ホーム</button><h1>${menu[1]} ${menu[2]}</h1><div class="panel"><p>${menu[3]}</p><p class="muted">画面遷移テスト用です。機能・データは未実装です。</p></div>`;}
function navigate(key){const hash=key==='home'?'#home':'#'+key;if(location.hash===hash)render();else location.hash=hash;}
view.addEventListener('click',e=>{const button=e.target.closest('button[data-route]');if(button)navigate(button.dataset.route);});
document.getElementById('home').addEventListener('click',()=>navigate('home'));window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});
const settingsKey='professional.new.settings.v1';
const defaults={closing:'22:45',loan:50,exchange:50};
function readSettings(){try{return {...defaults,...JSON.parse(localStorage.getItem(settingsKey)||'{}')}}catch(e){return {...defaults}}}
function renderPreferences(){
 const s=readSettings();
 view.innerHTML=`<button type="button" class="back" data-route="home">← ホーム</button><h1>⚙️ 設定</h1><form id="prefs" class="panel"><label>閉店時間<input name="closing" type="time" required></label><label>貸出枚数（1,000円あたり）<input name="loan" type="number" min="1" max="1000" step="1" required></label><label>交換枚数（1,000円あたり）<input name="exchange" type="number" min="1" max="1000" step="1" required></label><p class="muted">例：5.6枚交換なら56枚。初期値は50枚・50枚の仮設定です。</p><button class="back" type="submit">設定を保存</button><p id="saved" role="status"></p></form><div class="panel install"><h2>ホーム画面に追加</h2><p>iPhoneのSafariで開き、共有 → ホーム画面に追加。</p><p>オフライン準備完了の表示を確認してから利用してください。</p><button type="button" class="back" id="update">更新を確認</button><p id="update-result" role="status"></p></div>`;
 const f=document.getElementById('prefs');for(const k of Object.keys(defaults))f.elements[k].value=s[k];
 f.addEventListener('submit',e=>{e.preventDefault();if(!f.reportValidity())return;const data={closing:f.elements.closing.value,loan:Number(f.elements.loan.value),exchange:Number(f.elements.exchange.value)};try{localStorage.setItem(settingsKey,JSON.stringify(data));document.getElementById('saved').textContent='保存しました。'}catch(e){document.getElementById('saved').textContent='保存できませんでした。ブラウザの設定をご確認ください。'}});
 document.getElementById('update').addEventListener('click',async()=>{const status=document.getElementById('update-result');if(!navigator.onLine){status.textContent='オフラインです。';return;}try{if(!('serviceWorker' in navigator))throw Error();const r=await navigator.serviceWorker.getRegistration();if(!r)throw Error();await r.update();status.textContent='更新を確認しました。新しい版がある場合は自動で再読み込みされます。'}catch(e){status.textContent='更新確認に失敗しました。'}});
}
function connection(){document.getElementById('connection').textContent=navigator.onLine?'● オンライン':'○ オフライン';}
window.addEventListener('online',connection);window.addEventListener('offline',connection);connection();
const readyLabel=document.getElementById('offline-ready');readyLabel.textContent='オフライン準備中';
if('serviceWorker' in navigator){let controlled=!!navigator.serviceWorker.controller;let refreshing=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(controlled&&!refreshing){refreshing=true;location.reload();}controlled=true;readyLabel.textContent='オフライン準備完了';});navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{if(navigator.serviceWorker.controller)readyLabel.textContent='オフライン準備完了';}).catch(()=>{readyLabel.textContent='オフライン準備失敗';});}else readyLabel.textContent='オフライン非対応';
render();
