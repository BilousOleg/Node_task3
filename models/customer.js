class Customer {
  static async create ({ firstName, lastName, email, tel }) {
    // сформувати запит
    const insertQuery = `
        INSERT INTO customers (first_name, last_name, email, tel)
        VALUES ('${firstName}', '${lastName}', '${email}', '${tel}')
        RETURNING *
      `;
    const createdCustomer = await Customer.pool.query(insertQuery); // виконати його
    return createdCustomer.rows[0]; // повернути результат
  }
  static async getAll ({ limit, offset }) {
    const selectAllQuery = `
        SELECT *
        FROM customers
        ORDER BY id
        LIMIT ${limit} OFFSET ${offset}
      `;
    const foundCustomers = await Customer.pool.query(selectAllQuery);
    return foundCustomers.rows;
  }
  static async getById (id) {
    const selectQuery = `
        SELECT *
        FROM customers
        WHERE id = ${id}
      `;
    const foundCustomer = await Customer.pool.query(selectQuery);
    return foundCustomer.rows[0];
  }
  static async updateById (id, { firstName, lastName, email, tel }) {
    const updateQuery = `
        UPDATE customers
        SET first_name = $1, 
            last_name = $2, 
            email = $3, 
            tel = $4
        WHERE id = $5
        RETURNING *
      `;
    const updatedCustomer = await Customer.pool.query(updateQuery, [
      firstName,
      lastName,
      email,
      tel,
      id,
    ]);
    return updatedCustomer.rows[0];
  }
  static async deleteById (id) {
    const deleteQuery = `
        DELETE
        FROM customers
        WHERE id = $1
        RETURNING *
      `;
    const deletedCustomer = await Customer.pool.query(deleteQuery, [id]);
    return deletedCustomer.rows[0];
  }
}

module.exports = Customer;
