import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    skill: String,
    wants: String
});

const Skill = mongoose.model('Skill', skillSchema);

export default Skill;