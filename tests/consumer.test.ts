import {test,expect} from "bun:test";
import {loadDeployment} from "region-intel/deployment";
import {mkdtempSync,cpSync,readFileSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
test("installed shared package admits regional identity and rejects crossed policy",()=>{
 const d=loadDeployment(process.cwd()); expect(d.profile.id).toBe("davis-ca");
 const root=mkdtempSync(join(tmpdir(),"region-consumer-"));
 try { cpSync("configs",join(root,"configs"),{recursive:true});cpSync("region.json",join(root,"region.json"));
 const path=join(root,d.config.regionConfig);const policy=JSON.parse(readFileSync(path,"utf8"));policy.profileId="foreign-region";writeFileSync(path,JSON.stringify(policy));
 expect(()=>loadDeployment(root)).toThrow();
 }finally{rmSync(root,{recursive:true});}
});

test("manuscript config.json and config.yaml agree on title, version, and authors",()=>{
 const json=JSON.parse(readFileSync("docs/manuscript/config.json","utf8"));
 const yaml=readFileSync("docs/manuscript/config.yaml","utf8");
 const title=yaml.match(/^\s*title:\s*"([^"]+)"/m)?.[1];
 const version=yaml.match(/^\s*version:\s*"([^"]+)"/m)?.[1];
 expect(json.title).toBe(title);
 expect(json.version).toBe(version);
 for (const author of json.authors) expect(yaml).toContain(`name: "${author}"`);
});
