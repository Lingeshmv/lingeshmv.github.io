/* Shows every project listed in github.com/Lingeshmv/projects under My work.
   To add one, add its folder and a new entry in projects.json there. Nothing changes here. */
(async()=>{
 const box=document.getElementById('repo'),repo='Lingeshmv/projects';
 const make=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
 const link=(text,href)=>{const a=make('a',text,'pill');a.href=href;return a};
 try{
  const answer=await fetch(`https://raw.githubusercontent.com/${repo}/main/projects.json`);
  if(!answer.ok)return;
  const cards=(await answer.json()).map(p=>{
   const card=make('div','','practice'),name=make('div',''),links=make('div','','row');
   name.append(make('p',p.type),make('h3',p.title));
   if(/^https:\/\//.test(p.page||''))links.append(link('See the project',p.page));
   links.append(link('Get the files',`https://github.com/${repo}/tree/main/${encodeURIComponent(p.folder)}`));
   card.append(name,links);return card});
  if(cards.length)box.replaceChildren(...cards);
 }catch{/* keep the links that are already on the page */}
})();
