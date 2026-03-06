const functionsArray = new Array(3);
for (let i = 0; i < 3; i++) {
   let times3 = i * 3;
   functionsArray[i] = function() {
      console.log(times3);
   };
}

for (let functionToCall of functionsArray) {
   functionToCall();
}