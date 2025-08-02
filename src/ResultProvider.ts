
import { Writable } from "stream";
import { DELIMITER } from "./constants";

type ErrParam = (Error | null | undefined);
type WriteCallback = (e?: ErrParam) => void;

//********************************************************************************************
class ResultProvider extends Writable
{
    _write(chunk: any, encoding: BufferEncoding, callback: WriteCallback): void
    {
        process.stdout.write(String(chunk) + DELIMITER);
        callback();
    }
}

//********************************************************************************************
export default ResultProvider
