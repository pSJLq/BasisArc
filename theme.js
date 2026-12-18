/* Blocking same-origin bootstrap: apply the saved theme before stylesheet/first paint. */
(() => {
 'use strict'
 const key='basisarc.theme', root=document.documentElement
 const modes=Object.freeze({
  matte:{scheme:'dark',color:'#000000',icon:'logo.svg'},
  standard:{scheme:'light',color:'#f7f2e7',icon:'logo-standard.svg'}
 })
 let active='matte'
 function read(){
  try{return localStorage.getItem(key)==='standard'?'standard':'matte'}
  catch{return 'matte'}
 }
 function apply(choice,persist=false){
  if(!Object.hasOwn(modes,choice))return {theme:active,saved:false}
  const changed=active!==choice||root.dataset.theme!==choice
  active=choice
  const mode=modes[choice]
  root.dataset.theme=choice
  document.querySelector('meta[name="color-scheme"]')?.setAttribute('content',mode.scheme)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',mode.color)
  const icon=document.querySelector('link[rel="icon"]')
  if(icon)icon.href=new URL(mode.icon,document.baseURI).href
  let saved=true
  if(persist)try{localStorage.setItem(key,choice)}catch{saved=false}
  if(changed)window.dispatchEvent(new CustomEvent('basisarc:theme',{detail:choice}))
  return {theme:choice,saved}
 }
 apply(read())
 window.BasisArcTheme=Object.freeze({get:()=>active,choose:choice=>apply(choice,true)})
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)apply(read())})
})()
