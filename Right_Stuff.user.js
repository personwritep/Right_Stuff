// ==UserScript==
// @name        Right Stuff
// @namespace        http://tampermonkey.net/
// @version        1.0
// @description        スタッフブログの右サイドバーに記事一覧を表示する
// @author        Ameba Blog User
// @match        https://ameblo.jp/staff/*
// @icon        https://www.google.com/s2/favicons?sz=64&domain=ameblo.jp
// @grant        none
// @updateURL        https://github.com/personwritep/Right_Stuff/raw/main/Right_Stuff.user.js
// @downloadURL        https://github.com/personwritep/Right_Stuff/raw/main/Right_Stuff.user.js
// ==/UserScript==



let target=document.querySelector('head > title');
let monitor=new MutationObserver(main);
monitor.observe(target, { childList: true });

main();

function main(){
    let path=location.pathname;
    if(path.includes('staff/entry-')){

        sub_disp();

        let monitor1=new MutationObserver(sub_disp);
        monitor1.observe(document.body, { childList: true });

        function sub_disp(){
            let page_style=
                '<style class="page_style">'+
                'body:is([data-page-type="blog-entry"], '+
                '[data-page-type="amember-entry-detail"]) #primary { '+
                'grid-template-columns: minmax(0, 1fr) 720px 400px minmax(0, 1fr); } '+
                'body:is([data-page-type="blog-entry"], '+
                '[data-page-type="amember-entry-detail"]) #primary #subA { '+
                'margin: 0 !important; width: 400px !important; } '+
                '#list_wrap { position: absolute; top: 160px; left: calc(50% + 200px); '+
                'width: 400px; height: 1000px; border: 1px solid #aaa; background: #fff; } '+
                '@media (max-width: 1134px){ #list_wrap { left: 760px; }} '+
                '#list_if { width: 100%; height: 100%; border: none; } '+

                '[class="_l6C4nI3q"][data-blog-bar] [class="_Gnt458K0"] { gap: 20px; } '+
                '[class="_l6C4nI3q"][data-blog-bar] [class="_N01o6452"] { '+
                'flex: 0 0 auto; margin-top: 3px; } '+
                '[class="_ufaGFx4V"] { margin-top: -5px; } '+
                '[class="_l6C4nI3q"][data-blog-bar] [class="_sDGrYjv1"] { '+
                'font-size: 1rem; overflow: visible; } '+
                '[class="_l6C4nI3q"][data-blog-bar] [class="_Zj2c7cyp"] { display: flex; } '+
                '[class="_D2QegkNV"]:nth-last-child(-n+2) { display: none; } '+
                '[class="_l6C4nI3q"][data-blog-bar] [class="_XVJdlMAw"] { '+
                'margin-left: -100px; } '+
                '</style>';

            if(!document.querySelector('.page_style')){
                document.body.insertAdjacentHTML('beforeend', page_style); }

            let if_src=sessionStorage.getItem('RightStuff_if');
            if(!if_src || if_src===''){
                if_src='https://ameblo.jp/staff/entrylist.html'; }

            let profile=document.querySelector('#primary #profile');
            if(!profile){
                let disp=
                    '<div id="list_wrap">'+
                    '<iframe id="list_if" scrolling="no" src="'+ if_src +'"></iframe></div>';
                if(!document.querySelector('#list_wrap')){
                    document.body.insertAdjacentHTML('beforeend', disp); }}

        } // sub_disp()

    } // if(path.includes('staff/entry-'))
    else{
        if(document.querySelector('#list_wrap')){
            document.querySelector('#list_wrap').remove(); }}



    if(path.includes('staff/entrylist')){

        if(window.frameElement && window.frameElement.id==='list_if'){
            let style_inn=
                '<style class="if_style">'+
                'body { padding: 0 !important; } '+
                '#app .skin-page { width: 100% !important; min-width: 400px !important; '+
                'margin: 0 !important; } '+
                '#app .skin-page #ambHeader, #app header, #app [class="_l6C4nI3q"] { '+
                'display: none; } '+
                '#app .skin-page .skin-blogBodyInner { '+
                'margin: 0 !important; padding: 0 !important; width: 400px !important; } '+
                '#primary { display: block !important; } '+
                '#primary #subA, '+
                '[class="_e8TwG94e"], [class="_-0hfc-jX"], [class="_UlMG4Fcw"], '+
                '#app footer { display: none; } '+

                '[class="_pBmIppzy"] { height: 915px; overflow-y: scroll; overflow-x: hidden; '+
                'margin-bottom: -1px; } '+
                '[class="_diekjHqJ"] { margin: 0; padding: 16px 0; border-top: 1px solid #ccc; '+
                'background: #fafbfd; } '+
                '[class="_2yTbZsJp"] { display: block; } '+
                '[class="_E-wUQTFx"] { '+
                'margin: 0; padding: 8px 0; border-bottom: 1px solid #ccc; } '+
                '[class="_jWWw-DPI"] { '+
                'display: flex; flex-direction: row-reverse; } '+
                '[class="_4YrCDjDO"] { position: absolute; bottom: 8px; '+
                'width: 100px; border-radius: 0; margin: 0 6px; } '+
                '[class="_4YrCDjDO"] a { pointer-events: none; } '+
                'img[class="_ZCx298r9"] { object-fit: contain; } '+
                '[class="_Wvh8AK9V"] { padding: 0 6px; } '+
                'h2[class="_xlCUUrOR"] { font: normal 15px/19px Mriryo } '+
                'h2[class="_xlCUUrOR"] a { '+
                'color: #222; text-decoration: none; pointer-events: none; } '+
                '[class="_3uD0MXWz"] { '+
                'margin-top: 0; font-size: 14px; gap: 0; } '+
                '[class="_JCm-pSCf"] { font-size: 13px; } '+
                '[class="_VhPgp9t7"] { '+
                'color: #333; font-size: 15px; margin: 2px 0 0; } '+
                'dd[class="_W5g3\+-kE"]:nth-of-type(2) { '+
                'color: red; text-shadow: 0.8px 0 red; } '+
                '</style>';

            if(!document.querySelector('.if_style')){
                document.documentElement.insertAdjacentHTML('beforeend', style_inn); }


            setTimeout(()=>{
                let box=document.querySelector('[class="_pBmIppzy"]');
                if(box){
                    let pos=sessionStorage.getItem('RightStuff_if_scroll');
                    box.scrollTop=pos;
                    setTimeout(()=>{
                        sessionStorage.setItem('RightStuff_if', '');
                        sessionStorage.setItem('RightStuff_if_scroll', 0);
                    }, 20); }
            }, 400);


            let main=document.querySelector('#main');
            if(main){
                main.addEventListener('click', function(event){
                    let link=event.target.closest('a[class="_cfHCP77l"]');
                    if(!link) return;

                    let now_if=location.href;
                    let now_scroll=0;
                    let box=document.querySelector('[class="_pBmIppzy"]');
                    if(box){
                        now_scroll=box.scrollTop; }
                    sessionStorage.setItem('RightStuff_if', now_if);
                    sessionStorage.setItem('RightStuff_if_scroll', now_scroll);

                    let url=link.getAttribute('href');
                    if(url){
                        window.parent.location.href=url; }}); }

        }

    } // if(path.includes('staff/entrylist'))

} // main()
