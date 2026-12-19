// An illustrative height field sampled at different resolutions.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const sizes = document.querySelectorAll('.mesh-controls button');
function draw(n) {
  const {sin,cos,hypot} = Math;
  const point = (i,j) => {
    const u = i/n, v = j/n;
    const z = 62*sin(6.7*u + 3.5*v - 1.6) + 46*cos(7.2*v - 4.4*u + 0.4)
      + 17*sin(11*u+6*v) + 12*cos(13*v+4*u);
    return [28+391*u+160*v, 158-85*u+174*v-z, z];
  };
  ctx.setTransform(2,0,0,2,0,0);
  ctx.clearRect(0,0,608,400);
  function triangle(a,b,c) {
    const sign = b[0]>a[0] ? 1 : -1;
    const dx = sign*(b[2]-a[2])*n/391, dy = sign*(c[2]-a[2])*n/391;
    const light = (0.67+0.44*dx-0.54*dy)/hypot(1,dx,dy);
    const t = Math.max(0,Math.min(1,(light+.57)/1.54));
    const shade = 'rgb('+[15+184*t**2,53+173*t,123+132*t].join(',')+')';
    ctx.beginPath();
    ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.lineTo(c[0],c[1]); ctx.closePath();
    ctx.fillStyle=shade; ctx.fill();
    ctx.strokeStyle=shade; ctx.lineWidth=0.9; ctx.stroke();
    ctx.strokeStyle='rgba(9,56,126,.55)'; ctx.lineWidth=0.75; ctx.stroke();
  }
  for (let j=0;j<n;j++) for (let i=n-1;i>=0;i--) {
    const a=point(i,j), b=point(i+1,j), c=point(i,j+1), d=point(i+1,j+1);
    triangle(a,b,c); triangle(d,c,b);
  }
}
for (const button of sizes) button.addEventListener('click',()=>{
  for (const b of sizes) b.setAttribute('aria-pressed',String(b===button));
  draw(Number(button.value));
});
draw(32);
document.querySelector('.mesh-controls').hidden=false;
document.querySelectorAll('video').forEach(video=>video.addEventListener('play',()=>{
  for (const other of document.querySelectorAll('video')) if(other!==video) other.pause();
}));

const bloom = document.querySelector('.featured video');
if (bloom && 'IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < 0.5) return;
    observer.disconnect();
    bloom.play().catch(() => {}); // Native controls remain available if autoplay is blocked.
  }, {threshold: 0.5});
  observer.observe(bloom);
}
