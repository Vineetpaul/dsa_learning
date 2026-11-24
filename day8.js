function toLowerCase(str) {
    let lower = '';

    for (let i = 0; i < str.length; i++) {

        let code = str.charCodeAt(i);
        if (code >= 65 && code <= 90) {
            code = code+32
            lower+= String.fromCharCode(code)
        }
        else{
            lower +=str[i]
        }
    } return lower

}
console.log(toLowerCase("HELLO"))