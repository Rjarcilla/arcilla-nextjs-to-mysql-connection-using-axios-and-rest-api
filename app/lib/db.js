import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    host: 'localhost', 
    user: 'root',      
    password: '',
    database: 'database_arr',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

export async function query(sql, values) {
    try {
        const [rows, fields] = await pool.execute(sql, values);
        return rows;
    } catch (error) {
        console.error('Database query error:', error);
        throw error;
    }
}