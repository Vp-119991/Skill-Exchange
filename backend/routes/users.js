// import express from 'express';
// import User from '../models/user.js';

// const router = express.Router();

// // GET ALL USERS
// router.get('/', async (req, res) => {
//     const users = await User.find();
//     res.json(users);
// });

// // ADD SKILL (IMPORTANT FIX)
// router.post('/', async (req, res) => {
//     try {
//         console.log("DATA RECEIVED:", req.body); // 🔥 DEBUG

//         const newUser = new User(req.body);
//         await newUser.save();

//         res.json(newUser);

//     } catch (err) {
//         console.log(err);
//         res.status(500).json({ message: "Error saving data" });
//     }
// });

// // DELETE
// router.delete('/:id', async (req, res) => {
//     await User.findByIdAndDelete(req.params.id);
//     res.json({ message: "Deleted" });
// });

// export default router;
import express from 'express';
import Skill from '../models/skill.js';

const router = express.Router();

// GET ALL SKILLS
router.get('/', async (req, res) => {
    const skills = await Skill.find();
    res.json(skills);
});

// ADD SKILL
router.post('/', async (req, res) => {
    try {
        const newSkill = new Skill(req.body);
        await newSkill.save();
        res.json(newSkill);
    } catch (err) {
        res.status(500).json({ message: "Error" });
    }
});

// DELETE
router.delete('/:id', async (req, res) => {
    await Skill.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

export default router;
