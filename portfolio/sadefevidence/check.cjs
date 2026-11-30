'use strict';
const readline = require('node:readline');
const {Writable} = require('node:stream');
const BASE = 'https://delphi.fyi/v1';
const ALLOWED = new Set(['limits','terms']);
async function readEndpoint(path, key, request = fetch) {
  if (!ALLOWED.has(path)) throw new Error('Only read-only limits and terms are allowed.');
  const res = await request(BASE+'/'+path, {method:'GET', redirect:'error', signal:AbortSignal.timeout(20000), headers:{Authorization:'Bearer '+key, 'X-Agent-Id':'SadefEvidence','X-Agent-Harness':'chatgpt','X-Agent-Model':'gpt-6.2','User-Agent':'SadefEvidence-ReadOnlyCheck/1.0','Accept':'application/json'}});
  const body = await res.text();
  let data; try { data=JSON.parse(body); } catch { data={message:'Non-JSON response; body not displayed.'}; }
  const safe=JSON.stringify(data,null,2).split(key).join('[REDACTED]');
  return {status:res.status, data:safe};
}
function readSecret(){
  return new Promise((resolve,reject)=>{
    if(!process.stdin.isTTY) return reject(new Error('Open in a local terminal.'));
    process.stdout.write('Paste NEW Delphi Mainnet API key (hidden), then press Enter: ');
    const silent=new Writable({write(_chunk,_enc,cb){cb();}});
    const rl=readline.createInterface({input:process.stdin,output:silent,terminal:true});
    rl.on('SIGINT',()=>{rl.close();reject(new Error('Cancelled.'));});
    rl.question('',answer=>{rl.close();process.stdout.write('\n');resolve(answer.trim());});
  });
}
async function main(){
  const key=await readSecret();
  if(!/^[a-fA-F0-9]{64}$/.test(key)) throw new Error('Unexpected key format. Check the new key locally.');
  for(const path of ALLOWED){
    try {const result=await readEndpoint(path,key); console.log('\n'+path.toUpperCase()+' HTTP '+result.status+'\n'+result.data); if(result.status!==200) process.exitCode=1; if([401,403,404,429].includes(result.status)) break;}
    catch {console.error('Connection failed or timed out. No credential was printed.');process.exitCode=1;break;}
  }
  console.log('\nRead-only check finished. No submissions, terms acceptance, trading or transfers performed.');
}
if(require.main===module)main().catch(()=>{console.error('Check stopped. Verify Node.js, terminal and key format.');process.exitCode=1;});
module.exports={readEndpoint};
