//test plugin

export default async (api)=>{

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
           let rt=`<span class="widgetData"><span class="parts first">${data.first}</span>`;
           if (data.second){
               rt+=`<span class="parts second">${data.second}</span>`;
           }
           rt+="</span>";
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
   api.registerUserApp("playground",'playground.html','playground.svg','Playground');
   console.log("user-test plugin.mjs loaded")
   console.log("name",api.getPluginName());
   console.log("baseUrl",api.getBaseUrl());
   const cfg=await api.getConfig();
   console.log("plugin config",cfg);
   return ()=>{
    console.log("cleanup called for user-test plugin.mjs");
   }
};