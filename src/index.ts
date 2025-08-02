
import { pipeline } from "stream/promises";

import RandomNumbersGenerator from "./RandomNumbersGenerator";
import ResultProvider from "./ResultProvider";

//********************************************************************************************
function main()
{
    try
    {
        pipeline(
                    new RandomNumbersGenerator(),
                    new ResultProvider({objectMode: true})
                )

            .catch(
                     // TODO
                  )
    }
    catch (err)
    {
        throw err;
    }
}

//********************************************************************************************
main();
