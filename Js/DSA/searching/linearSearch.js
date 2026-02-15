
function linearSearch(arr,target){
    for(let i=0;i<arr.length;i++){
        if(target===arr[i])
            return i;
         
    }
    return -1;
}


console.log('the index of the desire element is ', linearSearch([1,23,4,5,51,6],51))