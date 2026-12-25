	/* Three.js r160 符号桥接、场景图集与材质。 */
const {PCFSoftShadowMap:threeNamespace,BackSide:threeNamespace2,DoubleSide:threeNamespace3,NormalBlending:threeNamespace4,AdditiveBlending:threeNamespace5,RepeatWrapping:threeNamespace6,ClampToEdgeWrapping:threeNamespace7,LinearFilter:threeNamespace8,SRGBColorSpace:threeNamespace9,DynamicDrawUsage:threeNamespace10,Vector2:threeNamespace11,Quaternion:threeNamespace12,Vector3:threeNamespace13,Matrix3:threeNamespace14,Texture:threeNamespace15,Vector4:threeNamespace16,Box3:threeNamespace17,Matrix4:threeNamespace18,Euler:threeNamespace19,Color:threeNamespace20,MeshBasicMaterial:threeNamespace21,Float32BufferAttribute:threeNamespace22,BufferGeometry:threeNamespace23,Mesh:threeNamespace24,BoxGeometry:threeNamespace25,ShaderMaterial:threeNamespace26,PerspectiveCamera:threeNamespace27,Group:threeNamespace28,Fog:threeNamespace29,Scene:threeNamespace30,InterleavedBufferAttribute:threeNamespace31,InstancedBufferAttribute:threeNamespace32,InstancedMesh:threeNamespace33,Frustum:threeNamespace34,CanvasTexture:threeNamespace35,CylinderGeometry:threeNamespace36,ConeGeometry:threeNamespace37,IcosahedronGeometry:threeNamespace38,OctahedronGeometry:threeNamespace39,PlaneGeometry:threeNamespace40,RingGeometry:threeNamespace41,SphereGeometry:threeNamespace42,TorusGeometry:threeNamespace43,MeshStandardMaterial:threeNamespace44,HemisphereLight:threeNamespace45,OrthographicCamera:threeNamespace46,DirectionalLight:threeNamespace47,InstancedBufferGeometry:threeNamespace48,InstancedInterleavedBuffer:threeNamespace49,WebGLRenderer:threeNamespace50}=window.__T160;
	var dataObject27 = { value: new threeNamespace15() }, dataObject28 = { value: new threeNamespace15() }, dataObject29 = { value: 0 }, dataObject30 = { value: 0 }, dataObject31 = { value: 0 }, items68 = Array.from({ length: 3 }, () => ({
		map: new threeNamespace15(),
		ready: false
	}));
	async function helperFunction47(index, entry) {
		let parsedData = JSON.parse(index);
		async function helperFunction47(text, numericValue22) {
			let chosenValue = (text.startsWith("/") || text.startsWith("assets/") || text.startsWith("data:") || /\.(?:jpe?g|png)$/i.test(text)) ? text : "data:image/png;base64," + text;
			let __erLoadImageResult = await window.__erLoadImage(chosenValue), texture = new threeNamespace15(__erLoadImageResult);
			texture.colorSpace = threeNamespace9;
			texture.flipY = false;
			texture.anisotropy = numericValue22 === 1 ? Math.min(4, entry.capabilities.getMaxAnisotropy()) : 1;
			numericValue22 >= 2 && (texture.generateMipmaps = false, texture.minFilter = threeNamespace8);
			texture.needsUpdate = true;
			entry.initTexture(texture);
			numericValue22 === 0 ? (dataObject27.value = texture, dataObject29.value = 1) : numericValue22 === 1 ? (dataObject28.value = texture, dataObject30.value = 1) : (items68[numericValue22 - 2].map = texture, items68[numericValue22 - 2].ready = true);
		}
		let handler37 = async (radius) => {
			let item = parsedData[radius];
			if (item) {
				for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) try {
					await helperFunction47(item, radius);
					return;
				} catch {
					numericValue22 < 2 && await new Promise((resolvePromise) => setTimeout(resolvePromise, numericValue22 ? 1200 : 360));
				}
				console.warn("Atlas unavailable", radius);
			}
		};
		await Promise.all([handler37(1), handler37(2)]);
		await Promise.all([
			handler37(0),
			handler37(3),
			handler37(4)
		]);
	}
	function meshHelper() {
		let shaderMaterial = new threeNamespace26({
			uniforms: {
				skyArt: dataObject27,
				hasSkies: dataObject29,
				routeLight: dataObject31,
				land: { value: items68[0].map },
				lastLand: { value: items68[0].map },
				tile: { value: new threeNamespace11() },
				lastTile: { value: new threeNamespace11() },
				expanse: { value: 0 },
				blend: { value: 1 },
				oldRail: { value: 0 },
				aspect: { value: 1 },
				board: { value: 0 },
				tick: { value: 0 },
				drift: { value: 0 },
				roll: { value: 0 },
				haze: { value: new threeNamespace20() }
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
		}), mesh = new threeNamespace24(new threeNamespace40(2, 2), shaderMaterial);
		return mesh.frustumCulled = false, mesh.renderOrder = 10, mesh;
	}
	function shaderMaterialHelper(index = false) {
		return new threeNamespace26({
			uniforms: {
				steelArt: dataObject28,
				hasPlates: dataObject30,
				routeLight: dataObject31
			},
			defines: index ? { WALL: 1 } : {},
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
	var dataObject32 = {
		sunTint: { value: new threeNamespace20(16771005) },
		skyTint: { value: new threeNamespace20(7128831) },
		airTint: { value: new threeNamespace20(11065845) },
		sunDir: { value: new threeNamespace13(-.67, .74, -.57).normalize() },
		phase: { value: 0 },
		night: { value: 0 },
		urban: { value: 1 },
		upright: { value: 0 },
		decals: { value: new threeNamespace20(16758568) },
		metal: { value: 0 },
		roadZ: { value: 0 },
		gateZ: { value: 0 },
		gateA: { value: new threeNamespace20(1560574) },
		gateB: { value: new threeNamespace20(4718511) },
		gateOn: { value: 0 },
		heroX: { value: 0 },
		surge: { value: 0 },
		jetZ: { value: 0 },
		bossHeat: { value: 0 },
		pulse: { value: new threeNamespace13(0, 0, 0) }
	}, textValue13 = `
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
}`, replaceResult = `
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
	function shaderMaterialHelper2(index = false) {
		return new threeNamespace26({
			uniforms: dataObject32,
			vertexShader: textValue13,
			fragmentShader: replaceResult,
			vertexColors: true,
			defines: index ? { ARCHITECTURE: 1 } : {}
		});
	}
	function shaderMaterialHelper3(index, entry) {
		let dataObject27 = {
			...dataObject32,
			steelArt: dataObject28,
			hasPlates: dataObject30,
			road: { value: index },
			mask: { value: null },
			matrix: { value: entry.shadow.matrix },
			shade: { value: 0 }
		}, shaderMaterial = new threeNamespace26({
			uniforms: dataObject27,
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
		return shaderMaterial.onBeforeRender = (event) => {
			dataObject27.mask.value = entry.shadow.map?.texture ?? null;
			dataObject27.shade.value = event.shadowMap.enabled && dataObject27.mask.value ? 1 : 0;
		}, shaderMaterial;
	}
	function bufferGeometryHelper(index) {
		let items68 = [], items69 = [], items70 = [], computedValue = Math.min(.47, index), handler37 = (lengthValue, numericValue22) => lengthValue & 1 << numericValue22 ? 1 : -1;
		for (let numericValue24 = 0; numericValue24 < 8; numericValue24++) for (let numericValue23 = 0; numericValue23 < 3; numericValue23++) for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) items68.push(handler37(numericValue24, numericValue22) * (numericValue23 === numericValue22 ? .5 : .5 - computedValue)), items69.push(handler37(numericValue24, numericValue22) * (numericValue22 === numericValue23 ? 1 : 0));
		function helperFunction47(numericValue22, numericValue23, numericValue24) {
			let product3 = numericValue22 * 3, product5 = numericValue23 * 3, product6 = numericValue24 * 3, difference = items68[product5] - items68[product3], difference2 = items68[product5 + 1] - items68[product3 + 1], difference3 = items68[product5 + 2] - items68[product3 + 2], difference4 = items68[product6] - items68[product3], difference5 = items68[product6 + 1] - items68[product3 + 1], difference6 = items68[product6 + 2] - items68[product3 + 2];
			(difference2 * difference6 - difference3 * difference5) * items68[product3] + (difference3 * difference4 - difference * difference6) * items68[product3 + 1] + (difference * difference5 - difference2 * difference4) * items68[product3 + 2] < 0 ? items70.push(numericValue22, numericValue24, numericValue23) : items70.push(numericValue22, numericValue23, numericValue24);
		}
		let handler38 = (lengthValue, height, factor, uCoord) => {
			helperFunction47(lengthValue, height, factor);
			helperFunction47(lengthValue, factor, uCoord);
		};
		for (let numericValue23 = 0; numericValue23 < 8; numericValue23++) {
			helperFunction47(numericValue23 * 3, numericValue23 * 3 + 1, numericValue23 * 3 + 2);
			for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) if (!(numericValue23 & 1 << numericValue22)) {
				let computedValue = numericValue23 | 1 << numericValue22, remainder = (numericValue22 + 1) % 3, remainder2 = (numericValue22 + 2) % 3;
				handler38(numericValue23 * 3 + remainder, computedValue * 3 + remainder, computedValue * 3 + remainder2, numericValue23 * 3 + remainder2);
			}
		}
		for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) for (let item of [0, 1]) {
			let computedValue = item << numericValue22, computedValue2 = 1 << (numericValue22 + 1) % 3, computedValue3 = 1 << (numericValue22 + 2) % 3;
			handler38(computedValue * 3 + numericValue22, (computedValue | computedValue2) * 3 + numericValue22, (computedValue | computedValue2 | computedValue3) * 3 + numericValue22, (computedValue | computedValue3) * 3 + numericValue22);
		}
		let bufferGeometry = new threeNamespace23();
		return bufferGeometry.setAttribute("position", new threeNamespace22(items68, 3)), bufferGeometry.setAttribute("normal", new threeNamespace22(items69, 3)), bufferGeometry.setIndex(items70), bufferGeometry;
	}
	var vector3 = new threeNamespace13(), vector32 = new threeNamespace13(), euler = new threeNamespace19(), quaternion = new threeNamespace12(), vector33 = new threeNamespace13(), matrix3 = new threeNamespace14(), matrix4 = new threeNamespace18(), matrix42 = new threeNamespace18(), color = new threeNamespace20(), vector34 = new threeNamespace13(0, 1, 0), vector35 = new threeNamespace13(), vector36 = new threeNamespace13(), localValue15 = new Map(), handler37 = (index, callback) => {
		let timeValue = localValue15.get(index);
		return timeValue || (timeValue = callback(), localValue15.set(index, timeValue)), timeValue;
	}, items69 = [
		0,
		0,
		0
	], MeshBuilder = class {
		constructor(entry = false, timeValue = .022) {
			this.crowd = entry;
			this.minimumBevel = timeValue;
			this.vertices = [];
			this.normals = [];
			this.rgb = [];
			this.indices = [];
		}
		place(place, place2, place3) {
			let getAttributeResult = place.getAttribute("position"), getAttributeResult2 = place.getAttribute("normal"), placeRatio = this.vertices.length / 3;
			matrix3.getNormalMatrix(matrix4);
			color.setHex(place2);
			for (let placeConstantValue = 0; placeConstantValue < getAttributeResult.count; placeConstantValue++) {
				vector3.fromBufferAttribute(getAttributeResult, placeConstantValue).applyMatrix4(matrix4);
				vector32.fromBufferAttribute(getAttributeResult2, placeConstantValue).applyNormalMatrix(matrix3);
				this.vertices.push(vector3.x, vector3.y, vector3.z);
				this.normals.push(vector32.x, vector32.y, vector32.z);
				let placeProduct = place3 * (.948 + .055 * vector32.y + .021 * vector32.x);
				this.rgb.push(color.r * placeProduct, color.g * placeProduct, color.b * placeProduct);
			}
			let placeIndex = place.index;
			for (let placeConstantValue = 0; placeConstantValue < (placeIndex ? placeIndex.count : getAttributeResult.count); placeConstantValue++) this.indices.push(placeRatio + (placeIndex ? placeIndex.getX(placeConstantValue) : placeConstantValue));
		}
		part(part, part2, part3, part4, part5, part6) {
			return matrix4.compose(vector3.set(...part2), quaternion.setFromEuler(euler.set(...part5, "YXZ")), vector33.set(...part3)), this.place(part, part4, part6), this;
		}
		box(entry, timeValue, count, numericValue22 = 0, radius = items69, alphaValue = 1) {
			this.crowd && numericValue22 * Math.min(...timeValue) < this.minimumBevel && (numericValue22 = 0);
			let options = handler37("b" + numericValue22, () => numericValue22 ? bufferGeometryHelper(numericValue22) : new threeNamespace25());
			return this.part(options, entry, timeValue, count, radius, alphaValue);
		}
		ball(ball, ball2, ball3, ball4 = items69, ball5 = 1, ball6 = 10) {
			return this.part(handler37("s" + ball6, () => new threeNamespace42(1, ball6, Math.ceil(ball6 * .68))), ball, ball2, ball3, ball4, ball5);
		}
		tube(tube, tube2, tube3, tube4, tube5 = items69, tube6 = tube2, tube7 = 10, tube8 = 1) {
			this.crowd && tube2 < .2 && (tube7 = Math.min(tube7, 7));
			let tubeRatio = Math.round(tube6 / tube2 * 1e3) / 1e3;
			return this.part(handler37("c" + tubeRatio + ":" + tube7, () => new threeNamespace36(tubeRatio, 1, 1, tube7, 1, false)), tube, [
				tube2,
				tube3,
				tube2
			], tube4, tube5, tube8);
		}
		bar(entry, timeValue, numericValue22, state, numericValue23 = numericValue22, numericValue24 = 8, options = 1) {
			vector36.set(...entry);
			vector35.set(...timeValue);
			vector3.subVectors(vector35, vector36);
			vector33.set(numericValue22, vector3.length(), numericValue22);
			quaternion.setFromUnitVectors(vector34, vector3.normalize());
			matrix4.compose(vector36.lerp(vector35, .5), quaternion, vector33);
			let ratio = Math.round(numericValue23 / numericValue22 * 1e3) / 1e3;
			return this.place(handler37("c" + ratio + ":" + numericValue24, () => new threeNamespace36(ratio, 1, 1, numericValue24)), state, options), this;
		}
		hoop(hoop, hoop2, hoop3, hoop4, hoop5 = items69, hoop6 = 1, hoop7 = 18) {
			let hoopRatio = Math.round(hoop3 / hoop2 * 1e3) / 1e3;
			return this.part(handler37("h" + hoopRatio + ":" + hoop7, () => new threeNamespace43(1, hoopRatio, 5, hoop7)), hoop, [
				hoop2,
				hoop2,
				hoop2
			], hoop4, hoop5, hoop6);
		}
		fin(items68, timeValue, count = [
			0,
			.08,
			0
		], numericValue22 = 1) {
			let localValue15 = items68.length, items69 = items68.map((item) => item.map((item, index) => item + count[index])), handler37 = (lengthValue, height, factor) => {
				let ratio = this.vertices.length / 3;
				vector32.crossVectors(vector36.set(...height).sub(vector3.set(...lengthValue)), vector35.set(...factor).sub(vector3)).normalize();
				color.setHex(timeValue).multiplyScalar(numericValue22 * (.965 + .082 * vector32.y));
				this.vertices.push(...lengthValue, ...height, ...factor);
				for (let numericValue22 = 0; numericValue22 < 3; numericValue22++) this.normals.push(vector32.x, vector32.y, vector32.z), this.rgb.push(color.r, color.g, color.b);
				this.indices.push(ratio, ratio + 1, ratio + 2);
			};
			vector32.crossVectors(vector36.set(...items68[1]).sub(vector3.set(...items68[0])), vector35.set(...items68[2]).sub(vector3));
			let items70 = items68.slice();
			vector32.dot(vector3.set(...count)) < 0 && (items70.reverse(), items69.reverse());
			for (let numericValue22 = 1; numericValue22 < localValue15 - 1; numericValue22++) handler37(items70[0], items70[numericValue22 + 1], items70[numericValue22]), handler37(items69[0], items69[numericValue22], items69[numericValue22 + 1]);
			for (let numericValue22 = 0; numericValue22 < localValue15; numericValue22++) {
				let remainder = (numericValue22 + 1) % localValue15;
				handler37(items70[numericValue22], items70[remainder], items69[remainder]);
				handler37(items69[numericValue22], items70[numericValue22], items69[remainder]);
			}
			return this;
		}
		add(entry, timeValue = items69, count = items69, state = [
			1,
			1,
			1
		]) {
			let getAttributeResult = entry.getAttribute("color"), localValue15 = this.rgb.length;
			this.part(entry, timeValue, state, 16777215, count, 1);
			for (let numericValue22 = 0; numericValue22 < getAttributeResult.count; numericValue22++) this.rgb[localValue15 + 3 * numericValue22] = getAttributeResult.getX(numericValue22), this.rgb[localValue15 + 3 * numericValue22 + 1] = getAttributeResult.getY(numericValue22), this.rgb[localValue15 + 3 * numericValue22 + 2] = getAttributeResult.getZ(numericValue22);
			return this;
		}
		done() {
			let bufferGeometry = new threeNamespace23();
			for (let [doneItem, doneItem2] of [
				["position", this.vertices],
				["normal", this.normals],
				["color", this.rgb]
			]) bufferGeometry.setAttribute(doneItem, new threeNamespace22(doneItem2, 3));
			return bufferGeometry.setIndex(this.indices), bufferGeometry.computeBoundingSphere(), bufferGeometry;
		}
	}, handler38 = (index, numericValue22 = 1, timeValue = false) => new threeNamespace21({
		color: index,
		transparent: numericValue22 < 1 || timeValue,
		opacity: numericValue22,
		blending: timeValue ? threeNamespace5 : threeNamespace4,
		depthWrite: numericValue22 === 1 && !timeValue,
		toneMapped: false
	}), shaderMaterialHelper2Result = shaderMaterialHelper2(), shaderMaterialHelper2Result2 = shaderMaterialHelper2(true), meshBasicMaterial = new threeNamespace21({ vertexColors: true });
	function flagHelper3(index, entry, timeValue) {
		let elements = entry.elements, { h: timeValueValue, c: timeValueValue2 } = timeValue, total4 = elements[12] + timeValueValue2.x * elements[0] + timeValueValue2.y * elements[4] + timeValueValue2.z * elements[8], total5 = elements[13] + timeValueValue2.x * elements[1] + timeValueValue2.y * elements[5] + timeValueValue2.z * elements[9], total6 = elements[14] + timeValueValue2.x * elements[2] + timeValueValue2.y * elements[6] + timeValueValue2.z * elements[10];
		for (let numericValue22 = 0; numericValue22 < 6; numericValue22++) {
			let plane = index.planes[numericValue22], normal = plane.normal, total2 = normal.x * total4 + normal.y * total5 + normal.z * total6 + plane.constant;
			if (total2 >= 0) continue;
			let total3 = timeValueValue.x * Math.abs(normal.x * elements[0] + normal.y * elements[1] + normal.z * elements[2]) + timeValueValue.y * Math.abs(normal.x * elements[4] + normal.y * elements[5] + normal.z * elements[6]) + timeValueValue.z * Math.abs(normal.x * elements[8] + normal.y * elements[9] + normal.z * elements[10]);
			if (total2 + total3 < -.05) return true;
		}
		return false;
	}
	var localValue16 = new Map();
	function setHexResultHelper(index) {
		let entry = localValue16.get(index);
		if (entry) return entry;
		if (localValue16.size >= 256) return color.setHex(index);
		let setHexResult = new threeNamespace20().setHex(index);
		return localValue16.set(index, setHexResult), setHexResult;
	}
	var GameClass34 = class {
		constructor(entry, timeValue = false) {
			this.root = entry;
			this.background = timeValue;
			this.bins = new Map();
			this.active = [];
		}
		define(define, define2, define3 = 16, define4 = true, define5 = true, define6 = true, define7 = false) {
			let instancedMesh = new threeNamespace33(define2, typeof define4 == "boolean" ? define4 ? this.background ? shaderMaterialHelper2Result2 : shaderMaterialHelper2Result : meshBasicMaterial : define4, define3);
			instancedMesh.count = 0;
			instancedMesh.visible = false;
			instancedMesh.castShadow = define5;
			instancedMesh.receiveShadow = define6;
			instancedMesh.name = define;
			instancedMesh.frustumCulled = false;
			define7 || instancedMesh.instanceMatrix.setUsage(threeNamespace10);
			let lengthValue;
			if (this.background && !define5 && !define7) {
				define2.boundingBox || define2.computeBoundingBox();
				let boundingBox = define2.boundingBox;
				lengthValue = {
					c: boundingBox.getCenter(new threeNamespace13()),
					h: boundingBox.getSize(new threeNamespace13()).multiplyScalar(.5)
				};
			}
			return this.root.add(instancedMesh), this.bins.set(define, {
				mesh: instancedMesh,
				limit: define3,
				used: 0,
				static: define7,
				bounds: lengthValue
			}), instancedMesh;
		}
		start(start) {
			this.view = start;
			let startConstantValue = 0;
			for (let active of this.active) {
				if (active.static) {
					this.active[startConstantValue++] = active;
					continue;
				}
				active.used = 0;
				active.mesh.visible = false;
				active.mesh.count = 0;
			}
			this.active.length = startConstantValue;
		}
		push(push, push2, push3) {
			let pushState = this.bins.get(push);
			if (!pushState) {
				this.missing?.has(push) || ((this.missing ??= new Set()).add(push), console.warn("Missing scene geometry", push));
				return;
			}
			if (pushState.used >= pushState.limit || this.view && pushState.bounds && flagHelper3(this.view, push2, pushState.bounds)) return;
			pushState.used || this.active.push(pushState);
			let counterValue = pushState.used++;
			if (pushState.mesh.setMatrixAt(counterValue, push2), push3 !== undefined) {
				let pushFallbackValue = pushState.tones ?? (pushState.tones = new Int32Array(pushState.limit).fill(-1));
				pushFallbackValue[counterValue] !== push3 && (pushState.mesh.setColorAt(counterValue, setHexResultHelper(push3)), pushFallbackValue[counterValue] = push3, pushState.changed = true);
			}
		}
		at(entry, timeValue, count, state, radius = 1, alphaValue = radius, options = radius, colorValue = 0, lengthValue = 0, height = 0, factor) {
			!lengthValue && !colorValue && !height ? matrix4.makeScale(radius, alphaValue, options).setPosition(timeValue, count, state) : matrix4.makeRotationFromEuler(euler.set(lengthValue, colorValue, height, "YXZ")).scale(vector33.set(radius, alphaValue, options)).setPosition(timeValue, count, state);
			this.push(entry, matrix4, factor);
		}
		origin(origin, origin2, origin3, origin4 = 1, origin5 = 0, origin6 = 0, origin7 = 0) {
			matrix42.makeRotationFromEuler(euler.set(origin6, origin5, origin7, "YXZ")).setPosition(origin, origin2, origin3);
			origin4 !== 1 && matrix42.scale(vector33.setScalar(origin4));
		}
		child(child, child2, child3, child4, child5 = 0, child6 = 0, child7 = 0, child8 = 1, child9) {
			!child5 && !child7 ? child6 ? matrix4.makeRotationX(child6) : matrix4.identity() : matrix4.makeRotationFromEuler(euler.set(child6, child5, child7, "YXZ"));
			matrix4.setPosition(child2, child3, child4);
			child8 !== 1 && matrix4.scale(vector33.setScalar(child8));
			matrix4.premultiply(matrix42);
			this.push(child, matrix4, child9);
		}
		segment(segment, segment2, segment3, segment4, segment5, segment6, segment7, segment8, segment9) {
			vector36.set(segment2, segment3, segment4);
			vector35.set(segment5, segment6, segment7);
			vector3.subVectors(vector35, vector36);
			vector33.set(segment8, Math.max(.001, vector3.length()), segment8);
			quaternion.setFromUnitVectors(vector34, vector3.normalize());
			matrix4.compose(vector36.lerp(vector35, .5), quaternion, vector33);
			this.push(segment, matrix4, segment9);
		}
		end() {
			for (let active of this.active) {
				let { mesh: timeValue, used: count } = active;
				timeValue.visible = count > 0;
				timeValue.count = count;
				count && (!active.static || !timeValue.instanceMatrix.version) && (timeValue.instanceMatrix.clearUpdateRanges(), timeValue.instanceMatrix.addUpdateRange(0, count * 16), timeValue.instanceMatrix.needsUpdate = true, active.changed && timeValue.instanceColor && (timeValue.instanceColor.clearUpdateRanges(), timeValue.instanceColor.addUpdateRange(0, count * 3), timeValue.instanceColor.needsUpdate = true, active.changed = false));
			}
		}
		dispose() {
			this.bins.forEach((localValue15) => {
				if (this.root.remove(localValue15.mesh), localValue15.mesh.geometry.dispose(), localValue15.mesh.dispose(), localValue15.mesh.material !== shaderMaterialHelper2Result && localValue15.mesh.material !== meshBasicMaterial && localValue15.mesh.material !== shaderMaterialHelper2Result2) {
					let material = localValue15.mesh.material;
					Array.isArray(material) || (material instanceof threeNamespace21 && material.map?.dispose(), material.dispose());
				}
			});
			this.bins.clear();
			this.active.length = 0;
		}
	}, ratio2 = Math.PI / 2, constantValue17 = 1055280, constantValue18 = 3557474, constantValue19 = 1911361, constantValue20 = 10138063, constantValue21 = 15463679, constantValue22 = 1472237, constantValue23 = 1267141, constantValue24 = 51711, constantValue25 = 8518399, constantValue26 = 16735250, constantValue27 = 16760078, constantValue28 = 15608101, constantValue29 = 12065069, constantValue30 = 16747571, constantValue31 = 11039743, constantValue32 = 10092337;
