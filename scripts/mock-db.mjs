import {DatabaseSync} from 'node:sqlite';
import {readdirSync,readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
export function mockDB(file=':memory:'){
 const db=new DatabaseSync(file);
 const drizzle=fileURLToPath(new URL('../drizzle/',import.meta.url));
 const table=db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='profiles'").get();
 if(!table)for(const f of readdirSync(drizzle).sort())db.exec(readFileSync(join(drizzle,f),'utf8'));
 const prepare=sql=>({bind(...values){return {
  first:async()=>db.prepare(sql).get(...values)||null,
  all:async()=>({results:db.prepare(sql).all(...values)}),
  run:async()=>({meta:{changes:Number(db.prepare(sql).run(...values).changes)}})
 }}});
 return {prepare,async batch(stmts){db.exec('BEGIN');try{let out=[];for(const stmt of stmts)out.push(await stmt.run());db.exec('COMMIT');return out}catch(e){db.exec('ROLLBACK');throw e}},raw:db};
}
