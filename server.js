import http from "node:http";
import { sendResponse } from "./utils/sendJSONResponse.js";
import { filterAndPath } from "./utils/filterData.js";
import {getDataDB} from "./database/db.js";


const PORT= 8000
const server = http.createServer(async (req, res)=>{

const data =await getDataDB()

const urlObj = new URL(req.url,`http://${req.headers.host}`)
const queryObj = Object.fromEntries(urlObj.searchParams);
const {pathname} = urlObj

if(pathname==='/api' && req.method==='GET'){
let filteredData = data

if(queryObj.name){
  filteredData = data.filter((item) =>
        item.name.toLowerCase().includes(queryObj.name.toLowerCase())
      );
       
}

sendResponse(res, 200, filteredData);
} else if(pathname.startsWith('/api/name/') && req.method==='GET'){

    const name = decodeURIComponent(pathname.split("/").pop());
const filteredData =filterAndPath(data,'name',name)
   
    sendResponse(res, 200, filteredData);

}

else {
    sendResponse(res, 404, { error: "Not found" });
  }


})
server.listen(PORT, () => {
  console.log(`This server connected on ${PORT} server`);
});


