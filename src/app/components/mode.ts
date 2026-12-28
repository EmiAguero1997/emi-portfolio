export const MODE_KEY = "portfolio-mode";

/** Runs in <head> before the first paint, so the page never flashes the wrong mode. */
export const modeScript = `(function(){var m=null;try{m=localStorage.getItem('${MODE_KEY}')}catch(e){}if(m!=='light'&&m!=='dark')m=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.mode=m})()`;
