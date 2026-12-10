console.log("hello");

function write(){



let animal = document.getElementById("animal").value;
console.log(animal);

let animal2 = document.getElementById("animal2").value;
console.log(animal2);

let animal3 = document.getElementById("animal3").value;
console.log(animal3);

let item = document.getElementById("item").value;
console.log(item);

let item2 = document.getElementById("item2").value;
console.log(item2);

let place = document.getElementById("place").value;
console.log(place);

let place2 = document.getElementById("place2").value;
console.log(place2);

let mood = document.getElementById("mood").value;
console.log(mood);

let hobby = document.getElementById("hobby").value;
console.log(hobby);

let num = document.getElementById("num").value;
console.log(num);

let food = document.getElementById("food").value;
console.log(food);

let food2 = document.getElementById("food2").value;
console.log(food2);

let drag = document.querySelector('input[name="drag"]:checked')?.value;

if(drag=="dragon"){
    console.log("dragon")
}else if(drag=="catdragon"){
    console.log("catDragon")
}else if(drag=="infernaldragon"){
    console.log("infernaldragon")
};

document.getElementById("output").innerHTML = `<p> It was a ${mood} type of day, and the ${animal} was at ${place} wondering what to do for the day. Suddenly a ${animal2} came in and asked, "do you want to ${hobby}? The ${animal} said "of course"! So, they went of to do ${hobby} in the ${place2} and the two freinds had fun. Time had passed and it was suddenly noon, the weather was still ${mood}. As the two freinds were leaving, the ${animal2} noticed that he dropped his ${item} somewhere, so the two went off to try and find it. After ${num} hours they couldn't find it. when suddenly they found a ${item2}, and when ${animal} touched it it took them to a fantastical land filled with ${food} and ${food2}! All was bliss as the two freinds ate ${food}, when suddenly a ${drag} appeared and started to rampage! During the chaos, the ${item} fell from the sky and landed on theb ground. The ${animal} reached for it and suddenly everything turned white, and the found themselves at the ${place2}. Both animals looked at eachother and wondered "what happened"? As the two freinds looked around confused, ${animal3} chuckled to himself in the background...</p>`;

}