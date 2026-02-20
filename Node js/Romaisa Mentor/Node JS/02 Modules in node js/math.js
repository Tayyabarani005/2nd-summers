//ONE WAY

// function add(a,b){
//     return a+b;
// }

// function sub(a,b){
//     return a-b;
// }
// module.exports = add;
// module.exports = sub; 
// if i write in this way it will overwritten and then only sub function appears so we should wrote it in objects
// module.exports = { //by default we can write in this way
//     add,
//     sub
// }


//OTHER WAY
exports.add = (a,b)=>{
    return a+b;
}
exports.sub = (a,b)=>{
    return a-b;
}

