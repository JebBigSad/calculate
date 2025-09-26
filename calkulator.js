import {sum, substract, multipy, division} from "./math.js"


const OPERETIONS = {
    sum: '+',
    substract: '-',
    multipy: '*',
    division: '/'
}

export const calculate = ({a, b, operetion}) => {
    let result = null;

    switch(operetion){
        case OPERETIONS.sum:
            result = sum(a, b)
            break;
        
        case OPERETIONS.substract:
            result = substract(a,  b)
            break
            
        case OPERETIONS.multipy:
            result = multipy(a, b);
            break

        case OPERETIONS.division:
            result = division(a, b);
            break

        default:
            break;
    }

    return result;
}