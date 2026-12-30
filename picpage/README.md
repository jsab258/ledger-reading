# The picture page
1. ledger-pictures.html holds one entry a subject (list S): id, name, cover, stand, wrong, next, same, drag, steps. The newest step is "Now", the rest "Earlier versions".
2. A new picture: put it into pics/, add a step at the TOP of its subject's steps [time, what is new, [[picture, title, text]]], set cover, stand, wrong and next anew. Never a step without its real time; a day alone is fine.
3. If it shows a view that was shown before, cut the same view out (crops.py) and add it to "same", oldest first. Same frame as a wanted picture: "drag".
4. python3 pshot.py looks for missing pictures, errors and width; then publish (same url, root this folder, new pictures in files).
5. Links straight to a subject: the page's address and #mandy, #docker, #docker-clothes, #game-clothes, #quay-street, #game-street, #your-look, #tries.
6. Publishing with publish_files needs index.html = the skeleton line of the live page + ledger-pictures.html + a line with </body></html> (30 December: made in /home/claude/picpage/index.html).
