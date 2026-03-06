import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		description: z.string(),
		// Μετατρέπουμε την ημερομηνία σε αντικείμενο Date
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: z.string().optional(),
		// ΕΔΩ ΟΡΙΖΟΥΜΕ ΤΙΣ ΚΑΤΗΓΟΡΙΕΣ
		category: z.enum([
			'Neuroscience',      // Έρευνες για τον εγκέφαλο
			'NDE Studies',       // Μεταθανάτιες εμπειρίες
			'Quantum Physics',   // Κβαντική φυσική & συνείδηση
			'Meditation Data',   // Επιστήμη του διαλογισμού
			'Philosophy',        // Μεταφυσική θεωρία
		]),
		author: z.string().default('The Bridge Research Team'),
	}),
});

export const collections = { blog };
