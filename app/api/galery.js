import fs from "fs"
import path from "path"
import { file } from "zod";


const handler = (req, res) => {
    const dir = path.join(process.cwd("public","Banner"));
    const files = fs.readdirSync(dir);



    const banner = files.map(file `/Banner/${File}`)
    req.status(200).json(banner)

}
export default handler