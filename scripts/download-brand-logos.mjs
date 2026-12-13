// Download the identified public brand assets into the production build.
import { mkdir, writeFile } from 'node:fs/promises'
const assets=[
  {
    "name": "auro-university",
    "url": "https://static.aurouniversity.edu.in/2026/01/AURO-University-FINAL-LOGO.png",
    "file": "auro-university.png"
  },
  {
    "name": "kara-kora",
    "url": "https://karakora.in/cdn/shop/files/karakora_black_png_C.png?v=1730828913&width=600",
    "file": "kara-kora.png"
  },
  {
    "name": "solevo",
    "url": "https://solevo.in/cdn/shop/files/solevo-black.png?v=1773653540&width=600",
    "file": "solevo.png"
  },
  {
    "name": "sahana",
    "url": "https://sahana.com.au/cdn/shop/files/Sahana-Logo-black_e0c4bbf4-bf2a-415b-9e90-2387ccf88b3b.png?v=1648438442&width=500",
    "file": "sahana.png"
  },
  {
    "name": "niqox",
    "url": "https://www.niqox.com/assets/img/logo/logo.svg",
    "file": "niqox.svg"
  },
  {
    "name": "jk-shah-classes",
    "url": "https://jkshahclasses.com/logo-v2.png",
    "file": "jk-shah-classes.png"
  },
  {
    "name": "goloka-farms",
    "url": "https://static.wixstatic.com/media/1c8e08_3eacdbabf3f64ad4a6cdf6afa8ce9226~mv2_d_1249_1259_s_2.png",
    "file": "goloka-farms.png"
  },
  {
    "name": "vr-surat",
    "url": "https://vrsurat.com/images/VRdumasLogo.png",
    "file": "vr-surat.png"
  },
  {
    "name": "aigiri",
    "url": "https://aigirijewels.com/cdn/shop/files/2Aigiri_Jewels_Logo_-_04-04-26_copy_1_4.png?v=1794547064&width=600",
    "file": "aigiri.png"
  },
  {
    "name": "21st-century-hospitals",
    "url": "https://www.nadkarniivf.info/wp-content/uploads/2014/05/21stCenturyLogo.png",
    "file": "21st-century-hospitals.png"
  },
  {
    "name": "fanta",
    "url": "https://www.coca-cola.com/content/dam/onexp/in/en/brands/fanta/360x360_logo-2.jpg",
    "file": "fanta.jpg"
  },
  {
    "name": "lenskart",
    "url": "https://assets.lenskart.com/images/2026/01/14/Vector-3.svg",
    "file": "lenskart.svg"
  },
  {
    "name": "maybelline",
    "url": "https://www.maybelline.co.in/-/media/project/loreal/brand-sites/mny/apac/in/logo-and-favicon/logos-logo-small.svg?rev=14d3a164846d424ba0ed2ba6f3249aa7",
    "file": "maybelline.svg"
  },
  {
    "name": "birds-of-paradyes",
    "url": "https://www.birdsofparadyes.com/cdn/shop/files/Logo2_1.png?v=1726819659&width=500",
    "file": "birds-of-paradyes.png"
  },
  {
    "name": "giva",
    "url": "https://web.giva.co/cdn/shop/files/logo__3.png?v=1752672324&width=600",
    "file": "giva.png"
  },
  {
    "name": "himalaya",
    "url": "https://himalayawellness.in/cdn/shop/files/image_2.png?v=1792939920&width=512",
    "file": "himalaya.png"
  },
  {
    "name": "dot-and-key",
    "url": "https://www.dotandkey.com/cdn/shop/files/Vector_5_82ac85a9-0738-4b93-84b9-96c402c5dc72.svg?v=1774603712&width=500",
    "file": "dot-and-key.svg"
  },
  {
    "name": "sanfe",
    "url": "https://sanfe.in/cdn/shop/files/sanfe-home-logo.png?v=1796836520&width=500",
    "file": "sanfe.png"
  },
  {
    "name": "spykar",
    "url": "https://spykar.com/cdn/shop/files/46884b9b44e9193d0bf1a3c300aac0454e8aeccc.png?v=1769757478&width=500",
    "file": "spykar.png"
  },
  {
    "name": "loveearth",
    "url": "https://loveearth.in/cdn/shop/files/lovelogo-708x370-708x370.png?v=1690809614&width=708",
    "file": "loveearth.png"
  },
  {
    "name": "azah",
    "url": "https://azah.in/cdn/shop/files/Azah_logo_2026_without_tagline_black.png?v=1794984823",
    "file": "azah.png"
  },
  {
    "name": "sugar",
    "url": "https://www.sugarcosmetics.com/cdn/shop/files/image5_31a76c3a-d80e-4e31-9b3a-7a81809425f7.png?v=1752819334&width=500",
    "file": "sugar.png"
  },
  {
    "name": "wow-skin-care",
    "url": "https://www.buywow.in/images/wow-logo-new.webp",
    "file": "wow-skin-care.webp"
  },
  {
    "name": "be-bodywise",
    "url": "https://i.mscwlns.co/media/misc/others/BB%20logo%20black_ciw2ao.png?tr=w-500,c-at_max",
    "file": "be-bodywise.png"
  }
]
const dir=new URL('../public/assets/official-logos/',import.meta.url)
await mkdir(dir,{recursive:true})
await Promise.all(assets.map(async ({name,url,file})=>{
 try{
  const response=await fetch(url,{signal:AbortSignal.timeout(18000),headers:{'User-Agent':'Mozilla/5.0'}})
  if(!response.ok) throw Error('HTTP '+response.status)
  const bytes=Buffer.from(await response.arrayBuffer())
  const ext=file.split('.').at(-1)
  const valid=ext==='svg'? /<svg[\s>]/i.test(bytes.toString('utf8').slice(0,1200))&&!/<(?:script|foreignObject)\b|\bon\w+\s*=|(?:href|src)\s*=\s*["'](?:https?:|\/\/|javascript:)/i.test(bytes.toString('utf8')):ext==='png'?bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])):ext==='jpg'?bytes[0]===255&&bytes[1]===216:ext==='webp'?bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP':false
  if(!valid||bytes.length>5000000)throw Error('Invalid image')
  await writeFile(new URL(file,dir),bytes)
  console.log('Brand logo downloaded: '+name+' ('+bytes.length+' bytes)')
 }catch(e){console.warn('Brand logo unavailable: '+name+' '+e.message)}
}))
