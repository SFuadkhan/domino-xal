import {readFileSync as r,writeFileSync as w,mkdirSync} from 'fs';
const u=f=>'data:font/woff2;base64,'+r('src/fonts/'+f).toString('base64');
mkdirSync('www',{recursive:true});
w('www/index.html',r('src/index.html','utf8').replace('FONT_LATIN',()=>u('rubik-latin.woff2')).replace('FONT_EXT',()=>u('rubik-latin-ext.woff2')));
