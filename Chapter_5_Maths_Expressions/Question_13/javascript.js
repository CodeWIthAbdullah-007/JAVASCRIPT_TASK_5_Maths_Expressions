var favoriteSnack = "Chocolate";
var currentAge = parseInt(prompt("Enter your current age:"));
var maxAge = parseInt(prompt("Enter your estimated maximum age:"));
var amountPerDay = parseInt(prompt("Enter estimated amount of " + favoriteSnack + " you eat per day:"));
var totalNeeded = (maxAge - currentAge) * 365 * amountPerDay;
document.write("<h2>Lifetime Supply Calculator</h2>");
document.write("You will need " + totalNeeded + " " + favoriteSnack + 
" to last you until the ripe old age of " + maxAge + ".");