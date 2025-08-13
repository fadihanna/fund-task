import express, { Request, Response } from 'express';
import bodyParser from 'body-parser';
import { processApplications } from './process';
import { Application } from './types';

const app = express();
app.use(bodyParser.json());

app.post('/process', (req: Request, res: Response) => {
  const applications: Application[] = req.body;

  const summary = processApplications(applications);
  res.json(summary);
});

const PORT = 3000;
app.listen(PORT, () => { });
