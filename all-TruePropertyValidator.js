// test a specific property of each object in an array to see if it always has a truthy value or not.

// Approach 1: .every()
function truthCheck(collection, pre) {
    return collection.every((item) => Boolean(item && item[pre]));
}

//Approach 2 : for...of loop
function loopTruthCheck(collection,pre){
    for(const item of collection){
        if(!item || !item[pre]){
            return false;
        }
    }
    return true;
}


/*Tests */

console.log(truthCheck([{name: "Quincy", role: "Founder", isBot: false}, {name: "Naomi", role: "", isBot: false}, {name: undefined, role: "Bot", isBot: true}], "name"));
console.log(loopTruthCheck([{name: "Quincy", role: null, isBot: false}, {name: "Naomi", role: "", isBot: false}, {name: "Camperbot", role: "Bot", isBot: true}], "role"));


