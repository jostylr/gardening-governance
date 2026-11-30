import {notebook} from "./notebook.js";
const [id,...words]=process.argv.slice(2);
const book=notebook();
try{book.handle(id,words.join(" "));console.log("Archived",id)}catch(error){console.error(error.message);process.exitCode=1}finally{book.close()}
