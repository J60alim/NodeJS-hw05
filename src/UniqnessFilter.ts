
import { Transform, TransformCallback } from "stream";

import isNull from "./typeGuards";

//********************************************************************************************
class UniqnessFilter extends Transform
{
    constructor (private usedNumbers: Set<number> = new Set<number>)
    {
        super({objectMode: true});
    }

    _transform(chunk: any, encoding: BufferEncoding, callback: TransformCallback): void
    {
        let pushAllowed = true;

        if ( !this.usedNumbers.has(chunk) )
        {
            pushAllowed = this.push(chunk);
            this.usedNumbers.add(chunk);
        }

        if (!pushAllowed)
        {
            console.log("uniqness stream stopped");
        }
        else
        {
            console.log("uniqness stream working");
            callback();
        }
    }
}

//********************************************************************************************
export default UniqnessFilter
