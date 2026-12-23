// fake-bridge.js - Makes buttons work on desktop for testing

window.bridge = {
  hello: function() {
    alert("Hello from Clawdbot! 🤖 I'm alive!");
    console.log("Hello clicked - fake bridge response");
  },

  time: function() {
    const now = new Date().toLocaleTimeString();
    alert("Current time: " + now);
    console.log("Time requested:", now);
  },

  photo: function() {
    alert("Photo mode! (fake capture) 📸 Say cheese!");
    console.log("Photo button triggered");
  },

  dalek: function() {
    alert("EXTERMINATE! Dalek mode activated! 🔥🔥🔥");
    console.log("Dalek button - EXTERMINATE!");
  }
};

console.log("Fake bridge injected! All buttons should now respond.");