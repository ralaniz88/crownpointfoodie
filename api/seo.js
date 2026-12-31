
const fs=require('fs'),path=require('path');
const base="https://crownpointfoodie.com",db="https://ldnstnxrykqvnvotafml.supabase.co",key="sb_publishable_2Q8QIsTwZr7bndNZ4ACOCg_Uw06Jqow";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const slug=s=>s.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const safe=s=>{try{const u=new URL(s);return ['http:','https:'].includes(u.protocol)?u.href:undefined}catch{return undefined}};
const json=s=>JSON.stringify(s).replace(/</g,'\\u003c');

const categories=r=>Array.isArray(r.categories)?r.categories.filter(x=>typeof x==='string'):[];
const profileUrl=r=>base+'/restaurants/'+slug(r.name);
const distinct=rows=>[...new Map(rows.filter(r=>!r.mobile_only&&typeof r.name==='string'&&slug(r.name)).map(r=>[slug(r.name),r])).values()].sort((a,b)=>a.name.localeCompare(b.name));
const link=(label,href,cls='button')=>safe(href)?'<a class="'+cls+'" href="'+esc(safe(href))+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>':'';
const directoryContent=rows=>{
const items=distinct(rows);
return '<div id="restaurants" class="directory">'+items.map(r=>'<article><div class="restaurant-body">'+(categories(r).length?'<p class="muted">'+esc(categories(r).join(' · '))+'</p>':'')+'<h3><a href="'+esc(profileUrl(r))+'">'+esc(r.name)+'</a></h3>'+(r.address?'<p>'+esc(r.address)+'</p>':'')+'<div class="actions"><a href="'+esc(profileUrl(r))+'">View profile / menu</a></div></div></article>').join('')+'</div>';
};
const profileContent=r=>{
const cover=safe(r.cover_url),logo=safe(r.logo_url);
const menu=safe(r.menu_url),website=safe(r.website),phone=typeof r.phone==='string'?r.phone.replace(/[^0-9+]/g,''):'';
return '<div class="profile-hero">'+(cover?'<img class="profile-cover" src="'+esc(cover)+'" alt="'+esc(r.name)+'">':'')+'<div class="profile-hero-body">'+(logo?'<img class="profile-logo" src="'+esc(logo)+'" alt="'+esc(r.name+' logo')+'">':'')+(categories(r).length?'<small>'+esc(categories(r).join(' · '))+'</small>':'')+'<h1>'+esc(r.name)+'</h1>'+(r.address?'<p>'+esc(r.address)+'</p>':'')+(r.description?'<p>'+esc(r.description)+'</p>':'')+'</div></div><div class="profile-actions">'+link('Website',website)+(phone?'<a class="button" href="tel:'+esc(phone)+'">'+esc(r.phone)+'</a>':'')+link('Directions','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(r.name+' '+(r.address||'Crown Point, Indiana')))+(menu?'<a class="button" href="#menu">View menu</a>':'')+'</div>'+(menu?'<section id="menu" class="profile-section"><h2>Explore the menu</h2>'+link(r.menu_source==='google'?'View menu on Google':'Open online menu',menu)+'</section>':'')+([['Order Direct',r.ordering_url],['Order on DoorDash',r.doordash_url],['Order on Uber Eats',r.ubereats_url]].some(([_,u])=>safe(u))?'<section class="profile-section"><h2>Online ordering</h2>'+[['Order Direct',r.ordering_url],['Order on DoorDash',r.doordash_url],['Order on Uber Eats',r.ubereats_url]].map(([label,u])=>link(label,u)).join('')+'</section>':'')+'<p class="muted">Please confirm current restaurant hours and menus directly with the restaurant.</p>';
};
module.exports=async(req,res)=>{try{
const directory=req.query.directory==='1',sitemap=req.query.sitemap==='1';
const fields=sitemap?'name,mobile_only':'*';
const response=await fetch(db+'/rest/v1/restaurants?select='+fields+'&approved=eq.true&is_example=eq.false&city_slug=eq.crown-point',{headers:{apikey:key}});if(!response.ok)throw Error('Directory unavailable');const rows=await response.json();
res.setHeader('Cache-Control','public, s-maxage=300, stale-while-revalidate=600');
if(sitemap){res.setHeader('Content-Type','application/xml; charset=utf-8');return res.end('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[base+'/',base+'/dinner',base+'/about',base+'/directory',base+'/catering',base+'/food-trucks',base+'/weekly-specials',base+'/happy-hours',base+'/contact',...distinct(rows).map(profileUrl)].filter((u,i,a)=>a.indexOf(u)===i).map(u=>'<url><loc>'+esc(u)+'</loc></url>').join('')+'</urlset>')}
if(directory){
const template=fs.readFileSync(path.join(process.cwd(),'directory.html'),'utf8');
const entries=distinct(rows);
const collection={'@context':'https://schema.org','@type':'CollectionPage',name:'All Restaurants in Crown Point',url:base+'/directory',mainEntity:{'@type':'ItemList',numberOfItems:entries.length,itemListElement:entries.map((r,i)=>({'@type':'ListItem',position:i+1,name:r.name,url:profileUrl(r)}))}};
let html=template.replace('<div id="restaurants" class="directory"></div>',()=>directoryContent(rows)).replace('<p id="count" aria-live="polite"></p>',()=>'<p id="count" aria-live="polite">'+entries.length+' restaurants</p>').replace('</head>',()=>'<script type="application/ld+json">'+json(collection)+'</script></head>');
res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(html);
}
const r=rows.find(r=>typeof r.name==='string'&&slug(r.name)===req.query.slug);if(!r){res.statusCode=404;res.setHeader('X-Robots-Tag','noindex');return res.end('Restaurant not found')}
const url=base+'/restaurants/'+slug(r.name),title=r.name+' | Menu, Hours & Ordering | Crown Point Foodie',description=(r.name+' in Crown Point, Indiana. '+(r.description||'Explore restaurant details, menu, business hours and available ordering links.') ).slice(0,300);
const image=safe(r.cover_url)||safe(r.logo_url);
const schema={'@context':'https://schema.org','@graph':[{'@type':'Restaurant','@id':url+'#restaurant',name:r.name,url,description:r.description||description,telephone:r.phone||undefined,address:r.address?{'@type':'PostalAddress',streetAddress:r.address.replace(/,?\s*Crown Point,?\s*(?:IN|Indiana)?\s*\d{5}(?:-\d{4})?\s*$/i,''),addressLocality:'Crown Point',addressRegion:'IN',postalCode:r.address.match(/\b\d{5}(?:-\d{4})?\s*$/)?.[0].trim(),addressCountry:'US'}:undefined,servesCuisine:categories(r),hasMenu:safe(r.menu_url),image,sameAs:[safe(r.website)].filter(Boolean),openingHoursSpecification:Object.entries(r.weekly_hours||{}).flatMap(([day,ranges])=>Array.isArray(ranges)?ranges.filter(x=>/^\d\d:\d\d-\d\d:\d\d$/.test(x)).map(x=>({'@type':'OpeningHoursSpecification',dayOfWeek:({Mon:'Monday',Tue:'Tuesday',Wed:'Wednesday',Thu:'Thursday',Fri:'Friday',Sat:'Saturday',Sun:'Sunday'})[day],opens:x.split('-')[0],closes:x.split('-')[1]})):[])},{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Crown Point Foodie',item:base+'/'},{'@type':'ListItem',position:2,name:'All Restaurants',item:base+'/directory'},{'@type':'ListItem',position:3,name:r.name,item:url}]}]};
const metadata='<title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'"><link rel="canonical" href="'+esc(url)+'"><meta property="og:type" content="website"><meta property="og:site_name" content="Crown Point Foodie"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:url" content="'+esc(url)+'"><meta name="twitter:card" content="'+(image?'summary_large_image':'summary')+'"><meta name="twitter:title" content="'+esc(title)+'"><meta name="twitter:description" content="'+esc(description)+'">'+(image?'<meta property="og:image" content="'+esc(image)+'"><meta name="twitter:image" content="'+esc(image)+'">':'')+'<script type="application/ld+json">'+json(schema)+'</script>';
let html=fs.readFileSync(path.join(process.cwd(),'restaurant.html'),'utf8').replace(/<title>.*?<\/title>/,()=>metadata).replace('<p id="profile-status" role="status">Loading restaurant…</p>',()=>'<p id="profile-status" role="status">'+esc(r.name)+' · Crown Point, Indiana</p>').replace('<div id="profile-content"></div>',()=>'<div id="profile-content">'+profileContent(r)+'</div>');
res.setHeader('Content-Type','text/html; charset=utf-8');res.end(html);
}catch(e){console.error('Directory SEO:',e.message);if(req.query.directory==='1'){try{res.setHeader('Content-Type','text/html; charset=utf-8');res.setHeader('Cache-Control','no-store');return res.end(fs.readFileSync(path.join(process.cwd(),'directory.html'),'utf8'))}catch{}}res.statusCode=503;res.setHeader('Cache-Control','no-store');res.end('Restaurant directory temporarily unavailable. Please try again.')}};
