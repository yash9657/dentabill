const VERTEX = 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}';

const FRAGMENT = `precision highp float;
uniform vec2 size,pointer;uniform float time,voice,progress;
float hash(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5);}
float noise(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float cloud(vec2 a){float s=0.,k=.5;
  for(int i=0;i<5;i++){s+=k*noise(a);a=mat2(1.6,1.2,-1.2,1.6)*a+3.1;k*=.5;}return s;}
void main(){
  vec2 u=gl_FragCoord.xy/size,q=u*vec2(size.x/size.y,1.)+(pointer-.5)*.12;
  vec2 w=vec2(cloud(q*1.3+vec2(time*.03,time*.015)),cloud(q*1.3+vec2(5.2,1.3-time*.02)));
  float c=cloud(q*vec2(1.5,2.3)+w*1.9+vec2(time*.018,-progress*.7)),y=u.y+(w.x-.5)*.35;
  vec3 k=mix(vec3(1.,.84,.74),vec3(.62,.8,1.),smoothstep(-.05,.42,y));
  k=mix(k,vec3(.2,.44,.98),smoothstep(.3,.72,y));
  k=mix(k,vec3(.08,.27,.86),smoothstep(.72,1.15,y));
  k=mix(k,vec3(1.,.97,.95),smoothstep(.5,.86,c+(.42-u.y)*.38)*.86);
  k+=voice*.05*smoothstep(.7,0.,length(u-vec2(.5,.35)));
  k+=(hash(gl_FragCoord.xy+time)-.5)*.018;
  gl_FragColor=vec4(k,1.);
}`;

const UNIFORMS = ['size', 'pointer', 'time', 'voice', 'progress'] as const;
const SHARP = 0.6;
const LIGHT = 0.35;
const SLOW_FRAME_SECONDS = 0.026;
const SLOW_FRAMES_BEFORE_LIGHT = 24;

export interface SkyFrame {
  readonly time: number;
  readonly delta: number;
  readonly voice: number;
  readonly progress: number;
  readonly pointer: readonly [number, number];
}

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

/** Draws the drifting sky, or returns null when WebGL is missing and the CSS gradient shows. */
export function createSky(canvas: HTMLCanvasElement): ((frame: SkyFrame) => void) | null {
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const program = gl.createProgram();
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  if (!vertex || !fragment) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.bindAttribLocation(program, 0, 'a');
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const [size, pointer, time, voice, progress] = UNIFORMS.map((name) =>
    gl.getUniformLocation(program, name),
  );
  let scale = SHARP;
  let slowFrames = 0;

  return (frame) => {
    slowFrames = frame.delta > SLOW_FRAME_SECONDS ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames > SLOW_FRAMES_BEFORE_LIGHT) scale = LIGHT;
    const width = Math.max(1, Math.round(canvas.clientWidth * scale));
    const height = Math.max(1, Math.round(canvas.clientHeight * scale));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    gl.uniform2f(size ?? null, width, height);
    gl.uniform2f(pointer ?? null, frame.pointer[0], frame.pointer[1]);
    gl.uniform1f(time ?? null, frame.time + 20);
    gl.uniform1f(voice ?? null, frame.voice);
    gl.uniform1f(progress ?? null, frame.progress);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
