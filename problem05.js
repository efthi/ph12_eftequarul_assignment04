
/**
 * Problem 05 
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
