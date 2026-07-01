const Hospital = require('../models/Hospital');
const GovernmentScheme = require('../models/GovernmentScheme');
const HealthReport = require('../models/HealthReport');
const Appointment = require('../models/Appointment');
const MedicineReminder = require('../models/MedicineReminder');
const EmergencyContact = require('../models/EmergencyContact');
const Notification = require('../models/Notification');

const getHospitals = async (req, res, next) => {
  try {
    const hospitals = await Hospital.find().sort({ rating: -1 }).limit(20);
    res.json({ hospitals });
  } catch (error) {
    next(error);
  }
};

const getGovernmentSchemes = async (req, res, next) => {
  try {
    const schemes = await GovernmentScheme.find().limit(30);
    res.json({ schemes });
  } catch (error) {
    next(error);
  }
};

const getHealthReports = async (req, res, next) => {
  try {
    const reports = await HealthReport.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json({ reports });
  } catch (error) {
    next(error);
  }
};

const getAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({ user: req.user.id }).sort({ date: 1 });
    res.json({ appointments });
  } catch (error) {
    next(error);
  }
};

const createAppointment = async (req, res, next) => {
  try {
    const { provider, specialization, date, reason, notes } = req.body;
    const appointment = await Appointment.create({
      user: req.user.id,
      provider,
      specialization,
      date,
      reason,
      notes,
    });

    await Notification.create({
      user: req.user.id,
      title: 'Appointment Scheduled',
      message: `Your appointment with ${provider} has been scheduled for ${new Date(date).toLocaleString()}.`,
      type: 'appointment',
      metadata: { appointmentId: appointment._id },
    });

    res.status(201).json({ appointment });
  } catch (error) {
    next(error);
  }
};

const updateAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const appointment = await Appointment.findOneAndUpdate(
      { _id: id, user: req.user.id },
      req.body,
      { new: true }
    );
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
    res.json({ appointment });
  } catch (error) {
    next(error);
  }
};

const deleteAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Appointment.findOneAndDelete({ _id: id, user: req.user.id });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

const getMedicineReminders = async (req, res, next) => {
  try {
    const reminders = await MedicineReminder.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json({ reminders });
  } catch (error) {
    next(error);
  }
};

const createMedicineReminder = async (req, res, next) => {
  try {
    const { medicineName, dosage, frequency, schedule, notes } = req.body;
    const reminder = await MedicineReminder.create({
      user: req.user.id,
      medicineName,
      dosage,
      frequency,
      schedule,
      notes,
    });

    await Notification.create({
      user: req.user.id,
      title: 'Medicine Reminder Created',
      message: `Reminder for ${medicineName} has been added.`,
      type: 'medicine',
      metadata: { reminderId: reminder._id },
    });

    res.status(201).json({ reminder });
  } catch (error) {
    next(error);
  }
};

const updateMedicineReminder = async (req, res, next) => {
  try {
    const { id } = req.params;
    const reminder = await MedicineReminder.findOneAndUpdate(
      { _id: id, user: req.user.id },
      req.body,
      { new: true }
    );
    if (!reminder) return res.status(404).json({ message: 'Reminder not found' });
    res.json({ reminder });
  } catch (error) {
    next(error);
  }
};

const deleteMedicineReminder = async (req, res, next) => {
  try {
    const { id } = req.params;
    await MedicineReminder.findOneAndDelete({ _id: id, user: req.user.id });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

const getEmergencyContacts = async (req, res, next) => {
  try {
    const contacts = await EmergencyContact.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json({ contacts });
  } catch (error) {
    next(error);
  }
};

const createEmergencyContact = async (req, res, next) => {
  try {
    const { name, relationship, phone, address, notes } = req.body;
    const contact = await EmergencyContact.create({
      user: req.user.id,
      name,
      relationship,
      phone,
      address,
      notes,
    });
    res.status(201).json({ contact });
  } catch (error) {
    next(error);
  }
};

const updateEmergencyContact = async (req, res, next) => {
  try {
    const { id } = req.params;
    const contact = await EmergencyContact.findOneAndUpdate(
      { _id: id, user: req.user.id },
      req.body,
      { new: true }
    );
    if (!contact) return res.status(404).json({ message: 'Contact not found' });
    res.json({ contact });
  } catch (error) {
    next(error);
  }
};

const deleteEmergencyContact = async (req, res, next) => {
  try {
    const { id } = req.params;
    await EmergencyContact.findOneAndDelete({ _id: id, user: req.user.id });
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

const getNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json({ notifications });
  } catch (error) {
    next(error);
  }
};

const markNotificationRead = async (req, res, next) => {
  try {
    const { id } = req.params;
    const notification = await Notification.findOneAndUpdate(
      { _id: id, user: req.user.id },
      { read: true },
      { new: true }
    );
    if (!notification) return res.status(404).json({ message: 'Notification not found' });
    res.json({ notification });
  } catch (error) {
    next(error);
  }
};

module.exports = {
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
};
