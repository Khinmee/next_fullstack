const mysql = require('mysql2')
export const mysqlPool = mysql.createPool({
    host: 'localhost',
    user: 'u6703330',
    password: '6703330',
    database: 'u6703330_csc350'
})