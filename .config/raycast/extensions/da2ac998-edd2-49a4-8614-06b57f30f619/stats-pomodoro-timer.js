"use strict";var I=Object.defineProperty;var D=Object.getOwnPropertyDescriptor;var b=Object.getOwnPropertyNames;var C=Object.prototype.hasOwnProperty;var S=(t,e)=>{for(var n in e)I(t,n,{get:e[n],enumerable:!0})},A=(t,e,n,c)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of b(e))!C.call(t,o)&&o!==n&&I(t,o,{get:()=>e[o],enumerable:!(c=D(e,o))||c.enumerable});return t};var O=t=>A(I({},"__esModule",{value:!0}),t);var P={};S(P,{default:()=>k});module.exports=O(P);var m=require("@raycast/api");var a=require("@raycast/api");var i=require("@raycast/api"),w=require("raycast-cross-extension"),{enableFocusWhileFocused:N}=(0,i.getPreferenceValues)(),_={type:i.LaunchType.Background,extensionName:"do-not-disturb",ownerOrAuthorName:"yakitrak"};var V=new a.Cache;var E="pomodoro-interval/history";async function x(){let t=await a.LocalStorage.getItem(E);return typeof t!="string"||t===null?[]:JSON.parse(t)}var v=(0,a.getPreferenceValues)(),Y={focus:parseFloat(v.focusIntervalDuration)*60,"short-break":parseFloat(v.shortBreakIntervalDuration)*60,"long-break":parseFloat(v.longBreakIntervalDuration)*60};var g=require("@raycast/utils"),T=require("react/jsx-runtime");function h(t,e,n){let c=t.filter(s=>{if(e&&n){let r=new Date(s.parts[0].startedAt*1e3);return r>=e&&r<=n}return s.type==="focus"}),o=0,u=0,p=0,l=null;for(let s of c)for(let r of s.parts)r.endAt&&(o++,u+=s.length,l&&r.startedAt-l<310&&p++,l=r.endAt);return{completedCycles:o,totalFocusTime:u,backToBackCycles:p}}function k(){let{data:t,isLoading:e}=(0,g.usePromise)(x),{showWeeklyStats:n,showDailyStats:c}=(0,m.getPreferenceValues)(),o=new Date,u=new Date(o);u.setDate(o.getDate()-o.getDay());let p=new Date(o);p.setHours(0,0,0,0);let{completedCycles:l,totalFocusTime:s,backToBackCycles:r}=h(t||[]),f=h(t||[],u,o),d=h(t||[],p,o),y=`# \u{1F345} Pomodoro Recap \u{1F345}

  > \u{1F4CA} Statistics of your pomodoro timer - all time

   - You have completed **${l}** pomodoro cycle${l>1?"s":""}. \u2728

   - Total of **${s/60}m** of focus time. \u23F1\uFE0F

   - Total back to back Pomodoro cycle${r>1?"s":""}: **${r}**. \u{1F451}

  `;return n&&(y+=`
  > \u{1F4CA} Weekly Stats

   - Pomodoro cycles completed: **${f.completedCycles}** cycle${f.completedCycles>1?"s":""}. \u2728

   - Total focus time: **${f.totalFocusTime/60}m**. \u23F1\uFE0F

   - Back to back Pomodoro cycle${f.backToBackCycles>1?"s":""}: **${f.backToBackCycles}**. \u{1F451}

  `),c&&(y+=`
  > \u{1F4CA} Daily Stats

   - Pomodoro cycles completed: **${d.completedCycles}** cycle${d.completedCycles>1?"s":""}. \u2728

   - Total focus time: **${d.totalFocusTime/60}m**. \u23F1\uFE0F

   - Back to back Pomodoro cycle${d.backToBackCycles>1?"s":""}: **${d.backToBackCycles}**. \u{1F451}

    `),(0,T.jsx)(m.Detail,{isLoading:e,markdown:y})}
