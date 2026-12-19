document.querySelectorAll('button[data-copy]').forEach(button=>{
 button.hidden=false;
 button.addEventListener('click',async ()=>{
 const source=document.getElementById(button.dataset.copy);
 const status=button.parentElement.querySelector('[role=status]');
 const greek=document.documentElement.lang==='el';
 try{await navigator.clipboard.writeText(source.innerText);status.textContent=greek?'Αντιγράφηκε.':'Copied.'}
 catch{const range=document.createRange();range.selectNodeContents(source);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);status.textContent=greek?'Επιλέχθηκε. Πατήστε Ctrl+C.':'Selected. Press Ctrl+C.'}
 });
});
