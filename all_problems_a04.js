/**
 * Problem 01 
 *  Train TT's Fine Calculator 
 */

function totalFine(fare){
    if(fare != 0 && fare > 0 && typeof fare !='string'){
        penalty = fare + fare*0.2 + 30;
        return penalty;
    }
    else return 'Invalid';
}



/**
 * Problem 02 
 * Clean & Capitalize Characters
 */

function onlyCharacter(str){
    if(typeof str === 'string' && Array.isArray(str) == false && typeof str !=='boolean'){
        text = str.replaceAll(' ', '').toUpperCase();
        return text;
    }
    else return 'Invalid';
}


/**
 * Problem 03 
 *  FIFA Best Team Award 
 */

function bestTeam(player1, player2){
        if(typeof player1 !== 'object' || typeof player2 !== 'object' ){
            return "Invalid";
        }
        else if(player1.foul+player1.cardY+player1.cardR < player2.foul+player2.cardY+player2.cardR){
            return player1.name;
        }
        else if(player1.foul+player1.cardY+player1.cardR == player2.foul+player2.cardY+player2.cardR){
            return "Tie";
        }
        else {
            return player2.name;
        }

}


/**
 * Problem 04 
 * Same Same But Different
 */

function isSame(arr1, arr2){
    if(Array.isArray(arr1) == false || Array.isArray(arr2) == false){
        return 'Invalid';
    }
    if(arr1.length !== arr2.length){
            return false;
        }
  
    for(let i=0; i<=arr1.length; i++){
        if(arr1[i]!==arr2[i])
            return false;
        
    }
    
    return true;
}


/**
 * Problem 05 
 *  Exam Result Report Generator
 */

function resultReport(marks) {
    if(Array.isArray(marks)==false){
        return 'Invalid';
    }
    else {
        let score =0, pass =0, fail =0;
        for(let i=0; i<marks.length; i++){
            if(marks[i]<40){
                fail++;
            }
            if(marks[i]>40){
                pass++;
            }
            score = score +marks[i];
        }
        score = score/marks.length;
       isNaN(score) ? score = 0 : score;
        const result = { finalScore: Math.round(score), pass:pass, fail:fail}
        return result;
    }
    
}


