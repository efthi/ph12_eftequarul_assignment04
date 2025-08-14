/**
 * 
 * Problem 01 
 */

function totalFine(fare){
    if(fare != 0 && fare > 0 && typeof fare !='string'){
        penalty = fare + fare*0.2 + 30;
        return penalty;
    }
    else return 'Invalid';
}

