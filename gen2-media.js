(function(root){
 'use strict';
 const slots=[
  {key:'listening-content',label:'听力宝 · 内容获取与管理（整段演示）',file:'rev-listen-store',legacy:['rev-listen-store','rev-listen-list','rev-listen-download']},
  {key:'listening-playback',label:'听力宝 · 播放与理解（整段演示）',file:'rev-listen-player',legacy:['rev-listen-player','rev-listen-ab','rev-listen-settings']},
  {key:'listening-practice',label:'听力宝 · 跟读与反馈（整段演示）',file:'rev-listen-read',legacy:['rev-listen-read','rev-listen-score']},
  {key:'ai-assistant',label:'AI 学习 · 语音助手（整段演示）',file:'gen2-assistant-original',legacy:['gen2-assistant-original','rev-ai-record']},
  {key:'ai-speaking',label:'AI 学习 · 口语陪练（整段演示）',file:'rev-ai-start',legacy:['rev-ai-start','rev-ai-talk']},
  {key:'ai-writing',label:'AI 学习 · 写作指导（整段演示）',file:'rev-writing-start',legacy:['rev-writing-start','rev-writing-loading','rev-writing-result']},
  {key:'feedback-content',label:'状态反馈 · 等待与空内容（整段演示）',file:'rev-state-loading',legacy:['rev-state-loading','rev-state-empty']},
  {key:'feedback-network',label:'状态反馈 · 网络条件（整段演示）',file:'rev-state-network',legacy:['rev-state-network','rev-state-error']},
  {key:'feedback-device',label:'状态反馈 · 设备限制（整段演示）',file:'rev-state-storage',legacy:['rev-state-storage','rev-state-battery']},
  ...[['all','设置总览'],['wifi','Wi-Fi'],['bluetooth','蓝牙'],['volume','音量'],['brightness','亮度'],['multiline','多行扫描'],['storage','空间清理']].map(([name,label])=>({key:'rev-settings-'+name,label:'设置 · '+label+'（640×172 图片或动图）',file:'rev-settings-'+name,legacy:['rev-settings-'+name]}))
 ];
 function mount(host,signal){
  const editing=false,catalog=new Map(),uploads=new Map(),seen=new Set(),visible=new WeakMap(),lastApplied=new WeakMap(),info=new WeakMap();
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');let selecting=false,dead=false,previewURL;
  const panel=document.createElement('section');panel.className='g2-media-manager';panel.id='gen2-media-manager';
  if(editing)panel.innerHTML='<h2>更新本案例图片与动图</h2><p>选择替换位置，预览后保存。保存成功即在线生效，无需重新部署；其他设备刷新后也能看到。</p><button type="button" data-media-pick>从页面选图</button><label>替换位置<select data-media-slot></select></label><div class="g2-media-preview"><img alt="所选位置预览"></div><label>选择图片或 GIF<input type="file" accept="image/gif,image/png,image/jpeg,image/webp" data-media-file></label><p>听力、AI、状态反馈每个入口上传一份完整演示；设置区按卡片上传。建议比例 640×172，单张最大 20 MB，GIF 保留原始播放节奏。</p><div class="g2-media-actions"><button type="button" data-media-save disabled>保存到线上</button><button type="button" data-media-reset>恢复原图</button></div><p role="status" aria-live="polite" data-media-status>正在连接线上素材库…</p>';
  else panel.innerHTML='<a href="https://chen-zhenru-design-portfolio.adroitraven16.chatgpt.site/?project=dictionary-gen2&amp;edit-media=1#gen2-media-manager">更新图片与动图</a>';
  host.querySelector('.rev-elements').append(panel);
  const q=s=>panel.querySelector(s),status=text=>{if(q('[data-media-status]'))q('[data-media-status]').textContent=text;};
  function url(item,still=false){const extension={'image/png':'png','image/gif':'gif','image/jpeg':'jpg','image/webp':'webp'}[item.type];return window.PortfolioImage('assets/gen2-live/'+encodeURIComponent(item.key)+'-'+item.version+(still?'-still.png':'.'+extension));}
  function apply(img){const record=info.get(img),item=record&&uploads.get(record.key);img.toggleAttribute('data-media-uploaded',Boolean(item));img.toggleAttribute('data-media-trim',Boolean(item&&['ai-assistant','ai-speaking'].includes(record.key)));if(!item)return;const paused=img.closest('.case-section')?.dataset.mediaPaused==='true';const still=reduced.matches||document.hidden||visible.get(img)===false||record.still||paused;const src=url(item,still);if(img.getAttribute('src')!==src){lastApplied.set(img,src);img.src=src;}}
  const io=new IntersectionObserver(entries=>{for(const e of entries){visible.set(e.target,e.isIntersecting);apply(e.target);}},{threshold:0});
  function register(img){if(img.closest('.g2-media-manager,.rev-book-shelf'))return;const src=img.getAttribute('src')||'';if(src===lastApplied.get(img))return;const match=src.match(/(?:^|\/)assets\/([^/?]+)\.(png|gif|jpg|jpeg|webp|svg)(?:\?|$)/i);if(!match)return;
   const explicit=img.dataset.g2MediaSlot,mood=img.dataset.revMood,mascot=img.dataset.revMascot,key=explicit||(mood?'mood-'+mood:mascot?'mascot-'+mascot:match[1]);
   const liveAnimation=mascot?'assets/rev-mascot-'+mascot+'.gif':mood?'assets/rev-mood-v2-'+mood+'.gif':'';
   const record={key,src,still:Boolean(liveAnimation&&src!==liveAnimation&&src!==window.PortfolioImage(liveAnimation))};info.set(img,record);
   if(!catalog.has(key)&&!slots.some(slot=>slot.legacy.includes(match[1]))){catalog.set(key,{key,src,label:img.alt.replace(/原始(动效|界面| UI|设计)/g,'')||'案例图片'});if(editing){const option=document.createElement('option');option.value=key;option.textContent=catalog.get(key).label;q('[data-media-other]').append(option);if(catalog.size===1)showPreview();}}
   if(!seen.has(img)){seen.add(img);io.observe(img);}apply(img);updateControls();
  }
  function scan(){host.querySelectorAll('img').forEach(register);}
  function updateControls(){host.querySelectorAll('[data-media-pause]').forEach(button=>{const section=button.closest('.case-section');button.hidden=![...section.querySelectorAll('img')].some(img=>uploads.get(info.get(img)?.key)?.type==='image/gif');});}
  function sync(){for(const img of seen)if(img.isConnected)apply(img);updateControls();}
  async function refresh(){const response=await fetch('assets/gen2-live/manifest.json',{cache:'no-store',signal});if(!response.ok)throw Error('线上素材库暂时无法连接，请稍后重试');const data=await response.json();uploads.clear();for(const item of data.items)uploads.set(item.key,item);sync();return data;}
  function showPreview(){if(!editing)return;const record=catalog.get(q('[data-media-slot]').value);if(!record)return;if(previewURL){URL.revokeObjectURL(previewURL);previewURL=null;}q('[data-media-file]').value='';q('[data-media-save]').disabled=true;const item=uploads.get(record.key);q('.g2-media-preview img').src=item?url(item,reduced.matches):record.src;status(item?'此位置已保存线上替换，可继续更新或恢复原图。':'此位置使用原图。');}
  const watch=new MutationObserver(entries=>{if(dead)return;for(const e of entries){if(e.type==='attributes')register(e.target);else for(const node of e.addedNodes)if(node.nodeType===1){if(node.matches('img'))register(node);node.querySelectorAll('img').forEach(register);}}});
  const optionGroups=new Map();
  slots.forEach(slot=>{catalog.set(slot.key,{key:slot.key,src:'assets/'+slot.file+'.png',label:slot.label});if(editing){const groupName=slot.label.split(' · ')[0];if(!optionGroups.has(groupName)){const group=document.createElement('optgroup');group.label=groupName;q('[data-media-slot]').append(group);optionGroups.set(groupName,group);}const option=document.createElement('option');option.value=slot.key;option.textContent=slot.label;optionGroups.get(groupName).append(option);}});
  if(editing){const other=document.createElement('optgroup');other.label='其他图片与小元素';other.setAttribute('data-media-other','');q('[data-media-slot]').append(other);}
  watch.observe(host,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});scan();if(editing)showPreview();
  host.addEventListener('click',event=>{const button=event.target.closest('[data-media-pause]');if(!button)return;const section=button.closest('.case-section'),paused=section.dataset.mediaPaused!=='true';section.dataset.mediaPaused=String(paused);button.setAttribute('aria-pressed',String(paused));button.textContent=paused?'播放动图':'暂停动图';sync();},{signal});
  refresh().then(()=>{if(editing)showPreview();}).catch(e=>{if(!signal.aborted)status(e.message);});
  document.addEventListener('visibilitychange',()=>{sync();if(!document.hidden)refresh().catch(()=>{});},{signal});reduced.addEventListener('change',sync,{signal});
  if(editing){
   q('[data-media-slot]').addEventListener('change',showPreview,{signal});
   q('[data-media-pick]').addEventListener('click',()=>{selecting=!selecting;host.classList.toggle('g2-media-selecting',selecting);status(selecting?'点击页面中要替换的图片。':'已退出选图。');},{signal});
   host.addEventListener('click',e=>{if(!selecting||e.target.closest('.g2-media-manager'))return;const img=e.target.closest('img');if(!img||!info.has(img))return;e.preventDefault();e.stopImmediatePropagation();const imageKey=info.get(img).key;q('[data-media-slot]').value=slots.find(slot=>slot.legacy.includes(imageKey))?.key||imageKey;selecting=false;host.classList.remove('g2-media-selecting');showPreview();panel.scrollIntoView({behavior:'instant',block:'center'});},{capture:true,signal});
   q('[data-media-file]').addEventListener('change',()=>{const file=q('[data-media-file]').files[0];if(!file)return;if(file.size>20*1024*1024){status('文件超过 20 MB，请选择较小的原始导出文件。');return;}if(previewURL)URL.revokeObjectURL(previewURL);previewURL=URL.createObjectURL(file);q('.g2-media-preview img').src=previewURL;q('[data-media-save]').disabled=false;status('预览中，点击“保存到线上”后生效。');},{signal});
   async function save(reset=false){const key=q('[data-media-slot]').value,file=q('[data-media-file]').files[0];if(!key||(!reset&&!file))return;const save=q('[data-media-save]'),resetButton=q('[data-media-reset]');save.disabled=true;resetButton.disabled=true;status(reset?'正在恢复原图…':'正在保存，请稍候…');
    try{let body;if(!reset){const image=new Image();image.src=URL.createObjectURL(file);try{await image.decode();const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;if(canvas.width*canvas.height>20000000)throw Error('图片尺寸过大，请使用原始界面尺寸');canvas.getContext('2d').drawImage(image,0,0);const still=await new Promise(r=>canvas.toBlob(r,'image/png'));body=new FormData();body.set('file',file);body.set('still',still,'still.png');}finally{URL.revokeObjectURL(image.src);}}
     const response=await fetch('/api/gen2-media/slot/'+encodeURIComponent(key),{method:reset?'DELETE':'PUT',headers:{'x-gen2-media':'1'},body,signal});const result=await response.json();if(!response.ok)throw Error(result.error||'保存失败，请重试');await refresh();if(reset){for(const img of seen){const record=info.get(img);if(record?.key===key){lastApplied.set(img,record.src);img.src=record.src;}}}showPreview();status(reset?'已恢复原图，线上已生效。':'保存成功，线上已生效。其他设备刷新后即可看到。');
    }catch(e){if(!signal.aborted)status(e.message);}finally{save.disabled=!q('[data-media-file]').files[0];resetButton.disabled=false;}}
   q('[data-media-save]').addEventListener('click',()=>save(),{signal});q('[data-media-reset]').addEventListener('click',()=>save(true),{signal});
  }
  signal.addEventListener('abort',()=>{dead=true;watch.disconnect();io.disconnect();if(previewURL)URL.revokeObjectURL(previewURL);seen.clear();},{once:true});
 }
  root.Gen2Media={mount,slots};
})(window);

