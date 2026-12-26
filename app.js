'use strict';
const menus=[['machines','🔍','機種検索','機種別の情報'],['time','🕐','今から打つなら','時間帯別の条件一覧'],['morning','☀️','朝一ランキング','リセット条件別'],['zones','🎯','ゾーン','ゾーン情報'],['setting','📊','設定判別','機種別カウンター'],['theory','🧠','内部仕様・仮説','根拠と検証情報'],['ledger','💰','収支管理','記録と集計'],['preferences','⚙️','設定','交換率・閉店時間']];
const view=document.getElementById('view');
function render(){const key=location.hash.slice(1);const menu=menus.find(m=>m[0]===key);if(!menu){view.innerHTML='<h1>ホーム</h1><p class="muted">メニューを選択してください</p><div class="grid">'+menus.map(m=>`<button type="button" class="tile" data-route="${m[0]}"><span class="icon" aria-hidden="true">${m[1]}</span><strong>${m[2]}</strong><small>${m[3]}</small></button>`).join('')+'</div>';return;}view.innerHTML=`<button type="button" class="back" data-route="home">← ホーム</button><h1>${menu[1]} ${menu[2]}</h1><div class="panel"><p>${menu[3]}</p><p class="muted">画面遷移テスト用です。機能・データは未実装です。</p></div>`;}
function navigate(key){const hash=key==='home'?'#home':'#'+key;if(location.hash===hash)render();else location.hash=hash;}
view.addEventListener('click',e=>{const button=e.target.closest('button[data-route]');if(button)navigate(button.dataset.route);});
document.getElementById('home').addEventListener('click',()=>navigate('home'));window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);});render();
