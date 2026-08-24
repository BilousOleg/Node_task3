class Phone {
  static async getAll ({ limit, offset }) {
    const selectAllQuery = `
        SELECT *
        FROM phones
        ORDER BY id
        LIMIT ${limit} OFFSET ${offset}
      `;
    const foundPhones = await Phone.pool.query(selectAllQuery);
    return foundPhones.rows;
  }
  static async getCustomerPhones (customerId, { brand, startDate, endDate }) {
    const conditions = ['o.customer_id = $1'];
    const values = [customerId];

    if (brand) {
      values.push(brand);
      conditions.push(`p.brand = $${values.length}`);
    }

    if (startDate && endDate) {
      values.push(startDate, endDate);

      conditions.push(
        `o.created_at BETWEEN $${values.length - 1} AND $${values.length}`
      );
    }

    const selectCustomerPhonesQuery = `
      SELECT p.*
      FROM phones_to_orders AS ptoo
      INNER JOIN phones AS p
        ON p.id = ptoo.phone_id
      INNER JOIN orders AS o
        ON o.id = ptoo.order_id
      WHERE ${conditions.join(' AND ')}
    `;

    const result = await Phone.pool.query(selectCustomerPhonesQuery, values);

    return result.rows;
  }
}

module.exports = Phone;
