// ==UserScript==
// @name        Right Stuff
// @namespace        http://tampermonkey.net/
// @version        0.1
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

    let retry=0;
    let interval=setInterval(wait_target, 50);
    function wait_target(){
        retry++;
        if(retry>40){ // リトライ制限 2secまで
            clearInterval(interval); }
        let target=document.body; // 監視 target
        if(target){
            clearInterval(interval);
            setTimeout(()=>{
                page_setup();
            },200);
        }}


    function page_setup(){
        let path=location.pathname;
        if(path.includes('staff/entry-')){

            let subA=document.querySelector('#primary #subA');
            if(subA){
                let disp=
                    '<div id="disp"></div>'+
                    '<style>'+
                    'body:is([data-page-type="blog-entry"], '+
                    '[data-page-type="amember-entry-detail"]) #primary { '+
                    'grid-template-columns: minmax(0, 1fr) 720px 400px minmax(0, 1fr); } '+
                    'body:is([data-page-type="blog-entry"], '+
                    '[data-page-type="amember-entry-detail"]) #primary #subA { '+
                    'margin: 0 !important; width: 400px !important; } '+
                    '#disp { width: 400px; height: 200px; background: gray; } </style>';

                if(!document.querySelector('#disp')){
                    subA.insertAdjacentHTML('beforeend', disp); }

            }

        }

    } // page_setup()

} // main()
