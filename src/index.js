const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors({
  origin: 'http://localhost:8080'
}));

app.use(express.json());

const storyGrade0Routes = require('./routes/storyGrade0');
app.use('/storyGrade0', storyGrade0Routes);

const curriculumGrade0Routes = require('./routes/curriculumGrade0');
app.use('/curriculumGrade0', curriculumGrade0Routes);

const storyGrade1Routes = require('./routes/storyGrade1');
app.use('/storyGrade1', storyGrade1Routes);

const curriculumGrade1Routes = require('./routes/curriculumGrade1');
app.use('/curriculumGrade1', curriculumGrade1Routes);

const progressGrade0Routes = require('./routes/progressGrade0');
app.use('/progressGrade0', progressGrade0Routes);

const progressGrade1Routes = require('./routes/progressGrade1');
app.use('/progressGrade1', progressGrade1Routes);

app.listen(PORT, () => {
  console.log(`Server chạy tại http://localhost:${PORT}`);
});
