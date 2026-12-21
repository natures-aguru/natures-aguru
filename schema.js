export const SEC=[['featured','Featured products'],['best','Best sellers'],['new','New arrivals'],['cats','All categories'],['why','Why choose Nature’s Aguru'],['testi','What customers say'],['gallery','Gallery'],['promo','Promotional banner']];
export const FH=['Young Serif','Playfair Display','Cormorant Garamond','Lora','DM Serif Display','Fraunces'],FB=['Nunito Sans','Poppins','Jost','DM Sans','Inter','Lato'];
export const DEF={brand:'Nature’s Aguru',logo:'logo.jpg',fav:'logo.jpg',bh:'Made with care. Designed for everyday living. Customized for you.',bd:'Global Elegance, Naturally Inspired.',bimg:'',bbt:'Shop now',bbl:'#shop',bb2:'Customise yours',ann:'',annOn:false,fl:true,fl_t:'WhatsApp',fl_pos:'right',pwa:true,wa:'',phone:'',email:'',addr:'',maps:'',ig:'',fbk:'',pin:'',
primary:'#9B4B2F',bg:'#F4E3D4',ink:'#43251A',surface:'#FBF3EB',fontH:'Young Serif',fontB:'Nunito Sans',radius:8,
n_home:'Home',n_shop:'Shop',n_about:'About Us',n_cust:'Customisation',n_contact:'Contact Us',
order:SEC.map(s=>s[0]),why1t:'Handmade',why1d:'Every piece is crafted with care.',why2t:'Natural textures',why2d:'Cotton, canvas and macramé.',why3t:'Customised for you',why3d:'Colours, sizes, materials and designs.',
promo_img:'',promo_t:'',promo_b:'',promo_l:'#shop',
about_t:'About Nature’s Aguru',about_story:'Nature’s Aguru is a creative lifestyle brand based in Delhi, India, bringing together craftsmanship, creativity and thoughtful design.\nWe offer a curated collection of everyday clothing, handcrafted accessories and home essentials, including canvas bags, crochet products, macramé décor and cotton wear.\nRooted in handmade craftsmanship, our products blend timeless looks with everyday use.',about_mission:'',about_vision:'',about_quote:'Global Elegance, Naturally Inspired.',
cust_t:'Customisation',cust_intro:'We offer customisation across our entire collection. Tell us the design, colour, size and material you want.',cust_how:'1. Send your idea.\n2. We confirm colour, size, material and price on WhatsApp.\n3. We handcraft it and deliver.',
con_t:'Contact Us',con_intro:'',foot:'Made with love. Crafted with care. Personalized for you.',copy:'© Nature’s Aguru · Delhi, India',
pol_privacy:'',pol_terms:'',pol_shipping:'',pol_returns:'',pol_privacy_on:true,pol_terms_on:true,pol_shipping_on:true,pol_returns_on:true,
tpl:'Hello Nature’s Aguru, I would like to order:',tpl_custom:'Hello Nature’s Aguru, I want a custom order.',tpl_contact:'Hello Nature’s Aguru, I have a question.',
seo_t:'Nature’s Aguru – Global Elegance, Naturally Inspired',seo_d:'Handmade canvas bags, crochet keychains, cotton wear and macramé home décor from Delhi. Order on WhatsApp.',seo_img:'',maint:false,maint_t:'We will be back soon.',cn:'',up:''};
SEC.forEach(([k,t])=>{DEF['s_'+k]=true;DEF['t_'+k]=t});
export const DEFCATS=[{id:'bags',name:'Canvas Bags & Potlis',desc:'Thoughtfully crafted from premium canvas, our bags bring together timeless style, everyday functionality and sustainable elegance.',order:1,on:true},{id:'keys',name:'Crochet Keychains',desc:'Handcrafted with love, our crochet keychains bring a touch of charm, creativity and warmth to your everyday essentials.',order:2,on:true},{id:'weave',name:'Daily Weave (Men & Women)',desc:'Everyday essentials crafted in breathable cotton, bringing effortless comfort and natural elegance to your daily wardrobe.',order:3,on:true},{id:'home',name:'Home Décor & Essentials',desc:'Timeless macramé home essentials, handcrafted to bring warmth, texture and natural beauty to everyday living.',order:4,on:true}];
const T=(k,l)=>[k,l,'text'],A=(k,l)=>[k,l,'area'],C=(k,l)=>[k,l,'check'],I=(k,l)=>[k,l,'img'],H=l=>[null,l,'h'];
export const SETTINGS={
Homepage:[H('Banner'),T('bh','Banner heading'),T('bd','Banner description'),I('bimg','Banner image (optional)'),T('bbt','Banner button text'),T('bbl','Banner button link (e.g. #shop)'),T('bb2','Second button text'),
...SEC.flatMap(([k,t])=>[H(t),T('t_'+k,'Section heading'),C('s_'+k,'Show this section')]),
H('Why choose us boxes'),T('why1t','Box 1 title'),T('why1d','Box 1 text'),T('why2t','Box 2 title'),T('why2d','Box 2 text'),T('why3t','Box 3 title'),T('why3d','Box 3 text'),
H('Promotional banner'),I('promo_img','Image'),T('promo_t','Heading'),T('promo_b','Text'),T('promo_l','Button link')],
Pages:[H('About Us'),T('about_t','Title'),A('about_story','Story (new line = new paragraph)'),A('about_mission','Mission'),A('about_vision','Vision'),T('about_quote','Quote'),
H('Customisation page'),T('cust_t','Title'),A('cust_intro','Introduction'),A('cust_how','How it works'),
H('Contact page'),T('con_t','Title'),A('con_intro','Introduction'),
H('Footer'),T('foot','Footer text'),T('copy','Copyright text'),
H('Policies (leave empty to hide)'),A('pol_privacy','Privacy Policy'),C('pol_privacy_on','Show Privacy Policy'),A('pol_terms','Terms & Conditions'),C('pol_terms_on','Show Terms'),A('pol_shipping','Shipping Policy'),C('pol_shipping_on','Show Shipping Policy'),A('pol_returns','Return & Refund Policy'),C('pol_returns_on','Show Return Policy')],
Design:[H('Logo and icon'),I('logo','Logo'),I('fav','Favicon'),T('brand','Brand name'),
H('Colours'),['primary','Primary colour','color'],['bg','Background colour','color'],['ink','Text colour','color'],['surface','Card colour','color'],
H('Fonts and shape'),['fontH','Heading font','sel',FH],['fontB','Body font','sel',FB],['radius','Button roundness (px)','num'],
H('Menu names'),T('n_home','Home'),T('n_shop','Shop'),T('n_about','About'),T('n_cust','Customisation'),T('n_contact','Contact'),
H('Announcement bar'),T('ann','Announcement text'),C('annOn','Show announcement bar')],
Settings:[H('Business'),T('wa','WhatsApp number (digits only, with country code, e.g. 919876543210)'),T('phone','Phone'),T('email','Email'),T('addr','Address'),T('maps','Google Maps link'),T('ig','Instagram link'),T('fbk','Facebook link'),T('pin','Pinterest link'),
H('WhatsApp'),C('fl','Show floating WhatsApp button'),T('fl_t','Button text'),['fl_pos','Button position','sel',['right','left']],C('pwa','Show “Order on WhatsApp” on products'),A('tpl','Cart order message (first line)'),A('tpl_custom','Custom order message (first line)'),A('tpl_contact','Contact message'),
H('SEO'),T('seo_t','Website title'),A('seo_d','Meta description'),I('seo_img','Sharing image'),
H('Image upload (Cloudinary, free)'),T('cn','Cloud name'),T('up','Upload preset name'),
H('Maintenance'),C('maint','Maintenance mode (hides the shop)'),T('maint_t','Maintenance message')]};
const N=(k,l)=>[k,l,'num'];
export const COLL={
products:{t:'Products',cols:['name','price','stock','on'],F:[T('name','Name'),['cat','Category','cat'],T('sub','Subcategory'),N('price','Price (₹)'),N('d','Discount price (₹)'),T('sku','SKU'),N('stock','Stock quantity'),['imgs','Images','imgs'],T('short','Short description'),A('desc','Description'),T('mat','Material'),T('dim','Dimensions'),T('wt','Weight'),['col','Colours (comma separated)','csv'],['sz','Sizes (comma separated)','csv'],C('f','Featured'),C('b','Best seller'),C('n','New arrival'),C('on','Active (visible)'),N('order','Display order'),T('seo_t','SEO title'),T('seo_d','SEO description')]},
categories:{t:'Categories',cols:['name','order','on'],F:[T('name','Name'),A('desc','Description'),I('img','Image'),N('order','Display order'),C('on','Active (visible)')]},
testimonials:{t:'Testimonials',cols:['name','rating','on'],F:[T('name','Customer name'),A('text','Review'),N('rating','Rating (1-5)'),I('img','Customer image'),N('order','Display order'),C('on','Show')]},
gallery:{t:'Gallery',cols:['title','on'],F:[I('img','Image'),T('title','Title'),T('desc','Description'),N('order','Display order'),C('on','Show')]}};
