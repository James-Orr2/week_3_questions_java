function seq_chars(rando, rando_2){
    let min = 0;
    let max = rando.length - 1
    let x = Math.floor(Math.random()*(max - min + 1)) + min;
    let y = rando_2 + rando[x];
    return y
}
rando = 'abcdefg'
rando_2 = '3ghtyr8'
for (let i = 0; i < 10; i++) {
    console.log(seq_chars(rando, rando_2));
}

function swapping(random){
    let min = 0;
    let max = random.length - 1;
    let v = Math.floor(Math.random()*(max - min + 1)) + min;
    let w = Math.floor(Math.random()*(max - min + 1)) + min;
    let arr = random.split('');
    let temp = arr[v];
    arr[v] = arr[w];
    arr[w] = temp;
    let result = arr.join('')
    
    return(result);
}
random = 'abcdefghijk'
for (let i = 0; i < 10; i++) {
    console.log(swapping(random));
}

function cutting(lesson){
    let a = Math.floor(lesson.length / 2);
    let newest = lesson.slice(0, a);
    let newer = lesson.slice(a);
    result = newer + newest
    return result
}
console.log(cutting('abcdefghijklm'))


