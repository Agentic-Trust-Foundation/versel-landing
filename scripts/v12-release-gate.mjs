import {readFileSync} from "node:fs";
import {resolve} from "node:path";
const gates=[
 "shared_repo_second_landing_identified",
 "v7_live_read_only_search_verified",
 "v8_real_provider_service_verified",
 "v9_actual_agent_interoperability_tested",
 "v10_independent_wallet_security_reviewed",
 "v10_real_financial_flow_only_with_owner_approval",
 "v11_mobile_desktop_e2e_security_passed",
 "v11_privacy_and_asset_rights_reviewed",
 "v11_field_metrics_or_approved_exception",
 "v12_exact_release_commit_and_project_confirmed",
 "v12_production_release_authorized"
];
const path=resolve(process.argv[2]||"docs/V12_ATTESTATIONS_TEMPLATE.json");
let body;
try{body=JSON.parse(readFileSync(path,"utf8"))}catch(e){console.error("BLOCKED: Cannot read reviewed evidence file");process.exit(2)}
const data=body?.checks;
if(!Array.isArray(data)||data.length!==gates.length||gates.some((g,i)=>data[i]?.gate!==g)){
 console.error("BLOCKED: Incomplete or reordered release evidence schema.");process.exit(2);
}
const passed=gates.filter((g,i)=>data[i].ready===true&&typeof data[i].evidence==="string"&&data[i].evidence.length>=20&&/^https:\/\//.test(data[i].evidence));
const report={ready:passed.length===gates.length,passed:passed.length,total:gates.length,checks:gates.map((g,i)=>({gate:g,ready:passed.includes(g)})),message:"Informational evidence checker only. A successful report cannot deploy, approve a purchase or replace owner authorization."};
console.log(JSON.stringify(report,null,2));if(!report.ready)process.exitCode=2;