"use strict";
const db = archiveData, main = document.querySelector('main'), modal = document.querySelector('dialog');
const labels = ['首页', '战甲图鉴', '武器库', 'MOD', '虚空遗物', '星图', '配卡模拟', '资源', '任务档案', '同伴与载具', '掉落查询', '我的收藏', '全局搜索', '数据与素材来源', '势力档案'];
const paths = ['', 'frames', 'weapons', 'mods', 'relics', 'map', 'build', 'resources', 'quests', 'companions', 'drops', 'saved', 'search', 'about', 'factions'];
const groups = ['', 'Warframes', 'Primary Secondary Melee Arch-Gun Arch-Melee', 'Mods Arcanes', 'Relics', 'Node', '', 'Resources Misc', 'Quests', 'Pets Sentinels Archwing Railjack'];
const icon = (d) => '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="' + d + '"/></svg>';
const arrow = icon('M3 12h17m-7-7 7 7-7 7'), bookmark = icon('M6 3h12v18l-6-4-6 4z');
const esc = (s) => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const get = (id) => document.getElementById(id);
const input = (id) => get(id);
const fav = JSON.parse(localStorage.favorites || '[]');
const heroes = [['Gauss', '高斯', '极速突进', '以速度主宰战场。持续移动为电池充能，释放动能与热能，突破极限。'], ['Wisp', '花甲', '虚空支援', '穿梭于不同维度之间，召唤储能池强化队友，以太阳之力瓦解敌人。'], ['Volt', '伏特', '电能掌控', '驾驭电流，提升小队移动速度，架起电盾阻挡迎面而来的火力。'], ['Mag', '磁力', '磁场控制', '操纵磁场，将敌人拉入攻击范围，撕裂护盾与护甲。']];
let page = 0, slide = 0;
function link(j) { return '<a class="' + (page === j ? 'active' : '') + '" href="#' + paths[j] + '">' + labels[j] + '</a>'; }
function home(j = slide) {
    slide = (j + heroes.length) % heroes.length;
    const [n, h, role, desc] = heroes[slide], id = db.findIndex(x => x.n === n);
    main.innerHTML = `<section class="hero"><div class="scene" style="background-image:url(https://www-static.warframe.com/images/warframes/splash/${n.toLowerCase()}.jpg)"></div><div class="stars"></div><article>
 <small><i></i> FEATURED WARFRAME　 /　 精选战甲</small>
 <h1>${n.toUpperCase()}</h1><h2>${h}<em></em><span>${role}</span></h2><p>${desc}</p>
 <button class="gold" onclick="detail(${id})">查看战甲档案 ${arrow}</button><a class="secondary" href="#frames">全部战甲</a></article>
 <div class="control"><button aria-label="上一位" onclick="home(slide-1)">‹</button><button aria-label="下一位" onclick="home(slide+1)">›</button>　0${slide + 1}<div class="line"><b style="width:${25 * (slide + 1)}%"></b></div>04</div>
 <div class="thumbs">${heroes.map(([name], k) => `<button title="${name}" class="${slide === k ? 'on' : ''}" onclick="home(${k})"><img onerror="this.replaceWith('暂无图像')" src="https://cdn.warframestat.us/img/${name}.png"></button>`).join('')}</div></section>
 <section class="portals"><div class="heading"><i></i>档案索引 <small>ARCHIVE INDEX</small><hr><a href="#search">浏览全部　↗</a></div><div class="grid">${['Excalibur.png', 'SomaPrime.png', 'RifleDamageAmountMod.jpg', 'RelicAxiA.png'].map((pic, k) => `<a class="portal p${k}" href="#${paths[k + 1]}"><img onerror="this.replaceWith('暂无图像')" src="https://cdn.warframestat.us/img/${pic}"><small>0${k + 1} / ${['WARFRAMES', 'WEAPONS', 'MODS', 'RELICS'][k]}</small><h3>${['战甲图鉴', '武器库', 'MOD 模组', '虚空遗物'][k]}</h3>${arrow}</a>`).join('')}</div>
 <div class="links">${[6, 10, 5, 7, 8, 9, 14].map(link).join('')}</div></section>`;
    equipHud(db[id]);
}
const eras = { Lith: '古纪', Meso: '前纪', Neo: '中纪', Axi: '后纪', Requiem: '安魂', Vanguard: '先锋', Void: '其他' };
const grades = { Intact: '完整', Exceptional: '优良', Flawless: '无暇', Radiant: '光辉' };
function era(x) { return eras[x.n.split(' ')[0]] || '其他'; }
function grade(x) { return grades[x.n.split(' ').at(-1)] || ''; }
function displayName(x) {
    if (x.c !== 'Relics')
        return x.n;
    return x.n === 'Void Relic' ? '虚空遗物' : x.h?.includes('遗物') ? x.h : era(x) + ' ' + x.n.split(' ')[1] + ' 遗物';
}
function relicLabel(x) { return [displayName(x), grade(x)].filter(Boolean).join(' · '); }
const eraOrder = Object.values(eras);
const gradeOrder = Object.values(grades);
const textIndex = db.map(x => [x.c === 'Relics' ? [displayName(x).replace(/\s/g, ''), grade(x), x.n.replace(/\s/g, '')].join(' ') : '', x.n, x.h, x.a, x.s.区域, ...(x.r || []).flat(), ...x.l.flat()].join(' ').toLowerCase());
function pic(x) {
    if (x.c === 'Node')
        return `<div class="node-icon">${rings}<b>⌖</b><small>${esc(x.s.任务类型 || x.s.区域)}</small></div>`;
    const local = x.c === 'Warframes' || ['SomaPrime.png', 'RifleDamageAmountMod.jpg', 'RelicAxiA.png'].includes(x.i || '');
    return x.i ? `<img loading="lazy" src="${local ? 'https://cdn.warframestat.us/img/' : 'https://cdn.warframestat.us/img/'}${encodeURIComponent(x.i)}" onerror="this.replaceWith('暂无图像')">` : '◇';
}
function title(x) { return esc(x.h && x.h !== x.n ? x.h : x.a || x.t); }
let list = false;
function catalog() {
    const ids = db.map((_, i) => i).filter(i => page === 11 ? fav.includes(i) : page === 10 ? db[i].l.length || db[i].r : !groups[page] || groups[page].split(' ').includes(db[i].c));
    const filter = (x) => String(page === 5 ? x.s.区域 : page === 3 ? x.s.适用 || x.t : page === 4 ? era(x) : x.c);
    if (page === 4)
        ids.sort((a, b) => {
            const x = db[a], y = db[b];
            return eraOrder.indexOf(era(x)) - eraOrder.indexOf(era(y)) || displayName(x).localeCompare(displayName(y), 'zh', { numeric: true }) || gradeOrder.indexOf(grade(x)) - gradeOrder.indexOf(grade(y));
        });
    function select(id, name, arr) { return '<select id="' + id + '"><option value="">' + name + '</option>' + [...new Set(arr)].filter(Boolean).sort((a, b) => page === 4 ? eraOrder.indexOf(a) - eraOrder.indexOf(b) : a.localeCompare(b)).map(v => '<option>' + esc(v) + '</option>').join('') + '</select>'; }
    get('body').innerHTML = `<div class="filters"><input type="search" id="q" placeholder="${page === 10 || page === 4 ? '输入部件、物品或节点' : '搜索中文名 / English'}">${select('category', page === 5 ? '所有星球' : page === 4 ? '全部纪元' : '全部类别', ids.map(i => filter(db[i])))}${page === 3 ? select('rare', '全部稀有度', ids.map(i => String(db[i].s.稀有度 || ''))) : ''}<select id="sort"><option>默认排序</option><option>A → Z</option><option>Z → A</option></select>${page === 4 ? select('grade', '全部精炼等级', gradeOrder) : '<label><input type="checkbox" id="prime"> Prime</label>'}<button id="layout">切换视图</button></div><p id="count"></p><div id="items"></div><div id="pager"></div>`;
    function show(offset = 0) {
        const q = input('q').value.toLowerCase().trim(), f = input('category').value, sort = input('sort').value;
        let matches = ids.filter(i => {
            const x = db[i];
            return (!f || filter(x) === f) && (page === 4 ? (!input('grade').value || input('grade').value === grade(x)) : !input('prime').checked || /prime/i.test(x.n)) && (!q || textIndex[i].includes(q) || (page === 3 && x.m?.at(-1)?.includes(q))) && (page !== 3 || !input('rare').value || x.s.稀有度 === input('rare').value);
        });
        if (sort.includes('→'))
            matches.sort((i, j) => db[i].n.localeCompare(db[j].n) * (sort.startsWith('A') ? 1 : -1));
        else if (q)
            matches.sort((i, j) => Number(db[j].n.toLowerCase().includes(q) || db[j].h?.includes(q) || db[j].a?.includes(q) || false) - Number(db[i].n.toLowerCase().includes(q) || db[i].h?.includes(q) || db[i].a?.includes(q) || false));
        get('count').textContent = matches.length + ' 条记录　' + (matches.length ? '第 ' + (offset / 24 + 1) + ' / ' + Math.ceil(matches.length / 24) + ' 页' : '暂无匹配档案');
        get('items').className = list ? 'list' : 'grid';
        get('items').innerHTML = matches.slice(offset, offset + 24).map(i => {
            const x = db[i];
            return `<button onclick="detail(${i})"><div class="image">${pic(x)}</div><strong>${esc(displayName(x))}</strong><span>${x.c === 'Relics' ? grade(x) || '虚空遗物' : title(x) + ' · ' + esc(x.s.区域 || x.c)} ${fav.includes(i) ? '★' : ''}</span></button>`;
        }).join('');
        get('pager').innerHTML = '<button id="prev" ' + (offset ? '' : 'disabled') + '>上一页</button> <button id="next" ' + (offset + 24 < matches.length ? '' : 'disabled') + '>下一页</button>';
        for (const key of ['prev', 'next'])
            get(key).onclick = () => { show(offset + (key === 'prev' ? -24 : 24)); scrollTo(0, 0); };
    }
    get('body').oninput = () => show();
    get('layout').onclick = () => { list = !list; get('items').className = list ? 'list' : 'grid'; };
    show();
    if (page === 12)
        input('q').focus();
}
function detail(id) {
    const x = db[id];
    const section = (name, html) => html ? '<h3>' + name + '</h3>' + html : '';
    const pair = (a, b) => '<div class="pair"><span>' + esc(a) + '</span><b>' + esc(b) + '</b></div>';
    modal.innerHTML = `<button class="close" onclick="modal.close()">×</button><small>${x.c === 'Relics' ? '虚空遗物 / ' + esc(x.n) : esc(x.c) + ' / ' + esc(x.t)}</small><h2>${x.c === 'Relics' ? esc(relicLabel(x)) : esc(x.n) + '　' + title(x)}</h2>
 <button id="save">${fav.includes(id) ? '★ 已收藏' : '☆ 收藏'}</button> ${[1, 2].some(j => groups[j].split(' ').includes(x.c)) ? `<a class="secondary" href="#build/${id}">开始配卡</a>` : ''}
 <div class="image">${pic(x)}</div><p>${esc(x.d)}</p>
 ${Object.entries(x.s).map(([k, v]) => pair(k, v)).join('')}
 ${section('被动技能', esc(x.p))}${section('技能', x.b?.map(([n, h, d]) => '<h4>' + esc(n) + '　' + esc(h) + '</h4>' + esc(d)).join(''))}
 ${section('升级效果', x.m?.map((m, i) => pair('Lv. ' + i, m)).join(''))}
 ${section('遗物奖励', x.r?.map(([n, h, v]) => pair(n + ' ' + (h || ''), v + '%')).join(''))}
 ${section('制作需求', x.u?.map(([n, v]) => pair(n, '× ' + v)).join(''))}
 ${section('获取途径 / 部件掉落', x.l.map(([n, v, t]) => pair((t || '') + ' ' + n, v == null ? '—' : v + '%')).join(''))}
 <p>WFCD · 1.1276.74　${x.w?.startsWith('https://') ? '<a target="_blank" rel="noopener" href="' + esc(x.w) + '">Wiki ↗</a>' : ''}</p>`;
    if (x.c === 'Node') {
        const drops = db.flatMap(item => item.l.filter(([where]) => where?.toLowerCase().includes('/' + x.n.toLowerCase() + ' (')).map(([where, v, t]) => pair((item.c === 'Relics' ? relicLabel(item) : t || item.n) + ' · ' + where, v + '%')));
        modal.insertAdjacentHTML('beforeend', section('节点掉落记录', drops.join('')));
    }
    get('save').onclick = () => { fav.includes(id) ? fav.splice(fav.indexOf(id), 1) : fav.push(id); localStorage.favorites = JSON.stringify(fav); get('save').textContent = fav.includes(id) ? '★ 已收藏' : '☆ 收藏'; if (page === 11)
        catalog(); };
    modal.showModal();
    modal.scrollTop = 0;
    scanDetail(x);
}
function builder() {
    const parts = location.hash.split('/').slice(1);
    const options = (check) => db.map((x, i) => check(x) ? '<option value="' + i + '">' + esc(x.n) + ' · ' + title(x) + (x.m ? ' Lv.' + (x.m.length - 1) : '') + '</option>' : '').join('');
    const equipment = options(x => [1, 2].some(k => groups[k].split(' ').includes(x.c)));
    const mods = options(x => x.c === 'Mods' && Number(x.s.基础消耗) >= 0 && !!x.m?.length);
    const start = Number(parts[0] || db.findIndex(x => x.n === 'Gauss'));
    get('body').innerHTML = `<p>普通槽容量估算 · 同极性减半向上取整，异极性增加 25% 四舍五入。可手动设置极性，兼容性、光环、架势及属性联动未模拟。</p>
 <div class="filters"><select id="gear">${equipment}</select>容量上限 <input type="number" min="0" max="100" id="cap" value="60"><strong id="total"></strong></div><div id="slots"></div><p><button id="store">保存到本机</button> <button id="load">读取配置</button> <button id="share">复制分享链接</button></p><input readonly id="url" placeholder="分享链接"></input>`;
    input('gear').value = String(start);
    if (!input('gear').value)
        input('gear').value = String(db.findIndex(x => x.n === 'Gauss'));
    input('cap').value = String(Number(parts[1]) || 60);
    const polarities = ['无', 'madurai', 'vazarin', 'naramon', 'zenurik', 'unairu', 'penjaga', 'umbra'];
    get('slots').insertAdjacentHTML('beforebegin', '<p><input type="search" id="modQuery" placeholder="按中英文名筛选槽位 MOD"></p>');
    const slots = Array.from({ length: 8 }, (_, i) => i);
    input('modQuery').oninput = () => {
        const q = input('modQuery').value.trim().toLowerCase();
        for (const i of slots) {
            const sel = get('m' + i);
            for (const opt of sel.options)
                opt.hidden = !!opt.value && !opt.selected && !opt.text.toLowerCase().includes(q);
        }
    };
    get('slots').innerHTML = slots.map(i => `<div draggable="true"><small>SLOT 0${i + 1}</small><select id="m${i}"><option value="">选择 MOD</option>${mods}</select><select id="p${i}">${polarities.map(v => '<option>' + v + '</option>').join('')}</select> <input type="number" min="0" id="v${i}" value="0"><p id="cost${i}"></p></div>`).join('');
    function reset() { slots.forEach(i => { input('p' + i).value = db[+input('gear').value].o?.[i] || '无'; }); }
    reset();
    let drag = 0;
    for (const i of slots) {
        const [m, p, v] = (parts[i + 2] || '').split(',');
        if (m)
            input('m' + i).value = m;
        if (p)
            input('p' + i).value = polarities[+p] || '无';
        input('v' + i).value = v || '0';
        const box = input('m' + i).parentElement;
        box.ondragstart = () => { drag = i; };
        box.ondragover = e => e.preventDefault();
        box.ondrop = e => { e.preventDefault(); for (const k of ['m', 'v']) {
            const a = input(k + i), b = input(k + drag);
            [a.value, b.value] = [b.value, a.value];
        } update(); };
    }
    function update() {
        let total = 0;
        const hash = ['#build', input('gear').value, input('cap').value];
        for (const i of slots) {
            const m = input('m' + i).value, p = input('p' + i).value, v = input('v' + i), x = db[+m];
            v.max = String(m ? x.m.length - 1 : 0);
            v.value = String(Math.max(0, Math.min(+v.max, Math.floor(+v.value))));
            const base = Number(x.s.基础消耗) + Number(v.value), pol = x.s.极性;
            const cost = !m ? 0 : !p || p === '无' ? base : p === pol ? Math.ceil(base / 2) : Math.round(base * 1.25);
            get('cost' + i).textContent = m ? pol + ' · ' + cost + ' 点　' + x.m[+v.value] : '空槽';
            total += cost;
            hash.push([m, polarities.indexOf(p), v.value].join(','));
        }
        get('total').textContent = total + ' / ' + input('cap').value + (total > +input('cap').value ? ' 超出容量' : '');
        input('url').value = location.href.split('#')[0] + hash.join('/');
    }
    input('gear').onchange = () => { reset(); update(); };
    get('body').oninput = update;
    get('store').onclick = () => { localStorage.build = input('url').value.split('#')[1]; get('store').textContent = '已保存'; };
    get('load').onclick = () => { if (localStorage.build) {
        location.hash = localStorage.build;
        builder();
    }
    else
        get('load').textContent = '暂无配置'; };
    get('share').onclick = async () => { input('url').select(); try {
        await navigator.clipboard.writeText(input('url').value);
        get('share').textContent = '已复制';
    }
    catch {
        get('share').textContent = '请手动复制';
    } };
    update();
}
function render() {
    modal.close();
    page = Math.max(0, paths.indexOf(location.hash.slice(1).split('/')[0]));
    document.querySelector('header').innerHTML = `<a href="#" class="brand"><svg viewBox="0 0 52 50" width="46" fill="none" stroke="currentColor" stroke-width="2"><path d="M26 2 39 20 26 45 13 20Z M2 10 26 34 50 10 41 30 26 45 11 30Z"/><path fill="currentColor" d="m26 14 4 7-4 6-4-6Z"/></svg><div>ORIGIN SYSTEM<small>TENNO ARCHIVE</small></div></a><nav>${[0, 1, 2, 3, 4, 5, 6].map(link).join('')}</nav><div class="actions"><a href="#search" aria-label="搜索">${icon('M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0m-2 6 6 6')} <kbd>/</kbd></a><a href="#saved" title="我的收藏">${bookmark}</a><details><summary aria-label="更多">${icon('M2 5h20M2 12h20M2 19h20')}</summary><aside>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 13].map(link).join('')}</aside></details></div>`;
    if (!page)
        home();
    else {
        main.innerHTML = '<section class="inner"><small>ORIGIN SYSTEM　 /　 ' + paths[page].toUpperCase() + '</small><h2>' + labels[page] + '</h2><div id="body"></div></section>';
        if (page === 6)
            builder();
        else if (page === 13)
            get('body').innerHTML = `<p>非官方粉丝档案 · 静态快照 2026-12-25 · 未同步实时更新。中文名含玩家别称，部分字段缺失或含原始占位符。资料以游戏内为准。</p><p><a href="https://github.com/WFCD/warframe-items">WFCD / warframe-items 1.1276.74 ↗</a>　属性、翻译、掉落。图片来自 cdn.warframestat.us/img/，战甲场景来自 <a href="https://www.warframe.com/en/game/warframes/gauss">Warframe 官方战甲页 ↗</a>。版权归原权利人所有，图片由外部来源加载。</p><p><a href="https://www.warframe.com/en/updates">官方更新 ↗</a>　<a href="https://www.warframe.com/en/news/new-player-guide">新手指南 ↗</a>　<a href="https://www.warframe.com/droptables">官方掉落表 ↗</a></p>`;
        else if (page === 14)
            get('body').innerHTML = ['Tenno · 天诺｜在 Lotus 引导下驾驭战甲的战士。', 'Grineer · 克隆尼｜由双子女皇统治的克隆军团，常驻地球与土星。', 'Corpus · 科普斯｜崇尚利润的商业势力，广泛部署机器人与能量武器。', 'Infested · 感染者｜侵蚀有机体和机械的感染群体，在火卫二大量出现。', 'Orokin · 奥罗金｜古老帝国的遗迹与技术仍散布于始源星系。', 'Sentient · 灵煞｜适应性极强的机械生命，与远古之战密切相关。', 'Entrati · 英择谛｜生活在火卫二殁世幽都的奥罗金家族。'].map(s => '<h3>' + s.split('｜')[0] + '</h3><p>' + s.split('｜')[1] + '</p>').join('');
        else
            catalog();
    }
    scrollTo({ top: 0, behavior: 'instant' });
    mountTerminal();
}
window.onhashchange = render;
window.onkeydown = e => { if (e.key === '/' && !modal.open && !['INPUT', 'SELECT'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    location.hash = 'search';
} };
document.addEventListener('click', e => { if (e.target === modal)
    modal.close(); if (!e.target.closest('details'))
    document.querySelector('details').open = false; });
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const fine = matchMedia('(pointer:fine) and (min-width:941px)');
const root = document.documentElement;
document.body.insertAdjacentHTML('afterbegin', '<canvas id="space" aria-hidden="true"></canvas><div id="pointer"></div><div id="progress"></div><div id="wipe"></div>');
const space = get('space');
const ctx = space.getContext('2d');
const rings = `<svg aria-hidden="true" class="scope" viewBox="-305 -305 610 610" fill="none" stroke="currentColor">
 <circle r="266" stroke-opacity=".36"/><circle r="250" stroke-dasharray="1 7" stroke-width="5"/>
 <g class="orbit"><circle r="277" stroke-dasharray="130 12 20 33 4 40 60 135" stroke-width="2"/><circle r="289" stroke-dasharray="1 29" stroke-width="8"/></g>
 <g class="reverse" stroke="var(--g)"><circle r="261" stroke-width="4" stroke-dasharray="14 3 2 3 2 3 2 3 48 330"/><circle r="233" stroke-dasharray="54 312"/></g>
 ${[0, 90, 180, 270].map(r => `<path transform="rotate(${r})" d="M-7-292 0-282 7-292Z M0-274v38 M-15-245h30"/>`).join('')}</svg>`;
function equipHud(x) {
    const hero = main.querySelector('.hero');
    hero.classList.toggle('centered', slide !== 0);
    hero.insertAdjacentHTML('beforeend', `<div class="lattice"></div><div class="instrument" aria-hidden="true">${rings}<div class="sweep"></div><div class="reticle"></div></div>
 <div class="readout"><b>◆　TARGET LOCK</b><br>WF — 0${slide + 1}　 //　${x.n.toUpperCase()}<br><span id="coords">X 0000　Y 0000</span></div>
 <div class="datum">ORIGIN　 /　 01　 ━━━━━　 ARSENAL　 +</div>
 <div class="radar" aria-hidden="true"><b></b></div><div class="ruler"></div>`);
    hero.querySelector('article p').insertAdjacentHTML('afterend', `<div class="vitals">${['生命', '护盾', '护甲', '能量'].map((s, i) => `<div><small>${['HP', 'SHD', 'ARM', 'EN'][i]}　${s}</small><strong>${x.s[s]}</strong><div><b style="width:${Number(x.s[s]) / 5}%"></b></div></div>`).join('')}</div>`);
    const title = hero.querySelector('h1');
    const name = title.textContent;
    title.setAttribute('aria-label', name);
    title.innerHTML = [...name].map((c, k) => `<span aria-hidden="true" style="animation-delay:${k * 54}ms">${c}</span>`).join('');
    hero.querySelectorAll('.thumbs button').forEach((el, k) => el.setAttribute('aria-label', heroes[k][0]));
    hero.querySelector('.scene').append(space);
    scrollHud();
}
function scanDetail(x) {
    const image = modal.querySelector('.image');
    image.insertAdjacentHTML('beforeend', rings + '<div class="sweep"></div>');
    if (x.m?.length) {
        const levels = x.m;
        image.insertAdjacentHTML('afterend', '<div class="level"><label>MOD 等级 <output id="rank"></output><input type="range" id="slider" min="0" max="' + (levels.length - 1) + '" value="' + (levels.length - 1) + '"></label><p id="effect"></p></div>');
        const update = () => { const r = +input('slider').value; get('rank').textContent = String(r); get('effect').textContent = levels[r]; };
        input('slider').oninput = update;
        update();
    }
}
function chart() {
    const sel = get('category');
    const regions = ['水星', '金星', '地球', '月球', '火星', '火卫二', '谷神星', '木星', '土星', '天王星', '海王星', '冥王星'];
    const positions = [[10, 43], [18, 66], [26, 32], [33, 57], [40, 77], [47, 41], [54, 18], [61, 62], [70, 35], [78, 72], [86, 48], [94, 23]];
    const route = positions.map(([x, y]) => x + ',' + y).join(' ');
    get('body').insertAdjacentHTML('afterbegin', `<section class="chart"><small>ORBITAL INDEX　 /　 区域导航示意</small><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline fill="none" stroke="currentColor" stroke-width=".3" stroke-dasharray="1 1" points="${route}"/></svg>${regions.map((s, i) => `<button style="left:${positions[i][0]}%;top:${positions[i][1]}%;--hue:${[28, 46, 192, 218, 10, 8, 43, 30, 41, 184, 216, 39][i]};--size:${[16, 26, 34, 14, 27, 17, 18, 51, 44, 28, 31, 16][i]}px">${s}</button>`).join('')}</section>`);
    const buttons = document.querySelectorAll('.chart button');
    buttons.forEach(btn => btn.onclick = () => {
        sel.value = btn.textContent === sel.value ? '' : btn.textContent;
        sel.dispatchEvent(new Event('input', { bubbles: true }));
    });
    sel.addEventListener('input', () => buttons.forEach(b => b.classList.toggle('chosen', sel.value === b.textContent)));
}
function mountTerminal() {
    root.style.setProperty('--ice', ['#7ef5fa', '#81e6ef', '#ffb568', '#cdb1ff', '#ffdc92', '#79eaff', '#86f8cf'][page] || '#8dd6ff');
    document.body.dataset.mode = String(page);
    if (page)
        document.body.prepend(space);
    if (page === 5)
        chart();
    if (!reduced.matches)
        get('wipe').animate([{ transform: 'translateY(-100%)' }, { transform: 'translateY(100vh)' }], { duration: 520, easing: 'ease-out' });
    scrollHud();
    resizeSky();
}
function scrollHud() {
    const max = root.scrollHeight - innerHeight;
    get('progress').style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
    if (!page && !reduced.matches)
        root.style.setProperty('--depth', String(Math.min(1, scrollY / innerHeight)));
}
addEventListener('scroll', scrollHud, { passive: true });
const sparks = Array.from({ length: 135 }, () => [Math.random(), Math.random(), Math.random()]);
let raf = 0, last = -100, px = 0, py = 0;
function resizeSky() {
    space.width = space.clientWidth;
    space.height = space.clientHeight;
    cancelAnimationFrame(raf);
    last = -100;
    paint(performance.now());
}
function paint(now) {
    if (document.hidden)
        return;
    const quiet = reduced.matches;
    if (!quiet)
        raf = requestAnimationFrame(paint);
    if (now - last < (fine.matches ? 32 : 65))
        return;
    last = now;
    const w = space.width, h = space.height, t = quiet ? 0 : now / 1000;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = getComputedStyle(root).getPropertyValue('--ice');
    for (const [x, y, z] of sparks.slice(0, fine.matches ? 135 : 43)) {
        const a = (x * w + t * (2 + z * 9) + px * z + 30) % w, b = (y * h + h - t * (3 + z * 7) % h + py * z + 30) % h;
        ctx.globalAlpha = .12 + .62 * z;
        ctx.fillRect(a, b, page === 2 ? z * 22 : z * 2 + .6, z * 1.7 + .5);
    }
    ctx.globalAlpha = .15;
    ctx.strokeStyle = ctx.fillStyle;
    if (page === 5 || page === 4) {
        for (let j = 1; j < 10; j++) {
            ctx.beginPath();
            ctx.ellipse(w * .63, h * .3, j * w * .09, j * h * .08, -.22 + t * .01, 0, Math.PI * 2);
            ctx.stroke();
        }
    }
    else if (page === 1 || page === 6) {
        for (let i = -16; i <= 16; i++) {
            ctx.beginPath();
            ctx.moveTo(w * .55 + i * 48, 0);
            ctx.lineTo(w * .45 + i * 150, h);
            ctx.stroke();
        }
        for (let i = 0; i < 18; i++) {
            const y = ((i + t * .35) % 18 / 18) ** 2 * h;
            ctx.fillRect(0, y, w, 1);
        }
    }
    else if (page !== 3) {
        for (let j = 0; j < 4; j++) {
            ctx.beginPath();
            for (let x = 0; x <= w; x += 12)
                ctx.lineTo(x, h * (.62 - j * .012) + Math.sin(x * .005 + t * .3 + j * .2) * 50 - x * .13);
            ctx.stroke();
        }
    }
}
addEventListener('resize', resizeSky);
document.addEventListener('visibilitychange', resizeSky);
reduced.onchange = () => { root.style.setProperty('--depth', '0'); resizeSky(); };
let target = null, trailTime = 0;
function clearTilt() {
    target?.style.removeProperty('transform');
    target = null;
}
document.addEventListener('pointermove', e => {
    if (!fine.matches || reduced.matches || e.pointerType === 'touch')
        return;
    const { clientX: x, clientY: y } = e;
    const el = e.target;
    const pointer = get('pointer');
    pointer.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    pointer.classList.toggle('hot', !!el.closest('button,a,summary'));
    pointer.hidden = modal.open;
    px = (x / innerWidth - .5) * 22;
    py = (y / innerHeight - .5) * 15;
    root.style.setProperty('--dx', px + 'px');
    root.style.setProperty('--dy', py + 'px');
    if (!page)
        get('coords').textContent = 'X ' + String(Math.round(x)).padStart(4, '0') + '　Y ' + String(Math.round(y)).padStart(4, '0');
    const card = el.closest('.portal,#items.grid button,.gold,dialog .image');
    if (target !== card)
        clearTilt();
    if (card) {
        target = card;
        const rect = card.getBoundingClientRect(), u = (x - rect.left) / rect.width, v = (y - rect.top) / rect.height;
        card.style.setProperty('--spot', u * 100 + '% ' + v * 100 + '%');
        card.style.transform = card.matches('.gold') ? 'translate(' + (u - .5) * 10 + 'px,' + (v - .5) * 8 + 'px)' : 'perspective(850px) rotateX(' + (0.5 - v) * 11 + 'deg) rotateY(' + (u - .5) * 14 + 'deg)';
    }
    if (!modal.open && performance.now() - trailTime > 46) {
        trailTime = performance.now();
        const dot = document.createElement('div');
        dot.className = 'echo';
        dot.style.left = x + 'px';
        dot.style.top = y + 'px';
        document.body.append(dot);
        dot.animate([{ opacity: .65 }, { opacity: 0, transform: 'scale(2.8)' }], 320).onfinish = () => dot.remove();
    }
});
document.documentElement.onpointerleave = () => { clearTilt(); get('pointer').hidden = true; };
render();
if (!location.hash && !reduced.matches && !sessionStorage.booted) {
    sessionStorage.booted = '1';
    const boot = document.createElement('button');
    boot.id = 'boot';
    boot.innerHTML = '<span>ORIGIN SYSTEM</span><b></b><small>跳过启动　[ ESC ]</small>';
    document.body.append(boot);
    const states = ['SYSTEM BOOTING', 'TENNO IDENTIFIED', 'VOID ENERGY DETECTED', 'ARSENAL ONLINE', 'ORIGIN SYSTEM CONNECTED'];
    let step = 0;
    boot.querySelector('b').textContent = states[step];
    const timer = setInterval(() => { if (++step >= states.length)
        finish();
    else
        boot.querySelector('b').textContent = states[step]; }, 300);
    function finish() { clearInterval(timer); boot.remove(); document.removeEventListener('keydown', finish); removeEventListener('hashchange', finish); if (!page)
        home(); }
    boot.onclick = finish;
    document.addEventListener('keydown', finish);
    addEventListener('hashchange', finish);
    boot.focus();
}
