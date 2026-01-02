const db = require("../db");

exports.addRecord = async (req, res) => {
  const {
    bank_account_number,
    value_date,
    transaction_type,
    amount,
    additional_description,
    bank_ref_number,
  } = req.body;

  // Validate required fields
  if (
    !bank_account_number ||
    !value_date ||
    !transaction_type ||
    amount === undefined ||
    !additional_description ||
    !bank_ref_number
  ) {
    return res
      .status(400)
      .json({
        error:
          "Missing required fields: bank_account_number, value_date, transaction_type, amount, additional_description, bank_ref_number",
      });
  }

  if (transaction_type !== "Credit" && transaction_type !== "Debit") {
    return res
      .status(400)
      .json({ error: "transaction_type must be 'Credit' or 'Debit'" });
  }

  try {
    // Check for duplicates
    // We check if a record exists where ALL fields match (exact match for required fields)
    const duplicateCheckQuery = `
      SELECT 1 FROM rossari.mt940 
      WHERE bank_account_number = $1
      AND value_date = $2
      AND transaction_type = $3
      AND amount = $4
      AND additional_description = $5
      AND bank_ref_number = $6
    `;

    const duplicateCheck = await db.query(duplicateCheckQuery, [
      bank_account_number,
      value_date,
      transaction_type,
      amount,
      additional_description,
      bank_ref_number,
    ]);

    if (duplicateCheck.rows.length > 0) {
      return res
        .status(409)
        .json({ error: "Duplicate record exists with the exact same fields." });
    }

    // Insert Record
    const insertQuery = `
      INSERT INTO rossari.mt940 (
        bank_account_number,
        value_date,
        transaction_type,
        amount,
        additional_description,
        bank_ref_number
      ) VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id
    `;

    const result = await db.query(insertQuery, [
      bank_account_number,
      value_date,
      transaction_type,
      amount,
      additional_description,
      bank_ref_number,
    ]);

    res
      .status(201)
      .json({ message: "Record added successfully", id: result.rows[0].id });
  } catch (err) {
    console.error("MT940 Add Error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

exports.updateRecord = async (req, res) => {
  const { id } = req.params;
  const {
    bank_account_number,
    value_date,
    transaction_type,
    amount,
    additional_description,
    bank_ref_number,
  } = req.body;

  if (!id) return res.status(400).json({ error: "Record ID is required" });

  try {
    const updateQuery = `
      UPDATE rossari.mt940 SET
        bank_account_number = COALESCE($1, bank_account_number),
        value_date = COALESCE($2, value_date),
        transaction_type = COALESCE($3, transaction_type),
        amount = COALESCE($4, amount),
        additional_description = COALESCE($5, additional_description),
        bank_ref_number = COALESCE($6, bank_ref_number)
      WHERE id = $7
      RETURNING *
    `;

    const result = await db.query(updateQuery, [
      bank_account_number,
      value_date,
      transaction_type,
      amount,
      additional_description,
      bank_ref_number,
      id,
    ]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Record not found" });
    }

    res.json({
      message: "Record updated successfully",
      record: result.rows[0],
    });
  } catch (err) {
    console.error("MT940 Update Error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};
