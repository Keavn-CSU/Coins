/*
 * Starter file 
 */
(function() {
  "use strict";

  /**
   * The starting point in our program, setting up a listener
   * for the "load" event on the window, signalling the HTML DOM has been constructed
   * on the page. When this event occurs, the attached function (init) will be called.
   */

  /**
   * TODO: Write a function comment using JSDoc.
   */
  window.addEventListener("load", init);
  
  
  function init() {
    // Note: In this function, we usually want to set up our event handlers
    // for UI elements on the page.
    console.log("Window loaded!");
    document.getElementById("reset").addEventListener("click", handleReset);
    document.getElementById("encrypt-it").addEventListener("click", handleEncrypt);

  }

  function handleEncrypt() {
    console.log("Encrypted!");
    const inputText = document.getElementById("input-text").value.toLowerCase();
    let result = "";
    let charCode;
    let newCharCode;

    for (let i = 0; i < inputText.length; i++) {
      charCode = inputText.charCodeAt(i);
      if (charCode < 97 || charCode > 122) {
        newCharCode = charCode;
      }
      else if (charCode === 122) { // 'z'
        newCharCode = 97; // 'a'
      } else {
        newCharCode = charCode + 1;
      }
      result += String.fromCharCode(newCharCode);
    }

    document.getElementById("result").textContent = result;
  }

  function handleReset() {
    console.log("Reset!");
    document.getElementById("input-text").value = "";
  }
  // Add any other functions in this area (you should not implement your
  // entire program in the init function, for similar reasons that
  // you shouldn't write an entire Java program in the main method).

})();
