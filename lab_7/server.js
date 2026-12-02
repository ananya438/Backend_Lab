// express load karo
const express = require('express');
const app = express();

// JSON body padho
app.use(express.json());

// students ka data
let students = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@example.com', course: 'B.Tech CSE' },
  { id: 2, name: 'Priya Singh', email: 'priya@example.com', course: 'BCA' }
];

// agla naya id
let nextId = 3;

// validation check karo
function isValid(body) {
  const { name, email, course } = body || {};
  // teeno khali nahi
  return [name, email, course].every(v => typeof v === 'string' && v.trim() !== '');
}

// GET sab students
app.get('/students', (req, res) => {
  res.status(200).json(students);
});

// GET ek student
app.get('/students/:id', (req, res) => {
  // id se dhundo
  const student = students.find(s => s.id === Number(req.params.id));
  // nahi mila 404
  if (!student) return res.status(404).json({ error: 'Student not found' });
  res.status(200).json(student);
});

// POST naya student
app.post('/students', (req, res) => {
  // galat data 400
  if (!isValid(req.body)) {
    return res.status(400).json({ error: 'name, email and course are required' });
  }
  const { name, email, course } = req.body;
  // naya object banao
  const student = { id: nextId++, name, email, course };
  students.push(student);
  // bana diya 201
  res.status(201).json(student);
});

// PUT student update
app.put('/students/:id', (req, res) => {
  const student = students.find(s => s.id === Number(req.params.id));
  if (!student) return res.status(404).json({ error: 'Student not found' });
  if (!isValid(req.body)) {
    return res.status(400).json({ error: 'name, email and course are required' });
  }
  const { name, email, course } = req.body;
  // purana data badlo
  student.name = name;
  student.email = email;
  student.course = course;
  res.status(200).json(student);
});

// DELETE student hatao
app.delete('/students/:id', (req, res) => {
  // position dhundo
  const index = students.findIndex(s => s.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Student not found' });
  // array se nikalo
  const removed = students.splice(index, 1)[0];
  res.status(200).json({ message: 'Student deleted', student: removed });
});

// galat JSON handler
app.use((err, req, res, next) => {
  res.status(400).json({ error: 'Invalid JSON in request body' });
});

// server start karo
app.listen(3000, () => console.log('Server running on port 3000'));
