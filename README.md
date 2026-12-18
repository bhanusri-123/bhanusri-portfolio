# Bhanusri portfolio
React + Vite. Run `npm install` then `npm run dev`. Build with `npm run build`. Deploy to Vercel with Vite preset and dist output. Hash navigation works on static hosting. Edit src/data.js to add verified social links, screenshots, certificate URLs and photo (place photo.jpg in public and set photo to /photo.jpg). Footer PDF button opens the browser print dialog; select Save as PDF to export all sections. Phone and email are public when deployed. Verify project descriptions and academic details before publishing.

## Content corrections
Experience contains Aptpath only; 101GenAI is listed separately as training. Removed AWS and Palo Alto internships and their credentials. Review remaining courses against your certificates. Edit `profile.github`, `profile.linkedin`, `profile.phone`, `profile.email`, `profile.location` in src/data.js; both contact sections share these values. For each project, set `repo` to a verified GitHub URL or leave blank to hide the link. PDF export uses browser printing of the complete portfolio, not a direct PDF download. Test from Home, Work and About after installing dependencies. Build not verified here because npm registry is inaccessible.

Project filters: All Projects, Artificial Intelligence, Software Development, Machine Learning, Data Engineering. Print export always includes all projects.

Certificate viewer: put genuine JPG, PNG, WebP or PDF files in public/certificates/ and set the corresponding certificate object's url in src/data.js (for example /certificates/ibm.jpg). Empty URLs intentionally show no viewer link. Confirm all course names before publication.
