const title_el = document.getElementById('title');
title_el.innerText = window.electronAPI.title || "Default Title";
