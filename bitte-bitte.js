// Bitte Bitte - Die Ärzte
setcpm(15);

// DRUMS
$: sound(`
[bd - - bd]   [- - - bd][-  bd - bd][-  - bd -],
[- - - -]     [sd - - -][- - - -][sd - - -],
[hh hh hh hh] [hh hh hh hh] [hh hh hh hh] [hh hh hh hh],
[- - - -][- - - -][- - - -][- - - -]`).room(.5)._scope();

// Main Theme
$: note(`
<
  [
     e4 a3 
      <[[d4 - c4 d4] [- e4@3]] 
       [[d4 - c4 a3] -]>@2 
  ]*2
  [
    e4 a3 [d4 - c4 d4] [- e4@3]
    [b3 e4 - b3] e4 [b3 e4 - b3] e4*2
  ]  
  >/2
`).sound("gm_dulcimer")._pianoroll();
