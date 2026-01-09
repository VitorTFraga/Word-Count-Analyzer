export default function treatingEnoent(err){

    if(err === 'ENOENT'){

        throw new Error("file not found");  
    }else{

        return 'the app has an error'
    }
}