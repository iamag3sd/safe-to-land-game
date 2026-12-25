var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},r=(e,t,n)=>e<t?t:e>n?n:e,i=(e,t,n)=>e+(t-e)*n,a=(e,t,n)=>{let i=r((n-e)/(t-e),0,1);return i*i*(3-2*i)},o=new Float64Array(256),s=new Float64Array(256);for(let e=0;e<256;e++)o[e]=Math.cos(e/256*Math.PI*2),s[e]=Math.sin(e/256*Math.PI*2);var c=(e,t,n)=>{let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x563a1bc9);return(r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16},l=(e,t,n=0)=>(c(e|0,t|0,n|0)>>>0)/4294967296;function u(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,l=t-i,u=a*a*a*(a*(a*6-15)+10),d=l*l*l*(l*(l*6-15)+10),f=c(r,i,n)&255,p=c(r+1,i,n)&255,m=c(r,i+1,n)&255,h=c(r+1,i+1,n)&255,g=o[f]*a+s[f]*l,_=o[p]*(a-1)+s[p]*l,v=o[m]*a+s[m]*(l-1),y=o[h]*(a-1)+s[h]*(l-1);return 1.5*(g+(_-g)*u+(v-g)*d+(g-_-v+y)*u*d)}function d(e,t,n,r=0){let i=0,a=1,o=0;for(let s=0;s<n;s++){i+=a*u(e,t,r+s*17),o+=a,a*=.5;let n=e*1.62+t*1.18;t=t*1.62-e*1.18,e=n}return i/o}function f(e,t,n,r=0){let i=0,a=1,o=0;for(let s=0;s<n;s++){let n=1-Math.abs(u(e,t,r+s*31));i+=a*n*n,o+=a,a*=.5;let c=e*1.62+t*1.18;t=t*1.62-e*1.18,e=c}return i/o}var p={x:52,y:-.9,z:296},m={u:-1,v:90},h=`3.4*sin(z*.105)+1.5*sin(z*.231+1.)+.95*sin(z*.33+y*.34)*smoothstep(0.,6.,y)+.55*sin(z*.19-y*.57+2.)*smoothstep(1.,8.,y)`,g=`max(.45,2.75-1.35*smoothstep(1.2,8.,y)+.15*smoothstep(9.,24.,y)+.55*sin(z*.41+2.)*smoothstep(8.,20.,y)+.42*sin(z*.62+y*.8)*smoothstep(.5,3.,y)+.30*sin(z*1.13-y*1.15+1.)*smoothstep(.5,3.,y)+2.2*smoothstep(39.,48.,abs(z)))`,_=Function(`z`,`y`,`const {sin,abs,max}=Math,smoothstep=(a,b,v)=>{const u=Math.min(1,Math.max(0,(v-a)/(b-a)));return u*u*(3-2*u);}; return [${h},${g}];`),v=function(e,t,r,i){let a=`length(vec2(x-(${e.toFixed(2)}),z-(${t.toFixed(2)})))+2.2*sin(x*.13+z*.07)+1.6*sin(z*.19-x*.05)`,o=Function(`x`,`z`,`const {sin}=Math,vec2=(a,b)=>[a,b],length=(v)=>Math.hypot(v[0],v[1]); return ${a};`),s=(e,t)=>{let r=e*.1+t*.17+1.3*Math.sin(e*.031+1)+.9*Math.sin(t*.043),i=r/6.283-Math.floor(r/6.283);return i<.7?n(0,.7,i):1-n(.7,1,i)};return{soft:(e,t)=>n(r,i,o(e,t)),rise:(e,t)=>{let i=o(e,t);return n(40,61,i)*(.45+Math.min(2.2,Math.max(0,i-r)*.055))*s(e,t)},glsl:`float drift(vec2 g){ float x=g.x,z=g.y; return smoothstep(${r.toFixed(1)},${i.toFixed(1)},${a}); } float bend(vec2 g){ return g.x*2.6+g.y*6.8+noise(g*.33)*8.+noise(g*1.3)*1.6; }
      vec3 ripple(vec2 g){ float w=bend(g),s=sin(w); return vec3(.5+.5*s,vec2(.36,.94)*cos(w)); }`}}(-1,86,43,55),y=(e,t)=>t-p.z>48?v.soft(e-p.x,t-p.z):0,b=e=>127+5*Math.sin(e*.031+1)+2.2*Math.sin(e*.093)+.9*Math.sin(e*.27+2),x=(e,t)=>1.5*Math.abs(Math.sin(e*.19+Math.sin(e*.07)*2))**.6+.8*Math.sin(e*.61+Math.sin(e*.21)*3+t)+.35*Math.sin(e*1.7+t*3)+.5*Math.sin(t*9+e*.1)*Math.sin(e*.33),S=(e,t)=>b(e)-x(e,t)*(1-t*.3)+5*t*t,C=e=>Math.min(S(e-.6,.08),S(e-.3,.08),S(e,.08),S(e+.3,.08),S(e+.6,.08)),w=e=>({x:e,z:p.z+C(e-p.x)});function T(e,t){let n=e-p.x,i=t-p.z,o=Math.abs(i),s=a(46,58,o),c=p.y+.1*Math.sin(i*.5)+.05*Math.sin(n*1.3+i*.9);if(o<50){let[e,t]=_(r(i,-46,46),0);c+=2.25*Math.max(0,Math.min(1.3,Math.abs(n-e)/t)-.62)**2*(1-a(43,50,o))}if(i>0&&s>0){let e=Math.hypot(n-m.u,i-m.v);c+=s*(.35*Math.sin(n*.06+1)*Math.sin(i*.07)+.06*Math.sin(n*.4+i*.3)+v.rise(n,i)*(1-a(110,124,i))-1.5*(1-a(11,24,e))+.8*Math.exp(-(((e-25.5)/3)**2)))}return c}var E=e=>3.4*a(41.5,46,Math.abs(e))**2,D=(e,t,n=0)=>Math.abs(t-p.z)<46&&Math.abs(e-p.x)<16+n;function O(e,t,n){if(!D(e,n))return!1;let r=t-p.y,i=n-p.z,a=Math.abs(i)>39;if(r>25||r<0)return!1;let[o,s]=_(i,a?0:r),c=Math.abs(e-p.x-o);return c>s+E(i)&&c<s+(a?1.3:4.5)}var k=(e,t,n)=>{let r=n-p.z;return r>112&&r<190&&t-p.y<22&&r>b(e-p.x)-2.7&&r>C(e-p.x)+.25+Math.max(0,t-p.y)*.22},A=(e,t)=>D(e,t,6)?a(34,52,Math.abs(t-p.z)):1;function j(e,t){let n=e-p.x,r=t-p.z;if(r>100){let e=C,t=(e(n+.3)-e(n-.3))/.6,i=Math.hypot(t,1);return{gap:(e(n)-r)/i,nx:t/i,nz:-1/i}}if(!D(e,t))return null;let i=(e,t)=>{let[n,r]=_(t,.5);return r+E(t)-Math.abs(e-n)},a=.05,o=(i(n+a,r)-i(n-a,r))/(2*a),s=(i(n,r+a)-i(n,r-a))/(2*a),c=Math.hypot(o,s)||1;return{gap:i(n,r)/c,nx:o/c,nz:s/c}}var ee=(e,t=0)=>({x:p.x+_(r(e,-46,46),0)[0]+t,z:p.z+e}),M={x:p.x+m.u,z:p.z+m.v},te=[10,15,20.5],ne=.3,re=(()=>{let e=[],t=Math.cos(ne),n=Math.sin(ne);for(let[r,i,a]of[[20,1.2,9],[6,11.6,13.6],[5,16.6,19]]){let o=0;for(let s=0;o<r&&s<9e3;s++){let c=l(s,r,611)*6.283,u=Math.sqrt(i*i+(a*a-i*i)*l(s,r,612)),d=(r>9?.5:.62)+.65*l(s,r,613)**1.6,f=Math.sin(c)*u,p=Math.cos(c)*u,m=Math.abs(f*t+p*n),h=p*t-f*n;m<d+.4+Math.max(1.3,.23*(22+h))||e.some(e=>Math.hypot(e.x-M.x-f,e.z-M.z-p)<e.r+d+.28)||(e.push({x:M.x+f,z:M.z+p,r:d}),o++)}}return e})(),ie={pan:2.6,dawn1:5.48,dawn2:5.24,drive1:5.16,rock1:6.56,rock2:7,rock3:5.4,home:7.24,found1:5.4,found2:1.24,found3:2.7,wall:6.42,good:3.16,none1:1.76,unsent:4.46,ration1:6.38,ration2:4.48,they:4.92,alive1:.6,alive2:2.66,alive3:5.56,alive4:1.44,argue:12.74,crop:3.52,blue:2.26,sunset:2.96,panel:3.72,dead:5.98,pit:3.52,dunes:4.28,other:3.18,radar:13.14},ae={dawn1:`Wren, it's Nora, on Earth. This is a recording, so I can't hear you.`,dawn2:`Last night you tipped over. If this is playing, you got up. Good.`,drive1:`Four people land in seven days, and they need ice. Look behind that tall black rock.`,heater:`Stop at the base on your way. There's a heater on the rack, it fits your arm.`,way1:`If there is ice, melt a bit and bring it back. The tanks are for them. I can read the gauge from here.`,way2:`The Kettle's in the garage, for when it's too much to carry. It won't start till I've seen there's ice.`,rock1:`This one's set to play near the rock. The rover before you, Plover, looked here for a year and said there was nothing.`,rock2:`Have a look first, though, before you cut anything. It all goes straight on file now, and I can't take it off again.`,rock3:`The next ship's sixty people, and they'll go to whatever's most interesting on there.`,thin:`There's a note of Plover's here. Ten litres at a time, then let it freeze over. It doesn't say why.`,home:`They can't turn round. So if there's ice, it's their water, it's their air, it's how they get home.`,eve:`Pour out what you've got, and pick me two pictures. Or don't, if there's nothing you want to show me. I'll look when I wake up.`,s_hi:`Wren? Wren! It's Sato, on the ship. This is live! Well. A few seconds behind.`,s_ask:`We've just come up over your hills. The bright one, that's us. Can you see us? Point your camera up and show me.`,s_see:`That's us! Oh, look how small we are. Lindqvist, come and look at this. That's us!`,s_sky:`That's a lovely sky. We're not in it, though. Look for the bright one.`,s_ground:`That's very nice ground, Wren. Up. Up a bit.`,s_stone:`Hang on. What's that next to you? Has that got... Wren, has that got eyes?`,s_wave:`Are you there? You don't have to show us anything. We can just sit here a bit.`,s_bye:`We're losing you. Same time tomorrow, yeah? Bye, Wren. Bye!`,s_fade:`You're breaking up. Never mind, we'll try again tomorr`,plover1:`Plover filed forty pictures of Site A, and every one says no ice. This is the clearest of them. It's mostly black sand.`,plover2:`I can't find any black sand at Site A. So go and stand where it stood, if you can find it, and take me the same picture.`,shield:`That round thing at the edge of it, I think that's its heat shield. They drop off on the way down.`,eve2:`That's your Sun gone. Two pictures again, if you've got them. I've had a sleep, I'm all right.`,shelf1:`Look north today, behind the mesa. There's a bit they call the Shelf on the old maps. There's a canyon goes through to it.`,shelf2:`I need two things. Ice, in a picture. And ground with nothing on it, in a picture.`,shelf3:`The Kettle can carry them enough to drink. It can't carry enough to fly home. That takes a hose, and they've got two hundred metres of it. So wherever they come down, that's the ice they use.`,feet:`You've found me the Shelf's ice. So it's only the ground now. Somewhere flat, with nothing on it. Show me where their feet go.`,drink:`It's flat, behind that mesa. It's lovely and flat. What do they drink? Show me some ice.`,list:`You've done my whole list. Go and look at something nice. I'll put it down as work.`,blob:`The radar's got a blob in that canyon, near the far end. If it won't move, it won't move. Don't hurt yourself.`,clean:`They think this lot's clean, right the way through. No dust, and only rock underneath. If it is, you can take as much as you like.`,eve3:`Five sleeps, Sato calls it. Right. Whatever you've got, Wren.`,s2_hi:`Wren! It's Sato again. Drop everything. Well, don't drop anything.`,s2_ask:`One of your moons is about to go right across your Sun. Nobody's ever stood under that. Take us a picture while it's dark!`,s2_early:`Not yet, not yet. Wait till it goes dark.`,s2_see:`Oh, it's gone. The whole valley's gone dark. That's a shadow with a moon on the end of it. Thank you, Wren.`,s2_stone:`Wren, there's lights. There's little lights in the... those were rocks. Lindqvist, those were just rocks a minute ago.`,s2_late:`Aw, it's over. Did you see it, though? Tell me you saw it.`,s2_bye:`That's us going round the back. Tomorrow! Bye, Wren!`,s3_hi:`Wren, it's Sato. I've got Lindqvist here, and Lindqvist's got a question. Lindqvist's the one who does the landing.`,s3_ask:`Can you show us where we come down? The real ground. Just so there's something in our heads.`,s3_flat:`Oh, that's flat. That's really flat. Lindqvist's gone all quiet. No, that's good, that's what happy looks like.`,s3_rocks:`That's a lot of rocks, Wren. Is that the... no, it's all right. Better we know.`,s3_else:`Is that it? Nora said it'd be behind the mesa. Can you get there?`,s3_bye:`We've got to go. We'll come and see it properly. Bye, Wren. Look after it for us!`,shelf_ice:`Is that the Shelf? Wren, that's a cliff. That's a hundred metres of ice, and it's clean, you can see right into it.`,dustless:`And I had them look at what's in the tank. There's no dust in it. None. That's not from Site A, that's from somewhere better.`,flat1:`And that's flat. I've been over it twice. I've ticked it. Lindqvist's started practising, you can hear the chair creaking from here.`,flat2:`You'd say, wouldn't you? If there was anything.`,rocks:`I can see boulders from here, Wren. That's where they come down, and it's full of boulders.`,lied1:`Yours says dunes. Same picture, and yours says dunes.`,lied2:`It signed for Site A forty times, and it was sat in the dunes.`,why:`And there was ice behind that rock the whole time. So it knew. What does a rover want to go and lie for?`,sniff:`So I'm not taking its word for any of it. I'm sending the Kettle round that black rock today, to have a sniff.`,sniffed1:`The Kettle's found ice. Behind the black rock. It took it an afternoon, and Plover had a year.`,sniffed2:`Did you not see it, Wren? You were right there.`,soup:`Morning, Wren. They had yesterday's water as soup. Reyes says to say it was the best thing he's ever eaten, and he's been to Lyon.`,full3:`Forty litres. You carried all of that. And they'll want it again today, that's the trouble with water.`,more1:`So it's forty litres again today. Start the Kettle, if you want it done your way.`,more2:`If it's still in the garage when I've had my tea, I'll have to send it.`,round:`So the Kettle can go to the Shelf from now on, that's clean. I'll send it round myself in a minute. You don't have to do a thing.`,same:`The Kettle's off to your Shelf again, same as yesterday. Nobody has to do a thing.`,dry1:`Still nothing, then. Okay.`,dry2:`They're on one and a half litres now. Each. Sato's stopped washing her hair. She says it's a look.`,dry3:`One litre. Each. Reyes has stopped asking me about it.`,unsent2:`Nothing again. That's all right. I brought a blanket this time.`,unsent3:`Nothing came up. I'm not cross. I'm only telling you what it says on the screen.`,more_alive:`There's more of them. Every picture you send me, there's more of them.`,only:`So all I've got for them is Site A. It's full of dust, that ice, it'll wreck the plant one bit at a time. They'll use it if they have to.`,half_ice:`So I've got the ice. I haven't got anywhere to put them down beside it.`,half_flat:`So I've got somewhere flat. I haven't got anything for them to drink there.`,canyon:`Is that the canyon? It's so red. I thought they'd coloured the maps in.`,moon:`You got the moon going over. Sato sent me one too, and yours is better. Don't tell her.`,dish:`That's a heat shield. That's Plover's. So that's where it came down.`,other2:`That's a nice one. I've stopped asking what they're for.`,half_rocks:`So it's the best ice on the planet, and it's got a field of boulders in front of it.`,whole:`So that's the whole form filled in. I keep picking it up and looking at it.`,out1:`The base says you never came in last night. I hope it was somewhere good.`,out2:`You stayed out again. Nobody's cross. I just like to know there's somebody in.`,empty1:`You called me, and there was nothing on it. So you were there. You just didn't want to say.`,empty2:`Another empty one. I've started a folder for them.`,not_plover:`I asked for Plover's sand, and that's not it. You found something you liked better. I'd like to know what that's like.`,not_shelf:`That's not the Shelf, is it. I did ask. I'm not going to ask why.`,stood1:`Sato rang, and you didn't show her a thing. She's decided you were busy. She's telling everybody what with.`,sato_only:`Sato got a picture yesterday, and I didn't. I'm not jealous. I've asked her what it was like.`,end4:`That's all I've got this morning. Mind how you go, Wren.`,found1:`You found it. You found it! Sorry. I'm whispering, there's people asleep.`,found2:`Hang on, listen.`,pan:`(Shouting, and somebody hitting a pan.)`,found3:`That's them. That's Sato with the pan.`,wall:`That's not a patch. That's a wall of it. Wren, it goes right down.`,some:`And there's water in the tank. You carried that. On your back.`,full:`Forty litres. I only asked for... Wren, that's every drop they need today. You carried all of that.`,go1:`They need forty litres in that tank today. So start the Kettle, walk it over there, and stop it when you think it's had enough.`,go2:`If you'd rather not, I do understand. But then I have to start it from here. And from here, I can't stop it.`,good:`Was there anything... no. Good work, Wren.`,none1:`No ice. Okay.`,unsent:`Nothing came up last night. I sat with it till four.`,ration1:`I told them. Reyes said thank you. And then he asked how much they should be saving, so.`,ration2:`Two litres. Each. That's drinking and washing.`,they:`And they're all, it's all right, over there? Site A? ... Never mind.`,alive1:`Wren.`,alive2:`I've been looking at your picture since it came in.`,alive3:`That's not a reflection. I checked. I checked if it was the lens. Pryce checked if it was the lens.`,alive4:`It's looking at you.`,live1:`Sato sent me your picture. The one from the ship. They've all seen it. They've got it up on the wall.`,live2:`You only had two minutes. I don't know if you meant to.`,argue:`There's a building full of people arguing about this now, and half of them don't want a boot within a hundred miles of it. But there's four people who can't turn round, and they've got to drink something. So.`,crop:`You could have cropped it. You didn't crop it.`,blue:`That's very blue, Wren. Blue what?`,sunset:`Nobody asked for that. It's on my wall.`,panel:`That's a technician's writing. I'd, yeah. Some technician.`,dead:`Those four by the hole. Are they. They're just rocks, aren't they. It's fine.`,pit:`That's a big hole. Don't fall in the big hole.`,dunes:`I like the black sand. It's no use to anybody. I just like it.`,other:`Thanks for the pictures. It's nice to see where you are.`,radar:`You should know, if we don't find them somewhere better they go to Site A anyway. Radar says there's ice down there somewhere, all mixed up with dust. So they dig. That's just what happens.`},oe=e=>/^s\d?_/.test(e),se={ring:!1,wall:!1,shelf:!1,ground:null,alive:null,lied:!1,dry:0},ce=e=>e.ring||e.wall||e.shelf;function le(e,t){let n=t.sent?[...t.pictures,...t.live]:t.live,r=t.sent?t.pictures:[],i=(e,t)=>e.some(t),a=t.sent&&t.water>0,o={ring:e.ring||i(r,e=>e.ice)||a&&!t.clean||t.sniffed,wall:e.wall||i(r,e=>e.wall),shelf:e.shelf||i(n,e=>e.shelf)||a&&t.clean,ground:e.ground===`boulders`||i(n,e=>e.ground===`boulders`)?`boulders`:i(n,e=>e.ground===`clear`)?`clear`:e.ground,alive:e.alive??(i(r,e=>e.alive>0)?`picture`:i(t.live,e=>e.alive>0)?`live`:null),lied:e.lied||i(r,e=>e.fits),dry:e.dry};return ce(o)||o.dry++,o}var ue=e=>e.shelf?`shelf`:e.wall?`wall`:e.ring?`ring`:e.lied?`sniff`:null,de={ring:75,wall:75,shelf:25,sniff:12},fe=new Set([`go1`,`go2`,`more1`,`more2`,`round`,`same`,`sniff`]),pe=[[`blue`,e=>e.blue&&!e.ice&&!e.shelf],[`moon`,e=>e.moon],[`sunset`,e=>e.sunset],[`panel`,e=>e.panel],[`dead`,e=>e.dead>=3],[`dish`,e=>e.shield&&!e.fits],[`pit`,e=>e.pit],[`canyon`,e=>e.canyon],[`dunes`,e=>e.dunes],[`other`,()=>!0],[`other2`,()=>!0]];function me(e,t,n){let r=e=>t.pictures.some(e),i=(...e)=>e.some(e=>n.has(e));return t.sent?t.pictures.length?r(e=>e.alive>0)?[]:e===3&&i(`plover2`)&&!r(e=>e.fits||e.dunes||e.shield||e.place===`DUNES`)?[`not_plover`]:e===4&&(i(`shelf2`,`feet`)||i(`drink`)&&!r(e=>e.ice||e.wall))&&![...t.pictures,...t.live].some(e=>e.shelf||e.ground||e.place===`SHELF`)?[`not_shelf`]:[]:[`empty1`,`empty2`]:t.out?[`out1`,`out2`]:[]}function he(e,t,n,r,i=new Set){let a=[],o=(...e)=>a.push(...e),s=e=>!i.has(e),c=(...e)=>{let t=e.find(s);t&&o(t)},l=n.alive&&!t.alive,u=ce(n),d=u&&!ce(t),f=e>3,p=n.shelf&&!t.shelf,m=[...r.pictures,...r.live].some(e=>e.shelf),h=r.sent?pe.find(([e,t])=>s(e)&&r.pictures.some(t))?.[0]:void 0,g=l||d||p||n.lied&&!t.lied||n.ground!==t.ground,_=l||d||g&&r.sent?void 0:me(e,r,i).find(s),v=h===`other`||h===`other2`||h===`canyon`&&_===`not_shelf`,y=()=>{l||d||(r.rang?c(`stood1`):!r.sent&&r.live.length&&!r.live.some(e=>e.alive||e.shelf||e.ground)&&c(`sato_only`))};if(l?o(`alive1`,...n.alive===`picture`?[`alive2`,`alive3`,`alive4`,`argue`,`crop`]:[`live1`,`argue`,`live2`]):d&&r.sniffed&&!m&&!r.pictures.some(e=>e.ice||e.wall)&&!(r.water>0)?o(`sniffed1`,`sniffed2`):d?o(`found1`,...n.wall?[`wall`]:[],`found2`,`pan`,`found3`):(_?(ce(t)&&c(`soup`),o(_),h&&!v&&o(h)):r.sent?r.pictures.some(e=>e.alive)&&s(`more_alive`)?o(`more_alive`):h&&!(g&&e>2)&&o(h):c(`unsent`,`unsent2`,`unsent3`),ce(t)?_||c(`soup`):r.sent&&!_&&c(`none1`,`dry1`)),p&&o(m?`shelf_ice`:`dustless`),n.ground!==t.ground&&o(...n.ground===`clear`?[`flat1`,`flat2`]:[`rocks`]),n.lied&&!t.lied&&o(`lied1`,`lied2`,...u?[`why`]:[]),f)return u?n.shelf?o(n.ground===`clear`?`whole`:n.ground?`half_rocks`:`half_ice`):o(`only`):o(`dry3`),n.ground===`clear`&&!n.shelf&&o(`half_flat`),y(),o(`end4`),a;if(!u)o(...n.dry<2?[`ration1`,`ration2`]:[`dry2`]),r.sent&&!l&&s(`they`)&&o(`they`),n.lied&&o(`sniff`);else if(n.shelf)d&&r.water>0&&(m||r.water>=40)&&o(e===2&&r.water>=40?`full`:`some`),(e>2||r.water<40)&&c(`round`,`same`);else if(d){let t=r.water>=40;o(...t?[e===2?`full`:`full3`]:r.water>0?[`some`]:[],...t&&e===2?[]:[`go1`,`go2`]),l||o(`good`)}else o(`more1`,`more2`);return y(),s(`radar`)&&!n.shelf&&o(`radar`),a}var ge=e=>e.shelf&&e.ground?[`list`]:e.shelf?[`feet`]:e.ground?[`drink`]:[`shelf1`,`shelf2`,`shelf3`],_e={dawn1:`perk`,dawn2:`perk`,drive1:`tilt`,thin:`tilt`,rock2:`tilt`,s_hi:`bounce`,s_ask:`tilt`,s_see:`bounce`,s_stone:`shake`,s_bye:`perk`,s_fade:`droop`,home:`droop`,found1:`bounce`,pan:`bounce`,full:`bounce`,some:`perk`,go1:`tilt`,go2:`droop`,good:`perk`,none1:`droop`,unsent:`droop`,ration2:`droop`,they:`tilt`,alive1:`perk`,alive4:`shake`,live1:`shake`,argue:`droop`,radar:`droop`,sunset:`perk`,dunes:`perk`,plover1:`tilt`,plover2:`perk`,shelf1:`perk`,list:`bounce`,s2_hi:`bounce`,s2_ask:`tilt`,s2_see:`bounce`,s2_stone:`shake`,s3_hi:`perk`,s3_ask:`tilt`,s3_flat:`bounce`,s3_rocks:`droop`,shelf_ice:`bounce`,flat1:`perk`,flat2:`droop`,rocks:`droop`,lied2:`tilt`,sniff:`shake`,sniffed2:`droop`,soup:`bounce`,dry2:`droop`,dry3:`droop`,more_alive:`shake`,end4:`perk`,s_wave:`perk`,out1:`tilt`,out2:`perk`,empty1:`tilt`,empty2:`perk`,not_plover:`tilt`,not_shelf:`droop`,stood1:`perk`,sato_only:`tilt`},ve=ie,ye=e=>(ve[e]??1+ae[e].length*.062)+.15,be={stays:4,gap:.6},xe=e=>e.phase===`dusk`||e.phase===`report`||e.phase===`night`,Se=`Take a picture of the ice, and one of bare ground`,Ce=e=>e.pictures.some(e=>e.read.fits),we=`Pour the water into the tank`,Te=[{day:1,texts:[`Get the heater from the base`],done:e=>e.tip},{day:1,texts:[`Go to the tall black rock`],done:e=>e.seen.rock,lost:xe},{day:1,texts:[`Look behind the rock`],done:e=>e.seen.ring,lost:xe},{day:1,texts:[`Take two pictures for Nora`,`One more picture for Nora`],says:()=>`Take two pictures for Nora`,done:e=>e.pictures.length>1,lost:xe},{day:1,texts:[`Show Sato the ship`],done:e=>e.call.met},{day:2,texts:[`Find the black sand in Plover's picture`],done:e=>e.sandy>0,lost:xe},{day:2,texts:[`Find the round thing at the edge of the picture`],done:e=>e.met,lost:e=>xe(e)&&!Ce(e)},{day:2,texts:[`Stand where Plover stood`,`Look through your camera, and make it fit`],done:Ce,lost:xe},{day:2,texts:[`Wait for the moon to cross the Sun`,`Take a picture for Sato, now`,`The moon has passed`],says:()=>`Take a picture for Sato`,done:e=>e.call.up.some(e=>e.moon||e.alive),lost:e=>e.call.met||e.call.state===`over`},{day:3,texts:[`Go north, to the canyon`,`Go through the canyon`,`Follow the canyon`],says:()=>`Go through the canyon`,done:e=>e.wren.z>p.z+46,lost:xe},{day:3,texts:[`Push the rock out of the way`,`It is too heavy for one`,`It has seen you. Keep pushing`,`Keep pushing`],says:()=>`Push the rock out of the way`,done:e=>e.block.state===`rolls`||e.block.state===`gone`},{day:3,texts:[`Take a picture of the ice`,Se],says:()=>`Take a picture of the ice`,done:e=>e.pictures.some(e=>e.read.shelf),lost:xe},{day:3,texts:[`Take a picture of the ground at the rings`,Se],says:e=>e===Se?`Take a picture of bare ground`:e,done:e=>e.pictures.some(e=>e.read.ground!==null),lost:xe},{day:3,texts:[`Show Sato the ground at the Shelf`],done:e=>e.call.met},{texts:[we,`${we}, or keep it`],says:()=>we,done:e=>e.carried<=.5&&e.tank<40},{texts:[`Melt some ice`,`Take the water to the base`,we,`${we}, or keep it`,`Bring more water, or go back to the base`,`Start the Kettle, or leave it to Earth`,`Lead the Kettle to the ice`,`Set the Kettle to work`,`Stop the Kettle when you like`,`The Kettle is going to the ice`,`Lead the Kettle home`,`Lead the Kettle home, or melt more`,`The Kettle is filling the tank`,`Earth has started the Kettle`,`Earth's Kettle is melting ice`,`The Kettle is bringing the water home`,`The Kettle is about to go to the Shelf`],says:()=>`Fill the tank`,done:e=>e.tank>=40&&!e.settled}],N=class{note=null;left=0;look=0;queue=[];open=new Map;over=new Set;missed=new Set;step(e,t){return(this.look-=t)<=0&&(this.look=.25,this.check(e)),e.fade>.3||(this.left-=t)>0?null:this.note?(this.note=null,this.left=be.gap,null):(this.note=this.queue.shift()??null,this.note&&(this.left=be.stays),this.note)}check(e){let{text:t,also:n}=e.goal();for(let r of Te){if(r.day&&r.day!==e.day||this.over.has(r))continue;let i=r.texts.find(e=>e===t||e===n),a=r.done(e);i&&(this.open.has(r)||!a)&&this.open.set(r,i);let o=this.open.get(r);!o||(this.missed.has(r)?!a||e.phase!==`dusk`:!a&&!r.lost?.(e))||((a?this.over:this.missed).add(r),this.queue.push({text:r.says?.(o)??o,done:a}))}}},Ee=t({RING:()=>28,grip:()=>at,height:()=>it,slope:()=>ot}),et=36,tt=165,P=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},nt=e=>e*e*(1.6-.6*e),F=e=>e*(2-e)*.5+e*.5,rt=e=>Math.atan2(Math.sin(e),Math.cos(e));function it(e,t){let n=Math.hypot(e,t),r=Math.atan2(t,e),i=.07*Math.sin(e*.31+1)*Math.sin(t*.27)+.05*Math.sin(e*.13-t*.19),a=P(et,50,n);if(a>0){let e=-(n-39)/48+.1*Math.sin(r*3+1)+.07*Math.sin(r*7),t=rt(r-Math.PI/2)/.55,o=5.6+1.8*Math.sin(r*2-.6)+.02*(n-40)+3.6*Math.exp(-t*t);i+=a*(o*function(e){let t=e-Math.floor(e),n=.66;return t<n?nt(t/n):1-F((t-n)/.33999999999999997)}(e)+.035*(n-et))}return n>tt&&(i+=(n-tt)*.7),i}var at=(e,t)=>1-P(tt,190,Math.hypot(e,t));function ot(e,t){let n=.3;return{x:(it(e+n,t)-it(e-n,t))/(2*n),z:(it(e,t+n)-it(e,t-n))/(2*n)}}var st=3.71,ct=.55,lt=e=>Math.atan2(Math.sin(e),Math.cos(e)),ut=(e,t,n)=>Math.min(n,Math.max(t,e));function dt(e,t,n,r=Ee){return{x:e,y:r.height(e,t),z:t,vx:0,vy:0,vz:0,heading:n,grounded:!0,air:0,squat:0,sliding:!1,landed:0,hopped:0}}function ft(e,t){let n=t.slope(e.x,e.z),r=(e.vy-e.vx*n.x-e.vz*n.z)/(1+n.x*n.x+n.z*n.z);r<0&&(e.vx+=r*n.x,e.vz+=r*n.z),e.vy=e.vx*n.x+e.vz*n.z}function pt(e,t,n,r=Ee){let{height:i,slope:a,grip:o}=r;e.landed=e.hopped=0;let s=Math.min(1,Math.hypot(t.x,t.y)),c=t.yaw+Math.atan2(-t.x,t.y),l=lt(c-e.heading),u=1;s>0&&Math.abs(l)>2.2&&Math.abs(t.x)<.5&&!t.slide&&(l=lt(l+Math.PI),u=-1);let d=Math.hypot(e.vx,e.vz),f=e.grounded?t.slide?2.6:4.6-.12*d:2.2;s>0&&(e.heading=lt(e.heading+ut(l*9,-f,f)*n));let p=-Math.sin(e.heading),m=-Math.cos(e.heading);if(e.grounded){let r=a(e.x,e.z),i=r.x*p+r.z*m,c=e.vx*p+e.vz*m,f=e.vx*-m+e.vz*p;if(e.sliding=t.slide&&d>.6||t.slide&&Math.hypot(r.x,r.z)>.15,e.sliding){let t=st*3.4*n,i=Math.exp(-.08*n),a=Math.exp(-1.7*n),o=Math.hypot(c,f);f*=a,c=Math.sign(c||1)*Math.hypot(c,Math.sqrt(Math.max(0,o*o-c*c-f*f))*.82),e.vx=(p*c-m*f)*i-r.x*t,e.vz=(m*c+p*f)*i-r.z*t;let s=Math.max(0,1-Math.hypot(r.x,r.z)*6)*1.1*n,l=Math.hypot(e.vx,e.vz),u=l>0?Math.min(16,Math.max(0,l-s))/l:0;e.vx*=u,e.vz*=u}else{let t=i<0?Math.min(11,6-i*13):Math.max(3.4,6-i*5),r=o(e.x,e.z),a=u*s*(u<0?4:t)*Math.max(0,Math.cos(l))**1.2*r-(1-r)*i*5,d=s?Math.abs(a)>Math.abs(c)?11:c>6?3:14:7;c+=ut(a-c,-d*n,d*n),f*=Math.exp(-10*n),e.vx=p*c-m*f,e.vz=m*c+p*f}}else{e.sliding=!1;let t=-Math.sin(c)*s,r=-Math.cos(c)*s,i=Math.max(6,d);e.vx+=t*2.6*n,e.vz+=r*2.6*n;let a=Math.min(1,i/(Math.hypot(e.vx,e.vz)||1));e.vx*=a,e.vz*=a}if(t.hop)e.squat=Math.min(1,e.squat+n/ct);else if(e.squat>0){if(e.air<.16){let t=2.3+2.2*e.squat;e.vy=Math.max(0,e.vy)*.35+t,e.hopped=t,e.grounded=!1,e.air=.2}e.squat=0}let h=i(e.x,e.z);e.x+=e.vx*n,e.z+=e.vz*n;let g=i(e.x,e.z),_=(g-h)/n;if(e.grounded){if(_<e.vy-1.15-3.71*n&&e.vy>-.5)e.grounded=!1,e.air=0;else{ft(e,r),e.vy=_,e.y=g,e.air=0;return}}e.vy-=st*n,e.y+=e.vy*n,e.air+=n,e.y<=g&&e.vy<=_+.01&&(e.landed=_-e.vy,e.y=g,ft(e,r),e.grounded=!0,e.air=0)}var mt={x:100,y:0,z:-215,yaw:1,pitch:-.05,fov:46,stamp:`SITE A`},ht={away:3,yaw:8,pitch:6,fov:1.35},gt={x:67,z:-217.5,turn:1.6,r:1.55},_t=[[38,-188],[71,-231],[92,-196],[20,-216],[58,-255],[103,-247],[6,-196],[48,-212],[80,-172]],vt=e=>Math.atan2(Math.sin(e),Math.cos(e))*180/Math.PI,yt=e=>Math.hypot(e.x-mt.x,e.z-mt.z)<ht.away&&Math.abs(vt(e.yaw-mt.yaw))<ht.yaw&&Math.abs(vt(e.pitch-mt.pitch))<ht.pitch&&Math.abs(Math.log(e.fov/mt.fov))<Math.log(ht.fov),bt=.5,xt=1537,St=1729,Ct=(e,t)=>Math.max(Math.abs(e),-t,t+384-480),I={x:4,z:-6},wt={x:196,z:-34},Tt={x:-168,z:40,long:13.5,wide:7.6,turn:.42,tall:24},Et={x:-152,z:-4,r:17.5,deep:24},en={x:52,z:232},tn={x:66,z:-236,r:128},nn={a:0,deep:4.6,wide:1.75,high:8.5},rn=(e,t)=>({x:Tt.x+Math.sin(e)*t,z:Tt.z+Math.cos(e)*t}),an=e=>Math.atan2(Math.sin(e),Math.cos(e));function on(e,t,n){let r=(an(e)/(Math.PI*2)+.5)*n+.9*u(Math.cos(e)*2.1,Math.sin(e)*2.1,t),o=Math.floor(r),s=r-o,c=(o%n+n)%n,d=Math.min(s,1-s),f=l(c,3,t);return{out:i((f+l((c+(s>.5?1:n-1))%n,3,t))/2,f,a(0,.1,d)),groove:a(.075,0,d),id:c}}var sn=[[-3.6,.4,27.5,1.55,2.2],[1.6,-1.2,23.5,2.3,2.6],[6.4,.8,21.5,1.7,2.1],[-8.4,-.8,14.5,1.7,2.6],[10.2,-.6,9.6,1.5,2.2]],cn={x:Math.cos(Tt.turn),z:-Math.sin(Tt.turn)};function ln(e,t){let n=e+1.3*u(e/2.7,t/2.7,96),r=t+1.3*u(e/2.7,t/2.7,97),i=n*cn.x+r*cn.z,a=r*cn.x-n*cn.z,o=Math.floor(i/1.7+.35*a),s=Math.floor(a/1.9),c=5.5;for(let[e,t,n,r,o]of sn)c=Math.max(c,n+1.6-r*Math.hypot(i-e,1)-o*Math.hypot(a-t,.8)+1.1*o-1.2);return c+2.3*(l(o,s,98)-.5)+1.8*u(e/3.7,t/3.7,95)}var un=e=>{let t=Math.cos(e-Tt.turn),n=Math.sin(e-Tt.turn);return 1/((Math.abs(n)/Tt.long)**2.5+(Math.abs(t)/Tt.wide)**2.5)**.4};function dn(e){let t=un(e)*.7;return Math.max(5,ln(Math.sin(e)*t,Math.cos(e)*t))}function fn(e,t){let n=dn(e),o=r(t/pn(e,n),0,1);return i(ln(Math.sin(e)*t,Math.cos(e)*t),n,a(.74,.98,o))}function pn(e,t){let n=un(e),o=r(t/dn(e),0,1),s=on(e+.02*Math.sin(t*.5),47,19),c=on(e,53,6),d=t/2.7+1.1*u(Math.cos(e)*1.3,Math.sin(e)*1.3,9)+2.3*l(s.id,11,47)+.5*u(e*13,t*.7,62),f=Math.floor(d),p=i(l(f-1,s.id,61),l(f,s.id,61),a(0,.4,d-f))-.5,m=n*(1.17-(.22+.34*l(c.id,5,53))*o**(.8+1.3*l(s.id,9,47))+.16*(s.out-.5)+.2*(c.out-.5)+.1*u(Math.cos(e)*1.9+t*.05,Math.sin(e)*1.9,54))+(.35+.45*a(2,6,t))*p-.85*s.groove*(.5+.5*l(s.id,1,5))*(.35+.65*a(-.3,.3,u(t*.45,s.id*3.7,63)))+1.5*a(2.4,0,t)*(.4+.6*l(s.id,7,5))+.3*u(e*9,t*.55,71)+.13*u(e*27,t*1.7,73),h=nn.a+.035*Math.sin(t*.9+1),g=Math.abs(an(e-h))*m,_=nn.wide*(1-a(1.6,nn.high,t))+.18*u(t*1.3,4,77);return _>0&&(m-=nn.deep*a(_+.55,_-.15,g+.34*u(e*23,t*.7,78))*a(nn.high,3,t)),Math.max(.4,m)}var mn=(e,t)=>({a:Math.atan2(e-Tt.x,t-Tt.z),d:Math.hypot(e-Tt.x,t-Tt.z)}),L={...rn(nn.a,pn(nn.a,.8)),nx:Math.sin(nn.a),nz:Math.cos(nn.a),wide:1.45,high:2.3},hn=(e,t)=>({x:L.x+L.nx*e+L.nz*t,z:L.z+L.nz*e-L.nx*t}),gn=hn(5.6,2.9),_n=hn(1.15,-.2),vn=[[7.6,1],[8.9,-1.1],[6.6,-2.6],[10.5,.7],[9.7,2.9],[11.9,-2],[8,-4.6],[11.6,3.8],[12.8,1.5],[9.9,-3.6],[6,-5.4],[13.3,-.7]].map(([e,t])=>hn(e,t)),yn=[[5.1,4.3],[6.9,3.4],[4.5,3.6],[4.6,1.8]].map(([e,t])=>hn(e,t)),bn=e=>240+30*u(e/131,1.3,11)+17*u(e/58,5.1,12)-15*a(.25,.75,u(e/37,7.7,10))+3.5*u(e/13,2.2,13),xn=e=>i(en.x+7*Math.sin(e*.075+1.2)+3.4*u(e/13,8.8,14),p.x+_(r(e-p.z,-46,46),0)[0],a(222,p.z-46,e)),Sn=e=>p.z+51+7*u(e/41,4.4,91)*a(10,40,Math.abs(e-48))+11*u(e/93,2.2,92)*a(20,70,Math.abs(e-48))+2*u(e/9,6.6,93);function Cn(e,t){let n=e-Et.x,r=t-Et.z,i=Math.atan2(n,r),a=Math.hypot(n*.86+r*.16,r*1.08),o=on(i,83,11);return a-Et.r*(.84+.3*o.out+.3*u(Math.cos(i)*1.3,Math.sin(i)*1.3,85))-1.1*u(e/3.1,t/3.1,87)}var wn=[0,2.6,4.1,8.8,10.2,15.5,17.3];function Tn(e,t){let n=Math.hypot(e*.93+8,(t+14)*1.02)+26*u(e/95,t/95,21)+9*u(e/31,t/31,22),r=a(26,10,Math.abs(e-en.x))*a(180,220,t);return Math.max(a(296,330,n)*(1-r)*(1-a(-4,4,t-bn(e))),y(e,t))}function En(e,t){let n=Math.hypot((e-tn.x)*.82,t-tn.z)+24*u(e/60,t/60,23)+7*u(e/17,t/17,24);return a(tn.r,tn.r-22,n)}function er(e,t){return a(.1,.34,d(e/58,t/58,3,31))*(1-En(e,t))*(1-Tn(e,t))}function tr(e,t){return a(38,25,Math.hypot((e-Tt.x-4)*.8,t-Tt.z-28)+10*u(e/21,t/21,33)+3*u(e/7,t/7,34))}var nr=Array.from({length:34},(e,t)=>{let n=l(t,1,91)*6.283,r=40+250*Math.sqrt(l(t,2,91));return{x:Math.cos(n)*r,z:Math.sin(n)*r-20,r:2.4+17*l(t,3,91)**3.2,old:.25+.6*l(t,4,91)}}).filter(e=>Math.hypot(e.x-I.x,e.z-I.z)>e.r*2+12&&Math.hypot(e.x-Tt.x,e.z-Tt.z)>e.r+62&&Math.hypot(e.x-wt.x,e.z-wt.z)>e.r+34),rr=[[-4.8,-17.4,5.6,1.7,.16,1],[-10.2,-13.9,1.5,2.3,.3,.75],[.9,-16.6,1.6,2,-.2,.6],[-7.9,-5.3,.95,2.3,-.1,.62],[-5.2,-7.6,2.1,1.1,0,.55],[11.2,-8.5,2.6,1.2,.3,.5],[3.7,-8.2,1.9,1.2,.5,.38],[8.7,-14.9,1.5,1,.4,.34],[12.2,-15.2,1.7,.9,0,.4],[14.6,-14.2,1.3,1.1,-.3,.3],[10.7,-2.7,1,.8,.5,.2]],ir=null,ar=()=>{if(!ir)throw Error(`The valley has not been loaded.`);return ir};function R(e,t){let n=ir,i=r((e+384)/bt,0,1535.999),a=r((t+384)/bt,0,1727.999),o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=s*xt+o;return(n[u]*(1-c)+n[u+1]*c)*(1-l)+(n[u+xt]*(1-c)+n[u+xt+1]*c)*l}var or=(e,t)=>{let n=.45;return{x:(R(e+n,t)-R(e-n,t))/(2*n),z:(R(e,t+n)-R(e,t-n))/(2*n)}};function sr(e,t,n){let{a:r,d:i}=mn(e,n);if(i>21)return!1;let a=t-cr;return a<Tt.tall*1.15&&(a<dn(r)?i<pn(r,Math.max(0,a)):i<pn(r,dn(r))&&a<fn(r,i))}var cr=function(e,t){let n=e+14*u(e/70,t/70,1),r=t+14*u(e/70,t/70,2),o=a(12,34,Math.hypot(e-I.x,t-I.z)),s=En(e,t),c=Math.hypot(e-Tt.x,t-Tt.z),l=3.6*u(n/128,r/128,3)+1.5*u(n/47,r/47,4)*(.35+.65*o)+(.42*u(e/15,t/15,5)+.11*u(e/4.7,t/4.7,6))*(.3+.7*o)+.035*u(e/1.7,t/1.7,7),m=Math.abs(e-34-46*u(t/118,3.3,15)-13*u(t/39,6.1,16))/(8+4*u(t/50,9,17));l-=1.5*a(1.5,.5,m)*a(230,190,t)*a(-150,-95,t)*(.3+.7*o);let h=er(e,t)*o;if(h>0){let n=3.2*d(e/41,t/41,4,35)+.25*u(e/5,t/5,36),r=Math.floor(n);l+=h*.62*(r+a(.62,.92,n-r)-n*.6)}{let n=e-(172+24*u(t/84,2.7,41)+8*u(t/29,1.1,42)),r=a(-(74+40*u(t/71,5.5,43)),4,n),i=1-a(150,262,Math.abs(t+34)+26*u(e/50,t/50,44)),o=f(t/44+1.5*u(e/66,t/66,45),e/78+.6*u(e/31,t/31,40),3,46);l+=i*(31*r+3.9*(1-o*1.35)*a(0,.35,r)*a(1,.72,r)*a(-.35,.4,u(e/61,t/61,39))+2.4*u(e/33,t/33,47)*r)*(1-.55*a(26,120,n))}{let n=e-wt.x,r=t-wt.z,i=Math.hypot(n,r*.8)*(1+.22*u(e/9,t/9,48));l-=3.1*a(13.5,1.5,i)}if(s>0){let n=(t*.94+e*.34)/25+1.5*u(e/62,t/62,51)+.5*u(e/21,t/21,52),r=n-Math.floor(n),i=r<.72?a(0,.72,r)**1.15:1-a(.72,1,r),o=3.4+2.5*u(e/47,t/47,53);l+=s*(i*Math.max(.7,o)+.7)}let g=Tn(e,t);if(g>0){let n=(t*.4+e*.92)/31+1.7*u(e/75,t/75,55)+.4*u(e/22,t/22,56),r=n-Math.floor(n),i=r<.7?a(0,.7,r):1-a(.7,1,r);l+=g*(3.1+2.2*u(e/52,t/52,57))*i}if(Math.abs(e-I.x)<24&&Math.abs(t-I.z)<24)for(let[n,r,i,o,s,c]of rr){let d=Math.cos(s),f=Math.sin(s),p=(e-n)*d-(t-r)*f,m=(e-n)*f+(t-r)*d,h=Math.hypot(p/i,m/o)*(1+.3*u(e/1.9,t/1.9,58));h<2&&(l+=c*a(1.45,0,h)**1.3)}for(let n of nr){let r=e-n.x,i=t-n.z;if(Math.abs(r)>n.r*2||Math.abs(i)>n.r*2)continue;let o=Math.hypot(r,i)/n.r*(1+.2*u(e/(n.r*.8),t/(n.r*.8),60)),s=n.old;l+=n.r*.19*s*(a(1.75,1.02,o)*a(.45,1.02,o)*.55-a(1.02,.12,o))}if(c<58){let{a:n,d:r}=mn(e,t),o=r>40?30:r-pn(n,.4);l=i(l,l*.35+.25,a(58,26,c)),l+=(1.5+1.1*u(n*2.3,1,63))*a(9,.5,o)**1.6*(1-.92*a(1.05,.55,Math.abs(an(n-nn.a))))}{let n=t-bn(e)+5*d(e/23,t/23,3,64);if(n>-50){let r=n,o=f(e/15+.5*u(e/30,t/30,65),t/95,2,67),s=a(-44,0,r)**1.8*(10+5*u(e/26,t/60,66))*(.8+.28*o*a(-40,-14,r)*a(4,-6,r)),c=(n,i,o)=>o*a(0,1.6+1.4*Math.abs(u(e/9,t/9,i+3)),r-n-6.5*u(e/29,t/29,i)-2.6*u(e/8.3,t/8.3,i+1)),m=c(-1,70,9)+c(5,74,9+3*u(e/40,2,73))+c(15,78,6)*a(-.3,.3,u(e/52,t/52,79))+2.6*d(e/44,t/44,4,69)*a(6,24,r),h=Sn(e)-t,g=.36*a(0,2.4,h+1.4*u(e/6,t/6,94))+.36*a(4,7,h+2*u(e/11,t/11,95))+.28*a(12,15.5,h+3*u(e/19,t/19,96)),v=t-p.z,y=Math.abs(v)<46?_(v,0)[1]+1.3:v>0?_(46,0)[1]+1.3+(v-46)*1.9:i(3+1.5*u(t/11,4,70)+a(30,0,r)*6,_(-46,0)[1]+1.3,a(-60,-46,v)),b=a(40,54,Math.abs(v)),x=Math.abs(e-xn(t)),S=i(a(y,y+1.5,x),a(y,y+2.2,x+.8*u(e/4,t/4,71))*.5+a(y+1.8,y+7,x+2.4*u(e/7,t/7,72))*.5,b),C=i(i(l,l*.5,a(-10,5,r)),T(e,t),a(-56,-44,v)*(v>0?1:1-a(9,24,x))),w=(s+m)*g;Math.abs(v)<50&&x<30&&(w=i(w,Math.min(w,23.8),a(30,12,x)*a(50,36,Math.abs(v)))),l=C+w*S}}{let n=Cn(e,t);if(n<7&&(l=i(l,.5+1.5*u(e/15,t/15,81)+.5*u(e/5,t/5,82),a(7,0,n)),n<.4)){let r=0,i=-n;for(let n=1;n<wn.length;n++)r+=(wn[n]-wn[n-1])*a(n*.62-.62,n*.62-.05,i+.9*u(e/2.9,t/2.9+n*7,88));let o=a(5,15,i)*(3.2+2.6*u(e/6,t/6,89));l=Math.max(l-r-(Et.deep-17.3)*a(3.4,9,i),.4-Et.deep+o)}}return i(l,1.2,a(350,380,Ct(e,t)))}(Tt.x+13,Tt.z+13)-.9;function lr(e,t,n=.15){let r=t.x-e.x,i=t.y-e.y,a=t.z-e.z,o=Math.hypot(r,i,a),s=n;for(;s<o-n;){let t=s/o,n=e.x+r*t,c=e.y+i*t,l=e.z+a*t;if(c<R(n,l)-.02||sr(n,c,l)||l>p.z-46&&(O(n,c,l)||k(n,c,l)))return!1;s+=Math.max(.22,Math.min(1.1,s*.06))}return!0}function ur(e,t,n,r){if(r.y<=.004)return!1;let i=Math.min(330,38/r.y);return lr({x:e,y:t,z:n},{x:e+r.x*i,y:t+r.y*i,z:n+r.z*i},.5)}var dr=(()=>{let e=[..._t.map(([e,t])=>[e,t,2.2]),[mt.x,mt.z,4],[gt.x,gt.z,5]],t=[],n=(e,t)=>l(e,t,101),r=(e,t,n)=>Math.hypot(e-I.x,t-I.z)>22+n&&Math.hypot(e-wt.x,t-wt.z)>7+n&&Cn(e,t)>n*.4&&!sr(e,cr+1,t)&&[...vn,...yn,gn,_n,L].every(r=>Math.hypot(e-r.x,t-r.z)>n+2.1)&&!fr(e,t,n),i=(e,i,a,o)=>{!(e>140&&i>-260&&i<190)&&Math.abs(e)<350&&Math.abs(i)<350&&Tn(e,i)<.5&&En(e,i)<.4&&r(e,i,a)&&t.every(t=>Math.hypot(t.x-e,t.z-i)>(t.r+a)*.62)&&t.push({x:e,z:i,r:a,tall:.55+.45*n(o,7),sink:.18+.5*n(o,8),turn:n(o,9)*6.28,kind:o%5,long:1+.45*n(o,10)})};for(let e=0;e<210;e++){let t=-300+600*n(e,1),r=.35+2.6*n(e,2)**3.4;i(t,bn(t)-3-(10+r*13)*n(e,3),r,e)}for(let e=0;e<46;e++){let t=n(e,11)*6.283,r=300*Math.sqrt(n(e,12)),a=Math.cos(t)*r,o=Math.sin(t)*r,s=.5+1.9*n(e,13)**2;i(a,o,s,300+e);for(let t=0;t<7;t++){let r=n(e*9+t,14)*6.283,c=s*(1+5*n(e*9+t,15)**2);i(a+Math.cos(r)*c,o+Math.sin(r)*c,s*(.18+.4*n(e*9+t,16)),400+e*9+t)}}for(let e=0;e<150;e++){let[t,r]=[[2.25,1],[2.25,1],[2.25,.9],[-1.75,.34],[.95,.22]][e%5],a=t+r*(n(e,21)+n(e,22)-1),o=.3+2.7*n(e,23)**5,s=rn(a,pn(a,1)+.2+(4+o*8)*n(e,24)**1.3);i(s.x,s.z,o,900+e)}for(let e=0;e<46;e++){let t=[.8,2.5,2.7,4.6][e%4]+(n(e,31)+n(e,34)-1)*.55,r=Et.r+1+17*n(e,32)**1.4;i(Et.x+Math.sin(t)*r,Et.z+Math.cos(t)*r,.28+1.5*n(e,33)**5,1100+e)}for(let e=0;e<44;e++){let r=-43+e*2,i=n(e,51)<.5?-1:1,a=.12+.42*n(e,52)**3,o=ee(r,i*(_(r,0)[1]-a*.5-.15));t.push({...o,r:a,tall:.6+.3*n(e,53),sink:.3,turn:n(e,54)*6,kind:e%5,long:1+.3*n(e,55)})}re.forEach((e,r)=>t.push({x:e.x,z:e.z,r:e.r,tall:.8+.15*n(r,57),sink:.3,turn:n(r,58)*6,kind:r%5,long:1}));for(let e=0;e<40;e++){let r=p.x+(n(e,61)-.5)*96,i=.25+1.1*n(e,62)**3,a=w(r);t.push({x:r,z:a.z-i*.6-4.5*n(e,63)**2,r:i,tall:.8,sink:.4,turn:n(e,64)*6,kind:e%5,long:1+.4*n(e,65)})}for(let r=0;r<15;r++){let i=n(r,71)*6.283,a=96*Math.sqrt(n(r,72)),o=tn.x+Math.cos(i)*a,s=tn.z+14+Math.sin(i)*a;for(let i=0;i<1+Math.floor(3.4*n(r,73)**1.4);i++){let a=r*5+i,c=o+(n(a,74)-.5)*7,l=s+(n(a,75)-.5)*7,u=.26+.26*n(a,76)**1.5;En(c,l)>.5&&Tn(c,l)<.3&&t.every(e=>Math.hypot(e.x-c,e.z-l)>e.r+u+.3)&&e.every(([e,t,n])=>Math.hypot(e-c,t-l)>n+u)&&t.push({x:c,z:l,r:u,tall:.62+.3*n(a,77),sink:.16+.22*n(a,78),turn:n(a,79)*6.28,kind:a%5,long:1+.3*n(a,80)})}}return t})();function fr(e,t,n){let o=[wt,{x:168,z:-30},{x:96,z:-20},I,{x:-90,z:26},{x:-139,z:72}];if(t>100&&function(e,t,n){return t<256&&Math.abs(e-i(I.x,xn(Math.max(232,t)),a(20,232,t)))<n+3.2}(e,t,n))return!0;for(let i=1;i<o.length;i++){let a=o[i-1],s=o[i],c=s.x-a.x,l=s.z-a.z,u=r(((e-a.x)*c+(t-a.z)*l)/(c*c+l*l),0,1);if(Math.hypot(e-a.x-c*u,t-a.z-l*u)<n+2.6)return!0}return!1}var pr=new Map,mr=(e,t)=>Math.floor((e+400)/8)*1e3+Math.floor((t+400)/8);for(let e of dr)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r=mr(e.x+t*8,e.z+n*8),i=pr.get(r);i?i.push(e):pr.set(r,[e])}var hr=(e,t)=>pr.get(mr(e,t))??[],gr=(e,t,n)=>{let r=Math.hypot(t,n)||1,i=Math.cos(e.turn),a=Math.sin(e.turn);return e.r/Math.hypot((i*t-a*n)/r/e.long,(a*t+i*n)/r*Math.sqrt(e.long))},_r=e=>.39*(.9+.12*e),vr=e=>e.r*e.tall*(1+.7*(1-2*e.sink)),yr=1.2;function br(e,t,n=0){let r={gap:99,nx:1,nz:0},i=(e,t,n)=>{let i=Math.hypot(e,t)||.001;i-n<r.gap&&(r.gap=i-n,r.nx=e/i,r.nz=t/i)};for(let r of hr(e,t))(n<=0||vr(r)>yr||n<vr(r)*.75)&&i(e-r.x,t-r.z,gr(r,e-r.x,t-r.z));if(Math.hypot(e-Tt.x,t-Tt.z)<26){yn.forEach((n,r)=>i(e-n.x,t-n.z,_r(r)));let n=(e,t)=>{let{a:n,d:r}=mn(e,t);return r-pn(n,.7)},a=.12,o=(n(e+a,t)-n(e-a,t))/(2*a),s=(n(e,t+a)-n(e,t-a))/(2*a),c=Math.max(1,Math.hypot(o,s)),l=n(e,t)/c;l<r.gap&&(r.gap=l,r.nx=o/c,r.nz=s/c)}let a=t>p.z+100||t>p.z-46-2&&R(e,t)<p.y+2?j(e,t):null;return a&&a.gap<r.gap&&(r.gap=a.gap,r.nx=a.nx,r.nz=a.nz),r}function xr(e,t=.13,n=0){let r=e.x,i=e.z;for(let t=0;t<5;t++){let t=br(r,i,n);if(t.gap>=e.r)break;r+=t.nx*(e.r-t.gap),i+=t.nz*(e.r-t.gap)}let a=r-e.x,o=i-e.z,s=Math.hypot(a,o),c=s>t?t/s:1;e.x+=a*c,e.z+=o*c}var Sr=(e,t)=>Math.hypot(e-Et.x,t-Et.z)>36?99:Cn(e,t)-.5,Cr={x:.055,y:.25,z:-.085,sunk:.04},wr={x:-5.6,z:-4.6,turn:-.12},Tr={x:11.6,z:-6.6,turn:.3},Er={x:9.3,z:-1.9,turn:.42},ei={x:-4.6,z:-14.6,turn:.16},ti={x:11.5,z:-14.5,turn:.1},ni=(e,t,n)=>({x:e.x+t*Math.cos(e.turn)+n*Math.sin(e.turn),z:e.z-t*Math.sin(e.turn)+n*Math.cos(e.turn)}),ri={x:I.x+4.3*Math.sin(Cr.y),z:I.z+4.3*Math.cos(Cr.y)},ii=ni(wr,0,.1),ai=ni(wr,0,5),oi=ni(Tr,0,1.25),si=ni(Er,.35,.2),ci=[{...I,r:1.55,tall:3.4},...[-1.35,1.35].flatMap(e=>[-1.3,0,1.3].map(t=>({...ni(wr,e,t),r:.55,tall:2.9}))),{...ni(wr,0,-1.6),r:1.1,tall:2.9},{...ni(Tr,-1.05,0),r:1,tall:3},{...ni(Tr,1.05,0),r:1,tall:3},{...ni(Er,-.6,0),r:.45,tall:1.9},{...ni(Er,.6,0),r:.45,tall:1.9},...[-4,-2.4,-.8,.8,2.4,4].map(e=>({...ni(ei,e,0),r:2.3,tall:4.2})),{...ni(ei,1.2,2.6),r:1.1,tall:2.6},...[-2.6,0,2.6].map(e=>({...ni(ti,e,0),r:1,tall:1.6}))],li=(e,t,n)=>Math.abs(e-I.x)<22&&Math.abs(n-I.z)<22&&ci.some(r=>Math.hypot(e-r.x,n-r.z)<r.r+.15&&t<R(r.x,r.z)+r.tall),ui=e=>{e.x=ee(e.v,e.side).x,e.z=p.z+e.v},di=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),fi={v:31,r:2.25,rest:{side:9.5,v:57}},pi=class{x=0;z=0;v=fi.v;side=.1;r=fi.r;turn=0;tip=0;leant=0;idle=99;state=`stuck`;roll=0;constructor(e=!1){e&&(this.state=`gone`,this.v=fi.rest.v,this.side=fi.rest.side),ui(this)}get wants(){return this.state!==`gone`&&this.state!==`rolls`&&this.leant>.9&&this.idle<1.6}step(e,t,n){if(this.state===`gone`)return null;if(t?(this.leant+=e,this.idle=0):(this.idle+=e)>1.6&&(this.leant=0),this.state===`rolls`){this.roll=Math.min(1,this.roll+e/2.6);let t=1-(1-this.roll)**2,n=this.side+this.v;return this.side=.1+(fi.rest.side-.1)*t,this.v=48+(fi.rest.v-48)*t,this.turn+=Math.abs(this.side+this.v-n)/this.r*.7,this.tip=di(this.tip,0,3,e),ui(this),this.roll>=1&&(this.state=`gone`),null}let r=t&&n>0;if(this.tip=di(this.tip,t?r?.5:.55+.45*Math.sin(this.leant*4.2):0,5,e),!r)return null;let i=this.state,a=(.55+.38*Math.min(4,n))*e;return this.state=`slides`,this.v+=a,this.turn+=a/this.r*.35,this.side=di(this.side,.1,.5,e),ui(this),this.v>48?(this.state=`rolls`,`out`):i===`stuck`?`moves`:null}places(e){let t=e.x-this.x;return[-1.5,1.5,-.75,.75,-2,2,0].filter(e=>Math.abs(e-t)>.98).map(e=>({x:this.x+e,z:this.z-Math.sqrt(Math.max(0,(this.r+.34)**2-e*e))}))}},mi=class{all=[[-12,.9,.84,-13,63],[-8,-1.1,.72,-19,58],[-4.5,.5,.95,-9,67]].map(([e,t,n,r,i])=>{let a={x:0,z:0,v:e,side:t,r:n,turn:e,tip:0,speed:0,hop:0,to:{x:p.x+r,z:p.z+i}};return ui(a),a});leant=0;gone=-1;get rolling(){return this.gone>=0&&this.all.some(e=>e.speed>.2)}step(e,t,n){let r=!1;if(this.gone<0){this.leant=t?this.leant+e:0;for(let n of this.all)n.tip=di(n.tip,n===t?.5+.5*Math.sin(this.leant*6):0,6,e);return n>0&&this.leant>.45&&(this.gone=0,r=!0,this.all.forEach((e,t)=>{e.speed=6.4+t*.9})),r}return this.gone+=e,this.all.forEach((t,n)=>{if(t.speed<=0)return;t.tip=0;let r=t.speed*e;if(t.turn+=r/t.r,t.v<49){t.v+=r;let[,i]=_(Math.min(t.v,46),.5);t.side=di(t.side,(i-t.r-.1)*Math.sin(t.v*.31+n*2.1),2.4,e),ui(t),t.hop=Math.abs(Math.sin(t.v*.42+n))*.5}else{let n=t.to.x-t.x,i=t.to.z-t.z,a=Math.hypot(n,i);t.speed=Math.min(t.speed,Math.max(.5,a*.8)),a<.25?t.speed=0:(t.x+=n/a*r,t.z+=i/a*r),t.hop=di(t.hop,0,2,e)}}),!1}},hi={secs:110,reply:3.5,wave:55},gi={from:15,edge:5,dark:28},_i=(e,t=!1)=>({id:e,met:t}),vi={1:{hi:[`s_hi`,`s_ask`],wave:`s_wave`,bye:`s_bye`,answer:e=>e.alive?_i(`s_stone`,!0):e.ship?_i(`s_see`,!0):e.sky?_i(`s_sky`):_i(`s_ground`)},2:{hi:[`s2_hi`,`s2_ask`],bye:`s2_bye`,answer:(e,t)=>e.alive?_i(`s2_stone`,!0):e.moon?_i(`s2_see`,!0):t.crossed>.5?_i(`s2_late`,!0):_i(`s2_early`)},3:{hi:[`s3_hi`,`s3_ask`],wave:`s_wave`,bye:`s3_bye`,answer:e=>e.ground===`clear`?_i(`s3_flat`,!0):e.ground===`boulders`?_i(`s3_rocks`,!0):_i(`s3_else`)}},yi=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},bi=class{day;state=`waiting`;left=hi.secs;up=[];met=!1;shown=null;said=new Set;age=0;constructor(e=1){this.day=e}get script(){return vi[this.day]??vi[1]}get due(){return this.state===`waiting`&&this.day in vi}open(){return this.state=`open`,this.script.hi}took(e){this.state===`open`&&!this.met&&(this.shown={in:hi.reply,read:e})}get bare(){return(this.met||this.left<=hi.wave)&&!this.up.length&&!this.shown}get moon(){let e=this.age-gi.from,t=gi.edge*2+gi.dark;return this.day===2&&this.state!==`waiting`?yi(0,gi.edge,e)*(1-yi(t-gi.edge,t,e)):0}get crossed(){return Math.min(1,Math.max(0,(this.age-gi.from)/(gi.edge*2+gi.dark)))}step(e,t){if(this.state===`waiting`||(this.age+=e,this.state===`over`))return[];if(this.left=Math.max(0,this.left-e),this.shown){if((this.shown.in-=e)>0||!t)return[];let n=this.shown.read,{id:r,met:i}=this.script.answer(n,this);return this.shown=null,this.up.push(n),i?(this.met=!0,[r,this.script.bye]):this.said.has(r)?[]:(this.said.add(r),[r])}if(this.met)return t&&(this.state=`over`),[];if(this.day===2&&this.crossed>=1&&t)return this.met=!0,[`s2_late`,this.script.bye];let n=this.script.wave;return n&&this.bare&&t&&this.left>15&&!this.said.has(n)?(this.said.add(n),[n]):this.left>0?[]:(this.state=`over`,[`s_fade`])}get ship(){if(this.state!==`open`)return null;let e=1-this.left/hi.secs,t=-.35+1.35*e,n=.24+.5*Math.sin(Math.PI*(.12+.62*e));return{x:Math.cos(t)*Math.cos(n),y:Math.sin(n),z:Math.sin(t)*Math.cos(n)}}};function xi(e){let t=r(e,-.12,1.12),n=t<0?t*95:t>1?(1-t)*95:47*Math.sin(Math.PI*t)**.85,i=2*r(t,0,1)-1,a=Math.sign(i)*.98*Math.abs(i)**1.45,o=n*Math.PI/180;return{x:Math.sin(a)*Math.cos(o),y:Math.sin(o),z:-Math.cos(a)*Math.cos(o),high:n}}var Si={sun:[0,0,0],up:[.023,.041,.084],down:[.006,.009,.016],air:[.017,.036,.07],airK:.0032,top:[.006,.012,.034],low:[.03,.056,.1],halo:[.02,.04,.07],stars:1,exposure:2.3,bloom:.085,shade:[.8,.93,1.22],shine:[1.04,1,.96],rich:1.18,dust:.009,thin:.55,ember:1.7,haze:[.022,.04,.075],frost:1},Ci={sun:[0,0,0],up:[.085,.095,.165],down:[.03,.026,.034],air:[.2,.135,.15],airK:.0016,top:[.02,.026,.07],low:[.34,.2,.185],halo:[.36,.3,.34],stars:.5,exposure:1.75,bloom:.1,shade:[.86,.93,1.18],shine:[1.03,1,.95],rich:1.22,dust:.006,thin:.4,ember:1.4,haze:[.07,.06,.08],frost:1},wi={sun:[5.4,3.35,1.95],up:[.16,.175,.285],down:[.11,.07,.066],air:[.44,.285,.235],airK:.0011,top:[.05,.05,.105],low:[.62,.37,.27],halo:[.5,.62,.85],stars:.12,exposure:1.38,bloom:.11,shade:[.92,.95,1.14],shine:[1.04,1,.94],rich:1.24,dust:.0035,thin:.3,ember:1,haze:[.16,.11,.11],frost:1},Ti={sun:[6.6,4.65,2.95],up:[.3,.255,.26],down:[.215,.125,.085],air:[.8,.56,.41],airK:.0013,top:[.26,.2,.175],low:[.86,.6,.43],halo:[.75,.66,.56],stars:0,exposure:.88,bloom:.09,shade:[.97,.97,1.06],shine:[1.03,1,.96],rich:1.2,dust:.0025,thin:.25,ember:.8,haze:[.12,.085,.065],frost:.34},Ei={sun:[7.3,5.75,4.05],up:[.52,.385,.3],down:[.31,.165,.1],air:[1.08,.76,.52],airK:.0014,top:[.6,.425,.305],low:[1.1,.78,.54],halo:[.62,.5,.38],stars:0,exposure:.64,bloom:.075,shade:[1,.98,1.02],shine:[1.02,1,.97],rich:1.16,dust:.002,thin:.2,ember:.7,haze:[.1,.07,.05],frost:0},ea=[[-.12,Si],[-.05,Ci],[.012,wi],[.16,Ti],[.45,Ei],[.62,Ei],[.88,{sun:[7,4.6,2.55],up:[.36,.285,.255],down:[.25,.135,.085],air:[.9,.6,.395],airK:.0015,top:[.33,.245,.205],low:[.96,.63,.415],halo:[.8,.7,.6],stars:0,exposure:.8,bloom:.09,shade:[.97,.97,1.05],shine:[1.03,1,.95],rich:1.22,dust:.003,thin:.22,ember:.8,haze:[.14,.095,.065],frost:0}],[.985,{sun:[3.1,2.75,2.85],up:[.15,.165,.225],down:[.09,.066,.066],air:[.36,.285,.275],airK:.0015,top:[.075,.07,.105],low:[.44,.325,.285],halo:[.52,.92,1.5],stars:.05,exposure:1.42,bloom:.11,shade:[.9,.96,1.14],shine:[1,1,1],rich:1.18,dust:.004,thin:.3,ember:1.1,haze:[.085,.085,.1],frost:0}],[1.045,{sun:[0,0,0],up:[.06,.08,.14],down:[.018,.02,.03],air:[.085,.105,.155],airK:.0022,top:[.014,.022,.058],low:[.135,.185,.265],halo:[.16,.32,.52],stars:.6,exposure:1.95,bloom:.095,shade:[.84,.94,1.2],shine:[1.02,1,.97],rich:1.18,dust:.007,thin:.45,ember:1.5,haze:[.045,.06,.09],frost:.45}],[1.12,Si]],ta=(e,t,n)=>typeof e==`number`?i(e,t,n):Array.isArray(e)?e.map((e,r)=>i(e,t[r],n)):Object.fromEntries(Object.entries(e).map(([e,r])=>[e,ta(r,t[e],n)])),na={sun:[0,0,0],up:[.09,.094,.155],down:[.034,.027,.034],air:[.12,.092,.12],airK:.0011,top:[.012,.017,.05],low:[.4,.215,.13],halo:[.1,.13,.22],stars:.62,exposure:1.72,bloom:.11,shade:[.86,.92,1.18],shine:[1.03,1,.95],rich:1.22,dust:.004,thin:.4,ember:1.6,haze:[.034,.028,.042],frost:0};function ra(e,t=0){let n=function(e){let t=Math.max(1,ea.findIndex(([t])=>t>=e)),[n,i]=ea[t-1],[a,o]=ea[t],s=r((e-n)/(a-n),0,1);return e>=1.12?Si:ta(i,o,s*s*(3-2*s))}(e);return t>0?ta(n,{...na,frost:n.frost},t):n}var ia=10.6,aa=class{at;clean;melted=0;state=`whole`;constructor(e,t=!1){this.at=e,this.clean=t}move(e){Math.hypot(e.x-this.at.x,e.z-this.at.z)<2.5||(this.at={x:e.x,z:e.z},this.melted=0)}get cost(){return!this.clean&&this.melted>ia?1+Math.floor((this.melted-10)/10):0}take(e){let t=this.cost;return this.melted=this.clean?Math.min(16,this.melted+e):this.melted+e,this.cost&&(this.state=`open`),this.cost-t}rest(e){this.state===`whole`&&(this.melted=Math.max(0,this.melted-10/75*e))}shut(){this.state=`shut`,this.melted=0}night(){this.state!==`open`&&(this.state=`whole`,this.melted=0)}get cut(){return Math.min(1.7,(this.melted/10)**.6)}},oa={melts:1.25,pours:4,follows:5.2,alone:4.2,near:14},sa=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),ca=(e,t)=>({x:L.x+L.nx*e+L.nz*t,z:L.z+L.nz*e-L.nx*t}),la=ca(5.2,.4),ua={x:_n.x+.1,z:_n.z+1.05},da=(()=>{let e=null;return()=>{if(!e){let t=Et.z+10;for(;Cn(Et.x-2,t)<2.4&&t<Et.z+40;)t+=.2;e={x:Et.x-2,z:t}}return e}})(),fa=ci.filter(e=>sa(e,wr)>2.5),pa=(e,t)=>fa.every(n=>{let r=t.x-e.x,i=t.z-e.z,a=Math.max(0,Math.min(1,((n.x-e.x)*r+(n.z-e.z)*i)/(r*r+i*i||1)));return Math.hypot(n.x-e.x-r*a,n.z-e.z-i*a)>n.r+.75}),ma=(e,t)=>({x:e,z:w(e).z-t}),ha=e=>{for(let t=0;t<48;t++){let n=e+(t%2?1:-1)*Math.ceil(t/2)*.5;if([1,2.2,3.4].every(e=>{let t=ma(n,e);return br(t.x,t.z).gap>.7}))return n}return e},ga=[{x:10,z:30},{x:30,z:110},{x:46,z:205},...Array.from({length:32},(e,t)=>ee(-46+t*3)),{x:p.x+2,z:p.z+52},{x:M.x-27,z:p.z+84},{x:M.x-22,z:p.z+112}],_a=M.x-18.7,va={ring:[{x:-90,z:30},{x:-140,z:74},la,ua],wall:[{x:-96,z:24},{x:-127,z:14}],shelf:[...ga,ma(_a,5),ma(_a,1)],sniff:[{x:-90,z:30},{x:-140,z:74},...[0,1,2,3].flatMap(()=>[{x:-152,z:82},{x:-170,z:76},{x:-186,z:84},{x:-170,z:79}])]},ya=class{x=ii.x;z=ii.z;heading=wr.turn+Math.PI;mode=`parked`;by=`wren`;load=0;down=0;blocked=!1;finished=!1;hole;sniffs=!1;way=[];back=[];ring;shelf;pit=new aa({x:Et.x,z:Et.z});constructor(e,t){this.ring=this.hole=e,this.shelf=t}get out(){return this.mode!==`parked`}get tip(){return{x:this.x-Math.sin(this.heading)*.78,z:this.z-Math.cos(this.heading)*.78}}get melting(){return this.mode===`works`&&!this.way.length&&this.down>=1}get atIce(){return this.near!==null}get near(){return sa(this,_n)<11?this.ring:this.z>p.z+100&&w(this.x).z-this.z<11?this.shelf:null}start(e){this.mode=`follows`,this.by=`wren`,this.finished=!1,this.way=[ai,{...e}]}send(e){let t=[ai,...va[e],...e===`wall`?[da()]:[]];e===`shelf`&&this.shelf.move(w(_a)),this.hole=e===`wall`?this.pit:e===`shelf`?this.shelf:this.ring,this.sniffs=e===`sniff`,this.mode=`works`,this.by=`earth`,this.finished=!1,this.way=[...t],this.back=[...t].reverse().slice(1).concat(ii)}work(){let e=this.near;if(e){if(this.mode=`works`,this.hole=e,e.clean){let t=ha(this.x);e.move(w(t)),this.way=[ma(t,3.4),ma(t,1)]}else this.way=sa(this,_n)>5?[la,ua]:[ua]}}stop(e){this.mode=`follows`,this.way=this.hole.clean?[ma(this.x+1.6,4),{...e}]:sa(this,_n)<4?[ca(4.2,-.4),{...e}]:[{...e}]}step(e,t,n,r){if(this.blocked=!1,this.mode===`parked`)return 0;if(this.mode===`works`){if(this.by===`wren`&&sa(this,t)>16)return this.stop(t),0;if(this.way.length)return this.go(e,t,oa.alone,!0),0;if(this.sniffs)return this.sniffs=!1,this.finished=!0,this.mode=`home`,this.way=[...this.back],0;if(this.down<1)return this.down=Math.min(1,this.down+e/(this.by===`wren`?2.4:7)),0;let i=oa.melts*e;return this.load+=i,r(this.hole,i),this.by===`earth`&&this.load>=n&&(this.finished=!0,this.mode=`home`,this.way=[...this.back]),0}if(this.down>0)return this.down=Math.max(0,this.down-e/1.6),0;if(this.mode===`home`){if(this.way.length)return this.go(e,t,oa.alone,!0),0;let n=Math.min(this.load,oa.pours*e);return this.load-=n,this.load<=0&&(this.mode=`parked`),n}let i=this.way.at(-1);(!i||sa(i,t)>.8)&&this.way.push({x:t.x,z:t.z});for(let e=this.way.length-1;e>0;e--)if(sa(this.way[e],this)<1.2){this.way.splice(0,e);break}if(this.load>.5&&sa(this,wr)<oa.near&&pa(this,ai))return this.mode=`home`,this.way=[ai,ii],0;let a=sa(this,t);return a>3&&this.go(e,t,Math.min(oa.follows,(a-2.6)*2),!1),0}go(e,t,n,r){let i=this.way[0],a=this.way.length===1&&this.mode!==`follows`,o=sa(this,i);if(o<(a?.14:1.3)){this.way.shift();return}let s=lt(Math.atan2(-(i.x-this.x),-(i.z-this.z))-this.heading),c=a&&o<4;this.heading+=Math.max(-1,Math.min(1,s/(1.6*e)))*1.6*e;let l=t.x-this.x,u=t.z-this.z,d=-Math.sin(this.heading)*l-Math.cos(this.heading)*u,f=Math.abs(l*Math.cos(this.heading)-u*Math.sin(this.heading));if(r&&d>0&&d<2.4&&f<1.2){this.blocked=!0;return}let p=(c?Math.max(.5,Math.min(n,o*1.1)):n)*Math.max(0,Math.cos(s))**3;if(a&&o<.6){let t=Math.min(1,p*e/o);this.x+=(i.x-this.x)*t,this.z+=(i.z-this.z)*t}else this.x-=Math.sin(this.heading)*p*e,this.z-=Math.cos(this.heading)*p*e}},ba={quiet:1.15,most:12,stones:5},xa=class{taps=[];now=0;plan=[];given=!1;tap(){this.plan.length&&(this.plan=[],this.taps=[]),this.taps.push(this.now),this.taps.length>ba.most&&this.taps.shift()}clear(){this.taps=[],this.plan=[],this.given=!1}step(e,t){if(this.now+=e,this.taps.length&&this.now-this.taps.at(-1)>ba.quiet){let e=this.taps[0],n=this.taps.map(t=>t-e),r=n.at(-1)+.75,i=t.slice(0,ba.stones);if(this.taps=[],n.length<2)this.plan=t.map((e,t)=>({at:this.now+t*.11,id:e}));else{i.forEach((e,t)=>{for(let i of n)this.plan.push({at:this.now+t*r+i,id:e})});for(let e of t)for(let t of n)this.plan.push({at:this.now+i.length*r+t+e%5*.012,id:e});i.length&&(this.given=!0)}}let n=this.plan.filter(e=>e.at<=this.now).map(e=>e.id);return n.length&&(this.plan=this.plan.filter(e=>e.at>this.now)),n}},Sa=.36,Ca=.46,wa=e=>({open:0,push:0,strain:0,tired:0,joy:0,shake:0,blink:0,walk:0,roll:0,time:e,aim:{x:0,y:0,z:1}}),Ta=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),Ea=e=>Math.atan2(Math.sin(e),Math.cos(e)),eo=new Set([1,5]),to=e=>e>0&&!eo.has(e),no=[..._t,...[[-34,1.7],[-23,-1.6],[-15,1.5],[-1,-1.7],[9,1.6],[19,-1.6],[27.2,1.75]].map(([e,t])=>{let n=ee(e,t);return[n.x,n.z]}),[-62,-58],[104,62],[-96,128],[-206,-18],[40,126],[-118,-96],[22,372]].map(([e,t])=>({x:e,z:t})),ro=vn.length+1,io=e=>{let t=e*2.4,n=1.5*Math.sqrt(e-ro+2),r=vn[8];return{x:r.x+Math.sin(t)*n-1,z:r.z+Math.abs(Math.cos(t))*n+1.6}};function ao(e){e.slept=!1,e.nest=io(e.id),e.lit=!1,e.sun=-5.5}function oo(e){return[e,...vn,...no].map((e,t)=>({id:t,small:t===0,r:t?.27+(eo.has(t)?.04:.17)*l(t,1,301)**1.6:.25,quirk:l(t,2,301),x:e.x,y:R(e.x,e.z),z:e.z,vx:0,vy:0,vz:0,facing:l(t,3,301)*6.28,pose:wa(l(t,4,301)*40),nest:e,lit:!1,sun:0,cold:t<ro?0:1,chill:t<ro?0:1,out:!1,keen:0,seated:!1,hopIn:0,whim:t,mood:t%5,bright:0,reply:0,nod:0,wag:0,fond:!1,below:t<ro&&to(t),shy:0,slept:t>=ro,pushes:!1}))}var so=e=>!e.out&&!e.below&&e.cold<.5;function co(e,t,n,r){let i=Math.hypot(t.x,t.z)||1,a=t.x/i,o=t.z/i,s=e.x-n,c=e.z-r,l=s*a+c*o,u=Math.abs(s*o-c*a),d=.15+Math.max(0,l)*t.y/i;return l>-.35&&u<.62&&d<1.5}var lo=(e,t,n)=>{let r=Ea(e-t);return t+(r<0?-1:1)*(n+Math.abs(r)*(1-n/Math.PI))},uo=e=>e.r*1.2;function fo(e,t){let n=br(e.x,e.z),r=n.gap-uo(e),i=-(t.x*n.nx+t.z*n.nz);if(r>1.2||i<=0)return;let a=Math.min(1,Math.max(0,1-r/1.2)),o=Math.sign(-t.x*n.nz+t.z*n.nx)||(e.id%2?1:-1);t.x+=n.nx*i*a-n.nz*o*i*a,t.z+=n.nz*i*a+n.nx*o*i*a}var po=e=>e.small?1.05:2.5+e.id*5%7*.42;function mo(e,t,n,r){for(let t of e)t.slept&&t.reply>0&&(t.reply-=n)<=0&&(t.bright=1,r({kind:`answer`,id:t.id,faint:!0}));let i=e.filter(e=>!e.below&&!(e.slept&&Math.hypot(e.x-t.wren.x,e.z-t.wren.z)>30)),{wren:a}=t,o=Math.hypot(a.vx,a.vz),s=t.sun.y>.004&&!t.dark,c=Math.hypot(t.sun.x,t.sun.z)||1;for(let e of i){e.pose.time+=n,(Math.floor(t.time*60)+e.id*3)%7==0&&(e.lit=s&&e.sun>=0&&ur(e.x,e.y+e.r,e.z,t.sun)&&!(e.small&&co(a,t.sun,e.x,e.z))),e.sun=e.sun<0?Math.min(0,e.sun+n):e.lit?e.sun+n:0,e.cold=Ta(e.cold,e.chill,e.chill>e.cold?1.5:.9,n),e.keen=Math.max(0,e.keen-n),e.bright=Ta(e.bright,0,3,n),e.nod=Math.max(0,e.nod-n),e.wag=Math.max(0,e.wag-n),e.shy=Math.max(0,e.shy-n),e.reply>0&&(e.reply-=n)<=0&&so(e)&&(e.bright=1,e.hopIn=.01,r({kind:`answer`,id:e.id}));let i=so(e),l=e.lit&&e.sun>(e.small?.55:.15+1.5*(e.quirk*7.3%1)**2),u=Math.hypot(a.x-e.x,a.z-e.z),d=e.x,f=e.z,m=0,h=0;e.fond=!1;let g=t.shove?.get(e.id),_=t.against;if(e.pushes=!!g&&(Math.hypot(g.x-e.x,g.z-e.z)<.4||!!_&&e.z<_.z-.2&&Math.hypot(_.x-e.x,_.z-e.z)<_.r+uo(e)+.3),i&&!l){if(g&&e.pushes&&_)d=_.x,f=_.z,m=1.6;else if(g)d=g.x,f=g.z,m=3.4;else if(t.errand===e.id)d=gn.x,f=gn.z,m=4.2,Math.hypot(d-e.x,f-e.z)<uo(e)+.6&&r({kind:`knock`,id:e.id});else if(e.small||e.keen>0&&!e.shy){let n=po(e);if(e.small&&s&&!e.seated&&!ho(a,t)){let e=Math.max(.95,Math.min(1.7,.85*c/t.sun.y));d=a.x-t.sun.x/c*e+a.vx*.12,f=a.z-t.sun.z/c*e+a.vz*.12,m=9,h=1}else{let i=u||1,c=Math.min(1,o/3),l=u<6.5&&o<2&&Math.abs(Ea(Math.atan2(e.x-a.x,e.z-a.z)-t.look))<.5;if(e.seated&&(t.tug||u>n+(e.small?1.6:4)||l)&&(e.seated=!1),!e.seated&&!t.tug&&u<n+.3&&o<2&&!l&&(e.seated=!0,r({kind:`settled`,id:e.id})),!e.seated){let r=a.heading+(e.quirk-.5)*2.4+Math.sin(t.time*(.7+e.quirk)+e.id*2.4)*.2,o=(e.x-a.x)/i*(1-c)+Math.sin(r)*c,s=(e.z-a.z)/i*(1-c)+Math.cos(r)*c,l=lo(Math.atan2(o,s),t.look,1.2);if(d=a.x+Math.sin(l)*n+a.vx*.25,f=a.z+Math.cos(l)*n+a.vz*.25,m=e.small?9:7.4+e.quirk,h=c,t.tug){let n=6.5*Math.max(0,Math.sin(t.time*.8+e.quirk))**.6;d+=t.tug.x*n,f+=t.tug.z*n}}e.small&&s&&e.seated&&!ho(a,t)&&(e.seated=!1)}}else if(!(e.shy>0)){if(t.kettle&&Math.hypot(t.kettle.x-e.x,t.kettle.z-e.z)<26){e.fond=!0;let n=e.id*2.399,r=1.35+e.id*3%5*.34;d=t.kettle.x+Math.sin(n)*r,f=t.kettle.z+Math.cos(n)*r,m=2.6}else d=e.nest.x,f=e.nest.z,m=Math.hypot(d-e.x,f-e.z)>30?8:2.4}}if(m){let t=e.z-p.z,n=f-p.z;if(Math.abs(n-t)>4&&Math.min(t,n)<46&&Math.max(t,n)>-46&&Math.abs(e.x-p.x)<60){let e=ee(Math.max(-46,Math.min(46,t+Math.sign(n-t)*4)));d=e.x,f=e.z}}let v=d-e.x,y=f-e.z,b=Math.hypot(v,y),x=b<.22?0:Math.min(m,b*3.2),S=e.y<=R(e.x,e.z)+.03,C=b?v/b*x+a.vx*h*.7:0,w=b?y/b*x+a.vz*h*.7:0;m||(C=w=0);let T=Math.hypot(C,w);if(T>m&&T&&(C*=m/T,w*=m/T),m&&!(g&&(b<1.2||e.pushes))){let t={x:C,z:w};fo(e,t),C=t.x,w=t.z}if(S){let t=1-Math.exp(-(m?6:5)*n);e.vx+=(C-e.vx)*t,e.vz+=(w-e.vz)*t,Tn(e.x+e.vx*.3,e.z+e.vz*.3)>.3&&(e.vx=e.vz=0)}e.hopIn>0&&(e.hopIn-=n)<=0&&S&&i&&(e.vy=1.5+e.quirk),e.x+=e.vx*n,e.z+=e.vz*n}for(let e of i){let r={x:e.x-e.vx*n,z:e.z-e.vz*n};for(let t of i)t.id>e.id&&_o(e,t,(uo(e)+uo(t))*1.03);let o=e.x-a.x,s=e.z-a.z,c=Math.hypot(o,s),l=uo(e)+.62;c<l&&c>.001&&Math.abs(e.y-a.y)<1&&(e.x+=o/c*(l-c),e.z+=s/c*(l-c));{let t={x:e.x,z:e.z,r:uo(e)};xr(t),e.x=t.x,e.z=t.z;let n=br(t.x,t.z).gap-t.r;n<-.03&&br(r.x,r.z).gap-t.r>n&&(e.x=r.x,e.z=r.z,e.vx=e.vz=0)}let u=R(e.x,e.z);e.vy-=3.71*n,e.y+=e.vy*n,(e.y<=u||e.y-u<.1&&e.vy<.3)&&(e.y=u,e.vy=0),vo(e,t,n)}}var ho=(e,t)=>{let n=Math.floor(t.time*5);return(go.k!==n||go.x!==t.sun.x)&&(go={k:n,x:t.sun.x,v:!ur(e.x,e.y+1,e.z,t.sun)}),go.v},go={k:-1,x:0,v:!1};function _o(e,t,n){let r=e.x-t.x,i=e.z-t.z,a=Math.hypot(r,i);if(a<n&&a>1e-4&&Math.abs(e.y-t.y)<1){let o=(n-a)/a*.4;e.out||(e.x+=r*o,e.z+=i*o),t.out||(t.x-=r*o,t.z-=i*o)}}function vo(e,t,n){let r=e.pose,i=Math.hypot(e.vx,e.vz),a=so(e),o=i>(r.open===0?1.1:2.1),s=i<.45,c=Math.hypot(t.wren.x-e.x,t.wren.z-e.z);(e.whim-=n)<0&&(e.mood=(e.mood+1+Math.floor(e.quirk*7))%5,e.whim=2+4*((Math.sin(r.time*7+e.quirk*50)+1)/2));let l=!a||e.lit||o||c>34?0:c>15?e.mood<2?Sa:0:e.small||e.keen>0&&!e.shy||t.dark||e.bright>.2?1:e.mood===3?Sa:1;r.roll=o?Ea(r.roll+i/(e.r*1.2)*n):Ta(r.roll,0,10,n),r.open=r.open>l?Math.max(l,r.open-n*3.2):o||Math.abs(r.roll)>.5?r.open:Math.min(l,r.open+n*1.5);let u=Math.atan2(t.wren.x-e.x,t.wren.z-e.z),d=s?u:Math.atan2(e.vx,e.vz);a&&!e.lit&&(e.facing+=Ea(d-e.facing)*(1-Math.exp(-(s?3:6)*n))),r.walk=Ta(r.walk,o?0:Math.min(1,i/1.1),8,n),r.joy=Ta(r.joy,s&&a&&(e.mood===2||e.bright>.3)?.7:0,5,n),r.shake=Ta(r.shake,s&&a&&e.mood===4&&e.whim<.7?1:0,12,n),r.tired=Ta(r.tired,+(e.cold>.15),3,n),r.blink=+(Math.sin(r.time*1.3+e.quirk*30)>.985),r.push=Ta(r.push,+!!e.pushes,5,n),r.strain=Ta(r.strain,+!!e.pushes,5,n);let f=Ea(u-e.facing);r.aim.x=Ta(r.aim.x,Math.max(-1,Math.min(1,f))+(e.wag>0?Math.sin(e.wag*13):0),e.wag>0?16:5,n),r.aim.y=Ta(r.aim.y,.25+(e.nod>0?Math.sin(e.nod*11)*.9:0),e.nod>0?16:5,n)}var yo={take:.9,plug:1.6,warm:1.1,dish:1.1,start:1.1,work:.5,stop:.35},bo=1.7,xo={height:R,slope:or,grip:(e,t)=>1-.3*En(e,t)},So={first:400,day:560,dusk:34,night:140},Co={melts:1.5,pours:6,cell:5,most:20},wo={tap:17,full:70},To=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),z=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Eo={ring:1.7,marks:5.5},es={...I,up:4.6,name:`Base`},ts={x:168,z:-30,up:2,name:`The rim`},ns={x:Tt.x,z:Tt.z,up:Tt.tall+3,name:`Black rock`},rs={...vn[0],up:2.5,name:`Behind the rock`},is={...Er,up:2.6,name:`Tool rack`},as={...Tr,up:3.6,name:`Tank`},os={...wr,up:3.6,name:`Garage`},ss={x:44,z:-150,up:3,name:`Black sand`},cs={x:gt.x,z:gt.z,up:2.6,name:`The round thing`},ls={x:mt.x,z:mt.z,up:2,name:`Where Plover stood`},us={...ee(-46),up:5,name:`The canyon`},ds={...ee(46),up:4,name:`The far end`},fs={x:p.x,z:w(p.x).z,up:6,name:`Ice`},ps={...M,up:2,name:`The rings`},ms=[{day:1,id:`drive`,lines:[`drive1`,`heater`],when:e=>e.phase===`day`&&(z(e.wren,ts)>22||e.since>15)},{day:1,id:`way`,lines:[`way1`,`way2`],when:e=>e.phase===`day`&&(e.tip&&e.since>20||e.wren.x<-30||e.since>70)},{day:1,id:`rock`,lines:[`rock1`,`rock2`,`rock3`],when:e=>e.phase===`day`&&z(e.wren,Tt)<100},{day:1,id:`thin`,lines:[`thin`],when:e=>e.phase===`day`&&e.seen.ice&&z(e.wren,_n)<16},{day:1,id:`home`,lines:[`home`,`eve`],when:e=>e.phase===`dusk`&&e.since>1.5},{day:2,id:`plover`,lines:[`plover1`,`plover2`],when:e=>e.phase===`day`&&e.answered},{day:2,id:`shield`,lines:[`shield`],when:e=>e.phase===`day`&&e.told.has(`plover`)&&En(e.wren.x,e.wren.z)>.5},{day:2,id:`eve`,lines:[`eve2`],when:e=>e.phase===`dusk`&&e.since>1.5},{day:3,id:`shelf`,lines:e=>ge(e.known),when:e=>e.phase===`day`&&e.answered},{day:3,id:`blob`,lines:[`blob`],when:e=>e.phase===`day`&&!e.block.wants&&e.block.state===`stuck`&&D(e.wren.x,e.wren.z)},{day:3,id:`clean`,lines:[`clean`],when:e=>e.phase===`day`&&e.wren.z>p.z+60},{day:3,id:`eve`,lines:[`eve3`],when:e=>e.phase===`dusk`&&e.since>1.5}],hs=class{phase=`asleep`;step_=`aim`;time=0;since=0;t=-.12;day=1;wren;stones;cells=1;events=[];lying=1;sunk=0;spin=0;refuse=0;calling=0;called=!1;tip=!1;carried=0;tank=0;dusty=!1;muddy=!1;hole=new aa(_n);clear=new aa(w(p.x),!0);kettle=new ya(this.hole,this.clear);whites=new Set;drawn=!1;use=null;using=0;lack=null;latch=!1;call=new bi;block=new pi;loose=null;rhythm=new xa;rang=-9;sandy=0;met=!1;jet=0;jolted=-99;dimmed=null;errand=null;greeted=!1;knocks=0;heat=1;pictures=[];count=0;picked=[];sent=null;known=se;reply=[];answered=!1;signal=null;feeling=null;line=null;queue=[];gap=0;told=new Set;quiet=0;last=[];said=new Set;seen={ice:!1,ring:!1,rock:!1,hole:!1};fade=0;jump=null;lost=0;seed;look=0;leaning=null;asks=new N;settled=!1;leave=null;constructor(e=1,t){this.seed=e,this.wren=dt(wt.x,wt.z,1.45,xo),this.stones=oo({x:wt.x+7.5,z:wt.z+3}),t&&this.begin(t)}dawn(){this.settle();let e=this.sent??{sent:!1,pictures:[],water:this.tank,clean:!this.dusty,live:this.call.up,sniffed:this.goes===`sniff`,out:!this.told.has(`in`)&&z(this.wren,I)>100,rang:this.call.bare},t=le(this.known,e),n=this.day+1,r=e=>this.stones.filter(e).map(e=>e.id),i=this.hole.state===`open`,a=i?this.stones[[...this.whites][0]??1]:null;return a&&(a.out=!0,this.lost++,this.events.push({kind:`lost`,id:a.id})),{day:n,known:t,say:he(n,this.known,t,e,this.said),said:[...this.said],woken:r(e=>e.id>=ro&&!e.slept),white:r(e=>e.id<ro&&e.chill>.5&&!e.out||e.id>=ro&&!e.slept&&e.chill>.5&&!e.out),out:r(e=>e.out),lost:this.lost,tip:this.tip,tank:n>2?0:this.tank,dusty:n>2?!1:this.dusty,carried:this.carried,muddy:this.muddy,cells:this.cells,open:i?this.hole.melted:0,block:this.block.state===`gone`||this.block.state===`rolls`,pictures:this.pictures.filter(e=>!this.sent||!this.picked.includes(e.n)),count:this.count,seen:{...this.seen}}}begin(e){this.day=e.day,this.phase=`day`,this.step_=`aim`,this.since=0,this.t=-.03,this.lying=0,this.cells=Math.max(2,e.cells??this.cells),this.known=e.known,this.reply=e.say,this.answered=!1,this.said.clear();for(let t of e.said)this.said.add(t);this.told.clear(),this.queue.length=this.last.length=0,this.line=null,this.sent=null,this.picked=[],this.signal=null,this.feeling=null,this.tip=e.tip,this.tank=e.tank,this.dusty=e.dusty,this.carried=e.carried??0,this.muddy=e.muddy??!1,this.pictures=[...e.pictures],this.count=e.count,this.seen={...e.seen},this.greeted=e.seen.ring,this.lost=e.lost,this.errand=null,this.dimmed=null,this.jolted=-99,this.leave=null,this.sandy=0,this.met=!1,this.call=new bi(e.day),this.block=new pi(e.block),this.loose=null,this.leaning=null,this.rhythm.clear(),this.hole=new aa(_n),this.whites.clear(),e.open&&(this.hole.state=`open`,this.hole.melted=e.open),this.clear=new aa(w(p.x),!0),this.kettle=new ya(this.hole,this.clear),this.asks=new N,this.settled=!1;let t=this.wren;t.x=ri.x+2.2,t.z=ri.z+1.5,t.y=R(t.x,t.z),t.vx=t.vz=t.vy=0,t.heading=1.7,this.stones=oo({x:t.x+1.1,z:t.z+.5});for(let t of this.stones)t.id?(e.woken.includes(t.id)&&(ao(t),t.cold=t.chill=0,t.x=t.nest.x,t.z=t.nest.z,t.y=R(t.x,t.z),t.below=!0),e.white.includes(t.id)&&(t.cold=t.chill=1),e.out.includes(t.id)&&(t.out=!0,t.below=!1,t.cold=t.chill=1)):t.keen=9999;this.events.push({kind:`phase`,to:`day`},{kind:`dawn`,saved:e})}get want(){return Math.max(0,40-this.tank)}get long(){return this.day===1?So.first:So.day}get moon(){return this.phase===`day`?this.call.moon:0}get goes(){return this.day>1&&this.day<4?ue(this.known):null}get live(){return this.call.state===`open`}get sun(){return xi(this.t)}get dark(){return this.t<-.004||this.t>1.004||this.moon>.6}go(e){e===`report`&&this.day>1&&this.hangUp(),this.phase=e,this.since=0,this.events.push({kind:`phase`,to:e})}hangUp(){this.live&&(this.call.state=`over`)}to(e){this.step_=e,this.since=0,this.events.push({kind:`step`,to:e})}say(...e){this.queue.push(...e)}get talking(){return!!this.line||this.queue.length>0}once(e){return!this.told.has(e)&&(this.told.add(e),!0)}cutTo(e){this.jump||=e}step(e,t){this.time+=t,this.since+=t,this.look=e.yaw;let n=this.wren,r=this.phase;if(this.jump){if(this.fade=Math.min(1,this.fade+t/.7),this.fade>=1){let e=this.jump;this.jump=null,e()}}else this.fade=Math.max(0,this.fade-t/1.2);this.signal&&(this.signal.age+=t)>Eo.marks&&(this.signal=null),this.clock(t),this.play(),this.listen(t);let i=this.jump!==null||r===`asleep`||r===`report`||r===`done`?{...e,x:0,y:0,hop:!1,slide:!1}:e;if(this.lying=To(this.lying,+(r===`asleep`),3.2,t),this.move(i,t),this.shoves(t),this.chirps(e,t),this.hands(r===`done`?{...e,use:!1}:e,t),this.feels(t),(this.phase===`day`||this.phase===`dusk`&&this.day>1&&this.live)&&this.calls(t),this.phase===`day`&&!this.greeted&&z(n,gn)<19&&Math.abs(n.x-L.x)<15&&n.z>L.z+1){this.greeted=!0,this.seen.ring=!0;let e=this.stones.filter(e=>!e.small&&!e.below);e.forEach((e,t)=>{e.keen=14+e.quirk*6,e.reply=.5+t*.4}),this.errand=e.reduce((e,t)=>z(e,gn)+(e.lit?40:0)<z(t,gn)+(t.lit?40:0)?e:t).id}let a=this.asks.step(this,t);a&&this.events.push({kind:`note`,note:a});let o=this.around();mo(this.stones,o,t,e=>this.hear(e)),this.apart(),this.holes(t),this.boil(t),this.clear.rest(t*+!this.kettle.melting),this.beats(t),this.drawn||this.hole.rest(t),this.drawn=!1,!this.seen.rock&&z(n,Tt)<72&&(this.seen.rock=!0),!this.seen.hole&&z(n,gn)<7&&(this.seen.hole=!0),!this.seen.ice&&z(n,L)<13&&lr({x:n.x,y:n.y+1.5,z:n.z},{x:L.x+L.nx*.7,y:R(L.x,L.z)+.7,z:L.z+L.nz*.7},.3)&&(this.seen.ice=!0)}apart(){for(let e of[this.block,...this.loose?.all??[]])for(let t of this.stones){if(t.below)continue;let n=t.x-e.x,r=t.z-e.z,i=Math.hypot(n,r),a=e.r+uo(t);if(i>=a||i<.001)continue;let o=Math.min(.2,a-i);t.x+=n/i*o,t.z+=r/i*o}}around(){return{wren:this.wren,sun:this.sun,dark:this.dark,time:this.time,kettle:this.kettle.down>.2?this.kettle.tip:null,errand:this.errand,look:this.look,shove:this.helpers(),against:this.block,tug:this.tug()}}hear(e){e.kind===`knock`?(this.errand=null,this.jolt()):this.events.push(e)}clock(e){let t=this.wren;switch(this.phase){case`asleep`:{let e=this.stones[0];this.called&&this.since>1.4&&(e.keen=99,z(e,t)<1.35&&!this.once(`near`)?this.since>this.quiet+2.6&&this.cells<2?(this.cells=2,this.events.push({kind:`leans`},{kind:`cell`}),this.quiet=this.since):this.cells>=2&&this.since>this.quiet+1.5&&(this.events.push({kind:`up`}),this.go(`dark`)):z(e,t)<1.35&&(this.quiet=this.since));break}case`dark`:{let e=Math.max(0,Math.min(1,(R(t.x,t.z)-R(wt.x,wt.z))/3.2)),n=Math.max(0,Math.min(1,z(t,wt)/22));this.t=Math.max(this.t,-.105+.083*Math.min(1,.3*e+.7*n)),n>=1&&this.go(`rise`);break}case`rise`:this.t+=e*(this.t<.012?.0042:1/So.first),this.t>.008&&this.once(`title`)&&this.events.push({kind:`title`}),this.t>.02&&(this.go(`day`),this.say(`dawn1`,`dawn2`));break;case`day`:this.t+=e*(this.t<.012&&this.day>1?.005:1/this.long),this.day>1&&(this.since>3&&this.once(`reply`)&&this.say(...this.reply),this.told.has(`reply`)&&!this.talking&&(this.answered=!0)),En(t.x,t.z)>.5&&(this.sandy+=e),this.day===2&&z(t,gt)<20&&(this.met=!0),this.t>=1&&this.go(`dusk`),this.after();break;case`dusk`:this.t=Math.min(1.12,this.t+e*.12/So.dusk),z(t,I)<30&&this.told.add(`in`),this.drain(e);break;case`report`:this.t=Math.min(1.12,this.t+e*.12/So.dusk),this.report();break;case`night`:this.t=1.12,this.drain(e),this.since>So.night&&this.sleep()}if((this.phase===`day`||this.phase===`rise`)&&this.cells<5&&this.t>.02){let t=Math.floor(this.cells);this.cells=Math.min(5,this.cells+e/30),Math.floor(this.cells)>t&&this.events.push({kind:`cell`})}}drain(e){if(this.phase===`dusk`)return;let t=this.stones.filter(e=>so(e)&&z(e,this.wren)<9).length;this.cells=Math.max(.2,this.cells-e/40/(1+t*.16)),this.cells<=.21&&this.sleep()}sleep(){this.cutTo(()=>{let e=this.dawn();e.day>4?this.go(`done`):this.begin(e)})}play(){if(this.talking||this.jump||this.live)return;let e=ms.find(e=>e.day===this.day&&!this.told.has(e.id)&&e.when(this));e&&this.once(e.id)&&this.say(...typeof e.lines==`function`?e.lines(this):e.lines)}listen(e){if(this.line){(this.line.left-=e)<=0&&(this.line.id===`s_fade`&&this.events.push({kind:`static`}),this.line=null,this.gap=.55);return}if((this.gap-=e)>0||!this.queue.length)return;let t=this.queue.shift(),n=ye(t);this.line={id:t,left:n,whole:n},this.last.push(t),this.said.add(t),this.events.push({kind:`line`,id:t});let r=_e[t];r&&(this.feeling={is:r,age:0},this.told.delete(`copied`))}again(){let e=this.last.at(-1);e&&!this.talking&&this.queue.push(e)}wedged=0;move(e,t){let n=this.wren;if(this.phase===`asleep`){n.vx=n.vz=0;return}let r=n.x,i=n.z,o=n.grounded,s={vx:n.vx,vz:n.vz,vy:Math.min(0,Math.max(-6,n.vy))};if(n.grounded||n.air<.16&&n.y-R(r,i)<.3){let t=or(r,i);if(Math.hypot(t.x,t.z)>bo){let a=br(r,i);a.gap>.9||a.nx*t.x+a.nz*t.z<0?(n.squat=0,e={...e,hop:!1}):this.wedged>1&&(e={...e,hop:n.squat<.4})}}if(pt(n,e,t,xo),o&&n.grounded){let e=R(r,i);e-n.y>bo*Math.hypot(n.x-r,n.z-i)+.02&&(Object.assign(n,s),n.grounded=!1,n.y=Math.max(n.y,e+n.vy*t),n.air=.2)}let c=Tn(r,i),l=1-a(.3,.9,c);n.hopped&&l<1&&(n.vy*=l,n.hopped*=l,n.hopped||(n.grounded=!0)),n.hopped&&this.events.push({kind:`hop`,hard:n.hopped}),n.landed>1.2&&this.events.push({kind:`land`,hard:n.landed});let u=n.x-r,d=n.z-i,f=Math.hypot(e.x,e.y)>.3,m=n.grounded,h=i>p.z+46?M:I,g=1;if(this.sunk=To(this.sunk,m?c:0,4,t),c>.01&&m){let e=u*(h.x-r)+d*(h.z-i)<=0&&Tn(r+u*20,i+d*20)>=c,n=e?(1-c)**1.6:1-.45*c;e||(g=n),u*=n,d*=n,this.spin=To(this.spin,f&&e?c:0,5,t)}else this.spin=To(this.spin,0,5,t);let _=Sr(r,i),v=!1;if(_<3.4){let e=.2,t=(Sr(r+e,i)-Sr(r-e,i))/(2*e),a=(Sr(r,i+e)-Sr(r,i-e))/(2*e),o=Math.hypot(t,a)||1,s=(u*t+d*a)/o;if(s<0){let e=Math.min(1,Math.max(0,(3.4-_)/1.9));u-=t/o*s*e,d-=a/o*s*e,(v=f&&e>.75&&Math.hypot(u,d)<Math.hypot(n.x-r,n.z-i)*.5)&&(n.vx*=.8,n.vz*=.8)}_<.7&&(u+=t/o*Math.min(.13,.7-_),d+=a/o*Math.min(.13,.7-_))}let y=this.refuse;this.refuse=v?this.refuse+t:To(this.refuse,0,4,t),y<.7&&this.refuse>=.7&&this.events.push({kind:`refuse`});let b={x:r+u,z:i+d,r:this.wedged>1&&!D(r,i)?.6:.72},x=or(b.x,b.z),S=m||Math.hypot(x.x,x.z)>.7?0:Math.max(0,n.y-R(b.x,b.z)),C=br(b.x,b.z,S);xr(b,C.gap<0||!m&&u*C.nx+d*C.nz>0?.05:.13,S);for(let e of[...ci,{x:this.kettle.x,z:this.kettle.z,r:.8},gt]){let t=b.x-e.x,n=b.z-e.z,r=Math.hypot(t,n),i=e.r+b.r;if(r<i&&r>.001){let e=Math.min(.13,i-r);b.x+=t/r*e,b.z+=n/r*e}}{let e=b.x-gn.x,t=b.z-gn.z,n=Math.hypot(e,t),r=1.12;n<r&&n>.001&&(this.phase!==`dark`&&this.time-this.jolted>5&&this.jolt(),b.x+=e/n*Math.min(.13,r-n),b.z+=t/n*Math.min(.13,r-n))}this.leaning=null;let w=e.yaw+Math.atan2(-e.x,e.y);f&&this.wedged>1&&this.heave(w,t);for(let e of this.boulders()){let t=b.x-e.x,n=b.z-e.z,r=Math.hypot(t,n),i=e.r+b.r;if(r>=i+.12||r<.001)continue;let a=(Math.sin(w)*t+Math.cos(w)*n)/r;if(r<i){let e=Math.min(.13,i-r);if(b.x+=t/r*e,b.z+=n/r*e,f&&a>.9){let e=(u*n-d*t)/r;b.x-=e*n/r,b.z+=e*t/r}}f&&a>.5&&(this.leaning=e)}Math.hypot(n.x-gt.x,n.z-gt.z)<gt.r+.8&&Math.hypot(n.vx,n.vz)>.8&&this.time-this.rang>1.2&&(this.rang=this.time,this.events.push({kind:`clang`}));let T=R(r,i),E=or(b.x,b.z),O=Math.hypot(E.x,E.z);if(O>bo&&R(b.x,b.z)>T&&n.y<R(b.x,b.z)+.05){let e=((b.x-r)*E.x+(b.z-i)*E.z)/O;e>0&&(b.x-=E.x/O*e,b.z-=E.z/O*e);let t=Math.max(0,R(b.x,b.z)-Math.max(T,n.y))/O;b.x-=E.x/O*t,b.z-=E.z/O*t,R(b.x,b.z)-T>Math.hypot(b.x-r,b.z-i)*.3&&(b.x=r,b.z=i)}R(b.x,b.z)-T>.3&&(b.x=r,b.z=i),b.x=Math.max(-382,Math.min(382,b.x)),b.z=Math.max(-382,b.z);let k=b.x-r,A=b.z-i;this.wedged=f&&Math.hypot(k,A)<.25*t?this.wedged+t>1?3:this.wedged+t:Math.max(0,this.wedged-t),t>0&&Math.hypot(k,A)<Math.hypot(n.vx,n.vz)*t*.92*g&&(n.vx=k/t/g,n.vz=A/t/g),n.x=b.x,n.z=b.z;let j=R(n.x,n.z);(n.grounded||n.y<j)&&(n.y=j),n.grounded&&(n.vy=Math.min(n.vy,o&&O>bo&&t>0?(j-T)/t:Math.hypot(n.vx,n.vz)*bo))}heave(e,t){let n=this.kettle,r=this.wren,i=n.x-r.x,a=n.z-r.z,o=Math.hypot(i,a);if(!n.out||n.down>0||o>1.7||-(Math.sin(e)*i+Math.cos(e)*a)<o*.5)return;let s={x:n.x-Math.sin(e)*.8*t,z:n.z-Math.cos(e)*.8*t};ci.every(e=>z(s,e)>=Math.min(z(n,e),e.r+.8))&&br(s.x,s.z).gap>=Math.min(br(n.x,n.z).gap,.8)&&Sr(s.x,s.z)>1.5&&(n.x=s.x,n.z=s.z)}boulders(){return D(this.wren.x,this.wren.z,60)||this.wren.z>p.z?[this.block,...this.loose&&!this.loose.rolling?this.loose.all:[]]:[]}near(e,t){return this.stones.filter(n=>so(n)&&!n.lit&&z(n,e)<t).sort((t,n)=>z(t,e)-z(n,e))}helpers(){let e=this.block;if(!e.wants)return null;let t=e.places(this.wren),n=new Map;for(let r of this.near(e,11)){let e=null;for(let n of t)br(n.x,n.z).gap>uo(r)&&(!e||z(r,n)<z(r,e))&&(e=n);if(e){n.set(r.id,e);for(let n=t.length-1;n>=0;n--)z(t[n],e)<.7&&t.splice(n,1)}}return n}pushers(e){let t=e.state===`slides`?this.helpers():null;return this.stones.filter(n=>n.pushes||t?.has(n.id)&&z(n,e)<e.r+uo(n)+1.6).length}shoves(e){let t=this.block,n=this.leaning;if(t.state!==`gone`){let r=t.x,i=t.step(e,n===t&&this.wren.z<t.z,t.wants?this.pushers(t):0);n===t&&(this.wren.x+=t.x-r),i&&this.events.push({kind:i===`out`?`out`:`grinds`}),D(this.wren.x,this.wren.z)&&z(this.wren,t)<14&&(this.met=!0)}let r=this.loose;if(r&&r.step(e,n&&n!==t?n:null,this.near(this.wren,13).length)){this.events.push({kind:`tumble`});for(let e of this.near(this.wren,13))e.hopIn=.05+e.quirk*.3,e.bright=1}}tug(){let e=this.loose,t=this.wren;if(!e||this.phase!==`night`||this.since<9||e.gone>3||t.z>p.z+46)return null;let n=t.z<us.z-6?us:ee(Math.min(46,t.z-p.z+9)),r=z(n,t)||1;return{x:(n.x-t.x)/r,z:(n.z-t.z)/r}}beats(e){if(this.phase!==`night`||this.day<2)return;let t=this.rhythm,n=this.stones.filter(e=>so(e)&&z(e,this.wren)<26).sort((e,t)=>z(e,this.wren)-z(t,this.wren)).map(e=>e.id);for(let r of t.step(e,n)){let e=this.stones[r];e.bright=1,e.hopIn=.01,this.events.push({kind:`answer`,id:r})}}chirps(e,t){if(e.chirp){this.calling=Math.min(1,this.calling+t/1.1);return}if(!this.calling)return;let n=wo.tap+(wo.full-wo.tap)*Math.max(0,this.calling-.15)/.85,r=this.wren;if(this.calling=0,this.events.push({kind:`chirp`,reach:n}),this.signal={x:r.x,z:r.z,reach:n,age:0},this.phase===`asleep`){if(!this.called){this.called=!0,this.since=0;let e=this.stones[0];e.reply=1.1}return}let i=this.phase===`night`&&this.day>1;i&&this.rhythm.tap();for(let e of this.stones){let t=z(e,r);t>n||!so(e)&&!(e.slept&&t<45)||(e.slept?e.reply=.7+t*.03:(i||(e.reply=.3+t*.02+(e.small?0:e.id*.11)),e.small||(e.shy=0,e.keen=Math.max(e.keen,26),e.seated=e.seated&&t<7)))}z(r,Tt)<62&&this.phase!==`dark`&&this.events.push({kind:`chord`})}feels(e){let t=this.feeling;if(t){if(t.age+=e,t.age>.55&&this.once(`copied`))for(let e of this.stones)so(e)&&!e.lit&&z(e,this.wren)<22&&(t.is===`shake`||t.is===`tilt`?e.wag=1.1+e.quirk*.3:e.nod=1.1+e.quirk*.3,t.is===`bounce`&&(e.hopIn=.05+e.quirk*.4),t.is!==`droop`&&(e.bright=.5));t.age>2.6&&(this.feeling=null)}}calls(e){let t=this.call,n=this.wren,r=t.moon;if(t.due)(this.day===1?this.t>.5:!D(n.x,n.z,4)&&(this.day===2?this.t>.3&&En(n.x,n.z)>.5||this.t>.55:this.t>.3&&n.z>p.z+46||this.t>.7))&&!this.talking&&(this.say(...t.open()),this.events.push({kind:`call`}));else if(this.say(...t.step(e,!this.talking).filter(e=>e!==`s_wave`||!this.said.has(e))),r<.05&&t.moon>=.05&&this.events.push({kind:`moon`}),r<.6&&t.moon>=.6)for(let e of this.stones)e.slept&&(e.bright=1)}took(e,t){this.day<2&&(t.fits=!1),this.pictures.push({n:++this.count,url:e,read:t}),this.call.took(t)}offer(){let e=this.wren,t=this.phase,n=this.kettle;if(this.lack=null,t!==`day`&&t!==`dusk`&&t!==`night`)return null;if(!this.tip&&z(e,si)<3.2)return`take`;if(this.carried>(this.use===`pour`?0:.05)&&this.want>0&&z(e,oi)<3.1)return`pour`;if(t===`dusk`&&z(e,I)<7.5)return`dish`;if(this.goes&&t!==`night`&&n.by===`wren`&&!n.finished){if(n.mode===`parked`&&(this.hole.state!==`shut`||this.known.shelf)&&ce(this.known)&&this.want>.05&&z(e,ai)<4.2)return`start`;if(n.mode===`works`&&z(e,n)<7)return`stop`;if(n.mode===`follows`&&!n.down&&n.atIce&&(this.hole.state!==`shut`||e.z>p.z)&&z(e,n)<9)return`work`}let r=this.cold();return r&&this.cells>=2&&!(this.hole.state===`open`&&this.whites.has(r.id))?`warm`:e.z>p.z+100&&w(e.x).z-e.z<2.1?(this.kettle.melting||this.clear.move(w(e.x)),this.lack=this.tip?this.carried>=Co.most?`full`:this.cells<=1?`cold`:null:`heater`,this.lack?null:`melt`):z(e,_n)>(this.hole.state===`open`?3.2:2.4)?null:this.hole.state===`open`&&this.use!==`melt`?`plug`:this.seen.ice?(this.lack=this.tip?this.hole.state===`shut`?`shut`:this.carried>=Co.most?`full`:this.cells<=1?`cold`:null:`heater`,this.lack?null:`melt`):null}cold(){let e=null;for(let t of this.stones)!t.out&&t.cold>.6&&t.chill>.5&&z(t,this.wren)<t.r+1.7&&(!e||z(t,this.wren)<z(e,this.wren))&&(e=t);return e}melt(e,t){let n=e.state;e===this.hole&&(this.drawn=!0);for(let n=e.take(t);n>0;n--){let t=this.stones.filter(e=>!e.small&&so(e)&&e.chill<.5).sort((t,n)=>z(t,e.at)-z(n,e.at))[0];t&&(this.whites.add(t.id),t.chill=1,this.events.push({kind:`white`,id:t.id}))}e.state!==n&&this.events.push({kind:`open`})}hands(e,t){let n=this.use;if(!e.use)this.latch=!1,this.using=0,this.use=null,this.use=this.offer();else if(this.latch)return;else this.using&&n!==`melt`&&n!==`pour`||(this.use=this.offer());if(!e.use)return;if(this.using&&this.use!==n){this.latch=!0,this.using=0;return}let r=this.use,i=this.wren;if(r){if(r===`melt`){this.using=1;let e=Math.min(Co.melts*t,Co.most-this.carried,(this.cells-1)*Co.cell);this.carried+=e,this.cells-=e/Co.cell,i.vx*=.5,i.vz*=.5;let n=i.z>p.z?this.clear:this.hole;n.clean||(this.muddy=!0),this.melt(n,e)}else if(r===`pour`){this.using=1;let e=Math.min(Co.pours*t,this.carried,this.want);this.carried-=e,this.muddy&&(this.dusty=!0),this.carried<=0&&(this.muddy=!1),this.fill(e)}else this.using=Math.min(1,this.using+t/yo[r]),this.using<1||(this.latch=!0,this.using=0,this.does(r))}}does(e){let t=this.wren;switch(e){case`take`:this.tip=!0,this.events.push({kind:`take`});break;case`plug`:this.hole.shut(),this.events.push({kind:`plug`});break;case`warm`:{let e=this.cold();e&&(--this.cells,e.chill=0,e.keen=e.slept?40:12,e.slept&&ao(e),this.whites.delete(e.id),this.events.push({kind:`wakes`,id:e.id}));break}case`start`:this.kettle.start(t),this.events.push({kind:`kettle`});break;case`work`:this.kettle.work(),this.events.push({kind:`kettle`});break;case`stop`:this.kettle.stop(t),this.events.push({kind:`kettle`});break;case`dish`:this.cutTo(()=>{this.settle(),this.go(`report`),this.to(`aim`),t.x=ri.x,t.z=ri.z,t.y=R(t.x,t.z),t.vx=t.vz=0,t.heading=Math.atan2(-(I.x-t.x),-(I.z-t.z));for(let e of this.stones)if(e.small||z(e,t)<12){let n=t.heading+2.2+e.id*1.1,r=e.small?1.3:10+e.quirk*3;e.x=t.x-Math.sin(n)*r,e.z=t.z-Math.cos(n)*r,e.y=R(e.x,e.z),e.vx=e.vz=0,e.seated=!1}});break;default:throw Error(e)}}fill(e){let t=this.tank;this.tank=Math.min(40,this.tank+e),t<40&&this.tank>38.5&&(this.tank=40,this.events.push({kind:`full`}))}jolt(){this.jolted=this.time,this.knocks++,this.seen.hole=!0;let e=this.stones.filter(e=>!e.small&&so(e)).sort((e,t)=>z(e,gn)-z(t,gn))[0];e&&(this.dimmed=e.id,e.chill=1,this.events.push({kind:`white`,id:e.id})),this.events.push({kind:`jet`})}holes(e){let t=this.time-this.jolted;if(this.jet=To(this.jet,+(t<1.5),t<1.5?12:.9,e),this.dimmed!==null&&t>5){let e=this.stones[this.dimmed];this.whites.has(e.id)||(e.chill=0,this.events.push({kind:`wakes`,id:e.id})),this.dimmed=null}this.heat=To(this.heat,this.hole.state===`open`?.12:1-.3*Math.min(1,this.hole.cut),.8,e)}report(){this.jump||(this.step_===`aim`&&this.since>3.4&&this.to(`choose`),this.step_===`sent`&&this.since>3.2&&this.cutTo(()=>this.nightfall()))}send(e){this.phase===`report`&&this.step_===`choose`&&(this.picked=e.slice(0,2),this.sent={sent:!0,pictures:this.pictures.filter(e=>this.picked.includes(e.n)).map(e=>e.read),water:this.tank,clean:!this.dusty,live:this.call.up,sniffed:this.goes===`sniff`,rang:this.call.bare},this.to(`sent`))}settle(){let e=this.kettle,t=this.goes,n=this.known;if(!t||t===`sniff`||!ce(n)||this.want<=0)return;this.settled=!0,this.fill(e.load),e.load>0&&!e.hole.clean&&(this.dusty=!0),e.load=0;let r=this.want;r>0&&(t===`ring`&&this.melt(this.hole,r),t!==`shelf`&&(this.dusty=!0),this.fill(r)),this.kettle=new ya(this.hole,this.clear),this.kettle.finished=!0,this.leave=null}nightfall(){this.go(`night`),this.t=1.12,this.day===3&&(this.loose=this.block.state===`gone`||this.block.state===`rolls`?new mi:null);let e=this.wren;this.stones.forEach((t,n)=>{if(!n||t.out||(t.below=!1,!so(t)))return;let r=Math.atan2(Tt.x-e.x,Tt.z-e.z)+(t.quirk-.5)*.5,i=42+t.quirk*26;t.x=e.x+Math.sin(r)*i,t.z=e.z+Math.cos(r)*i,t.y=R(t.x,t.z),t.keen=9999,t.seated=!1}),this.stones.slice(1).filter(e=>!e.slept).sort((e,t)=>Number(to(e.id))-Number(to(t.id))||e.id-t.id).forEach((e,t)=>{e.shy=Math.floor(t/3)*8})}skip(){this.jump||(this.phase===`day`&&this.day>=4?!this.talking&&this.since>8&&this.end():this.phase===`day`?this.cutTo(()=>{let e=this.wren;this.settle(),this.t=1,this.queue.length=0,this.line=null;for(let e of ms)e.id!==`home`&&e.id!==`eve`&&this.told.add(e.id);e.x=1.8,e.z=.4,e.y=R(e.x,e.z),e.vx=e.vz=e.vy=0,e.heading=Math.atan2(-(I.x-e.x),-(I.z-e.z)),this.cells=5,this.day>1&&this.hangUp();let t=this.stones[0];t.x=e.x+1.2,t.z=e.z+1,t.y=R(t.x,t.z),this.go(`dusk`)}):(this.phase===`dusk`||this.phase===`night`)&&this.sleep())}end(){this.cutTo(()=>this.go(`done`))}boil(e){let t=this.kettle,n=this.goes;if(!n||this.phase!==`day`&&this.phase!==`dusk`)return;this.leave===null&&this.told.has(`reply`)&&!(this.line&&fe.has(this.line.id))&&!this.queue.some(e=>fe.has(e))&&(this.leave=de[n]),this.leave!==null&&t.mode===`parked`&&!t.finished&&(this.want>0||n===`sniff`)&&(this.leave-=e)<=0&&(t.send(n),this.events.push({kind:`kettle`}));let r=t.mode,i=t.step(e,this.wren,this.want,(e,t)=>this.melt(e,t));i>0&&!t.hole.clean&&(this.dusty=!0),this.fill(i),r===`home`&&t.mode===`parked`&&this.leave!==null&&(this.leave=de[n])}after(){this.day>=4&&this.answered&&this.since>12&&this.end()}goal(){let e=this.wren,t=(e,t=null)=>({text:e,mark:t}),n=z(e,I);switch(this.phase){case`asleep`:return t(`Get back on your wheels`);case`dark`:return t(`Climb out of the hollow`,ts);case`rise`:return t(`Wait for the Sun`);case`day`:return this.live&&!this.call.met?{...t(this.day===1?`Show Sato the ship`:this.day===2?this.moon>.5?`Take a picture for Sato, now`:this.call.crossed>.5?`The moon has passed`:`Wait for the moon to cross the Sun`:`Show Sato the ground at the Shelf`),left:this.day===2?void 0:this.call.left}:this.day>1?this.later():this.hole.state===`open`&&z(e,_n)<40?t(`Shut the hole with a rock`,rs):this.t>.86&&n>40?t(`Be back at the base by dark`,es):!this.tip&&this.tank<1?t(`Get the heater from the base`,is):this.first();case`dusk`:return this.hole.state===`open`&&this.day>1&&!(this.carried>.5&&this.want>0)?{...t(`Shut the hole behind the rock, or leave it open`,rs),also:`Then call Earth with the dish`}:this.carried>.5&&this.want>0?t(z(e,oi)<9?`Pour the water into the tank, or keep it`:`Take the water to the base`,as):t(n<7.5?`Call Earth with the dish`:`Go to the lander`,es);case`report`:return t({aim:`The dish is finding Earth`,choose:`Choose what Nora gets`,sent:`Sending to Earth`}[this.step_]);case`night`:return this.night();default:return t(``)}}first(){let e=this.seen.ring&&z(this.wren,vn[0])<60,t=this.pictures.length>1,n=(e,t=null)=>({text:e,mark:t});if(this.carried>.5&&this.want>0&&z(this.wren,oi)<30)return n(`Pour the water into the tank`,as);if(!this.seen.rock)return n(`Go to the tall black rock`,ns);if(!this.seen.ring)return n(`Look behind the rock`,rs);let r=this.hole.state!==`whole`||this.hole.melted>8;return this.carried>=9&&(!e||t)?n(`Take the water to the base`,as):this.carried+this.tank<9&&!t&&!r?n(`Melt some ice`,rs):t?this.want>0&&this.t<.7&&this.tank>0&&!r?n(`Bring more water, or go back to the base`,rs):n(`Be back at the base by dark`,es):n(this.pictures.length?`One more picture for Nora`:`Take two pictures for Nora`,rs)}later(){let e=this.wren,t=this.kettle,n=z(e,I),r=this.day===2?this.dunes():this.shelf(),i=this.water();return this.since<8||this.talking&&!this.answered||this.day>=4?{text:`Listen to Nora`,mark:null}:this.hole.state===`open`&&t.mode!==`works`&&z(e,_n)<40?{text:`Shut the hole with a rock`,mark:rs}:this.carried>.5&&this.want>0&&z(e,oi)<30?{text:`Pour the water into the tank`,mark:as}:this.t>.88&&n>40?{text:`Be back at the base by dark`,mark:es}:i?t.blocked||t.out&&t.by===`wren`||n<45&&t.mode===`parked`&&z(e,r.mark??es)>20&&this.leave!==null&&this.goes!==`sniff`&&this.goes!==`shelf`?{...i,also:r.text}:{...r,also:i.text,left:void 0}:r}water(){let e=this.kettle,t=this.wren,n=this.goes,r=(e,t=null)=>({text:e,mark:t}),i={x:e.x,z:e.z,up:2.6,name:`Kettle`},a=this.known.shelf?fs:rs;if(!n)return null;if(e.blocked)return r(`Make room for the Kettle`);if(e.by===`earth`&&e.out)return r(e.melting?`Earth's Kettle is melting ice`:e.mode===`home`?this.known.lied&&n===`sniff`?`The Kettle is on its way back`:`The Kettle is bringing the water home`:n===`sniff`?`The Kettle is off to look for ice`:`Earth has started the Kettle`,i);if(n===`sniff`)return e.finished?null:r(`The Kettle is about to look for ice`,os);if(this.want<=0)return null;switch(e.mode){case`parked`:return{...this.hole.state===`shut`&&n===`ring`?r(`The hole is shut. Earth will start the Kettle`):r(n===`shelf`?`The Kettle is about to go to the Shelf`:`Start the Kettle, or leave it to Earth`,os),left:this.leave??de[n]};case`works`:return e.melting?r(`Stop the Kettle when you like`,i):r(`The Kettle is going to the ice`,i);case`home`:return r(`The Kettle is filling the tank`,as);case`follows`:return e.load<.5?r(e.atIce?`Set the Kettle to work`:`Lead the Kettle to the ice`,a):r(e.atIce&&z(t,e)<14?`Lead the Kettle home, or melt more`:`Lead the Kettle home`,os)}}has(e){return this.pictures.some(t=>e(t.read))}dunes(){let e=this.wren,t=(e,t=null)=>({text:e,mark:t});return this.has(e=>e.fits)?this.t>.6?t(`Be back at the base by dark`,es):t(`You have the picture. Look around, or go back`,es):En(e.x,e.z)<.5&&!this.sandy?t(`Find the black sand in Plover's picture`,ss):z(e,mt)<9?t(`Look through your camera, and make it fit`,ls):this.met?t(`Stand where Plover stood`,ls):t(`Find the round thing at the edge of the picture`,this.sandy>25||z(e,gt)<45?cs:this.sandy?null:ss)}shelf(){let e=this.wren,t=this.block,n=e.z-p.z,r=(e,t=null)=>({text:e,mark:t}),i=this.known.shelf||this.has(e=>e.shelf),a=this.known.ground||this.has(e=>e.ground!==null);if(i&&a)return this.t>.6?r(`Be back at the base by dark`,es):r(`You have what she asked for. Look around, or go back`,es);if(n<-46)return r(this.met||t.state===`gone`?`Go through the canyon`:`Go north, to the canyon`,us);if(n<46&&(t.state===`stuck`||t.state===`slides`)&&e.z<t.z){let n=z(e,t)<9;return t.state===`slides`&&t.idle<2?r(`Keep pushing`):n&&t.leant>.9&&t.idle<2?r(this.stones.some(e=>e.pushes)?`Keep pushing`:this.helpers()?.size?`It has seen you. Keep pushing`:`It is too heavy for one`):n?r(`Push the rock out of the way`):r(`Follow the canyon`,ds)}return n<46?r(`Follow the canyon`,ds):i?r(`Take a picture of the ground at the rings`,ps):r(a?`Take a picture of the ice`:`Take a picture of the ice, and one of bare ground`,fs)}night(){let e=(e,t=null)=>({text:e,mark:t}),t=this.loose,n=this.wren;return this.hole.state===`open`&&this.day>1&&z(n,_n)<60?e(`Shut the hole, or one of them will not be here in the morning`,rs):t&&t.gone<0?n.z<us.z?e(this.since<9?`Go for a ride`:`They want you to come with them`,this.since<9?null:us):t.leant>.5?e(`They have to be here to push too. Call them with Q`):e(`Shove one of the loose rocks`,{...t.all[0],up:2.4,name:`Loose rocks`}):t&&t.gone<9?e(`Follow them out`,ds):this.day===2&&!this.rhythm.given?e(`Tap a rhythm with Q, and wait`):e(this.since<50?`Go for a ride`:`Ride on, or sleep until morning`)}},gs=1e3,_s=1001,vs=1002,ys=1003,bs=1004,xs=1005,Ss=1006,Cs=1007,ws=1008,Ts=1009,Es=1010,ec=1011,tc=1012,nc=1013,rc=1014,ic=1015,ac=1016,oc=1017,sc=1018,cc=1020,lc=35902,uc=35899,dc=1021,fc=1022,pc=1023,mc=1026,hc=1027,gc=1028,_c=1029,vc=1030,yc=1031,bc=1033,xc=33776,Sc=33777,Cc=33778,wc=33779,Tc=35840,Ec=35841,el=35842,tl=35843,nl=36196,rl=37492,il=37496,al=37488,ol=37489,sl=37490,cl=37491,ll=37808,ul=37809,dl=37810,fl=37811,pl=37812,ml=37813,hl=37814,gl=37815,_l=37816,vl=37817,yl=37818,bl=37819,xl=37820,Sl=37821,Cl=36492,wl=36494,Tl=36495,El=36283,eu=36284,tu=36285,nu=36286,ru=2300,iu=2301,au=2302,ou=2303,su=2400,cu=2401,lu=2402,uu=3200,du=`srgb`,fu=`srgb-linear`,pu=`linear`,mu=`srgb`,hu=7680,gu=35044,_u=2e3;function vu(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function yu(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function bu(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function xu(){let e=bu(`canvas`);return e.style.display=`block`,e}var Su={};function Cu(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wu(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=wu(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=wu(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tu(...e){let t=e.join(` `);t in Su||(Su[t]=!0,B(...e))}function Eu(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ed={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},td=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nd=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rd=Math.PI/180,id=180/Math.PI;function ad(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nd[e&255]+nd[e>>8&255]+nd[e>>16&255]+nd[e>>24&255]+`-`+nd[t&255]+nd[t>>8&255]+`-`+nd[t>>16&15|64]+nd[t>>24&255]+`-`+nd[n&63|128]+nd[n>>8&255]+`-`+nd[n>>16&255]+nd[n>>24&255]+nd[r&255]+nd[r>>8&255]+nd[r>>16&255]+nd[r>>24&255]).toLowerCase()}function od(e,t,n){return Math.max(t,Math.min(n,e))}function sd(e,t){return(e%t+t)%t}function cd(e,t,n){return(1-n)*e+n*t}function ld(e){return 2**Math.floor(Math.log2(e))}function ud(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function dd(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ud(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fd(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ud(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=od(this.x,e.x,t.x),this.y=od(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=od(this.x,e,t),this.y=od(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(od(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(od(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pd=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(od(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=od(this.x,e.x,t.x),this.y=od(this.y,e.y,t.y),this.z=od(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=od(this.x,e,t),this.y=od(this.y,e,t),this.z=od(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(od(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return md.copy(this).projectOnVector(e),this.sub(md)}reflect(e){return this.sub(md.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(od(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},md=new U,hd=new pd,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tu(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gd.makeScale(e,t)),this}rotate(e){return Tu(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gd.makeRotation(-e)),this}translate(e,t){return Tu(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gd=new W,_d=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),yd=function(){let e={enabled:!0,workingColorSpace:fu,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=bd(e.r),e.g=bd(e.g),e.b=bd(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xd(e.r),e.g=xd(e.g),e.b=xd(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pu:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[fu]:{primaries:t,whitePoint:r,transfer:pu,toXYZ:_d,fromXYZ:vd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:du},outputColorSpaceConfig:{drawingBufferColorSpace:du}},[du]:{primaries:t,whitePoint:r,transfer:mu,toXYZ:_d,fromXYZ:vd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:du}}}),e}();function bd(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xd(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Sd,Cd=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sd===void 0&&(Sd=bu(`canvas`)),Sd.width=e.width,Sd.height=e.height;let t=Sd.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Sd}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bu(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bd(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bd(t[e]/255)*255):t[e]=bd(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wd=0,Td=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=ad(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ed(r[t].image)):e.push(Ed(r[t]))}else e=Ed(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ed(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Cd.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var ef=0,tf=new U,nf=class e extends td{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=_s,i=_s,a=Ss,o=ws,s=pc,c=Ts,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=ad(),this.name=``,this.source=new Td(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tf).x}get height(){return this.source.getSize(tf).y}get depth(){return this.source.getSize(tf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gs:e.x-=Math.floor(e.x);break;case _s:e.x=e.x<0?0:1;break;case vs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case gs:e.y-=Math.floor(e.y);break;case _s:e.y=e.y<0?0:1;break;case vs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nf.DEFAULT_IMAGE=null,nf.DEFAULT_MAPPING=300,nf.DEFAULT_ANISOTROPY=1;var rf=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=od(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=od(this.x,e.x,t.x),this.y=od(this.y,e.y,t.y),this.z=od(this.z,e.z,t.z),this.w=od(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=od(this.x,e,t),this.y=od(this.y,e,t),this.z=od(this.z,e,t),this.w=od(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(od(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},af=class extends td{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ss,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rf(0,0,e,t),this.scissorTest=!1,this.viewport=new rf(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new nf({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ss,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Td(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},of=class extends af{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sf=class extends nf{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ys,this.minFilter=ys,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cf=class extends nf{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ys,this.minFilter=ys,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},lf=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/uf.setFromMatrixColumn(e,0).length(),i=1/uf.setFromMatrixColumn(e,1).length(),a=1/uf.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ff,e,pf)}lookAt(e,t,n){let r=this.elements;return gf.subVectors(e,t),gf.lengthSq()===0&&(gf.z=1),gf.normalize(),mf.crossVectors(n,gf),mf.lengthSq()===0&&(Math.abs(n.z)===1?gf.x+=1e-4:gf.z+=1e-4,gf.normalize(),mf.crossVectors(n,gf)),mf.normalize(),hf.crossVectors(gf,mf),r[0]=mf.x,r[4]=hf.x,r[8]=gf.x,r[1]=mf.y,r[5]=hf.y,r[9]=gf.y,r[2]=mf.z,r[6]=hf.z,r[10]=gf.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=uf.set(r[0],r[1],r[2]).length(),o=uf.set(r[4],r[5],r[6]).length(),s=uf.set(r[8],r[9],r[10]).length();i<0&&(a=-a),df.copy(this);let c=1/a,l=1/o,u=1/s;return df.elements[0]*=c,df.elements[1]*=c,df.elements[2]*=c,df.elements[4]*=l,df.elements[5]*=l,df.elements[6]*=l,df.elements[8]*=u,df.elements[9]*=u,df.elements[10]*=u,t.setFromRotationMatrix(df),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_u,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_u,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},uf=new U,df=new lf,ff=new U(0,0,0),pf=new U(1,1,1),mf=new U,hf=new U,gf=new U,_f=new lf,vf=new pd,yf=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(od(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-od(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(od(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-od(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(od(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-od(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _f.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_f,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vf.setFromEuler(this),this.setFromQuaternion(vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yf.DEFAULT_ORDER=`XYZ`;var bf=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xf=0,Sf=new U,Cf=new pd,wf=new lf,Tf=new U,Ef=new U,ep=new U,tp=new pd,np=new U(1,0,0),rp=new U(0,1,0),ip=new U(0,0,1),ap={type:`added`},op={type:`removed`},sp={type:`childadded`,child:null},cp={type:`childremoved`,child:null},lp=!0,up=!0,dp=class e extends td{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=ad(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new yf,r=new pd,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lf},normalMatrix:{value:new W}}),this.matrix=new lf,this.matrixWorld=new lf,this.matrixAutoUpdate=lp,this.matrixWorldAutoUpdate=up,this.matrixWorldNeedsUpdate=!1,this.layers=new bf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cf.setFromAxisAngle(e,t),this.quaternion.multiply(Cf),this}rotateOnWorldAxis(e,t){return Cf.setFromAxisAngle(e,t),this.quaternion.premultiply(Cf),this}rotateX(e){return this.rotateOnAxis(np,e)}rotateY(e){return this.rotateOnAxis(rp,e)}rotateZ(e){return this.rotateOnAxis(ip,e)}translateOnAxis(e,t){return Sf.copy(e).applyQuaternion(this.quaternion),this.position.add(Sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(np,e)}translateY(e){return this.translateOnAxis(rp,e)}translateZ(e){return this.translateOnAxis(ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wf.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tf.copy(e):Tf.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ef.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wf.lookAt(Ef,Tf,this.up):wf.lookAt(Tf,Ef,this.up),this.quaternion.setFromRotationMatrix(wf),r&&(wf.extractRotation(r.matrixWorld),Cf.setFromRotationMatrix(wf),this.quaternion.premultiply(Cf.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ap),sp.child=e,this.dispatchEvent(sp),sp.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(op),cp.child=e,this.dispatchEvent(cp),cp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wf.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wf.multiply(e.parent.matrixWorld)),e.applyMatrix4(wf),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ap),sp.child=e,this.dispatchEvent(sp),sp.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ef,e,ep),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ef,tp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tu(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),lp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tu(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),lp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tu(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),up}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tu(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),up=e}};dp.DEFAULT_UP=new U(0,1,0);var G=class extends dp{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fp={type:`move`},pp=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new G,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new G,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new G,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fp)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new G;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mp={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},hp={h:0,s:0,l:0},gp={h:0,s:0,l:0};function _p(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var vp=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=du){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yd.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yd.workingColorSpace){return this.r=e,this.g=t,this.b=n,yd.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yd.workingColorSpace){if(e=sd(e,1),t=od(t,0,1),n=od(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_p(i,r,e+1/3),this.g=_p(i,r,e),this.b=_p(i,r,e-1/3)}return yd.colorSpaceToWorking(this,r),this}setStyle(e,t=du){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=du){let n=mp[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bd(e.r),this.g=bd(e.g),this.b=bd(e.b),this}copyLinearToSRGB(e){return this.r=xd(e.r),this.g=xd(e.g),this.b=xd(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=du){return yd.workingToColorSpace(yp.copy(this),e),Math.round(od(yp.r*255,0,255))*65536+Math.round(od(yp.g*255,0,255))*256+Math.round(od(yp.b*255,0,255))}getHexString(e=du){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yd.workingColorSpace){yd.workingToColorSpace(yp.copy(this),t);let n=yp.r,r=yp.g,i=yp.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=yd.workingColorSpace){return yd.workingToColorSpace(yp.copy(this),t),e.r=yp.r,e.g=yp.g,e.b=yp.b,e}getStyle(e=du){yd.workingToColorSpace(yp.copy(this),e);let t=yp.r,n=yp.g,r=yp.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hp),this.setHSL(hp.h+e,hp.s+t,hp.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hp),e.getHSL(gp),hp.s===0&&(hp.h=gp.h),gp.s===0&&(gp.h=hp.h);let n=cd(hp.h,gp.h,t),r=cd(hp.s,gp.s,t),i=cd(hp.l,gp.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yp=new vp;vp.NAMES=mp;var bp=class extends dp{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yf,this.environmentIntensity=1,this.environmentRotation=new yf,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xp=new U,Sp=new U,Cp=new U,wp=new U,Tp=new U,Ep=new U,em=new U,tm=new U,nm=new U,rm=new U,im=new rf,am=new rf,om=new rf,sm=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xp.subVectors(e,t),r.cross(xp);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xp.subVectors(r,t),Sp.subVectors(n,t),Cp.subVectors(e,t);let a=xp.dot(xp),o=xp.dot(Sp),s=xp.dot(Cp),c=Sp.dot(Sp),l=Sp.dot(Cp),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wp)!==null&&wp.x>=0&&wp.y>=0&&wp.x+wp.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wp)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wp.x),s.addScaledVector(a,wp.y),s.addScaledVector(o,wp.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return im.setScalar(0),am.setScalar(0),om.setScalar(0),im.fromBufferAttribute(e,t),am.fromBufferAttribute(e,n),om.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(im,i.x),a.addScaledVector(am,i.y),a.addScaledVector(om,i.z),a}static isFrontFacing(e,t,n,r){return xp.subVectors(n,t),Sp.subVectors(e,t),xp.cross(Sp).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xp.subVectors(this.c,this.b),Sp.subVectors(this.a,this.b),xp.cross(Sp).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Tp.subVectors(r,n),Ep.subVectors(i,n),tm.subVectors(e,n);let s=Tp.dot(tm),c=Ep.dot(tm);if(s<=0&&c<=0)return t.copy(n);nm.subVectors(e,r);let l=Tp.dot(nm),u=Ep.dot(nm);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Tp,a);rm.subVectors(e,i);let f=Tp.dot(rm),p=Ep.dot(rm);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ep,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return em.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(em,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Tp,a).addScaledVector(Ep,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cm=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(um.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(um.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=um.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,um):um.fromBufferAttribute(r,t),um.applyMatrix4(e.matrixWorld),this.expandByPoint(um);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),dm.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),dm.copy(e.boundingBox)),dm.applyMatrix4(e.matrixWorld),this.union(dm)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,um),um.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(vm),ym.subVectors(this.max,vm),fm.subVectors(e.a,vm),pm.subVectors(e.b,vm),mm.subVectors(e.c,vm),!Cm(Sm,fm,pm,mm,ym)))return!1;hm.subVectors(pm,fm),gm.subVectors(mm,pm),_m.subVectors(fm,mm);let t=[0,-hm.z,hm.y,0,-gm.z,gm.y,0,-_m.z,_m.y,hm.z,0,-hm.x,gm.z,0,-gm.x,_m.z,0,-_m.x,-hm.y,hm.x,0,-gm.y,gm.x,0,-_m.y,_m.x,0];return Cm(t,fm,pm,mm,ym)?(bm.crossVectors(hm,gm),t=[bm.x,bm.y,bm.z],Cm(t,fm,pm,mm,ym)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,um).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(um).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(lm[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),lm[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),lm[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),lm[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),lm[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),lm[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),lm[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),lm[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(lm)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},lm=[new U,new U,new U,new U,new U,new U,new U,new U],um=new U,dm=new cm,fm=new U,pm=new U,mm=new U,hm=new U,gm=new U,_m=new U,vm=new U,ym=new U,bm=new U,xm=new U,Sm=[1,0,0,0,1,0,0,0,1];function Cm(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xm.fromArray(e,a);let o=i.x*Math.abs(xm.x)+i.y*Math.abs(xm.y)+i.z*Math.abs(xm.z),s=t.dot(xm),c=n.dot(xm),l=r.dot(xm);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wm=new U,Tm=new H,Em=0,eh=class extends td{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gu,this.updateRanges=[],this.gpuType=ic,this.version=0,this._normalizationScale=e===void 0?void 0:ud(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Tm.fromBufferAttribute(this,t),Tm.applyMatrix3(e),this.setXY(t,Tm.x,Tm.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wm.fromBufferAttribute(this,t),wm.applyMatrix3(e),this.setXYZ(t,wm.x,wm.y,wm.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wm.fromBufferAttribute(this,t),wm.applyMatrix4(e),this.setXYZ(t,wm.x,wm.y,wm.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wm.fromBufferAttribute(this,t),wm.applyNormalMatrix(e),this.setXYZ(t,wm.x,wm.y,wm.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wm.fromBufferAttribute(this,t),wm.transformDirection(e),this.setXYZ(t,wm.x,wm.y,wm.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dd(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fd(e,this.array):Math.round(e*t)}},th=class extends eh{constructor(e,t,n){super(new Uint16Array(e),t,n)}},nh=class extends eh{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends eh{constructor(e,t,n){super(new Float32Array(e),t,n)}},rh=new cm,ih=new U,ah=new U,oh=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?rh.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ih.subVectors(e,this.center);let t=ih.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ih,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ih.copy(e.center).add(ah)),this.expandByPoint(ih.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sh=0,ch=new lf,lh=new dp,uh=new U,dh=new cm,fh=new cm,ph=new U,mh=new U,hh=new U,gh=class e extends td{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=ad(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(vu(e)?nh:th)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ch.makeRotationFromQuaternion(e),this.applyMatrix4(ch),this}rotateX(e){return ch.makeRotationX(e),this.applyMatrix4(ch),this}rotateY(e){return ch.makeRotationY(e),this.applyMatrix4(ch),this}rotateZ(e){return ch.makeRotationZ(e),this.applyMatrix4(ch),this}translate(e,t,n){return ch.makeTranslation(e,t,n),this.applyMatrix4(ch),this}scale(e,t,n){return ch.makeScale(e,t,n),this.applyMatrix4(ch),this}lookAt(e){return lh.lookAt(e),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uh).negate(),this.translate(uh.x,uh.y,uh.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cm);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dh.setFromBufferAttribute(n),this.morphTargetsRelative?(mh.addVectors(this.boundingBox.min,dh.min),hh.addVectors(this.boundingBox.max,dh.max),this.boundingBox.expandByPoint(mh),this.boundingBox.expandByPoint(hh)):(this.boundingBox.expandByPoint(dh.min),this.boundingBox.expandByPoint(dh.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oh);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(dh.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fh.setFromBufferAttribute(n),this.morphTargetsRelative?(mh.addVectors(dh.min,fh.min),hh.addVectors(dh.max,fh.max),dh.expandByPoint(mh),dh.expandByPoint(hh)):(dh.expandByPoint(fh.min),dh.expandByPoint(fh.max))}dh.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ph.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ph));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ph.fromBufferAttribute(a,t),o&&(uh.fromBufferAttribute(e,t),ph.add(uh)),r=Math.max(r,n.distanceToSquared(ph))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new eh(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new eh(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ph.fromBufferAttribute(e,t),ph.normalize(),e.setXYZ(t,ph.x,ph.y,ph.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new eh(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_h=new U,vh=new U,yh=new W,bh=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_h.subVectors(n,t).cross(vh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_h),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yh.getNormalMatrix(e),r=this.coplanarPoint(_h).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xh=0,Sh=class extends td{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=ad(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vp(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hu,this.stencilZFail=hu,this.stencilZPass=hu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vp().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bh().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ch=new U,wh=new U,Th=new U,Eh=new U,eg=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ch)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ch.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ch.copy(this.origin).addScaledVector(this.direction,t),Ch.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wh.copy(e).add(t).multiplyScalar(.5),Th.copy(t).sub(e).normalize(),Eh.copy(this.origin).sub(wh);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Th),o=Eh.dot(this.direction),s=-Eh.dot(Th),c=Eh.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wh).addScaledVector(Th,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ch.subVectors(e.center,this.origin);let n=Ch.dot(this.direction),r=Ch.dot(Ch)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ch)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tg=class extends Sh{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new vp(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yf,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ng=new lf,rg=new eg,ig=new oh,ag=new U,og=new U,sg=new U,cg=new U,lg=new U,ug=new U,dg=new U,fg=new H,pg=new H,mg=new H,hg=new rf,gg=new rf,_g=new U,vg=new U,q=class extends dp{constructor(e=new gh,t=new tg){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){gg.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(hg.fromBufferAttribute(a[e],t),o?gg.addScaledVector(hg,r):gg.addScaledVector(hg.sub(n),r))}n.add(gg)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ig.copy(n.boundingSphere),ig.applyMatrix4(i),rg.copy(e.ray).recast(e.near),ig.containsPoint(rg.origin)===!1&&(rg.intersectSphere(ig,ag)===null||rg.origin.distanceToSquared(ag)>(e.far-e.near)**2)||(ng.copy(i).invert(),rg.copy(e.ray).applyMatrix4(ng),(n.boundingBox===null||rg.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,rg)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=bg(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=bg(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=bg(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=bg(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function yg(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;vg.copy(s),vg.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vg);return c<n.near||c>n.far?null:{distance:c,point:vg.clone(),object:e}}function bg(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,og),e.getVertexAttribute(`position`,c,sg),e.getVertexAttribute(`position`,l,cg);let u=yg(e,t,n,r,og,sg,cg,_g);if(u){let t=new U;sm.getBarycoord(_g,og,sg,cg,t),i&&(e.getVertexAttribute(`uv`,s,fg),e.getVertexAttribute(`uv`,c,pg),e.getVertexAttribute(`uv`,l,mg),u.uv=new H().addScaledVector(fg,t.x).addScaledVector(pg,t.y).addScaledVector(mg,t.z)),a&&(e.getVertexAttribute(`uv1`,s,fg),e.getVertexAttribute(`uv1`,c,pg),e.getVertexAttribute(`uv1`,l,mg),u.uv1=new H().addScaledVector(fg,t.x).addScaledVector(pg,t.y).addScaledVector(mg,t.z)),o&&(e.getVertexAttribute(`normal`,s,lg),e.getVertexAttribute(`normal`,c,ug),e.getVertexAttribute(`normal`,l,dg),u.normal=new U().addScaledVector(lg,t.x).addScaledVector(ug,t.y).addScaledVector(dg,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};sm.getNormal(og,sg,cg,n.normal),u.face=n,u.barycoord=t}return u}var xg=class extends nf{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ys,l=ys,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sg=class extends eh{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cg=new lf,wg=new lf,Tg=[],Eg=new cm,e_=new lf,t_=new q,n_=new oh,r_=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sg(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,e_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cm),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cg),Eg.copy(e.boundingBox).applyMatrix4(Cg),this.boundingBox.union(Eg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oh),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cg),n_.copy(e.boundingSphere).applyMatrix4(Cg),this.boundingSphere.union(n_)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(t_.geometry=this.geometry,t_.material=this.material,t_.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),n_.copy(this.boundingSphere),n_.applyMatrix4(n),e.ray.intersectsSphere(n_)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Cg),wg.multiplyMatrices(n,Cg),t_.matrixWorld=wg,t_.raycast(e,Tg);for(let e=0,n=Tg.length;e<n;e++){let n=Tg[e];n.instanceId=i,n.object=this,t.push(n)}Tg.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xg(new Float32Array(r*this.count),r,this.count,gc,ic));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},i_=new oh,a_=new H(.5,.5),o_=new U,s_=class{constructor(e=new bh,t=new bh,n=new bh,r=new bh,i=new bh,a=new bh){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_u,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),i_.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),i_.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(i_)}intersectsSprite(e){return i_.center.set(0,0,0),i_.radius=.7071067811865476+a_.distanceTo(e.center),i_.applyMatrix4(e.matrixWorld),this.intersectsSphere(i_)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(o_.x=r.normal.x>0?e.max.x:e.min.x,o_.y=r.normal.y>0?e.max.y:e.min.y,o_.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(o_)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},c_=new lf,l_=class e{constructor(){this.coordinateSystem=_u,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];c_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new s_),n[e].setFromProjectionMatrix(c_,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new s_),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},u_=class extends Sh{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new vp(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},d_=new lf,f_=new eg,p_=new oh,m_=new U,h_=class extends dp{constructor(e=new gh,t=new u_){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),p_.copy(n.boundingSphere),p_.applyMatrix4(r),p_.radius+=i,e.ray.intersectsSphere(p_)===!1)return;d_.copy(r).invert(),f_.copy(e.ray).applyMatrix4(d_);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);m_.fromBufferAttribute(l,n),g_(m_,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)m_.fromBufferAttribute(l,a),g_(m_,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function g_(e,t,n,r,i,a,o){let s=f_.distanceSqToPoint(e);if(s<n){let n=new U;f_.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var __=class extends nf{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},v_=class extends nf{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},y_=class extends nf{constructor(e,t,n=rc,r,i,a,o=ys,s=ys,c,l=mc,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Td(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},b_=class extends y_{constructor(e,t=rc,n=301,r,i,a=ys,o=ys,s,c=mc){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},x_=class extends nf{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},S_=class e extends gh{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},C_=class e extends gh{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},w_=class e extends gh{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},T_=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new lf;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(od(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(od(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},E_=class extends T_{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},e1=class extends E_{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function t1(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var n1=new U,r1=new U,i1=new t1,a1=new t1,o1=new t1,s1=class extends T_{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(r1.subVectors(r[0],r[1]).add(r[0]),c=r1);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(n1.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=n1),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),i1.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),a1.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),o1.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(i1.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),a1.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),o1.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(i1.calc(s),a1.calc(s),o1.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function c1(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function l1(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function u1(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var d1=class extends T_{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(u1(e,r.x,i.x,a.x,o.x),u1(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},f1=class extends T_{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(u1(e,r.x,i.x,a.x,o.x),u1(e,r.y,i.y,a.y,o.y),u1(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},p1=class extends T_{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},m1=class extends T_{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},h1=class extends T_{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(l1(e,r.x,i.x,a.x),l1(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},g1=class extends T_{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(l1(e,r.x,i.x,a.x),l1(e,r.y,i.y,a.y),l1(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_1=Object.freeze({__proto__:null,ArcCurve:e1,CatmullRomCurve3:s1,CubicBezierCurve:d1,CubicBezierCurve3:f1,EllipseCurve:E_,LineCurve:p1,LineCurve3:m1,QuadraticBezierCurve:h1,QuadraticBezierCurve3:g1,SplineCurve:class extends T_{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(c1(o,s.x,c.x,l.x,u.x),c1(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}}}),v1=class e extends w_{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},y1=class e extends gh{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=od(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`uv`,new K(o,2)),this.setAttribute(`normal`,new K(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},b1=class e extends gh{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},x1=class e extends gh{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},S1=class e extends gh{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},C1=class e extends gh{constructor(e=new g1(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new _1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function w1(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(E1(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(E1(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function T1(e){let t={};for(let n=0;n<e.length;n++){let r=w1(e[n]);for(let e in r)t[e]=r[e]}return t}function E1(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function e0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function t0(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yd.workingColorSpace}var n0={clone:w1,merge:T1},r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,a0=class extends Sh{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=w1(e.uniforms),this.uniformsGroups=e0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new vp().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new rf().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new lf().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},o0=class extends a0{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},s0=class extends Sh{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new vp(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vp(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yf,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},c0=class extends Sh{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},l0=class extends Sh{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function u0(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function d0(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var f0=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},p0=class extends f0{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case cu:i=e,o=2*t-n;break;case lu:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case cu:a=e,s=2*n-t;break;case lu:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},m0=class extends f0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},h0=class extends f0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},g0=class extends f0{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=y0(n,t,g,y,r);i[p]=_0(x,o,_,b,m)}return i}};function _0(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function v0(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function y0(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=_0(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=v0(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var b0=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=u0(t,this.TimeBufferType),this.values=u0(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:u0(e.times,Array),values:u0(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),d0(e.settings)&&(n.settings={inTangents:u0(e.settings.inTangents,Array),outTangents:u0(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new h0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new m0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new p0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new g0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ru:t=this.InterpolantFactoryMethodDiscrete;break;case iu:t=this.InterpolantFactoryMethodLinear;break;case au:t=this.InterpolantFactoryMethodSmooth;break;case ou:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ru;case this.InterpolantFactoryMethodLinear:return iu;case this.InterpolantFactoryMethodSmooth:return au;case this.InterpolantFactoryMethodBezier:return ou}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;d0(this.settings)&&(x0(this.settings.inTangents,e),x0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;d0(this.settings)&&(S0(this.settings.inTangents,e),S0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&yu(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===au,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,d0(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function x0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function S0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}b0.prototype.ValueTypeName=``,b0.prototype.TimeBufferType=Float32Array,b0.prototype.ValueBufferType=Float32Array,b0.prototype.DefaultInterpolation=iu;var C0=class extends b0{constructor(e,t,n){super(e,t,n)}};C0.prototype.ValueTypeName=`bool`,C0.prototype.ValueBufferType=Array,C0.prototype.DefaultInterpolation=ru,C0.prototype.InterpolantFactoryMethodLinear=void 0,C0.prototype.InterpolantFactoryMethodSmooth=void 0;var w0=class extends b0{constructor(e,t,n,r){super(e,t,n,r)}};w0.prototype.ValueTypeName=`color`;var T0=class extends b0{constructor(e,t,n,r){super(e,t,n,r)}};T0.prototype.ValueTypeName=`number`;var E0=class extends f0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pd.slerpFlat(i,0,a,c-o,a,c,s);return i}},ev=class extends b0{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new E0(this.times,this.values,this.getValueSize(),e)}};ev.prototype.ValueTypeName=`quaternion`,ev.prototype.InterpolantFactoryMethodSmooth=void 0;var tv=class extends b0{constructor(e,t,n){super(e,t,n)}};tv.prototype.ValueTypeName=`string`,tv.prototype.ValueBufferType=Array,tv.prototype.DefaultInterpolation=ru,tv.prototype.InterpolantFactoryMethodLinear=void 0,tv.prototype.InterpolantFactoryMethodSmooth=void 0;var nv=class extends b0{constructor(e,t,n,r){super(e,t,n,r)}};nv.prototype.ValueTypeName=`vector`;var rv=new U,iv=new pd,av=new U,ov=class extends dp{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new lf,this.projectionMatrix=new lf,this.projectionMatrixInverse=new lf,this.coordinateSystem=_u,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rv,iv,av),av.x===1&&av.y===1&&av.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rv,iv,av.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(rv,iv,av),av.x===1&&av.y===1&&av.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rv,iv,av.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},sv=new U,cv=new H,lv=new H,uv=class extends ov{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=id*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return id*2*Math.atan(Math.tan(rd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){sv.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sv.x,sv.y).multiplyScalar(-e/sv.z),sv.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sv.x,sv.y).multiplyScalar(-e/sv.z)}getViewSize(e,t){return this.getViewBounds(e,cv,lv),t.subVectors(lv,cv)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rd*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dv=class extends ov{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fv=class extends gh{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},pv=-90,mv=1,hv=class extends dp{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new uv(pv,mv,e,t);r.layers=this.layers,this.add(r);let i=new uv(pv,mv,e,t);i.layers=this.layers,this.add(i);let a=new uv(pv,mv,e,t);a.layers=this.layers,this.add(a);let o=new uv(pv,mv,e,t);o.layers=this.layers,this.add(o);let s=new uv(pv,mv,e,t);s.layers=this.layers,this.add(s);let c=new uv(pv,mv,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gv=class extends uv{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},_v=RegExp(`[\\[\\]\\.:\\/]`,`g`),vv=`[^\\[\\]\\.:\\/]`,yv=`((?:WC+[\\/:])*)`.replace(`WC`,vv),bv=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,vv),xv=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,vv),Sv=RegExp(`^`+yv+`([^\\[\\]:\\/]+)?`+bv+xv+`$`),Cv=[`material`,`materials`,`bones`,`map`],wv=[`__proto__`,`constructor`,`prototype`],Tv=class{constructor(e,t,n){let r=n||Ev.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ev=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_v,``)}static parseTrackName(e){let t=Sv.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Cv.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(wv.includes(r)||wv.includes(n.objectIndex)||wv.includes(i)||wv.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ev.Composite=Tv,Ev.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ev.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ev.prototype.GetterByBindingType=[Ev.prototype._getValue_direct,Ev.prototype._getValue_array,Ev.prototype._getValue_arrayElement,Ev.prototype._getValue_toArray],Ev.prototype.SetterByBindingTypeAndVersioning=[[Ev.prototype._setValue_direct,Ev.prototype._setValue_direct_setNeedsUpdate,Ev.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ev.prototype._setValue_array,Ev.prototype._setValue_array_setNeedsUpdate,Ev.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ev.prototype._setValue_arrayElement,Ev.prototype._setValue_arrayElement_setNeedsUpdate,Ev.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ev.prototype._setValue_fromArray,Ev.prototype._setValue_fromArray_setNeedsUpdate,Ev.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function ey(e,t,n,r){let i=ty(r);switch(n){case dc:return e*t;case gc:case _c:return e*t/i.components*i.byteLength;case vc:case yc:return e*t*2/i.components*i.byteLength;case fc:return e*t*3/i.components*i.byteLength;case pc:case bc:return e*t*4/i.components*i.byteLength;case xc:case Sc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Cc:case wc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ec:case tl:return Math.max(e,16)*Math.max(t,8)/4;case Tc:case el:return Math.max(e,8)*Math.max(t,8)/2;case nl:case rl:case al:case ol:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case il:case sl:case cl:case ll:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case hl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case gl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Cl:case wl:case Tl:return Math.ceil(e/4)*Math.ceil(t/4)*16;case El:case eu:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tu:case nu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ty(e){switch(e){case Ts:case Es:return{byteLength:1,components:1};case tc:case ec:case ac:return{byteLength:2,components:1};case oc:case sc:return{byteLength:2,components:4};case rc:case nc:case ic:return{byteLength:4,components:1};case lc:case uc:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ny(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ry(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var iy={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ay=class extends of{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new __(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new S_(5,5,5),i=new a0({name:`CubemapFromEquirect`,uniforms:w1(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ss),new hv(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},oy=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hv(1,10,null),this._boxMesh=new q(new S_(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=uy(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ly(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ly(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sy(e,t,n){return new ay(e,{minFilter:ws,generateMipmaps:t,type:ac,colorSpace:fu,depthBuffer:n})}function cy(e,t,n){return new a0({name:e,uniforms:t,vertexShader:iy.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ly(e){return cy(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function uy(e){return cy(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dy=256,fy=256,py=512,my=class{constructor(e){this._cubeMapGenerator=new oy(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ld(6/i),16),dy),o=Math.min(2*a,fy),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sy(a,!1,!1),n.texture.minFilter=Ss);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ld(n),fy),py);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sy(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hy(){return cy(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var J={common:{diffuse:{value:new vp(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vp(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new vp(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new vp(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},gy={basic:{uniforms:T1([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:iy.meshbasic_vert,fragmentShader:iy.meshbasic_frag},lambert:{uniforms:T1([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new vp(0)},envMapIntensity:{value:1}}]),vertexShader:iy.meshlambert_vert,fragmentShader:iy.meshlambert_frag},phong:{uniforms:T1([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new vp(0)},specular:{value:new vp(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:iy.meshphong_vert,fragmentShader:iy.meshphong_frag},standard:{uniforms:T1([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new vp(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:iy.meshphysical_vert,fragmentShader:iy.meshphysical_frag},toon:{uniforms:T1([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new vp(0)}}]),vertexShader:iy.meshtoon_vert,fragmentShader:iy.meshtoon_frag},matcap:{uniforms:T1([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:iy.meshmatcap_vert,fragmentShader:iy.meshmatcap_frag},points:{uniforms:T1([J.points,J.fog]),vertexShader:iy.points_vert,fragmentShader:iy.points_frag},dashed:{uniforms:T1([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:iy.linedashed_vert,fragmentShader:iy.linedashed_frag},depth:{uniforms:T1([J.common,J.displacementmap]),vertexShader:iy.depth_vert,fragmentShader:iy.depth_frag},normal:{uniforms:T1([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:iy.meshnormal_vert,fragmentShader:iy.meshnormal_frag},sprite:{uniforms:T1([J.sprite,J.fog]),vertexShader:iy.sprite_vert,fragmentShader:iy.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:iy.background_vert,fragmentShader:iy.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:iy.backgroundCube_vert,fragmentShader:iy.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:iy.cube_vert,fragmentShader:iy.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:iy.equirect_vert,fragmentShader:iy.equirect_frag},distance:{uniforms:T1([J.common,J.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:iy.distance_vert,fragmentShader:iy.distance_frag},shadow:{uniforms:T1([J.lights,J.fog,{color:{value:new vp(0)},opacity:{value:1}}]),vertexShader:iy.shadow_vert,fragmentShader:iy.shadow_frag}};gy.physical={uniforms:T1([gy.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new vp(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new vp(0)},specularColor:{value:new vp(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:iy.meshphysical_vert,fragmentShader:iy.meshphysical_frag};var _y={r:0,b:0,g:0},vy=new lf,yy=new W;yy.set(-1,0,0,0,1,0,0,0,1);function by(e,t,n,r,i,a){let o=new vp(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new my(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(_y,t0(e)),n.buffers.color.setClear(_y.r,_y.g,_y.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new S_(1,1,1),new a0({name:`BackgroundCubeMaterial`,uniforms:w1(gy.backgroundCube.uniforms),vertexShader:gy.backgroundCube.vertexShader,fragmentShader:gy.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vy.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yy),l.material.toneMapped=yd.getTransfer(i.colorSpace)!==mu,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new b1(2,2),new a0({name:`BackgroundMaterial`,uniforms:w1(gy.background.uniforms),vertexShader:gy.background.vertexShader,fragmentShader:gy.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=yd.getTransfer(i.colorSpace)!==mu,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function xy(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function Sy(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Cy(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function wy(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bh,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ty=256,Ey=3,e2=20,t2=256,n2=16,r2=3,i2=new U,a2=new vp,o2=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oy(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=i2}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(a2));let h=new hv(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ty,ld(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ty:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=sy(e,!1,!1),n=Math.log2(e)-Ey;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sy(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=s2(),this._integrationMaterial=c2());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/n2);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-r2)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(t2*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=l2());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function s2(){return cy(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${t2}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function c2(){return cy(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:n2}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function l2(){return cy(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function u2(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ay(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new o2(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new o2(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function d2(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tu(`WebGLRenderer: `+e+` extension not supported.`),t}}}function f2(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?nh:th)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function p2(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function m2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function h2(e,t,n){let r=new WeakMap,i=new rf;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new sf(h,p,m,u);g.type=ic,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function g2(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var _2={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function v2(e,t,n,r,i,a){let o=new of(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new gh;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new o0({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new dv(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new of(t,n,{type:ac,depthBuffer:!1,stencilBuffer:!1}),c=new of(t,n,{type:ac,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new y_(t,n),a===!0&&(l.format=hc,l.type=cc)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},yd.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=_2[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var y2=new nf,b2=new y_(1,1),x2=new b_(1),S2=new sf,C2=new cf,w2=new __,T2=[],E2=[],e4=new Float32Array(16),t4=new Float32Array(9),n4=new Float32Array(4);function r4(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=T2[i];if(a===void 0&&(a=new Float32Array(i),T2[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function i4(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function a4(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function o4(e,t){let n=E2[t];n===void 0&&(n=new Int32Array(t),E2[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function s4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function c4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i4(n,t))return;e.uniform2fv(this.addr,t),a4(n,t)}}function l4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(i4(n,t))return;e.uniform3fv(this.addr,t),a4(n,t)}}function u4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i4(n,t))return;e.uniform4fv(this.addr,t),a4(n,t)}}function d4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i4(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),a4(n,t)}else{if(i4(n,r))return;n4.set(r),e.uniformMatrix2fv(this.addr,!1,n4),a4(n,r)}}function f4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i4(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),a4(n,t)}else{if(i4(n,r))return;t4.set(r),e.uniformMatrix3fv(this.addr,!1,t4),a4(n,r)}}function p4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i4(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),a4(n,t)}else{if(i4(n,r))return;e4.set(r),e.uniformMatrix4fv(this.addr,!1,e4),a4(n,r)}}function m4(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function h4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i4(n,t))return;e.uniform2iv(this.addr,t),a4(n,t)}}function g4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i4(n,t))return;e.uniform3iv(this.addr,t),a4(n,t)}}function _4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i4(n,t))return;e.uniform4iv(this.addr,t),a4(n,t)}}function v4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function y4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i4(n,t))return;e.uniform2uiv(this.addr,t),a4(n,t)}}function b4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i4(n,t))return;e.uniform3uiv(this.addr,t),a4(n,t)}}function x4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i4(n,t))return;e.uniform4uiv(this.addr,t),a4(n,t)}}function S4(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function C4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?S4(b2):y2,n.setTexture2D(t||a,i)}function w4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||C2,i)}function T4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?S4(x2):w2,n.setTextureCube(t||a,i)}function E4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||S2,i)}function e3(e){switch(e){case 5126:return s4;case 35664:return c4;case 35665:return l4;case 35666:return u4;case 35674:return d4;case 35675:return f4;case 35676:return p4;case 5124:case 35670:return m4;case 35667:case 35671:return h4;case 35668:case 35672:return g4;case 35669:case 35673:return _4;case 5125:return v4;case 36294:return y4;case 36295:return b4;case 36296:return x4;case 35678:case 36198:case 36298:case 36306:case 35682:return C4;case 35679:case 36299:case 36307:return w4;case 35680:case 36300:case 36308:case 36293:return T4;case 36289:case 36303:case 36311:case 36292:return E4}}function t3(e,t){e.uniform1fv(this.addr,t)}function n3(e,t){let n=r4(t,this.size,2);e.uniform2fv(this.addr,n)}function r3(e,t){let n=r4(t,this.size,3);e.uniform3fv(this.addr,n)}function i3(e,t){let n=r4(t,this.size,4);e.uniform4fv(this.addr,n)}function a3(e,t){let n=r4(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function o3(e,t){let n=r4(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function s3(e,t){let n=r4(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function c3(e,t){e.uniform1iv(this.addr,t)}function l3(e,t){e.uniform2iv(this.addr,t)}function u3(e,t){e.uniform3iv(this.addr,t)}function d3(e,t){e.uniform4iv(this.addr,t)}function f3(e,t){e.uniform1uiv(this.addr,t)}function p3(e,t){e.uniform2uiv(this.addr,t)}function m3(e,t){e.uniform3uiv(this.addr,t)}function h3(e,t){e.uniform4uiv(this.addr,t)}function g3(e,t,n){let r=this.cache,i=t.length,a=o4(n,i),o;i4(r,a)||(e.uniform1iv(this.addr,a),a4(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?S4(b2):y2;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _3(e,t,n){let r=this.cache,i=t.length,a=o4(n,i);i4(r,a)||(e.uniform1iv(this.addr,a),a4(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||C2,a[e])}function v3(e,t,n){let r=this.cache,i=t.length,a=o4(n,i),o;i4(r,a)||(e.uniform1iv(this.addr,a),a4(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?S4(x2):w2;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function y3(e,t,n){let r=this.cache,i=t.length,a=o4(n,i);i4(r,a)||(e.uniform1iv(this.addr,a),a4(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||S2,a[e])}function b3(e){switch(e){case 5126:return t3;case 35664:return n3;case 35665:return r3;case 35666:return i3;case 35674:return a3;case 35675:return o3;case 35676:return s3;case 5124:case 35670:return c3;case 35667:case 35671:return l3;case 35668:case 35672:return u3;case 35669:case 35673:return d3;case 5125:return f3;case 36294:return p3;case 36295:return m3;case 36296:return h3;case 35678:case 36198:case 36298:case 36306:case 35682:return g3;case 35679:case 36299:case 36307:return _3;case 35680:case 36300:case 36308:case 36293:return v3;case 36289:case 36303:case 36311:case 36292:return y3}}var x3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=e3(t.type)}},S3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b3(t.type)}},C3=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},w3=/(\w+)(\])?(\[|\.)?/g;function T3(e,t){e.seq.push(t),e.map[t.id]=t}function E3(e,t,n){let r=e.name,i=r.length;for(w3.lastIndex=0;;){let a=w3.exec(r),o=w3.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){T3(n,l===void 0?new x3(s,e,t):new S3(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new C3(s),T3(n,e)),n=e}}}var e6=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);E3(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function t6(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var n6=37297,r6=0;function i6(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var a6=new W;function o6(e){yd._getMatrix(a6,yd.workingColorSpace,e);let t=`mat3( ${a6.elements.map(e=>e.toFixed(4))} )`;switch(yd.getTransfer(e)){case pu:return[t,`LinearTransferOETF`];case mu:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function s6(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+i6(e.getShaderSource(t),r)}return i}var c6={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},l6=new U;function u6(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function d6(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function f6(e){return e!==``}function p6(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function m6(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h6=/^[ \t]*#include +<([\w\d./]+)>/gm;function g6(e){return e.replace(h6,_6)}function _6(e,t){let n=iy[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return g6(n)}var v6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y6(e){return e.replace(v6,b6)}function b6(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function x6(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var S6={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},C6={302:`ENVMAP_MODE_REFRACTION`},w6={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function T6(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return S6[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:C6[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:w6[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(f6).join(`
`),p=u6(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(f6).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(f6).join(`
`)).length>0&&(g+=`
`)):(h=[x6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(f6).join(`
`),g=[x6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:iy.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=c6[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,iy.colorspace_pars_fragment,function(e,t){let n=o6(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(yd.getLuminanceCoefficients(l6),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${l6.x.toFixed(4)}, ${l6.y.toFixed(4)}, ${l6.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(f6).join(`
`)),o=g6(o),o=p6(o,n),o=m6(o,n),s=g6(s),s=p6(s,n),s=m6(s,n),o=y6(o),s=y6(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=t6(i,i.VERTEX_SHADER,v),x=t6(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=s6(i,b,`vertex`),n=s6(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new e6(i,m),w=d6(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,n6)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=r6++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var E6=0,eb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tb(e),t.set(e,n)),n}},tb=class{constructor(e){this.id=E6++,this.code=e,this.usedTimes=0}};function nb(e,t,n,r,i,a){let o=new bf,s=new eb,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=gy[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,N=ge&&!!i.diffuseRoughnessMap,Ee=ye&&!!i.iridescenceMap,et=ye&&!!i.iridescenceThicknessMap,tt=be&&!!i.sheenColorMap,P=be&&!!i.sheenRoughnessMap,nt=!!i.specularMap,F=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=xe&&!!i.transmissionMap,at=xe&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:yd.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ft.length-1:null,envMapSize:ae?ft[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:N,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:be,sheenColorMap:tt,sheenRoughnessMap:P,specularMap:nt,specularColorMap:F,specularIntensityMap:rt,transmission:xe,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:N&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:P&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:F&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&yd.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&yd.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=gy[t];n=n0.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new T6(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function rb(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ib(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ab(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ob(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ib),r.length>1&&r.sort(t||ab),i.length>1&&i.sort(t||ab)}}}function sb(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ob,e.set(t,[i])):n>=r.length?(i=new ob,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function cb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new vp};break;case`SpotLight`:n={position:new U,direction:new U,color:new vp,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new vp,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new vp,groundColor:new vp};break;case`RectAreaLight`:n={color:new vp,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function lb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ub=0;function db(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function fb(e){let t=new cb,n=lb(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new lf,o=new lf;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(db);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ub++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function pb(e){let t=new fb(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function mb(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new pb(e),t.set(n,[a])):r>=i.length?(a=new pb(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_b=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],vb=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],yb=new lf,bb=new U,xb=new U;function Sb(e,t,n){let r=new s_,i=new H,a=new H,o=new rf,s=new c0,c=new l0,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new a0({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:hb,fragmentShader:gb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new gh;m.setAttribute(`position`,new eh(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new q(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new of(i.x,i.y,{format:vc,type:ac,minFilter:Ss,magFilter:Ss,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new y_(i.x,i.y,ic),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=mc,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ys,d.map.depthTexture.magFilter=ys}else l.isPointLight?(d.map=new ay(i.x),d.map.depthTexture=new b_(i.x,rc)):(d.map=new of(i.x,i.y),d.map.depthTexture=new y_(i.x,i.y,rc)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=mc,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ss,d.map.depthTexture.magFilter=Ss):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ys,d.map.depthTexture.magFilter=ys);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),bb.setFromMatrixPosition(l.matrixWorld),e.position.copy(bb),xb.copy(e.position),xb.add(_b[t]),e.up.copy(vb[t]),e.lookAt(xb),e.updateMatrixWorld(),n.makeTranslation(-bb.x,-bb.y,-bb.z),yb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(yb,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new of(i.x,i.y,{format:vc,type:ac}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Cb(e,t){let n=new function(){let t=!1,n=new rf,r=null,i=new rf(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ed[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new vp(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new rf().fromArray(ne),ae=new rf().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new vp(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function wb(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):bu(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?pu:yd.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[gs]:e.REPEAT,[_s]:e.CLAMP_TO_EDGE,[vs]:e.MIRRORED_REPEAT},oe={[ys]:e.NEAREST,[bs]:e.NEAREST_MIPMAP_NEAREST,[xs]:e.NEAREST_MIPMAP_LINEAR,[Ss]:e.LINEAR,[Cs]:e.LINEAR_MIPMAP_NEAREST,[ws]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Tu(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ys,s=s!==1003&&s!==1006&&a.mipmaps.length>0?bs:ys),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=yd.getPrimaries(yd.workingColorSpace),r=o.colorSpace===``?null:yd.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=xe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===hc,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&de(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=ey(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=ey(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=yd.getPrimaries(yd.workingColorSpace),r=o.colorSpace===``?null:yd.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ce(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===hc,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(yd.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Tb(e,t){return{convert:function(n,r=``){let i,a=yd.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e8=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,t8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new x_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new a0({vertexShader:Eb,fragmentShader:e8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new b1(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},n8=class extends td{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new t8,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new uv;T.viewport=new rf;let E=new uv;E.viewport=new rf;let D=[T,E],O=new gv,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new pp,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new pp,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new pp,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?hc:mc,a=_.stencil?cc:rc);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new of(d.textureWidth,d.textureHeight,{format:pc,type:Ts,depthTexture:new y_(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new of(f.framebufferWidth,f.framebufferHeight,{format:pc,type:Ts,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=id*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new ny;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new uv,o.layers.enable(n),o.viewport=new rf,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new x_,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},r8=new lf,i8=new W;i8.set(-1,0,0,0,1,0,0,0,1);function a8(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(r8.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(i8),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,t0(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function o8(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var s8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),c8=null;function l8(){return c8===null&&(c8=new xg(s8,16,16,vc,ac),c8.name=`DFG_LUT`,c8.minFilter=Ss,c8.magFilter=Ss,c8.wrapS=_s,c8.wrapT=_s,c8.generateMipmaps=!1,c8.needsUpdate=!0),c8}var u8=class{constructor(e={}){let{canvas:t=xu(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ts}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([bc,yc,_c]),g=new Set([Ts,rc,tc,cc,oc,sc]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=du;let j=0,ee=0,M=null,te=-1,ne=null,re=new rf,ie=new rf,ae=null,oe=new vp(0),se=0,ce=t.width,le=t.height,ue=1,de=null,fe=null,pe=new rf(0,0,ce,le),me=new rf(0,0,ce,le),he=!1,ge=new s_,_e=new l_,ve=!1,ye=!1,be=new lf,xe=new U,Se=new rf,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return M===null?ue:1}let N=n;function Ee(e,n){return t.getContext(e,n)}let et,tt,P,nt,F,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,Ct,!1),t.addEventListener(`webglcontextrestored`,I,!1),t.addEventListener(`webglcontextcreationerror`,wt,!1),N===null){let t=`webgl2`;if((N=Ee(t,e))===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}xt()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ct,!1),t.removeEventListener(`webglcontextrestored`,I,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),V(`WebGLRenderer: `+e.message),e}function xt(){et=new d2(N),et.init(),vt=new Tb(N,et),tt=new Cy(N,et,e,vt),P=new Cb(N,et),tt.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),O=N.createFramebuffer(),k=N.createFramebuffer(),A=N.createFramebuffer(),nt=new m2(N),F=new rb,rt=new wb(N,et,P,F,tt,vt,nt),it=new u2(T),at=new ry(N),yt=new xy(N,at),ot=new f2(N,at,nt,yt),st=new g2(N,ot,at,yt,nt),ht=new h2(N,tt,rt),ft=new wy(F),ct=new nb(T,it,et,tt,yt,ft),lt=new a8(T,F),ut=new sb,dt=new mb(et),mt=new by(T,it,P,st,p,s),pt=new Sb(T,st,tt),bt=new o8(N,nt,tt,P),gt=new Sy(N,et,nt),_t=new p2(N,et,nt),nt.programs=ct.programs,T.capabilities=tt,T.extensions=et,T.properties=F,T.renderLists=ut,T.shadowMap=pt,T.state=P,T.info=nt}m!==1009&&(w=new v2(m,t.width,t.height,o,r,i));let St=new n8(T,N);this.xr=St,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=et.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=et.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&e!==ue&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){St.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),P.viewport(re.copy(pe).multiplyScalar(Te()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),P.scissor(ie.copy(me).multiplyScalar(Te()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){P.setScissorTest(he=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=mt.getClearColor(),r=mt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferiv(N.COLOR,0,v))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ct,!1),t.removeEventListener(`webglcontextrestored`,I,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),w!==null&&w.dispose(),mt.dispose(),ut.dispose(),dt.dispose(),rt.dispose(),F.dispose(),it.dispose(),st.dispose(),ot.dispose(),yt.dispose(),bt.dispose(),ct.dispose(),St.dispose(),St.removeEventListener(`sessionstart`,tn),St.removeEventListener(`sessionend`,nn),rn.stop()};function Ct(e){e.preventDefault(),Cu(`WebGLRenderer: Context Lost.`),E=!0}function I(){Cu(`WebGLRenderer: Context Restored.`),E=!1;let e=nt.autoReset,t=pt.enabled,n=pt.autoUpdate,r=pt.needsUpdate,i=pt.type;xt(),nt.autoReset=e,pt.enabled=t,pt.autoUpdate=n,pt.needsUpdate=r,pt.type=i}function wt(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Tt(e){let t=e.target;t.removeEventListener(`dispose`,Tt),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&ct.releaseShaderCache(e)})(e),F.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=L(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ot.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;yt.setup(i,r,s,n,c);let h,g=gt;if(c!==null&&(h=at.get(c),(g=_t).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Te()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(et.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?at.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Et(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ve===!0&&ft.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,dn(e,t,r),e.side=0,e.needsUpdate=!0,dn(e,t,r),e.side=2):dn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=dt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ye=this.localClippingEnabled,(ve=ft.init(this.clippingPlanes,ye))===!0&&ft.setGlobalState(this.clippingPlanes,t),D!==null&&pt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Et(o,n,t,e),r.add(o)}else Et(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}et.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let en=null;function tn(){rn.stop()}function nn(){rn.start()}let rn=new ny;rn.setAnimationLoop(function(e){en&&en(e)}),typeof self<`u`&&rn.setContext(self),this.setAnimationLoop=function(e){en=e,St.setAnimationLoop(e),e===null?rn.stop():rn.start()},St.addEventListener(`sessionstart`,tn),St.addEventListener(`sessionend`,nn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=St.enabled===!0&&St.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(t),t=St.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=dt.get(e,C.length),x.init(t),x.state.textureUnits=rt.getTextureUnits(),C.push(x),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):ge.setFromProjectionMatrix(be,_u,t.reversedDepth),ye=this.localClippingEnabled,ve=ft.init(this.clippingPlanes,ye),b=ut.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&an(e,t,-1/0,T.sortObjects)}an(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,fe),(we=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1)&&mt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ft.beginShadows();let i=x.state.shadowsArray;if(pt.render(i,e,t),ve===!0&&ft.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)sn(n,r,e,i[t]);we&&mt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];on(b,e,n,n.viewport)}}else r.length>0&&sn(n,r,e,t),we&&mt.render(e),on(b,e,t)}M!==null&&ee===0&&(rt.updateMultisampleRenderTarget(M),rt.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),yt.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],rt.setTextureUnits(x.state.textureUnits),ve===!0&&ft.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function an(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let i=st.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Se.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=st.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Se.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Se.z,s,t)}}else a.visible&&b.push(e,i,a,n,Se.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)an(i[e],t,n,r)}function on(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ve===!0&&ft.setGlobalState(T.clippingPlanes,n),r&&P.viewport(re.copy(r)),i.length>0&&cn(i,t,n),a.length>0&&cn(a,t,n),o.length>0&&cn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=et.has(`EXT_color_buffer_half_float`)||et.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new of(1,1,{generateMipmaps:!0,type:e?ac:Ts,minFilter:ws,samples:Math.max(4,tt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yd.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),we&&mt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ve===!0&&ft.setGlobalState(T.clippingPlanes,r),cn(e,n,r),rt.updateMultisampleRenderTarget(a),rt.updateRenderTargetMipmap(a),et.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ln(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(rt.updateMultisampleRenderTarget(a),rt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ln(o,t,n,s,l,c)}}function ln(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function un(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function dn(e,t,n){t.isScene!==!0&&(t=Ce);let r=F.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ct.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=it.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Tt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return mn(e,s),d}else s.uniforms=ct.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ft.uniform),mn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=un(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function fn(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=dn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function pn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=e6.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function mn(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function L(e,t,n,r,i){t.isScene!==!0&&(t=Ce),rt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:yd.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=it.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),b=x.state.lights;if(ve===!0&&(ye===!0||e!==ne)){let t=e===ne&&r.id===te;ft.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ft.numPlanes||v.numIntersection!==ft.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===un(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?fn(r,t,i,s,h):dn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(P.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(N,`projectionMatrix`,e.projectionMatrix),A.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(N,xe.setFromMatrixPosition(e.matrixWorld)),tt.logarithmicDepthBuffer&&A.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(N,`sunShadowMap`,b.state.sunShadowMap,rt),b.state.directionalShadowMap.length>0&&A.setValue(N,`directionalShadowMap`,b.state.directionalShadowMap,rt),b.state.spotShadowMap.length>0&&A.setValue(N,`spotShadowMap`,b.state.spotShadowMap,rt),b.state.pointShadowMap.length>0&&A.setValue(N,`pointShadowMap`,b.state.pointShadowMap,rt)),i.isSkinnedMesh){A.setOptional(N,i,`bindMatrix`),A.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(N,`boneTexture`,e.boneTexture,rt))}i.isBatchedMesh&&(A.setOptional(N,i,`batchingTexture`),A.setValue(N,`batchingTexture`,i._matricesTexture,rt),A.setOptional(N,i,`batchingIdTexture`),A.setValue(N,`batchingIdTexture`,i._indirectTexture,rt),A.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(N,`batchingColorTexture`,i._colorsTexture,rt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ht.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=l8()),O){if(A.setValue(N,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&hn(j,k),a&&r.fog===!0&&lt.refreshFogUniforms(j,a),lt.refreshMaterialUniforms(j,r,ue,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}e6.upload(N,pn(v),j,rt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(e6.upload(N,pn(v),j,rt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(N,`center`,i.center),A.setValue(N,`modelViewMatrix`,i.modelViewMatrix),A.setValue(N,`normalMatrix`,i.normalMatrix),A.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];bt.update(n,w),bt.bind(n,w)}}return w}function hn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,P.viewport(re),P.scissor(ie),P.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)rt.setupRenderTarget(e);else if(o.__hasExternalTextures)rt.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);rt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&rt.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(pe).multiplyScalar(ue).round(),ie.copy(me).multiplyScalar(ue).round(),ae=he;if(n!==0&&(r=O),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(re),P.scissor(ie),P.setScissorTest(ae),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}te=-1};function gn(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=tt.textureFormatReadable(e.format),t.__typeReadable=tt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=gn(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,vt.convert(c),vt.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=gn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,vt.convert(u),vt.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Eu(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;rt.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=vt.convert(t.format),_=vt.convert(t.type),v;t.isData3DTexture?(rt.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(rt.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(rt.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,k),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&rt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?rt.setTextureCube(e,0):e.isData3DTexture?rt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?rt.setTexture2DArray(e,0):rt.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,P.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _u}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yd._getDrawingBufferColorSpace(e),t.unpackColorSpace=yd._getUnpackColorSpace()}},d8=new URL(`plover-CCEQ48-b.jpg`,import.meta.url).href,f8=e=>document.querySelector(e),p8=`#ffb868`,m8=`#eef0f3`,h8=[`S`,`SW`,`W`,`NW`,`N`,`NE`,`E`,`SE`],g8=e=>`${e<100?Math.round(e):Math.round(e/10)*10} m`,_8=e=>`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`,v8=e=>`${Math.round(e)} ${Math.round(e)===1?`litre`:`litres`}`,y8=class{c;g;was=new Map;v=new U;constructor(e){this.c=e,this.g=e.getContext(`2d`),f8(`#old img`).src=d8}put(e,t){this.was.get(e)!==t&&(this.was.set(e,t),f8(e).textContent=t)}draw(e,t,n,r){document.body.classList.toggle(`playing`,n),document.body.classList.toggle(`finder`,!!r),document.body.classList.toggle(`choosing`,e.phase===`report`&&e.step_===`choose`);let i=Math.min(devicePixelRatio,2),a=innerWidth,o=innerHeight,s=this.c,c=this.g;if((s.width!==Math.round(a*i)||s.height!==Math.round(o*i))&&(s.width=Math.round(a*i),s.height=Math.round(o*i)),c.setTransform(i,0,0,i,0,0),c.clearRect(0,0,a,o),!n)return;let l=e.goal(),u=l.mark&&l.mark!==es?[l.mark,es]:[es],d=t=>Math.hypot(t.x-e.wren.x,t.z-e.wren.z);r?this.finder(a,o,r.place,r.live):e.phase!==`report`&&e.phase!==`asleep`&&e.phase!==`done`&&(this.compass(e,t,a,l.mark),e.signal&&this.point(e.signal.age,u,t,a,o,d));let f=e.phase===`day`,p=Math.max(0,Math.ceil((1-e.t)*e.long));f8(`#clock`).hidden=!f,f&&this.put(`#left`,_8(p)),f8(`#goal`).hidden=!l.text,this.put(`#goal b`,l.text),this.put(`#goal span`,l.mark&&d(l.mark)>9?`${l.mark.name}, ${g8(d(l.mark))}`:``),this.put(`#goal em`,l.left===void 0?``:`${_8(Math.ceil(l.left))} left`),this.put(`#goal small`,l.also??``),f8(`#who`).classList.toggle(`on`,e.phase===`asleep`&&e.time>.7||e.phase===`dark`&&e.since<1.5);let m=f8(`#say`),h=e.line;m.hidden=!h,h&&(this.put(`#say b`,oe(h.id)?`Sato, live from the ship`:`Nora, recording from Earth`),this.put(`#say span`,ae[h.id]),m.classList.toggle(`noise`,ae[h.id].startsWith(`(`))),f8(`#cells`).hidden=e.phase===`report`||e.phase===`done`;for(let t=0;t<5;t++){let n=String(Math.round(Math.max(0,Math.min(1,e.cells-t))*20)/20);this.was.get(`c${t}`)!==n&&(this.was.set(`c${t}`,n),document.querySelectorAll(`#cells i`)[t].style.setProperty(`--full`,n))}let g=e.phase===`report`||e.phase===`done`||e.phase===`asleep`,_=e.kettle;if(f8(`#flask`).hidden=g||!e.tip,this.put(`#flask b`,v8(e.carried)),document.querySelector(`#flask i`).style.setProperty(`--full`,String(Math.round(e.carried/Co.most*40)/40)),f8(`#boiler`).hidden=g||!_.out||Math.hypot(_.x-e.wren.x,_.z-e.wren.z)>40,this.put(`#boiler b`,v8(_.load)),f8(`#tank`).hidden=e.phase===`asleep`||e.phase===`done`||Math.hypot(Tr.x-e.wren.x,Tr.z-e.wren.z)>30,this.put(`#tank b`,`${Math.round(e.tank)} of 40 litres`),f8(`#sketch`).hidden=!r,r){let t=e.wren.z>250,n=e.known;this.put(`#sketch b`,t?`The Shelf`:`Site A`),f8(`#penwater`).className=`box${t?n.shelf?` on`:r.shelf?` on pencil`:``:n.ring||n.wall?` on`:r.ice?` on pencil`:``}`,f8(`#penground`).className=`box${!t||n.ground===`clear`?` on`:n.ground===`boulders`||r.ground===`boulders`?` cross`:r.ground===`clear`?` on pencil`:``}`}let v=e.asks.note,y=f8(`#note`);y.classList.toggle(`up`,!!v),v&&(this.put(`#note span`,v.text),this.put(`#note small`,v.done?`Done`:`Missed`),y.classList.toggle(`missed`,!v.done),y.querySelector(`i`).className=`box${v.done?` on`:``}`),this.old(e,r,a,o)}old(e,t,n,r){let i=f8(`#old`),a=Math.hypot(mt.x-e.wren.x,mt.z-e.wren.z),o=e.day===2&&e.told.has(`plover`)&&e.phase===`day`&&!(e.pictures.some(e=>e.read.fits)&&!t?.fits);if(i.hidden=!o,!o)return;let s=!!t&&a<14,c=Math.min(n,r*1.5),l=i.style;i.classList.toggle(`over`,s),i.classList.toggle(`fits`,!!t?.fits),s?(l.width=`${c}px`,l.left=`${(n-c)/2}px`,l.top=`${(r-c/1.5)/2}px`):l.width=l.left=l.top=``}point(e,t,n,r,i,a){let o=this.g,s=Math.min(1,e/.25)*Math.min(1,(Eo.marks-e)/1.2),c={x:-1e4,y:0},l=(...e)=>{let t=e.map(e=>document.querySelector(e)).find(e=>e?.checkVisibility())?.getBoundingClientRect();return{l:t?.left??r,r:t?.right??0,y:(t?.bottom??0)+56}},u=l(`#note.up`,`#goal`),d=l(`#old`,`#tank`,`#clock`);o.textAlign=`center`,o.textBaseline=`alphabetic`,o.shadowColor=`#000c`,o.shadowBlur=6;for(let e of t){if(a(e)<9)continue;let t=this.v.set(e.x,R(e.x,e.z)+e.up,e.z).applyMatrix4(n.camera.matrixWorldInverse),l=t.z>-.1,f=t.x>0;t.applyMatrix4(n.camera.projectionMatrix);let p=l||Math.abs(t.x)>.9,m=p?f?r-96:96:(t.x+1)/2*r,h=Math.max(m-90<u.r?u.y:m+90>d.l?d.y:120,Math.min(i*.62,p?i*.42:(1-t.y)/2*i)),g=Math.abs(m-c.x)<130&&Math.abs(h-c.y)<58?m<c.x?-1:1:0;p&&g&&(h=c.y+62);let _=g&&!p?m+g*18:m,v=g&&!p?h+24:h;if(o.textAlign=g&&!p?g<0?`right`:`left`:`center`,c={x:m,y:h},o.globalAlpha=s,o.fillStyle=o.strokeStyle=p8,o.lineWidth=2.5,o.font=`500 20px Barlow, sans-serif`,this.edged(o,e.name,_,v-28),o.fillStyle=m8,o.font=`500 16px Barlow, sans-serif`,this.edged(o,g8(a(e)),_,v-9),o.beginPath(),p){let e=f?1:-1;o.moveTo(m+e*56,h-34),o.lineTo(m+e*68,h-22),o.lineTo(m+e*56,h-10)}else o.moveTo(m-9,h+2),o.lineTo(m,h+11),o.lineTo(m+9,h+2);o.stroke()}o.globalAlpha=1,o.shadowBlur=0}finder(e,t,n,r){let i=this.g,a=Math.min(e,t*1.5),o=a/1.5,s=(e-a)/2,c=(t-o)/2;i.fillStyle=`#05070bd0`,i.fillRect(0,0,s,t),i.fillRect(s+a,0,s,t),i.fillRect(s,0,a,c),i.fillRect(s,c+o,a,c),i.strokeStyle=`#ffffffd0`,i.lineWidth=2;let l=a*.04;i.beginPath();for(let[e,t]of[[0,0],[1,0],[0,1],[1,1]]){let n=s+(e?a-14:14),r=c+(t?o-14:14);i.moveTo(n+(e?-l:l),r),i.lineTo(n,r),i.lineTo(n,r+(t?-l:l))}i.stroke(),this.stamp(i,n,s+30,c+o-32,19),r&&(i.font=`500 19px Barlow, sans-serif`,this.stamp(i,`Goes straight to the ship`,s+a-230,c+48,19),i.fillStyle=`#ff4a3a`,i.beginPath(),i.arc(s+a-244,c+42,6.5,0,7),i.fill())}stamp(e,t,n,r,i){e.font=`500 ${i}px Barlow, sans-serif`,e.textAlign=`left`,e.textBaseline=`alphabetic`,e.shadowColor=`#000c`,e.shadowBlur=i*.3,e.fillStyle=`#ffd9a0`,this.edged(e,t,n,r,i*.13),e.shadowBlur=0}edged(e,t,n,r,i=3){e.save(),e.strokeStyle=`#05070bb0`,e.lineWidth=i,e.lineJoin=`round`,e.strokeText(t,n,r),e.restore(),e.fillText(t,n,r)}compass(e,t,n,r){let i=this.g,a=Math.min(230,n/2-44-Math.min(290,n*.26)),o=Math.PI*.62,s=e.wren,c=e=>{let r=Math.atan2(Math.sin(t.yaw-e),Math.cos(t.yaw-e));return{x:n/2+Math.max(-1,Math.min(1,r/o))*a,side:Math.abs(r)>o?Math.sign(r):0,fade:1-Math.min(1,Math.abs(r)/o)**3}};i.textAlign=`center`,i.textBaseline=`middle`,i.shadowColor=`#000c`,i.shadowBlur=5,i.fillStyle=m8;for(let e=0;e<24;e++){let t=c(-e/24*Math.PI*2);t.side||(i.globalAlpha=t.fade,e%3==0?(i.font=`500 ${e%6?14:18}px Barlow, sans-serif`,i.fillText(h8[e/3],t.x,24)):i.fillRect(t.x-.75,20,1.5,8))}i.font=`500 14px Barlow, sans-serif`;let l=(e,t=0)=>{if(!e||Math.hypot(e.x-s.x,e.z-s.z)<14)return null;let r=c(Math.atan2(-(e.x-s.x),-(e.z-s.z))),o=i.measureText(e.name).width/2,l=r.x-r.side*(16+t);return{x:l,side:r.side,name:e.name,wide:o,mid:Math.max(n/2-a+o,Math.min(n/2+a-o,l))}},u=l(r),d=r===es?null:l(es),f=e=>{let t=n/2+e*a;i.lineWidth=2.5,i.beginPath(),i.moveTo(t-e*5,39),i.lineTo(t,45),i.lineTo(t-e*5,51),i.stroke()},p=(e,t)=>this.edged(i,e,t,64);if(d){let e=!!u&&!!d.side&&u.side===d.side;if(e)d.x-=d.side*24,d.mid=d.x;else if(u&&Math.abs(d.x-u.x)<22){let e=d.side||u.side;d.x=u.x+22*(e?-e:d.x<u.x?-1:1),d.mid=d.x}i.globalAlpha=.9,i.fillStyle=i.strokeStyle=m8,i.lineWidth=1.8;let t=d.x;i.beginPath(),i.moveTo(t-8,52),i.arc(t,47,8,Math.PI,0),i.lineTo(t+8,52),i.closePath(),i.moveTo(t-2.5,52),i.lineTo(t-2.5,47),i.lineTo(t+2.5,47),i.lineTo(t+2.5,52),i.stroke(),d.side&&!e&&f(d.side),(!u||Math.abs(u.mid-d.mid)>u.wide+d.wide+10)&&p(d.name,d.mid)}u&&(i.globalAlpha=1,i.fillStyle=i.strokeStyle=p8,i.beginPath(),i.moveTo(u.x,36),i.lineTo(u.x+8,52),i.lineTo(u.x-8,52),i.closePath(),i.save(),i.strokeStyle=`#05070bb0`,i.lineWidth=3,i.stroke(),i.restore(),i.fill(),u.side&&f(u.side),p(u.name,u.mid)),i.globalAlpha=1,i.shadowBlur=0}},b8=1024,x8={x:196,z:-62,radius:4.2},S8={x:236,z:-118,radius:21,depth:22},C8=Math.hypot(x8.x-S8.x,x8.z-S8.z),w8=(x8.x-S8.x)/C8,T8=(x8.z-S8.z)/C8;S8.x+w8*17.4,S8.z+T8*17.4,Math.atan2(-w8,-T8),-w8,-T8;var E8=1.5;function ex(e){let t=Math.cos(e.yaw),n=Math.sin(e.yaw),r=Math.cos(e.pitch),i=Math.sin(e.pitch),a=Math.tan(e.fov*Math.PI/360);return o=>{let s=o.x-e.x,c=o.y-e.y,l=o.z-e.z,u=-n*r*s+i*c-t*r*l,d=t*s-n*l,f=n*i*s+r*c+t*i*l;return{x:d/Math.abs(u)/(a*E8),y:f/Math.abs(u)/a,depth:u}}}var tx=640;function nx(e,t){let n=n=>Math.hypot(e-n.x,t-n.z);return D(e,t)?`CANYON`:t>p.z+46?`SHELF`:n(I)<22?`LANDER`:n(Tt)<78?`SITE A`:En(e,t)>.5?`DUNES`:n(en)<60?`MESA`:n(wt)<60?`HILL`:`VALLEY`}function rx(e,t){let{at:n,clear:r,balls:i,inside:a,big:o}=ix(e,t.stones),s=[],c=[];for(let e of i){let i=n(e);if(!a(i)||!r(e,e.s.id))continue;let l=o(e.r*2,i.depth);if(l<9)continue;let u=!t.dark&&e.s.lit;((so(e.s)&&!u||e.s.slept&&t.moon>.5)&&l>=15?s:c).push(e.s)}return{alive:s,rocks:c}}function ix(e,t){let n=ex(e),r=Math.tan(e.fov*Math.PI/360),i={x:e.x,y:e.y,z:e.z},a=e=>e.depth>.1&&Math.abs(e.x)<.98&&Math.abs(e.y)<.98,o=(e,t)=>e/(t*r)*tx,s=t.filter(e=>!e.below).map(e=>({s:e,x:e.x,y:e.y+e.r*.95,z:e.z,r:e.r*1.1}));return{at:n,eye:i,inside:a,big:o,balls:s,clear:(e,t=-1)=>{let n=e.x-i.x,r=e.y-i.y,a=e.z-i.z,o=Math.hypot(n,r,a);for(let e of s){if(e.s.id===t)continue;let s=((e.x-i.x)*n+(e.y-i.y)*r+(e.z-i.z)*a)/(o*o);if(s>.02&&s<.985&&Math.hypot(i.x+n*s-e.x,i.y+r*s-e.y,i.z+a*s-e.z)<e.r)return!1}return lr(i,e,.3)}}}function ax(e,t){let{at:n,eye:r,inside:i,big:a,clear:o}=ix(e,t.stones),{alive:s,rocks:c}=rx(e,t),l=0,u=(e,t=-1)=>i(n(e))&&o(e,t),d=(e,t,n=.62)=>{let r=L.x+L.nx*n+L.nz*e,i=L.z+L.nz*n-L.nx*e;return{x:r,y:R(r,i)+t,z:i}},f=0,p=0;for(let e of[-.9,-.45,0,.45,.9]){u(d(e,.12,.95))&&f++;for(let t of[.6,1.2])u(d(e,t))&&p++}let m=a(L.wide,Math.hypot(L.x-r.x,L.z-r.z))>26;for(let e of yn){let t={x:e.x,y:R(e.x,e.z)+.35,z:e.z};u(t)&&a(.8,n(t).depth)>24&&l++}let h=0,g=0;for(let e of[-.5,-.25,0,.25,.5]){let t=cx(e);for(let n of[8,13,18])u({x:Et.x+Math.sin(e)*(t-4.4),y:R(Et.x+Math.sin(e)*(t+3),Et.z+Math.cos(e)*(t+3))-n,z:Et.z+Math.cos(e)*(t-4.4)})&&(g++,n===18&&h++)}if(g<4)for(let e=0;e<6.28;e+=.7){let t=cx(e);u({x:Et.x+Math.sin(e)*(t-1.6),y:R(Et.x+Math.sin(e)*(t+3),Et.z+Math.cos(e)*(t+3))-3,z:Et.z+Math.cos(e)*(t-1.6)})&&g++}let _=e=>({x:r.x+e.x*4e3,y:r.y+e.y*4e3,z:r.z+e.z*4e3}),v=(e,t,o,s)=>{let c={x:e.x,y:R(e.x,e.z)+t,z:e.z},l=n(c);return i(l)&&a(o,l.depth)>s&&lr(r,c,.8)},y=0;for(let t=0;t<30;t++){let n=e.yaw+(t%6/5-.5)*e.fov*.024,r=8+t*4,i={x:e.x-Math.sin(n)*r,z:e.z-Math.cos(n)*r};En(i.x,i.z)>.6&&u({...i,y:R(i.x,i.z)+.3})&&y++}let b=ox(e,u,n),x=Math.cos(e.pitch),S=e.pitch>0&&lr(r,{x:r.x-Math.sin(e.yaw)*x*260,y:r.y+Math.sin(e.pitch)*260,z:r.z-Math.cos(e.yaw)*x*260},1),C=t.ship;return{ship:!!C&&i(n(_(C)))&&lr(r,{x:r.x+C.x*330,y:r.y+C.y*330,z:r.z+C.z*330},1),sky:S,ice:m&&f>=3&&p>=3,blue:m&&p>=3||b.blue,wall:h>=2,alive:s.length,rocks:c.length,dead:l,panel:v(gn,.2,1,34),pit:g>=4,sunset:Math.abs(t.sun.y)<.17&&i(n(_(t.sun)))&&lr(r,{x:r.x+t.sun.x*200,y:r.y+Math.max(.03,t.sun.y)*200,z:r.z+t.sun.z*200},1),dunes:y>=7,canyon:D(e.x,e.z),lander:v(I,1.8,2.6,26),kettle:!!t.kettle&&v(t.kettle,.9,1.2,26),rock:v(Tt,12,20,60)||v(Tt,26,20,60),place:nx(e.x,e.z),shelf:b.shelf,ground:b.ground,fits:yt(e),shield:v(gt,.8,2.4,40),moon:t.moon>.5}}function ox(e,t,n){if(e.z<p.z)return{shelf:!1,blue:!1,ground:null};let r=0,i=0;for(let e=p.x-70;e<=p.x+70;e+=2.5){let n=w(e),a=R(e,n.z);t({x:e,y:a+.35,z:n.z-.5})&&r++;for(let r of[4,8])t({x:e,y:a+r,z:n.z-.25+r*.22})&&i++}let a=M.x-e.x,o=M.z-e.z,s=Math.hypot(a,o)||1,c=[-te[0],0,te[0]].every(e=>{let n=M.x+a/s*e,r=M.z+o/s*e;return t({x:n,y:R(n,r)+.1,z:r})}),l=Math.tan(e.fov*Math.PI/360),u=re.some(e=>{if(Math.hypot(e.x-M.x,e.z-M.z)>te[0])return!1;let t=n({x:e.x,y:R(e.x,e.z)+e.r*.5,z:e.z}),r=e.r/(t.depth*l);return t.depth>.1&&Math.abs(t.x)-r/1.5<1&&Math.abs(t.y)-r<1});return{shelf:r>=3&&i>=4,blue:r<3&&i>=4,ground:c?u?`boulders`:`clear`:null}}var sx=new Map;function cx(e){let t=sx.get(e);if(t===void 0){for(t=6;t<34&&Cn(Et.x+Math.sin(e)*t,Et.z+Math.cos(e)*t)<0;)t+=.25;sx.set(e,t)}return t}var lx={1:[`dawn1`,`dawn2`,`drive1`,`heater`,`way1`,`way2`,`rock1`,`rock2`,`rock3`,`home`,`eve`,`s_hi`,`s_ask`,`s_see`,`s_bye`],2:[`plover1`,`plover2`,`eve2`,`s2_hi`,`s2_ask`,`s2_see`,`s2_bye`],3:[`shelf1`,`shelf2`,`shelf3`,`eve3`]},ux=e=>({ship:!1,sky:!1,ice:!1,blue:!1,wall:!1,alive:0,rocks:0,dead:0,panel:!1,pit:!1,sunset:!1,dunes:!1,canyon:!1,lander:!1,kettle:!1,rock:!1,place:`SITE A`,shelf:!1,ground:null,fits:!1,shield:!1,moon:!1,...e}),dx={1:{sent:!0,pictures:[ux({ice:!0,blue:!0})],water:10,clean:!1,live:[],sniffed:!1},2:{sent:!0,pictures:[ux({fits:!0,dunes:!0,place:`DUNES`})],water:40,clean:!1,live:[],sniffed:!1}};function fx(e){if(e<2)return;let t=se,n=[],r=[];for(let i=2;i<=e;i++){let a=dx[i-1]??dx[2],o=t;r.push(...lx[i-1]??[]),t=le(o,a),n=he(i,o,t,a,new Set(r)),i<e&&r.push(...n)}return{day:e,known:t,say:n,said:r,woken:[],white:[],out:[],lost:0,tip:!0,tank:e===2?dx[1].water:0,dusty:e===2,open:0,block:!1,pictures:[],count:0,seen:{ice:!0,ring:!0,rock:!0,hole:!0}}}var px=()=>new Promise(e=>{try{let t=indexedDB.open(`safe-to-land`,1);t.onupgradeneeded=()=>t.result.createObjectStore(`dawns`),t.onerror=()=>e(null),t.onsuccess=()=>{try{e(t.result.transaction(`dawns`,`readwrite`).objectStore(`dawns`))}catch{e(null)}}}catch{e(null)}}),mx=e=>px().then(t=>new Promise(n=>{if(!t)return n(null);try{let r=e(t);r.onsuccess=()=>n(r.result),r.onerror=()=>n(null)}catch{n(null)}}));async function hx(e){await mx(t=>(t.delete(IDBKeyRange.lowerBound(e.day,!0)),t.put(e,e.day)))}var gx=()=>mx(e=>e.getAll()).then(e=>e??[]),_x=new URL(`alive1-C4IfDaIm.mp3`,import.meta.url).href,vx=new URL(`alive2-DlxA18SY.mp3`,import.meta.url).href,yx=new URL(`alive3-D4sfWnZe.mp3`,import.meta.url).href,bx=new URL(`alive4-NxKLHyp0.mp3`,import.meta.url).href,xx=new URL(`argue-Bd5P3jta.mp3`,import.meta.url).href,Sx=new URL(`blue-DXci83-A.mp3`,import.meta.url).href,Cx=new URL(`crop-BNmHp0uu.mp3`,import.meta.url).href,wx=new URL(`dawn1-C_dtOVcQ.mp3`,import.meta.url).href,Tx=new URL(`dawn2-Bgt5GYlt.mp3`,import.meta.url).href,Ex=new URL(`dead-Bt4YhiEo.mp3`,import.meta.url).href,e5=new URL(`drive1-DShxq-sJ.mp3`,import.meta.url).href,t5=new URL(`dunes-BDJM9-eq.mp3`,import.meta.url).href,n5=new URL(`found1-CWcYZEA7.mp3`,import.meta.url).href,r5=new URL(`found2-pdaWLxFc.mp3`,import.meta.url).href,i5=new URL(`found3-zq7kOL87.mp3`,import.meta.url).href,a5=new URL(`good-LHoVHHa2.mp3`,import.meta.url).href,o5=new URL(`home-J6ozl1rk.mp3`,import.meta.url).href,s5=new URL(`none1-BuLAHGt_.mp3`,import.meta.url).href,c5=new URL(`other-Do594kAr.mp3`,import.meta.url).href,l5=new URL(`pan-BOCPxHOL.mp3`,import.meta.url).href,u5=new URL(`panel-DKb_5xAp.mp3`,import.meta.url).href,d5=new URL(`pit-BDPkqkot.mp3`,import.meta.url).href,f5=new URL(`radar-By7S41y6.mp3`,import.meta.url).href,p5=new URL(`ration1-CepO87Or.mp3`,import.meta.url).href,m5=new URL(`ration2-D_TywKM8.mp3`,import.meta.url).href,h5=new URL(`rock1-DgWcjDUy.mp3`,import.meta.url).href,g5=new URL(`rock2-DXhikiH_.mp3`,import.meta.url).href,_5=new URL(`rock3-DUkUgG62.mp3`,import.meta.url).href,v5=new URL(`sunset-qk3ifkJp.mp3`,import.meta.url).href,y5=new URL(`they-BhE_WHN6.mp3`,import.meta.url).href,b5=new URL(`unsent-Blou3bZV.mp3`,import.meta.url).href,x5=new URL(`wall-Do7pKxLY.mp3`,import.meta.url).href,S5={shove:.34,help:.24,small:.08,warning:15,mend:.2,fit:.7},C5=e=>e.mode.is!==`out`,w5=e=>e.tired!==null&&e.tired>=S5.warning,T5=[36,0,7,12,16,19,23,14,24,26,28,31,11,35,4,38,9,21,2,33],E5=e=>146.83*2**(T5[e.note%T5.length]/12),e7=class{c=null;out;press;wet;noise;motor;grit;wind;call=null;beat=0;nextBeat=0;quietUntil=0;grainAt=0;volume=.8;start(){if(this.c){this.c.resume();return}let e=this.c=new AudioContext,t=this.press=e.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=4,t.connect(e.destination),this.out=e.createGain(),this.out.gain.value=this.volume,this.out.connect(t),this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let n=this.noise.getChannelData(0),r=0;for(let e=0;e<n.length;e++)r=(r+.03*(Math.random()*2-1))/1.03,n[e]=r*9;let i=e.createBuffer(2,e.sampleRate*2.6,e.sampleRate);for(let e of[0,1]){let t=i.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3.2}let a=e.createConvolver();a.buffer=i,this.wet=e.createGain(),this.wet.gain.value=.5,this.wet.connect(a).connect(this.out);let o=(t,n)=>{let r=e.createBufferSource(),i=e.createBiquadFilter(),a=e.createGain();return r.buffer=this.noise,r.loop=!0,i.type=t,i.frequency.value=n,a.gain.value=0,r.connect(i).connect(a).connect(this.out),r.start(),{gain:a,band:i}};this.grit=o(`bandpass`,420);let s=o(`lowpass`,130);this.wind=s.gain,this.wind.gain.value=.1;let c=e.createBiquadFilter(),l=e.createGain();c.type=`lowpass`,c.frequency.value=300,l.gain.value=0,c.connect(l).connect(this.out),this.motor={cut:c,gain:l,osc:[`sawtooth`,`triangle`,`triangle`].map(t=>{let n=e.createOscillator();return n.type=t,n.connect(c),n.start(),n})}}pause(e){this.c&&(e?this.c.suspend():this.c.resume())}set loud(e){this.volume=e,this.c&&this.to(this.out.gain,e)}to(e,t,n=.06){e.setTargetAtTime(t,this.c.currentTime,n)}drive(e,t,n,r){let i=this.c;if(!i)return;let a=Math.min(1,e/11),o=n&&!t?1:.25;this.to(this.motor.gain.gain,a>.02||r>0?(.022+.05*a)*o+r*.03:0,.08),this.to(this.motor.cut.frequency,240+700*a+r*500),this.motor.osc.forEach((e,t)=>this.to(e.frequency,[46,92.6,277][t]*(.7+1.5*a+r*.7),.09)),this.to(this.grit.gain.gain,n?t?.2+.5*a:.22*a:0,.05),this.to(this.grit.band.frequency,t?900+1500*a:300+500*a),n&&!t&&a>.05&&i.currentTime>this.grainAt&&(this.thump(.05+.2*Math.random()**3,500+1200*Math.random(),.04),this.grainAt=i.currentTime+.03+.12*Math.random()/(.3+a))}tone(e,t,n,r,i=0,a=0,o=.012){let s=this.c;if(!s||t<.002)return;let c=s.currentTime+i,l=s.createOscillator(),u=s.createOscillator(),d=s.createGain(),f=s.createGain(),p=s.createStereoPanner();if(l.type=`sine`,l.frequency.value=e,u.type=`triangle`,u.frequency.value=e*2.005,d.gain.value=.22,p.pan.value=Math.max(-.85,Math.min(.85,r)),a){let t=s.createOscillator(),r=s.createGain();t.frequency.value=7.5,r.gain.value=e*.025*a,t.connect(r),r.connect(l.frequency),r.connect(u.frequency),t.start(c),t.stop(c+n)}f.gain.setValueAtTime(0,c),f.gain.linearRampToValueAtTime(t,c+o),f.gain.exponentialRampToValueAtTime(3e-4,c+n),l.connect(f),u.connect(d).connect(f),f.connect(p),p.connect(this.out),p.connect(this.wet),l.start(c),u.start(c),l.stop(c+n+.05),u.stop(c+n+.05)}place(e,t){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r);return{pan:(n*Math.cos(t.yaw)-r*Math.sin(t.yaw))/(i+4),near:1/(1+(i/11)**1.6)}}thump(e,t,n,r=0){let i=this.c;if(!i)return;let a=i.currentTime+r,o=i.createBufferSource(),s=i.createBiquadFilter(),c=i.createGain();o.buffer=this.noise,s.type=`lowpass`,s.frequency.value=t,c.gain.setValueAtTime(e,a),c.gain.exponentialRampToValueAtTime(4e-4,a+n),o.connect(s).connect(c).connect(this.out),o.start(a,Math.random()*2),o.stop(a+n)}hum(e,t){let n=this.c;if(n)for(this.nextBeat<n.currentTime-1&&(this.nextBeat=n.currentTime+.05);this.nextBeat<n.currentTime+.08;){let r=Math.max(0,this.nextBeat-n.currentTime),i=this.beat++%16;if(this.nextBeat+=.37,!(n.currentTime<this.quietUntil))for(let n of e){if(!C5(n)||(n.id*5+(n.tired===null?(this.beat>>5)%3:0))%16!==i)continue;let e=this.place(n,t),a=n.tired!==null;this.tone(E5(n)*(a?.985:1),(a?.1:.075)*e.near**.8,a?1.6:2.6,e.pan,r,a?w5(n)?1.6:1:0)}}}chirpDown(){let e=this.c;if(!e||this.call)return;let t=e.createOscillator(),n=e.createGain();t.type=`triangle`,t.frequency.setValueAtTime(620,e.currentTime),t.frequency.linearRampToValueAtTime(1180,e.currentTime+1.2),n.gain.setValueAtTime(0,e.currentTime),n.gain.linearRampToValueAtTime(.1,e.currentTime+.015),t.connect(n),n.connect(this.out),n.connect(this.wet),t.start(),this.call={osc:t,gain:n}}chirpUp(e){let t=this.c,n=this.call;if(!t||!n)return;let r=t.currentTime,i=n.osc.frequency.value;this.call=null,n.osc.frequency.cancelScheduledValues(r),n.osc.frequency.setValueAtTime(i,r),n.osc.frequency.exponentialRampToValueAtTime(i*1.7,r+.09),n.gain.gain.cancelScheduledValues(r),n.gain.gain.setValueAtTime(.1+e*.001,r),n.gain.gain.exponentialRampToValueAtTime(4e-4,r+.14),n.osc.stop(r+.16)}answer(e,t,n){let r=this.place(e,t),i=E5(e)*(e.note<12&&T5[e.note]<12?2:1);this.tone(i,.16*r.near**.6,e.tired===null?.28:.5,r.pan,n,e.tired===null?0:1.4,.006),this.tone(i*1.5,.1*r.near**.6,.2,r.pan,n+.09,0,.006)}beatOf(e,t,n){let r=this.place(e,t);this.tone(E5(e),.16*r.near**.5,.4,r.pan,n,0,.006)}settled(e,t){let n=this.place(e,t);this.tone(E5(e),.13*n.near**.6,.9,n.pan,0,0,.02)}tired(e,t){let n=this.place(e,t);this.tone(E5(e),.24*n.near**.35,2.2,n.pan,0,1.4),this.tone(E5(e)*.94,.16*n.near**.35,1.8,n.pan,.5,1.4)}mended(e,t){let n=this.place(e,t);[1,1.25,1.5].forEach((t,r)=>this.tone(E5(e)*t,.13,.8,n.pan,r*.08))}gone(e,t){let n=this.c;if(!n)return;let r=this.place(e,t);[1,.89,.75,.5].forEach((t,n)=>this.tone(E5(e)*t,.22-n*.04,1.1,r.pan,n*.22,.6)),this.quietUntil=n.currentTime+4.5}hit(e,t){this.thump(1.1*e*t+.1*t,240,.34),this.thump(.6*e*t,1300,.06)}grind(e){this.thump(.5*e,150,.5),this.thump(.25*e,420,.3,.12)}hop(e){let t=this.c;if(!t)return;let n=t.createOscillator(),r=t.createGain(),i=t.currentTime;n.type=`triangle`,n.frequency.setValueAtTime(130,i),n.frequency.exponentialRampToValueAtTime(150+e*60,i+.16),r.gain.setValueAtTime(.09,i),r.gain.exponentialRampToValueAtTime(5e-4,i+.2),n.connect(r).connect(this.out),n.start(),n.stop(i+.22),this.thump(.3,700,.08)}land(e){this.thump(Math.min(1.2,.2+e*.16),260,.3),this.thump(Math.min(.5,e*.07),1500,.12)}gift(){[0,4,7,12].forEach((e,t)=>this.tone(293.7*2**(e/12),.12,.7,0,t*.07))}sing(e,t){let n=this.c;n&&(this.quietUntil=n.currentTime+13,e.filter(C5).sort((e,t)=>E5(e)-E5(t)).forEach((e,n)=>{let r=this.place(e,t),i=E5(e);this.tone(i,.16,5.5,r.pan,n*.11,0,.5),this.tone(i,.13,7.5,r.pan,4+n*.03,0,1.6)}),this.tone(73.4,.34,12,0,.2,0,2))}},t7=Object.assign({"./voice/alive1.mp3":_x,"./voice/alive2.mp3":vx,"./voice/alive3.mp3":yx,"./voice/alive4.mp3":bx,"./voice/argue.mp3":xx,"./voice/blue.mp3":Sx,"./voice/crop.mp3":Cx,"./voice/dawn1.mp3":wx,"./voice/dawn2.mp3":Tx,"./voice/dead.mp3":Ex,"./voice/drive1.mp3":e5,"./voice/dunes.mp3":t5,"./voice/found1.mp3":n5,"./voice/found2.mp3":r5,"./voice/found3.mp3":i5,"./voice/good.mp3":a5,"./voice/home.mp3":o5,"./voice/none1.mp3":s5,"./voice/other.mp3":c5,"./voice/pan.mp3":l5,"./voice/panel.mp3":u5,"./voice/pit.mp3":d5,"./voice/radar.mp3":f5,"./voice/ration1.mp3":p5,"./voice/ration2.mp3":m5,"./voice/rock1.mp3":h5,"./voice/rock2.mp3":g5,"./voice/rock3.mp3":_5,"./voice/sunset.mp3":v5,"./voice/they.mp3":y5,"./voice/unsent.mp3":b5,"./voice/wall.mp3":x5}),n7=1.3,r7=[36,0,7,12,16,19,23,14,24,26,28,31,11],i7=e=>146.83*2**(r7[e.id%r7.length]/12),a7=class extends e7{hiss=null;rumble=null;next=0;turn=0;voice;duck;said=new Map;saying=[];spoke=-9;start(){let e=this.c;super.start();let t=this.c;if(e||!t)return;this.duck=t.createGain(),this.out.disconnect(),this.out.connect(this.duck).connect(this.press),this.voice=t.createGain(),this.voice.gain.value=this.volume*n7,this.voice.connect(this.press);for(let[e,n]of Object.entries(t7))fetch(n).then(e=>e.arrayBuffer()).then(e=>t.decodeAudioData(e)).then(t=>this.said.set(e.slice(8,-4),t));let n=(e,n)=>{let r=t.createBufferSource(),i=t.createBiquadFilter(),a=t.createGain();return r.buffer=this.noise,r.loop=!0,i.type=e,i.frequency.value=n,a.gain.value=0,r.connect(i).connect(a).connect(this.out),r.start(0,Math.random()*2),{gain:a,band:i}};this.hiss=n(`highpass`,1800),this.rumble=n(`lowpass`,90).gain}air(e,t,n){this.c&&this.hiss&&(this.to(this.hiss.gain.gain,e*1.6,.12),this.to(this.rumble.gain,t*.9,.4),this.to(this.wind.gain,.06+.12*n,.8))}reply(e,t,n=!1){let r=this.place(e,t),i=i7(e)*(r7[e.id%13]<12?2:1),a=(n?.32:1)*r.near**.6;this.tone(i,.16*a,n?.7:.28,r.pan,0,0,n?.06:.006),n||this.tone(i*1.5,.1*a,.2,r.pan,.09,0,.006)}clang(){[196,311,467,742].forEach((e,t)=>this.tone(e,.17/(t+1),2.6-t*.5,0,0,0,.003)),this.thump(.4,1800,.05)}scrapes=0;grinds(e){let t=this.c?.currentTime??0;e<.02||t<this.scrapes||(this.scrapes=t+.07,this.thump(.3*e*(.6+.4*Math.random()),160+Math.random()*260,.14))}sits(e,t){let n=this.place(e,t);this.tone(i7(e),.1*n.near**.6,.9,n.pan,0,0,.02)}faints(e,t){let n=this.place(e,t);[1,.84,.67].forEach((t,r)=>this.tone(i7(e)*t,(.2-r*.05)*n.near**.35,.9,n.pan,r*.24,.7)),this.c&&(this.quietUntil=this.c.currentTime+5)}wakes(e,t){let n=this.place(e,t);[1,1.25,1.5].forEach((t,r)=>this.tone(i7(e)*t,.13*n.near**.4,.8,n.pan,r*.08))}deep(){this.tone(36.7,.26,5.5,0,1.2,0,1.4),this.tone(55,.16,5,-.2,1.5,0,1.6),this.tone(73.4,.1,4.6,.2,1.8,0,1.8)}hums(e,t){let n=this.c;if(!n||n.currentTime<this.next||n.currentTime<this.quietUntil)return;this.next=n.currentTime+.46;let r=e[this.turn++*5%e.length];if(r.lit||r.out||r.below||r.cold>.5||Math.hypot(r.x-t.x,r.z-t.z)>45)return;let i=this.place(r,t);this.tone(i7(r),.055*i.near**.8,2.4,i.pan,0,0,.05)}set loud(e){super.loud=e,this.c&&this.to(this.voice.gain,e*n7)}say(e){let t=this.c,n=this.said.get(e);if(!t)return;let r=t.currentTime;if(r>this.spoke+1.5&&(this.thump(.2,2600,.05),this.tone(1240,.035,.09,0,.02,0,.004)),!n)return;let i=t.createBufferSource(),a=t.createGain(),o=r+n.duration;i.buffer=n,i.connect(a).connect(this.voice),i.start();let s={s:i,g:a};this.saying.push(s),i.onended=()=>{this.saying=this.saying.filter(e=>e!==s)},this.spoke=o;let c=this.duck.gain;c.cancelScheduledValues(r),c.setTargetAtTime(.28,r,.08),c.setTargetAtTime(1,o+.5,.6)}hush(){if(this.saying.length){for(let{s:e,g:t}of this.saying)this.to(t.gain,0,.05),e.stop(this.c.currentTime+.3);this.saying=[],this.duck.gain.cancelScheduledValues(0),this.to(this.duck.gain,1,.4)}}shutter(){this.thump(.55,3200,.035),this.thump(.4,1500,.06,.07)}scratch(){this.thump(.18,3600,.09),this.thump(.14,3e3,.12,.1)}melts(){this.thump(.09,900+Math.random()*1400,.06)}pours(){this.tone(320+Math.random()*420,.035,.1,0,0,0,.008),this.thump(.05,1200,.06)}breaks(){this.thump(.9,420,.16),this.thump(.6,1500,.09,.05),this.tone(48,.3,1.6,0,.05,0,.02)}ring(){[988,1319,988,1319].forEach((e,t)=>this.tone(e,.05,.16,0,t*.16,0,.008))}static(){for(let e=0;e<16;e++)this.thump(.3*(1-e/18),1800+Math.random()*3200,.05+Math.random()*.09,e*.075+Math.random()*.05)}cell(){this.tone(587,.06,.5,0,0,0,.02),this.tone(880,.04,.5,0,.07,0,.02)}sun(){[0,7,12,16,19,24].forEach((e,t)=>this.tone(73.4*2**(e/12),.1,9,(t%2-.5)*.7,t*.55,0,2.2))}},o7=new URL(`valley-914ItxEg.bin`,import.meta.url).href,s7=(e,t,n)=>e+(t-e)*n,c7=new U(0,1,0),l7=(e,t)=>(t.name=e,t),u7=class{group=new G;look=new G;upper;lower;constructor(e,t,n,r){let i=.05,a=Math.round(28*r),o=new q(new x1(i*.13,Math.max(6,a>>1),Math.max(4,a>>2)),n);o.position.set(.3*i,.36*i,.88*i),this.look.add(o);let s=t=>{let n=new q(new x1(i*1.17,a,Math.max(4,Math.round(12*r)),0,Math.PI*2,t*Math.PI/2,Math.PI/2),e);return n.castShadow=!0,n};this.upper=s(0),this.lower=s(1),this.group.add(new q(new x1(i,a,Math.round(20*r)),t),this.upper,this.lower,this.look)}update(e,t,n){this.group.visible=n>.02,this.group.scale.setScalar(Math.max(.02,n));let r=Math.max(e.blink,.55*e.tired,.42*e.strain),i=e.aim;this.upper.rotation.set(s7(-.92,1.12,r),0,t*(.42*e.strain-.3*e.tired-.14)),this.lower.rotation.x=s7(.95,.1,Math.max(e.joy*.9,e.strain*.4,e.blink*.7)),this.look.rotation.set(-Math.max(-1,Math.min(1,i.y))*.35,Math.max(-1,Math.min(1,i.x))*.5,0),this.look.visible=r<.93}},d7=class{mesh;d=new U;r;constructor(e,t,n){this.mesh=new q(new C_(1,1,1,Math.round(14*n),1),e),this.mesh.castShadow=!0,this.r=t}set(e,t,n){this.d.copy(t).sub(e);let r=this.d.length();this.mesh.position.copy(e).addScaledVector(this.d,.5),this.mesh.quaternion.setFromUnitVectors(c7,this.d.normalize()),this.mesh.scale.set(this.r*n,r,this.r*n),this.mesh.visible=n>.02}},f7=e=>e-Math.floor(e),p7=(e,t,n)=>f7(Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453);function m7(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e=>e*e*(3-2*e),s=o(e-r),c=o(t-i),l=o(n-a),u=(e,t,n)=>e+(t-e)*n,d=(e,t,n)=>p7(r+e,i+t,a+n);return u(u(u(d(0,0,0),d(1,0,0),s),u(d(0,1,0),d(1,1,0),s),c),u(u(d(0,0,1),d(1,0,1),s),u(d(0,1,1),d(1,1,1),s),c),l)}function h7(e,t,n=15,r=1){let i=Array.from({length:n},(t,r)=>{let i=1-2*(r+.5)/n,a=r*2.39996+e,o=Math.sqrt(1-i*i);return{n:new U(Math.cos(a)*o+(p7(r,e,1)-.5)*.5,i+(p7(r,e,2)-.5)*.5,Math.sin(a)*o+(p7(r,e,3)-.5)*.5).normalize(),d:.74+p7(r,e,4)*.21}});return n=>{let a=0;for(let e of i)a+=Math.exp(-44*Math.min(1.08,e.d/Math.max(.05,n.dot(e.n))));let o=-Math.log(a+Math.exp(-44))/44+.05,s=e*9;return t*(o+r*((m7(n.x*2.6+s,n.y*2.6,n.z*2.6)-.5)*.13+(m7(n.x*7+s,n.y*7,n.z*7)-.5)*.035+(m7(n.x*17+s,n.y*17,n.z*17)-.5)*.016))}}function g7(e,t,n,r,i){let a=[],o=[],s=[],c=[],l=new U,u=new U,d=new U,f=new U,p=new U,m=new U,h=(e,t,n)=>{a.push(e.x,e.y,e.z),o.push(t.x,t.y,t.z),s.push(n)},g=t=>{f.set(Math.abs(t.y)<.9?0:1,+(Math.abs(t.y)<.9),0).cross(t).normalize(),p.crossVectors(t,f);let n=.012,r=t.clone().multiplyScalar(e(t));return u.copy(t).addScaledVector(f,n).normalize(),u.multiplyScalar(e(u)).sub(r),d.copy(t).addScaledVector(p,n).normalize(),d.multiplyScalar(e(d)).sub(r),m.crossVectors(u,d).normalize()};for(let a=0;a<2;a++)for(let o=0;o<=n;o++)for(let s=0;s<=r;s++){t(o/n,s/r,l).normalize();let c=g(l).clone(),u=e(l)*(a?1-i:1);a&&c.copy(l).negate(),h(l.clone().multiplyScalar(u),c,a)}let _=(n+1)*(r+1),v=(e,t)=>e*(r+1)+t,y=e=>new U(a[e*3],a[e*3+1],a[e*3+2]),b=v(n>>1,r>>1),x=y(v((n>>1)+1,r>>1)).sub(y(b)).cross(y(b+1).sub(y(b))).dot(y(b))>0,S=(e,t,n,r)=>{r?c.push(e,n,t):c.push(e,t,n)};for(let e=0;e<n;e++)for(let t=0;t<r;t++){let n=v(e,t),r=v(e+1,t);for(let e of[0,_])S(n+e,r+e,n+1+e,x===!!e),S(r+e,r+1+e,n+1+e,x===!!e)}let C=[[],[],[],[]];for(let e=0;e<=r;e++)C[0].push(v(0,e)),C[1].push(v(n,e));for(let e=0;e<=n;e++)C[2].push(v(e,0)),C[3].push(v(e,r));let w=y(b);for(let e of C)for(let t=0;t+1<e.length;t++){let n=y(e[t]),r=y(e[t+1]);if(n.distanceTo(r)<1e-5)continue;let i=y(e[t]+_),o=y(e[t+1]+_),s=r.clone().sub(n).cross(i.clone().sub(n)).normalize(),c=s.dot(n.clone().sub(w))>0;c||s.negate();let l=a.length/3;h(n,s,.5),h(r,s,.5),h(i,s,1),h(o,s,1),S(l,l+1,l+2,!c),S(l+1,l+3,l+2,!c)}let T=new gh;return T.setAttribute(`position`,new K(a,3)),T.setAttribute(`normal`,new K(o,3)),T.setAttribute(`aIn`,new K(s,1)),T.setIndex(c),T}var _7=(e,t,n)=>n.set(Math.sin(e)*Math.sin(t),Math.cos(e),Math.sin(e)*Math.cos(t)),v7=(e,t)=>m7(Math.cos(e)*3+t,Math.sin(e)*3,t)-.5+(m7(Math.cos(e)*9+t,Math.sin(e)*9,t)-.5)*.5,y7=`float h3(vec3 p){ p=fract(p*.3183+vec3(.1,.2,.3)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }`;function b7(e,t){let n=new s0({roughness:.94,metalness:0});return n.onBeforeCompile=n=>{n.uniforms.uGlow=e,n.uniforms.uNight=t,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aIn; varying float vIn,vUpR; varying vec3 vR;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vIn=aIn; vR=position; vUpR=normalize(mat3(modelMatrix)*objectNormal).y;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vIn,vUpR; varying vec3 vR; uniform float uGlow,uNight; ${y7}`).replace(`#include <color_fragment>`,`float g1=n3(vR*9.),g2=n3(vR*31.),g3=n3(vR*95.),g4=n3(vR*3.1+7.); vec3 stone=mix(vec3(.125,.082,.064),vec3(.27,.175,.125),g1*.3+g2*.2+g4*.6); stone*=.8+.4*g3; stone=mix(stone,vec3(.40,.235,.14),smoothstep(.1,.85,vUpR)*.55);
        stone=mix(stone,vec3(.17,.19,.235)*(.7+.5*g3),uNight*.7); stone=mix(stone,vec3(.10,.05,.035),smoothstep(.3,1.,vIn)*.7); diffuseColor.rgb=stone;`).replace(`#include <normal_fragment_maps>`,`vec3 bump=vec3(n3(vR*26.+3.)-.5,n3(vR*26.+19.)-.5,n3(vR*26.+41.)-.5)*.20+vec3(n3(vR*80.+3.)-.5,n3(vR*80.+19.)-.5,n3(vR*80.+41.)-.5)*.26; normal=normalize(normal+bump*(1.-.5*vIn));`).replace(`#include <emissivemap_fragment>`,`float vein=pow(1.-abs(n3(vR*7.5+11.)*2.-1.),22.)*smoothstep(.45,.7,n3(vR*3.+5.)); totalEmissiveRadiance+=uGlow*(vec3(1.,.36,.09)*smoothstep(.25,1.,vIn)*(.10+.22*g1)+vec3(1.9,.55,.10)*vein*(1.-vIn)*.8);`)},n}function x7(e,t){let n=new s0({color:t.clone().multiplyScalar(.16),roughness:.5});return n.onBeforeCompile=n=>{n.uniforms.uGlow=e,n.uniforms.uTone={value:t},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vR;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vR=position;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vR; uniform float uGlow; uniform vec3 uTone; ${y7}`).replace(`#include <emissivemap_fragment>`,`float facing=clamp(dot(normal,normalize(vViewPosition)),0.,1.),fl=n3(vR*9.),fk=pow(1.-abs(n3(vR*11.+4.)*2.-1.),10.); vec3 hot=mix(vec3(.50,.075,.012),uTone*vec3(1.05,.68,.30),pow(facing,1.7)); hot=mix(hot,vec3(1.15,.62,.20),fk*.38*facing); totalEmissiveRadiance+=uGlow*hot*(.50+.34*fl);`)},n}var S7=(e,t,n)=>e+(t-e)*n,C7=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function w7(e,t,n=1){let r=Ca,i=h7(t,r,17,.8),a={value:0},o=l7(`stone`,b7(a,e)),s=l7(`skin`,x7(a,new vp(1,.5,.19))),c=l7(`eye`,new s0({color:590851,roughness:.22})),l=l7(`glint`,new tg({color:new vp(1.1,1.05,.95)})),u=(e,t,r,i)=>{let a=new q(new x1(e,Math.round(r*n),Math.round(i*n)),t);return a.castShadow=a.receiveShadow=!0,a},d=new G,f=new G,p=new G,m=new G,h=new U(0,.11,-.39);d.add(f);let g=e=>1.4+.2*Math.cos(e)+.2*v7(e,4)-.26*Math.max(0,Math.cos(e))**5,_=(e,t)=>{let r=new q(g7(i,(n,r,i)=>{let a=n*Math.PI*2;return _7(S7(e(a),t(a),r),a,i)},Math.round(150*n),Math.round(44*n),.13),o);return r.castShadow=r.receiveShadow=!0,r},v=_(g,()=>Math.PI),y=_(()=>0,g);y.position.copy(h).negate(),p.add(y),f.add(v,p,m);let b=u(.034,c,16,12);b.position.set(0,.078,.371),b.scale.set(1.35,.85,.8),m.add(u(r*.8,s,40,28),b);let x=[-1,1].map(e=>{let t=new u7(o,c,l,n),r=new G;return r.add(t.group),r.scale.setScalar(1.45),r.position.set(e*.135,.138,.285),r.rotation.set(-.2,e*.42,0),m.add(r),{e:t,s:e}}),S=[-1,1].map(e=>{let t=u(.08,s,24,18),r=new d7(s,.046,n);return f.add(t,r.mesh),{m:t,l:r,s:e}}),C=new U;return{group:d,update(e){let t=Math.sin(e.time*2.1)*.5+.5,n=e.open**.7*(1-.25*e.tired),r=C7(0,.3,e.open),i=e.tired*Math.sin(e.time*36)*.006,a=e.push*e.open,o=1-e.strain,s=Math.sin(e.time*10)*e.walk,c=Math.abs(Math.sin(e.time*9))*e.joy*.1,l=Math.sin(e.time*30)*e.shake;f.position.set(i+s*.03,.395-.02*e.tired+c+Math.abs(s)*.02,0),f.rotation.set(e.roll*(1-r)+e.strain*.14*r-e.aim.y*.1*n*o,e.aim.x*.35*n*o+Math.cos(e.time*10)*e.walk*.16+l*.16,Math.sin(e.time*1.1)*.05*n*o+s*.17+l*.1+e.joy*Math.sin(e.time*9)*.07),p.rotation.x=-n*(.66+.07*t*o+.16*e.joy-.12*e.strain)-a*.14,p.rotation.z=l*.12,p.position.copy(h),p.position.y+=.065*n+a*.1,m.position.set(0,.07*n-.04*e.tired+.014*t*n+a*.1,.028*n),m.rotation.y=e.aim.x*.3*n*o,m.scale.set(1-a*.04,1+a*.1-.03*e.tired,1-a*.04);for(let{e:t,s:n}of x)t.update(e,n,C7(.1,.28,e.open));for(let{m:t,l:n,s:r}of S){let i=C7(.5,.9,e.open);t.scale.set(i*1.1,i*.8,i),t.position.set(r*.205,.032+a*.03+e.joy*.24*(1+.3*Math.sin(e.time*16+r)),.418),t.visible=i>.02,C.set(r*.18,.055,.27),n.set(C,t.position,i)}}}}var T7={stone:0,skin:1,eye:2,glint:3},E7=class{meshes;glow;breeds;size;wide;data;map;glowMap;place=new lf;world=new lf;spot=new U;turn=new pd;scale=new U;constructor(e,t,n,r,i){this.size=e;let a=t.map(e=>w7({value:1},e,n)),o=a.map(e=>{let t=[];return e.group.traverse(e=>{e instanceof q&&t.push(e)}),t});this.wide=o[0].length*4,this.data=new Float32Array(this.wide*e*4),this.glow=new Float32Array(e*4);let s=(t,n)=>{let r=new xg(t,n,e,pc,ic);return r.needsUpdate=!0,r};this.map=s(this.data,this.wide),this.glowMap=s(this.glow,1);let c=new a0({uniforms:{...r,uParts:{value:this.map},uGlows:{value:this.glowMap}},fragmentShader:i,vertexShader:`attribute vec3 aPart; attribute float aRow; uniform sampler2D uParts,uGlows; varying vec3 vP,vN,vL; varying vec4 vG; varying float vK,vIn;
        void main(){ int r=int(aRow),c=int(aPart.x)*4; mat4 m=mat4(texelFetch(uParts,ivec2(c,r),0),texelFetch(uParts,ivec2(c+1,r),0),texelFetch(uParts,ivec2(c+2,r),0),texelFetch(uParts,ivec2(c+3,r),0));
          vec4 w=m*vec4(position,1.); vP=w.xyz; vL=position; vK=aPart.y; vIn=aPart.z; vG=texelFetch(uGlows,ivec2(0,r),0); mat3 q=mat3(m); vN=q*(normal/vec3(dot(q[0],q[0])+1e-9,dot(q[1],q[1])+1e-9,dot(q[2],q[2])+1e-9)); gl_Position=projectionMatrix*viewMatrix*w; }`});this.breeds=a.map((t,n)=>{let r=t9(o[n]),i=new Sg(new Float32Array(e),1);return r.setAttribute(`aRow`,i),{puppet:t,parts:o[n],geometry:r,row:i}}),this.meshes=this.breeds.map(e=>{let t=new q(e.geometry,c);return t.frustumCulled=!1,t})}begin(){for(let e of this.breeds)e.geometry.instanceCount=0}add(e,t,n,r,i,a,o){if(e>=this.size)return;let s=this.breeds[e%this.breeds.length],c=s.puppet.group;s.puppet.update(t),c.updateMatrixWorld(!0),this.place.compose(this.spot.set(n,r,i),typeof a==`number`?this.turn.setFromAxisAngle(dp.DEFAULT_UP,a):a,this.scale.setScalar(o)),s.parts.forEach((t,n)=>{let r=(e*this.wide+n*4)*4;e9(t,c)?this.world.multiplyMatrices(this.place,t.matrixWorld).toArray(this.data,r):this.data.fill(0,r,r+16)}),s.row.array[s.geometry.instanceCount++]=e}relight(){this.glowMap.needsUpdate=!0}end(){this.map.needsUpdate=this.glowMap.needsUpdate=!0;for(let e of this.breeds)e.row.needsUpdate=!0}},e9=(e,t)=>e.visible&&(e===t||!e.parent||e9(e.parent,t));function t9(e){let t=[],n=[],r=[],i=[];e.forEach((e,a)=>{let o=e.geometry,s=o.getAttribute(`position`),c=o.getAttribute(`normal`),l=o.getAttribute(`aIn`),u=t.length/3,d=T7[e.material.name];for(let e=0;e<s.count;e++)t.push(s.getX(e),s.getY(e),s.getZ(e)),n.push(c.getX(e),c.getY(e),c.getZ(e)),r.push(a,d,l?.getX(e)??0);for(let e of o.index.array)i.push(u+e)});let a=new fv;return a.setAttribute(`position`,new K(t,3)),a.setAttribute(`normal`,new K(n,3)),a.setAttribute(`aPart`,new K(r,3)),a.setIndex(i),a}var n9=`
uniform vec3 uAmbUp,uAmbDown,uAmbSun,uLampPos,uLampDir,uLampCol; uniform float uFrost,uTime;
uniform sampler2D uSunVis;
uniform highp sampler2DShadow uShadow0; uniform highp sampler2DShadow uShadow1; uniform highp sampler2DShadow uShadow2;
uniform mat4 uShadowM[3]; uniform vec3 uShadowBias;
uniform vec4 uWarm[16];
float pcf(highp sampler2DShadow s,vec3 c,float r){
  float a=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  float t=0.;
  for(int i=0;i<6;i++){ float q=sqrt((float(i)+.5)/6.); float g=float(i)*2.39996+a; t+=texture(s,vec3(c.xy+vec2(cos(g),sin(g))*q*r,c.z)); }
  return t/6.;
}
float castShadow(vec3 p,vec3 n){
  vec3 c=(uShadowM[0]*vec4(p+n*uShadowBias.x,1.)).xyz;
  if(all(greaterThan(c.xy,vec2(.01)))&&all(lessThan(c.xy,vec2(.99)))&&c.z<1.) return pcf(uShadow0,c,1.6/2048.);
  c=(uShadowM[1]*vec4(p+n*uShadowBias.y,1.)).xyz;
  if(all(greaterThan(c.xy,vec2(.01)))&&all(lessThan(c.xy,vec2(.99)))&&c.z<1.) return pcf(uShadow1,c,1.3/2048.);
  c=(uShadowM[2]*vec4(p+n*uShadowBias.z,1.)).xyz;
  if(all(greaterThan(c.xy,vec2(.01)))&&all(lessThan(c.xy,vec2(.99)))&&c.z<1.) return pcf(uShadow2,c,1.1/2048.);
  return 1.;
}
float hillShadow(vec3 p){
  vec2 uv=p.xz/${b8.toFixed(1)}+.5;
  if(any(lessThan(uv,vec2(.002)))||any(greaterThan(uv,vec2(.998)))) return 1.;
  return texture(uSunVis,uv).r;
}
float warmth(vec3 p){
  float w=0.; for(int i=0;i<16;i++){ vec3 d=p-uWarm[i].xyz; w=max(w,uWarm[i].w*exp(-dot(d,d)*2.2)); } return w;
}
/** Dust-coated surfaces: rough diffuse with a mild brightening straight back towards the sun. */
vec3 shadeRough(vec3 alb,vec3 n,vec3 v,vec3 p,float sh,float ao){
  float nl=max(dot(n,uSun),0.), nv=max(dot(n,v),.05);
  float f=nl*mix(1.,1.55/(.55+nl+nv),.55);
  f*=1.+.32*pow(max(dot(v,uSun),0.),10.);
  vec3 sky=mix(uAmbDown,uAmbUp,.5+.5*n.y)+uAmbSun*pow(max(dot(n,uGlowDir)*.6+.4,0.),1.5);
  vec3 c=alb*(uSunCol*f*sh+sky*ao);
  vec3 l=uLampPos-p; float d2=dot(l,l); l/=sqrt(d2);
  float cone=smoothstep(.80,.97,dot(-l,uLampDir));
  c+=alb*uLampCol*cone*max(dot(n,l),0.)/(1.+d2*.35)*(.35+.65*ao);
  return c;
}
`;`${b8.toFixed(1)}`;var r9=(e=0,t=0,n=0)=>({value:new U(e,t,n)}),i9=(e=0)=>({value:e}),a9=()=>({value:null}),o9={uTime:i9(),uSun:r9(0,1,0),uSunCol:r9(1,1,1),uZen:r9(),uHor:r9(),uGlow:r9(),uGlowDir:r9(1,0,0),uGlowW:i9(1),uAmbUp:r9(),uAmbDown:r9(),uAmbSun:r9(),uHaze:i9(1/3600),uNight:i9(0),uFrost:i9(0),uLampPos:r9(),uLampDir:r9(0,0,-1),uLampCol:r9(),uHeight:a9(),uNormal:a9(),uMask:a9(),uSunVis:a9(),uTracks:a9(),uTracksFar:a9(),uTrackWin:{value:new rf(0,0,80,0)},uShadow0:a9(),uShadow1:a9(),uShadow2:a9(),uShadowM:{value:[new lf,new lf,new lf]},uShadowBias:r9(.02,.06,.2),uDetGrit:a9(),uDetPave:a9(),uDetSand:a9(),uDetCliff:a9(),uWarm:{value:Array.from({length:16},()=>new rf(0,-999,0,0))}},s9={col:[.7,.67,.61],worn:1,dust:.85},Y={col:[.17,.165,.155],metal:.35,worn:.6,dust:.8},X={col:[.34,.32,.29],metal:.9,dust:.7},Z={col:[.035,.034,.034],metal:.25,dust:.8},c9={col:[.016,.021,.048],metal:.85,dust:.74},l9={col:[.42,.25,.075],metal:1,dust:.9},u9={col:[.012,.014,.019],metal:1.6,dust:.12},d9=class{pos=[];nor=[];col=[];mat=[];m=new lf;stack=[];at(e,t,n,r=0,i=0,a=0){this.m.makeRotationFromEuler(new yf(r,i,a)).setPosition(e,t,n);let o=this.stack.at(-1);return o&&this.m.premultiply(o),this}push(e,t,n,r=0,i=0,a=0){return this.at(e,t,n,r,i,a),this.stack.push(this.m.clone()),this}pop(){return this.stack.pop(),this}tri(e,t,n,r,i,a){let o=a?null:new U().subVectors(t,e).cross(new U().subVectors(n,e)).normalize();[e,t,n].forEach((e,t)=>{let n=e.clone().applyMatrix4(this.m),s=(o??a[t]).clone().transformDirection(this.m);this.pos.push(n.x,n.y,n.z),this.nor.push(s.x,s.y,s.z),this.col.push(...r.col),this.mat.push(r.metal??0,(r.worn??0)*(.25+.75*i),r.dust??1,r.glow??0)})}box(e,t,n,r,i=Math.min(e,t,n)*.16){let a=[e/2,t/2,n/2],o=Math.min(i,...a.map(e=>e*.9)),s=(e,t)=>new U(...[0,1,2].map(n=>t[n]*(a[n]-(n===e?0:o)))),c=(e,t)=>{let n=e.reduce((e,t)=>e.add(t),new U),i=new U().subVectors(e[1],e[0]).cross(new U().subVectors(e[2],e[0])).dot(n)<0?[...e].reverse():e;for(let e=2;e<i.length;e++)this.tri(i[0],i[e-1],i[e],r,t)};for(let e=0;e<3;e++){let t=(e+1)%3,n=(e+2)%3;for(let r of[-1,1]){let i=(i,a,o=e,c=r)=>{let l=[0,0,0];return l[e]=c,l[t]=i,l[n]=a,s(o,l)};c([i(-1,-1),i(1,-1),i(1,1),i(-1,1)],0);for(let e of[-1,1])c([i(e,-1),i(e,1),i(e,1,t),i(e,-1,t)],1);if(e===0)for(let e of[-1,1])for(let t of[-1,1])c([i(e,t,0),i(e,t,1),i(e,t,2)],1)}}return this}add(e,t,n=0){let r=e.index?e.toNonIndexed():e,i=r.getAttribute(`position`),a=r.getAttribute(`normal`),o=e=>new U().fromBufferAttribute(i,e),s=e=>new U().fromBufferAttribute(a,e);for(let e=0;e<i.count;e+=3)this.tri(o(e),o(e+1),o(e+2),t,n,[s(e),s(e+1),s(e+2)]);return this}cyl(e,t,n,r,i=20){return this.add(new C_(e,t,n,i),r,.4)}rod(e,t,n,r,i=8){let a=new U(...e),o=new U(...t),s=new U().subVectors(o,a),c=this.m.clone(),l=this.stack.at(-1);return this.m.makeRotationFromQuaternion(new pd().setFromUnitVectors(new U(0,1,0),s.clone().normalize())).setPosition(a.add(o).multiplyScalar(.5)),l&&this.m.premultiply(l),this.cyl(n,n,s.length(),r,i),this.m.copy(c),this}lathe(e,t,n=28){return this.add(new y1(e.map(([e,t])=>new H(e,t)),n),t,.3)}build(){let e=new gh;return e.setAttribute(`position`,new K(this.pos,3)),e.setAttribute(`normal`,new K(this.nor,3)),e.setAttribute(`aCol`,new K(this.col,3)),e.setAttribute(`aMat`,new K(this.mat,4)),e}},f9=`
attribute vec3 aCol; attribute vec4 aMat; varying vec3 vP,vN,vL,vC,vLN; varying vec4 vM; varying vec2 vUv;
void main(){ vL=position; vLN=normal; vC=aCol; vM=aMat; vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }`,p9=`
precision highp float; varying vec3 vP,vN,vL,vC,vLN; varying vec4 vM; varying vec2 vUv; uniform float uCells,uDusty,uCold; uniform sampler2D uInk; uniform float uHasInk;

float hash12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 hash22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),f.x),f.y); }
float vfbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*vnoise(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.; a*=.5; } return s; }

uniform vec3 uSun,uSunCol,uZen,uHor,uGlow,uGlowDir; uniform float uGlowW,uNight,uHaze;
vec3 skyGlow(vec3 d,float g){
  float el=max(d.y,0.);
  float h=exp(-el*3.4);
  vec3 c=mix(uZen,uHor,h);
  float th=acos(clamp(dot(d,uGlowDir),-1.,1.));
  // Fine dust throws blue light forward in a tight cone and red light wide.
  vec3 w=vec3(.092,.116,.142)*uGlowW;
  vec3 core=exp(-th/w);
  vec3 wide=exp(-th*th/(vec3(.55,.47,.40)*uGlowW));
  c+=g*uGlow*(core+.16*wide*(.45+.55*h));
  return c;
}
vec3 skyColor(vec3 d){ return skyGlow(d,1.); }
vec3 applyHaze(vec3 c,vec3 p,vec3 cam){
  vec3 v=p-cam; float d=length(v); v/=max(d,1e-3);
  float mid=.5*(p.y+cam.y);
  float dens=uHaze*exp(-max(mid,0.)/420.);
  float f=1.-exp(-d*dens);
  // Land stays a dark shape against the sunset instead of glowing with it.
  vec3 s=skyGlow(normalize(vec3(v.x,abs(v.y)*.5+.015,v.z)),mix(.35,1.,smoothstep(.04,.35,uSun.y)))*mix(.62,1.,smoothstep(-.02,.2,uSun.y));
  return mix(c,s,f);
}
${n9}
float n3(vec3 p){ return (vnoise(p.xy+p.z*1.7)+vnoise(p.yz+p.x*2.3+9.)+vnoise(p.zx+p.y*1.3+4.))/3.; }
void main(){
  vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec3 v=normalize(cameraPosition-vP);
  float g1=n3(vL*9.),g2=n3(vL*41.),g3=n3(vL*140.);
  // Chips first along edges, then fine scratches running along the travel direction.
  float chip=smoothstep(.36,.27,g1*.5+g2*.5+.20*(1.-vM.y))*step(.001,vM.y);
  float scr=step(.93,vnoise(vec2(vL.y*150.+vL.x*60.,vL.z*6.+vL.x*3.)))*step(.5,g1)*vM.y;
  vec3 c=vC*(.86+.26*g2); float metal=vM.x;
  c=mix(c,vec3(.105,.092,.080)*(.7+.6*g3),max(chip,scr*.6)); metal=mix(metal,.7,chip);
  float seam=smoothstep(.012,.0,abs(fract(vL.z*3.1+.21)-.5)*.32)*vM.y*step(.5,abs(vLN.x)+abs(vLN.y)); c*=1.-.35*seam;
  if(uHasInk>.5){ float ink=texture2D(uInk,vUv).r; c=mix(c,vec3(.018,.020,.050),ink); }
  // Dust lies on top faces, in corners, and low down where the wheels throw it.
  float up=n.y*.5+.5; float d=vM.z*uDusty*(smoothstep(.50,1.02,up+.30*(g1-.5)+.16*(g2-.5))*.82+.42*smoothstep(.55,.05,vL.y+.25*g1)*step(0.,vM.y-.0001)+.16*g1);
  d=clamp(d,0.,.93); c=mix(c,vec3(.250,.128,.066)*(.8+.35*g3),d); metal*=1.-d;
  float hs=hillShadow(vP); if(uFrost>0.){ float f=uFrost*smoothstep(.55,.95,up+.25*(g2-.5))*(1.-.95*smoothstep(0.,.35,hs*step(0.,uSun.y)))*uCold; c=mix(c,vec3(.52,.58,.68),f*.7); }
  float sh=min(castShadow(vP,n),hs);
  vec3 col=shadeRough(c*(1.-.6*clamp(metal,0.,1.)),n,v,vP,sh,mix(.55,1.,up));
  vec3 r=reflect(-v,n); float fr=.05+.95*pow(1.-max(dot(n,v),0.),5.);
  vec3 F=mix(vec3(fr),mix(max(c*2.2,vec3(vM.x>1.5?.30:.05)),vec3(1.),fr),clamp(metal,0.,1.));
  vec3 env=r.y>0.?skyColor(r):mix(skyColor(vec3(r.x,.02,r.z)),uAmbDown*.8,smoothstep(0.,-.2,r.y));
  float gloss=mix(18.,150.,clamp(metal*(1.-.5*g2),0.,1.)); vec3 h=normalize(v+uSun);
  col+=F*(env*.75*mix(.25,1.,clamp(metal,0.,1.))*(1.-.7*d)+uSunCol*sh*pow(max(dot(n,h),0.),gloss)*gloss*.045*(1.-d)*step(0.,dot(n,uSun)));
  if(vM.w>0.){ float k=floor(vM.w); float on=smoothstep(k-1.,k,uCells+.001); on=vM.w>50.?uCells:on; col+=vM.w>50.?vec3(2.2,.30,.10)*on:vec3(1.30,.56,.10)*on*(.55+.45*smoothstep(-.1,.3,uNight+.2)); }
  gl_FragColor=vec4(applyHaze(col,vP,cameraPosition),1.);
}`,m9=new xg(new Uint8Array(4),1,1);function h9(e,t,n=1){let r={uCells:{value:0},uDusty:{value:e},uCold:{value:n}};return{own:r,mat:new a0({vertexShader:f9,fragmentShader:p9,side:2,uniforms:{...o9,...r,uInk:{value:t??m9},uHasInk:{value:+!!t}}})}}new a0({vertexShader:`void main(){ gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }`,fragmentShader:`void main(){ gl_FragColor=vec4(1.); }`,side:2});var g9=3.71,_9=.17,v9=.52,y9=[-.5,.06,.5],b9=(y9[1]+y9[2])/2,x9=y9[2]-y9[1],S9=b9-y9[0],C9=3.1,w9=1.35,T9=1.25,E9=(e,t,n,r)=>i(e,t,1-Math.exp(-n*r)),eS=e=>Math.atan2(Math.sin(e),Math.cos(e)),tS=class{group=new G;pos=new U;heading=0;speed=0;vy=0;airborne=0;landed=0;slip=0;travelled=0;steer=0;blocked=0;thrown=[];look={yaw:0,pitch:0,tilt:0,brow:0};dishAim=null;dishOut=0;dishYaw=0;dishPitch=0;headYaw=0;headPitch=0;tuck=0;body=new G;rockers=[];bogies=[];wheels=[[],[]];neck=new G;mast=new G;head=new G;brow=new G;whip=new G;dishBase=new G;dishArm=new G;dish=new G;tone=h9(1);spin=[0,0];stampAt=0;clock=0;pitch=0;roll=0;lean=0;whipV=0;whipA=0;rocks=[];terrain;stones;tracks;solids=[];edge=null;constructor(e,t,n){this.terrain=e,this.stones=t,this.tracks=n,this.build(),this.group.rotation.order=`YXZ`}eye(e){return e.set(this.pos.x,this.pos.y+T9*(1-0*this.tuck),this.pos.z).add(new U(-Math.sin(this.heading),0,-Math.cos(this.heading)).multiplyScalar(.34))}mesh(e,t){let n=new q(e.build(),this.tone.mat);return t.add(n),n}build(){this.group.add(this.body);let e={col:[.4,.235,.1],worn:1,metal:.3,dust:.8},t=new d9;t.at(0,.5,.02).box(.6,.2,.9,s9,.035),t.at(0,.375,.02).box(.5,.09,.8,Y,.03),t.at(.303,.505,.17).box(.012,.15,.3,e,.004);for(let[e,n]of[[.565,.05],[.565,.29],[.445,.05],[.445,.29]])t.at(.312,e,n,0,0,Math.PI/2).cyl(.009,.009,.008,X,8);t.at(-.306,.5,-.22).box(.016,.13,.24,Y,.004),t.at(-.306,.5,.14).box(.02,.16,.34,s9,.006);for(let e=0;e<5;e++)t.at(-.318,.46+e*.02,.14).box(.008,.006,.26,Z,.001);t.at(0,.47,-.45).box(.44,.13,.05,Y,.015),t.at(.12,.47,-.485,Math.PI/2,0,0).cyl(.036,.04,.03,X,16).at(.12,.47,-.498,Math.PI/2,0,0).cyl(.028,.028,.012,u9,16),t.at(-.12,.47,-.485,Math.PI/2,0,0).cyl(.036,.04,.03,X,16).at(-.12,.47,-.498,Math.PI/2,0,0).cyl(.028,.028,.012,u9,16),t.at(0,.645,.04).box(1.02,.022,1,Y,.008),t.at(0,.618,.04).box(.52,.04,.8,X,.01);for(let n=0;n<4;n++)for(let r=0;r<4;r++)n===3&&r===3?t.at(-.375+n*.25,.6585,-.315+r*.24).box(.232,.005,.222,e,.002):(n!==1&&n!==2||r>0)&&t.at(-.375+n*.25,.659,-.315+r*.24).box(.236,.008,.226,c9,.003);for(let e of[-.5,.5])t.rod([e,.632,-.4],[e*.56,.52,-.3],.009,X).rod([e,.632,.44],[e*.56,.52,.34],.009,X);t.at(0,.5,.478).box(.4,.13,.022,Z,.006);for(let e=0;e<5;e++)t.at(-.14+e*.07,.5,.491).box(.046,.078,.01,{col:[.1,.055,.018],glow:e+1,dust:.15},.003);t.at(.2,.6,.455).box(.14,.05,.05,Y,.01),t.rod([-.22,.42,.47],[-.27,.56,.47],.008,Z).rod([-.27,.56,.47],[-.27,.64,.4],.008,Z).rod([.26,.42,-.44],[.2,.6,-.4],.008,Z),this.mesh(t,this.body),this.whip.position.set(-.27,.655,.47),this.body.add(this.whip),this.mesh(new d9().rod([0,0,0],[0,.6,0],.0045,Z,6).at(0,.02,0).cyl(.014,.018,.04,X,10).at(0,.61,0).cyl(.01,.01,.02,Y,8),this.whip);for(let e=0;e<2;e++){let t=e?1:-1,n=new G,r=new G;n.position.set(t*.345,.42,0),this.body.add(n),this.rockers.push(n);let i=y9[0],a=t*.17500000000000004,o=-.24999999999999997;this.mesh(new d9().at(0,0,0,0,0,Math.PI/2).cyl(.045,.045,.07,X,16).rod([0,0,0],[0,.03,i*.62],.024,s9,10).rod([0,.03,i*.62],[0,-.22999999999999998,i],.022,s9,10).at(0,.03,i*.62,0,0,Math.PI/2).cyl(.034,.034,.05,X,14).rod([0,o,i],[a*.55,o,i],.02,X,10).rod([0,0,0],[0,-.14999999999999997,b9],.024,s9,10).rod([0,.012,i*.2],[0,.035,i*.6],.01,Z,6),n),r.position.set(0,-.14999999999999997,b9),n.add(r),this.bogies.push(r);let s=x9/2;this.mesh(new d9().at(0,0,0,0,0,Math.PI/2).cyl(.036,.036,.06,X,14).rod([0,0,0],[0,-.03,-s*.8],.02,s9,10).rod([0,-.03,-s*.8],[0,-.1,-s],.018,s9,10).rod([0,0,0],[0,-.03,s*.8],.02,s9,10).rod([0,-.03,s*.8],[0,-.1,s],.018,s9,10).rod([0,-.1,-s],[a*.55,-.1,-s],.018,X,10).rod([0,-.1,s],[a*.55,-.1,s],.018,X,10),r);for(let c=0;c<3;c++){let l=new G;l.position.set(a,c?-.1:o,c===0?i:c===1?-s:s),(c?r:n).add(l),this.wheels[e].push(l),this.mesh(nS(t),l)}}this.neck.position.set(0,.66,-.32),this.body.add(this.neck),this.mesh(new d9().at(0,.02,0).cyl(.062,.075,.05,X,20),this.neck),this.neck.add(this.mast),this.mesh(new d9().rod([0,.03,0],[0,.43,0],.026,s9,14).at(0,.2,0).cyl(.034,.034,.05,X,16).at(0,.42,0,0,0,Math.PI/2).cyl(.036,.036,.1,X,16).rod([.03,.05,.02],[.036,.22,.025],.006,Z,6).rod([.036,.22,.025],[.028,.42,.03],.006,Z,6),this.mast),this.head.position.set(0,.47,0),this.head.rotation.order=`YXZ`,this.mast.add(this.head);let n={col:[.115,.11,.105],metal:.5,dust:.4};this.mesh(new d9().at(0,.06,.02).box(.36,.155,.17,s9,.032).at(0,.06,-.072).box(.33,.125,.02,Z,.008).at(-.085,.065,-.1,Math.PI/2).cyl(.07,.064,.07,n,28).at(-.085,.065,-.137,Math.PI/2).lathe([[.07,0],[.074,.004],[.07,.01],[.058,.01],[.058,0]],X).at(-.085,.065,-.118,-Math.PI/2).lathe([[0,.02],[.03,.016],[.056,.002]],u9).at(.092,.058,-.095,Math.PI/2).cyl(.05,.046,.06,n,24).at(.092,.058,-.127,Math.PI/2).lathe([[.05,0],[.054,.004],[.05,.009],[.041,.009],[.041,0]],X).at(.092,.058,-.112,-Math.PI/2).lathe([[0,.015],[.022,.012],[.04,.002]],u9).rod([.07,.08,-.1285],[.098,.06,-.1295],.0011,X,4).rod([.098,.06,-.1295],[.118,.036,-.1265],.001,X,4).rod([.098,.06,-.1295],[.12,.07,-.1275],8e-4,X,4).at(.186,.06,.02).box(.014,.09,.09,Y,.005).at(-.186,.06,.02).box(.014,.09,.09,Y,.005).at(0,.142,.05).box(.1,.02,.08,Y,.006).at(.004,.098,-.088,Math.PI/2).cyl(.01,.01,.02,{col:[.3,.04,.02],glow:0},10),this.head),this.brow.position.set(0,.135,-.04),this.head.add(this.brow),this.mesh(new d9().at(0,.008,-.055).box(.37,.014,.13,s9,.005).at(-.18,-.004,-.02).box(.012,.035,.07,s9,.003).at(.18,-.004,-.02).box(.012,.035,.07,s9,.003),this.brow),this.dishBase.position.set(.12,.66,.3),this.body.add(this.dishBase),this.mesh(new d9().at(0,.02,0).cyl(.05,.06,.04,X,18),this.dishBase),this.dishArm.position.y=.03,this.dishBase.add(this.dishArm),this.mesh(new d9().rod([0,0,0],[0,.34,0],.016,X,10),this.dishArm),this.dish.position.y=.34,this.dishArm.add(this.dish);let r=[];for(let e=0;e<=10;e++){let t=e/10*.27;r.push([t,t*t*1.25])}this.mesh(new d9().at(0,0,-.035,-Math.PI/2).lathe(r,s9,36).at(0,0,.005,0,0,Math.PI/2).cyl(.028,.028,.09,X,14).rod([.2,0,-.085],[0,0,-.25],.005,X,6).rod([-.1,.173,-.085],[0,0,-.25],.005,X,6).rod([-.1,-.173,-.085],[0,0,-.25],.005,X,6).at(0,0,-.25,Math.PI/2).cyl(.02,.03,.045,l9,14).rod([0,0,-.03],[0,0,.06],.03,Y,12),this.dish),this.dish.rotation.order=`YXZ`}place(e,t,n){this.pos.set(e,this.terrain.at(e,t),t),this.heading=n,this.speed=this.vy=0,this.look.yaw=this.headYaw=n,this.look.pitch=this.headPitch=0}under(e,t){let n=this.terrain.at(e,t);for(let r of this.rocks){let i=Math.hypot(r.x-e,r.z-t)/(r.r+.06);i<1&&r.top<.3&&(n=Math.max(n,r.y+r.top*Math.sqrt(1-i*i)*.9))}return n}update(e,t,n){this.clock+=e,this.thrown.length=0;let a=n.power<=0?0:i(.45,1,r(n.power/.1,0,1));this.stones.near(this.pos.x,this.pos.z,this.rocks);for(let e of this.solids)Math.hypot(e.x-this.pos.x,e.z-this.pos.z)<3&&this.rocks.push(e);let o=Math.min(1,Math.hypot(t.x,t.y)),s=0,c=0;if(o>.01&&a>0){let e=eS(t.heading+Math.atan2(-t.x,t.y)-this.heading),n=1;Math.abs(e)>2&&Math.abs(t.x)<.9&&(e=eS(e+Math.PI),n=-1),c=r(e*3.2,-1,1),s=n*o*(t.low?w9:C9)*(n<0?.6:1)*Math.max(0,Math.cos(e))**1.5*a}this.steer=E9(this.steer,c*(t.low?1.1:1.45)*a,6,e);let l=this.terrain.normal(this.pos.x,this.pos.z,new U,.55),u=-Math.sin(this.heading),d=-Math.cos(this.heading),f=-(l.x*u+l.z*d)/l.y,p=t.low?.82:.47,m=Math.hypot(l.x,l.z)/l.y,h=f*Math.sign(s||1);this.slip=r((h-p*.62)/(p*.38),0,1)*o,h>0&&(s*=r(1-(h/p)**1.6,0,1));let g=this.airborne>.02?0:1;this.speed=i(this.speed,s,1-Math.exp(-(Math.abs(s)>Math.abs(this.speed)?1.7:3.4)*e*g)),g&&(this.heading=eS(this.heading+this.steer*e));let _=this.pos.x+u*this.speed*e,v=this.pos.z+d*this.speed*e,y=r((m-(o&&t.low?.92:.62))*3.2,0,2.6);y>0&&(_+=l.x/l.y/m*y*e,v+=l.z/l.y/m*y*e),this.blocked=0;for(let t of this.rocks){if(t.top<.3)continue;let n=_-t.x,r=v-t.z,i=Math.hypot(n,r),a=t.r*.92+.52;i<a&&i>.001&&(_=t.x+n/i*a,v=t.z+r/i*a,this.blocked=Math.max(this.blocked,Math.abs(this.speed)),this.speed*=Math.exp(-5*e))}if(this.edge){let t=_-this.edge.x,n=v-this.edge.z,r=Math.hypot(t,n)||1,i=this.edge.radius+2.6;r<i&&(_=this.edge.x+t/r*i,v=this.edge.z+n/r*i,this.speed*=Math.exp(-6*e))}let b=Math.hypot(_,v);b>440&&(_*=440/b,v*=440/b);let x=Math.hypot(_-this.pos.x,v-this.pos.z);this.travelled+=x,this.pos.x=_,this.pos.z=v;let S=Math.cos(this.heading),C=Math.sin(this.heading),w=[[],[]];for(let e=0;e<2;e++)for(let t=0;t<3;t++){let n=(e?1:-1)*v9,r=y9[t];w[e].push(this.under(_+S*n+C*r,v-C*n+S*r))}let T=w.map(e=>Math.atan2(e[1]-e[2],x9)),E=w.map(e=>Math.atan2(e[0]-(e[1]+e[2])/2,S9)),D=w.map(e=>i(e[0],(e[1]+e[2])/2,-y9[0]/S9)),O=(D[0]+D[1])/2,k=(E[0]+E[1])/2,A=Math.atan2(D[1]-D[0],v9*2),j=O-this.pos.y;this.vy-=g9*e,j>-.012?(this.vy+=(j*260+3.12)*e,this.vy*=Math.exp(-(j>0?17:6)*e),this.airborne>.12&&(this.landed=Math.min(1,this.airborne*1.6)),this.airborne=0):this.airborne+=e,this.pos.y+=this.vy*e,this.pos.y<O-.08&&(this.pos.y=O-.08,this.vy=Math.max(this.vy,0)),this.landed=Math.max(0,this.landed-e*2.5);let ee=this.airborne>.05?1.2:11;this.pitch=E9(this.pitch,k,ee,e),this.roll=E9(this.roll,A,ee,e),this.lean=E9(this.lean,r((this.speed-s)*.03,-.05,.05),5,e);let M=n.cold*(.0035*Math.sin(this.clock*61)+.0025*Math.sin(this.clock*47))*(.5+.5*Math.sin(this.clock*1.3)),te=this.group;te.position.copy(this.pos),te.rotation.set(this.pitch,this.heading,this.roll),this.body.position.y=-.05*n.rest-.035*this.landed,this.body.rotation.set(this.lean+M,0,this.steer*this.speed*.008+M);for(let t=0;t<2;t++){let i=E[t]-this.pitch;this.rockers[t].rotation.x=r(i,-.6,.6),this.rockers[t].position.y=.42+.05*n.rest,this.bogies[t].rotation.x=r(T[t]-E[t],-.7,.7);let a=this.speed*(1+this.slip*1.6)+this.steer*v9*(t?1:-1);this.spin[t]=this.spin[t]-a/_9*e;for(let e of this.wheels[t])e.rotation.x=this.spin[t];if(g&&Math.abs(a)>.35)for(let e of[0,2]){let n=(t?1:-1)*v9,r=y9[e]+Math.sign(a)*.15;this.thrown.push({x:_+S*n+C*r,y:w[t][e]+.05,z:v-C*n+S*r,vx:-u*a,vz:-d*a,amount:(Math.abs(a)/C9)**1.5*(.5+1.6*this.slip)})}g&&(this.stampAt+=Math.abs(a)*e*.5)}if(g&&this.stampAt>.14){this.stampAt=0;for(let e of[-1,1])this.tracks.stamp(_+S*v9*e+C*y9[2],v-C*v9*e+S*y9[2],Math.atan2(d,u),.1,.095,.85,this.travelled);x>.001&&this.tracks.pts.push({x:_,z:v})}let ne=1-r(n.power/.16,0,1),re=Math.max(ne*.8,n.rest);this.headYaw+=eS(this.look.yaw-this.headYaw)*(1-Math.exp(-7*e)),this.headPitch=E9(this.headPitch,i(this.look.pitch,-.55,re),7*(1-.6*re),e),this.tuck=E9(this.tuck,n.rest,2.4,e),this.head.rotation.set(r(this.headPitch-this.pitch+this.landed*-.25,-1.1,1.2),r(eS(this.headYaw-this.heading),-2.6,2.6),E9(this.head.rotation.z,this.look.tilt,5,e)+M*3),this.mast.rotation.x=this.tuck*.75+this.lean*1.4,this.mast.position.y=-.1*this.tuck;let ie=Math.max(0,1-Math.abs(this.clock*.23%1-.5)*70);this.brow.rotation.x=E9(this.brow.rotation.x,this.look.brow-.42*re,9,e)-ie*.06,this.whipV+=(-this.whipA*220-this.whipV*3.2+(s-this.speed)*7+this.landed*20+Math.sin(this.clock*37)*Math.abs(this.speed)*3)*e,this.whipA+=this.whipV*e,this.whip.rotation.set(r(this.whipA,-.5,.5)+.02*Math.sin(this.clock*.7),0,this.steer*.05),this.dishOut=E9(this.dishOut,+!!this.dishAim,2.6,e),this.dishAim&&(this.dishYaw+=eS(this.dishAim.yaw-this.dishYaw)*(1-Math.exp(-3.2*e)),this.dishPitch=E9(this.dishPitch,this.dishAim.pitch,3.2,e)),this.dishArm.rotation.x=i(-1.45,0,this.dishOut),this.dish.rotation.set(i(-1.57+1.45,this.dishPitch-this.pitch,this.dishOut),i(0,eS(this.dishYaw-this.heading),this.dishOut),0),this.tone.own.uCells.value=n.power<=0?0:n.power*5*(n.power<.12?.7+.3*Math.sin(this.clock*5):1),te.updateMatrixWorld(!0)}dishDir(e){return e.set(-Math.sin(this.dishYaw)*Math.cos(this.dishPitch),Math.sin(this.dishPitch),-Math.cos(this.dishYaw)*Math.cos(this.dishPitch))}set dusty(e){this.tone.own.uDusty.value=e}set frosty(e){this.tone.own.uCold.value=e}};function nS(e){let t=new d9,n={col:[.205,.195,.18],metal:.7,dust:1};t.at(0,0,0,0,0,Math.PI/2).lathe([[.14,-.068],[.162,-.075],[_9,-.055],[.17400000000000002,0],[_9,.055],[.162,.075],[.14,.068]],n,32);for(let e=0;e<18;e++){let r=e/18*Math.PI*2;t.at(0,Math.cos(r)*_9,Math.sin(r)*_9,r).box(.142,.014,.01,n,.002)}t.at(0,0,0,0,0,Math.PI/2).cyl(.04,.04,.1,X,16).at(e*.052,0,0,0,0,Math.PI/2).cyl(.028,.028,.02,l9,14);for(let r=0;r<6;r++){let i=r/6*Math.PI*2,a=Math.cos(i),o=Math.sin(i),s=i+.45;t.rod([e*.03,a*.035,o*.035],[e*.045,Math.cos(s)*.098,Math.sin(s)*.098],.008,n,6).rod([e*.045,Math.cos(s)*.098,Math.sin(s)*.098],[e*.02,a*.16,o*.16],.008,n,6)}return t}var rS=new bp,iS=new dv(-1,1,1,-1,0,1),aS=new q(new b1(2,2));aS.frustumCulled=!1,rS.add(aS);var oS=new Map;function sS(e,t,n,r){let i=oS.get(n);i||(i=new a0({vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:n,uniforms:Object.fromEntries(Object.keys(r).map(e=>[e,{value:null}])),depthTest:!1,depthWrite:!1}),oS.set(n,i));for(let e in r)i.uniforms[e].value=r[e].value;i.uniformsNeedUpdate=!0,aS.material=i;let a=e.getRenderTarget(),o=e.autoClear;e.autoClear=!1,e.setRenderTarget(t),e.render(rS,iS),e.setRenderTarget(a),e.autoClear=o}var cS=48,lS=()=>({value:new U}),uS=(e=0)=>({value:e}),dS=()=>({value:null}),Q={uNoise:{value:function(){let e=new Uint8Array(64**3),t=(e,t)=>{let n=(e<32?e:e-64)*.3183+t;return(n-Math.floor(n))*17};for(let n=0;n<64;n++)for(let r=0;r<64;r++)for(let i=0;i<64;i++){let a=t(i,.1),o=t(r,.2),s=t(n,.3),c=a*o*s*(a+o+s);e[(n*64+r)*64+i]=(c-Math.floor(c))*255}let n=new cf(e,64,64,64);return n.format=gc,n.minFilter=n.magFilter=Ss,n.wrapS=n.wrapT=n.wrapR=gs,n.unpackAlignment=1,n.needsUpdate=!0,n}()},uTime:uS(),uEye:lS(),uLamp:{value:Array.from({length:44},()=>new rf)},uTint:{value:Array.from({length:44},()=>new U)},uCount:{value:0},uSunDir:{value:new U(0,1,0)},uSunCol:lS(),uUp:lS(),uDown:lS(),uDeep:{value:new H(1,1)},uOpen:{value:new rf(1e6,2e6,1,0)},uMid:{value:new U(0,0,1e6)},uSky:uS(1),uAir:lS(),uAirK:uS(),uShadow:dS(),uShadowM:{value:new lf},uShadowPx:uS(1/2048),uFar:dS(),uFarM:{value:new lf},uFarOn:uS(),uGrid:dS(),uGridAt:{value:new rf(0,0,0,.5)},uBaked:dS(),uBakedAt:{value:new rf(0,0,0,.5)},uBakedOn:uS(),uClose:{value:new H(.025,.075)},uPane:lS(),uPaneSize:{value:new H(1,1)},uPaneCol:lS()},fS=`
uniform float uTime,uAirK,uSky,uShadowPx,uBakedOn,uFarOn; uniform vec3 uMid,uEye,uSunDir,uSunCol,uUp,uDown,uAir,uPane,uPaneCol; uniform vec2 uDeep,uPaneSize,uClose; uniform vec4 uLamp[44],uGridAt,uBakedAt,uOpen; uniform vec3 uTint[44]; uniform int uCount;
uniform highp sampler2D uShadow,uFar; uniform highp sampler3D uNoise; uniform sampler2D uGrid,uBaked; uniform mat4 uShadowM,uFarM;

float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float h3(vec3 p){ p=fract(p*.3183+vec3(.1,.2,.3)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float n3(vec3 x){ vec3 i=floor(x),f=fract(x); return texture(uNoise,(i+f*f*(3.-2.*f)+.5)/64.).r; }
float fbm(vec3 p){ return n3(p)*.5+n3(p*2.1+3.)*.27+n3(p*4.3+7.)*.15+n3(p*8.9+1.)*.08; }
vec4 cells(sampler2D t,vec4 at,vec3 p){ vec3 g=clamp((p-at.xyz)/at.w,vec3(.5),vec3(${cS}.-.5,20.-.5,${cS}.-.5)); float y=g.y-.5,a=floor(y); vec2 k=vec2(1./960.,1./${cS}.); return mix(texture2D(t,vec2(g.x+a*${cS}.,g.z)*k),texture2D(t,vec2(g.x+min(a+1.,19.)*${cS}.,g.z)*k),y-a); }
float farHit(vec3 p){ if(uFarOn<.5) return 1.; vec3 s=(uFarM*vec4(p,1.)).xyz*.5+.5; if(s.z>1.||min(s.x,s.y)<0.||max(s.x,s.y)>1.) return 1.; return step(s.z,texture2D(uFar,s.xy).r+.0004); }
float farSoft(vec3 p,vec3 n){ if(uFarOn<.5) return 1.; vec3 s=(uFarM*vec4(p+n*(.35+.009*distance(p,uEye)),1.)).xyz*.5+.5; if(s.z>1.||min(s.x,s.y)<0.||max(s.x,s.y)>1.) return 1.; float a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,c=0.; for(int i=0;i<6;i++){ float r=sqrt((float(i)+.5)/6.),f=float(i)*2.4+a; c+=step(s.z,texture2D(uFar,s.xy+vec2(cos(f),sin(f))*r*.00042).r+.0005); } return c/6.; }
float sunHit(vec3 p){ if(farHit(p)<.5) return 0.; vec4 q=uShadowM*vec4(p,1.); vec3 s=q.xyz*.5+.5; if(s.z>1.||min(s.x,s.y)<0.||max(s.x,s.y)>1.) return 1.; return step(s.z,texture2D(uShadow,s.xy).r+.0006); }
float sunSoft(vec3 p,vec3 n){ if(uSunCol.x<=0.) return 0.; float far=farSoft(p,n); if(far<=0.) return 0.; vec4 q=uShadowM*vec4(p+n*.05,1.); vec3 s=q.xyz*.5+.5; if(s.z>1.||min(s.x,s.y)<0.||max(s.x,s.y)>1.) return far;
  float a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,c=0.; for(int i=0;i<9;i++){ float r=sqrt((float(i)+.5)/9.),f=float(i)*2.4+a; c+=step(s.z,texture2D(uShadow,s.xy+vec2(cos(f),sin(f))*r*uShadowPx*2.6).r+.0004); } return far*c/9.; }
// Close by, every lamp is added up. Where they are faint, what the grid holds is enough.
vec3 embers(vec3 p,vec3 n){ vec3 c=vec3(0.); vec4 g=cells(uGrid,uGridAt,p+n*.35); float near=smoothstep(uClose.x,uClose.y,g.r); if(near>0.) for(int i=0;i<uCount;i++){ vec3 d=uLamp[i].xyz-p; float q=dot(d,d); if(q<260.){ float l=sqrt(q); c+=uTint[i]*uLamp[i].w*(.22+.78*max(dot(n,d/(l+.001)),0.))/(.45+q)*smoothstep(260.,60.,q); } }
  return mix(g.rgb*.55,c*g.a,near)+(uBakedOn>0.?uBakedOn*cells(uBaked,uBakedAt,p+n*.5).rgb*.62:vec3(0.)); }
vec3 pane(vec3 p,vec3 n){ if(uPaneCol.z<=0.) return vec3(0.); vec3 d=vec3(clamp(p.x,uPane.x-uPaneSize.x,uPane.x+uPaneSize.x),clamp(p.y,uPane.y-uPaneSize.y,uPane.y+uPaneSize.y),uPane.z)-p; vec3 m=mix(d,uPane-p,.45); float q=dot(d,d); return uPaneCol*(.12+.88*max(dot(n,normalize(m)),0.))/(1.+q*.05)*smoothstep(-.4,1.2,p.z-uPane.z); }
float outside(vec3 p){ return max(smoothstep(uOpen.x,uOpen.y,abs(p.z-uMid.y)*uOpen.z+p.z*uOpen.w),smoothstep(uMid.z,uMid.z*1.15,abs(p.x-uMid.x))); } float deep(vec3 p){ return mix(uDeep.x,1.,smoothstep(0.,1.,p.y/uDeep.y))*(1.-outside(p))+uSky*outside(p); }
vec3 around(vec3 p,vec3 n){ return mix(uDown,uUp,n.y*.5+.5)*deep(p); }
vec3 lit(vec3 p,vec3 n){ return around(p,n)+uSunCol*max(dot(n,uSunDir),0.)*sunSoft(p,n)+embers(p,n)+pane(p,n); }
vec3 air(vec3 c,vec3 p){ return mix(uAir,c,exp(-length(p-uEye)*uAirK)); }`,pS=`varying vec3 vP,vN,vL; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vL=position; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }`,mS=`varying vec3 vP,vN,vL; void main(){ mat4 m=modelMatrix*instanceMatrix; vec4 w=m*vec4(position,1.); vP=w.xyz; vL=position+vec3(float(gl_InstanceID)*3.7); vN=mat3(m)*normal; gl_Position=projectionMatrix*viewMatrix*w; }`;function hS(e){let t=e.material,n=new q(e.geometry,new a0({uniforms:t.uniforms,vertexShader:t.vertexShader,fragmentShader:`void main(){ gl_FragColor=vec4(0.); }`,colorWrite:!1,side:2}));return n.frustumCulled=!1,n.renderOrder=-4,n.userData.noShadow=!0,n}var gS=(e,t={},n=pS)=>new a0({uniforms:{...Q,...t},vertexShader:n,fragmentShader:`varying vec3 vP,vN,vL; ${fS}
${e}`}),_S=e=>`precision highp float; varying vec2 vUv; uniform vec4 uLamp[44],uGridAt; uniform vec3 uTint[44]; uniform int uCount; uniform float uTime; uniform vec4 uBall[40]; uniform int uBalls;
${e}
float inside(vec3 p){ float d=solid(p); for(int i=0;i<uBalls;i++) d=min(d,length(p-uBall[i].xyz)-uBall[i].w); return d; }
void main(){ vec2 q=vUv*vec2(960.,${cS}.); float y=floor(q.x/${cS}.); vec3 p=uGridAt.xyz+vec3(q.x-y*${cS}.,y+.5,q.y)*uGridAt.w; vec3 c=vec3(0.); float all=1e-4,got=1e-4;
  for(int i=0;i<uCount;i++){ vec3 d=uLamp[i].xyz-p; float r=dot(d,d); if(r>400.) continue; float w=uLamp[i].w/(.6+r)*smoothstep(400.,90.,r),s=1.; if(w>.0008) for(int k=1;k<7;k++) s=min(s,.5+inside(p+d*(float(k)-.4)/7.)*2.2); s=clamp(s,0.,1.); c+=uTint[i]*w*s; all+=w; got+=w*s; }
  gl_FragColor=vec4(c,got/all); }`,vS=e=>`precision highp float; varying vec2 vUv; uniform highp sampler2D uDepth; uniform mat4 uBack; uniform vec4 uDust; uniform vec3 uHazeCol; ${fS}
${e}
void main(){ vec4 q=uBack*vec4(vUv*2.-1.,texture2D(uDepth,vUv).r*2.-1.,1.); vec3 to=q.xyz/q.w-uEye; float l=length(to); vec3 d=to/l; l=min(l,uDust.w);
  float j=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))),T=1.; vec3 c=vec3(0.); float g=max(dot(d,uSunDir),0.),phase=.32+.9*pow(g,6.);
  // Steps grow with distance, so the dust close by is not a set of slices.
  for(int i=0;i<26;i++){ float a=(float(i)+j)/26.,t=a*a*l,s=2.*a*l/26.; vec3 p=uEye+d*t; float k=uDust.x*dense(p)*exp(-max(p.y,0.)*uDust.y); if(k<.0004) continue;
    vec3 L=uHazeCol*deep(p)+cells(uGrid,uGridAt,p).rgb*uDust.z; if(uBakedOn>0.) L+=cells(uBaked,uBakedAt,p).rgb*uDust.z*uBakedOn; if(uSunCol.x>0.) L+=uSunCol*phase*sunHit(p); if(uPaneCol.z>0.) L+=pane(p,vec3(0.,0.,-1.))*.7;
    c+=T*L*k*s; T*=exp(-k*s*.8); }
  gl_FragColor=vec4(c,T); }`,yS=`precision highp float; varying vec2 vUv; uniform sampler2D uC; uniform highp sampler2D uDepth; uniform vec2 uPx; float z(vec2 u){ return 1./(1.0001-texture2D(uDepth,u).r); }
void main(){ float d=z(vUv),w=0.; vec4 s=vec4(0.); for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++){ vec2 u=vUv+vec2(x,y)*uPx; float k=1./(1.+20.*abs(z(u)-d)/d); s+=texture2D(uC,u)*k; w+=k; } gl_FragColor=s/w; }`,bS=`precision highp float; varying vec2 vUv; uniform sampler2D uC; uniform vec2 uPx; void main(){ vec3 s=vec3(0.); float w=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec3 c=min(texture2D(uC,vUv+vec2(x,y)*uPx*1.4).rgb,vec3(12.)); float k=1./(1.+float(x*x+y*y)); s+=c*k; w+=k; } gl_FragColor=vec4(s/w,1.); }`,xS=`precision highp float; varying vec2 vUv; uniform sampler2D uC,uP; uniform vec2 uPx; void main(){ vec3 s=vec3(0.); for(int i=0;i<8;i++){ float a=float(i)*.785; s+=texture2D(uP,vUv+vec2(cos(a),sin(a))*uPx*1.6).rgb; } gl_FragColor=vec4(mix(texture2D(uC,vUv).rgb,s/8.,.62),1.); }`,SS=`precision highp float; varying vec2 vUv; uniform sampler2D uC,uB,uV; uniform vec3 uShade,uShine; uniform vec4 uHow; uniform float uFade;
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
void main(){ vec4 v=texture2D(uV,vUv); vec3 c=texture2D(uC,vUv).rgb*v.a+v.rgb; c=mix(c,texture2D(uB,vUv).rgb*v.a+v.rgb,uHow.y); c*=uHow.x;
  c=c*(1.+c*.18)/(1.+c*.95); c=mix(c,c*c*(3.-2.*min(c,1.)),.42); float l=dot(c,vec3(.2126,.7152,.0722)); c=max(mix(vec3(l),c,uHow.z),0.); c*=mix(uShade,uShine,smoothstep(.02,.6,l));
  vec2 q=vUv-.5; c*=1.-.55*dot(q,q); c=mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c)); c+=(hash(gl_FragCoord.xy+uHow.w)-.5)*.018; gl_FragColor=vec4(c*uFade,1.); }`,CS=class{renderer;camera=new uv(50,1,.08,1500);scale=1.5;fade=1;skip=new Set;hdr;fog;fog2;downs=[];ups=[];grid=wS();sun;sunCam=new dv(-1,1,1,-1,1,160);flat=new tg({colorWrite:!1,side:2});seed=0;samples=4;balls={uBall:{value:Array.from({length:40},()=>new rf)},uBalls:{value:0}};constructor(e){this.renderer=new u8({canvas:e,powerPreference:`high-performance`}),this.renderer.autoClear=!1,this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=fu,this.sun=new of(2048,2048,{depthTexture:new y_(2048,2048,rc)}),this.sun.depthTexture.minFilter=this.sun.depthTexture.magFilter=ys,Q.uShadow.value=this.sun.depthTexture,this.fit()}fit(e=this.scale){this.scale=e;let t=Math.min(devicePixelRatio,e),n=Math.round(innerWidth*t),r=Math.round(innerHeight*t),i=e=>({type:ac,depthBuffer:!1,minFilter:Ss,magFilter:Ss,n:e});this.renderer.setSize(n,r,!1),this.camera.aspect=n/r,this.camera.updateProjectionMatrix();for(let e of[this.hdr,this.fog,this.fog2,...this.downs,...this.ups])e?.dispose();this.hdr=new of(n,r,{type:ac,samples:this.samples,depthTexture:new y_(n,r,rc)}),this.fog=new of(n>>1,r>>1,i(0)),this.fog2=new of(n>>1,r>>1,i(0)),this.downs=[1,2,3,4,5,6].map(e=>new of(Math.max(1,n>>e),Math.max(1,r>>e),i(e))),this.ups=this.downs.slice(0,5).map(e=>new of(e.width,e.height,i(0)))}bake(e,t,n){let r=wS(),i=wS(),a=Q.uGridAt.value.clone(),o=r,s=wS();Q.uGridAt.value.copy(t);for(let t=0;t<n.length;t+=44){let r=n.slice(t,t+44);r.forEach((e,t)=>{Q.uLamp.value[t].set(e.at.x,e.at.y,e.at.z,e.w),Q.uTint.value[t].set(...e.tint)}),Q.uCount.value=r.length,sS(this.renderer,i,_S(e),{uLamp:Q.uLamp,uTint:Q.uTint,uCount:Q.uCount,uGridAt:Q.uGridAt,uTime:Q.uTime,uBall:this.balls.uBall,uBalls:{value:0}}),sS(this.renderer,s,`precision highp float; varying vec2 vUv; uniform sampler2D uA,uB; void main(){ gl_FragColor=texture2D(uA,vUv)+texture2D(uB,vUv); }`,{uA:{value:o.texture},uB:{value:i.texture}}),[o,s]=[s,o]}return Q.uGridAt.value.copy(a),o.texture}aimSun(e,t,n,r){let i=this.sunCam;i.left=i.bottom=-r/2,i.right=i.top=r/2,i.position.set(e,t,n).addScaledVector(Q.uSunDir.value,80),i.lookAt(e,t,n),i.updateProjectionMatrix(),i.updateMatrixWorld(),Q.uShadowM.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)}wide=null;wideCam=new dv(-1,1,1,-1,1,1400);farSun(e,t,n,r,i){let a=4096;if(!this.wide){let e=this.wide=new of(a,a,{depthTexture:new y_(a,a,rc)});e.depthTexture.minFilter=e.depthTexture.magFilter=ys}let o=this.wideCam;o.left=o.bottom=-i/2,o.right=o.top=i/2,o.position.set(t,n,r).addScaledVector(Q.uSunDir.value,700),o.lookAt(t,n,r),o.updateProjectionMatrix(),o.updateMatrixWorld(),Q.uFarM.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),this.shadows(e,this.wide,o,e=>!!e.userData.near),Q.uFar.value=this.wide.depthTexture}shadows(e,t,n,r){let i=this.renderer,a=[];i.setRenderTarget(t),i.clear(),e.traverse(e=>{(e instanceof q||e instanceof h_)&&(e instanceof h_||e.userData.noShadow||r(e)?e.visible&&(e.visible=!1,a.push([e,null])):(a.push([e,e.material]),e.material=e.userData.shadow??this.flat))}),i.render(e,n);for(let[e,t]of a)t?e.material=t:e.visible=!0;i.setRenderTarget(null)}draw(e,t,n,r){let i=this.renderer,a=this.camera;if(a.updateMatrixWorld(),Q.uEye.value.copy(a.position),this.skip.has(`grid`)||sS(i,this.grid,_S(n),{uLamp:Q.uLamp,uTint:Q.uTint,uCount:Q.uCount,uGridAt:Q.uGridAt,uTime:Q.uTime,...this.balls}),Q.uGrid.value=this.grid.texture,Q.uSunCol.value.x>0&&!this.skip.has(`sun`)&&this.shadows(e,this.sun,this.sunCam,()=>!1),i.setRenderTarget(this.hdr),i.setClearColor(0,1),i.clear(),this.skip.has(`scene`)||i.render(e,a),i.setRenderTarget(null),this.skip.has(`fog`)||sS(i,this.fog,vS(r),{...Q,uDepth:{value:this.hdr.depthTexture},uBack:{value:new lf().multiplyMatrices(a.matrixWorld,a.projectionMatrixInverse)},uDust:{value:new rf(t.dust,t.thin,t.ember,t.far)},uHazeCol:{value:new U(...t.haze)}}),sS(i,this.fog2,yS,{uC:{value:this.fog.texture},uDepth:{value:this.hdr.depthTexture},uPx:{value:new H(1/this.fog.width,1/this.fog.height)}}),this.skip.has(`rest`))return;let o=this.hdr.texture,s=this.hdr.width,c=this.hdr.height;for(let e of this.downs)sS(i,e,bS,{uC:{value:o},uPx:{value:new H(1/s,1/c)}}),o=e.texture,s=e.width,c=e.height;for(let e=this.ups.length-1;e>=0;e--){let t=this.ups[e];sS(i,t,xS,{uC:{value:this.downs[e].texture},uP:{value:o},uPx:{value:new H(1/s,1/c)}}),o=t.texture,s=t.width,c=t.height}this.seed=(this.seed+1.618)%64,sS(i,null,SS,{uC:{value:this.hdr.texture},uB:{value:o},uV:{value:this.fog2.texture},uShade:{value:new U(...t.shade)},uShine:{value:new U(...t.shine)},uHow:{value:new rf(t.exposure,t.bloom,t.rich,this.seed)},uFade:{value:this.fade}})}};function wS(){return new of(960,cS,{type:ac,depthBuffer:!1,minFilter:Ss,magFilter:Ss})}function TS(e,t,n,r){let i=e=>Math.round(e/r)*r;Q.uGridAt.value.set(i(e-cS/2*r),i(t),i(n-cS/2*r),r)}var ES=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),eC=e=>Math.atan2(Math.sin(e),Math.cos(e)),tC=[1,.39,.1],nC=(e,t=0)=>`uniform float uNear; varying vec3 vP,vN,vL; varying vec4 vG; varying float vK,vIn; ${fS}
void main(){ if(uNear>0.&&smoothstep(.9,2.6,distance(vP,uEye))<fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))) discard; vec3 n=normalize(vN),v=normalize(uEye-vP),o; float k=min(1.6,vG.a),core=pow(max(dot(n,v),0.),1.3); vec3 q=vL*1.;
  if(vK<.5){ float a=n3(q*7.),b=n3(q*7.+19.),crack=smoothstep(.05,.0,abs(a-b))*smoothstep(.40,.64,n3(q*3.6+9.))*(1.-vIn),grit=n3(q*46.); n=normalize(n+(vec3(n3(q*21.),n3(q*21.+5.),n3(q*21.+11.))-.5)*.55*(1.-vIn));
    vec3 rock=${e}*(.62+.5*a+.35*grit); rock=mix(rock,vec3(.50,.58,.72),${t.toFixed(2)}*smoothstep(.45,.9,n.y+.4*(b-.5))*(1.-vIn)); rock*=mix(1.,.55,min(1.,k)*smoothstep(.09,.0,abs(a-b)));
    o=rock*(around(vP,n)+uSunCol*max(dot(n,uSunDir),0.)*sunSoft(vP,n)+pane(vP,n)+embers(vP,n)*.42)+vG.rgb*vec3(1.,.62,.36)*k*(3.8*crack+.55*vIn)*(.75+.5*n3(q*9.+uTime*.2)); }
  else if(vK<1.5){ float fl=n3(q*9.); vec3 hot=mix(vec3(.55,.085,.012),vec3(1.30,.52,.135),pow(core,1.15)); o=vec3(.30,.13,.07)*lit(vP,n)*.4+hot*vG.a*(.72+.34*fl)*vG.r*.62+vec3(.9,.5,.3)*pow(1.-max(dot(n,v),0.),3.)*.12; }
  else if(vK<2.5) o=vec3(.004)+.09*pow(max(dot(reflect(-v,n),normalize(vec3(-.3,.9,.2))),0.),12.)+.04*embers(vP,reflect(-v,n)); else o=vec3(1.9);
  gl_FragColor=vec4(air(o,vP),1.); }`;function rC(e){let t=e.material;e.userData.shadow=new a0({uniforms:t.uniforms,vertexShader:t.vertexShader,fragmentShader:`void main(){ gl_FragColor=vec4(1.); }`,side:2})}function iC(e,t,n,r,i,a){e<44&&(Q.uLamp.value[e].set(t,n,r,i),Q.uTint.value[e].set(...a))}function aC(e,t=``,n={}){let r=gS(`varying vec3 vC; varying vec4 vM; uniform float uCells; uniform vec2 uDusty; void main(){ vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec3 v=normalize(uEye-vP),r=reflect(-v,n); float d=n3(vL*9.)*.6+n3(vL*40.)*.4; vec3 k=mix(vC*.95+.02,vec3(.34,.20,.12),smoothstep(.35,1.,n.y*.6+d*.7)*.45); k=mix(k,vec3(.5,.58,.7),${e.toFixed(2)}*smoothstep(.5,1.,n.y+d*.4)); float f=pow(1.-max(dot(n,v),0.),4.),shine=1.; ${t}
      vec3 o=k*lit(vP,n)+shine*(.05+.35*f)*(around(vP,r)*1.3+embers(vP+r*.2,r)*.35+pane(vP,r)*.5+uSunCol*pow(max(dot(r,uSunDir),0.),24.)*sunSoft(vP,n)); if(vM.w>9.) o+=vC*vM.w*.12; if(vM.w>.5&&vM.w<9.){ float on=clamp(uCells-vM.w+1.,0.,1.); o+=vec3(2.6,1.15,.25)*on*on*.8; } gl_FragColor=vec4(air(o,vP),1.); }`,{uCells:{value:0},uDusty:{value:new H(0,1)},...n},`attribute vec3 aCol; attribute vec4 aMat; varying vec3 vP,vN,vL,vC; varying vec4 vM; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vL=position; vN=mat3(modelMatrix)*normal; vC=aCol; vM=aMat; gl_Position=projectionMatrix*viewMatrix*w; }`);return r.side=2,r}var oC=class{x;z;y=0;vx=0;vz=0;heading;vy=0;cells={value:5};group;limbs;speed=0;bob=0;bobV=0;hang=0;look=0;nod=0;dusty={value:new H(0,1)};tilt=.12;over=0;bow=0;bent=0;gaze=null;edges=null;sunk=0;refuse=0;spin=0;clock=0;constructor(e,t,n,r=0){this.x=e,this.z=t,this.heading=n;let i={},a=new tS(i,i,i);this.limbs=a,this.group=a.group,this.group.scale.setScalar(1.2);let o=e=>aC(r,e,{uCells:this.cells,uDusty:this.dusty}),s=o(``);this.group.traverse(e=>{e instanceof q&&(e.material=s,e.frustumCulled=!1)});let c=o(`float cake=uDusty.x*smoothstep(-.02,-.09,vL.z)*smoothstep(.012,-.012,vL.x-uDusty.y+.03*(n3(vL*60.)-.5))*(.78+.3*n3(vL*45.)); k=mix(k,vec3(.47,.27,.155),min(cake,.96)); shine=1.-min(cake,1.);`);for(let e of this.limbs.head.children)e instanceof q&&(e.material=c)}step(e,t,n,r,i){this.speed=ES(this.speed,t,2.5,e),this.heading+=n*e,this.clock+=e;let a=-Math.sin(this.heading),o=-Math.cos(this.heading),s=this.yields(a,o,e,t),c={x:this.x+s.x*e,z:this.z+s.z*e,y:this.y,r:.75};i(c),e>0&&(this.vx=(c.x-this.x)/e,this.vz=(c.z-this.z)/e),this.x=c.x,this.z=c.z;let l=r(this.x,this.z);this.vy-=3.71*e,this.y+=this.vy*e,this.y<=l&&(this.vy<-1&&(this.bobV+=this.vy*.3),this.y=l,this.vy=0),this.pose(e,r,t)}pose(e,t,n,r=!1,i=0){r&&(this.speed=n,this.clock+=e);let a=t(this.x,this.z),o=-Math.sin(this.heading),s=-Math.cos(this.heading),c=.6,l=this.group,u=this.limbs,d=this.y>a+.02,f=d?this.vy*.05:Math.atan2(t(this.x+o*c,this.z+s*c)-t(this.x-o*c,this.z-s*c),2*c),p=d?0:Math.atan2(t(this.x-s*c,this.z+o*c)-t(this.x+s*c,this.z-o*c),2*c);this.bobV+=(-(this.bob+.15*i)*190-this.bobV*13)*e,this.bob=Math.max(-.2,Math.min(.09,this.bob+this.bobV*e)),l.position.set(this.x,this.y-.27*this.sunk+.012*this.spin*Math.sin(this.clock*43),this.z),l.rotation.set(ES(l.rotation.x,f+.07*this.spin*Math.sign(this.speed),10,e),this.heading,ES(l.rotation.z,p,10,e)),u.body.position.y=this.bob,this.hang=ES(this.hang,d?.07:0,d?7:22,e);for(let e of u.rockers)e.position.y=.42-this.bob-this.hang;for(let t of u.wheels)for(let n of t)n.rotation.x-=this.speed/.24*e;let m=this.gaze,h=m?eC(Math.atan2(-(m.x-this.x),-(m.z-this.z))-this.heading):0,g=m?Math.atan2(m.y-this.y-1.5,Math.hypot(m.x-this.x,m.z-this.z)):0;this.look=ES(this.look,Math.max(-2.4,Math.min(2.4,h)),3,e),this.nod=ES(this.nod,g,3,e),this.over=ES(this.over,m?this.tilt:this.lean,4,e),this.bent=ES(this.bent,Math.max(this.bow,.55*Math.min(1,this.refuse)),2.6,e),u.mast.rotation.x=-this.bent,u.mast.position.y=-.09*this.bent;let _=this.refuse>.7&&(this.refuse-.7)%3.4<1.3?.42*Math.sin((this.refuse-.7)%3.4*9.7):0;u.head.rotation.set(this.nod+this.bent+this.yes*.38,this.look+_+this.no*.5,this.over)}yields(e,t,n,r){let i=this.edges,a=Math.sign(this.speed)||1,o=this.x+e*a*.6,s=this.z+t*a*.6,c=i?.soft?.(this.x,this.z)??0,l=this.vy===0,u=(i?.soft?.(o,s)??0)>c;this.sunk=ES(this.sunk,l?c:0,4,n);let d=this.speed*(u?(1-c)**1.6:1-.5*c),f={x:e*d,z:t*d},p=i?.drop?.(this.x,this.z,this.y)??99;if(p<3.15){let e=.15,t=(e,t)=>i.drop(e,t,this.y),n=t(this.x+e,this.z)-t(this.x-e,this.z),r=t(this.x,this.z+e)-t(this.x,this.z-e),a=Math.hypot(n,r),o=a>.01&&a<1?(f.x*n+f.z*r)/a:0;if(o<0){let e=-o*Math.min(1,Math.max(0,(3.15-p)/2))/a;f.x+=n*e,f.z+=r*e}}let m=Math.abs(r)>.5&&Math.hypot(f.x,f.z)<Math.abs(this.speed)*.16;return this.refuse=m?this.refuse+n:ES(this.refuse,0,5,n),this.spin=ES(this.spin,Math.abs(r)>.5&&u?c:0,5,n),f}get legs(){return this.limbs.rockers}get deck(){return this.limbs.body}spot(e,t,n){return this.group.updateMatrixWorld(!0),this.limbs.head.localToWorld(new U(e,t,n))}thump(e){this.bobV-=e*.3}mind(e,t,n){this.sunk=e,this.spin=t,this.refuse=n}yes=0;no=0;lean=0;bounce(e){this.bobV+=e}jump(){this.vy===0&&(this.vy=3.2,this.y+=.03)}show(e){let t=-Math.sin(this.heading),n=-Math.cos(this.heading);return iC(e,this.x-t*.95,this.y+.8,this.z-n*.95,.16+this.cells.value*.05,[1,.6,.3]),e+1}},sC=(e,t)=>Math.sin(e*3+t)*.5+Math.sin(e*7+t*2.1)*.3+Math.sin(e*13+t*.7)*.2+Math.sin(e*29+t*3)*.07;function cC(e,t,n){let r=[],i=[];for(let a=0;a<=900;a++)for(let o=0;o<=6;o++){let s=a/900*Math.PI*2,c=o/6,l=n*Math.max(0,.42+.5*sC(+s,e)+.1*Math.sin(s*41+e)+.05*Math.sin(s*83+e*2)),u=t*(1-.16*(1-c));if(r.push(Math.cos(s)*u,l*c*c*(3-2*c)-1.2*(1-c)-.4,Math.sin(s)*u),a<900&&o<6){let e=a*7+o;i.push(e,e+1,e+6+1,e+1,e+6+2,e+6+1)}}let a=new gh;return a.setAttribute(`position`,new K(r,3)),a.setIndex(i),a.computeVertexNormals(),a}function lC(e,t=22){let n=new v1(1,t),r=n.getAttribute(`position`),i=h7(e,1.06,13,1.1),a=new U,o=new U,s=new U,c=new U,l=n.getAttribute(`normal`),u=new U;for(let e=0;e<r.count;e++){a.fromBufferAttribute(r,e).normalize(),u.set(Math.abs(a.y)<.9?0:1,+(Math.abs(a.y)<.9),0).cross(a).normalize(),o.crossVectors(a,u);let t=a.clone().multiplyScalar(i(a));s.copy(a).addScaledVector(u,.02).normalize(),s.multiplyScalar(i(s)).sub(t),c.copy(a).addScaledVector(o,.02).normalize(),c.multiplyScalar(i(c)).sub(t),s.cross(c).normalize(),s.dot(a)<0&&s.negate(),r.setXYZ(e,t.x,t.y,t.z),l.setXYZ(e,s.x,s.y,s.z)}return n}function uC(e,t){let n=[],r=[],i=77,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,o=new U(.45,.55,.7).normalize();for(let t=0;t<e;t++){let e=new U(a()*2-1,a()*1.02-.02,a()*2-1).normalize();t%2&&e.addScaledVector(o,-e.dot(o)*(.75+.25*a())).normalize(),e.y<0&&(e.y*=-1);let i=a()**9,s=a();n.push(e.x*900,e.y*900,e.z*900),r.push(.75+.25*s,.85+.1*s,1.1-.35*s,.25+3.2*i)}let s=new gh;s.setAttribute(`position`,new K(n,3)),s.setAttribute(`aLook`,new K(r,4));let c=new h_(s,new a0({transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec4 aLook; varying vec4 vK; void main(){ vK=aLook; gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_PointSize=2.2+aLook.w*1.1; }`,fragmentShader:`varying vec4 vK; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vK.rgb*(vK.w*.5)*${t.toFixed(2)}*smoothstep(1.,.1,d),1.); }`}));return c.frustumCulled=!1,c.userData.noShadow=!0,c.renderOrder=10,c}function dC(e,t={}){let n=gS(e,t,`varying vec3 vP,vN,vL; void main(){ vP=position; vN=normal; vL=position; gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); }`);n.side=1,n.depthWrite=!1;let r=new q(new x1(1e3,48,24),n);return r.frustumCulled=!1,r.renderOrder=9,r.userData.noShadow=!0,r}var fC=class{uAo;uAoAt={value:new U(0,0,44)};target=new of(1024,1024,{depthBuffer:!1});scene=new bp;cam=new dv(-22,22,22,-22,-9,9);pen;dark=new Sg(new Float32Array(90),1);r;M=new lf;constructor(e){this.r=e,this.uAo={value:this.target.texture};let t=new b1(2,2);t.setAttribute(`aDark`,this.dark),this.pen=new r_(t,new a0({transparent:!0,depthTest:!1,blending:5,blendSrc:200,blendDst:202,vertexShader:`attribute float aDark; varying vec3 vU; void main(){ vU=vec3(position.xy*2.2,aDark); gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 vU; void main(){ float q=dot(vU.xy,vU.xy); gl_FragColor=vec4(vec3(1.-vU.z*exp(-q*1.5)*smoothstep(4.8,3.,q)),1.); }`}),90),this.pen.frustumCulled=!1,this.scene.add(this.pen)}draw(e,t,n){let r=Math.min(90,e.length);for(let t=0;t<r;t++){let[n,r,i,a]=e[t];this.pen.setMatrixAt(t,this.M.makeScale(i*2.2,i*2.2,1).setPosition(n,r,0)),this.dark.setX(t,a)}this.pen.count=r,this.pen.instanceMatrix.needsUpdate=this.dark.needsUpdate=!0,this.uAoAt.value.set(t,n,44),this.cam.position.set(t,n,0),this.cam.updateMatrixWorld();let i=this.r;i.setRenderTarget(this.target),i.setClearColor(0xffffff,1),i.clear(),i.render(this.scene,this.cam),i.setRenderTarget(null)}},pC=`float solid(vec3 q){ vec3 p=q-vec3(${p.x.toFixed(1)},${p.y.toFixed(1)},${p.z.toFixed(1)}); if(abs(p.z)>46.||abs(p.x)>16.) return 3.; float y=max(p.y,0.),z=p.z; return ${g}-abs(p.x-(${h})); }`,mC=`float dense(vec3 p){ float open=outside(p); return open*(.6+.8*n3(vec3(p.x*.2+uTime*.12,p.y*.6,p.z*.2)))*exp(-max(p.y-uEye.y+1.6,0.)*.42)+(1.-open)*2.6*pow(n3(vec3(p.x*.55,p.y*.32-uTime*.05,p.z*.55+uTime*.08))*.65+n3(p*1.7+uTime*.1)*.35,2.); }`,hC=class{group=new G;day={value:1};constructor(){this.group.add(...this.walls(),this.ice())}walls(){let e=`uniform float uSide,uDay; void main(){ vec3 n=normalize(vN),v=normalize(uEye-vP); if(dot(n,v)<0.) n=-n; vec3 p=vP-vec3(${p.x.toFixed(1)},${p.y.toFixed(1)},${p.z.toFixed(1)}); float bend=n3(p*vec3(.10,.05,.10))*5.,y=p.y+bend+.35*sin(p.z*.16+uSide),near=smoothstep(34.,5.,length(vP-uEye));
      // Layers of sand laid down by wind, each at its own slant.
      float bed=floor(y*.42),slant=(hash(vec2(bed,uSide))-.5)*1.1,s=y+p.z*slant*.16+.25*n3(p*vec3(.5,1.,.5)),line=n3(vec3(s*7.,p.z*.05,p.x*.05)),fine=n3(vec3(s*27.,p.z*.12,bed)),grain=n3(p*24.),big=n3(vec3(s*.8,bed,3.));
      float cut=smoothstep(.46,.5,abs(fract(y*.42)-.5)); vec3 red=vec3(.46,.105,.050),rust=vec3(.62,.23,.095),cream=vec3(.80,.56,.36); vec3 k=mix(red,rust,smoothstep(.25,.75,big*.6+line*.4)); k=mix(k,cream,smoothstep(.56,.80,big*.55+fine*.25+line*.25)*.8); k*=.81+.24*fine+.18*grain; k*=1.-.35*cut;
      vec3 sn=normalize(n+vec3(0.,((line-.5)*.62+(fine-.5)*.50*near)*smoothstep(40.,24.,abs(p.z)),0.)+(vec3(n3(p*3.),n3(p*3.+7.),n3(p*3.+13.))-.5)*.22+(vec3(grain,n3(p*24.+5.),n3(p*24.+9.))-.5)*.30*near);
      // Toward either end the walls take on the beds of the mesa's own cliff, worked out as the ground works them out, so that where one passes into the other nothing shows.
      float end=smoothstep(27.,37.,abs(p.z)+5.*(big-.5));
      // So does the rim, where the weather reaches.
      float lip=clamp(vL.x-1.,0.,1.),rim=max(max(end,lip),.7*smoothstep(11.,23.,p.y+9.*(big-.5)));
      if(rim>0.){ float u=vP.y+n3(vP*.045)*7.+n3(vP*.19)*1.6,t1=n3(vec3(u*.42,2.,vP.x*.01)),t2=n3(vec3(u*1.7,5.,vP.z*.03)),t3=n3(vec3(u*5.3,vP.xz*.11)),f=n3(vP*vec3(.9,.16,.9)),f2=n3(vP*vec3(2.9,.7,2.9));
        vec3 w=mix(vec3(.175,.075,.048),vec3(.60,.345,.215),clamp(t1*.5+t2*.35+t3*.2+.2*(f-.5),0.,1.))*(.72+.42*f2)*(1.-.45*smoothstep(.40,.22,f)*smoothstep(170.,30.,length(vP-uEye))); k=mix(k,w,rim);
        sn=normalize(mix(sn,normalize(n+(vec3(f,.5,n3(vP*vec3(.9,.16,.9)+7.))-.5)+vec3(0.,(t2-.5)*1.1+(t3-.5)*.7,0.)+(vec3(f2,n3(vP*2.9+3.),n3(vP*2.9+8.))-.5)*.7),max(end,lip))); }
      n=sn;
      // Red walls light each other, so the shade is never grey: yellow and orange high up, crimson and purple in the folds low down, and broad soft patches where the far wall catches the Sun.
      vec3 L=lit(vP,n); float in_=(1.-outside(vP))*smoothstep(40.,29.,abs(p.z))*(1.-lip),fold=vL.x,far_=n3(vec3(p.z*.085,p.y*.12-p.z*.03,uSide*9.+4.)),h=clamp(p.y/17.,0.,1.);
      float glow=clamp(-.02+.62*h+1.7*(far_-.5)+.26*n.y-.62*fold,0.,1.); vec3 warm=mix(vec3(.050,.003,.050),vec3(.34,.055,.026),smoothstep(0.,.5,glow)); warm=mix(warm,vec3(1.25,.66,.22),smoothstep(.42,1.,glow));
      L+=(warm*(.88+.38*n.y+.28*n.z)*uDay+vec3(.50,.17,.07)*(.10+.9*pow(smoothstep(0.,16.,p.y),2.))*(.55+.45*n.y)*.012)*in_; float ao=mix(smoothstep(-.1,1.3,p.y)*.55+.45,1.,end); gl_FragColor=vec4(air(k*L*ao*mix(1.15,1.,end)+vec3(.0050,.0002,.0050)*(1.-smoothstep(0.,.36,glow))*uDay*in_,vP),1.); }`,t=[];for(let n of[-1,1]){let r=[],i=[],o=new Float32Array(117194),s=[];for(let e=0;e<=760;e++){let t=-46+e/760*46*2,[s,c]=_(t,0),l=3.4*a(41.5,46,Math.abs(t))**2,u=Math.min(25,Math.max(2,R(p.x+s+n*(c+3.6+l),p.z+t)-p.y+.35)),d=[];for(let e=0,r=-1e9;e<=190;e++)d.push(r=Math.max(r,R(p.x+s+n*e*.1,p.z+t)-p.y));let f=d[190];for(let c=0,m=0;c<154;c++){let h=Math.min(150,c)/150*u-.4,g=a(25,39,Math.abs(t)+1.8*Math.sin(h*.47+n)+.9*Math.sin(h*1.31+t*.4));h-=Math.max(0,h-f+.3)*g;let v=g*a(.6,4.5,h),[y,b]=_(t,Math.max(0,h)),x=h+.35*Math.sin(t*.16),S=.07*Math.sin(x*5.3+n)+.05*Math.sin(x*13.1)+.1*Math.sin(t*.9+h*.5+n*2)*Math.sin(h*.7+t*.23),C=b+S*(1-v)+l+(c>150?(c-150)**2*1.1*(1-g):0);for(;m<190&&d[m]<h;)m++;let w=C+(Math.max(C,n*(y-s)+C,m*.1+.45)-n*(y-s)-C)*v,T=h-(c>150?(c-150)*.25:0);if(o[e*154+c]=-n*y-b-S,r.push(p.x+y+n*w,p.y+T-Math.max(0,T-R(p.x+y+n*w,p.z+t)+p.y+.3)*v,p.z+t),e<760&&c<153){let t=e*154+c;i.push(t,t+1,t+154,t+1,t+154+1,t+154)}}}for(let e=0;e<=760;e++)for(let t=0;t<154;t++){let n=o[e*154+t],r=0;for(let[i,a]of[[5,.8],[12,1.9],[24,3.8],[44,7]])r=Math.max(r,(o[e*154+Math.min(150,t+i)]-n)/a);let i=(o[Math.max(0,e-14)*154+t]+o[Math.min(760,e+14)*154+t])/2-n;s.push(t>150?2:Math.max(-.5,Math.min(1,r*1.7+i*1.1)))}let c=new gh;c.setAttribute(`position`,new K(r,3)),c.setAttribute(`aFold`,new K(s,1)),c.setIndex(i),c.computeVertexNormals();let l=gS(e,{uSide:{value:n},uDay:this.day},`attribute float aFold; ${pS.replace(`vL=position`,`vL=vec3(aFold,0.,0.)`)}`);l.side=2;let u=new q(c,l);u.frustumCulled=!1,t.push(u,hS(u))}return t}ice(){let e=[],t=[];for(let n=0;n<=900;n++)for(let r=0;r<=62;r++){let i=(n/900*2-1)*235,o=Math.min(1,r/60),s=(24+3*Math.sin(i*.05)+1.6*Math.sin(i*.19+1)+.7*Math.sin(i*.53))*(1-.9*a(130,228,Math.abs(i))),c=S(i,o)+(r>60?(r-60)*30:0);if(e.push(p.x+i,p.y+o*s-1.6+(r>60?(r-60)*1.5:0),p.z+c),n<900&&r<62){let e=n*63+r;t.push(e,e+1,e+60+3,e+1,e+60+4,e+60+3)}}let n=new gh;n.setAttribute(`position`,new K(e,3)),n.setIndex(t),n.computeVertexNormals();let r=gS(`uniform float uDay; void main(){ vec3 n=normalize(vN),v=normalize(uEye-vP); if(dot(n,v)<0.) n=-n; vec3 n0=n; float Y=vP.y-(${p.y.toFixed(1)}),a=n3(vP*.35),b=n3(vP*1.7),c=n3(vP*6.1+vec3(b,a,1.-b)*4.5); n=normalize(n+(vec3(a,n3(vP*.35+5.),b)-.5)*.6+(vec3(b,c,n3(vP*7.+5.))-.5)*.25); vec3 r=refract(-v,n,1./1.31); float T=1.; vec3 in_=vec3(0.);
      // Four looks into it, each deeper and bluer. Old snowfalls show as soft pale beds, and cracks as single bright sheets.
      for(int i=0;i<4;i++){ float t=.4+float(i)*float(i)*1.1; vec3 q=vP+r*t; float bed=smoothstep(.50,.80,n3(vec3(q.x*.03,q.y*.55+n3(q*.12)*2.6,q.z*.03))),crack=pow(1.-abs(fract(q.x*.045+q.y*.03+.8*n3(q*.13)+float(i)*.37)*2.-1.),70.); in_+=T*(mix(vec3(.050,.150,.250),vec3(.30,.44,.53),bed)+vec3(.55,.75,.85)*crack*.25); T*=.58; }
      float hit=max(dot(n0,uSunDir),0.)*step(.01,uSunCol.x)*sunSoft(vP,n0),low=smoothstep(24.,0.,Y); vec3 sun=uSunCol*hit,all=uUp*1.7+sun*.40; vec3 o=in_*mix(vec3(1.),vec3(.50,.74,.90),low)*all*(1.+1.2*hit)+in_*embers(vP,n)*.8; float streak=noise(vec2(vP.x*1.1+a*3.,Y*.10)),close=smoothstep(70.,12.,length(vP-uEye)),f1=(n3(vP*19.)-.5)*close,f2=(n3(vP*47.)-.5)*close,rime=smoothstep(.46,.84,streak*.45+.35*b+.25*c+.30*f1+.24*f2+.35*max(n0.y,0.)); o=mix(vec3(dot(o,vec3(.3,.5,.2))),o,.80); o=mix(o,vec3(.56,.60,.64)*(uUp*1.2+sun*.42),rime*.5); o+=uSunCol*.25*pow(max(dot(reflect(-v,n),uSunDir),0.),14.)*step(.001,hit);
      float dust=smoothstep(18.6,19.6,Y+(a-.5)*7.+(b-.5)*3.+(c-.5)*2.)+smoothstep(1.7,-.35,Y+(b-.5)*1.7+(c-.5)*.8+f1*.8+f2*.6)+.35*smoothstep(.62,.75,noise(vec2(vP.x*.5,Y*.06))*.6+.4*b); o=mix(o,mix(vec3(.34,.165,.095),vec3(.52,.29,.18),b*.6+.4*c)*(1.+.7*f1)*lit(vP,n),clamp(dust,0.,1.)); gl_FragColor=vec4(air(o,vP),1.); }`,{uDay:this.day});r.side=2;let i=new q(n,r);return i.frustumCulled=!1,i.userData.near=!0,i}show(e){this.group.visible=e>96}},gC=`vec3 north(vec3 k,vec2 g,float near,float b,float c,float e){ vec2 p=g-vec2(${p.x.toFixed(1)},${p.z.toFixed(1)}); float in_=smoothstep(52.,34.,abs(p.y))*step(abs(p.x),16.)*smoothstep(4.5,2.,vP.y-(${p.y.toFixed(1)})); if(in_>0.){ float w=g.y*7.5+g.x*2.2+noise(g*.9)*6.; k=mix(k,mix(vec3(.42,.17,.085),vec3(.66,.34,.18),.45+.25*sin(w)*near+.3*(c-.5)+.25*e),in_);
    /* The sand is paler down the middle, where the light falls, and dark and red against the walls. */ { float y=0.,z=p.y,edge=${g}-abs(p.x-(${h}))+.6*(b-.5); k*=mix(vec3(1.),mix(vec3(.42,.27,.36),vec3(1.18,1.14,1.08),smoothstep(-.3,1.9,edge)),in_*smoothstep(46.,36.,abs(p.y))*smoothstep(-2.6,-1.2,edge)); } }
  if(p.y>56.){ float d=length(g-vec2(${M.x.toFixed(1)},${M.z.toFixed(1)}))+(noise(g*.13+4.)-.5)*4.2+(noise(g*.5)-.5)*1.3+(noise(g*2.)-.5)*.5; if(d<29.){ float worn=smoothstep(.30,.62,noise(g*.21+2.)*.7+noise(g*.9)*.3); float r=max(smoothstep(1.0,.1,abs(d-10.)),max(smoothstep(.9,.1,abs(d-15.)),smoothstep(1.2,.2,abs(d-20.5))))*worn; k=mix(k,k*.72,smoothstep(25.,19.,d)); k=mix(k,vec3(.66,.52,.40),r*(.45+.45*b)*(.6+.5*c)); } } return k; }`,_C={uHigh:{value:null},uKind:{value:null},uMarks:{value:null},uFrost:{value:0},uCut:{value:new U(0,1,0)},uSignal:{value:new rf(0,0,0,0)}},vC=`uniform sampler2D uHigh; float high(vec2 g){ return texture2D(uHigh,(g+384.)/vec2(${(bt*xt).toFixed(1)},${(bt*St).toFixed(1)})+vec2(${(.5/xt).toFixed(8)},${(.5/St).toFixed(8)})).r; }`,yC=`uniform float uFrost; vec3 rime(vec3 k,vec3 n,vec3 p,float shade){ float a=n3(p*2.1),b=n3(p*9.),f=uFrost*smoothstep(.30,.80,n.y*.62+.5*(a-.35)+.3*(b-.5)+.22*shade); return mix(k,mix(vec3(.30,.37,.50),vec3(.60,.69,.84),a*.6+b*.4),f*.86); }`,bC=class{target=new of(4096,4608,{depthBuffer:!1,format:vc,minFilter:Ss,magFilter:Ss});r;scene=new bp;cam=new dv(-384,384,480,-384,-9,9);pen;M=new lf;tone=new Sg(new Float32Array(240),2);constructor(e){this.r=e;let t=new b1(2,2);t.setAttribute(`aTone`,this.tone),this.pen=new r_(t,new a0({transparent:!0,depthTest:!1,blending:5,blendEquation:104,blendSrc:201,blendDst:201,vertexShader:`attribute vec2 aTone; varying vec4 vU; void main(){ vU=vec4(position.xy,aTone); gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }`,fragmentShader:`varying vec4 vU; void main(){ gl_FragColor=vec4(vU.zw*smoothstep(1.,.3,length(vU.xy)),0.,1.); }`}),120),this.pen.frustumCulled=!1,this.scene.add(this.pen),_C.uMarks.value=this.target.texture,this.wipe()}wipe(){this.r.setRenderTarget(this.target),this.r.setClearColor(0,1),this.r.clear(),this.r.setRenderTarget(null)}draw(e){if(!e.length)return;let t=Math.min(120,e.length);for(let n=0;n<t;n++){let[t,r,i,a,o]=e[n];this.pen.setMatrixAt(n,this.M.makeScale(i,i,1).setPosition(t,r,0)),this.tone.setXY(n,a,o)}this.pen.count=t,this.pen.instanceMatrix.needsUpdate=this.tone.needsUpdate=!0,this.r.setRenderTarget(this.target),this.r.render(this.scene,this.cam),this.r.setRenderTarget(null)}},xC=8,SC=192,CC=.2,wC=class{group=new G;levels=[];constructor(e){let t=new xg(ar(),xt,St,gc,ic);t.minFilter=t.magFilter=Ss,t.needsUpdate=!0,_C.uHigh.value=t;let n=new Uint8Array(2654208);for(let e=0;e<864;e++)for(let t=0;t<768;t++){let r=(t+.5)/768*2*384-384,i=(e+.5)/864*864-384,a=(e*768+t)*4;n[a]=En(r,i)*255,n[a+1]=er(r,i)*255,n[a+2]=Tn(r,i)*255,n[a+3]=tr(r,i)*255}let r=new xg(n,768,864,pc);r.minFilter=r.magFilter=Ss,r.needsUpdate=!0,_C.uKind.value=r;let i=TC,a=`uniform vec4 uAt,uHole; ${vC} varying vec3 vP,vN,vL; void main(){ vec2 g=uAt.xy+position.xz*uAt.z; float y=high(clamp(g,vec2(-384.),vec2(384.,480.))); y-=position.y*uAt.z*1.6; if(uHole.w>.5&&max(abs(g.x-uHole.x),abs(g.y-uHole.y))<uHole.z-uAt.z*.5) y-=uAt.z*.8; y-=max(0.,max(abs(g.x),max(-g.y,g.y-96.))-384.)*.004; vP=vec3(g.x,y,g.y); vN=vec3(0.,1.,0.); vL=vP; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;for(let t=0;t<xC;t++){let n=[],r=[];for(let e=0;e<195;e++)for(let t=0;t<195;t++){let r=Math.max(0,Math.min(SC,t-1))-SC/2,i=Math.max(0,Math.min(SC,e-1))-SC/2;n.push(r,+(t===0||e===0||t===194||e===194),i)}for(let e=0;e<194;e++)for(let n=0;n<194;n++){if(t&&n>51&&n<142&&e>51&&e<142)continue;let i=e*195+n;r.push(i,i+195,i+1,i+1,i+195,i+195+1)}let o=new gh;o.setAttribute(`position`,new K(n,3)),o.setIndex(r);let s=new rf,c=new rf(0,0,0,0),l=new q(o,gS(i,{..._C,uAt:{value:s},uHole:{value:c},uAo:e.uAo,uAoAt:e.uAoAt},a));l.material.side=2,l.frustumCulled=!1,rC(l),this.group.add(l),this.levels.push({m:l,at:s,hole:c,cell:CC*2**t})}}follow(e,t){let n=null;for(let r of this.levels){let i=r.cell*2,a=Math.round(e/i)*i,o=Math.round(t/i)*i;if(r.at.set(a,o,r.cell,0),n){let e=n.z*SC/2-n.z*1.5;r.hole.set(n.x,n.y,e,1)}n=r.at}}},TC=`uniform sampler2D uKind,uMarks; uniform vec3 uCut; uniform vec4 uSignal; uniform sampler2D uAo; uniform vec3 uAoAt; float under(vec2 g){ return texture2D(uAo,(g-uAoAt.xy)/uAoAt.z+.5).r; } ${vC} ${yC} float frozen(vec2 g){ vec2 a=g-vec2(${_n.x.toFixed(2)},${_n.z.toFixed(2)}),b=g-vec2(${gn.x.toFixed(2)},${gn.z.toFixed(2)}),m=vec2(${((_n.x+gn.x)/2).toFixed(2)},${((_n.z+gn.z)/2).toFixed(2)}); float w=.9*noise(g*.9)+.5*noise(g*2.7)+.22*noise(g*7.); return smoothstep(.18,-.10,min(min(length(a*vec2(1.,.8))-1.5,length(b)-1.15),length((g-m)*vec2(1.,.6))-1.)+w-.62); } ${gC}
  // The stage's quick random numbers fall in lines when only the rarest are picked, so the sparkle has its own.
  float grain(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } vec2 h2(vec2 p){ return vec2(hash(p),hash(p+19.7)); } vec3 plates(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.; vec2 g=vec2(0.); for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y),r=o+.12+.76*h2(i+o)-f; float d=dot(r,r); if(d<a){ b=a; a=d; g=r; } else if(d<b) b=d; } return vec3(sqrt(b)-sqrt(a),g); }
  float hole(vec2 g,vec2 c,float r){ vec2 d=g-c; return length(d)-r*(.8+.45*noise(normalize(d+1e-4)*2.3+c)+.12*noise(g*9.)); }
  void main(){     vec2 g=vP.xz; float l=length(vP-uEye),e0=max(.5,l*.006),in_=step(max(abs(g.x),max(-g.y,g.y-96.)),382.); vec2 mapped=(g+384.)/vec2(768.,864.); vec3 n0=normalize(vec3(high(g-vec2(e0,0.))-high(g+vec2(e0,0.)),2.*e0,high(g-vec2(0.,e0))-high(g+vec2(0.,e0)))); n0=mix(vec3(0.,1.,0.),n0,in_); vec3 n=n0;
    float near=smoothstep(38.,5.,l),mid=smoothstep(170.,30.,l),steep=smoothstep(.80,.58,n0.y+.10*(n3(vP*.7)-.5)); vec4 kind=texture2D(uKind,mapped)*in_+vec4(0.,0.,1.,0.)*(1.-in_); steep*=(1.-kind.r)*(1.-.8*kind.b); vec2 mk=texture2D(uMarks,mapped).rg*in_;
    vec2 r=mat2(.8,.6,-.6,.8)*g; float a=noise(g*.045+3.),a2=noise(r*.16),b=noise(g*1.1),c=noise(r*5.3),e=noise(g*31.),e2=noise(r*13.);
    // Dust over broken stone, darker where the wind has taken the dust away, in long streaks that follow it.
    float streak=noise(vec2(r.x*.035+noise(g*.02)*2.,r.y*.31)); vec3 k=mix(vec3(.255,.118,.068),vec3(.525,.285,.165),clamp(a*.35+a2*.25+b*.12+streak*.28+.16*(c-.5)+.18*(e-.5)*near,0.,1.));
    n=normalize(n+(vec3(b-.5,0.,noise(g*1.1+9.)-.5)*.26*mid+vec3(c-.5,0.,noise(r*5.3+9.)-.5)*.30*near+(vec3(e-.5,0.,noise(g*31.+9.)-.5)*.40+vec3(e2-.5,0.,noise(r*13.+5.)-.5)*.3)*near*near));
    // Grit and chips, many small ones and few large.
    if(l<34.){ for(int s=0;s<3;s++){ float w=s==0?4.6:s==1?11.:26.; vec2 q=mat2(.8,.6,-.6,.8)*g*w+float(s)*7.3,i=floor(q),o=fract(q)-.5; float h=hash(i),big=.10+.34*h*h; vec2 at=(h2(i+3.)-.5)*.5,d=(o-at)*mat2(.9,.44*sign(h-.5),-.44*sign(h-.5),.9)*vec2(1.,1.+.8*hash(i+8.)); float on=step(.62+.25*(1.-smoothstep(.3,.6,noise(g*.7+float(s)*5.))),hash(i+5.))*(1.-kind.r)*(1.-kind.b)*(1.-.7*mk.g)*(1.-steep); float m=smoothstep(big,big*.72,length(d))*on*smoothstep(s==0?34.:s==1?18.:9.,3.,l); k=mix(k,mix(vec3(.135,.075,.055),vec3(.40,.235,.155),hash(i+9.)),m); n=normalize(n+vec3(d.x,0.,d.y)/big*1.0*m); } }
    // Bare rock, in thin beds, swept clean.
    float bed=n3(vec3(vP.y*2.6+n3(vP*.21)*2.2,g*.02)),fine=n3(vec3(vP.y*9.+n3(vP*.5)*2.,g*.05)); float rock=clamp(kind.g*smoothstep(.35,.62,noise(g*.23)+.35*(b-.5)+.2*(c-.5)),0.,1.)*(1.-kind.b); vec3 pl0=plates(r*.62+.6*vec2(noise(g*.8),noise(g*.8+5.))); vec3 slab=mix(vec3(.30,.165,.11),vec3(.60,.385,.265),bed*.55+hash(floor(r*.62+pl0.yz))*.12+c*.25); slab*=1.-.40*smoothstep(.07,.0,pl0.x)*smoothstep(.40,.62,noise(g*.55+3.)+.25*(c-.5)); k=mix(k,slab,rock*.85); n=normalize(n+rock*(vec3(pl0.y,0.,pl0.z)*smoothstep(.16,.02,pl0.x)*-.6+vec3(c-.5,0.,e2-.5)*.3)*mid);
    // The crust by the black rock, dried and frozen so often that it has cracked into plates of every size.
    if(kind.a>.01){ vec2 bent=g+vec2(noise(g*.55),noise(g*.55+9.))*2.6+vec2(noise(g*2.3),noise(g*2.3+4.))*.6+vec2(noise(g*7.),noise(g*7.+4.))*.12; vec3 big=plates(bent*.36),sm=plates(bent*1.35+3.); float gone=smoothstep(.36,.60,noise(g*.42+2.)+.3*(b-.5)),wide=.02+.07*noise(g*.8+6.),s=max(smoothstep(wide,wide*.25,big.x)*(.35+.65*gone),.6*smoothstep(.07,.015,sm.x)*smoothstep(.42,.62,noise(g*.33)))*(.55+.45*smoothstep(.3,.6,noise(g*1.7))); float kc=kind.a*smoothstep(.15,.55,kind.a+.6*(noise(g*.4)-.5)); vec3 pale=mix(vec3(.47,.315,.225),vec3(.70,.535,.42),.5*b+.3*e+.22*(hash(floor(bent*.36+big.yz))-.3)); pale=mix(pale,k,.22+.3*smoothstep(.55,.75,noise(g*.21+8.))); k=mix(k,mix(pale,vec3(.25,.135,.09),s*.8),kc*.85); n=normalize(n+kc*mid*(vec3(big.y,0.,big.z)*smoothstep(.22,.06,big.x)*(1.-s)*-.55+vec3(sm.y,0.,sm.z)*smoothstep(.18,.05,sm.x)*(1.-s)*-.3)); }
    // Sand. The dark sand of the dunes, and the loose red sea round the valley, both combed by the wind.
    float sand=max(kind.r,kind.b); if(sand>.01){ float w=g.x*1.7+g.y*6.1+noise(g*.21)*9.+noise(g*.9)*2.2,sn=sin(w),seen=smoothstep(70.,9.,l),amp=smoothstep(.02,.4,sand)*(.45+.55*noise(g*.07)); vec3 dk=mix(vec3(.021,.017,.018),vec3(.058,.045,.044),.35+.3*b+.25*sn*seen+.14*e2*near),rd=mix(vec3(.33,.165,.092),vec3(.60,.355,.215),.30+.3*a2+.22*sn*seen+.2*e*near); k=mix(k,mix(rd,dk,smoothstep(.2,.7,kind.r)),smoothstep(.05,.5,sand)); n=normalize(mix(n,n0,.72*smoothstep(.1,.6,sand))+vec3(.27,0.,.96)*cos(w)*.36*amp*seen*(1.-.8*mk.g)); }
    k=north(k,g,near,b,c,e);
    // Cliffs: beds of every thickness, none of them level or whole.
    if(steep>0.){ vec3 q=vP*vec3(.06,1.,.06); float y=vP.y+n3(vP*.045)*7.+n3(vP*.19)*1.6,t1=n3(vec3(y*.42,2.,g.x*.01)),t2=n3(vec3(y*1.7,5.,g.y*.03)),t3=n3(vec3(y*5.3,g*.11)),f=n3(vP*vec3(.9,.16,.9)),f2=n3(vP*vec3(2.9,.7,2.9)); vec3 w=mix(vec3(.175,.075,.048),vec3(.60,.345,.215),clamp(t1*.5+t2*.35+t3*.2+.2*(f-.5),0.,1.)); w*=.72+.42*f2; w*=1.-.45*smoothstep(.40,.22,f)*mid; k=mix(k,w,steep); n=normalize(n+steep*((vec3(f,.5,n3(vP*vec3(.9,.16,.9)+7.))-.5)*1.0+vec3(0.,(t2-.5)*1.1+(t3-.5)*.7,0.)+(vec3(f2,n3(vP*2.9+3.),n3(vP*2.9+8.))-.5)*.7)); (void(q)); }
    // Pressed by wheels: darker, smoother, with the prints of the cleats.
    float pr=smoothstep(.25,.7,mk.g+.12*(c-.5)); k=mix(k,k*mix(vec3(.66,.62,.60),vec3(.80),.5+.5*sin((g.x+g.y)*38.)*near),pr*(1.-steep));
    float th=smoothstep(.10,.55,mk.r+(c-.5)*.2+(e-.5)*.1),lit_=0.; vec3 before=k; k=rime(k,n,vec3(g.x,vP.y*.2,g.y),0.); k=mix(k,before*.72,th*uFrost*step(.05,uFrost)); float cover=clamp(length(k-before)*3.,0.,1.);
    float ice=in_>.5&&length(g-vec2(${L.x.toFixed(1)},${L.z.toFixed(1)}))<16.?frozen(g):0.; vec3 v=normalize(uEye-vP),glow=vec3(0.); float shut=1.;
    if(ice>0.){ vec3 rf=refract(-v,normalize(mix(n0,n,.3)),1./1.31),c0=vec3(0.); float T=1.; for(int i=0;i<4;i++){ vec3 z=vP+rf*(.06+float(i)*float(i)*.11); float lay=smoothstep(.55,.8,n3(vec3(z.x*.7,z.y*4.,z.z*.7))),cr=pow(1.-abs(fract(z.x*.31+z.z*.23+.8*n3(z*.9)+float(i)*.37)*2.-1.),34.); c0+=T*(mix(vec3(.10,.22,.31),vec3(.30,.43,.50),lay)+vec3(.45,.6,.68)*cr*.5); T*=.6; } k=mix(k,c0*.62+vec3(.12,.07,.04)*e,ice*.93); n=normalize(mix(n,n0,ice*.75)); 
      // Something warm is under it. It shows only through the ice, and it sinks when the ice is opened.
      glow+=vec3(1.,.36,.09)*uCut.y*ice*.055*(.6+.8*n3(vec3(g*1.7,uTime*.25)))*exp(-length(g-vec2(${_n.x.toFixed(2)},${_n.z.toFixed(2)}))*.35); }
    { float o1=hole(g,vec2(${gn.x.toFixed(2)},${gn.z.toFixed(2)}),.52),o2=uCut.x>.01?hole(g,vec2(${_n.x.toFixed(2)},${_n.z.toFixed(2)}),.30*uCut.x):1.,o=min(o1,o2); if(l<60.&&o<.5){ k=mix(k,mix(vec3(.40,.47,.52),k,.35),smoothstep(.22,.03,o)*.7); shut=mix(1.,.02,smoothstep(.03,-.05,o)); glow+=vec3(1.,.34,.08)*smoothstep(.03,-.16,o)*(o1<o2?.10+.9*uCut.z:.5*uCut.y); } }
    if(uSignal.w>0.){ float d=length(g-uSignal.xy)-uSignal.z,w=.05+.012*l; glow+=vec3(1.,.56,.20)*uSignal.w*(smoothstep(w,0.,abs(d))+.22*step(d,0.)*exp(min(d,0.)*.42))*(.7+.6*c); }
    vec3 L=lit(vP,n),o=k*L*under(g)*shut+glow; float fr=pow(1.-max(dot(n,v),0.),4.); o+=max(cover*.5,ice*.9)*fr*(around(vP,reflect(-v,n))*1.6+uSunCol*.02)*shut;
    if(l<26.&&cover>.05){ vec2 q=floor(g*52.); float h=grain(q); if(h>.965){ float t=pow(max(0.,sin(grain(q+3.7)*40.+dot(v,vec3(h*90.,31.,h*57.)))),24.); vec2 f=fract(g*52.)-.5-.5*(vec2(grain(q+11.3),grain(q+29.1))-.5); o+=t*cover*smoothstep(.27,0.,length(f))*1.5*(L*2.6+uAir*.5)*smoothstep(26.,3.,l); } }
    gl_FragColor=vec4(air(o,vP),1.); }`.replace(`(void(q));`,``),EC=`${yC} void main(){ vec3 n=normalize(vN),f=n; n=normalize(n+(vec3(n3(vL*8.),n3(vL*8.+5.),n3(vL*8.+11.))-.5)*.42+(vec3(n3(vL*27.),n3(vL*27.+5.),n3(vL*27.+11.))-.5)*.35); float h=n3(vL*2.7),w=n3(vL*11.); float m1=n3(vP*13.),m2=n3(vP*37.); n=normalize(n+(vec3(m1,n3(vP*13.+5.),n3(vP*13.+9.))-.5)*.45+(vec3(m2,n3(vP*37.+5.),n3(vP*37.+9.))-.5)*.35); vec3 k=mix(vec3(.125,.068,.050),vec3(.335,.190,.130),h*.5+w*.2+m1*.18+m2*.16); k=mix(k,vec3(.47,.262,.155),smoothstep(.50,.95,f.y+.5*(h-.5)+.2*(w-.5))*.75); k=rime(k,f,vP,0.); gl_FragColor=vec4(air(k*lit(vP,n)*mix(.42,1.,smoothstep(-.9,.1,f.y)),vP),1.); }`,ew=class{group=new G;small=[];at={x:1e9,z:1e9};M=new lf;Q=new pd;E=new yf;constructor(){let e=gS(EC,_C,mS);for(let t=0;t<5;t++)for(let n of[!0,!1]){let r=dr.filter(e=>e.kind===t&&e.r>.9===n);if(!r.length)continue;let i=new r_(lC(t*3.7+1,n?18:8),e,r.length);i.frustumCulled=!1,r.forEach((e,t)=>i.setMatrixAt(t,this.put(e.x,e.z,e.r,e.tall,e.sink,e.turn,t,e.long))),this.group.add(i)}for(let t=0;t<4;t++){let n=new r_(lC(t*5.1+2,3),e,700);n.frustumCulled=!1,n.userData.near=!0,this.small.push(n),this.group.add(n)}}put(e,t,n,r,i,a,o,s=1+.45*l(o,3,7)){return this.M.compose(new U(e,R(e,t)+n*r*(1-2*i)*.7,t),this.Q.setFromEuler(this.E.set((l(o,1,7)-.5)*.7,a,(l(o,2,7)-.5)*.7)),new U(n*s,n*r,n/Math.sqrt(s)))}follow(e,t){if(Math.hypot(e-this.at.x,t-this.at.z)<7)return;this.at={x:e,z:t};let n=1.55,r=[0,0,0,0];for(let i=-27;i<=27;i++)for(let a=-27;a<=27;a++){if(a*a+i*i>729)continue;let o=Math.floor(e/n)+a,s=Math.floor(t/n)+i,c=l(o,s,201),d=(o+l(o,s,202))*n,f=(s+l(o,s,203))*n;if(Math.abs(d)>382||f<-382||f>478||c>(.2+.55*Math.max(0,u(d/13,f/13,205)+.15)+.25*Math.max(0,u(d/4,f/4,206)))*(1-.95*En(d,f))*(1-Tn(d,f))*(1-.55*tr(d,f))||Cn(d,f)<.3||tw.some(e=>Math.hypot(d-e.x,f-e.z)<e.r))continue;let p=.035+.21*l(o,s,204)**3.4;if(p>.07&&Math.hypot(d-M.x,f-M.z)<24)continue;let m=(o*7+s*13&1023)%4;r[m]<700&&this.small[m].setMatrixAt(r[m]++,this.put(d,f,p,.6+.4*l(o,s,207),.2+.3*l(o,s,208),l(o,s,209)*6.28,o*31+s))}this.small.forEach((e,t)=>{e.count=r[t],e.instanceMatrix.needsUpdate=!0})}},tw=[{...I,r:2.6},{...gn,r:1},{..._n,r:.8},...yn.map(e=>({...e,r:.7})),...vn.map(e=>({...e,r:.6}))];function nw(){let e=1100,t=[],n=[],r=t=>{let n=t/e*2-1;return nn.a+Math.PI*(Math.abs(n)<.45?n*.72:Math.sign(n)*(.324+(Math.abs(n)-.45)*1.2291))};for(let n=0;n<=e;n++){let i=r(n===e?0:n),a=dn(i),o=Math.sin(i),s=Math.cos(i),c=0;for(let e=0;e<=190;e++){let n=-1.6+(e/190)**.82*(a+1.6),r=1+.012*u(i*41,n*2.7,93);c=pn(i,Math.max(0,n))*r,t.push(Tt.x+o*c,cr+n,Tt.z+s*c)}for(let e=1;e<=40;e++){let n=c*(1-e/40);t.push(Tt.x+o*n,cr+fn(i,n),Tt.z+s*n)}}for(let t=0;t<e;t++)for(let e=0;e<230;e++){let r=t*231+e;n.push(r,r+231,r+1,r+1,r+231,r+231+1)}let i=new gh;i.setAttribute(`position`,new K(t,3)),i.setIndex(n),i.computeVertexNormals();let a=gS(`uniform vec3 uCut; ${yC} void main(){ vec3 n=normalize(vN),v=normalize(uEye-vP),f; if(dot(n,v)<0.) n=-n; f=n; float y=vP.y-(${cr.toFixed(2)}); vec3 d=vP-vec3(${L.x.toFixed(2)},${cr.toFixed(2)},${L.z.toFixed(2)}); float out_=d.x*${L.nx.toFixed(4)}+d.z*${L.nz.toFixed(4)},side=d.x*${L.nz.toFixed(4)}-d.z*${L.nx.toFixed(4)};
      float a=n3(vP*.55),b=n3(vP*vec3(2.1,1.2,2.1)),c=n3(vP*7.),e=n3(vP*23.),flow=n3(vec3(vP.x*1.1,vP.y*.13,vP.z*1.1)); n=normalize(n+(vec3(a,n3(vP*.55+5.),n3(vP*.55+9.))-.5)*.35+(vec3(b,n3(vP*2.1+5.),n3(vP*2.1+9.))-.5)*.5+(vec3(c,n3(vP*7.+5.),e)-.5)*.42);
      float close=smoothstep(24.,7.,length(uEye-vP)),h=0.,split=1.,grain=.5; /* Seen from near, the rock is broken: cracks between hard faces, and grit. Far away none of it is worked out. */
      if(close>0.){ vec3 z=vP+(vec3(a,b,c)-.5)*.5; float r1=abs(n3(z*vec3(1.9,1.3,1.9)+3.)*2.-1.),r2=abs(n3(z*vec3(4.7,3.6,4.7)+11.)*2.-1.),g1=n3(vP*31.),g2=n3(vP*83.); split=smoothstep(.0,.16,r1)*mix(1.,smoothstep(.0,.20,r2),.75); grain=g1*.55+g2*.45; h=close*(.20*min(r1,.42)+.085*min(r2,.45)+.030*c+.012*g1+.005*g2); }
      { vec3 sx=dFdx(vP),sy=dFdy(vP),r1=cross(sy,f),r2=cross(f,sx); float det=dot(sx,r1); vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2); n=normalize(mix(n,f,close*.45)-clamp(g/max(abs(det),1e-9),-1.6,1.6)); }
      vec3 k=mix(vec3(.028,.021,.021),vec3(.092,.066,.058),b*.45+c*.3+e*.3); k=mix(k,vec3(.155,.080,.052),smoothstep(.52,.78,flow)*.55); k*=mix(1.,mix(.30,1.,split)*(.62+.76*grain),close); float lies=f.y+.35*(b-.5)+.2*(c-.5); k=mix(k,vec3(.42,.225,.135)*mix(1.,.72+.56*grain,close),mix(smoothstep(.50,.92,lies),smoothstep(.60,.74,mix(f.y,n.y,.6)+.30*(b-.5)+.35*(grain-.5)),close)*.85); k=mix(k,vec3(.40,.215,.13),smoothstep(1.9,.0,y+1.3*(a-.5)+.5*(c-.5))*.65); k=rime(k,f,vP,0.);
      float in_=smoothstep(1.0,.93,length(vec2((side+.28*sin(y*2.1))/${L.wide.toFixed(2)},max(0.,y+.2)/${L.high.toFixed(2)}))+.46*(n3(vP*1.3)-.5)+.22*(b-.5)+.10*(c-.5))*smoothstep(1.95,1.7,out_+1.1*(n3(vP*1.7+7.)-.5)+.4*(c-.5))*step(-3.,out_); vec3 glow=vec3(0.); float ice=in_;
      if(ice>0.){ vec3 r=refract(-v,normalize(mix(f,n,.35)),1./1.31),c0=vec3(0.); float T=1.; for(int i=0;i<5;i++){ vec3 z=vP+r*(.08+float(i)*float(i)*.13); float bed=smoothstep(.50,.80,n3(vec3(z.x*.5,z.y*3.1+n3(z*.8)*1.8,z.z*.5))),crack=pow(1.-abs(fract(z.x*.33+z.y*.21+.7*n3(z*.7)+float(i)*.37)*2.-1.),42.); c0+=T*(mix(vec3(.07,.18,.27),vec3(.30,.44,.52),bed)+vec3(.55,.75,.85)*crack*.5); T*=.6; }
        k=mix(k,c0*.75+vec3(.10,.055,.03)*smoothstep(.45,.75,b),ice*.95); n=normalize(mix(n,f,ice*.7)); glow=ice*k*(uUp*1.5+uSunCol*.045)+vec3(1.,.36,.09)*uCut.y*ice*.20*(.45+.9*n3(vP*1.6+vec3(0.,-uTime*.12,0.)))*smoothstep(2.6,.2,y); }
      float shut=smoothstep(2.3,1.7,abs(side))*smoothstep(1.9,1.2,out_)*smoothstep(9.,7.,y)*step(-3.,out_); vec3 L=shut>.99?around(vP,n)*1.15+embers(vP,n):mix(lit(vP,n),around(vP,n)*1.15+embers(vP,n),shut); L+=uUp*vec3(.35,1.0,1.55)*1.6*exp(-dot(vec3(side,max(0.,y-1.),out_-.6),vec3(side,max(0.,y-1.),out_-.6))*.16)*step(-3.,out_)*(1.-ice); vec3 o=k*L*mix(.55,1.,smoothstep(-.7,.3,f.y))*mix(1.,.62,smoothstep(1.6,.2,out_)*smoothstep(2.4,1.2,abs(side)))+glow; o+=ice*pow(1.-max(dot(n,v),0.),4.)*around(vP,reflect(-v,n))*1.2; gl_FragColor=vec4(air(o,vP),1.); }`,_C);a.side=2;let o=new q(i,a);return o.frustumCulled=!1,o}var rw=`${yC} uniform float uSlant; void main(){ vec3 n=normalize(vN),f=n; float near=smoothstep(26.,4.,length(vP-uEye)),y=vL.y*2.1+vL.x*uSlant+.35*n3(vL*1.7),bed=floor(y*1.3),line=n3(vec3(y*7.,vL.z*.6,vL.x*.6)),fine=n3(vec3(y*23.,vL.z*1.3,bed)),big=n3(vec3(y*1.3,bed,3.)),grain=n3(vL*31.),chip=n3(vL*9.),cut=smoothstep(.42,.5,abs(fract(y*1.3)-.5));
  vec3 k=mix(vec3(.36,.090,.046),vec3(.60,.235,.105),smoothstep(.25,.75,big*.6+line*.4)); k=mix(k,vec3(.76,.50,.32),smoothstep(.56,.80,big*.55+fine*.25+line*.25)*.7); k*=.72+.26*fine+.24*grain; k*=1.-.4*cut; k=mix(k,k*.55,smoothstep(.36,.2,chip)*.6);
  n=normalize(n+(vec3(chip,n3(vL*9.+5.),n3(vL*9.+11.))-.5)*.5+vec3(0.,(line-.5)*.7,0.)+(vec3(grain,n3(vL*31.+5.),n3(vL*31.+9.))-.5)*.4*near); k=mix(k,vec3(.50,.25,.14),smoothstep(.55,1.,f.y+.4*(chip-.5))*.55); k=rime(k,f,vP,0.); gl_FragColor=vec4(air(k*lit(vP,n)*mix(.42,1.,smoothstep(-.9,.1,f.y)),vP),1.); }`,iw=class{mesh;corners=[];q=new pd;tilt=new pd;axis=new U;v=new U;was=null;size;constructor(e,t,n,r){let i=lC(e,n),a=i.getAttribute(`position`),o=Math.max(1,Math.floor(a.count/700));this.size=new U(t*1.08,t,t*.98);for(let e=0;e<a.count;e+=o)this.corners.push(new U().fromBufferAttribute(a,e).multiply(this.size));this.mesh=new q(i,gS(rw,{..._C,uSlant:{value:r}})),this.mesh.scale.copy(this.size),this.mesh.frustumCulled=!1,this.mesh.userData.near=!0,this.q.setFromEuler(new yf(e,e*2.1,e*.7))}show(e,t){if(this.was){let t=e.x-this.was.x,n=e.z-this.was.z,r=Math.hypot(t,n),i=e.turn-this.was.turn;r>1e-5&&r<3&&i&&this.q.premultiply(this.tilt.setFromAxisAngle(this.axis.set(n/r,0,-t/r),i))}this.was={x:e.x,z:e.z,turn:e.turn};let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r)||1;this.tilt.setFromAxisAngle(this.axis.set(r/i,0,-n/i),e.tip*.13);let a=this.mesh;a.quaternion.multiplyQuaternions(this.tilt,this.q);let o=0;for(let e of this.corners)o=Math.min(o,this.v.copy(e).applyQuaternion(a.quaternion).y);a.position.set(e.x,R(e.x,e.z)-o-e.r*.07+(e.hop??0),e.z)}},aw=class{group=new G;block=new iw(3.3,2.3,24,.5);loose=[new iw(5.9,.9,14,-.7),new iw(8.2,.78,14,1.1),new iw(11.7,1.02,14,.2)];constructor(){this.group.add(this.block.mesh,...this.loose.map(e=>e.mesh))}show(e,t,n){this.block.show(e,n),this.loose.forEach((e,r)=>{let i=t?.all[r];e.mesh.visible=!!i,i&&e.show(i,n)})}};function ow(){let e=new G,t=1.95,n=[],r=[];for(let e=0;e<=96;e++)for(let i=0;i<=22;i++){let a=e/96*Math.PI*2,o=1-.012*Math.max(0,Math.sin(a*9+1))**3-.13*Math.exp(-(((a-3.9)/.11)**2))-.05*Math.exp(-(((a-3.62)/.06)**2)),s=i/22*t*(1-(1-o)*sw(i/22)),c=s<.45?.1*(s/.45)**2:.1+(s-.45)*.43;if(n.push(Math.sin(a)*s,c-.3,Math.cos(a)*s),e<96&&i<22){let t=e*23+i;r.push(t,t+1,t+22+1,t+1,t+22+2,t+22+1)}}let i=new gh;i.setAttribute(`position`,new K(n,3)),i.setIndex(r),i.computeVertexNormals();let a=gS(`vec2 cell(vec2 p){ vec2 r=vec2(1.,1.732),h=r*.5,a=mod(p,r)-h,b=mod(p-h,r)-h; return dot(a,a)<dot(b,b)?a:b; }
    void main(){ vec3 n=normalize(vN),v=normalize(uEye-vP); bool out_=gl_FrontFacing; if(!out_) n=-n; float r=length(vL.xz)/${t.toFixed(2)},a=atan(vL.x,vL.z),g=n3(vL*9.),e=n3(vL*37.),streak=n3(vec3(a*7.,r*1.6,1.))*.6+n3(vec3(a*21.,r*2.4,4.))*.4; vec3 k;
      if(out_){ vec2 c=abs(cell(vL.xz*5.2)); float seam=smoothstep(.41,.485,max(c.x*.866+c.y*.5,c.y)); k=mix(vec3(.50,.33,.20),vec3(.075,.055,.048),smoothstep(.25,.72,streak*.8+.35*(1.-r)+.25*(g-.5))); k*=.8+.35*e; k=mix(k,k*.45,seam*.7); }
      else { float rib=smoothstep(.03,.012,abs(fract(a*8./6.2832)-.5))+smoothstep(.02,.008,abs(r-.52)); k=mix(vec3(.52,.47,.40),vec3(.36,.27,.20),g*.7+.2*e); k*=1.+.35*rib; n=normalize(n+vec3(0.,0.,.25)*rib); }
      float rim=smoothstep(.955,.985,r); k=mix(k,vec3(.56,.52,.46)*(.7+.5*e),rim*.8); float sand=smoothstep(.45,.95,n.y+.7*(g-.5)); k=mix(k,vec3(.20,.125,.095),sand*.65); vec3 rf=reflect(-v,n); float fr=pow(1.-max(dot(n,v),0.),4.); gl_FragColor=vec4(air(k*lit(vP,n)+(.03+.25*fr)*around(vP,rf),vP),1.); }`);a.side=2;let o=new q(i,a);return o.frustumCulled=!1,e.add(o),e.position.set(gt.x,R(gt.x,gt.z)+.08,gt.z),e.rotation.set(1.2,gt.turn,.12,`YXZ`),e}var sw=e=>Math.max(0,(e-.6)/.4)**2,cw={col:[.56,.53,.47],worn:1,dust:1},lw={col:[.4,.27,.15],worn:1,dust:1},uw={col:[.34,.32,.3],metal:.25,dust:1},dw={col:[.38,.25,.09],metal:.8,dust:.9},fw={col:[.52,.19,.06],worn:1,dust:.8},pw=(e,t=9.6)=>({col:e,glow:t}),mw=Math.PI,hw=(e,t,n)=>{let r=1e9;for(let i of[-1,0,1])for(let a of[-1,0,1]){let o=ni(e,i*t,a*n);r=Math.min(r,R(o.x,o.z))}return r};function gw(e,t,n,r=null){let i=document.createElement(`canvas`);i.width=1024,i.height=Math.round(1024*n/t);let a=i.getContext(`2d`);a.fillStyle=`#000`,a.fillRect(0,0,i.width,i.height),a.fillStyle=`#fff`,a.font=`500 ${i.height*.86}px Barlow, "Helvetica Neue", sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(e,i.width/2,i.height*.54,i.width*.96);let o=new v_(i);o.generateMipmaps=!0;let s=new b1(t,n,24,8),c=s.attributes.position;if(r)for(let e=0;e<c.count;e++){let t=(r.up?c.getX(e):c.getY(e))/r.r;r.up?c.setX(e,Math.sin(t)*r.r):c.setY(e,Math.sin(t)*r.r),c.setZ(e,(Math.cos(t)-1)*r.r)}s.computeVertexNormals();let l=(e,t)=>t?`asin(clamp(${e}/${r.r.toFixed(3)},-1.,1.))*${r.r.toFixed(3)}`:e,u=new q(s,gS(`uniform sampler2D uInk; void main(){ vec2 u=vec2(${l(`vL.x`,!!r?.up)}/${t.toFixed(3)}+.5,${l(`vL.y`,!!r&&!r.up)}/${n.toFixed(3)}+.5); float k=texture2D(uInk,u).r*smoothstep(.84,.62,n3(vL*vec3(5.,9.,5.))*.65+n3(vL*31.)*.35); if(k<.35) discard; vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; gl_FragColor=vec4(air(vec3(.10,.085,.075)*lit(vP,n),vP),1.); }`,{uInk:{value:o}}));return u.userData.noShadow=!0,u}var _w=class{group=new G;heater=new G;water;level=0;lamps=[];constructor(){let e=aC(0),t=(t,n)=>{let r=new q(t.build(),e);return n.add(r),r},n=(e,t,n)=>{let r=new G;return r.position.set(e.x,hw(e,t,n),e.z),r.rotation.y=e.turn,this.group.add(r),r};this.garage(t,n(wr,1.5,2)),this.water=this.tanks(t,n(Tr,1.6,1)),this.rack(t,n(Er,1,.4)),this.quarters(t,n(ei,5,2)),this.array(t,n(ti,3,.6)),this.lines(t),this.group.updateMatrixWorld(!0),this.group.traverse(e=>{e instanceof q&&(e.frustumCulled=!0)})}shine(e,t,n,r,i,a){e.updateMatrixWorld(!0);let o=e.localToWorld(new U(t,n,r));this.lamps.push({x:o.x,y:o.y,z:o.z,w:i,tint:a})}garage(e,t){let n=new d9,r=(e,t=0)=>Array.from({length:13},(n,r)=>{let i=r/12*mw;return[Math.cos(i)*e*1.06,1.18+Math.sin(i)*(1.52+(e-1.3))-t*Math.sin(i)**2]});for(let[e,t]of[-1.95,-.98,0,.98,1.95].entries()){let i=r(1.36);for(let r=1;r<i.length;r++)n.rod([i[r-1][0],i[r-1][1],t],[i[r][0],i[r][1],t],.045,e===4?fw:X,10);for(let r of[-1,1])n.rod([r*1.44,1.2,t],[r*1.46,-.25,t],.045,e===4?fw:X,10).at(r*1.46,.02,t).box(.24,.06,.3,Y,.012)}for(let e=0;e<4;e++){let t=-1.465+e*.975,i=r(1.33,.035+e%2*.02);for(let r=1;r<i.length;r++){let[a,o]=i[r-1],[s,c]=i[r],l=Math.atan2(c-o,s-a);n.at((a+s)/2,(o+c)/2,t,0,0,l).box(Math.hypot(s-a,c-o)*1.06,.075,.95,(r+e)%5==1?lw:(r*3+e)%7==2?uw:cw,.03)}for(let r of[-1,1])for(let[i,a]of[[.86,cw],[.3,e===1&&r>0?lw:uw]])n.at(r*1.425,i,t).box(.075,.54,.95,a,.03)}for(let e=0;e<5;e++)n.at(-1.1+e*.55,1.28,-1.98).box(.52,e===0||e===4?1.9:2.7,.07,e%2?uw:cw,.025);n.at(0,2.5,2,0,0,mw/2).cyl(.13,.13,1.9,lw,18);for(let e of[-.7,0,.7])n.at(e,2.5,2,0,0,mw/2).cyl(.14,.14,.05,Z,18);n.at(0,2.3,1.2).box(.34,.06,.12,Y,.015).at(0,2.262,1.2).box(.28,.02,.08,pw([1.7,1,.45]),.004);for(let e of[-1,1]){n.at(e*.47,.035,.3).box(.42,.035,3.2,Y,.008).at(e*.47,-.01,2.62,.075).box(.42,.035,1.5,Y,.008);for(let t=0;t<15;t++)n.at(e*.47,.056,-1.1+t*.22).box(.38,.012,.03,X,.003)}n.at(.75,1.05,-1.86).box(.42,.62,.16,Y,.02).at(.75,1.2,-1.775).box(.2,.1,.01,pw([.35,1,.45],9.3),.003).at(-.72,1.25,-1.82).box(.62,.03,.22,X,.006);for(let e=0;e<4;e++)n.at(-.94+e*.15,1.35,-1.82).cyl(.05,.05,.15,e%2?fw:cw,12);n.at(1.33,1.05,.55,0,0,mw/2).add(new S1(.2,.035,8,22).rotateX(mw/2),Z),e(n,t);let i=gw(`KETTLE`,1.3,.26);i.position.set(1.475,.92,-.45),i.rotation.y=mw/2,t.add(i),this.shine(t,0,2,.9,.8,[1,.6,.28])}tanks(e,t){let n=new d9;for(let e of[-1,1]){let t=e*1.05;n.at(t,1.55,0).add(new C_(.82,.82,1.65,32),cw,.3).at(t,2.375,0).lathe([[.82,0],[.79,.13],[.66,.27],[.4,.37],[.12,.4],[0,.4]],cw,32).at(t,.725,0,mw).lathe([[.82,0],[.74,.14],[.5,.24],[0,.27]],Y,28);for(let e of[.86,1.55,2.26])n.at(t,e,0).add(new C_(.84,.84,.055,32),e===1.55?fw:X,.2);for(let e=0;e<4;e++){let r=e*mw/2+mw/4;n.rod([t+Math.sin(r)*.74,1,Math.cos(r)*.74],[t+Math.sin(r)*.86,-.25,Math.cos(r)*.86],.045,X,10).at(t+Math.sin(r)*.85,.03,Math.cos(r)*.85).cyl(.13,.15,.05,Y,14)}n.at(t,2.8,0).cyl(.13,.15,.08,X,16).at(t,2.87,0).cyl(.09,.09,.07,fw,12);for(let r=0;r<6;r++){let i=(e>0?-.4:.8)+r*.42;n.at(t+Math.sin(i)*.835,1.2+.7*(r*5%7/7),Math.cos(i)*.835,0,i).box(.24,.32+r%2*.2,.02,r%3?dw:uw,.006)}n.rod([t,.52,0],[t*.3,.42,.35],.04,X,10)}n.at(0,1.3,.5).box(.44,2.05,.1,Y,.02).at(0,1.38,.565).box(.2,1.66,.02,pw([.3,.4,.46]),.004);for(let e of[.5,2.25])n.at(0,e,.66).box(.24,.09,.2,X,.015);for(let e=0;e<=4;e++)n.at(.165,.56+e*.41,.6).box(.09,e%2?.012:.022,.05,e===4?fw:cw,.003);for(let e of[-.095,.095])n.rod([e,.5,.74],[e,2.25,.74],.009,X);n.rod([0,.5,.7],[0,.62,1.02],.055,X,14).rod([0,.62,1.02],[0,.86,1.1],.055,X,14).at(0,.9,1.115,.32).lathe([[.05,0],[.075,.03],[.13,.1],[.14,.11],[.12,.11],[.06,.02]],fw,24).rod([0,.6,1],[0,-.2,1.05],.03,X).at(.22,1,.575).box(.012,.2,.01,Z,.002),e(n,t);let r=new q(new C_(.062,.062,1,20).translate(0,.5,0),gS(`void main(){ vec3 n=normalize(vN),v=normalize(uEye-vP); float f=pow(1.-max(dot(n,v),0.),2.); vec3 o=vec3(.05,.26,.38)*lit(vP,n)+vec3(.03,.27,.42)*(.55+.45*max(dot(n,v),0.))/max(.55,uUp.r*2.6+.3)+.5*f*around(vP,reflect(-v,n)); gl_FragColor=vec4(air(o,vP),1.); }`));r.position.set(0,.56,.66),r.scale.y=.001,r.userData.noShadow=!0,t.add(r);let i=gS(`void main(){ vec3 n=normalize(vN),v=normalize(uEye-vP); float f=pow(1.-max(dot(n,v),0.),2.5); vec3 r=reflect(-v,n); gl_FragColor=vec4(air(around(vP,r)*1.2+uSunCol*pow(max(dot(r,uSunDir),0.),50.),vP),.08+.5*f); }`);i.transparent=!0,i.depthWrite=!1;let a=new q(new C_(.078,.078,1.72,24,1,!0),i);a.position.set(0,1.38,.66),a.userData.noShadow=!0,a.renderOrder=4,t.add(a);let o=gw(`WATER`,1,.3,{r:.85,up:!0});return o.position.set(-1.05,1.92,.85),t.add(o),this.shine(t,0,1.4,1.1,.55,[.62,.88,1]),r}rack(e,t){let n=new d9;for(let e of[-1,1])n.rod([e*.92,-.25,-.12],[e*.92,1.92,-.12],.035,X,10).rod([e*.92,.02,.36],[e*.92,.62,-.12],.026,X,10).at(e*.92,.02,.05).box(.12,.05,.75,Y,.012);for(let e of[.42,.98,1.88])n.rod([-.98,e,-.12],[.98,e,-.12],.028,X,10);n.at(0,1.43,-.13).box(1.78,.82,.025,lw,.006).at(0,.44,.06).box(1.72,.03,.4,Y,.008).at(0,1.96,-.02,.35).box(1.98,.025,.4,cw,.008).at(.35,1.8,.1).box(.24,.035,.05,pw([1.7,1,.45]),.005),n.rod([-.74,1.72,-.07],[-.74,1.08,-.07],.014,fw).at(-.74,1,-.07).box(.13,.19,.014,X,.005).rod([-.5,1.7,-.07],[-.5,1.3,-.07],.016,lw).at(-.5,1.71,-.07).box(.15,.05,.05,X,.01).at(-.23,1.5,-.08).add(new S1(.105,.024,8,24),fw).at(-.23,1.5,-.055).add(new S1(.085,.02,8,24),fw).at(.05,1.42,-.08,0,0,.08).box(.05,.46,.012,X,.003).at(.06,1.69,-.08).box(.06,.12,.035,Z,.01);for(let[e,t]of[[.66,.3],[.76,.22]])n.rod([e,1.66,-.08],[e,1.66-t,-.08],.012,X).at(e,1.67,-.08,mw/2).add(new S1(.028,.01,6,14),X).at(e,1.66-t,-.08,mw/2).add(new S1(.024,.01,6,14),X);for(let e of[-.74,-.5,-.23,.06,.35,.66,.76])n.at(e,1.73,-.09).box(.02,.03,.07,Z,.003);n.rod([.35,1.32,-.1],[.35,1.32,.16],.012,X).rod([.35,1.32,.16],[.35,1.37,.19],.012,X).at(-.55,.57,.06).box(.46,.24,.3,Y,.02).at(-.55,.7,.06).box(.4,.02,.24,Z,.005),n.at(.74,.5,.06).cyl(.17,.2,.08,Y,20).at(.74,.66,.06).cyl(.1,.12,.25,fw,20).at(.74,.82,.06).cyl(.085,.085,.08,Z,18).at(.74,.885,.06).lathe([[.08,0],[.075,.045],[.045,.08],[0,.09]],{col:[.45,.42,.36],metal:.8,dust:.3},20);for(let e=0;e<3;e++){let t=e*2.094+.5;n.rod([.74+Math.sin(t)*.11,.56,.06+Math.cos(t)*.11],[.74+Math.sin(t)*.15,.78,.06+Math.cos(t)*.15],.011,X)}e(n,t);let r=new d9;r.at(0,0,0).cyl(.03,.036,.11,fw,16).at(0,-.1,0).cyl(.024,.017,.11,{col:[.55,.2,.06],metal:.6,dust:.2},16).at(0,.072,0).add(new S1(.024,.008,6,16),X),e(r,this.heater),this.heater.position.set(.35,1.23,.165),this.heater.scale.setScalar(1.35),t.add(this.heater),this.shine(t,.35,1.6,.35,.35,[1,.6,.28])}quarters(e,t){let n=new d9,r=2.02,i=1.86;n.at(0,r,0,0,0,mw/2).add(new C_(i,i,9.6,48),cw,.25);for(let e of[-1,1])n.at(e*4.8,r,0,0,0,-e*mw/2).lathe([[i,0],[i*.97,.26],[i*.8,.58],[i*.48,.8],[.5,.88],[0,.9]],cw,48).at(e*5.68,r,0,0,0,mw/2).cyl(.46,.46,.1,X,24).at(e*5.74,r,0,0,0,mw/2).cyl(.36,.36,.08,Y,24);for(let e of[-4.8,-3.2,-1.6,0,1.6,3.2,4.8])n.at(e,r,0,0,0,mw/2).add(new C_(1.895,1.895,.12,48),Math.abs(e)>4?fw:X,.2);for(let e=0;e<6;e++)for(let t=0;t<5;t++){if((e*5+t*3)%11==4)continue;let i=-.95+t*.475+.04*Math.sin(e*7+t),a=-4+e*1.6;n.at(a,r+Math.cos(i)*1.9100000000000001,Math.sin(i)*1.9100000000000001,i).box(1.42-.1*((e+t)%3),.07,.84,(e*3+t)%4==0?lw:(e+t*2)%5==1?dw:uw,.03)}for(let[e,t]of[-3.95,-2.35,-.75,3.95].entries())n.at(t,2.2,1.84,mw/2).cyl(.34,.36,.14,X,28).at(t,2.2,1.915,mw/2).cyl(.25,.25,.02,e===1?pw([1.75,.95,.38],9.9):{col:[.012,.014,.019],metal:1.6,dust:.3},28);n.at(1.2,1.62,2.55).box(1.62,2.26,1.75,cw,.1).at(1.2,1.55,3.44).box(1.06,1.86,.06,Y,.03).at(1.2,1.55,3.48).box(.9,1.68,.04,lw,.1).at(1.2,1.95,3.505,mw/2).cyl(.15,.15,.02,{col:[.012,.014,.019],metal:1.6,dust:.3},20).at(1.52,1.45,3.53).box(.05,.24,.05,X,.01).at(1.2,2.86,3.46).box(.4,.07,.12,Y,.015).at(1.2,2.815,3.47).box(.3,.02,.07,pw([1.5,.95,.5],9.2),.004);for(let e=0;e<3;e++)n.at(1.2,.4-e*.19,3.68+e*.27).box(1,.05,.27,Y,.01);for(let e of[-1,1])n.rod([1.2+e*.56,.42,3.5],[1.2+e*.56,1.35,3.5],.022,fw).rod([1.2+e*.56,1.35,3.5],[1.2+e*.56,.95,4.25],.022,fw).rod([1.2+e*.56,.95,4.25],[1.2+e*.56,-.1,4.25],.022,fw);for(let e of[-4,-1.35,1.35,4]){n.at(e,.36,0).box(.26,.3,2.9,Y,.03);for(let t of[-1,1])n.rod([e,.5,t*1.25],[e,-.35,t*1.55],.07,X,12).rod([e,.9,t*1.5],[e,.3,t*1.3],.06,X,12).at(e,.02,t*1.55).cyl(.24,.28,.08,Y,16)}for(let[e,t,r]of[[-3.1,1,.5],[-2.2,.6,.7],[2.7,.9,.55],[4.6,.7,.42]])n.at(e,r/2+.02,1.75+.1*Math.sin(e*3),0,.12*Math.sin(e*5)).box(t,r,.6,e>0?lw:Y,.04).at(e,r*.55,2.06+.1*Math.sin(e*3),0,.12*Math.sin(e*5)).box(t*.5,.05,.02,fw,.004);n.rod([-3.6,3.88,-.3],[-3.6,6.38,-.3],.035,X,10).at(-3.6,5.58,-.3,0,.5).box(.9,.04,.04,X,.008).at(-3.6,6.43,-.3).cyl(.05,.05,.1,pw([1.6,.22,.1],9.4),12).at(2.4,4.04,-.2).box(.9,.34,.7,Y,.05).at(2.4,4.24,-.2).cyl(.26,.26,.06,Z,20),e(n,t);let a=gw(`HALCYON 1`,3.1,.56,{r:1.905,up:!1}),o=.46;a.position.set(-2.4,r-Math.sin(o)*1.905,Math.cos(o)*1.905),a.rotation.x=o,t.add(a),this.shine(t,-2.35,2.2,2.7,1,[1,.58,.26]),this.shine(t,1.2,2.5,3.9,.7,[1,.66,.36])}array(e,t){let n=new d9;for(let[e,t]of[-2.6,0,2.6].entries()){let r=-.62-.05*Math.sin(e*4);n.rod([t,-.3,.1],[t,.95,.1],.06,X,12).at(t,.04,.1).cyl(.3,.36,.07,Y,16).rod([t-.7,-.2,.55],[t,.85,.15],.03,X).rod([t+.7,-.2,.55],[t,.85,.15],.03,X),n.push(t,1,.1,r,.03*Math.sin(e*7)),n.at(0,0,0).box(2.36,.05,1.6,X,.012);for(let t=0;t<6;t++)for(let r=0;r<4;r++)(e!==2||t!==4||r!==1)&&n.at(-.965+t*.386,.03,-.57+r*.38).box(.365,.012,.36,{...c9,dust:.5+.45*((t*3+r*5+e)%4)/4},.004);n.pop()}e(n,t)}lines(e){let t=new d9,n=(e,n,r,i,a,o)=>{let s=Math.ceil(Math.hypot(n.x-e.x,n.z-e.z)/.55),c=-(n.z-e.z),l=n.x-e.x,u=Math.hypot(c,l)||1,d=null;for(let f=0;f<=s;f++){let p=f/s,m=a*Math.sin(p*mw)*(Math.sin(p*5.1+o)+.5*Math.sin(p*11.3+o*2)),h=e.x+(n.x-e.x)*p+c/u*m,g=e.z+(n.z-e.z)*p+l/u*m,_=[h-I.x,R(h,g)+r*(.35+.9*Math.sin(p*17+o*3)),g-I.z];d&&t.rod(d,_,r,i,7),d=_}};n(ni(ti,-2.6,.3),ni(ei,5.4,.9),.026,Z,.6,1),n(ni(ti,0,.5),ni(Tr,.9,-.9),.026,Z,.7,2),n(ni(ei,-1.35,1.7),ni(wr,1,-2.05),.026,Z,.5,3),n(ni(ei,3.4,1.7),{x:I.x-.4,z:I.z-1.4},.026,Z,.7,4),n(ni(Tr,-1.7,.2),{x:I.x+1.5,z:I.z+.2},.022,Z,.5,5),n(ni(Tr,1.9,-.4),ni(Er,1,-.2),.022,fw,.4,6),n(ni(wr,1.7,-1.4),{x:I.x-.6,z:I.z-3.1},.06,dw,.25,7),n({x:I.x-.6,z:I.z-3.1},ni(Tr,-1.05,-1),.06,dw,.25,8),e(t,this.group).position.set(I.x,0,I.z)}show(e,t,n){this.heater.visible=!t,this.level+=(e-this.level)*(1-Math.exp(-5*n)),this.water.scale.y=Math.max(.001,1.64*this.level),this.water.visible=this.level>.004}},vw=.015,yw=.04,bw=gi.edge/(gi.edge*2+gi.dark),xw=class{group=new G;u={uTop:{value:new U},uLow:{value:new U},uHalo:{value:new U},uStars:{value:1},uAt:{value:new U},uShip:{value:new U},uMoon:{value:new U},uWay:{value:new U(1,0,0)},uCover:{value:0},uStar:{value:new U(-.52,.3,-.8).normalize()}};constructor(){this.group.add(dC(`uniform vec3 uTop,uLow,uHalo,uAt,uStar,uShip,uMoon,uWay; uniform float uStars,uCover; void main(){ vec3 d=normalize(vP); float up=max(d.y,0.),s=max(dot(d,uAt),0.),round_=pow(s,6.)*.55+pow(s,40.)*.9; vec3 c=mix(uLow,uTop,pow(smoothstep(-.02,.62,up),.55)); c=mix(c,c*.55+uHalo,clamp(round_*smoothstep(-.16,.06,uAt.y),0.,1.)*.85);
      vec2 q=d.xz/(up+.12); float w=fbm(vec3(q*vec2(.7,2.3)+vec2(uTime*.0028,0.),4.)),h=fbm(vec3(q*vec2(1.7,5.6)-vec2(uTime*.004,0.),9.)),m=smoothstep(.49,.80,w*.72+h*.35)*smoothstep(.015,.18,up); c+=(uLow*.34+uHalo*pow(s,3.)*.8)*m*(1.-.75*uStars);
      // The band of the galaxy, and one steady star brighter than the rest.
      float b=1.-abs(dot(d,normalize(vec3(.45,.55,.7)))); c+=uStars*uStars*vec3(.075,.080,.115)*pow(b,7.)*(.15+3.4*pow(fbm(d*4.),3.))*smoothstep(0.,.3,up); float e=dot(d,uStar); c+=smoothstep(.35,.9,uStars)*vec3(.75,.88,1.)*(smoothstep(.999985,.999996,e)*9.+pow(max(e,0.),60000.)*1.3);
      // The ship: a point that is brighter than the sky by day.
      float q2=dot(d,uShip); c+=vec3(1.,.97,.90)*(smoothstep(.999986,.999995,q2)*26.+pow(max(q2,0.),26000.)*2.6+pow(max(q2,0.),1800.)*.22);
      vec3 disc=vec3(30.,27.,23.)*smoothstep(.99985,.99994,s)*step(0.,uAt.y+.01);
      // The moon is a lump of rock, not a ball. The dust round the Sun still glows past its edge.
      if(uCover>0.&&dot(d,uMoon)>.9){ vec2 m=vec2(dot(d,uWay),dot(d,cross(uMoon,uWay)))/${yw.toFixed(4)}; float a=atan(m.y,m.x),r=length(m)/(1.+.075*sin(a*2.+.6)+.035*sin(a*3.+2.)+.022*sin(a*7.+1.)-.085*exp(-pow((a-2.3)/.24,2.))),in_=smoothstep(1.012,.985,r),e=max(r-1.,0.); disc*=1.-in_; c+=uCover*(vec3(1.,.80,.62)*exp(-e*26.)*1.5+vec3(.42,.50,.72)*exp(-e*5.)*.42+vec3(.30,.36,.56)*exp(-e*1.3)*.12); c=mix(c,vec3(.0040,.0038,.0065)+.006*n3(vec3(m*4.,1.)),in_*smoothstep(0.,.35,uCover)); }
      c+=disc; gl_FragColor=vec4(c,1.); }`,this.u));let e=uC(9e3,1.25),t=e.material;t.uniforms.uStars=this.u.uStars,t.fragmentShader=t.fragmentShader.replace(`varying vec4 vK;`,`varying vec4 vK; uniform float uStars;`).replace(`smoothstep(1.,.1,d)`,`smoothstep(1.,.1,d)*uStars*uStars`),this.group.add(e);let n=gS(`uniform vec3 uLow; void main(){ vec3 n=normalize(vN); if(n.y<0.) n=-n; float b=n3(vec3((vP.y+n3(vP*.02)*12.)*.3,vP.x*.004,2.)),g=n3(vP*vec3(.05,.01,.05)); vec3 k=mix(vec3(.24,.12,.08),vec3(.55,.32,.21),b*.6+g*.4); float l=length(vP-uEye); vec3 o=k*(around(vP,n)+uSunCol*max(0.,dot(n,uSunDir))*.8); gl_FragColor=vec4(mix(mix(uAir,uLow,.55),o,exp(-l*uAirK*.9)),1.); }`,this.u);for(let e of this.group.children)e.renderOrder=-60;for(let[e,t,r]of[[1.3,620,24],[4.4,820,52],[2.1,1080,96]]){let i=new q(cC(e,t,r),n);i.frustumCulled=!1,i.userData.noShadow=!0,i.position.y=-3,this.group.add(i)}}get star(){return this.u.uStar.value}dress(e,t,n,r=0,i=0){if(this.u.uCover.value=r,r>0){let e=new U(t.x,t.y,t.z),n=new U(0,1,0).cross(e).normalize().multiplyScalar(-1),r=new U().crossVectors(e,n),a=bw,o=i<a?-.055+i/a*2*vw:i>1-a?.055-(1-i)/a*2*vw:((i-a)/(1-2*a)*2-1)*.025;n.addScaledVector(r,.35).normalize(),this.u.uMoon.value.copy(e).addScaledVector(n,o).normalize(),this.u.uWay.value.copy(n).addScaledVector(this.u.uMoon.value,-n.dot(this.u.uMoon.value)).normalize()}this.u.uShip.value.set(n?.x??0,n?.y??0,n?.z??0);let a=(e,t)=>e.set(t[0],t[1],t[2]);a(this.u.uTop.value,e.top),a(this.u.uLow.value,e.low),a(this.u.uHalo.value,e.halo),this.u.uStars.value=e.stars,this.u.uAt.value.set(t.x,t.y,t.z),a(Q.uSunCol.value,e.sun).multiplyScalar(Math.min(1,Math.max(0,(t.y+.004)*34))),Q.uSunDir.value.set(t.x,Math.max(.015,t.y),t.z).normalize(),a(Q.uUp.value,e.up),a(Q.uDown.value,e.down),a(Q.uAir.value,e.air),Q.uAirK.value=e.airK}},Sw={col:[.62,.3,.07],worn:1,dust:.5},Cw=.42,ww=.4,Tw=.78,Ew=.17,eT=class extends T_{getPoint(e,t=new U){let n=e*Math.PI*2*6.5;return t.set(Math.cos(n)*.036,e,Math.sin(n)*.036)}},tT=(e,t,n)=>{let r=new q(e,t);return r.frustumCulled=!1,n.add(r),r},nT={turn:1.52,upper:.02,fore:Math.PI-.16,slide:0,wrist:.1,open:.25},rT=class{springs=[];body;turn=new G;upper=new G;fore=new G;slide=new G;wrist=new G;fingers=[];heater=new G;heat={value:0};bend={...nT};water;level=0;slosh=0;constructor(e){this.body=e.deck;let t=aC(0,``,{uCells:this.heat,uDusty:{value:new H(0,1)}}),n=new d9().add(new C1(new eT,120,.0115,7),Sw).build(),r=new d9().at(0,.5,0).cyl(.013,.013,1,X,10).build(),i=new d9;for(let[a,o]of e.legs.entries())for(let[e,s,c]of[[-.3,-.1,-.415],[.2,-.13,.27]]){let l=(a?1:-1)*.425;i.at(l,.615,e).box(.07,.05,.09,Y,.01),this.springs.push({coil:tT(n,t,this.body),rod:tT(r,t,this.body),top:new U(l,.6,e),foot:new U((a?1:-1)*.07,s,c),leg:o}),tT(new d9().at((a?1:-1)*.045,s,c,0,0,Math.PI/2).cyl(.022,.022,.09,X,12).build(),t,o)}for(let e of[-1,1])i.at(e*.322,.5,0).box(.03,.26,.085,Z,.008).at(e*.338,.5,0).box(.012,.25,.04,X,.003);tT(i.build(),t,this.body),this.turn.position.set(.4,.665,-.4),this.body.add(this.turn),tT(new d9().at(0,.025,0).cyl(.058,.07,.05,Y,20).at(0,.07,0).box(.055,.07,.075,s9,.012).build(),t,this.turn),this.upper.position.y=.09,this.turn.add(this.upper);let a=(e,t,n)=>new d9().at(0,0,0,0,0,Math.PI/2).cyl(.036,.036,.085,X,16).rod([0,0,0],[0,0,-e],t,n,12);tT(a(Cw,.024,s9).at(0,.032,-.21).box(.018,.014,Cw*.7,Z,.004).build(),t,this.upper),this.fore.position.z=-.42,this.upper.add(this.fore),tT(a(ww,.023,s9).at(0,0,-.38,Math.PI/2).cyl(.028,.028,.03,X,14).build(),t,this.fore),this.fore.add(this.slide),tT(new d9().rod([0,0,-.04],[0,0,-.4-.02],.0145,X,10).build(),t,this.slide),tT(new d9().rod([0,0,Tw*.5],[0,0,-.38],.012,X,10).build(),t,this.slide).userData.long=!0,this.slide.children[1].visible=!1,this.wrist.position.z=-.4-.02,this.slide.add(this.wrist),tT(new d9().at(0,0,0,0,0,Math.PI/2).cyl(.026,.026,.06,X,14).at(0,0,-.035).box(.05,.042,.05,Y,.008).build(),t,this.wrist);for(let e of[-1,1]){let n=new G;n.position.set(e*.02,0,-.055),this.wrist.add(n),this.fingers.push(n),tT(new d9().rod([0,0,0],[e*.024,0,-.05],.009,X).rod([e*.024,0,-.05],[e*.006,0,-.11],.008,X).at(e*.004,0,-.108).box(.012,.024,.024,Z,.003).build(),t,n)}tT(new d9().at(0,.034,-.05,Math.PI/2).cyl(.021,.024,.07,Sw,14).at(0,.034,-.105,Math.PI/2).cyl(.011,.016,.07,{col:[.09,.05,.035],glow:1,dust:.1},14).build(),t,this.heater),this.wrist.add(this.heater);let o=new G;o.position.set(-.375,.656,.06),this.body.add(o),tT(new d9().at(0,.012,0).cyl(.098,.104,.024,Y,24).at(0,.262,0).cyl(.094,.098,.022,Y,24).at(0,.285,0).cyl(.026,.03,.03,X,14).rod([.093,.02,0],[.093,.255,0],.006,X).rod([-.093,.02,0],[-.093,.255,0],.006,X).rod([0,.02,-.093],[0,.255,-.093],.006,X).build(),t,o),this.water=tT(new C_(.078,.078,1,24).translate(0,.5,0),gS(`void main(){ vec3 n=normalize(vN),v=normalize(uEye-vP); float f=pow(1.-max(dot(n,v),0.),3.); vec3 o=vec3(.10,.34,.44)*lit(vP,n)*1.5+(.08+.8*f)*around(vP,reflect(-v,n))+.10*around(vP,-n); gl_FragColor=vec4(air(o,vP),1.); }`),o),this.water.position.y=.026,this.water.visible=!1;let s=gS(`void main(){ vec3 n=normalize(vN),v=normalize(uEye-vP); if(!gl_FrontFacing) n=-n; float f=pow(1.-max(dot(n,v),0.),2.5); vec3 r=reflect(-v,n); gl_FragColor=vec4(air(around(vP,r)*1.3+uSunCol*pow(max(dot(r,uSunDir),0.),60.),vP),.10+.55*f); }`);s.transparent=!0,s.depthWrite=!1;let c=tT(new C_(.088,.088,.228,28,1,!0).translate(0,.138,0),s,o);c.userData.noShadow=!0,c.renderOrder=4}step(e,t,n){this.body.updateWorldMatrix(!0,!1);let r=t?this.reach(this.body.worldToLocal(t.at.clone()),t.down,t.grip):nT,i=this.bend,a=t?5.5:4;i.turn=ES(i.turn,r.turn,a,e),i.upper=ES(i.upper,r.upper+(Math.abs(i.turn-r.turn)>.35?.5:0),a,e),i.fore=ES(i.fore,r.fore,a,e),i.slide=ES(i.slide,r.slide,a,e),i.wrist=ES(i.wrist,r.wrist,a,e),i.open=ES(i.open,r.open,9,e),this.turn.rotation.y=i.turn,this.upper.rotation.x=i.upper,this.fore.rotation.x=i.fore-i.upper,this.slide.position.z=-i.slide,this.slide.children[1].visible=i.slide>.05,this.wrist.rotation.x=i.wrist-i.fore,this.fingers.forEach((e,t)=>{e.rotation.y=(t?-1:1)*i.open*.7}),this.heater.visible=n.tip,this.heat.value=ES(this.heat.value,n.hot*(.85+.15*Math.sin(n.time*17)),n.hot?3:1.2,e),this.level=ES(this.level,n.full,6,e),this.water.visible=this.level>.012,this.slosh=ES(this.slosh,n.stir,5,e),this.water.scale.set(1,.232*this.level,1),this.water.rotation.z=.05*this.slosh*Math.sin(n.time*9),this.springy()}springy(){let e=new U(0,1,0),t=new U;for(let n of this.springs){t.copy(n.foot).add(n.leg.position).sub(n.top);let r=t.length();t.divideScalar(r);for(let i of[n.coil,n.rod])i.position.copy(n.top),i.quaternion.setFromUnitVectors(e,t),i.scale.set(1,r,1);n.coil.position.addScaledVector(t,.015),n.coil.scale.y=Math.max(.05,r-.03)}}reach(e,t,n){let r=e.x-this.turn.position.x,i=e.z-this.turn.position.z,a=Math.atan2(-r,-i),o=Math.max(.12,Math.hypot(r,i)-(t?0:Ew)),s=e.y-this.turn.position.y-.09+(t?Ew:0),c=Math.min(Math.hypot(o,s),1.59),l=Math.max(0,c-.7708),u=.42000000000000004+l,d=(Cw*Cw+c*c-u*u)/(2*Cw*c),f=Math.atan2(s,o),p=f+Math.acos(Math.max(-1,Math.min(1,d))),m=Math.cos(p)*Cw,h=Math.sin(p)*Cw;return{turn:a,upper:p,fore:Math.atan2(Math.sin(f)*c-h,Math.cos(f)*c-m),slide:l,wrist:t?-Math.PI/2:0,open:n}}},iT={col:[.115,.095,.085],worn:1,dust:1},aT={col:[.52,.49,.44],worn:1,dust:1},oT=(e,t)=>({col:e,glow:t}),sT=e=>({col:[.3+.05*e,.2+.03*e,.09],metal:.8,dust:.9}),cT=class{group=new G;dish=new G;aim={turn:2.4,tip:.5};at={turn:2.4,tip:.5};top=new U;constructor(){let e=this.group,t=aC(0),n=(e,n)=>{let r=new q(e.build(),t);return r.frustumCulled=!1,n.add(r),r},r=new d9;r.at(0,1.12,0).add(new C_(1.02,1.22,.62,9),iT,.5).at(0,.74,0).add(new C_(1.18,.74,.24,9),iT,.4).at(0,.52,0).add(new C_(.24,.46,.34,18,1,!0),Z),r.at(0,1.52,0).add(new C_(.86,1,.22,9),sT(0),.4).at(.02,2.06,0,.02,.3,.015).add(new C_(.66,.8,.92,9),aT,.5).at(.02,2.6,0,.02,.3,.015).add(new C_(.46,.66,.18,9),Y,.5);for(let e=0;e<9;e++){let t=e/9*6.283+.3;r.at(Math.sin(t)*.79,1.98+.05*Math.sin(e*5),Math.cos(t)*.79,0,t,.03*Math.sin(e*3)).box(.4,.58+.1*Math.sin(e*7),.03,e%4==1?sT(e%3):e%3?aT:iT,.012)}r.at(.05,2.16,.83,0,.06).box(.34,.28,.07,Y,.03).at(.05,2.16,.865,0,.06).box(.25,.19,.02,oT([1.6,.8,.3],9.6),.005);for(let e=0;e<4;e++){let t=e/4*6.283+.55,n=Math.sin(t),i=Math.cos(t),a=e===1?-.3:e===2?.05:-.06;r.rod([n*.95,1.05,i*.95],[n*1.95,a+.1,i*1.95],.055,X,10).rod([n*.7-i*.5,.78,i*.7+n*.5],[n*1.7,a+.3,i*1.7],.028,Y).rod([n*.7+i*.5,.78,i*.7-n*.5],[n*1.7,a+.3,i*1.7],.028,Y).at(n*2,a+.05,i*2,.1*n,0,-.1*i).cyl(.3,.36,.08,iT,14)}for(let[e,t,n,i]of[[-.62,1.52,.62,.3],[.72,1.5,.5,.26],[-.8,1.5,-.38,.34],[.3,1.55,-.82,.3]])r.at(e,t,n,0,e*2).box(i,.26,i*.8,e>0?sT(1):Y,.03);r.rod([-.5,2.6,-.2],[-.62,3.7,-.28],.012,X).rod([.7,1.4,-.5],[.95,.1,-.9],.02,Z);for(let e=0;e<6;e++)r.rod([-.9+.05*e,1.4-.15*e,.2+.06*e],[-.94+.07*e,1.22-.17*e,.28+.08*e],.012,Z,5);n(r,e);let i=new d9;i.lathe([[.02,0],[.25,.035],[.45,.12],[.6,.24]],aT,32).at(0,.22,0).cyl(.012,.012,.42,X,6).at(0,.43,0).cyl(.045,.03,.06,Z,12),n(i,this.dish);let a=new d9;a.at(-.1,2.78,-.12).cyl(.05,.07,.3,X,14),n(a,e),this.dish.position.set(-.1,2.95,-.12),e.add(this.dish);let o=R(I.x,I.z);e.position.set(I.x,o-Cr.sunk,I.z),e.rotation.set(Cr.x,Cr.y,Cr.z),e.updateMatrixWorld(!0),this.top.copy(e.localToWorld(new U(-.1,3.2,-.12))),this.step(1)}step(e){let t=1-Math.exp(-1.6*e);this.at.turn+=Math.atan2(Math.sin(this.aim.turn-this.at.turn),Math.cos(this.aim.turn-this.at.turn))*t,this.at.tip+=(this.aim.tip-this.at.tip)*t,this.dish.rotation.set(this.at.tip,this.at.turn,0,`YXZ`)}get off(){return Math.abs(Math.atan2(Math.sin(this.aim.turn-this.at.turn),Math.cos(this.aim.turn-this.at.turn)))+Math.abs(this.aim.tip-this.at.tip)}point(e){this.aim={turn:Math.atan2(e.x,e.z)-this.group.rotation.y,tip:Math.PI/2-Math.asin(e.y)}}},lT=class{group=new G;lance=new G;x=0;z=0;heading=0;down=0;hot={value:0};constructor(){let e=aC(0),t=(t,n)=>{let r=new q(t.build(),e);return r.frustumCulled=!1,n.add(r),r},n=new d9;n.at(0,.98,.06).box(.8,.98,.92,{col:[.56,.4,.17],worn:1,dust:1},.07).at(0,1.52,.06).box(.66,.12,.76,Y,.04).at(0,.46,0).box(.62,.16,1.1,Z,.03).at(0,.98,-.42).box(.6,.62,.06,X,.02).at(.18,1.66,.22).cyl(.07,.09,.3,Z,14).at(-.18,1.62,.26).cyl(.05,.06,.22,Z,12);for(let e=0;e<6;e++)n.at(.405,.72+e*.09,.1).box(.02,.035,.56,Z,.006).at(-.405,.72+e*.09,.1).box(.02,.035,.56,Z,.006);n.at(-.18,1.12,-.456).box(.1,.07,.02,oT([.35,1,.45],9.4),.004).at(.14,1.1,-.456).box(.22,.15,.02,Z,.004),n.rod([.33,1.5,-.3],[.36,2.05,-.34],.012,X),n.at(0,.92,-.52).box(.13,.13,.16,Y,.02);for(let e of[-1,1]){for(let t of[-.4,.44])n.at(e*.47,.25,t,0,Math.PI/2).add(new C_(.22,.22,.22,20).rotateX(Math.PI/2),Z);n.at(e*.47,.47,.02).box(.24,.045,.86,Z,.01).at(e*.47,.035,.02).box(.24,.045,.86,Z,.01);for(let t=0;t<9;t++)n.at(e*.47,.5,-.4+t*.105).box(.25,.025,.05,Y,.004)}t(n,this.group);let r=new d9;r.at(0,-.3,0).cyl(.1,.1,.72,X,18).at(0,-.72,0).cyl(.1,.02,.16,{col:[.09,.05,.035],glow:1},18);for(let e=0;e<4;e++)r.at(0,-.12-e*.13,0).cyl(.125,.125,.02,Y,18);let i=new q(r.build(),aC(0,``,{uCells:this.hot}));i.frustumCulled=!1,this.lance.add(i),this.lance.position.set(0,.95,-.7),this.group.add(this.lance);let a=new d9;a.at(0,1.02,-.7).cyl(.15,.15,.16,Y,18).at(0,1.02,-.58).box(.14,.1,.22,Y,.02),t(a,this.group)}get tip(){return{x:this.x-Math.sin(this.heading)*.78,z:this.z-Math.cos(this.heading)*.78}}show(e,t){let n=R(this.x,this.z),r=.5,i=-Math.sin(this.heading),a=-Math.cos(this.heading);this.group.position.set(this.x,n,this.z),this.group.rotation.set(Math.atan2(R(this.x+i*r,this.z+a*r)-R(this.x-i*r,this.z-a*r),2*r),this.heading,Math.atan2(R(this.x-a*r,this.z+i*r)-R(this.x+a*r,this.z-i*r),2*r),`YXZ`),this.group.position.y+=e*.008*Math.sin(t*47),this.lance.position.y=1.02-.72*this.down}};function uT(){let e=new G,t=new d9;t.at(0,0,0).box(1.02,.035,.74,X,.01);for(let e=0;e<4;e++)for(let n=0;n<3;n++)e*3+n!==7&&t.at(-.375+e*.25,.022,-.235+n*.235,0,0,.01*Math.sin(e*5+n)).box(.232,.01,.218,c9,.003);t.at(-.47,-.03,.1).box(.05,.05,.5,l9,.01).rod([.4,-.02,-.3],[.62,-.12,-.42],.014,Z).rod([.42,-.02,-.26],[.55,-.2,-.5],.01,Z);let n=new q(t.build(),aC(0));e.add(n),e.position.set(gn.x+.06,R(gn.x,gn.z)+.15,gn.z-.04),e.rotation.set(-.36,.7,.24,`YXZ`);let r=document.createElement(`canvas`);r.width=256,r.height=96;let i=r.getContext(`2d`);i.fillStyle=`#8a7f70`,i.fillRect(0,0,256,96),i.fillStyle=`#1a1512`,i.font=`italic 34px 'Bradley Hand', 'Segoe Script', cursive`,i.save(),i.translate(18,46),i.rotate(-.05),i.fillText(`Go carefully.`,0,0),i.fillText(`N.T.`,130,38),i.restore();let a=new v_(r),o=new q(new b1(.3,.115).rotateX(-Math.PI/2),gS(`uniform sampler2D uInk; void main(){ vec3 n=normalize(vN); vec2 u=vec2((vL.x)/.30+.5,.5-vL.z/.115); vec3 k=pow(texture2D(uInk,u).rgb,vec3(2.2)); k=mix(k,vec3(.34,.20,.12),smoothstep(.45,.8,n3(vL*31.))*.7); gl_FragColor=vec4(air(k*lit(vP,n),vP),1.); }`,{uInk:{value:a}}));return o.position.set(.3,.0295,.285),o.userData.noShadow=!0,e.add(o),e}var dT=class{points;all=[];at=new Float32Array(2700);look=new Float32Array(2700);g=new gh;constructor(){this.g.setAttribute(`position`,new eh(this.at,3)),this.g.setAttribute(`aLook`,new eh(this.look,3));let e=gS(`varying vec3 vK; void main(){ vec2 q=gl_PointCoord-.5; float r=length(q)*2.,a=vK.y*smoothstep(1.,.15,r)*(.55+.9*n3(vec3(gl_PointCoord*3.+vP.xz*.7,vP.y*.9+uTime*.4))); if(a<.004) discard; vec3 d=normalize(vP-uEye); float s=.45+1.1*pow(max(dot(d,uSunDir),0.),5.); vec3 L=around(vP,vec3(0.,1.,0.))*1.1+uSunCol*sunHit(vP)*s*.42+cells(uGrid,uGridAt,vP).rgb*.9; vec3 o=vec3(.58,.36,.235)*L+vec3(1.,.36,.09)*vK.z*(1.-r)*.5; gl_FragColor=vec4(air(o,vP),a); }`,{},`attribute vec3 aLook; varying vec3 vP,vN,vL,vK; uniform float uTall; void main(){ vP=position; vN=vec3(0.,1.,0.); vL=vP; vK=aLook; vec4 v=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; gl_PointSize=min(420.,aLook.x*projectionMatrix[1][1]*uTall/max(.2,-v.z)); }`);e.uniforms.uTall=this.tall,e.transparent=!0,e.depthWrite=!1,e.blending=1,this.points=new h_(this.g,e),this.points.frustumCulled=!1,this.points.renderOrder=20}tall={value:900};puff(e,t,n,r={}){this.all.length>=900&&this.all.shift();let i=r.spread??.3,a=()=>(Math.random()-.5)*2*i;this.all.push({x:e+a()*.5,y:t,z:n+a()*.5,vx:(r.vx??0)+a(),vy:(r.vy??.4)+a()*.3,vz:(r.vz??0)+a(),age:0,life:(r.life??2.2)*(.7+.6*Math.random()),size:r.size??.3,grow:r.grow??.8,thick:r.thick??.25,hot:r.hot??0})}step(e){let t=0;this.all=this.all.filter(t=>(t.age+=e)<t.life);for(let n of this.all){let r=Math.exp(-1.1*e);n.vx=n.vx*r+.22*(1-r),n.vz=n.vz*r+.08*(1-r),n.vy=n.vy*Math.exp(-.8*e)-.05*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e;let i=n.age/n.life;this.at.set([n.x,n.y,n.z],t*3),this.look.set([n.size+n.grow*n.age,n.thick*Math.min(1,n.age*9)*(1-i)**1.4,n.hot*(1-i)**3],t*3),t++}this.g.setDrawRange(0,t),this.g.attributes.position.needsUpdate=this.g.attributes.aLook.needsUpdate=!0}},fT=1.2,pT=5.1,mT=Math.PI*2,hT=ro+no.length,gT=class{stage;scene=new bp;yaw=1.45;pitch=-.18;reach=6.2;eye={is:`behind`};sky=new xw;lander=new cT;outpost=new _w;north=new hC;open=1;contact;marks;ground;rocks=new ew;fallen=new aw;wren=new oC(0,0,0);limbs=new rT(this.wren);by=0;kettle=new lT;dust=new dT;crowd;stopper=new q(lC(4.4,10),gS(EC,_C));dead=yn.map((e,t)=>({...wa(t*9),open:t===1?.34:t===3?.12:0,tired:1}));back=6.2;beside=0;work=new U;at=new U;gaze=new U;far={x:1e9,z:1e9,sx:9,sy:9};rest=0;step_=0;print=[];day=1;near={value:1};low=0;constructor(e){this.stage=new CS(e),this.stage.fit(1.3);let t=this.stage.renderer;this.contact=new fC(t),this.marks=new bC(t),this.ground=new wC(this.contact);let n=nC(`mix(vec3(.17,.092,.068),vec3(.36,.205,.14),b)`).replace(`0.00*smoothstep(.45,.9,n.y+.4*(b-.5))`,`clamp((vG.b-.1)*3.,0.,1.)*smoothstep(.0,.55,n.y*.5+.4+.5*(b-.5))`);this.crowd=new E7(hT+yn.length,[7.7,3.1,12.4],.42,{...Q,uNear:this.near},n);for(let e of this.crowd.meshes)rC(e),e.userData.near=!0,e.renderOrder=-2;let r=e=>e.traverse(e=>{e.userData.near=!0}),i=nw();r(this.wren.group),this.stopper.position.set(_n.x,R(_n.x,_n.z)+.02,_n.z),this.stopper.scale.set(.3,.24,.27),r(this.stopper);let a=uT();r(a),r(this.kettle.group),this.dust.points.userData.noShadow=!0,this.scene.add(this.sky.group,this.ground.group,this.rocks.group,i,hS(i),this.lander.group,this.outpost.group,this.kettle.group,this.stopper,a,this.wren.group,this.fallen.group,ow(),this.dust.points,...this.crowd.meshes),this.wren.y=0,Q.uFarOn.value=1,Q.uDeep.value.set(.12,26),Q.uOpen.value.set(36,54,1,0),Q.uMid.value.set(p.x,p.z,15),this.scene.add(this.north.group),Q.uPaneCol.value.set(0,0,0),Q.uBakedOn.value=0,this.scene.updateMatrixWorld(!0)}fresh(){this.marks.wipe(),this.day=1,this.low=0,this.wren.group.rotation.set(0,0,0),this.eye={is:`behind`},this.at.set(1e4,0,0)}get camera(){return this.stage.camera}frame(e){let t=e.wren,n={x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)};return{x:t.x+n.x*.2,y:t.y+1.62,z:t.z+n.z*.2,yaw:this.yaw,pitch:this.pitch,fov:this.eye.is===`finder`?this.eye.fov:50}}show(e,t,n){let r=e.wren,i=this.inside(e,t),a=e.sun,o=this.stage;Q.uTime.value=n,this.sky.dress(i,a,e.call.ship,e.moon,e.call.crossed),_C.uFrost.value=i.frost,_C.uCut.value.set(e.hole.cut,e.heat,e.jet);{let t=e.signal,n=t?Math.min(1,t.age/Eo.ring):1;_C.uSignal.value.set(t?.x??0,t?.z??0,t?.8+t.reach*(1-(1-n)**2):0,(1-n)**.7*2.6/i.exposure**2.4)}e.day!==this.day&&(this.day=e.day,this.marks.wipe()),this.body(e,t),this.lens(e,t),this.near.value=+(this.eye.is===`behind`&&e.phase!==`report`);let s=this.camera.position;this.ground.follow(s.x,s.z),this.rocks.follow(s.x,s.z);let c=this.kettle,l=e.kettle;Object.assign(c,{x:l.x,z:l.z,heading:l.heading,down:l.down}),c.hot.value=ES(c.hot.value,+(l.mode===`works`),1.5,t),c.show(l.down>0?1:l.out&&!l.blocked&&l.mode!==`home`?.5:0,n),this.lander.point(this.sky.star),e.t<1.02&&(this.lander.aim={turn:2.1,tip:.7}),this.lander.step(t),this.outpost.show(e.tank/40,e.tip,t),this.fallen.show(e.block,e.loose,r),this.stopper.visible=e.hole.state===`shut`,this.motes(e,t),this.lights(e,n),this.press(e,t);let u=this.far;a.y>-.02&&(Math.hypot(a.x-u.sx,a.y-u.sy)>.0016||Math.hypot(s.x-u.x,s.z-u.z)>24)&&(this.far={x:s.x,z:s.z,sx:a.x,sy:a.y},o.farSun(this.scene,0,0,0,1120)),o.aimSun(r.x-Math.sin(this.yaw)*9,r.y,r.z-Math.cos(this.yaw)*9,52);let d={exposure:i.exposure,bloom:i.bloom,shade:i.shade,shine:i.shine,rich:i.rich,dust:i.dust,thin:0,ember:i.ember,far:90,haze:i.haze};o.fade=1-e.fade,o.draw(this.scene,d,pC,mC)}inside(e,t){let n=ra(e.t,e.moon),r=e.wren,i=Math.min(A(r.x,r.z),A(this.camera.position.x,this.camera.position.z));this.open=t>.5||t===0?this.open:ES(this.open,i,2.2,t);let a=1-this.open,o=Math.max(0,Math.min(1,e.sun.y*5)),s=(e,t)=>e+(t-e)*a;if(this.north.day.value=o,Q.uDeep.value.x=.12+.46*o,this.north.show(r.z),a<.004)return n;let c=(e,t)=>[s(e[0],t[0]),s(e[1],t[1]),s(e[2],t[2])],l=.3*(1-o),u=1-.6*o;return{...n,exposure:s(n.exposure,n.exposure*(1+1.55*o)),air:c(n.air,[.15*o+n.air[0]*l,.04*o+n.air[1]*l,.032*o+n.air[2]*l]),airK:s(n.airK,.006-.0025*o),rich:s(n.rich,n.rich+.08*o),ember:s(n.ember,n.ember*u),dust:s(n.dust,Math.max(n.dust,.042*o)),shade:c(n.shade,[1.05,.9,1.02]),haze:c(n.haze,[n.haze[0]*.4*u,n.haze[1]*.3*u,n.haze[2]*.3*u])}}body(e,t){let n=e.wren,r=this.wren,i=r.group;i.rotation.z-=this.low,Object.assign(r,{x:n.x,y:n.y,z:n.z,vx:n.vx,vz:n.vz,vy:n.vy,heading:n.heading}),r.cells.value=e.cells,this.takes(e,t),r.mind(e.sunk,e.spin,e.refuse),n.landed>1&&r.thump(n.landed);let a=e.stones.filter(e=>so(e)&&Math.hypot(e.x-n.x,e.z-n.z)<7).sort((e,t)=>Math.hypot(e.x-n.x,e.z-n.z)-Math.hypot(t.x-n.x,t.z-n.z))[0],o=Math.hypot(n.vx,n.vz);this.rest=o<.6?this.rest+t:0,r.gaze=e.phase===`report`?this.gaze.copy(this.lander.top):a&&this.rest>.7&&this.rest%9<6?this.gaze.set(a.x,a.y+a.r,a.z):null,r.pose(t,R,n.vx*-Math.sin(n.heading)+n.vz*-Math.cos(n.heading),!0,n.squat),this.low=e.lying*1.32,i.rotation.z+=this.low,i.position.y+=e.lying*.42,i.visible=this.eye.is!==`finder`,this.arm(e,t,o)}arm(e,t,n){let r=e.wren,i=e.stones[0],a=n<.3&&so(i)&&Math.hypot(i.x-r.x,i.z-r.z)<1.75&&r.grounded;this.by=a?this.by+t:0;let o=(e,t)=>new U(e.x,R(e.x,e.z)+t,e.z),s=this.by>5&&this.by%14>5&&this.by%14<9.5,c=e.stones.filter(e=>e.cold>.5&&!e.below).sort((e,t)=>Math.hypot(e.x-r.x,e.z-r.z)-Math.hypot(t.x-r.x,t.z-r.z))[0],l=e.kettle,u=e.using>0?e.use:null,d=Math.hypot(l.x-r.x,l.z-r.z)||1,f={x:l.x+(r.x-l.x)/d*.55,z:l.z+(r.z-l.z)/d*.55},m=u?u===`melt`&&r.z>p.z?{at:o({x:e.clear.at.x,z:e.clear.at.z+.2},.5),down:!1,grip:.1}:u===`melt`||u===`plug`?{at:o(_n,.04),down:!0,grip:.1}:u===`take`?{at:o(si,1.15),down:!1,grip:1-e.using}:u===`pour`?{at:o(oi,.95),down:!1,grip:.5}:u===`warm`&&c?{at:o(c,c.r*1.9),down:!0,grip:.6}:u===`dish`?{at:o({x:I.x+.3,z:I.z+1.1},1.2),down:!1,grip:.3}:{at:o(f,1.05),down:!1,grip:.5}:s?{at:new U(i.x,i.y+i.r*2.15+.05*Math.abs(Math.sin(this.by*5)),i.z),down:!0,grip:.2}:null;m&&u&&this.work.copy(m.at),this.limbs.step(t,m,{tip:e.tip,hot:+(u===`melt`||u===`warm`),full:e.carried/Co.most,stir:Math.min(1,n/5)+ +!r.grounded,time:Q.uTime.value})}takes(e,t){let n=e.feeling,r=this.wren;if(r.yes=r.no=r.lean=0,!n)return;let i=n.age,a=Math.min(1,i/.35)*Math.min(1,Math.max(0,2.6-i)/.6);switch(n.is){case`perk`:r.yes=a*.7;break;case`droop`:r.yes=-a*1.3;break;case`tilt`:r.lean=a*.34,r.no=a*.3;break;case`bounce`:r.yes=a*.5,Math.floor(i*3.2)!==Math.floor((i-t)*3.2)&&i<1.6&&r.bounce(.95);break;case`shake`:r.no=a*Math.sin(i*11)*.6}}through(e){let t=this.camera,n=Math.cos(e.pitch);t.position.set(e.x,e.y,e.z),t.lookAt(e.x-Math.sin(e.yaw)*n,e.y+Math.sin(e.pitch),e.z-Math.cos(e.yaw)*n),t.fov=t.aspect<1.5?2*Math.atan(Math.tan(e.fov*Math.PI/360)*1.5/t.aspect)*180/Math.PI:e.fov,t.updateProjectionMatrix()}lens(e,t){let n=this.camera,r=e.wren,i=this.eye;if(n.up.set(0,1,0),i.is===`at`){n.position.set(i.x,i.y,i.z),n.lookAt(...i.to),n.fov=i.fov,n.updateProjectionMatrix();return}if(e.phase===`report`){let e=this.lander;{let t=Math.atan2(r.x-e.group.position.x,r.z-e.group.position.z)+.34,i=9.6;n.position.set(e.group.position.x+Math.sin(t)*i,0,e.group.position.z+Math.cos(t)*i),n.position.y=R(n.position.x,n.position.z)+1.25,n.lookAt(e.top.x,e.top.y-1.9,e.top.z),n.fov=50,n.updateProjectionMatrix()}this.at.set(r.x,r.y+1.3,r.z);return}let a=e.using>0&&e.use!==null&&e.use!==`dish`&&i.is===`behind`;this.beside=ES(this.beside,+!!a,a?2.2:1.6,t),Math.hypot(this.work.x-r.x,this.work.z-r.z)>8&&(this.beside=0);let o=this.beside,s=this.yaw+.62*o,c=this.pitch+(Math.min(this.pitch,-.46)-this.pitch)*o,l=Math.cos(c),u=new U(-Math.sin(s)*l,Math.sin(c),-Math.cos(s)*l);if(i.is===`finder`){this.through(this.frame(e));return}let d=new U(r.x,r.y+1.35-.5*e.lying,r.z);o>.01&&(d.x+=(this.work.x-r.x)*.5*o,d.z+=(this.work.z-r.z)*.5*o,d.y-=.35*o),this.at.distanceTo(d)>6&&(this.at.copy(d),this.back=this.reach),this.at.x=d.x,this.at.z=d.z,this.at.y=ES(this.at.y,d.y,9,t);let f=(this.reach-2.2*e.lying)*(1-.22*o)*(1+Math.min(.16,Math.hypot(r.vx,r.vz)*.015)),p=f,m=(e,t,n)=>[-.4,0,.4].some(r=>sr(e-u.z*r,t,n+u.x*r)||O(e-u.z*r,t,n+u.x*r)||k(e,t,n));for(let e=.5;e<f;e+=.22){let t=this.at.x-u.x*e,n=this.at.y-u.y*e,r=this.at.z-u.z*e;if(n<R(t,r)+.32||m(t,n,r)||li(t,n,r)||hr(t,r).some(e=>e.r>.7&&Math.hypot(t-e.x,r-e.z)<e.r+.1&&n<R(e.x,e.z)+e.r*e.tall*1.6)){p=Math.max(.7,e-.3);break}}this.back=p<this.back?m(this.at.x-u.x*this.back,this.at.y-u.y*this.back,this.at.z-u.z*this.back)?p:ES(this.back,p,16,t):ES(this.back,p,2.2,t),n.position.copy(this.at).addScaledVector(u,-this.back);let h=R(n.position.x,n.position.z)+.3;n.position.y<h&&(n.position.y=h),n.lookAt(this.at.x,this.at.y,this.at.z),n.fov=56,n.updateProjectionMatrix()}lights(e,t){let n=e.wren,r=this.crowd,i=Math.max(0,Math.min(1,e.sun.y*9+.25))*(1-e.moon),o=1-.62*i,s=[],c=0;r.begin();let l=this.camera.position;e.stones.forEach((n,u)=>{if(n.below||Math.hypot(n.x-l.x,n.z-l.z)>170)return;let d=+!n.lit,f=.94+.06*Math.sin(n.pose.time*3.1+u),p=(1-n.cold)*!n.out*(.16+.84*(n.pose.open>.02?1:.35))*d*f*(1+.7*n.bright),m=n.slept?Math.max(a(.35,.8,e.moon)*(.8+.2*Math.sin(t*1.7+u*2.1)),.8*n.bright):0;m>.02?(r.glow.set([1,.4,.1,.95*m*(1+Math.min(4,Math.hypot(n.x-l.x,n.z-l.z)/22))],u*4),r.add(u,{...n.pose,open:.3*m},n.x,n.y,n.z,n.facing,n.r/Ca*fT),iC(c++,n.x,n.y+n.r*1.4,n.z,.55*m*o,tC),s.push([n.x,n.z,n.r*1.25,.62])):(r.glow.set([1,.4,.1+.33*(n.slept?_C.uFrost.value:Math.max(n.cold,+!!n.out)),p*(1.05+.1*i)],u*4),r.add(u,n.pose,n.x,n.y,n.z,n.facing,n.r/Ca*fT),p>.02&&iC(c++,n.x,n.y+n.r*1.5,n.z,p*o*(n.small?.75:1.2),tC),s.push([n.x,n.z,n.r*1.25,.62]))}),yn.forEach((e,t)=>{r.glow.set([1,.4,.3,0],(hT+t)*4),r.add(hT+t,this.dead[t],e.x,R(e.x,e.z)-.14-.03*t,e.z,t*1.9+.4,pT/6*(.9+.12*t)),s.push([e.x,e.z,.55,.6])}),r.end();let u={x:-Math.sin(n.heading),z:-Math.cos(n.heading)};iC(c++,n.x-u.x*.95,n.y+.8,n.z-u.z*.95,(.08+e.cells*.05)*o*1.2,[1,.6,.3]);let d=this.lander;if(e.t>.97||e.t<.03){let e=d.group.localToWorld(new U(.05,2.16,1.15));iC(c++,e.x,e.y,e.z,.9,[1,.52,.2])}if(e.use===`melt`&&e.using>0){let r=n.z>p.z?e.clear.at:_n;iC(c++,r.x,R(r.x,r.z)+(r===_n?.35:.6),r.z,.85+.15*Math.sin(t*11),[1,.46,.16])}if(e.kettle.down>.3){let n=this.kettle.tip;iC(c++,n.x,R(n.x,n.z)+.25,n.z,1.5*e.kettle.down*o*(.85+.15*Math.sin(t*9)),[1,.42,.12])}if(o>.4&&Math.hypot(n.x-I.x,n.z-I.z)<60)for(let e of this.outpost.lamps)iC(c++,e.x,e.y,e.z,e.w*o,e.tint);c=this.beams(e,c),Q.uCount.value=Math.min(44,c),TS(n.x-Math.sin(this.yaw)*4,n.y-.7,n.z-Math.cos(this.yaw)*4,.5);let f=this.camera.position,m=f.x-Math.sin(this.yaw)*14,h=f.z-Math.cos(this.yaw)*14,g=new Set(s),_=[[n.x,n.z,.85,.55*(n.grounded?1:.3)],[this.kettle.x,this.kettle.z,.72,.7],[d.group.position.x,d.group.position.z,1.7,.45],[gt.x,gt.z,1.3,.6],[e.block.x,e.block.z,e.block.r*1.1,.7],...(e.loose?.all??[]).map(e=>[e.x,e.z,e.r*1.1,.6*(1-e.hop)]),...g],v=new Set;for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++)for(let n of hr(m+e*8,h+t*8))v.has(n)||(v.add(n),_.push([n.x,n.z,n.r*1.12,.62]));this.contact.draw(_,m,h)}patches=new Map;looked=0;beams(e,t){let n=e.wren;if(!D(n.x,n.z,8))return t;for(let t=0;t<5;t++){let t=this.looked=(this.looked+1)%120,n=-30+Math.floor(t/5)*2.5+1.2,r=[.3,.3,.3,4,9][t%5],[i,a]=_(n,r),o=[-.6,0,.6,-.9,.9][t%5],s={x:p.x+i+o*a,y:p.y+r+.3,z:p.z+n};this.patches.set(t,{...s,on:+!!ur(s.x,s.y,s.z,e.sun)})}let r=[...this.patches.values()].filter(e=>e.on&&Math.abs(e.z-n.z)<24).sort((e,t)=>Math.abs(e.z-n.z)-Math.abs(t.z-n.z)),i=[];for(let e of r)i.length<6&&i.every(t=>Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)>2.4)&&i.push(e);for(let e of i)iC(t++,e.x,e.y+.4,e.z,1.1,[1,.46,.17]);let o=Math.max(0,Math.min(1,e.sun.y*5));if(o>0)for(let e=Math.ceil((n.z-p.z-17)/6.5);e*6.5<n.z-p.z+17;e++){let r=e*6.5,i=3.4+.9*Math.sin(e*2.3),[s,c]=_(Math.max(-46,Math.min(46,r)),i),l=a(17,11,Math.abs(r-n.z+p.z))*a(44,34,Math.abs(r));l>0&&iC(t++,p.x+s+(e&1?.25:-.25)*c,p.y+i,p.z+r,1.2*o*l,e%3?[1,.52,.22]:[1,.24,.2])}if(o>0){let e=n.z+Math.cos(this.yaw)*2.2,r=n.y+2.5,i=_(Math.max(-46,Math.min(46,e-p.z)),Math.max(0,r-p.y))[0];iC(t++,p.x+i,r,e,1.7*o*a(48,38,Math.abs(e-p.z)),[1,.78,.58])}return t}press(e,t){if((this.step_+=t)<1/30)return;this.step_=0;let n=e.wren,r=this.print;r.length=0;let i={x:-Math.sin(n.heading),z:-Math.cos(n.heading)};if(n.grounded&&Math.hypot(n.vx,n.vz)>.15)for(let e of[-1,1])r.push([n.x-i.z*e*.62,n.z+i.x*e*.62,.2,.75,.95]);let a=e.block;a.state===`slides`&&a.idle<.1&&r.push([a.x,a.z-.6,1.5,.9,.75]);for(let t of e.loose?.all??[])t.speed>.3&&r.push([t.x,t.z,t.r*.8,.8,.6]);e.lying>.5&&r.push([n.x,n.z,1.1,.8,.3]);for(let t of e.stones)!t.lit&&so(t)&&(Math.hypot(t.vx,t.vz)>.3?r.push([t.x,t.z,t.r*.85,.85,.55]):Math.random()<.1&&r.push([t.x,t.z,t.r*1.7,.5,.2]));let o=e.kettle;if(o.out&&!o.down)for(let e of[-1,1])r.push([o.x+Math.cos(o.heading)*e*.5,o.z-Math.sin(o.heading)*e*.5,.2,.8,1]);this.marks.draw(r)}motes(e,t){let n=this.dust,r=e.wren,i=Math.hypot(r.vx,r.vz),a=e=>{let n=e*t;return Math.floor(n)+ +(Math.random()<n%1)},o={x:-Math.sin(r.heading),z:-Math.cos(r.heading)},s=(e,t)=>R(e,t);if(r.grounded)for(let t=a((i>3?i*1.5:0)+(r.sliding?i*7:0)+e.spin*26);t>0;t--){let t=Math.random()<.5?-1:1,a=r.x-o.x*.5-o.z*t*.6,c=r.z-o.z*.5+o.x*t*.6;n.puff(a,s(a,c)+.08,c,{vx:r.vx*.25,vz:r.vz*.25,vy:.35+i*.04,spread:.4,thick:.1+.1*e.spin,size:.22,grow:.75,life:1.8})}if(r.landed>1.4)for(let e=0;e<16;e++){let t=e/16*mT;n.puff(r.x+Math.sin(t)*.5,r.y+.08,r.z+Math.cos(t)*.5,{vx:Math.sin(t)*1.5,vz:Math.cos(t)*1.5,vy:.3,thick:.14,size:.25,grow:.8,life:1.6})}if(e.jet>.04)for(let t=a(170*e.jet);t>0;t--)n.puff(gn.x,s(gn.x,gn.z)+.1,gn.z,{vx:.3,vy:5.6*e.jet*(.6+.6*Math.random()),vz:.4,spread:.55,thick:.2,size:.14,grow:1.05,life:1.7,hot:Math.random()<.3?.6:0});if(e.use===`melt`&&e.using>0&&r.z>p.z)for(let t=a(30);t>0;t--)n.puff(e.clear.at.x,s(e.clear.at.x,e.clear.at.z)+.5,e.clear.at.z,{vx:.1,vy:1.5*(.4+.7*Math.random()),vz:-.5,spread:.22,thick:.12,size:.08,grow:.65,life:2,hot:Math.random()<.25?.5:0});let c=e.block;if(c.idle<.1&&c.state===`slides`||c.state===`rolls`)for(let e=a(c.state===`rolls`?46:26);e>0;e--){let e=(Math.random()-.5)*3.4;n.puff(c.x+e,s(c.x+e,c.z)+.1,c.z+(Math.random()<.5?-1:1)*1.2,{vx:e*.2,vy:.4,spread:.5,thick:.16,size:.25,grow:.9,life:2.2})}for(let t of e.loose?.all??[])if(t.speed>1)for(let e=a(16);e>0;e--)n.puff(t.x,s(t.x,t.z)+.1,t.z,{vy:.5,spread:.6,thick:.14,size:.2,grow:.8,life:1.8});if(e.hole.cut>.05)for(let t=a(34*Math.min(1,e.hole.cut*1.6));t>0;t--)n.puff(_n.x,s(_n.x,_n.z)+.06,_n.z,{vx:.1,vy:2*(.5+.7*Math.random()),vz:.7,spread:.22,thick:.13,size:.08,grow:.65,life:2,hot:Math.random()<.25?.5:0});let l=e.kettle;if(l.out&&!l.down&&!l.blocked)for(let e=a(9);e>0;e--)n.puff(l.x+Math.sin(l.heading)*.5,s(l.x,l.z)+.08,l.z+Math.cos(l.heading)*.5,{spread:.5,thick:.1,size:.22,grow:.7,life:1.9});if(l.down>.5){let e=this.kettle.tip;for(let t=a(60*l.down);t>0;t--)n.puff(e.x,s(e.x,e.z)+.1,e.z,{vy:2.4*(.4+.8*Math.random()),vz:.35,spread:.4,thick:.14,size:.12,grow:.85,life:2.4,hot:Math.random()<.3?.7:0})}n.step(t),n.tall.value=this.stage.renderer.domElement.height*.5}},_T=e=>document.querySelector(e),vT=_T(`#view`),yT=_T(`#menu`),bT=_T(`#tray`),xT=_T(`#end`),ST=_T(`#prompt`),CT=new URLSearchParams(location.search);{let e=await(await fetch(o7)).arrayBuffer(),t=new Int16Array(e),n=new Float32Array(xt*St);for(let e=0,r=0;e<St;e++){let e=0;for(let i=0;i<xt;i++,r++)e+=t[r],n[r]=e/200}ir=n}var wT=new gT(vT),TT=new a7,ET=new y8(_T(`#glass`)),eE=new Set,tE=[],nE=new Set;CT.has(`scale`)&&wT.stage.fit(Number(CT.get(`scale`))),addEventListener(`resize`,()=>wT.stage.fit());var $=new hs,rE=!1,iE=0,aE=0,oE=-9,sE=!1,cE=46,lE=null,uE=0,dE=0,fE=-.2,pE=[],mE=0,hE=0,gE=``,_E=!0,vE=!1,yE=0;function bE(e){vE=!1,yE=0,$=new hs(1,e),wT.fresh(),wT.yaw=e?1.7:1.45,wT.pitch=e?-.1:-.2,pE=[],nE.clear(),gE=``,xT.hidden=bT.hidden=!0,_T(`#shots`).hidden=!0,_T(`#title`).classList.remove(`on`),eE.clear()}var xE=()=>({sun:$.sun,dark:$.dark,stones:$.stones,kettle:$.kettle,ship:$.call.ship,moon:$.moon}),SE=()=>rE&&!$.fade&&[`dark`,`rise`,`day`,`dusk`,`night`].includes($.phase);function CE(e){e===sE||e&&!SE()||(sE=e,wT.eye=e?{is:`finder`,fov:cE}:{is:`behind`},lE=null,uE=0,e?(nE.add(`C`),fE=wT.pitch):wT.pitch=fE)}function wE(){if($.pictures.length>=24)return;wT.show($,0,iE);let e=vT.width,t=vT.height,n=Math.min(e,t*1.5),r=n/1.5,i=document.createElement(`canvas`);i.width=960,i.height=640;let a=i.getContext(`2d`);a.drawImage(vT,(e-n)/2,(t-r)/2,n,r,0,0,960,640);let o=ax(wT.frame($),xE());ET.stamp(a,o.place,26,614,26),$.took(i.toDataURL(`image/jpeg`,.86),o),TT.shutter();let s=_T(`#shots`);s.hidden=!1,s.querySelector(`img`).src=$.pictures.at(-1).url,s.querySelector(`span`).textContent=$.count===1?`1 picture`:`${$.count} pictures`,mE=iE+3.5,vT.animate([{filter:`brightness(2.2)`},{filter:`none`}],260)}function TE(){let e=pE.some(e=>{let t=$.pictures.find(t=>t.n===e).read;return t.ice||t.wall})||$.tank>0&&$.dusty,t=pE.map(e=>$.pictures.find(t=>t.n===e).read),n=$.known,r=(e,t,n,r=!1)=>{_T(e).className=`box${t||n?` on`:``}${!t&&n?` pencil`:``}${r?` cross`:``}`};r(`#water`,n.ring||n.wall,e),r(`#shelfwater`,n.shelf,t.some(e=>e.shelf)||$.tank>0&&!$.dusty),r(`#shelfground`,n.ground===`clear`,t.some(e=>e.ground===`clear`),n.ground===`boulders`||t.some(e=>e.ground===`boulders`)),_T(`#shelfform`).hidden=$.day<3&&!n.shelf&&!n.ground&&!t.some(e=>e.shelf),_T(`#send`).textContent=pE.length?`Send`:`Send no pictures`}function EE(){CE(!1),document.exitPointerLock(),pE=[],bT.hidden=!1;let e=_T(`#pics`);e.replaceChildren(),_T(`#ask`).textContent=$.pictures.length?`Pick up to two pictures to send to Nora`:`You have no pictures to send`;for(let t of $.pictures){let n=document.createElement(`button`),r=document.createElement(`img`),i=document.createElement(`b`);n.type=`button`,n.setAttribute(`aria-pressed`,`false`),r.src=t.url,r.alt=`Picture ${t.n}`,i.textContent=String(t.n),n.append(r,i),n.addEventListener(`click`,()=>eD(t.n)),e.append(n)}_T(`#gauge`).textContent=$.tank>0?`Nora will also see ${Math.max(1,Math.round($.tank))} litres in the tank`:`The tank is empty, and Nora can see that too`,TE()}function eD(e){pE=pE.includes(e)?pE.filter(t=>t!==e):[...pE,e].slice(-2),[..._T(`#pics`).children].forEach((e,t)=>e.setAttribute(`aria-pressed`,String(pE.includes($.pictures[t].n)))),TT.scratch(),TE()}function tD(){bT.hidden||(bT.hidden=!0,$.send(pE),hD())}_T(`#send`).addEventListener(`click`,tD);var nD=()=>{let e=wT.camera.position;return{x:e.x,z:e.z,yaw:wT.yaw}},rD=(e,t)=>1/(1+(Math.hypot(e-$.wren.x,t-$.wren.z)/9)**1.6);function iD(){let e=nD();for(let t of $.events.splice(0))switch(t.kind){case`answer`:TT.reply($.stones[t.id],e,t.faint);break;case`dawn`:bD(),hx(t.saved).then(vD);break;case`moon`:TT.deep();break;case`clang`:TT.clang();break;case`grinds`:TT.breaks();break;case`out`:TT.breaks(),TT.cell();break;case`tumble`:TT.breaks();break;case`settled`:TT.sits($.stones[t.id],e);break;case`chirp`:TT.chirpUp(t.reach);break;case`chord`:TT.deep();break;case`white`:case`lost`:TT.faints($.stones[t.id],e);break;case`wakes`:TT.wakes($.stones[t.id],e);break;case`hop`:TT.hop(t.hard);break;case`land`:TT.land(t.hard);break;case`cell`:case`leans`:case`full`:TT.cell();break;case`up`:TT.land(2.4);break;case`title`:TT.sun(),_T(`#title`).textContent=`Safe to Land`,_T(`#title`).classList.add(`on`),setTimeout(()=>_T(`#title`).classList.remove(`on`),5200);break;case`line`:TT.say(t.id);break;case`take`:case`plug`:case`kettle`:TT.land(1.4);break;case`open`:TT.breaks();break;case`call`:TT.ring();break;case`static`:TT.static();break;case`note`:t.note.done&&TT.scratch();break;case`step`:t.to===`choose`&&EE();break;case`phase`:t.to===`done`?(CE(!1),rE=!1,document.exitPointerLock(),_T(`#title`).classList.remove(`on`),xT.hidden=!1):t.to===`dusk`&&$.day>1&&$.fade>.5?(wT.yaw=$.wren.heading,wT.pitch=-.12):t.to===`report`&&CE(!1)}}var aD=()=>$.wren.z>340,oD=()=>{let e=or($.wren.x,$.wren.z);return Math.hypot(e.x,e.z)},sD=[[`Q`,`Signal`,()=>$.phase===`asleep`&&$.since>3],[`W A S D`,`Drive`,()=>$.phase===`dark`&&$.since>.8],[`Q`,`Signal, to see where to go`,()=>$.phase===`day`&&$.day===1&&$.since>5],[`Shift`,`Hold to slide`,()=>$.phase===`day`&&oD()>.26&&$.wren.vy<-.5],[`Space`,`Hold, then let go to leap`,()=>$.phase===`day`&&nE.has(`Shift`)&&$.since>18&&$.wren.grounded],[`Right mouse`,`Hold, then click to take a picture. Or hold C and press Enter`,()=>$.phase===`day`&&($.last.includes(`thin`)&&!$.talking||$.live||$.t>.62)],[`R`,`Hold to wait at the lander until dark`,()=>$.phase===`day`&&($.pictures.length>1&&!$.carried||$.t>.8)],[`R`,`Hold to sleep until morning`,()=>$.phase===`night`&&$.since>9]],cD={take:`Hold to take the heater`,melt:`Hold to melt ice. It costs warmth`,pour:`Hold to pour your water into the tank`,plug:`Hold to shut the hole with a rock`,warm:`Hold to give it some of your warmth`,dish:`Hold to call Earth`,start:`Hold to start the Kettle`,work:`Hold to set the Kettle to work`,stop:`Hold to stop the Kettle`},lD={heater:`You need the heater from the base`,full:`You cannot carry any more`,cold:`Not enough warmth left. It comes back slowly by day`,shut:`The hole is shut until the morning`},uD=e=>e[0]===`Right mouse`?`C`:e[0]===`R`||e[0]===`Q`?e[1]:e[0];function dD(){let e=``,t=``,n=-1,r=!1,i=$.use;if(_T(`#warn`).hidden=sE||dE>.05||$.phase!==`dusk`||iE>yE||$.fade>.5,dE>.05)e=`R`,t=$.phase===`dusk`?`Sleeping without calling Nora`:$.phase===`day`?$.day>=4?`Ending the day`:`Waiting for dark`:`Sleeping`,n=dE;else if(i&&!sE)e=`F`,t=cD[i],r=!aD()&&i===`melt`&&$.hole.melted>0||i===`stop`&&$.kettle.hole===$.hole&&!$.using,n=r?Math.min(1,$.hole.melted/10/2):i===`melt`?0:i===`pour`?$.tank/40:$.using;else if($.lack&&!sE)t=lD[$.lack];else{if(gE&&(nE.has(gE)||iE-hE>11)&&(nE.add(gE),gE=``),!gE){let e=sD.find(e=>!nE.has(uD(e))&&e[2]());e&&(gE=uD(e),hE=iE)}let n=gE?sD.find(e=>uD(e)===gE):null;n&&(e=n[0],t=n[1])}if(ST.hidden=!t||$.fade>.5,t){let[i,a]=[ST.querySelector(`kbd`),ST.querySelector(`span`)];i.textContent!==e&&(i.textContent=e),a.textContent!==t&&(a.textContent=t),_T(`#prompt kbd`).hidden=!e,_T(`#bar`).hidden=n<0,_T(`#bar`).classList.toggle(`ten`,r),_T(`#bar`).classList.toggle(`over`,r&&$.hole.state===`open`),_T(`#bar i`).style.width=`${Math.max(0,n)*100}%`}}addEventListener(`keydown`,e=>{if(rE&&((e.code===`Space`||e.code===`Tab`)&&e.preventDefault(),!e.repeat)){if(bT.hidden)eE.add(e.code),fD.add(e.code),e.code===`KeyC`&&CE(!0),sE&&e.code===`Enter`&&wE(),sE||(e.code===`KeyQ`&&(TT.chirpDown(),nE.add($.phase===`asleep`?`Signal`:`Signal, to see where to go`)),e.code===`KeyH`&&$.again(),[`KeyW`,`KeyA`,`KeyS`,`KeyD`].includes(e.code)&&$.phase!==`asleep`&&nE.add(`W A S D`),e.code.startsWith(`Shift`)&&nE.add(`Shift`),e.code===`Space`&&nE.add(`Space`));else{let t=Number(e.key);t>=1&&t<=$.pictures.length&&eD($.pictures[t-1].n),e.code===`Enter`&&!(document.activeElement instanceof HTMLButtonElement)&&tD()}}}),addEventListener(`keyup`,e=>{fD.has(e.code)?pD.add(e.code):eE.delete(e.code),e.code===`KeyC`&&CE(!1)}),addEventListener(`blur`,()=>{eE.clear(),pD.clear(),CE(!1)});var fD=new Set,pD=new Set,mD=!1;vT.addEventListener(`mousedown`,e=>{rE&&(e.button===2?CE(!0):sE?wE():(mD=!0,!document.pointerLockElement&&bT.hidden&&hD()))}),addEventListener(`mouseup`,e=>{mD=!1,e.button===2&&CE(!1)}),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`mousemove`,e=>{if(!rE||!document.pointerLockElement&&!mD&&!sE)return;let t=sE?cE/56:1;wT.yaw-=e.movementX*.0023*t,wT.pitch=Math.max(-1.1,Math.min(sE?1.1:.32,wT.pitch-e.movementY*.0018*t)),Math.abs(e.movementX)+Math.abs(e.movementY)>1&&(oE=iE)}),addEventListener(`wheel`,e=>{rE&&bT.hidden&&(sE?(cE=Math.max(9,Math.min(62,cE*Math.exp(e.deltaY*.0012))),wT.eye={is:`finder`,fov:cE}):wT.reach=Math.max(3.6,Math.min(16,wT.reach*Math.exp(e.deltaY*.0012))))},{passive:!0});var hD=async()=>{try{await vT.requestPointerLock()}catch{}};document.addEventListener(`pointerlockchange`,()=>{!document.pointerLockElement&&rE&&bT.hidden&&xT.hidden&&gD()}),addEventListener(`keydown`,e=>{e.code===`Escape`&&rE&&!document.pointerLockElement&&bT.hidden&&gD()});function gD(){rE=!1,CE(!1),eE.clear(),yT.hidden=!1,_T(`#go`).hidden=!1,TT.pause(!0)}var _D=[],vD=async()=>{_D=await gx();for(let e of[2,3])_D.some(t=>t.day===e)&&(_T(`#day${e} small`).textContent=`From your own day ${e-1}`)};function yD(e){bE(e>1?_D.find(t=>t.day===e)??fx(e):void 0),$.events.length=0,e>1&&bD(),yT.hidden=!0,rE=!0,aE=0,TT.start(),hD()}function bD(){gE=``,wT.yaw=1.7,wT.pitch=-.1,nE.delete(`Hold to wait at the lander until dark`),nE.delete(`Hold to sleep until morning`);let e=_T(`#title`);e.textContent=`Day ${$.day}`,e.classList.add(`on`),setTimeout(()=>e.classList.remove(`on`),4200)}for(let e of[1,2,3])_T(`#day${e}`).addEventListener(`click`,()=>yD(e));vD(),_T(`#go`).addEventListener(`click`,()=>{yT.hidden=!0,rE=!0,aE=0,TT.start(),bT.hidden&&hD()}),_T(`#again`).addEventListener(`click`,()=>{xT.hidden=!0,yT.hidden=!1,_T(`#go`).hidden=!0}),_T(`#vol`).addEventListener(`input`,e=>{TT.loud=Number(e.target.value)});function xD(){let e=e=>+!!eE.has(e);return{x:e(`KeyD`)-e(`KeyA`),y:e(`KeyW`)-e(`KeyS`),yaw:wT.yaw,slide:eE.has(`ShiftLeft`)||eE.has(`ShiftRight`),hop:eE.has(`Space`),chirp:eE.has(`KeyQ`),use:eE.has(`KeyF`),skip:!1}}function SD(e,t=!0){rE&&(iE+=e);let n=$.wren;if(rE&&(!sE||$.live)){let t=sE?{...xD(),x:0,y:0,hop:!1,chirp:!1,use:!1}:xD();fD.clear();for(let e of pD)eE.delete(e);pD.clear();let r=Math.max(1,Math.ceil(e*120-.2)),i=0;for(let a=0;a<r;a++)$.step(t,e/r),i=Math.max(i,n.landed);n.landed=i;let a=Math.hypot(n.vx,n.vz),o=n.vx*-Math.sin(n.heading)+n.vz*-Math.cos(n.heading);if(!sE&&iE-oE>.9&&a>1.5&&o>0){let t=Math.atan2(Math.sin(n.heading-wT.yaw),Math.cos(n.heading-wT.yaw));wT.yaw+=t*(1-Math.exp(-1.5*Math.min(1,a/6)*e))}$.phase!==`dusk`&&(vE=!1,yE=0),eE.has(`KeyR`)&&!sE&&$.phase!==`report`&&$.phase!==`asleep`&&$.phase!==`dark`&&$.phase!==`rise`&&!$.fade?(dE+=e/1.1)>=1&&(dE=0,eE.delete(`KeyR`),$.phase===`dusk`&&!vE?(vE=!0,yE=iE+8):(yE=0,nE.add(`Hold to wait at the lander until dark`),$.skip())):dE=0,TT.drive(a,n.sliding,n.grounded,n.squat),TT.hums($.stones,nD()),TT.grinds($.block.state===`slides`&&$.block.idle<.1?rD($.block.x,$.block.z):0),TT.air($.jet*rD(gn.x,gn.z)+Math.min(1,$.hole.cut)*.4*rD(_n.x,_n.z),$.kettle.down*rD($.kettle.x,$.kettle.z),Math.min(1,a/9)),$.use===`melt`&&$.using>0&&Math.random()<.4&&TT.melts(),$.use===`pour`&&$.using>0&&Math.random()<.5&&TT.pours()}rE&&(sE&&!$.live&&$.listen(e),iD(),$.talking||TT.hush()),sE&&iE-uE>.15&&(uE=iE,lE=ax(wT.frame($),xE())),rE&&dD(),iE>mE&&(_T(`#shots`).hidden=!0),t&&(wT.show($,sE&&!$.live||!rE?0:e,iE),ET.draw($,wT,rE&&!!xT.hidden,sE?{place:lE?.place??``,ice:!!lE&&(lE.ice||lE.wall),live:$.live&&!$.call.met,fits:!!lE?.fits,shelf:!!lE?.shelf,ground:lE?.ground??null}:null))}function CD(e){requestAnimationFrame(CD);let t=aE?e-aE:16;aE=e,_E&&(rE&&(tE.push(t),tE.length>1200&&tE.shift(),ED()),SD(Math.min(.05,t/1e3)))}var wD=[1.15,1,.85,.7],TD=0;function ED(){++TD<150||CT.has(`scale`)||!wD.length||document.hidden||(TD=0,tE.slice(-120).sort((e,t)=>e-t)[60]>19&&(wT.stage.fit(wD.shift()),tE.length=0))}Object.assign(window,{ready:!0,game:{get day(){return $},view:wT,sound:TT,keys:eE,frames:tE,height:R,fresh:bE,begin:yD,usual:fx,places:{OLD:mt,SHIELD:gt,cliff:w,along:ee,AT:p,TARGET:M,LANE:ne,END:46},moon(e,t){e.call=new bi(2),e.call.open(),e.day=2;for(let n=0;n<gi.from+(t<1?gi.edge*t:gi.edge+gi.dark/2);n+=1/30)e.call.step(1/30,!1)},loosen(e){return e.loose=new mi},advance:SD,snap:wE,look:CE,pick:eD,send:tD,get reading(){return lE},set run(e){_E=e},get tray(){return!bT.hidden},set playing(e){rE=e,yT.hidden=!0},get playing(){return rE},step(e){_E=!1;for(let t=0;t<e;t+=1/30)wT.show($,1/30,iE+=1/30);ET.draw($,wT,CT.has(`hud`),null),yT.hidden=!0},settle(){for(let e of $.stones)e.lit=ur(e.x,e.y+e.r,e.z,$.sun);for(let e=0;e<90;e++){let{x:e,z:t}=$.wren,{t:n,phase:r}=$;$.step({x:0,y:0,yaw:wT.yaw,slide:!1,hop:!1,chirp:!1,use:!1,skip:!1},1/30),Object.assign($.wren,{x:e,z:t}),$.t=n,$.phase=r}$.events.length=0},flow(e=120){let t=wT.stage.renderer.getContext(),n=new Uint8Array(4),r=()=>t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,n);for(let e=0;e<20;e++)SD(1/60);r();let i=performance.now();for(let t=0;t<e;t++)SD(1/60),t%3==2&&r();return r(),(performance.now()-i)/e}}}),requestAnimationFrame(CD);