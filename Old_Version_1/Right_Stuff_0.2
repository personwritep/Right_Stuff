// ==UserScript==
// @name        Right Stuff
// @namespace        http://tampermonkey.net/
// @version        0.2
// @description        スタッフブログの右サイドバーに記事一覧を表示する
// @author        Ameba Blog User
// @match        https://ameblo.jp/staff/*
// @icon        https://www.google.com/s2/favicons?sz=64&domain=ameblo.jp
// @grant        none
// @updateURL        https://github.com/personwritep/Right_Stuff/raw/main/Right_Stuff.user.js
// @downloadURL        https://github.com/personwritep/Right_Stuff/raw/main/Right_Stuff.user.js
// ==/UserScript==



let target0=document.querySelector('head > title');
let monitor0=new MutationObserver(main);
monitor0.observe(target0, { childList: true });

main();

function main(){
    let path=location.pathname;
    if(path.includes('staff/entry-')){

        sub_disp();

        let monitor1=new MutationObserver(sub_disp);
        monitor1.observe(document.body, { childList: true });

        function sub_disp(){
            let subA=document.querySelector('#primary #subA');
            if(subA){
                let disp=
                    '<div id="disp">Right Stuff</div>'+
                    '<style>'+
                    'body:is([data-page-type="blog-entry"], '+
                    '[data-page-type="amember-entry-detail"]) #primary { '+
                    'grid-template-columns: minmax(0, 1fr) 720px 400px minmax(0, 1fr); } '+
                    'body:is([data-page-type="blog-entry"], '+
                    '[data-page-type="amember-entry-detail"]) #primary #subA { '+
                    'margin: 0 !important; width: 400px !important; } '+
                    '#disp { width: 400px; height: 200px; font: 40px Meiryo; '+
                    'display: flex; justify-content: center; align-items: center; '+
                    'color: #fff; background: #2196f3; } </style>';

                if(!document.querySelector('#disp')){
                    subA.insertAdjacentHTML('beforeend', disp); }}

        } // sub_disp()

    } // if(path.includes('staff/entry-'))

} // main()
