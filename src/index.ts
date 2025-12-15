// src/index.ts

import express, { Request, Response } from 'express';
import { sum } from './utils'; // utils dosyasından sum fonksiyonunu import edeceğiz

const app = express();
const PORT = 3000;
const HOST = '127.0.0.1'; 

// Middleware
app.use(express.json());

// 1. Karşılama Mesajı (GET /)
app.get('/', (req: Request, res: Response) => {
    res.status(200).send({ 
        message: 'Hoş geldiniz! Toplama API Servisi çalışıyor.' 
    });
});

// 2. Toplama Endpointi (POST /sumAllOfTheWorld)
app.post('/sumAllOfTheWorld', (req: Request, res: Response) => {
    const { first, second } = req.body;

    if (typeof first !== 'number' || typeof second !== 'number') {
        return res.status(400).send({ 
            error: 'Lütfen body içerisinde "first" ve "second" anahtarlarıyla geçerli sayı değerleri gönderin.' 
        });
    }

    const result = sum(first, second);
    
    res.status(200).send({ 
        first, 
        second, 
        sum: result,
        message: 'İşte dünyanın toplamı!'
    });
});

// Sunucuyu Başlatma
app.listen(PORT, HOST, () => {
    console.log(`Sunucu http://${HOST}:${PORT} adresinde çalışıyor...`);
});