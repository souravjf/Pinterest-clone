const mongoose = require('mongoose');
const plm = require('passport-local-mongoose');

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/pinterest");

const userSchema = mongoose.Schema({
  username: String,
  name: String,
  email: String,
  profileImage: String,
  contact: Number,
  boards: {
    type: Array,
    default: []
  },
  posts:[
    {
      type: mongoose.Schema.Types.ObjectId,
      ref:"post"
    }
]
});

// ✅ NODE 24+ COMPATIBILITY FIX: 
// If plm is an object, grab its .default function. Otherwise, use plm directly.
const passportPlugin = typeof plm === 'function' ? plm : plm.default;

// Pass the safe function to the plugin
userSchema.plugin(passportPlugin);

module.exports = mongoose.model("user", userSchema);