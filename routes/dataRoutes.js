const express = require('express');
const {
  getHospitals,
  getGovernmentSchemes,
  getHealthReports,
  getAppointments,
  createAppointment,
  updateAppointment,
  deleteAppointment,
  getMedicineReminders,
  createMedicineReminder,
  updateMedicineReminder,
  deleteMedicineReminder,
  getEmergencyContacts,
  createEmergencyContact,
  updateEmergencyContact,
  deleteEmergencyContact,
  getNotifications,
  markNotificationRead,
} = require('../controllers/dataController');

const router = express.Router();

router.get('/hospitals', getHospitals);
router.get('/schemes', getGovernmentSchemes);
router.get('/reports', getHealthReports);

router.get('/appointments', getAppointments);
router.post('/appointments', createAppointment);
router.put('/appointments/:id', updateAppointment);
router.delete('/appointments/:id', deleteAppointment);

router.get('/reminders', getMedicineReminders);
router.post('/reminders', createMedicineReminder);
router.put('/reminders/:id', updateMedicineReminder);
router.delete('/reminders/:id', deleteMedicineReminder);

router.get('/contacts', getEmergencyContacts);
router.post('/contacts', createEmergencyContact);
router.put('/contacts/:id', updateEmergencyContact);
router.delete('/contacts/:id', deleteEmergencyContact);

router.get('/notifications', getNotifications);
router.put('/notifications/:id/read', markNotificationRead);

module.exports = router;
