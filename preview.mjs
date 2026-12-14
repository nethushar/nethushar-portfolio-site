import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline/promises';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));

const linkFile = '.vercel/project.json';
const env = { ...process.env };
for (const key of ['VERCEL_ORG_ID','VERCEL_PROJECT_ID','VERCEL_PROJECT_NAME','VERCEL_SCOPE','VERCEL_TOKEN','VERCEL_TEAM_ID']) delete env[key];

function vercel(args,capture=false) {
  // Only literal arguments and validated Vercel identifiers are passed to the CLI.
  if (!args.every(arg => /^[A-Za-z0-9_./=-]+$/.test(arg))) throw new Error('Invalid command argument.');
  const result = spawnSync('npx', ['--yes','vercel@latest', ...args], {
    env, encoding:'utf8', shell:process.platform==='win32',
    stdio:['inherit',capture?'pipe':'inherit','inherit'], maxBuffer:8*1024*1024
  });
  if (result.status !== 0) throw new Error('Vercel could not finish ' + args[0] + '. Check the message above. Sign in with npx vercel@latest login if needed.');
  return (result.stdout || '').trim();
}

async function run() {
  console.log('Use a new, dedicated project in your personal Vercel account. Choose the Other preset and keep the default build settings.');
  if (!existsSync(linkFile)) vercel(['link']);
  const {projectId,orgId}=JSON.parse(readFileSync(linkFile,'utf8'));
  if (!/^prj_[a-zA-Z0-9_-]+$/.test(projectId) || !/^[a-zA-Z0-9_-]+$/.test(orgId)) throw new Error('Missing project link.');
  const ui=createInterface({input:process.stdin,output:process.stdout});
  let answer;
  try {
    console.log('In your Vercel project, go to Settings → Deployment Protection. Confirm Vercel Authentication covers previews. Use a personal project without other members or protection exceptions.');
    answer=await ui.question('Type preview to check protection and deploy a private preview. Press Enter to cancel. ');
  } finally {ui.close()}
  if(answer.trim()!=='preview') return console.log('Cancelled before upload.');
  const scope=orgId.startsWith('team_') ? ['--scope',orgId] : [];
  const project=JSON.parse(vercel(['api','/v9/projects/'+projectId,'--raw',...scope],true));
  if (project.id!==projectId || project.accountId!==orgId || project.link || project.rootDirectory || project.framework || project.alias?.some(a=>a?.gitBranch)) {
    throw new Error('Use a new standalone Vercel project with the Other preset, without a Git connection or custom branch domains.');
  }
  const allowed=['all','all_except_custom_domains','prod_deployment_urls_and_all_previews','preview'];
  if (!allowed.includes(project.ssoProtection?.deploymentType) ||
      Object.keys(project.protectionBypass || {}).length ||
      Object.keys(project.deploymentProtectionExceptions || {}).length) {
    throw new Error('No upload. Please use Vercel Authentication with Standard Protection or All Deployments and no exceptions. Re-run this command once enabled.');
  }
  console.log('Preview authentication confirmed for ' + project.name + '.');
  env.VERCEL_ORG_ID=orgId;
  env.VERCEL_PROJECT_ID=projectId;
  const output = vercel(['deploy','--environment=preview',...scope],true);
  const url=output.match(/https:\/\/[a-zA-Z0-9.-]+\.vercel\.app\b/g)?.at(-1);
  if(!url) throw new Error('Look in the Vercel dashboard for the deployment status. An authenticated preview URL could not be verified.');
  for(const path of ['/','/corporate/','/assets/nethusha-ravisuthan.jpg']) {
    const res=await fetch(url+path,{redirect:'manual',signal:AbortSignal.timeout(15000)});
    const location=new URL(res.headers.get('location')||'/',url);
    const redirected=[301,302,303,307,308].includes(res.status) && location.protocol==='https:' && ['vercel.com','www.vercel.com'].includes(location.hostname);
    await res.body?.cancel();
    if(![401,403].includes(res.status)&&!redirected) throw new Error('Could not confirm signed-out access was blocked. Check Deployment Protection in your dashboard immediately.');
  }
  console.log('Signed-out requests were blocked. Open the preview while logged into Vercel.\n'+url);
}
run().catch(error=>{console.error(error.message);process.exitCode=1});
