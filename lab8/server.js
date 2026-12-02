// libraries load karo
const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
// JSON body padho
app.use(express.json());

// token ki chaabi
const SECRET = 'student_portal_secret_key';

// teen users, teen roles
let users = [
  { username: 'student1', password: 'student123', role: 'student' },
  { username: 'faculty1', password: 'faculty123', role: 'faculty' },
  { username: 'admin1', password: 'admin123', role: 'admin' }
];

// marks ka data
let marks = { student1: 72 };

// POST login karo
app.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  // dono chahiye 400
  if (!username || !password) {
    return res.status(400).json({ error: 'username and password are required' });
  }
  // user dhundo match
  const user = users.find(u => u.username === username && u.password === password);
  // galat login 401
  if (!user) return res.status(401).json({ error: 'Invalid username or password' });

  // token banao 1h
  const token = jwt.sign(
    { username: user.username, role: user.role },
    SECRET,
    { expiresIn: '1h' }
  );
  res.status(200).json({ message: 'Login successful', token });
});

// authentication: kaun ho
function authenticate(req, res, next) {
  // header se token
  const header = req.headers.authorization;
  // token nahi mila
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token missing' });
  }
  // Bearer hatao, token lo
  const token = header.split(' ')[1];
  try {
    // verify karke save
    req.user = jwt.verify(token, SECRET);
    // aage badho
    next();
  } catch (err) {
    // galat ya expired
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// authorization: kya allowed
function allowRoles(...allowedRoles) {
  return (req, res, next) => {
    // role list check
    if (!allowedRoles.includes(req.user.role)) {
      // allowed nahi 403
      return res.status(403).json({ error: 'Access denied for role: ' + req.user.role });
    }
    next();
  };
}

// GET dashboard, teeno roles
app.get(
  '/dashboard',
  authenticate,
  allowRoles('student', 'faculty', 'admin'),
  (req, res) => {
    const { username, role } = req.user;
    res.status(200).json({
      message: 'Welcome ' + username + ' to the ' + role + ' dashboard'
    });
  }
);

// GET profile, sab logged-in
app.get('/profile', authenticate, (req, res) => {
  res.status(200).json({ username: req.user.username, role: req.user.role });
});

// PUT marks, faculty/admin
app.put(
  '/marks/:studentId',
  authenticate,
  allowRoles('faculty', 'admin'),
  (req, res) => {
    const { studentId } = req.params;
    const { marks: newMarks } = req.body || {};
    // marks 0-100 check
    if (typeof newMarks !== 'number' || newMarks < 0 || newMarks > 100) {
      return res.status(400).json({ error: 'marks must be between 0 and 100' });
    }
    marks[studentId] = newMarks;
    res.status(200).json({ message: 'Marks updated', studentId, marks: newMarks });
  }
);

// DELETE user, sirf admin
app.delete(
  '/users/:username',
  authenticate,
  allowRoles('admin'),
  (req, res) => {
    const index = users.findIndex(u => u.username === req.params.username);
    if (index === -1) return res.status(404).json({ error: 'User not found' });
    // user hata do
    users.splice(index, 1);
    res.status(200).json({ message: 'User deleted', username: req.params.username });
  }
);

// galat JSON handler
app.use((err, req, res, next) => {
  res.status(400).json({ error: 'Invalid JSON in request body' });
});

// server start karo
app.listen(3000, () => console.log('Server running on port 3000'));