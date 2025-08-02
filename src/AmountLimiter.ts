
import { Transform, TransformCallback } from "stream";

//********************************************************************************************
class AmountLimiter extends Transform
{
    private counter: number = 0;

    constructor(private N: number)
    {
        super({objectMode: true});
    }

    _transform(chunk: any, encoding: BufferEncoding, callback: TransformCallback): void
    {
        if (this.counter < this.N)
        {
            this.push(chunk);
            callback();
        }
        else
        {
            this.push(null);
            this.emit("end");
        }

        this.counter++;
    }
}

//********************************************************************************************
export default AmountLimiter
