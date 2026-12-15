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
  },
  {
    "name": "burger-king",
    "url": "https://www.burgerking.in/static/media/home-logo.ac4ab057.png",
    "file": "burger-king.png"
  },
  {
    "name": "tanishq",
    "url": "https://www.tanishq.co.in/on/demandware.static/-/Sites-Tanishq-site-catalog/default/dw93daefac/header-mega-menu/thumbnail-icons/tanishq-logo-more-updated.svg",
    "file": "tanishq.svg"
  },
  {
    "name": "mars-cosmetics",
    "url": "https://marscosmetics.in/cdn/shop/files/LOGO_WHITE-_MARS_150x@2x.png?v=1633455993",
    "file": "mars-cosmetics.png"
  },
  {
    "name": "wpl",
    "url": "https://images.ctfassets.net/vnnp2s7xqnss/5Rrr3JCyZX3v3BN2hRpDfj/ab50046b622441afea181bb1280ca337/WPL_Logo.png",
    "file": "wpl.png"
  },
  {
    "name": "myntra",
    "url": "https://commons.wikimedia.org/wiki/Special:FilePath/65c5da9f878952603e370d03_Myntra-Logo_1.svg",
    "file": "myntra.svg"
  },
  {
    "name": "pizza-hut",
    "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Pizza_Hut_logo.svg",
    "file": "pizza-hut.svg"
  },
  {
    "name": "oneplus",
    "url": "https://commons.wikimedia.org/wiki/Special:FilePath/OP_LU_Reg_1L_RGB_red_copy-01.svg",
    "file": "oneplus.svg"
  },
  {
    "name": "oppo",
    "url": "https://commons.wikimedia.org/wiki/Special:FilePath/OPPO_LOGO_2019.svg",
    "file": "oppo.svg"
  },
  {
    "name": "garnier",
    "url": "https://www.garnier.in/-/media/project/loreal/brand-sites/garnier/apac/in/garnier-logo-new-menu.png",
    "file": "garnier.png"
  },
  {
    "name": "pvr-inox",
    "url": "https://commons.wikimedia.org/wiki/Special:FilePath/PVR_INOX_logo.svg",
    "file": "pvr-inox.svg"
  },
  {
    "name": "coke-studio",
    "url": "https://cokestudio.coke2home.com/coke-studio-logo.png",
    "file": "coke-studio.png"
  },
  {
    "name": "enrich",
    "url": "https://www.enrichbeauty.com/logo/enrich-ink.svg",
    "file": "enrich.svg"
  },
  {
    "name": "miniso",
    "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Miniso_2023.svg",
    "file": "miniso.svg"
  },
  {
    "name": "yousta",
    "url": "https://relianceretail.com/img/brands/larg/yousta.jpg",
    "file": "yousta.jpg"
  },
  {
    "name": "intune",
    "url": "https://intunefashion.com/cdn/shop/files/INTUNE_logo_Yellow.png?v=1706678828",
    "file": "intune.png"
  },
  {
    "name": "outzidr",
    "url": "https://outzidr.com/icons/header/outzidr-logo.svg",
    "file": "outzidr.svg"
  },
  {
    "name": "starbucks",
    "url": "https://starbucks.in/assets/icon/logo.png",
    "file": "starbucks.png"
  },
  {
    "name": "rapido",
    "url": "https://www.rapido.bike/images/NewLogo.svg",
    "file": "rapido.svg"
  },
  {
    "name": "realme",
    "url": "https://image01.realme.net/general/20261214/17972161960002ec5252a67f347b8af5b30f3f03af53a.svg",
    "file": "realme.svg"
  },
  {
    "name": "apollo-pharmacy",
    "url": "https://images.apollo247.in/images/pharmacy_logo.svg",
    "file": "apollo-pharmacy.svg"
  },
  {
    "name": "thums-up",
    "url": "https://www.coca-cola.com/content/dam/onexp/in/en/brands/thums-up/tup_new_rgb_logo_r1_ctc.png",
    "file": "thums-up.png"
  },
  {
    "name": "ponds",
    "url": "https://ponds.in/cdn/shop/files/Pond_s_new_logo_360x.png?v=1717156060",
    "file": "ponds.png"
  },
  {
    "name": "nykaa",
    "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Nykaa_New_Logo.svg",
    "file": "nykaa.svg"
  },
  {
    "name": "oreo",
    "url": "https://cdn.shopify.com/oxygen-v2/29113/15908/32818/5377455/assets/logo-Dw8E8LY5.webp",
    "file": "oreo.webp"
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

// First five client marks: original public brand assets, no synthetic redraws.
// Save the actual detected encoding; keep the portfolio fallback when retrieval fails.
const priorityAssets = [
  {
    "slug": "thalaivaa",
    "urls": [
      "https://www.thalaivaa.in/logo.png",
      "https://www.thalaivaa.in/logo-header.png",
      "https://b.zmtcdn.com/data/brand_creatives/logos/1690c0117942b056a68dbd858c78acac_1775736633.png"
    ]
  },
  {
    "slug": "nuno-clothing",
    "urls": [
      "https://scontent-dfw5-1.cdninstagram.com/v/t51.2885-19/343022676_768337728249604_6224214299950353188_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=103&_nc_map=urlgen_bucketless&ig_cache_key=GFQcchQEH1yRzLoCACSLcrLt2WBWbkULAAAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy41MDAuQzMifQ%3D%3D&_nc_ohc=pQZGCchV_rsQ7kNvwH8Z7xs&_nc_oc=AdrLS_yJjSTYD9-hrdwaqqgBx31r3WyCJKbNLC-tesgLwxsDrdjsSPJ_tyUjyGQO83Y&_nc_zt=24&_nc_ht=scontent-dfw5-1.cdninstagram.com&_nc_ss=7b789&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQViX7x7aZXQHnJftvZLoLIiTKPwmrESictKLbeN1iQcKg&oe=6B2695B3"
    ]
  },
  {
    "slug": "yellow-monogram",
    "urls": [
      "https://media.licdn.com/dms/image/v2/C4E0BAQEqKrfUf4b5kw/company-logo_200_200/company-logo_200_200/0/1646817068979/upluup_logo?e=2147483647&v=beta&t=7XFzfCGF8bzljshoMQtk0w2LphvEk7hkHTUWMe3nvOo",
      "https://scontent-dfw5-1.cdninstagram.com/v/t51.2885-19/120373395_1411278712402975_7416898627177710242_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=105&_nc_map=urlgen_bucketless&ig_cache_key=GJPALAcf9FTujAMFAKKCAkgBHu5mbkULAAAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=sLEQmf5fN8QQ7kNvwGTmP2C&_nc_oc=AdqCwAPLUFaoOMKIMM4ferL7sV4b_uB7scS3UQQeKtrY5YAUYqq96xARfIcfG8Siyhg&_nc_zt=24&_nc_ht=scontent-dfw5-1.cdninstagram.com&_nc_ss=7bb8c&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQW9CJKZIAGdbY-MQGaZJ6zEwPLMhiqaXaqVSVQDPbkPQA&oe=6B269E0E"
    ]
  },
  {
    "slug": "pizza-and-friends",
    "urls": [
      "https://b.zmtcdn.com/data/brand_creatives/logos/92cb82f107f4ed39c19e8b811710bcdd1746015325.png"
    ]
  },
  {
    "slug": "nimbu-mirch",
    "urls": [
      "https://scontent-lax3-1.cdninstagram.com/v/t51.2885-19/283477878_559071182407304_6677496458236983918_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=103&_nc_map=urlgen_bucketless&ig_cache_key=GHaH5RCIRjvnePwBAG76JF6mO6tcbkULAAAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy43NTAuQzMifQ%3D%3D&_nc_ohc=HqSdUroGx5sQ7kNvwHCLxuv&_nc_oc=Adr9nGX9gZgGoqOI0XQEuOsGKhH3nhXs7FDqgtsDlgTclXZmGt17eI__LmWmh0nzP7o&_nc_zt=24&_nc_ht=scontent-lax3-1.cdninstagram.com&_nc_ss=7bb8c&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQU3ERughVVcZSRO77UbVSy5g8OBYh9qBQC7cO4ToSvgjw&oe=6B26AB8C",
      "https://scontent-phl2-1.cdninstagram.com/v/t51.2885-19/283477878_559071182407304_6677496458236983918_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=103&_nc_map=urlgen_bucketless&ig_cache_key=GHaH5RCIRjvnePwBAG76JF6mO6tcbkULAAAB1501500j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy43NTAuQzMifQ%3D%3D&_nc_ohc=HqSdUroGx5sQ7kNvwGs7fUl&_nc_oc=Adqk5Qo6dXlwLjrdV1EjL53vSkDF_ZQiZJZuHXcBZ747Wz5qv1LKfzZPz7F7AHTqbOo&_nc_zt=24&_nc_ht=scontent-phl2-1.cdninstagram.com&_nc_ss=7bb8c&_nc_ct=FQQ1Ciw8FQIVAgAAAA&oh=00_AQUttD2yRAjk6eq1fggjszq4p-XfdR-BcVaIbwp5bi1iGg&oe=6B26AB8C"
]
  }
]
const priorityDir = new URL('../public/assets/official-logos/priority/', import.meta.url)
await mkdir(priorityDir, { recursive: true })
function imageExt(b) {
 if(b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return 'png'
 if(b[0]===255 && b[1]===216 && b[2]===255) return 'jpg'
 if(b.toString('ascii',0,4)==='RIFF' && b.toString('ascii',8,12)==='WEBP') return 'webp'
 if(b.toString('ascii',4,8)==='ftyp' && /avif|avis/.test(b.toString('ascii',8,40))) return 'avif'
 return null
}
const priorityResults = await Promise.all(priorityAssets.map(async ({slug,urls})=>{
 for(const url of urls) {
  try {
   const response=await fetch(url,{signal:AbortSignal.timeout(15000),headers:{'User-Agent':'Mozilla/5.0','Accept':'image/png,image/jpeg,image/webp,image/avif,image/*;q=0.8'}})
   if(!response.ok) throw Error('HTTP '+response.status)
   const bytes=Buffer.from(await response.arrayBuffer()), ext=imageExt(bytes)
   if(!ext || bytes.length<300 || bytes.length>5000000) throw Error('Invalid image asset')
   const file=slug+(slug==='nimbu-mirch'?'-official-profile':'')+'.'+ext
   await writeFile(new URL(file,priorityDir),bytes)
   console.log('Priority logo downloaded: '+slug+' ('+bytes.length+' bytes; '+ext+')')
   return [slug,'/assets/official-logos/priority/'+file]
  } catch(e){console.warn('Priority logo unavailable: '+slug+' '+e.message)}
 }
 return [slug,'/assets/client-logos/'+slug+'.webp']
}))
await writeFile(new URL('../src/data/priorityLogoAssets.ts',import.meta.url),'// Generated during build from original public brand assets.\nexport const PRIORITY_LOGOS: Record<string,string> = '+JSON.stringify(Object.fromEntries(priorityResults),null,2)+'\n')

// Source-labeled public editorial portraits; preserve original Canva portraits if
// a source is unavailable or too small to use in the team section.
const teamPortraitSources = [
  {
    "id": "hasti-rupareliya",
    "url": "https://scontent-sjc3-1.cdninstagram.com/v/t51.82787-15/958103804_18119512847173218_4194503579560793754_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&_nc_map=urlgen_bucketless&ig_cache_key=NDA1MTM0MTAzNTI0MzA5OTkwOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkNBUk9VU0VMX0lURU0ueHBpZHIuMzAyNC5zZHIucmVndWxhcl9waG90by5DMy5BUyJ9&_nc_ohc=cA4maLS1a_4Q7kNvwEogpQD&_nc_oc=Ado_RQSbcWwBk_RPXH-ug5Iwmo-eSo2etkNurJhBPfwH4_2sHTEdws8zPXyuBcwZ_BM&_nc_zt=23&_nc_ht=scontent-sjc3-1.cdninstagram.com&_nc_gid=oyfBc1UgZT3nUF1Xuq76jg&_nc_ss=79789&_nc_ct=FQQlFBUKLDwVCBUCJQQAAAA&oh=00_AQWX_2rNudQ-7yZpV1ef_Qh6roVhdhVbwDV_N7w7s1Y7rA&oe=6B269BB1",
    "source": "https://www.instagram.com/p/Dg5QgZEiM3x/?img_index=6",
    "fallback": "/assets/canva/team-hasti.jpg"
  },
  {
    "id": "mridul-khandelia",
    "url": "https://media.canva.com/v2/image-resize/format:JPG/height:1280/quality:92/uri:ifs%3A%2F%2FM%2Fec4cf086-80bf-449a-9bb3-f0e67c060a43/watermark:F/width:853?csig=AAAAAAAAAAAAAAAAAAAAAIYS3S9KFT6w7S5RbZQeOQC-niewbvm0BtJrR6hg3n69&exp=1797330042&osig=AAAAAAAAAAAAAAAAAAAAANjjobr0IolIqyJECac9Kl6WfWUcp72F1eMnei995pek&signer=media-rpc&token=AAIAAU0AJGVjNGNmMDg2LTgwYmYtNDQ5YS05YmIzLWYwZTY3YzA2MGE0MwAAAAABonk3_JBwn5jsDJQ28hQl8Z4sYiu7yHigFdTDQFJT7lOj-NB53A&x-canva-quality=screen_3x",
    "source": "https://canva.link/cruzkhandelia",
    "fallback": "/assets/canva/team-mridul.jpg"
  }
]
const portraitDir = new URL('../public/assets/team-portraits/',import.meta.url)
await mkdir(portraitDir,{recursive:true})
const teamPortraitResults=await Promise.all(teamPortraitSources.map(async ({id,url,source,fallback})=>{
 try{
  const response=await fetch(url,{signal:AbortSignal.timeout(15000),headers:{'User-Agent':'Mozilla/5.0','Accept':'image/jpeg,image/webp,image/png,image/*;q=0.8'}})
  if(!response.ok)throw Error('HTTP '+response.status)
  const bytes=Buffer.from(await response.arrayBuffer()),ext=imageExt(bytes)
  if(!ext||bytes.length<12000||bytes.length>5000000)throw Error('Invalid or thumbnail-sized portrait')
  const file=id+(id==='hasti-rupareliya'?'-dec13-headshot.':'-headshot.')+ext
  await writeFile(new URL(file,portraitDir),bytes)
  console.log('Team portrait downloaded: '+id+' ('+bytes.length+' bytes) from '+source)
  return [id,'/assets/team-portraits/'+file]
 }catch(e){console.warn('Team portrait retained original: '+id+' '+e.message);return [id,fallback]}
}))
await writeFile(new URL('../src/data/teamPortraits.ts',import.meta.url),'// Generated from the team members’ public editorial posts.\nexport const TEAM_PORTRAITS: Record<string,string> = '+JSON.stringify(Object.fromEntries(teamPortraitResults),null,2)+'\n')
