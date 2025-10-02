import { createBrowserRouter } from "react-router";
import Uj from "./Uj";
import Mr from "./Mr";
import Jh from "./Jh";
import Yujin from "./Yujin";
import Hung from "./Hung";
import Sohee from "./Sohee";
import NotFound from "./NotFound";

export const jurouter = createBrowserRouter([
    {
        path:"/",
        Component : Yujin,
        children: [
            {
                path:"/jh",
                Component : Jh,
            },
            {
                //path:"/mr",
                index:true,
                Component : Mr,
            },
            {
                path:"/uj",
                Component : Uj,
            },    
        ]
    },
    {
        path:"/hj",
        Component : Hung,
    },  
    {
        path:"/sh/:snum/:sname",
        Component : Sohee,
    },  
    {
        path:"*",
        Component : NotFound,
    }

]);