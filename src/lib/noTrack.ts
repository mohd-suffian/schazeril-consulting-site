// "Don't count me": opening any page with ?notrack=1 stops Google Analytics in that browser; ?notrack=0 turns it back on.
export const NO_TRACK_PARAM = 'notrack'
export const NO_TRACK_KEY = 'sc-no-analytics'

// Runs inline before the GA config call, so an excluded browser never sends a hit, including the first visit with the link.
export function gaScript(id: string) {
  return `(function(){var off=false;try{var p=new URLSearchParams(location.search).get('${NO_TRACK_PARAM}');if(p==='1')localStorage.setItem('${NO_TRACK_KEY}','1');if(p==='0')localStorage.removeItem('${NO_TRACK_KEY}');off=p==='1'||localStorage.getItem('${NO_TRACK_KEY}')==='1'}catch(e){}window['ga-disable-${id}']=off})();window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}');`
}
