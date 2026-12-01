import fs from 'node:fs';

const directory=new URL('../content/editorial/stories/',import.meta.url);
export const features=fs.readdirSync(directory).filter(name=>name.endsWith('.md')).sort().map(name=>{
 const text=fs.readFileSync(new URL(name,directory),'utf8');
 return JSON.parse(text.match(/<!-- story: (.*?) -->/)[1]);
});
export const eventHref=event=>`/timeline/${event.date.slice(0,4)}/${event.date.length>=7?`?month=${event.date.slice(5,7)}`:''}#event-${event.id}`;

export function savedEditorialDate(catalog) {
 if (!process.env.PLAYWRIGHT_BASE_URL) return catalog.buildAsOf;
 const explicitManifest=process.env.PLAYWRIGHT_RELEASE_MANIFEST;
 const manifest=explicitManifest || new URL('../dist/release/release-manifest.json',import.meta.url);
 if (!explicitManifest && !fs.existsSync(manifest)) return catalog.buildAsOf;
 return JSON.parse(fs.readFileSync(manifest,'utf8')).editorialAsOf;
}
