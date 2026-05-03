import express from 'express';
import cors from 'cors';

// ---- initialize firebase admin
// firebase admin has to be initialize once
import {initializeFirebase} from './services/fire.service.js';
initializeFirebase();

// -- controllers
import applicantRoute from './routes/applicant.route.js';
import interviewRoute from './routes/interview.route.js';
import templateRoute from './routes/template.route.js';
import analyticsRoute from './routes/analytics.route.js';

import generatorRoute from './routes/generator.route.js';



// --- setup express and route all controllers 
const app = express();
app.use(cors())
    .use(express.json())
    .use('/api/applicants', applicantRoute)
    .use('/api/templates', templateRoute)
    .use('/api/interviews', interviewRoute)
    .use('/api/generators', generatorRoute)
    .use('/api/analytics', analyticsRoute);



// --- start express
// must always default to process.env.PORT for external hosting and fall back to 8000 to local testing
const PORT = process.env.PORT || 8000;
app.listen(PORT, async () => {
     console.log(`Api listening on port ${PORT}`);
})
