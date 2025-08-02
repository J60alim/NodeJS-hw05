
import { pipeline } from "stream/promises";

import RandomNumbersGenerator from "./RandomNumbersGenerator";
import ResultProvider from "./ResultProvider";
import UniqnessFilter from "./UniqnessFilter";

//********************************************************************************************
function main()
{
    try
    {
        pipeline(
                    new RandomNumbersGenerator(10, 20),
                    new UniqnessFilter(),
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
