function refrain() {
    console.log("We're off to see the Wizard\n");
    console.log("The Wonderful Wizard of Oz! \n");
   }

   function refactoredRefrain(){
       return  "We're off to see the Wizard\nThe Wonderful Wizard of Oz! \n"
}


function refactoredSong() {
       console.log(refactoredRefrain);

       console.log("We hear he is a whiz of a Wiz, \n");
       console.log("if ever a Wiz there was. \n");

       console.log("If ever, oh ever a Wiz there was, \n");
       console.log("The Wizard of Oz is one because \n");

       console.log("Because, because, because, because, \n");
       console.log("Because, because, because of the wonderful things he does! \n");

       console.log(refactoredRefrain);
}
refactoredSong();
