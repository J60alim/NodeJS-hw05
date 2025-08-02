
import { Transform, TransformCallback } from "stream";

//********************************************************************************************
class UniqnessFilter extends Transform
{
    constructor (private usedNumbers: Set<number> = new Set<number>)
    {
        super({objectMode: true});
    }

    _transform(chunk: any, encoding: BufferEncoding, callback: TransformCallback): void
    {
        if ( !this.usedNumbers.has(chunk) )
        {
            this.push(chunk);
            this.usedNumbers.add(chunk);
        }

        callback();
    }
}

//********************************************************************************************
export default UniqnessFilter
