const productData={
 'Banana Chips':{image:'./assets/banana-chips.jpg',description:'हलके, कुरकुरीत आणि खारट चवीचे केळीचे चिप्स. स्नॅक टाइमसाठी एक उत्तम पर्याय.'},
 'Tomato Kurkure':{image:'./assets/tomato-kurkure.jpg',description:'टोमॅटोच्या चटकदार चवीचा कुरकुरीत ट्विस्टेड स्नॅक.'},
 'Aalu Bhujia':{image:'./assets/aalu-bhujia.jpg',description:'बटाट्याच्या शेवपासून तयार केलेला खास मसालेदार आणि कुरकुरीत नमकीन.'},
 'Bhakarwadi':{image:'./assets/bhakarwadi.jpg',description:'मसाल्याने भरलेली पारंपरिक भाकरवडी. प्रत्येक घासात खमंग चव.'},
 'Chakali':{image:'./assets/chakali.jpg',description:'पारंपरिक पद्धतीची खमंग, कुरकुरीत आणि स्वादिष्ट चकली.'},
 'Chivda':{image:'./assets/chivda.jpg',description:'शेंगदाणे, शेव आणि खास मसाल्यांचा स्वाद असलेला चिवडा. चहासोबत उत्तम.'}
};
const productNames=Object.keys(productData);
const cart={};
const drawer=document.getElementById('cartDrawer'),overlay=document.getElementById('overlay');
const countEl=document.getElementById('cartCount'),itemsEl=document.getElementById('cartItems');
const modal=document.getElementById('productModal');
let activeProduct='';
function openCart(){drawer.classList.add('open');overlay.classList.add('show')}
function closeCart(){drawer.classList.remove('open');overlay.classList.remove('show')}
document.getElementById('openCart').onclick=openCart;
document.getElementById('closeCart').onclick=closeCart;overlay.onclick=closeCart;
function total(){return Object.values(cart).reduce((a,b)=>a+b,0)}
function renderCart(){
 countEl.textContent=total();
 const entries=Object.entries(cart).filter(([n,q])=>q>0);
 if(!entries.length){itemsEl.innerHTML='<p class="empty-cart">तुमची कार्ट रिकामी आहे.</p>';return}
 itemsEl.innerHTML=entries.map(([name,q])=>`<div class="cart-row"><div><strong>${name}</strong><small>किंमत व उपलब्धता चौकशीवर</small></div><div class="qty"><button data-action="minus" data-name="${name}">−</button><b>${q}</b><button data-action="plus" data-name="${name}">＋</button></div></div>`).join('');
}
function add(name){cart[name]=(cart[name]||0)+1;renderCart();const t=document.getElementById('toast');t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1500)}
document.querySelectorAll('.add-btn').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();add(b.dataset.product)}));
itemsEl.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b)return;const n=b.dataset.name;cart[n]+=b.dataset.action==='plus'?1:-1;if(cart[n]<=0)delete cart[n];renderCart()});
document.getElementById('filters').addEventListener('click',e=>{const b=e.target.closest('.filter');if(!b)return;document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('.product-card').forEach(c=>c.hidden=!(b.dataset.filter==='all'||c.dataset.category===b.dataset.filter))});
function openProduct(name){const p=productData[name];if(!p)return;activeProduct=name;document.getElementById('modalProductName').textContent=name;document.getElementById('modalProductDescription').textContent=p.description;const img=document.getElementById('modalProductImage');img.src=p.image;img.alt=name;modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function closeProduct(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
document.querySelectorAll('.product-card').forEach(card=>{const name=card.querySelector('.add-btn').dataset.product;const image=card.querySelector('.product-image');image.addEventListener('click',()=>openProduct(name));image.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openProduct(name)}});card.querySelector('.product-info h3').addEventListener('click',()=>openProduct(name))});
modal.querySelectorAll('[data-close-product]').forEach(el=>el.addEventListener('click',closeProduct));
document.getElementById('modalAddToCart').addEventListener('click',()=>{add(activeProduct);closeProduct()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeProduct();closeCart()}});
function orderText(){const entries=Object.entries(cart).filter(([n,q])=>q>0);return entries.length?'नमस्कार, मला खालील उत्पादने ऑर्डर करायची आहेत:\n'+entries.map(([n,q])=>`• ${n} — ${q} पॅक`).join('\n')+'\nकृपया किंमत, पॅक साइज आणि उपलब्धता कळवा.':'नमस्कार, भुलेश्वर नमकीनच्या उत्पादनांची किंमत आणि उपलब्धता जाणून घ्यायची आहे.'}
function whatsapp(){const phone='';const url='https://wa.me/'+phone+'?text='+encodeURIComponent(orderText());window.open(url,'_blank')}
document.getElementById('checkout').onclick=whatsapp;document.getElementById('contactOrder').onclick=whatsapp;
document.getElementById('year').textContent=new Date().getFullYear();
renderCart();
