// Sweep a tube around a trefoil, using the tangent to build each local frame.
const vertex = `#version 300 es
uniform vec3 angle;
uniform float clock;
out vec3 normal;
out float phase;
vec3 curve(float t) {
 float r=1.89+1.1*cos(3.*t), a=2.*t+.68;
 return vec3(r*cos(a),r*sin(a),1.04*sin(3.*t));
}
mat2 turn(float t){float c=cos(t),s=sin(t);return mat2(c,s,-s,c);}
vec3 spin(vec3 p){
 p.xz=turn(angle.x)*p.xz;
 p.yz=turn(angle.y)*p.yz;
 p.xy=turn(angle.z)*p.xy;
 return p;
}
void main(){
 int k=gl_VertexID%6;
 float t=float(gl_VertexID/192+int(k==1||k==2||k==4))*.0245436926;
 float a=float(gl_VertexID/6%32+int(k==2||k>=4))*.19634954;
 vec3 tangent=normalize(curve(t+.001)-curve(t-.001));
 vec3 u=normalize(cross(tangent,vec3(0,0,1)));
 vec3 n=cos(a)*u+sin(a)*cross(tangent,u);
 normal=spin(n);
 phase=t;
 vec3 p=spin(curve(t)+(.59+.046*sin(3.*t-1.65*clock))*n);
 gl_Position=vec4((p.xy+vec2(.17,.14))*vec2(.256,-.256),-p.z*.22,1);
}`;
const fragment = `#version 300 es
precision highp float;
uniform float clock;
in vec3 normal;
in float phase;
out vec4 color;
float light(float v,float w){return exp(-v*v/(w*w));}
void main(){
 vec3 n=normalize(normal),r=reflect(vec3(0,0,-1),n);
 float y=r.y+.3*r.x+.008*sin(phase*166.);
 vec3 c=vec3(.09,.036,.19);
 c+=vec3(.32,.18,.72)*light(y+.38,.38);
 c+=vec3(.76,.74,.87)*light(y+.59,.15);
 c+=vec3(.45,.32,.78)*light(y+.29,.035);
 c+=vec3(.38,.21,.86)*light(y-.66,.24);
 c+=vec3(.57,.61,.92)*light(r.x-.75,.09);
 c+=vec3(.78,.74,.9)*light(y-.62,.06);
 c+=vec3(.34,.21,.7)*light(r.x+.84,.13);
 c+=vec3(.42,.3,.67)*pow(1.-abs(n.z),3.);
 float glint=pow(.5+.5*cos(phase*3.-clock*1.65),16.);
 c+=vec3(.21,.32,.49)*glint*(.26+light(y-.08,.21));
 color=vec4(c*(.85+.023*sin(phase*166.))*(1.17-.8*gl_FragCoord.z),1);
}`;

export function mount(canvas, reduce) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  const box = canvas.parentElement;
  let visible = false,
    frame = 0,
    last = 0,
    time = 0,
    render;
  if (gl) {
    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.useProgram(program);
      gl.enable(gl.DEPTH_TEST);
      const angle = gl.getUniformLocation(program, 'angle');
      const clock = gl.getUniformLocation(program, 'clock');
      render = (a, b, c) => {
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.uniform1f(clock, time);
        gl.uniform3f(angle, a, b, c);
        gl.drawArrays(gl.TRIANGLES, 0, 256 * 32 * 6);
      };
    }
  }
  function tick(now) {
    frame = 0;
    if (!visible || document.hidden || reduce.matches) return;
    if (now - last > 30) {
      time += Math.min(now - last, 50) * 0.001;
      last = now;
      const a = 0.78 * Math.sin(time * 0.57),
        b = 0.44 * Math.sin(time * 0.86),
        c = time * 0.36 + 0.16 * Math.sin(time * 0.94) + (1.4 * window.scrollY) / window.innerHeight;
      if (render) render(a, b, c);
      else
        box.querySelector('picture').style.transform =
          `perspective(900px) rotateY(${Math.sin(a) * 0.56}rad) rotateX(${Math.sin(b) * 0.5}rad) rotate(${c + a * 0.5}rad)`;
    }
    frame = window.requestAnimationFrame(tick);
  }
  function wake() {
    if (!frame && visible && !reduce.matches && !document.hidden) frame = window.requestAnimationFrame(tick);
  }
  function sync() {
    const active = !reduce.matches;

    canvas.hidden = !active;
    box.classList.toggle('live', active && !!render);
    if (!active) box.querySelector('picture').style.transform = '';
    last = 0;
    wake();
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  }).observe(box);
  new window.ResizeObserver(() => {
    const size = Math.min(760, Math.round(box.clientWidth * window.devicePixelRatio));
    canvas.width = canvas.height = size;
    gl?.viewport(0, 0, size, size);
    last = 0;
    wake();
  }).observe(box);
  canvas.addEventListener('webglcontextlost', () => {
    render = null;
    sync();
  });
  document.addEventListener('visibilitychange', wake);
  reduce.addEventListener('change', sync);
  sync();
}
