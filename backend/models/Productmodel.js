import db from "../config/db.js";

const createProduct = async (
  name, brand, old_price, new_price,
  processor, storage, graphics,
  screen_size, touch_screen, battery, RAM, image
) => {

  const sql = `
    INSERT INTO products
    (name, brand, old_price, new_price, processor, storage, graphics,
     screen_size, touch_screen, battery, ram, image)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?)
  `;

  const [result] = await db.execute(sql, [
    name, brand, old_price, new_price,
    processor, storage, graphics,
    screen_size, touch_screen, battery, RAM, image
  ]);

  return result;
};

const getProducts = async () => {
  const [rows] = await db.execute("SELECT * FROM products");
  return rows;
};

export default { createProduct, getProducts };