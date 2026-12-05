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

    console.log('Search parameters:', { name, booth }); // Debug log

    // Create query to search in both Father_HusbandENG and Father_Husband (Tamil) fields
    let query = {
      $or: [
        { Father_Husband: name },
        { Father_HusbandENG: name }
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

    console.log('MongoDB query:', JSON.stringify(query, null, 2)); // Debug log

    const person = await VoterList.find(query);
    
    console.log('Query result count:', person.length); // Debug log

    // Always return 200 with results, even if empty
    res.status(200).json(person);

  } catch (error) {
    console.error('Error retrieving person:', error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
}