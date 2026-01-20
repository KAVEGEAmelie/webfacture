// API Serverless pour la gestion des clients
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

export default async function handler(req, res) {
  const { method } = req;

  try {
    switch (method) {
      case 'GET':
        if (req.query.id) {
          // Get client by ID
          const { rows } = await sql`SELECT * FROM clients WHERE id = ${req.query.id}`;
          return res.status(200).json(rows[0] || null);
        } else {
          // Get all clients
          const { rows } = await sql`SELECT * FROM clients ORDER BY nom`;
          return res.status(200).json(rows);
        }

      case 'POST':
        // Create new client
        const { nom, adresse, telephone, email, nif } = req.body;
        const { rows } = await sql`
          INSERT INTO clients (nom, adresse, telephone, email, nif, created_at, updated_at)
          VALUES (${nom}, ${adresse}, ${telephone}, ${email}, ${nif}, NOW(), NOW())
          RETURNING *
        `;
        return res.status(201).json(rows[0]);

      case 'PUT':
        // Update client
        const clientId = req.query.id;
        const updates = req.body;
        const { rows: updated } = await sql`
          UPDATE clients 
          SET nom = ${updates.nom}, 
              adresse = ${updates.adresse}, 
              telephone = ${updates.telephone}, 
              email = ${updates.email}, 
              nif = ${updates.nif},
              updated_at = NOW()
          WHERE id = ${clientId}
          RETURNING *
        `;
        return res.status(200).json(updated[0]);

      case 'DELETE':
        // Delete client
        await sql`DELETE FROM clients WHERE id = ${req.query.id}`;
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
