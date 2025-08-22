var quotes = [
  "'The only way to do great work is to love what you do.Steve Jobs'",
  "'In the end, we will remember not the words of our enemies, but the silence of our friends.Martin Luther King Jr.'",
  "'To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.Ralph Waldo Emerson'",
  "'The unexamined life is not worth living.Socrates'",
  "'That which does not kill us makes us stronger.Friedrich Nietzsche'",
  "'Life is what happens when you're busy making other plans.John Lennon'",
  "'It is never too late to be what you might have been.George Eliot'",
  "'You must be the change you wish to see in the world.Mahatma Gandhi'",
  "'The only thing we have to fear is fear itself.Franklin D. Roosevelt'",
  "'Do not go where the path may lead, go instead where there is no path and leave a trail.Ralph Waldo Emerson'",
];

var lastIndex = -1;
function showQuote() {
  var randomIndex = lastIndex;
  for (var i = 0; i < 100; i++) {
    randomIndex = Math.floor(Math.random() * quotes.length);
    if (randomIndex !== lastIndex) {
      break;
    }
  }
  lastIndex = randomIndex;
  document.getElementById("quote").innerText = quotes[randomIndex];
}
