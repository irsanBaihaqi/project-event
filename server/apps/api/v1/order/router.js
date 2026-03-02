const express = require('express');
const router = express.Router();
router.get('/orders', (req, res) => {
    res.status(200).json(
        {
            message: 'Halaman Orders'
        }
    )
})
module.exports = router;