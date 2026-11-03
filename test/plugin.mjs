//test plugin

import {Test} from './helper.mjs'
import HTM from '/modules/htm.js';
import {Tile as olTile} from '/modules/ol.js';
export default async (api)=>{
    const testTile=new olTile([0,1,2]);
   const widgetClick=(ev)=>{
    ev.stopPropagation();
    api.showDialog({
        title:'',
        text:'Widget click',
        buttons:[{name:'ok'}]
    })
   } 
   const TestWidget={
       name:"TestPosition",
       storeKeys: {position:'nav.gps.position'},
       translateFunction:(state)=>{
           let v=api.formatter.specialLonLat(state.position);
           let className=state.noCaption?"noheader ":"";
           if (state.fixed){
               const parts=v.split(',');
               return{
                   first: parts[0],
                   second: parts[1],
                   className: className+"fixed"
               }
           }
           return {
               first:v,
               className:className
           }
       },
       caption: 'TPosition',
       renderHtml: (data)=>{
           let rt=HTM`<span class="widgetData" onClick=${widgetClick}>
            <span class="parts first">${data.first}</span>
            ${data.second && HTM`<span class="parts second">${data.second}</span>`}
           </span>`;
           return rt;
       }
   }
   const Parameters={
       value: false,
       unit: false,
       caption: false,
       fixed: {type:'BOOLEAN',default:false,description:'if set use a fixed font and two rows'},
       noCaption: {type: 'BOOLEAN',default:false,description:'if set omit the caption'},
   }
   api.registerWidget(TestWidget,Parameters);
   api.registerFormatter("specialLonLat",(v,p)=>api.formatter.formatLonLats(v));
   api.registerLayout("ptest",'ptest.json');
   api.registerUserApp({
    name:"playground",
    icon:'playground.svg',
    displayName:'playground'
   },{
    url:'playground.html',
    title:'Playground Client'
   });
   const STOREKEY=api.getStoreBaseKey()+".showing";
   const STOREKEYFULL=api.getStoreBaseKey()+".showingFull";
   let closeFunction=undefined;
   const {useState}=api.modules().React;
   const DialogRow=({label,txt,onChange})=>{
    const [value,setValue]=useState(txt)
    const change=(ev)=>{
        setValue(ev.target.value);
        onChange({l:label,v:ev.target.value});
    }
    return HTM`
        <${Test} text="Haha"/>
        <div class="dialogRow">
            <span class="inputLabel">${label}</span>
            <input type="text" class="value input" value=${value} onChange=${change}/>
        </div>
    `
   }
   const rows=[
    ['row1','value1'],
    ['row2','value2']
   ];
   const showDialog=async (fullscreen)=>{
        if (closeFunction){
            closeFunction();
            return;
        }
        const storeKey=fullscreen?STOREKEYFULL:STOREKEY;
        let route='default';
        const normalButtons=[
            {
                name:'EditRoute',
                onClick: async (ev)=>{
                    console.log("EditRoute clicked", ev);
                    try{
                        await api.editRoute(route,ev);
                    }catch(e){
                        api.showToast("Failed to edit route: " + e);
                    }
                }
            }
        ]
        const cf=await api.showDialog({
            title:'Test',
            //text:'Simple Test Dialog',
            html: HTM`<div class="testDialog">
                ${rows.map(row=>HTM`<${DialogRow} label=${row[0]} key=${row[0]} txt=${row[1]} onChange=${nv=>console.log("change",nv)}/>`)}
                <${DialogRow} label="route name" key="route name" txt=${route} onChange=${nv=>{
                    route=nv.v;
                }}/>
                <//>`,
            className: 'testplugin',
            fullscreen: fullscreen,
            onClose:()=>{
                closeFunction=undefined;
                api.setStoreData(storeKey,false);
            },
            buttons:fullscreen?normalButtons:normalButtons.concat([{name:'DBCancel'}])

        })
        closeFunction=cf;
        //window.setTimeout(cf,20000);
        api.setStoreData(storeKey,true);
   }
   
   api.registerUserButton({
    name:'DFull',
    shortText:'PI full',
    longText: 'test full screen',
    icon:'playground.svg',
    onClick:async (ev)=>{
        console.log("TestButton full",ev);
        showDialog(true);
    },
    storeKeys: {
        toggle:STOREKEYFULL
    }
   },'navpage');

   api.registerUserButton({
    name:'DNormal',
    shortText:'PI dia',
    longText: 'test normal dialog',
    icon:'playground.svg',
    onClick:async (ev)=>{
        console.log("TestButton normal",ev);
        showDialog();
    },
    storeKeys: {
        toggle:STOREKEY
    }
   },'navpage');
   console.log("user-test plugin.mjs loaded")
   console.log("name",api.getPluginName());
   console.log("baseUrl",api.getBaseUrl());
   const cfg=await api.getConfig();
   console.log("plugin config",cfg);
   return ()=>{
    console.log("cleanup called for user-test plugin.mjs");
   }
};