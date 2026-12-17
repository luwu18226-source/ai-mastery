import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const template=readFileSync('src/template.html','utf8');
const questions=JSON.parse(readFileSync('data/questions.json','utf8'));
if(questions.length!==266)throw Error('Expected 266 revised practice items');
const migration=readFileSync('data/migration.json','utf8');
mkdirSync('dist',{recursive:true});
writeFileSync('dist/index.html',template.replace('__BANK__',JSON.stringify(questions)).replace('__MIGRATION__',migration));
console.log('Built revised collection: 167 objective questions, 50 writing prompts, 49 full-form cards.');
