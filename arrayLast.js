function arrayLast(arr){
    //always return the last element
    if (arr.length==0){
        return -1;
    }
    else{
        return arr.at(-1);
    }

}
console.log(arrayLast([null,{},3]))