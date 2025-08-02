
import { pipeline } from "node:stream/promises";

import RandomNumbersGenerator from "./RandomNumbersGenerator";
import ResultProvider from "./ResultProvider";
import UniqnessFilter from "./UniqnessFilter";
import AmountLimiter from "./AmountLimiter";
import handleError from "./handleError";

//********************************************************************************************
async function main()
{
    try
    {
        await pipeline(
                        new RandomNumbersGenerator(0, 99),
                        new UniqnessFilter(),
                        new AmountLimiter(97),
                        new ResultProvider()
                      )
    }
    catch (err)
    {
        handleError(err);
    }
}

//********************************************************************************************
main().catch( (err) => handleError(err) );
