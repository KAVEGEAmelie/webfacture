// API Serverless pour la gestion des produits
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

export default async function handler(req, res) {
  const { method } = req;

  try {
    switch (method) {
      case 'GET':
        if (req.query.id) {
          const { rows } = await sql`SELECT * FROM produits WHERE id = ${req.query.id}`;
          return res.status(200).json(rows[0] || null);
        } else {
          const { rows } = await sql`SELECT * FROM produits ORDER BY designation`;
          return res.status(200).json(rows);
        }

      case 'POST':
        const { designation, prix_unitaire, unite, description } = req.body;
        const { rows } = await sql`
          INSERT INTO produits (designation, prix_unitaire, unite, description, created_at, updated_at)
          VALUES (${designation}, ${prix_unitaire}, ${unite}, ${description}, NOW(), NOW())
          RETURNING *
        `;
        return res.status(201).json(rows[0]);

      case 'PUT':
        const produitId = req.query.id;
        const updates = req.body;
        const { rows: updated } = await sql`
          UPDATE produits 
          SET designation = ${updates.designation}, 
              prix_unitaire = ${updates.prix_unitaire}, 
              unite = ${updates.unite}, 
              description = ${updates.description},
              updated_at = NOW()
          WHERE id = ${produitId}
          RETURNING *
        `;
        return res.status(200).json(updated[0]);

      case 'DELETE':
        await sql`DELETE FROM produits WHERE id = ${req.query.id}`;
        return res.status(200).json({ success: true });

      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
        return res.status(405).end(`Method ${method} Not Allowed`);
    }
  } catch (error) {
    console.error('Database error:', error);
    return res.status(500).json({ error: error.message });
  }
}
