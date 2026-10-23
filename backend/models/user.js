import { Model, DataTypes } from "sequelize";
import connection from "./db.js";
import bcrypt from "bcryptjs";

class User extends Model {}

User.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    username: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    }
  },
  {
    sequelize: connection
  }
);

async function hashPassword(user) {
  user.password = await bcrypt.hash(user.password, 10);
}

User.addHook("beforeCreate", hashPassword);

User.addHook("beforeUpdate", (user, { fields }) => {
  if (fields.includes("password")) {
    return hashPassword(user);
  }
});

export default User;