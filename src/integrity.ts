export const ZWNJ = '\u200c';
export const fixtures = [
 {id:'verb', label:'Persian verb', text:'من می‌روم و برمی‌گردم.'},
 {id:'plural', label:'Plural suffix', text:'کتاب‌ها و خانه‌های قدیمی'},
 {id:'mixed',label:'Mixed Persian / English',text:'فایل‌های React: نسخهٔ ۲'},
 {id:'none',label:'No half-space control',text:'سلام دنیا | React 19'},
];
export function audit(expected:string, actual:string) {
 const before=Array.from(expected), after=Array.from(actual);
 const count=(chars:string[])=>chars.filter(c=>c===ZWNJ).length;
 return {exact:expected===actual, expectedCount:count(before), actualCount:count(after),
   firstDifference:before.findIndex((c,i)=>c!==after[i])===-1?(before.length===after.length?-1:Math.min(before.length,after.length)):before.findIndex((c,i)=>c!==after[i])};
}
export function roundTrip(text:string, negative:boolean) {
 const saved=negative?text.replaceAll(ZWNJ,''):text;
 return JSON.stringify({text:saved});
}
export function reopen(json:string):string {
 const data:unknown=JSON.parse(json);
 if(typeof data!=='object'||data===null||!('text' in data)||typeof data.text!=='string') throw Error('A JSON object with a text string is required.');
 return data.text;
}
export function codepoint(c:string){return 'U+'+c.codePointAt(0)!.toString(16).toUpperCase().padStart(4,'0')}
