import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true,
  }
}, {
  timestamps: true
});
const User = mongoose.model("User", userSchema);
export const User;


// mongoDb      | mysql
// schemaless | schema based
// database is a collection of collection | collection of tables 
// collection is documents and field  | tables consist of rows and columns 