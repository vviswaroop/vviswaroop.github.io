const vertex = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const fragment = `precision highp float;
uniform vec2 size;uniform vec2 pointer;uniform float time;
float fold(vec2 p){
  p+=.34*sin(p.yx*vec2(1.7,2.1)+vec2(time*.11,-time*.09));
  p+=.22*sin(p.yx*vec2(3.1,2.6)+vec2(-time*.13,time*.1)+1.7);
  return sin(p.x*2.1+p.y*3.4+.9*sin(p.x*1.3-p.y*1.1+time*.12));
}
void main(){
  vec2 uv=gl_FragCoord.xy/size;
  vec2 p=(gl_FragCoord.xy-.5*size)/min(size.x,size.y*2.2)*2.1;
  vec2 d=p-pointer;
  p+=d*.2*exp(-dot(d,d)*3.);
  float e=.012;
  float h=fold(p);
  vec2 g=vec2(fold(p+vec2(e,0.))-h,fold(p+vec2(0.,e))-h)/e;
  vec3 n=normalize(vec3(-g*.42,1.));
  float a=.5+.5*h;
  float b=.5+.5*sin(p.x*1.15-p.y*.8+h*.7+time*.07);
  vec3 periwinkle=vec3(.42,.47,1.),pink=vec3(1.,.55,.74),coral=vec3(1.,.62,.45),mint=vec3(.52,.9,.82);
  vec3 c=mix(periwinkle,pink,smoothstep(.15,.8,b));
  c=mix(c,coral,smoothstep(.55,1.,b)*smoothstep(.2,.9,a));
  c=mix(c,mint,smoothstep(.62,1.,1.-b)*smoothstep(.35,1.,a)*.85);
  float light=dot(n,normalize(vec3(-.45,.6,.75)));
  c=mix(c*vec3(.66,.58,.9)+vec3(.1,.08,.16),c*1.04,smoothstep(.05,.85,light));
  c+=.34*pow(max(dot(n,normalize(vec3(-.25,.35,.9))),0.),26.);
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.022;
  gl_FragColor=vec4(c,1.);
}`;

export function mountSilk(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
  if (!gl) return;
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, 'p');
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const [size, pointer, time] = [uniform('size'), uniform('pointer'), uniform('time')];

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const at = { x: 9, y: 9 };
  const target = { x: 9, y: 9 };
  let frame = 0;
  let visible = true;

  const draw = (ms: number) => {
    at.x += (target.x - at.x) * 0.04;
    at.y += (target.y - at.y) * 0.04;
    gl.uniform2f(size, canvas.width, canvas.height);
    gl.uniform2f(pointer, at.x, at.y);
    gl.uniform1f(time, 20 + ms / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = (ms: number) => { draw(ms); frame = requestAnimationFrame(loop); };
  const update = () => {
    cancelAnimationFrame(frame);
    if (still.matches) draw(0);
    else if (visible) frame = requestAnimationFrame(loop);
  };
  new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw(still.matches ? 0 : performance.now());
  }).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(canvas);
  still.addEventListener('change', update);
  canvas.addEventListener('pointermove', (event) => {
    const box = canvas.getBoundingClientRect();
    const scale = 2.1 / Math.min(box.width, box.height * 2.2);
    target.x = (event.clientX - box.left - box.width / 2) * scale;
    target.y = -(event.clientY - box.top - box.height / 2) * scale;
    if (at.x === 9) Object.assign(at, target);
  });
}
