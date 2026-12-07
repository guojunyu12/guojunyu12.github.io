// 生成三个版本共用的页面块，放进页面里预留的占位元素。必须在 core.js 之前加载。
// 界面文字一律写成 t('中文')：英文页先加载 data/en.js（window.T 词典），中文页不加载，原样返回中文。
(function(){
  var t = window.t = function(s){ return (window.T && window.T[s]) || s; };
  function svg(d){ return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }
  var svgA = svg;
  var MAIL = '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>';
  var COPY = '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>';
  function mail(addr){
    return '<span class="mail primary"><a href="mailto:' + addr + '">' + svg(MAIL) + addr + '</a>' +
      '<button class="copy" type="button" data-copy="' + addr + '" aria-label="' + t('复制邮箱') + '" title="' + t('复制') + '">' + svg(COPY) + '</button></span>';
  }
  var FACTS = [
    ['<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>', '方向', 'AI 产品设计'],
    ['<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>', '学历', '计算机科学与技术 · 本科'],
    ['<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>', '技术', 'Java 后端开发'],
    ['<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>', '专长', 'Agent 与 RAG 评测']
  ];
  var LEAD = '我在北京央广时代负责 AI 产品，帮运营团队整改被驳回的视频广告，也帮企业员工从内部资料里找答案。工作之外，我做了梗屿，让写作者可以给文章配图、制作表情。';
  var PROOFS = [
    ['≈75', '%', '广告整改交付周期缩短，从约 2 天到半天', 'cases/ad-review-agent.html'],
    ['80', '%', '知枢在自建常见问答评测集上的回测通过率', 'cases/zhishu-rag.html'],
    ['100', '张', '梗屿单次语义匹配可筛选的候选素材上限', 'cases/moodisle.html']
  ];
  var BASE = window.BASE || '', ZH = window.SITE_LANG !== 'en';
  var EMAIL = 'guojunyu201909@163.com';
  var APPLY = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(t('关于 AI 产品的交流'));
  var put = function(id, html){ var el = document.getElementById(id); if(el) el.innerHTML = html; };

  put('idrow',
    '<div class="reach" id="contact">' + mail(EMAIL) +
    '<a class="cv" href="https://gjy004.icu/">' + t('体验梗屿') + ' ↗</a>' +
    '<a class="cv" href="https://github.com/guojunyu12">GitHub ↗</a></div>');
  put('lead', t(LEAD));
  put('proofs', PROOFS.map(function(p){ return '<li><a href="' + BASE + (ZH ? '' : 'en/') + p[3] + '"><b>' + p[0] + '<i>' + t(p[1]) + '</i></b><span>' + t(p[2]) + '</span></a></li>'; }).join(''));
  put('facts', FACTS.map(function(f){ return '<li>' + svg(f[0]) + '<span class="k">' + t(f[1]) + '</span><b>' + t(f[2]) + '</b></li>'; }).join(''));
  put('studio',
    '<div class="panel">' +
      '<div class="field"><span class="flab" id="model-lab">' + t('选择项目') + '</span><div class="picker">' +
        '<button class="pick" id="pick" type="button" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="model-lab pick"></button>' +
        '<ul class="menu" id="menu" role="listbox" aria-labelledby="model-lab" hidden></ul></div></div>' +
      '<div class="field"><span class="flab">' + t('项目') + '</span><dl class="brief" id="brief"></dl></div>' +
      '<div class="field"><span class="flab">' + t('项目信息') + '</span><dl class="params" id="params"></dl></div>' +
    '</div>' +
    '<div class="canvas"><div class="out" id="bench" aria-live="polite"></div></div>');
  put('sections',
    '<section class="sec" id="projects"><div class="sec-h"><h2>' + t('项目') + '</h2></div><ul class="plist" id="plist"></ul></section>' +
    '<section class="sec" id="works"><div class="sec-h"><h2>' + t('作品') + '</h2><div class="shelf-nav"><button type="button" class="sn" data-dir="-1" aria-label="' + t('往前翻') + '">' + svgA('<path d="m15 18-6-6 6-6"/>') + '</button><button type="button" class="sn" data-dir="1" aria-label="' + t('往后翻') + '">' + svgA('<path d="m9 18 6-6-6-6"/>') + '</button></div></div><div class="shelf" id="shelf" role="list" aria-label="' + t('作品书架') + '"></div></section>' +
    '<section class="sec" id="exp-sec"><div class="sec-h"><h2>' + t('经历') + '</h2></div><dl class="exp" id="exp"></dl></section>' +
    '<section class="sec apply" id="apply"><div class="apply-in">' +
      '<div><h2>' + t('想聊聊 AI 产品？<br>给我写封邮件') + '</h2></div>' +
      '<div class="ap-cta"><a class="ap-btn" href="' + APPLY + '">' + svg(MAIL) + t('写邮件给我') + '<span class="rp" aria-hidden="true"></span></a>' +
      '<span class="cursor" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 2.5 19.5 12l-6.6 1.6-3.4 6.4z" fill="#fff" stroke="#000" stroke-width="1.4" stroke-linejoin="round"/></svg></span></div>' +
    '</div></section>');
  // 「常见问题」写在页面源码里（给爬虫和 AI 引擎读），这里把它挪到经历下面、联系上面
  var fq = document.getElementById('faq'), ap = document.getElementById('apply'); if(fq && ap) ap.parentNode.insertBefore(fq, ap);
  document.body.insertAdjacentHTML('beforeend', '<div class="modal" id="modal" role="dialog" aria-modal="true" aria-label="' + t('作品详情') + '"><div class="sheet" id="sheet"></div></div>');
})();
