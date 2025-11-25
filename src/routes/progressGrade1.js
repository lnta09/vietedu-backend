const express = require('express');
const router = express.Router();
const { supabase } = require('../services/supabase');

// router.post('/', async (req, res) => {
//   const { name, metadata } = req.body; // metadata là object JSON
//   const { data, error } = await supabase
//     .from('profiles')
//     .insert([{ name, metadata }]);

//   if (error) return res.status(500).json({ error: error.message });
//   res.json(data);
// });

router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('progressGrade1')
    .select('*');

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase
    .from("progressGrade1")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return res.status(400).json({ error });
  res.json(data);
});

router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const progress = req.body;

  const { data, error } = await supabase
    .from("progressGrade1")
    .update(progress)
    .eq("id", id);

  if (error) return res.status(400).json({ error });
  res.json(data);
});

// router.delete('/:id', async (req, res) => {
//   const { id } = req.params;
//   const { data, error } = await supabase
//     .from('profiles')
//     .delete()
//     .eq('id', id);

//   if (error) return res.status(500).json({ error: error.message });
//   res.json({ message: 'Profile deleted', data });
// });

module.exports = router;
