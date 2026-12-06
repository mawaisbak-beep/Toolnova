
const id=location.pathname.split("/").pop().replace(".html","");
const ui=document.getElementById("tool-ui"),out=document.getElementById("tool-result");
const field=(label,id,type="number",placeholder="")=>`<label>${label}<input id="${id}" type="${type}" placeholder="${placeholder}"></label>`;
const button=label=>`<button id="go">${label}</button>`;
const show=s=>{out.hidden=false;out.innerHTML=s;};
const num=id=>Number(document.getElementById(id).value);
const valid=a=>a.every(Number.isFinite);
if(id==="age")ui.innerHTML=field("Date of birth","dob","date")+button("Calculate age");
if(id==="percentage")ui.innerHTML=field("Percentage (%)","pct")+field("Number","val")+button("Calculate percentage");
if(id==="discount")ui.innerHTML=field("Original price","price")+field("Discount (%)","rate")+button("Calculate sale price");
if(id==="bmi")ui.innerHTML=field("Weight (kg)","weight")+field("Height (cm)","height")+button("Calculate BMI");
if(id==="word"||id==="character")ui.innerHTML=`<label>Your text<textarea id="txt" placeholder="Type or paste your text here..."></textarea></label>${button("Count text")}`;
if(id==="case")ui.innerHTML=`<label>Your text<textarea id="txt" placeholder="Type or paste your text here..."></textarea></label><label>Conversion<select id="mode"><option value="upper">UPPERCASE</option><option value="lower">lowercase</option><option value="title">Title Case</option></select></label>${button("Convert text")}`;
if(id==="compress")ui.innerHTML=`<label>Choose an image<input id="file" type="file" accept="image/*"></label>${field("Quality (0.1 to 1)","quality")}<small>Recommended starting value: 0.75</small><br>${button("Compress image")}`;
if(id==="resize")ui.innerHTML=`<label>Choose an image<input id="file" type="file" accept="image/*"></label>${field("New width (pixels)","width")} ${button("Resize image")}`;
if(id==="unit")ui.innerHTML=`<label>Conversion type<select id="kind"><option value="length">Length</option><option value="weight">Weight</option><option value="temperature">Temperature</option></select></label>${field("Value","value")}<label>From<select id="from"></select></label><label>To<select id="to"></select></label>${button("Convert")}`;
const units={length:{m:1,km:1000,cm:.01,mm:.001,mi:1609.344,ft:.3048,in:.0254},weight:{kg:1,g:.001,mg:.000001,lb:.45359237,oz:.028349523125},temperature:{C:"C",F:"F",K:"K"}};
function options(){let k=document.getElementById("kind").value,keys=Object.keys(units[k]);["from","to"].forEach(x=>document.getElementById(x).innerHTML=keys.map(v=>`<option>${v}</option>`).join(""));document.getElementById("to").selectedIndex=k==="length"?1:0}
if(id==="unit"){document.getElementById("kind").addEventListener("change",options);options()}
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("go").addEventListener("click",()=>{
 try{
 if(id==="age"){let v=document.getElementById("dob").value;if(!v)throw Error("Enter your date of birth.");let d=new Date(v+"T00:00:00"),n=new Date();if(d>n)throw Error("Date of birth must be in the past.");let y=n.getFullYear()-d.getFullYear(),m=n.getMonth()-d.getMonth(),days=n.getDate()-d.getDate();if(days<0){m--;days+=new Date(n.getFullYear(),n.getMonth(),0).getDate()}if(m<0){y--;m+=12}show(`Your age: <b>${y} years, ${m} months and ${days} days</b>.`)}
 if(id==="percentage"){let p=num("pct"),v=num("val");if(!valid([p,v]))throw Error("Enter valid numbers.");show(`${p}% of ${v} = <b>${(p*v/100).toLocaleString()}</b>`)}
 if(id==="discount"){let p=num("price"),r=num("rate");if(!valid([p,r])||p<0||r<0||r>100)throw Error("Enter a valid price and a discount from 0 to 100%.");show(`You save: <b>${(p*r/100).toFixed(2)}</b><br>Sale price: <b>${(p*(1-r/100)).toFixed(2)}</b>`)}
 if(id==="bmi"){let w=num("weight"),h=num("height")/100;if(!valid([w,h])||w<=0||h<=0)throw Error("Enter a valid positive weight and height.");let b=w/(h*h);show(`Your BMI estimate: <b>${b.toFixed(1)}</b><br><small>BMI is a general screening estimate, not a medical diagnosis.</small>`)}
 if(id==="word"||id==="character"){let s=document.getElementById("txt").value,words=s.trim()?s.trim().split(/\s+/).length:0;show(`Words: <b>${words}</b><br>Characters: <b>${s.length}</b><br>Characters without spaces: <b>${s.replace(/\s/g,"").length}</b><br>Sentences: <b>${(s.match(/[.!?]+(?=\s|$)/g)||[]).length}</b>`)}
 if(id==="case"){let el=document.getElementById("txt"),m=document.getElementById("mode").value,s=el.value;el.value=m==="upper"?s.toUpperCase():m==="lower"?s.toLowerCase():s.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());show("Text converted. You can copy it from the text box.")}
 if(id==="unit"){let k=document.getElementById("kind").value,v=num("value"),a=document.getElementById("from").value,b=document.getElementById("to").value;if(!Number.isFinite(v))throw Error("Enter a valid number.");let r;if(k==="temperature"){let c=a==="C"?v:a==="F"?(v-32)*5/9:v-273.15;r=b==="C"?c:b==="F"?c*9/5+32:c+273.15}else r=v*units[k][a]/units[k][b];show(`${v} ${a} = <b>${Number(r.toFixed(8))} ${b}</b>`)}
 if(id==="compress"||id==="resize"){let f=document.getElementById("file").files[0];if(!f||!f.type.startsWith("image/"))throw Error("Choose a valid image first.");let u=URL.createObjectURL(f),im=new Image();im.onload=()=>{let w=im.width,h=im.height;if(id==="resize"){w=num("width");if(!Number.isFinite(w)||w<1){URL.revokeObjectURL(u);show("Enter a valid width.");return}h=Math.round(im.height*w/im.width)}let c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(im,0,0,w,h);let q=id==="compress"?Math.min(1,Math.max(.1,num("quality")||.75)):.9;c.toBlob(blob=>{URL.revokeObjectURL(u);if(!blob){show("Could not process this image.");return}let link=document.createElement("a"),url=URL.createObjectURL(blob);link.href=url;link.download=`toolnova-${id}.jpg`;link.textContent="Download processed image";link.className="download-link";show(`Original: ${(f.size/1024).toFixed(1)} KB · New: ${(blob.size/1024).toFixed(1)} KB<br>`);out.appendChild(link)}, "image/jpeg",q)};im.onerror=()=>{URL.revokeObjectURL(u);show("Could not read this image.")};im.src=u}
 }catch(e){show(e.message)}
});
