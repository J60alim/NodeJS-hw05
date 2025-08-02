
import { Writable } from "stream";

type ErrParam = (Error | null | undefined);
type WriteCallback = (e?: ErrParam) => void;

//********************************************************************************************
class ResultProvider extends Writable
{
    _write(chunk: any, encoding: BufferEncoding, callback: WriteCallback): void
    {
        process.stdout.write( String(chunk) );
        callback();
    }
}

//********************************************************************************************
export default ResultProvider
