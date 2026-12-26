// 仕上げ: 奥をぼかす・人のりんかくに光・遠くほど空の色にとける。使い方: const P=new Post(renderer,W,H); P.fix(scene); P.render(scene,cam,{focus,dof,rim,rimc,fog,fogc,f0,f1})
import * as T from 'three';
export class Post{constructor(r,W,H){this.r=r;this.rt=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:4,depthTexture:new T.DepthTexture(W,H,T.UnsignedIntType)});this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);const u=this.u={c:{value:this.rt.texture},z:{value:this.rt.depthTexture},px:{value:new T.Vector2(1/W,1/H)},nf:{value:new T.Vector2()},focus:{value:6},dof:{value:7},rim:{value:.5},rimc:{value:new T.Color('#FFF3D0')},fog:{value:0},fogc:{value:new T.Color('#CFEBFA')},f0:{value:10},f1:{value:40}};
  this.s=new T.Scene();this.s.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 v;uniform sampler2D c,z;uniform vec2 px,nf;uniform float focus,dof,rim,fog,f0,f1;uniform vec3 rimc,fogc;
  float L(vec2 p){float d=texture2D(z,p).x*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-d*(nf.y-nf.x));}
  vec4 F(vec2 p,float q){vec4 a=texture2D(c,p);a.rgb=mix(a.rgb,fogc*min(1.,a.a),fog*clamp((q-f0)/(f1-f0),0.,1.));return a;}
  vec3 S(vec3 x){return mix(12.92*x,1.055*pow(max(x,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,x));}
  void main(){float q=L(v);vec4 a=F(v,q);float R=dof*clamp((q-focus)/focus*1.15,0.,1.);
    if(R>.8){vec4 t=a;float n=1.;for(int i=1;i<22;i++){float k=sqrt(float(i)/21.)*R,g=float(i)*2.39996;vec2 p=v+vec2(cos(g),sin(g))*k*px;float y=L(p);if(y>focus+(q-focus)*.35){t+=F(p,y);n+=1.;}}a=t/n;}
    else if(q<focus&&a.a>.97){float w=rim*30./q;vec2 o=vec2(.85,.55)*w*px;float e=min(L(v+o)-q,L(v+o*.6)-q);a.rgb=mix(a.rgb,a.rgb*1.12+rimc*.30,smoothstep(.35,.7,e)*.8);}
    float A=min(1.,a.a/.9);gl_FragColor=vec4(S(a.rgb),A);}`})));}
  fix(s){const D=new Set();s.traverse(q=>{if(q.userData.ol&&!D.has(q.material)){D.add(q.material);q.material.uniforms.col.value.convertSRGBToLinear();q.material.fragmentShader='uniform vec3 col;void main(){gl_FragColor=vec4(col,.9);}';q.material.needsUpdate=true;}});}
  render(s,cam,o={}){const u=this.u;u.nf.value.set(cam.near,cam.far);for(const k in o){if(k==='rimc'||k==='fogc')u[k].value.set(o[k]);else u[k].value=o[k];}this.r.setRenderTarget(this.rt);this.r.clear();this.r.render(s,cam);this.r.setRenderTarget(null);this.r.clear();this.r.render(this.s,this.cam);}}
