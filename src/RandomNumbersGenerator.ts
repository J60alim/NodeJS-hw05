
import { Readable } from "stream";

import { DEFAULT_MIN, DEFAULT_MAX } from "./constants";

//********************************************************************************************
class RandomNumbersGenerator extends Readable
{
    constructor(
                  private min: number = DEFAULT_MIN,
                  private max: number = DEFAULT_MAX
               )
                {
                    super({objectMode: true});
                }

    _read(): void
    {
        const nextNumber: number = this.getNextRandom();

        this.push(nextNumber);
    }

    private getNextRandom(): number
    {
        const res: number = this.min + (this.min-this.max)*Math.random();

        return res;
    }
}

//********************************************************************************************
export default RandomNumbersGenerator
