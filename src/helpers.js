export function counterOrganizer(words){
    let finalText = ''

    words.forEach((word, index) => {
        const duplicated = wordFilter(word).join(', ')
        if(duplicated != ''){

            finalText += `number of repeated words in the paragraph ${index+1}: ${duplicated}\n`     
        }
    });
    return finalText
}

const wordFilter=(paragraph)=>{

    return Object.keys(paragraph).filter((word) =>paragraph[word]>1)
}