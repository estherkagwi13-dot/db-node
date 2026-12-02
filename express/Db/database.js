//fs(file system)node's inbult module it reads,write,deletes file(no need for npm install)
import fs from 'fs'
//path(inbuilt)it builds paths safely
import path, { dirname } from 'path'
//built-in url module
import { fileURLToPath } from 'url'
/**
 * import.meta.url is the current file location(file:///c:/USER/project/db.js)
 * fileURLToPath()=>converts it to a normal path(c:\Users\USER\project\db.js)
 * _filename is the full path of the file
 */
const _filename=fileURLToPath(import.meta.url)

const _dirname=path.dirname(_filename)

const dbfilepath=path.join(_dirname, 'database.json')

const database=JSON.parse(fs.readFileSync(dbfilepath,'utf-8'))

export default database