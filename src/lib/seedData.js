import { createPatient } from './patientsApi';

export async function seedDemoData() {
  const hardcodedPatients = [
    { name: "Ramesh Kumar", age: 55, gender: "Male", village: "Gollapalli", riskLevel: "red", riskScore: 45, referralStatus: "pending", workerId: "demo-worker", answers: {} },
    { name: "Lakshmi Devi", age: 42, gender: "Female", village: "Mylaram", riskLevel: "yellow", riskScore: 28, referralStatus: "none", workerId: "demo-worker", answers: {} },
    { name: "Srinivas Rao", age: 61, gender: "Male", village: "Venkatapuram", riskLevel: "red", riskScore: 50, referralStatus: "pending", workerId: "demo-worker", answers: {} },
    { name: "Kavitha", age: 34, gender: "Female", village: "Ramagiri", riskLevel: "green", riskScore: 5, referralStatus: "none", workerId: "demo-worker", answers: {} },
    { name: "Murugan", age: 48, gender: "Male", village: "Kothapalli", riskLevel: "yellow", riskScore: 22, referralStatus: "none", workerId: "demo-worker", answers: {} },
    { name: "Sita Ram", age: 65, gender: "Male", village: "Gollapalli", riskLevel: "red", riskScore: 38, referralStatus: "pending", workerId: "demo-worker", answers: {} },
    { name: "Anand", age: 39, gender: "Male", village: "Mylaram", riskLevel: "green", riskScore: 8, referralStatus: "none", workerId: "demo-worker", answers: {} },
    { name: "Priya", age: 29, gender: "Female", village: "Venkatapuram", riskLevel: "green", riskScore: 2, referralStatus: "none", workerId: "demo-worker", answers: {} },
    { name: "Venkatesh", age: 52, gender: "Male", village: "Ramagiri", riskLevel: "yellow", riskScore: 18, referralStatus: "none", workerId: "demo-worker", answers: {} },
    { name: "Meenakshi", age: 45, gender: "Female", village: "Kothapalli", riskLevel: "yellow", riskScore: 15, referralStatus: "none", workerId: "demo-worker", answers: {} },
    { name: "Rajesh", age: 58, gender: "Male", village: "Gollapalli", riskLevel: "red", riskScore: 41, referralStatus: "pending", workerId: "demo-worker", answers: {} },
    { name: "Sujatha", age: 41, gender: "Female", village: "Mylaram", riskLevel: "green", riskScore: 6, referralStatus: "none", workerId: "demo-worker", answers: {} },
    { name: "Kiran", age: 33, gender: "Male", village: "Venkatapuram", riskLevel: "green", riskScore: 4, referralStatus: "none", workerId: "demo-worker", answers: {} },
    { name: "Anita", age: 50, gender: "Female", village: "Ramagiri", riskLevel: "yellow", riskScore: 26, referralStatus: "none", workerId: "demo-worker", answers: {} },
    { name: "Naresh", age: 62, gender: "Male", village: "Kothapalli", riskLevel: "red", riskScore: 48, referralStatus: "pending", workerId: "demo-worker", answers: {} }
  ];

  const promises = hardcodedPatients.map(patient => createPatient(patient));
  await Promise.all(promises);
}
