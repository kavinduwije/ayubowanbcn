import { readFileSync, existsSync, mkdirSync, writeFileSync, chmodSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import { createHash } from 'node:crypto';
const root=resolve(import.meta.dirname,'..');
process.loadEnvFile(join(root,'.env.local'));
const maps=process.env.GOOGLE_MAPS_API_KEY||'';
if(!/^AIza[\w-]+$/.test(maps))throw new Error('Set GOOGLE_MAPS_API_KEY in siteeu/.env.local.');
const phpString=value=>"'"+value.replaceAll('\\','\\\\').replaceAll("'","\\'")+"'";
const mealConfig=`<?php\ndeclare(strict_types=1);\nreturn ['enabled'=>true,'google_maps_browser_key'=>${phpString(maps)},'allergens'=>['en'=>'','es'=>'']];\n`;
const privateRelease=join(root,'private-deployment');mkdirSync(privateRelease,{recursive:true,mode:0o700});
const target=join(privateRelease,'meals.php');
if(!existsSync(target)){writeFileSync(target,mealConfig,{mode:0o600,flag:'wx'});console.log('Prepared private-deployment/meals.php. Upload separately outside public_html.');}
else console.log('Kept existing private-deployment/meals.php.');
// This preview is always isolated from production credentials and customer data.
process.loadEnvFile(join(root,'..','.env'));
const testKey=process.env.AYUBCNSTRIPTEST||'';
if(!/^(?:sk|rk)_test_[A-Za-z0-9]+$/.test(testKey))throw new Error('Set AYUBCNSTRIPTEST in the project root .env for sandbox preview.');
const preview=join(tmpdir(),'ayubowan-meals-preview-'+createHash('sha1').update(root).digest('hex').slice(0,12));
mkdirSync(preview,{recursive:true,mode:0o700});chmodSync(preview,0o700);
writeFileSync(join(preview,'meals.php'),mealConfig,{mode:0o600});
writeFileSync(join(preview,'stripe.php'),`<?php return ['enabled'=>true,'seller'=>'TIPSTOTRIP TECHNOLOGIES S.L.','secret_key'=>${phpString(testKey)},'webhook_secret'=>'whsec_local_preview_not_a_live_webhook'];\n`,{mode:0o600});
const php=process.env.PHP_BINARY||'/opt/homebrew/opt/php@8.2/bin/php';
const hash=execFileSync(php,['-r',"echo password_hash('local-meals-preview',PASSWORD_DEFAULT);"],{encoding:'utf8'});
writeFileSync(join(preview,'config.php'),`<?php return ['owner_password_hash'=>${phpString(hash)}];\n`,{mode:0o600});
console.log('Sandbox preview prepared. Run npm run build, then npm run preview.');
console.log('Preview Studio password: local-meals-preview (local test data only). Meal ordering starts paused.');
