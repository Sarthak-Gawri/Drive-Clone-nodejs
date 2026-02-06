const multer = require('multer')

// Store file in memory (for Supabase buffer upload)
const storage = multer.memoryStorage()

// Optional: add file size limit (10MB example)
const upload = multer({
  storage: storage
})

module.exports = upload
