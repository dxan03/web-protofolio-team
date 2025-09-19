import { User } from "../models/model.user.js";
import express from "express";
import bcrypt from "bcryptjs";

const router = express.Router();


export const login = async (req, res) => {

    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).JSON({ message: "email dan password harus di isi !!" })

        }
        const [existing] = await db.user.findOne({
            email: email,
            password: password
        });


    } catch (err) {
        res.status(500).json({ message: "gagal login" })
    }
}


export const register = async (req, res) => {


    try {
        const { name, email, password, password2 } = req.body;
        if (!name || !email || !password || !password2) {
            return res.status(400).JSON({ message: "semua columes harus di isi!!!" })
        }

        if (password !== password2) {
            return res.status(400).JSON({ message: "password harus sama ya " })

        }

        const [existing] = await db.user.findOne({
            email: email
        });

        if (existing) {
            return res.status(400).JSON({ message: "email sudah terdaftar" })
        }
        // Hash password sebelum disimpan
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Buat user baru
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
        });

        await newUser.save();

        return res.status(201).json({ message: "Registrasi berhasil" });

    } catch (err) {

        console.error("Error register:", err);
        return res.status(500).json({ message: "Terjadi kesalahan server" });

    }



}
export default router;