const express = require ('express');
const router = express.Router();
const siswaControllers = require ('../controllers/siswaControllers');

router.post ('/', siswaControllers.createSiswa);
router.get ('/', siswaControllers.readAllSiswa);
router.get ('/:id', siswaControllers.readSiswaByKode);
router.put ('/:id', siswaControllers.updateSiswa);
router.delete ('/:id', siswaControllers.deleteSiswa);

module.exports = router;
