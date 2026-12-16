// Flatten a nested array of arbitrary depth into a
//  single one-dimensional array while leaving non-array 
// values intact and avoiding 
// Array.prototype.flat(), flatMap(), and global variables.



function streamrollArray(arr){
    const queue = [...arr];
    const flattened = [];

    while(queue.length > 0){
        const current = queue.shift();

        if(Array.isArray(current)){
            queue.unshift(...current);
        }else{
            flattened.push(current);
        }
    }

    return flattened;
}

//Recursive streamrollArray
function recursiveStreamrollArray(arr) {
    return arr.reduce((flattened, item) => {
        if(Array.isArray(item)){
            return[...flattened, ...recursiveStreamrollArray(item)];
        }

        return [...flattened, item];
    },[]);
}

/*Tests*/
console.log(streamrollArray([1, {}, [3, { a: 4 }, 5]]));
console.log(streamrollArray([[["a"]], [["b"]], ["c"]]));
console.log(streamrollArray([[["a"]], [["b"]]]));
console.log(streamrollArray([1, [2], [3, [[4]]]]));
console.log(streamrollArray([1, [], [3, [[4]]]]));
console.log(streamrollArray([1, {}, [3, [[4]]]]));

// console.log(recursiveStreamrollArray([1, {}, [3, { a: 4 }, 5]]));
// console.log(recursiveStreamrollArray([[["a"]], [["b"]], ["c"]]));
// console.log(recursiveStreamrollArray([[["a"]], [["b"]]]));
// console.log(recursiveStreamrollArray([1, [2], [3, [[4]]]]));
// console.log(recursiveStreamrollArray([1, [], [3, [[4]]]]));
// console.log(recursiveStreamrollArray([1, {}, [3, [[4]]]]));