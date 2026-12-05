import dbConnect from '../../../lib/mongodb';
import VoterList from '../../../models/voterList';

import { BOOTH_SETS } from '../../../lib/booths';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    await dbConnect();
    
    const name = String(req.query.name);
    const booth = req.query.booth;

    // Create query to search in both NameENG and Name (Tamil) fields
    let query = {
      $or: [
        { NameENG: name },
        { Name: name }
      ]
    };

    // Add booth filter if specified
    if (booth && booth !== 'all') {
      let boothNumbers;

      if (BOOTH_SETS[booth]) {
        // Ward ID from the shared PART-to-ADMK mapping
        boothNumbers = BOOTH_SETS[booth];
      } else if (booth.includes(',')) {
        // Comma-separated list
        boothNumbers = booth.split(',').map(Number);
      } else {
        // Single booth number
        boothNumbers = [parseInt(booth)];
      }

      query = {
        $and: [
          query,
          { Booth: { $in: boothNumbers } }
        ]
      };
    }

    const person = await VoterList.find(query);

    if (person && person.length > 0) {
      res.status(200).json(person);
    } else {
      res.status(404).json({ message: "Person not found." });
    }
  } catch (error) {
    console.error('Error retrieving person:', error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}