const express = require('express');
const mysql = require('mysql2'); 
const bcrypt = require('bcryptjs');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const dbPool = mysql.createPool({
    host: 'localhost',       
    port: 3306,              
    user: 'root',           
    password: 'your_mysql_password', 
    database: 'cinshop_db',  
    waitForConnections: true,
    connectionLimit: 10,     
    queueLimit: 0
});

dbPool.getConnection((err, connection) => {
    if (err) {
        console.error('MySQL Connection Failed:', err.message);
    } else {
        console.log('Successfully connected to MySQL Database!');
        connection.release(); }} );


app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;

    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    
    const query = 'INSERT INTO users (email, password_hash) VALUES (?, ?)';
    
    
    dbPool.query(query, [email, hashedPassword], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: 'Error saving credentials to MySQL' });
        }
        res.status(200).json({ message: 'User credentials securely saved to MySQL!' });
    });
});

app.listen(3000, () => console.log('Backend server active on port 3000'));
