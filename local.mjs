import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
const database=new DatabaseSync(':memory:')
database.exec(fs.readFileSync('drizzle/0000_rooms.sql','utf8'))
export const DB={prepare(sql){let q=database.prepare(sql);return {bind(...v){return {first:()=>q.get(...v),run:()=>({meta:q.run(...v)})}}}},batch(arr){return arr.map(q=>q.run())}}
