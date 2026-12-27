// One lost download must not break a page: wait 0.4, 0.8, 1.6 and 3.2 seconds between attempts.
export async function retry(load){
  for(let attempt=0;;attempt++){
    try{return await load();}
    catch(error){
      if(attempt>3)throw error;
      await new Promise(resolve=>setTimeout(resolve,400*2**attempt));
    }
  }
}
