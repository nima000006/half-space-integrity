import {build} from 'esbuild';
import {readFile, mkdir, writeFile} from 'node:fs/promises';
const bundle = await build({entryPoints:['src/main.tsx'],bundle:true,minify:true,write:false,define:{'process.env.NODE_ENV':'"production"'}});
const js=bundle.outputFiles[0].text.replaceAll('</script','<\\/script');
const css=await readFile('style.css','utf8');
await mkdir('dist',{recursive:true});
await writeFile('dist/half-space-integrity.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Half-Space Integrity Lab</title><style>'+css+'</style></head><body><div id="root"></div><script>'+js+'</script></body></html>');
