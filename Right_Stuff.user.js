// ==UserScript==
// @name        Right Stuff
// @namespace        http://tampermonkey.net/
// @version        0.3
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
            let subA=document.querySelector('#primary #subA');
            if(subA){
                let disp=
                    '<div id="list_wrap">'+
                    '<style>'+
                    'body:is([data-page-type="blog-entry"], '+
                    '[data-page-type="amember-entry-detail"]) #primary { '+
                    'grid-template-columns: minmax(0, 1fr) 720px 400px minmax(0, 1fr); } '+
                    'body:is([data-page-type="blog-entry"], '+
                    '[data-page-type="amember-entry-detail"]) #primary #subA { '+
                    'margin: 0 !important; width: 400px !important; } '+
                    '#list_wrap { width: 400px; height: 100%; border: 1px solid #aaa; background: #fff; } '+

                    'ul._2yTbZsJp { overflow-y: scroll; max-height: 150vh; } '+

                    '</style></div>';

                if(!document.querySelector('#disp')){
                    subA.insertAdjacentHTML('beforeend', disp); }


                let list_wrap=document.querySelector('#list_wrap ');
                if(list_wrap){
                    loadPart(list_wrap); }

                async function loadPart(container){
                    let url="https://ameblo.jp/staff/entrylist.html"
                    try {
                        let response=await fetch(url);
                        let htmlText=await response.text();
                        let parser=new DOMParser(); // 文字列のHTMLを解析（画像などは読み込まれない）
                        let doc=parser.parseFromString(htmlText, 'text/html');
                        let target=doc.querySelector('.skin-blogArchive');
                        if(target){
                            container.appendChild(target); }
                    } catch (e){ ; }

                } // loadPart()

            }

        } // sub_disp()

    } // if(path.includes('staff/entry-'))

} // main()
