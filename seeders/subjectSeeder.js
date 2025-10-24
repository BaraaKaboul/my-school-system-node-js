const Subject = require('../models/subject');

const seedSubject = async () => {
    const subjects = [
        { name: 'الرياضيات' },
        { name: 'العلوم' },
        { name: 'اللغة العربية' },
        { name: 'اللغة الإنجليزية' },
        { name: 'الفيزياء' },
        { name: 'الكيمياء' },
    ];

    await Subject.deleteMany();
    await Subject.insertMany(subjects);

    console.log('✅ Subjects seeded successfully');
};
module.exports = seedSubject;
