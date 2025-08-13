 const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const TodoModel = require('./models/Todo');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/test', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Get all todos
app.get('/get', (req, res) => {
  TodoModel.find()
    .then(result => res.json(result))
    .catch(err => res.status(500).json(err));
});

// Toggle 'complete' field
app.put('/update/:id', (req, res) => {
  const { id } = req.params;

  TodoModel.findById(id)
    .then(todo => {
      if (!todo) return res.status(404).json({ message: 'Todo not found' });

      todo.complete = !todo.complete; // Toggle
      return todo.save();
    })
    .then(updatedTodo => res.json(updatedTodo))
    .catch(err => res.status(500).json(err));
});

// Delete a todo
app.delete('/delete/:id', (req, res) => {
  const { id } = req.params;

  TodoModel.findByIdAndDelete(id)
    .then(result => res.json({ message: 'Deleted successfully' }))
    .catch(err => res.status(500).json(err));
});

// Add a new todo
app.post('/add', (req, res) => {
  const { task } = req.body;

  TodoModel.create({ task, complete: false })
    .then(result => res.json(result))
    .catch(err => res.status(500).json(err));
});

// Start server
app.listen(3001, () => {
  console.log('Server is running on http://localhost:3001');
});
