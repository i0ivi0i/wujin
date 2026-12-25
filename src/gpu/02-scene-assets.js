	/* Three.js r160 符号桥接、场景图集与材质。 */
const {PCFSoftShadowMap:Mh,BackSide:Ti,DoubleSide:Bi,NormalBlending:Ns,AdditiveBlending:Ai,RepeatWrapping:Ja,ClampToEdgeWrapping:fs,LinearFilter:qi,SRGBColorSpace:di,DynamicDrawUsage:Dl,Vector2:ot,Quaternion:sn,Vector3:z,Matrix3:nt,Texture:ci,Vector4:Ft,Box3:Fn,Matrix4:At,Euler:xn,Color:De,MeshBasicMaterial:zt,Float32BufferAttribute:Rt,BufferGeometry:yi,Mesh:Mt,BoxGeometry:gn,ShaderMaterial:wt,PerspectiveCamera:Di,Group:Bn,Fog:pl,Scene:Yr,InterleavedBufferAttribute:io,InstancedBufferAttribute:Kr,InstancedMesh:ml,Frustum:pr,CanvasTexture:xl,CylinderGeometry:Os,ConeGeometry:vl,IcosahedronGeometry:mr,OctahedronGeometry:_l,PlaneGeometry:Ct,RingGeometry:no,SphereGeometry:Zn,TorusGeometry:Zr,MeshStandardMaterial:Ml,HemisphereLight:Tl,OrthographicCamera:$r,DirectionalLight:so,InstancedBufferGeometry:ro,InstancedInterleavedBuffer:Al,WebGLRenderer:vf}=window.__T160;
	var Hm = { value: new ci() }, _f = { value: new ci() }, aa = { value: 0 }, mo = { value: 0 }, Bl = { value: 0 }, Qn = Array.from({ length: 3 }, () => ({
		map: new ci(),
		ready: false
	}));
	async function Vm(i, e) {
		let t = JSON.parse(i);
		async function n(r, a) {
			let src = (r.startsWith("/") || r.startsWith("assets/") || r.startsWith("data:") || /\.(?:jpe?g|png)$/i.test(r)) ? r : "data:image/png;base64," + r;
			let c = await window.__erLoadImage(src), l = new ci(c);
			l.colorSpace = di;
			l.flipY = false;
			l.anisotropy = a === 1 ? Math.min(4, e.capabilities.getMaxAnisotropy()) : 1;
			a >= 2 && (l.generateMipmaps = false, l.minFilter = qi);
			l.needsUpdate = true;
			e.initTexture(l);
			a === 0 ? (Hm.value = l, aa.value = 1) : a === 1 ? (_f.value = l, mo.value = 1) : (Qn[a - 2].map = l, Qn[a - 2].ready = true);
		}
		let s = async (r) => {
			let a = t[r];
			if (a) {
				for (let o = 0; o < 3; o++) try {
					await n(a, r);
					return;
				} catch {
					o < 2 && await new Promise((c) => setTimeout(c, o ? 1200 : 360));
				}
				console.warn("Atlas unavailable", r);
			}
		};
		await Promise.all([s(1), s(2)]);
		await Promise.all([
			s(0),
			s(3),
			s(4)
		]);
	}
	function Gm() {
		let i = new wt({
			uniforms: {
				skyArt: Hm,
				hasSkies: aa,
				routeLight: Bl,
				land: { value: Qn[0].map },
				lastLand: { value: Qn[0].map },
				tile: { value: new ot() },
				lastTile: { value: new ot() },
				expanse: { value: 0 },
				blend: { value: 1 },
				oldRail: { value: 0 },
				aspect: { value: 1 },
				board: { value: 0 },
				tick: { value: 0 },
				drift: { value: 0 },
				roll: { value: 0 },
				haze: { value: new De() }
			},
			depthWrite: false,
			vertexShader: `
   varying vec2 st;
   void main(){
     st=vec2(uv.x,1.-uv.y);
     gl_Position=vec4(position.xy,1.,1.);
   }`,
			fragmentShader: `
   varying vec2 st;
   uniform sampler2D skyArt;
   uniform sampler2D land,lastLand;
   uniform vec2 tile,lastTile;
   uniform float blend,oldRail,expanse;
   vec2 plate(vec2 uv,vec2 origin,float phase,float aspect,float drift){
     float width=clamp(.84*aspect+.15,.49,.988);
     // A higher wide-screen viewpoint exposes the bottom of both banks.
     // Map the remaining painted foreground into that space, leaving the sky fixed.
     float height=clamp(.55+(aspect-.54)*.24,.53,.87);
     uv.y-=max(uv.y-.30,0.)*(1.-(height-.30)/.72)*expanse;
     vec2 pos=vec2(.5+(uv.x-.5)*width+drift+.008*sin(phase*.19),uv.y/height);
     return origin+.5*clamp(pos,vec2(.009),vec2(.991));
   }
   uniform vec3 haze;
   uniform float tick,aspect,routeLight,hasSkies,drift,roll,board;
   // Each environment keeps its own atlas crop, horizon and parallax.
   // At zero ascent this is exactly the canyon shown before the chest.
   vec3 viewAt(float row,vec2 uv){
     float arch=step(.5,row),moon=step(1.5,row);
     float span=clamp(.42*aspect+.125+.194*arch-.255*moon,.278,.978);
     float focus=.498+moon*.055+drift+.005*sin(tick*.28);
     float u=clamp(focus+(uv.x-.5)*(span+(arch-moon)*.129*(1.-4.*(st.x-.5)*(st.x-.5))),.004,.996);
     float depth=uv.y/(.436+.006*arch+.051*min(1.,aspect));
     float y=mix(.004,.326,clamp(depth,0.,.99))+.3329*row;
     vec3 c=texture2D(skyArt,vec2(u,y)).rgb;
     vec3 bounce=mix(vec3(.54,.17,.074),vec3(.48,.764,1.),arch);
     bounce=mix(bounce,vec3(.09,.085,.271),moon);
     c=mix(c,bounce,smoothstep(.835,1.012,depth));
     vec3 bottom=mix(vec3(.245,.054,.022),vec3(.14,.38,.78),arch);
     bottom=mix(bottom,vec3(.018,.013,.093),moon);
     return mix(c,bottom,smoothstep(.973,1.98,depth)*.96);
   }
   void main(){
     vec2 p=st-.5;
     vec2 uv=p+vec2(.5+roll*p.y/aspect,.5-roll*p.x*aspect);
     vec3 c;
     if(routeLight<0.){
       c=texture2D(land,plate(uv,tile,tick,aspect,drift)).rgb;
       if(blend<1.){
         vec3 start=oldRail>.5?viewAt(2.,uv):texture2D(lastLand,plate(uv,lastTile,tick,aspect,drift)).rgb;
         float edge=clamp(blend+(1.-blend)*blend*(.43-uv.y)*.64,0.,1.);
         c=mix(start,c,edge);
       }
       float fade=smoothstep(.42+.15*min(aspect,1.6),.82+.24*expanse,uv.y);
       c=mix(c,haze*(.48-.32*expanse),fade*(.91-.28*expanse));
     }else if(routeLight==2.&&board<1.){
       c=mix(viewAt(1.,uv),viewAt(2.,uv),board);
     }else if(routeLight==1.&&board>0.&&board<1.){
       // Keep the lower rock faces a little longer as the train climbs.
       float middle=4.*board*(1.-board);
       float upper=1.-smoothstep(.1,.43,uv.y);
       float fade=clamp(board+middle*(.15*upper-.064+.041*p.x),0.,1.);
       vec3 canyon=viewAt(0.,uv-vec2(.008,.064)*board);
       vec3 islands=viewAt(1.,uv+vec2(.014,.045)*(1.-board));
       // Cloud light covers the distant skyline only, with no exposure
       // spike or full-screen wash over the captain and warning lanes.
       float cloudWidth=min(.205,.125*aspect);
       vec3 cloud=texture2D(skyArt,vec2(.609+cloudWidth*p.x+.022*(board-.5),
         .564+.091*clamp(uv.y*1.94+.165-.293*board,0.,1.))).rgb;
       vec3 mist=mix(vec3(.97,.616,.358),vec3(.516,.776,1.),board);
       float veil=smoothstep(.08,.49,fade)*(1.-smoothstep(.49,.94,fade));
       veil*=.14+.68*smoothstep(.069,.204,uv.y);
       c=mix(mix(canyon,islands,fade),mix(mist,cloud,.59),veil);
     }else{
       c=viewAt(routeLight==1.&&board<=0.?0.:routeLight,uv);
     }
     if(routeLight>=0.)c=mix(mix(vec3(.06,.29,.77),haze,smoothstep(.0,.5,uv.y)),c,hasSkies);
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`
		}), e = new Mt(new Ct(2, 2), i);
		return e.frustumCulled = false, e.renderOrder = 10, e;
	}
	function Mf(i = false) {
		return new wt({
			uniforms: {
				steelArt: _f,
				hasPlates: mo,
				routeLight: Bl
			},
			defines: i ? { WALL: 1 } : {},
			vertexShader: `
   varying vec3 world;
   varying vec2 st;
   void main(){
    vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
    world=p.xyz;
    st=vec2(uv.x,1.-uv.y);
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
			fragmentShader: `
   varying vec3 world;
   varying vec2 st;
   uniform sampler2D steelArt;
   uniform float routeLight,hasPlates;
   void main(){
     vec3 eye=normalize(cameraPosition-world);
     #ifdef WALL
       vec3 plate=texture2D(steelArt,vec2(.004+.992*st.x,.004+.319*st.y)).rgb;
       vec3 c=mix(vec3(.6,.016,.009),plate,hasPlates);
       c*=vec3(1.07,.96,.92)*(.53+.47*(1.-st.y));
       c+=vec3(1.,.6,.34)*.13*pow(max(0.,eye.z),7.);
       c+=vec3(.25,.12,.093)*pow(1.-st.y,9.);
       vec3 haze=vec3(.97,.526,.22);
     #else
       vec3 enamel=texture2D(steelArt,vec2(.503+.494*st.x,.334+.661*st.y)).rgb;
       vec3 c=mix(vec3(.034,.18,.52),enamel,hasPlates);
       float x=st.x-.5;
       float q=1.-smoothstep(.38,.5,abs(x));
       float track=smoothstep(.0,.004,.009-abs(x))*smoothstep(.22,.235,st.y)*(1.-smoothstep(.39,.4,st.y));
       float shine=clamp(1.-abs(x-.168-.18*eye.x+.085*eye.y)*5.1,0.,1.);
       c*=.72+.286*q;
       c+=vec3(.084,.12,.18)*q*pow(max(.0,eye.z),16.);
       c+=vec3(.22,.42,.85)*shine*shine*.49+.055*q*pow(max(0.,eye.z),8.);
       float night=step(1.5,routeLight);
       c=mix(c,vec3(c.b*.138,c.g*.28,c.b*.31)+vec3(.014,.004,.024),night);
       c+=night*vec3(.66,.025,1.)*(1.-smoothstep(.0,.02,abs(abs(x)-.395)));
       c+=vec3(.36,.48,.58)*track;
       vec3 haze=mix(vec3(.44,.79,1.),vec3(.14,.064,.355),night);
     #endif
     c=mix(c,haze,.78*smoothstep(27.,92.,length(cameraPosition-world)));
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`
		});
	}
	var ht = {
		sunTint: { value: new De(16771005) },
		skyTint: { value: new De(7128831) },
		airTint: { value: new De(11065845) },
		sunDir: { value: new z(-.67, .74, -.57).normalize() },
		phase: { value: 0 },
		night: { value: 0 },
		urban: { value: 1 },
		upright: { value: 0 },
		decals: { value: new De(16758568) },
		metal: { value: 0 },
		roadZ: { value: 0 },
		gateZ: { value: 0 },
		gateA: { value: new De(1560574) },
		gateB: { value: new De(4718511) },
		gateOn: { value: 0 },
		heroX: { value: 0 },
		surge: { value: 0 },
		jetZ: { value: 0 },
		bossHeat: { value: 0 },
		pulse: { value: new z(0, 0, 0) }
	}, V5 = `
uniform float upright;
varying vec3 wpos;
varying vec3 local;
varying vec3 surface;
varying vec3 paint;
void main(){
 mat4 m = modelMatrix;
 #ifdef USE_INSTANCING
  m *= instanceMatrix;
 #endif
 vec3 n=normal;
 mat3 mat=mat3(m);
 n/=vec3(max(1e-7,dot(mat[0],mat[0])),max(1e-7,dot(mat[1],mat[1])),max(1e-7,dot(mat[2],mat[2])));
 surface=normalize(mat*n);
 local=position;
 wpos=(m*vec4(local,1.)).xyz;
 paint=color;
 #ifdef USE_INSTANCING_COLOR
  paint*=instanceColor;
 #endif
 gl_Position=projectionMatrix*viewMatrix*vec4(wpos,1.);
 #ifdef ARCHITECTURE
  // Evaluate horizontal perspective at road height, holding each vertical
  // line over its base. Leave depth, ground contacts and gameplay intact.
  float baseDepth=gl_Position.w+viewMatrix[1].z*wpos.y;
  gl_Position.x*=mix(1.,clamp(gl_Position.w/max(.1,baseDepth),.53,1.62),upright);
 #endif
}`, G5 = `
varying vec3 wpos;
varying vec3 local;
varying vec3 surface;
varying vec3 paint;
uniform vec3 sunTint;
uniform vec3 sunDir;
uniform vec3 skyTint;
uniform vec3 airTint;
uniform vec3 pulse;
uniform float phase;
uniform float night;
uniform float urban;
uniform float bossHeat;
uniform float heroX;
uniform float surge;
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
void main(){
 vec3 N=normalize(surface),V=normalize(cameraPosition-wpos);
 float facing=clamp(dot(N,V),0.,1.);
 vec3 H=normalize(V+sunDir);
 float rim=pow(1.-facing,3.);
 float Nl=dot(N,sunDir);
 float hemi=.5+.5*N.y;
 float lighting=smoothstep(-.19,.27,Nl);
 vec3 key=sunTint*(.17+.62*lighting+.29*max(0.,Nl));
 vec3 sky=mix(vec3(.106,.114,.19),.39*skyTint+.30,hemi);
 vec3 colorBase=paint*(sky+key);
 float luminance=dot(paint,vec3(.215,.65,.135));
 float luma=max(paint.x,max(paint.y,paint.z));
 vec3 lightBand=max(vec3(0.),paint-vec3(.96));
 #ifdef ARCHITECTURE
   float h=wpos.y;
   if(urban>0.){
     float azimuth=abs(N.x)>.52?wpos.z:wpos.x;
     vec2 cell=vec2(azimuth*1.62,h*1.17);
     vec2 uv=fract(cell);
     vec2 fade=fwidth(cell)*.52;
     vec2 sl=smoothstep(vec2(.084,.127)-fade,vec2(.105,.168)+fade,.5-abs(uv-.5));
     float pane=sl.x*sl.y*smoothstep(.94,.992,1.-abs(N.y)*.25);
     float intensity=hash(floor(cell)+floor(wpos.xz*.083));
     float windowMask=urban*(1.-smoothstep(.225,.39,luminance))*step(9.32,abs(wpos.x));
     float glass=.6*smoothstep(.0,.62,N.x+.16)+.34*hemi;
     vec3 reflection=mix(vec3(.015,.061,.142),vec3(.38,.72,.924),glass*(1.-night*.69));
     reflection+=sunTint*(.76-night*.22)*pow(max(0.,dot(N,H)),16.);
     colorBase=mix(colorBase,mix(colorBase*.46,reflection,.65),windowMask*pane);
     colorBase+=mix(vec3(.11,.69,1.),vec3(1.,.54,.18),step(.78,intensity))*step(.892,intensity)*windowMask*pane*(night+.078);
   }
   colorBase+=skyTint*rim*.16;
   colorBase*=.81+.19*smoothstep(-6.,3.,h);
   colorBase+=lightBand*(.47+.38*night);
   if(abs(wpos.x)>14.){
      float rockY=wpos.y+sin(wpos.x*.42+wpos.z*.094)*.23;
      float layer=hash(vec2(floor(rockY*1.74),.3));
      float cracks=hash(floor(vec2(wpos.x*.65+wpos.z*1.36,rockY*.43)));
      colorBase*=mix(vec3(.39,.24,.19),vec3(1.27,.99,.78),.34+.66*layer);
      colorBase+=vec3(.12,.029,.005)*cracks;
   }
   float density=smoothstep(29.,137.,length(wpos-cameraPosition))*.88;
   colorBase=mix(colorBase,airTint,clamp(density,0.,1.));
   // Reduce chroma in the scenery only. The character, pickups, warnings
   // and gate surfaces are separate materials and keep their signal colors.
   float ambientLuma=dot(colorBase,vec3(.2126,.7152,.0722));
   colorBase=mix(ambientLuma*vec3(1.04,.79,.69),colorBase,.946)*(.85+.08*night);
 #else
   float metal=1.-smoothstep(.035,.34,luminance);
   float spec=pow(max(0.,dot(N,H)),25.);
   float skySpec=pow(max(0.,dot(normalize(vec3(-.43,.77,.98)+V),N)),48.);
   float edge=pow(1.-facing,2.7);
   float crown=smoothstep(-.18,.37,N.y);
   colorBase*=mix(.71,1.04,smoothstep(.04,.67,wpos.y));
   colorBase+=paint*(.052+.082*crown);
   colorBase+=mix(vec3(.293,.616,.956),sunTint*1.26,lighting)*edge*(.069+.225*crown);
   vec3 ref=reflect(-V,N);
   float gleam=smoothstep(.36,.49,ref.y)*(1.-smoothstep(.49,.88,ref.y));
   colorBase+=sunTint*spec*(.37+metal*.33)+vec3(.52,.74,1.)*skySpec*.32;
   colorBase+=mix(vec3(.047,.081,.144),sunTint*.164,lighting)*gleam*(.34+.66*metal);
   colorBase*=.81+.19*smoothstep(-.32,.52,N.y);
   colorBase+=paint*lightBand*(.95+.34*sin(phase*4.2));
   float flash=clamp(1.-distance(wpos.xz,pulse.xy)*.158,0.,1.)*pulse.z;
   colorBase+=vec3(1.,.56,.27)*flash*(.07+crown*.18);
   float blueFlux=smoothstep(5.5,0.,abs(wpos.x-heroX))*(1.-smoothstep(0.,5.,abs(wpos.z)));
   colorBase+=vec3(.023,.43,.88)*surge*blueFlux*(rim+.16);
   colorBase+=bossHeat*vec3(.272,.023,.011)*rim;
   colorBase=mix(colorBase,airTint,.29*smoothstep(40.,104.,length(wpos-cameraPosition)));
 #endif
 colorBase=mix(colorBase,colorBase*.775+paint*.045,night*.53);
 gl_FragColor=vec4(max(vec3(.003),colorBase),1.);
 #include <colorspace_fragment>
}`.replace("smoothstep(5.5,0.,abs(wpos.x-heroX))", "(1.-smoothstep(0.,5.5,abs(wpos.x-heroX)))");
	function Nn(i = false) {
		return new wt({
			uniforms: ht,
			vertexShader: V5,
			fragmentShader: G5,
			vertexColors: true,
			defines: i ? { ARCHITECTURE: 1 } : {}
		});
	}
	function Wm(i, e) {
		let t = {
			...ht,
			steelArt: _f,
			hasPlates: mo,
			road: { value: i },
			mask: { value: null },
			matrix: { value: e.shadow.matrix },
			shade: { value: 0 }
		}, n = new wt({
			uniforms: t,
			vertexShader: `
   uniform mat4 matrix;
   varying vec3 gfPos;
   varying vec4 proj;
   varying vec2 tex;
   void main(){
    vec4 v=modelMatrix*vec4(position,1.);
    gfPos=v.xyz;tex=uv;
    proj=matrix*vec4(gfPos+vec3(0.,.022,0.),1.);
    gl_Position=projectionMatrix*viewMatrix*v;
   }`,
			fragmentShader: `
   #include <packing>
   uniform sampler2D road,mask,steelArt;
   uniform float hasPlates;
   uniform vec3 airTint;
   uniform float shade;
   varying vec4 proj;
   varying vec2 tex;
   varying vec3 gfPos;
    uniform float roadZ,phase,gateZ,gateOn,night,heroX,surge,jetZ,bossHeat;
    uniform vec3 gateA,gateB,sunTint,skyTint,pulse,decals;
    uniform float metal;
    float stamp(vec2 p){
      vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.3);return fract((q.x+q.y)*q.z);
    }
    float deckNoise(vec2 xy){
      vec2 q=fract(xy);q=q*q*(3.-2.*q);vec2 p=floor(xy);
      return mix(mix(stamp(p),stamp(p+vec2(1.,0.)),q.x),mix(stamp(p+vec2(0.,1.)),stamp(p+1.),q.x),q.y);
    }
   float visibility(vec3 p,vec2 o){
    float depth=unpackRGBAToDepth(texture2D(mask,p.xy+o/1024.));
    return step(p.z-.00018,depth);
   }
   void main(){
    vec3 uvw=proj.xyz/max(proj.w,.00001);
    float lit=1.;
    if(shade>.5&&uvw.x>.002&&uvw.x<.998&&uvw.y>.002&&uvw.y<.998&&uvw.z<1.){
      lit=.25*(visibility(uvw,vec2(-.64,.28))+visibility(uvw,vec2(.26,.69))
          +visibility(uvw,vec2(.66,-.31))+visibility(uvw,vec2(-.32,-.68)));
    }
    float m=(gfPos.z-roadZ)/15.8;
    vec2 asphalt=vec2(.003+tex.x*.494,.335+.66*fract(m));
    vec3 raw=hasPlates>.5?textureGrad(steelArt,asphalt,dFdx(vec2(asphalt.x,.66*m)),dFdy(vec2(asphalt.x,.66*m))).rgb:texture2D(road,vec2(tex.x,(146.*tex.y+roadZ)/27.68)).rgb;
    vec2 a=vec2(gfPos.x,gfPos.z-roadZ);
    float x=abs(a.x),z=gfPos.z;
    float gap=abs(z+gateZ);
    vec3 signal=mix(gateA,gateB,smoothstep(-.126,.126,a.x));
    float stripe=abs(mod(a.y+.63*a.x+4.,22.)-11.);
    float beam=smoothstep(.26,.52,stripe)*smoothstep(.08,.21,abs(stripe-.98));
    float rail=1.-smoothstep(3.,6.8,a.x);
    vec3 base=raw*(vec3(.66,.71,.86)+vec3(.71,.52,.324)*lit*beam)*(.62+.38*rail);
    base+=vec3(.12,.07,.044)*exp(-abs(a.x+3.2)*.64)*beam;
    base+=vec3(.14,.049,.003)*smoothstep(4.9,6.66,-a.x)*beam;
    // Twin inset edge lights and riveted seams retain the existing
    // asphalt weave. Emission is confined to the outside of the lanes.
    base*=mix(vec3(1.),vec3(.51,.61,.89),metal);
    float repeats=fract(a.y*.097);
    float rim=1.-smoothstep(.0,.087,abs(x-5.98));
    float flange=smoothstep(5.78,6.57,x);
    float chase=1.-smoothstep(.042,.29,abs(repeats-.57));
    base+=decals*(rim*(.46+.57*metal)*(.37+.87*chase)+.11*flange);
    base+=.044*skyTint*smoothstep(3.86,5.8,x)*(.54+.76*metal);
    base+=signal*gateOn*exp(-gap*.84)*.146;
    base+=vec3(1.,.27,.042)*max(0.,1.-distance(gfPos.xz,pulse.xy)*.246)*pulse.z*.40;
    if(surge>0.)base+=vec3(.13,.57,1.)*surge*.28*exp(-abs(z)*.33)*max(0.,1.-abs(a.x-heroX)*.31);
    if(jetZ<999.)base+=vec3(.871,.183,.041)*exp(-abs(z-jetZ)*.97);
    if(bossHeat>0.)base+=vec3(.23,.017,.002)*bossHeat*exp(-abs(z+16.)*.32);

    vec3 viewDelta=cameraPosition-gfPos;
    float viewLength=length(viewDelta);
    float grazing=1.-max(.0,viewDelta.y/viewLength);
    grazing*=grazing;
    base+=airTint*grazing*grazing*.095;
    base=mix(base,airTint,smoothstep(35.,141.,viewLength));
    gl_FragColor=vec4(max(vec3(.001),base),1.);
    #include <colorspace_fragment>
   }`
		});
		return n.onBeforeRender = (s) => {
			t.mask.value = e.shadow.map?.texture ?? null;
			t.shade.value = s.shadowMap.enabled && t.mask.value ? 1 : 0;
		}, n;
	}
	function qm(i) {
		let e = [], t = [], n = [], s = Math.min(.47, i), r = (l, h) => l & 1 << h ? 1 : -1;
		for (let l = 0; l < 8; l++) for (let h = 0; h < 3; h++) for (let f = 0; f < 3; f++) e.push(r(l, f) * (h === f ? .5 : .5 - s)), t.push(r(l, f) * (f === h ? 1 : 0));
		function a(l, h, f) {
			let u = l * 3, d = h * 3, m = f * 3, g = e[d] - e[u], x = e[d + 1] - e[u + 1], p = e[d + 2] - e[u + 2], y = e[m] - e[u], v = e[m + 1] - e[u + 1], b = e[m + 2] - e[u + 2];
			(x * b - p * v) * e[u] + (p * y - g * b) * e[u + 1] + (g * v - x * y) * e[u + 2] < 0 ? n.push(l, f, h) : n.push(l, h, f);
		}
		let o = (l, h, f, u) => {
			a(l, h, f);
			a(l, f, u);
		};
		for (let l = 0; l < 8; l++) {
			a(l * 3, l * 3 + 1, l * 3 + 2);
			for (let h = 0; h < 3; h++) if (!(l & 1 << h)) {
				let f = l | 1 << h, u = (h + 1) % 3, d = (h + 2) % 3;
				o(l * 3 + u, f * 3 + u, f * 3 + d, l * 3 + d);
			}
		}
		for (let l = 0; l < 3; l++) for (let h of [0, 1]) {
			let f = h << l, u = 1 << (l + 1) % 3, d = 1 << (l + 2) % 3;
			o(f * 3 + l, (f | u) * 3 + l, (f | u | d) * 3 + l, (f | d) * 3 + l);
		}
		let c = new yi();
		return c.setAttribute("position", new Rt(e, 3)), c.setAttribute("normal", new Rt(t, 3)), c.setIndex(n), c;
	}
	var Ui = new z(), vn = new z(), wf = new xn(), Ul = new sn(), yr = new z(), Xm = new nt(), Ni = new At(), sp = new At(), Ws = new De(), Jm = new z(0, 1, 0), _r = new z(), Mr = new z(), jm = new Map(), Fl = (i, e) => {
		let t = jm.get(i);
		return t || (t = e(), jm.set(i, t)), t;
	}, xo = [
		0,
		0,
		0
	], W = class {
		constructor(e = false, t = .022) {
			this.crowd = e;
			this.minimumBevel = t;
			this.vertices = [];
			this.normals = [];
			this.rgb = [];
			this.indices = [];
		}
		place(e, t, n) {
			let s = e.getAttribute("position"), r = e.getAttribute("normal"), a = this.vertices.length / 3;
			Xm.getNormalMatrix(Ni);
			Ws.setHex(t);
			for (let c = 0; c < s.count; c++) {
				Ui.fromBufferAttribute(s, c).applyMatrix4(Ni);
				vn.fromBufferAttribute(r, c).applyNormalMatrix(Xm);
				this.vertices.push(Ui.x, Ui.y, Ui.z);
				this.normals.push(vn.x, vn.y, vn.z);
				let l = n * (.948 + .055 * vn.y + .021 * vn.x);
				this.rgb.push(Ws.r * l, Ws.g * l, Ws.b * l);
			}
			let o = e.index;
			for (let c = 0; c < (o ? o.count : s.count); c++) this.indices.push(a + (o ? o.getX(c) : c));
		}
		part(e, t, n, s, r, a) {
			return Ni.compose(Ui.set(...t), Ul.setFromEuler(wf.set(...r, "YXZ")), yr.set(...n)), this.place(e, s, a), this;
		}
		box(e, t, n, s = 0, r = xo, a = 1) {
			this.crowd && s * Math.min(...t) < this.minimumBevel && (s = 0);
			let o = Fl("b" + s, () => s ? qm(s) : new gn());
			return this.part(o, e, t, n, r, a);
		}
		ball(e, t, n, s = xo, r = 1, a = 10) {
			return this.part(Fl("s" + a, () => new Zn(1, a, Math.ceil(a * .68))), e, t, n, s, r);
		}
		tube(e, t, n, s, r = xo, a = t, o = 10, c = 1) {
			this.crowd && t < .2 && (o = Math.min(o, 7));
			let l = Math.round(a / t * 1e3) / 1e3;
			return this.part(Fl("c" + l + ":" + o, () => new Os(l, 1, 1, o, 1, false)), e, [
				t,
				n,
				t
			], s, r, c);
		}
		bar(e, t, n, s, r = n, a = 8, o = 1) {
			Mr.set(...e);
			_r.set(...t);
			Ui.subVectors(_r, Mr);
			yr.set(n, Ui.length(), n);
			Ul.setFromUnitVectors(Jm, Ui.normalize());
			Ni.compose(Mr.lerp(_r, .5), Ul, yr);
			let c = Math.round(r / n * 1e3) / 1e3;
			return this.place(Fl("c" + c + ":" + a, () => new Os(c, 1, 1, a)), s, o), this;
		}
		hoop(e, t, n, s, r = xo, a = 1, o = 18) {
			let c = Math.round(n / t * 1e3) / 1e3;
			return this.part(Fl("h" + c + ":" + o, () => new Zr(1, c, 5, o)), e, [
				t,
				t,
				t
			], s, r, a);
		}
		fin(e, t, n = [
			0,
			.08,
			0
		], s = 1) {
			let r = e.length, a = e.map((l) => l.map((h, f) => h + n[f])), o = (l, h, f) => {
				let u = this.vertices.length / 3;
				vn.crossVectors(Mr.set(...h).sub(Ui.set(...l)), _r.set(...f).sub(Ui)).normalize();
				Ws.setHex(t).multiplyScalar(s * (.965 + .082 * vn.y));
				this.vertices.push(...l, ...h, ...f);
				for (let d = 0; d < 3; d++) this.normals.push(vn.x, vn.y, vn.z), this.rgb.push(Ws.r, Ws.g, Ws.b);
				this.indices.push(u, u + 1, u + 2);
			};
			vn.crossVectors(Mr.set(...e[1]).sub(Ui.set(...e[0])), _r.set(...e[2]).sub(Ui));
			let c = e.slice();
			vn.dot(Ui.set(...n)) < 0 && (c.reverse(), a.reverse());
			for (let l = 1; l < r - 1; l++) o(c[0], c[l + 1], c[l]), o(a[0], a[l], a[l + 1]);
			for (let l = 0; l < r; l++) {
				let h = (l + 1) % r;
				o(c[l], c[h], a[h]);
				o(a[l], c[l], a[h]);
			}
			return this;
		}
		add(e, t = xo, n = xo, s = [
			1,
			1,
			1
		]) {
			let r = e.getAttribute("color"), a = this.rgb.length;
			this.part(e, t, s, 16777215, n, 1);
			for (let o = 0; o < r.count; o++) this.rgb[a + 3 * o] = r.getX(o), this.rgb[a + 3 * o + 1] = r.getY(o), this.rgb[a + 3 * o + 2] = r.getZ(o);
			return this;
		}
		done() {
			let e = new yi();
			for (let [t, n] of [
				["position", this.vertices],
				["normal", this.normals],
				["color", this.rgb]
			]) e.setAttribute(t, new Rt(n, 3));
			return e.setIndex(this.indices), e.computeBoundingSphere(), e;
		}
	}, oa = (i, e = 1, t = false) => new zt({
		color: i,
		transparent: e < 1 || t,
		opacity: e,
		blending: t ? Ai : Ns,
		depthWrite: e === 1 && !t,
		toneMapped: false
	}), Ym = Nn(), Km = Nn(true), Zm = new zt({ vertexColors: true });
	function W5(i, e, t) {
		let n = e.elements, { h: s, c: r } = t, a = n[12] + r.x * n[0] + r.y * n[4] + r.z * n[8], o = n[13] + r.x * n[1] + r.y * n[5] + r.z * n[9], c = n[14] + r.x * n[2] + r.y * n[6] + r.z * n[10];
		for (let l = 0; l < 6; l++) {
			let h = i.planes[l], f = h.normal, u = f.x * a + f.y * o + f.z * c + h.constant;
			if (u >= 0) continue;
			let d = s.x * Math.abs(f.x * n[0] + f.y * n[1] + f.z * n[2]) + s.y * Math.abs(f.x * n[4] + f.y * n[5] + f.z * n[6]) + s.z * Math.abs(f.x * n[8] + f.y * n[9] + f.z * n[10]);
			if (u + d < -.05) return true;
		}
		return false;
	}
	var rp = new Map();
	function q5(i) {
		let e = rp.get(i);
		if (e) return e;
		if (rp.size >= 256) return Ws.setHex(i);
		let t = new De().setHex(i);
		return rp.set(i, t), t;
	}
	var wr = class {
		constructor(e, t = false) {
			this.root = e;
			this.background = t;
			this.bins = new Map();
			this.active = [];
		}
		define(e, t, n = 16, s = true, r = true, a = true, o = false) {
			let c = new ml(t, typeof s == "boolean" ? s ? this.background ? Km : Ym : Zm : s, n);
			c.count = 0;
			c.visible = false;
			c.castShadow = r;
			c.receiveShadow = a;
			c.name = e;
			c.frustumCulled = false;
			o || c.instanceMatrix.setUsage(Dl);
			let l;
			if (this.background && !r && !o) {
				t.boundingBox || t.computeBoundingBox();
				let h = t.boundingBox;
				l = {
					c: h.getCenter(new z()),
					h: h.getSize(new z()).multiplyScalar(.5)
				};
			}
			return this.root.add(c), this.bins.set(e, {
				mesh: c,
				limit: n,
				used: 0,
				static: o,
				bounds: l
			}), c;
		}
		start(e) {
			this.view = e;
			let t = 0;
			for (let n of this.active) {
				if (n.static) {
					this.active[t++] = n;
					continue;
				}
				n.used = 0;
				n.mesh.visible = false;
				n.mesh.count = 0;
			}
			this.active.length = t;
		}
		push(e, t, n) {
			let s = this.bins.get(e);
			if (!s) {
				this.missing?.has(e) || ((this.missing ??= new Set()).add(e), console.warn("Missing scene geometry", e));
				return;
			}
			if (s.used >= s.limit || this.view && s.bounds && W5(this.view, t, s.bounds)) return;
			s.used || this.active.push(s);
			let r = s.used++;
			if (s.mesh.setMatrixAt(r, t), n !== undefined) {
				let a = s.tones ?? (s.tones = new Int32Array(s.limit).fill(-1));
				a[r] !== n && (s.mesh.setColorAt(r, q5(n)), a[r] = n, s.changed = true);
			}
		}
		at(e, t, n, s, r = 1, a = r, o = r, c = 0, l = 0, h = 0, f) {
			!l && !c && !h ? Ni.makeScale(r, a, o).setPosition(t, n, s) : Ni.makeRotationFromEuler(wf.set(l, c, h, "YXZ")).scale(yr.set(r, a, o)).setPosition(t, n, s);
			this.push(e, Ni, f);
		}
		origin(e, t, n, s = 1, r = 0, a = 0, o = 0) {
			sp.makeRotationFromEuler(wf.set(a, r, o, "YXZ")).setPosition(e, t, n);
			s !== 1 && sp.scale(yr.setScalar(s));
		}
		child(e, t, n, s, r = 0, a = 0, o = 0, c = 1, l) {
			!r && !o ? a ? Ni.makeRotationX(a) : Ni.identity() : Ni.makeRotationFromEuler(wf.set(a, r, o, "YXZ"));
			Ni.setPosition(t, n, s);
			c !== 1 && Ni.scale(yr.setScalar(c));
			Ni.premultiply(sp);
			this.push(e, Ni, l);
		}
		segment(e, t, n, s, r, a, o, c, l) {
			Mr.set(t, n, s);
			_r.set(r, a, o);
			Ui.subVectors(_r, Mr);
			yr.set(c, Math.max(.001, Ui.length()), c);
			Ul.setFromUnitVectors(Jm, Ui.normalize());
			Ni.compose(Mr.lerp(_r, .5), Ul, yr);
			this.push(e, Ni, l);
		}
		end() {
			for (let e of this.active) {
				let { mesh: t, used: n } = e;
				t.visible = n > 0;
				t.count = n;
				n && (!e.static || !t.instanceMatrix.version) && (t.instanceMatrix.clearUpdateRanges(), t.instanceMatrix.addUpdateRange(0, n * 16), t.instanceMatrix.needsUpdate = true, e.changed && t.instanceColor && (t.instanceColor.clearUpdateRanges(), t.instanceColor.addUpdateRange(0, n * 3), t.instanceColor.needsUpdate = true, e.changed = false));
			}
		}
		dispose() {
			this.bins.forEach((e) => {
				if (this.root.remove(e.mesh), e.mesh.geometry.dispose(), e.mesh.dispose(), e.mesh.material !== Ym && e.mesh.material !== Zm && e.mesh.material !== Km) {
					let t = e.mesh.material;
					Array.isArray(t) || (t instanceof zt && t.map?.dispose(), t.dispose());
				}
			});
			this.bins.clear();
			this.active.length = 0;
		}
	}, Be = Math.PI / 2, ue = 1055280, ee = 3557474, se = 1911361, Oe = 10138063, ae = 15463679, la = 1472237, zn = 1267141, rn = 51711, Le = 8518399, qe = 16735250, te = 16760078, Xt = 15608101, xi = 12065069, $m = 16747571, ji = 11039743, Nl = 10092337;
