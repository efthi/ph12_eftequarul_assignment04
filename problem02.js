

/**
 * 
 * Problem 02 
 */

function onlyCharacter(str){
    if(typeof str === 'string' && Array.isArray(str) == false && typeof str !=='boolean'){
        text = str.replaceAll(' ', '').toUpperCase();
        return text;
    }
    else return 'Invalid';
}




