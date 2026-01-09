export const wordCounter =(text)=>{

    const separatedParagraph = paragraphSeparator(text)
    const separatedWord = separatedParagraph.flatMap((paragraph)=>{

        if(!paragraph)return []
        return doubleWordVerifier(paragraph)
    })

    return separatedWord
}

const paragraphSeparator =(paragraph)=>{

    return paragraph.toLowerCase().split('\n')
}

const doubleWordVerifier =(text)=>{

    const arrText = text.split(' ')
    const result = {}

    arrText.forEach(word => {
        if(word.length>2){
            const cleanArrText = wordCleaner(word)
            result[cleanArrText] = (result[cleanArrText]||0)+1
        }
    });
    
    return result;
}

const wordCleaner =(word)=>{
    return word.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,'')
}

