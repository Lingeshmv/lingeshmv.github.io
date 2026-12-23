/* Shows every project in github.com/Lingeshmv/projects under My work, newest first.
   To add one, add its folder there with a project.json inside. Nothing changes here. */
(async()=>{
 const box=document.getElementById('repo'),repo='Lingeshmv/projects';
 const make=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
 const link=(text,href)=>{const a=make('a',text,'pill');a.href=href;return a};
 const read=async url=>{const r=await fetch(url);if(!r.ok)throw Error(r.status);return r.json()};
 try{
  const folders=(await read(`https://api.github.com/repos/${repo}/contents`)).filter(f=>f.type=='dir'&&f.name[0]!='.');
  const found=await Promise.allSettled(folders.map(async f=>({folder:f.name,...await read(`https://raw.githubusercontent.com/${repo}/main/${encodeURIComponent(f.name)}/project.json`)})));
  const list=found.filter(r=>r.value).map(r=>r.value).sort((a,b)=>String(b.added).localeCompare(String(a.added)));
  const cards=list.map(p=>{
   const card=make('div','','practice'),name=make('div',''),links=make('div','','row');
   name.append(make('p',p.type),make('h3',p.title));
   if(/^https:\/\//.test(p.page||''))links.append(link('See the project',p.page));
   links.append(link('Get the files',`https://github.com/${repo}/tree/main/${encodeURIComponent(p.folder)}`));
   card.append(name,links);return card});
  if(cards.length)box.replaceChildren(...cards);
 }catch{/* keep the links that are already on the page */}
})();
