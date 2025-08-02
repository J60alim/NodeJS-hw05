
import { Writable } from "stream";
import { DELIMITER } from "./constants";

type ErrParam = (Error | null | undefined);
type WriteCallback = (e?: ErrParam) => void;

//********************************************************************************************
class ResultProvider extends Writable
{
    constructor()
    {
        super({objectMode: true});
    }

    _write(chunk: any, encoding: BufferEncoding, callback: WriteCallback): void
    {
        process.stdout.write(String(chunk) + DELIMITER);
        callback();
    }

    _final(): void
    {
        process.stdout.write("\n");
        this.emit("finish");
    }
}

//********************************************************************************************
export default ResultProvider
