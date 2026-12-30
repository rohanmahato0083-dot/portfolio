// Rohan Mahato Portfolio — lightweight backend (contact + health + view count)
// No dependencies. Run: node server.js  (PORT env, default 3000)
const http=require('http'),fs=require('fs'),path=require('path');
const PORT=process.env.PORT||3000, DB=path.join(__dirname,'data.json');
let db={views:0,messages:[]}; try{db=JSON.parse(fs.readFileSync(DB))}catch{}
const save=()=>fs.writeFileSync(DB,JSON.stringify(db,null,2));
const send=(res,code,obj)=>{res.writeHead(code,{'Content-Type':'application/json','Access-Control-Allow-Origin':'https://rohanmahato0083-dot.github.io','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'GET,POST,OPTIONS'});res.end(JSON.stringify(obj))};
http.createServer((req,res)=>{
  if(req.method==='OPTIONS')return send(res,204,{});
  if(req.url==='/health')return send(res,200,{ok:true,service:'rohan-portfolio-backend'});
  if(req.url==='/api/view'&&req.method==='POST'){db.views++;save();return send(res,200,{views:db.views})}
  if(req.url==='/api/contact'&&req.method==='POST'){let b='';req.on('data',c=>{b+=c;if(b.length>1e5)req.destroy()});req.on('end',()=>{try{const{name,email,message}=JSON.parse(b);if(!name||!email||!message)return send(res,400,{error:'name, email, message required'});db.messages.push({name:String(name).slice(0,100),email:String(email).slice(0,150),message:String(message).slice(0,2000),at:new Date().toISOString()});save();send(res,201,{ok:true})}catch{send(res,400,{error:'invalid json'})}});return}
  send(res,404,{error:'not found'});
}).listen(PORT,()=>console.log('Portfolio backend on',PORT));
