class Customer {
  static #customerFields = {
    firstName: 'first_name',
    lastName: 'last_name',
    email: 'email',
    tel: 'tel',
  };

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

  static async updateById (id, data) {
    const fields = [];
    const values = [id];

    for (const [key, column] of Object.entries(Customer.#customerFields)) {
      // Перевірка тільки на undefined, тобто всі інші значення (null, etc.) пройдуть
      if (data[key] !== undefined) {
        values.push(data[key]);
        fields.push(`${column} = $${values.length}`);
      }
    }

    const updateQuery = `
      UPDATE customers
      SET ${fields.join(', ')}
      WHERE id = $1
      RETURNING *
    `;

    const updatedCustomer = await Customer.pool.query(updateQuery, values);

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
