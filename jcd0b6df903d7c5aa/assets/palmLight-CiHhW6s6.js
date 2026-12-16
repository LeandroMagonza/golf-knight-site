import{Dt as e,Gt as t,Qn as n}from"./three.core-8A0SFApn.js";var r=new t(.42,.42),i=new n({uniforms:{seconds:{value:0},side:{value:1},power:{value:0}},transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,vertexShader:`
    varying vec2 xy;
    void main(){
      xy=uv*2.-1.;
      vec4 center=modelViewMatrix[3];
      center.xy+=position.xy*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*center;
    }
  `,fragmentShader:`
    varying vec2 xy;
    uniform float seconds, side, power;
    void main(){
      vec2 p=xy;
      p.x*=side;
      float t=seconds+side*2.4;
      float r=length(p);
      float intensity=.52*exp(-7.*r*r)*(.92+.16*sin(6.*t));
      float light=0.;
      for(int i=0;i<9;i++){
        float k=float(i);
        float a=k*2.4+t*(1.35+mod(k,3.)*.35);
        float f=fract(t*.64+k*.327);
        vec2 d=p-vec2(cos(a)*(.24+.39*f),sin(a)*.27+.73*f-.34);
        float ray=abs(d.x)*1.46+abs(d.y)*.79;
        light+=sin(3.14159*f)*(1.-smoothstep(.004,.065,ray));
      }
      vec3 c=vec3(.04,.93,.95)*intensity+vec3(.61,1.,.95)*light*1.75;
      gl_FragColor=vec4(c*power,1.);
    }
  `});function a(t,n){for(let a of[-1,1]){let o=t.getObjectByName(a<0?`PalmR`:`PalmL`);if(!o)continue;let s=new e(r,i);s.position.set(0,.204,.014),s.onBeforeRender=()=>{i.uniforms.seconds.value=performance.now()*.001,i.uniforms.side.value=a,i.uniforms.power.value=n(),i.uniformsNeedUpdate=!0},o.add(s)}}export{a as t};