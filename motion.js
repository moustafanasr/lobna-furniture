(() => {
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(!window.gsap || !window.ScrollTrigger || reduced.matches)return;
const plugins=[window.ScrollTrigger,window.ScrollSmoother,window.ScrollToPlugin].filter(Boolean); gsap.registerPlugin(...plugins);
let smooth=null; const mm=gsap.matchMedia();
mm.add('(min-width: 701px) and (pointer: fine)',()=>{if(window.ScrollSmoother){smooth=ScrollSmoother.create({wrapper:'#smooth-wrapper',content:'#smooth-content',smooth:1.25,effects:true,normalizeScroll:false});}return ()=>{smooth?.kill();smooth=null;};});
const seen=new WeakSet();
function reveal(){document.querySelectorAll('.products article,.story figure,.detail figure,.section .heading,.cart-row,.form,.notice,#details').forEach(el=>{if(seen.has(el))return;seen.add(el);gsap.from(el,{autoAlpha:0,y:24,duration:.7,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 96%',once:true}});});}
window.formMotionRefresh=()=>{reveal();requestAnimationFrame(()=>ScrollTrigger.refresh());};
gsap.timeline().from('.hero figure',{clipPath:'inset(100% 0 0 0)',duration:1,stagger:.12,ease:'power3.out'}).from('.hero-copy,.page-title',{autoAlpha:0,y:24,duration:.65},'-=.5');
reveal();
function jump(target){const offset=24;if(smooth && window.ScrollToPlugin){gsap.to(window,{duration:1,scrollTo:{y:smooth.offset(target,'top '+offset+'px'),autoKill:true},ease:'power3.inOut',overwrite:'auto'});}else if(window.ScrollToPlugin){gsap.to(window,{duration:.8,scrollTo:{y:target,offsetY:offset,autoKill:true},ease:'power2.inOut',overwrite:'auto'});}else if(smooth){smooth.scrollTo(target,true,'top 24px');}else target.scrollIntoView({behavior:'smooth'});}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.hash.length<2)return;const target=document.getElementById(a.hash.slice(1));if(!target)return;e.preventDefault();jump(target);history.replaceState(null,'',a.hash);});
window.addEventListener('load',()=>ScrollTrigger.refresh());document.fonts?.ready.then(()=>ScrollTrigger.refresh());
})();