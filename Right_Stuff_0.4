// ==UserScript==
// @name        Right Stuff
// @namespace        http://tampermonkey.net/
// @version        0.4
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
                '#list_wrap { width: 400px; height: 150vh; border: 1px solid #aaa; background: #fff; } '+
                '#list_if { width: 100%; height: 100%; border: none; } '+
                '</style>';

            if(!document.querySelector('.page_style')){
                document.body.insertAdjacentHTML('beforeend', page_style); }


            let subA=document.querySelector('#primary #subA');
            let profile=document.querySelector('#primary #profile');
            if(subA && !profile){
                let disp=
                    '<div id="list_wrap">'+
                    '<iframe id="list_if" scrolling="no" src="https://ameblo.jp/staff/entrylist.html"></iframe>'+
                    '</div>';
                if(!document.querySelector('#list_wrap')){
                    subA.insertAdjacentHTML('afterbegin', disp); }}

        } // sub_disp()

    } // if(path.includes('staff/entry-'))

} // main()
