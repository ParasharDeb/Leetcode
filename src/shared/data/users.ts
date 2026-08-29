/**
 * The user directory. Leaderboard rankings and profiles are both derived from
 * this list, so a user's numbers never disagree between screens.
 */
export interface DirectoryUser {
  username: string;
  displayName: string;
  college: string;
  /** Academic year, e.g. Y3. */
  year: string;
  rating: number;
  peakRating: number;
  solvedEasy: number;
  solvedMedium: number;
  solvedHard: number;
  streakDays: number;
  longestStreak: number;
  joinedAt: string;
  /** Rating change from the most recent rated contest. */
  ratingDelta: number;
}

export const DIRECTORY: DirectoryUser[] = [
  { username: "rahul_22", displayName: "Rahul Barman", college: "IIIT Guwahati", year: "Y4", rating: 2045, peakRating: 2071, solvedEasy: 148, solvedMedium: 196, solvedHard: 68, streakDays: 23, longestStreak: 61, joinedAt: "2023-08-14", ratingDelta: 31 },
  { username: "ankit_d", displayName: "Ankit Das", college: "IIIT Guwahati", year: "Y4", rating: 1954, peakRating: 1988, solvedEasy: 141, solvedMedium: 182, solvedHard: 66, streakDays: 18, longestStreak: 44, joinedAt: "2023-08-21", ratingDelta: -12 },
  { username: "priya_code", displayName: "Priya Nair", college: "IIIT Guwahati", year: "Y3", rating: 1887, peakRating: 1901, solvedEasy: 132, solvedMedium: 170, solvedHard: 54, streakDays: 16, longestStreak: 39, joinedAt: "2023-09-02", ratingDelta: 24 },
  { username: "s_mehta", displayName: "Sanya Mehta", college: "IIIT Guwahati", year: "Y4", rating: 1846, peakRating: 1846, solvedEasy: 129, solvedMedium: 161, solvedHard: 48, streakDays: 9, longestStreak: 33, joinedAt: "2023-08-30", ratingDelta: 18 },
  { username: "nikhil_ops", displayName: "Nikhil Sharma", college: "IIIT Guwahati", year: "Y3", rating: 1812, peakRating: 1834, solvedEasy: 124, solvedMedium: 158, solvedHard: 41, streakDays: 31, longestStreak: 31, joinedAt: "2023-10-11", ratingDelta: -7 },
  { username: "aarav_k", displayName: "Aarav Kalita", college: "IIIT Guwahati", year: "Y2", rating: 1780, peakRating: 1780, solvedEasy: 121, solvedMedium: 149, solvedHard: 37, streakDays: 12, longestStreak: 27, joinedAt: "2024-01-08", ratingDelta: 42 },
  { username: "devika_r", displayName: "Devika Rao", college: "IIIT Guwahati", year: "Y3", rating: 1755, peakRating: 1791, solvedEasy: 118, solvedMedium: 142, solvedHard: 35, streakDays: 4, longestStreak: 29, joinedAt: "2023-09-19", ratingDelta: -21 },
  { username: "tanmay99", displayName: "Tanmay Bora", college: "IIIT Guwahati", year: "Y4", rating: 1731, peakRating: 1760, solvedEasy: 115, solvedMedium: 138, solvedHard: 33, streakDays: 7, longestStreak: 22, joinedAt: "2023-08-16", ratingDelta: 9 },
  { username: "ishita_b", displayName: "Ishita Baruah", college: "IIIT Guwahati", year: "Y2", rating: 1702, peakRating: 1702, solvedEasy: 112, solvedMedium: 131, solvedHard: 29, streakDays: 21, longestStreak: 24, joinedAt: "2024-01-22", ratingDelta: 27 },
  { username: "kunal_x", displayName: "Kunal Verma", college: "IIIT Guwahati", year: "Y3", rating: 1688, peakRating: 1714, solvedEasy: 109, solvedMedium: 127, solvedHard: 27, streakDays: 2, longestStreak: 19, joinedAt: "2023-09-27", ratingDelta: -14 },
  { username: "meera_dev", displayName: "Meera Deka", college: "IIIT Guwahati", year: "Y2", rating: 1654, peakRating: 1661, solvedEasy: 106, solvedMedium: 119, solvedHard: 24, streakDays: 11, longestStreak: 20, joinedAt: "2024-02-03", ratingDelta: 16 },
  { username: "rohit_kr", displayName: "Rohit Kumar", college: "IIIT Guwahati", year: "Y4", rating: 1631, peakRating: 1698, solvedEasy: 104, solvedMedium: 114, solvedHard: 22, streakDays: 5, longestStreak: 26, joinedAt: "2023-08-18", ratingDelta: -33 },
  { username: "sneha_p", displayName: "Sneha Phukan", college: "IIIT Guwahati", year: "Y3", rating: 1610, peakRating: 1610, solvedEasy: 101, solvedMedium: 108, solvedHard: 21, streakDays: 14, longestStreak: 18, joinedAt: "2023-11-05", ratingDelta: 22 },
  { username: "arjun_v", displayName: "Arjun Vaidya", college: "IIIT Guwahati", year: "Y2", rating: 1594, peakRating: 1602, solvedEasy: 98, solvedMedium: 104, solvedHard: 19, streakDays: 3, longestStreak: 15, joinedAt: "2024-02-17", ratingDelta: -6 },
  { username: "farhan_a", displayName: "Farhan Ahmed", college: "IIIT Guwahati", year: "Y3", rating: 1572, peakRating: 1588, solvedEasy: 96, solvedMedium: 99, solvedHard: 17, streakDays: 8, longestStreak: 17, joinedAt: "2023-10-24", ratingDelta: 11 },
  { username: "nidhi_s", displayName: "Nidhi Saikia", college: "IIIT Guwahati", year: "Y2", rating: 1558, peakRating: 1558, solvedEasy: 94, solvedMedium: 95, solvedHard: 15, streakDays: 19, longestStreak: 19, joinedAt: "2024-03-01", ratingDelta: 35 },
  { username: "vikram_t", displayName: "Vikram Thakur", college: "IIIT Guwahati", year: "Y4", rating: 1541, peakRating: 1620, solvedEasy: 92, solvedMedium: 91, solvedHard: 14, streakDays: 1, longestStreak: 23, joinedAt: "2023-08-25", ratingDelta: -28 },
  { username: "ayesha_n", displayName: "Ayesha Nath", college: "IIIT Guwahati", year: "Y3", rating: 1529, peakRating: 1534, solvedEasy: 90, solvedMedium: 88, solvedHard: 13, streakDays: 6, longestStreak: 16, joinedAt: "2023-11-19", ratingDelta: 8 },
  { username: "gaurav_m", displayName: "Gaurav Mishra", college: "IIIT Guwahati", year: "Y2", rating: 1516, peakRating: 1516, solvedEasy: 88, solvedMedium: 84, solvedHard: 12, streakDays: 10, longestStreak: 14, joinedAt: "2024-02-26", ratingDelta: 19 },
  { username: "pooja_j", displayName: "Pooja Jain", college: "IIIT Guwahati", year: "Y3", rating: 1508, peakRating: 1522, solvedEasy: 86, solvedMedium: 81, solvedHard: 11, streakDays: 0, longestStreak: 21, joinedAt: "2023-10-02", ratingDelta: -9 },
  { username: "siddharth_c", displayName: "Siddharth Chetia", college: "IIIT Guwahati", year: "Y4", rating: 1499, peakRating: 1571, solvedEasy: 85, solvedMedium: 78, solvedHard: 10, streakDays: 13, longestStreak: 25, joinedAt: "2023-08-29", ratingDelta: 4 },
  { username: "ritu_bh", displayName: "Ritu Bhattacharya", college: "IIIT Guwahati", year: "Y2", rating: 1493, peakRating: 1493, solvedEasy: 84, solvedMedium: 76, solvedHard: 9, streakDays: 17, longestStreak: 17, joinedAt: "2024-03-12", ratingDelta: 26 },
  { username: "aman_gg", displayName: "Aman Gogoi", college: "IIIT Guwahati", year: "Y3", rating: 1490, peakRating: 1512, solvedEasy: 83, solvedMedium: 74, solvedHard: 9, streakDays: 2, longestStreak: 12, joinedAt: "2023-12-06", ratingDelta: -15 },
  { username: "parashar_deb", displayName: "Parashar Deb", college: "IIIT Guwahati", year: "Y3", rating: 1487, peakRating: 1502, solvedEasy: 112, solvedMedium: 101, solvedHard: 32, streakDays: 14, longestStreak: 28, joinedAt: "2023-09-11", ratingDelta: 23 },
  { username: "harsh_ml", displayName: "Harsh Malhotra", college: "IIIT Guwahati", year: "Y2", rating: 1462, peakRating: 1462, solvedEasy: 79, solvedMedium: 68, solvedHard: 7, streakDays: 5, longestStreak: 11, joinedAt: "2024-04-02", ratingDelta: 12 },
  { username: "zoya_k", displayName: "Zoya Khan", college: "IIIT Guwahati", year: "Y1", rating: 1440, peakRating: 1440, solvedEasy: 74, solvedMedium: 61, solvedHard: 5, streakDays: 22, longestStreak: 22, joinedAt: "2025-08-04", ratingDelta: 48 },
  { username: "dhruv_s", displayName: "Dhruv Sen", college: "IIIT Guwahati", year: "Y1", rating: 1418, peakRating: 1418, solvedEasy: 68, solvedMedium: 52, solvedHard: 4, streakDays: 3, longestStreak: 9, joinedAt: "2025-08-11", ratingDelta: 21 },
  { username: "lekha_r", displayName: "Lekha Roy", college: "IIIT Guwahati", year: "Y1", rating: 1395, peakRating: 1401, solvedEasy: 61, solvedMedium: 44, solvedHard: 3, streakDays: 1, longestStreak: 7, joinedAt: "2025-08-19", ratingDelta: -5 },
  { username: "kaushik_nits", displayName: "Kaushik Sinha", college: "NIT Silchar", year: "Y4", rating: 2118, peakRating: 2140, solvedEasy: 155, solvedMedium: 208, solvedHard: 79, streakDays: 34, longestStreak: 71, joinedAt: "2023-08-09", ratingDelta: 17 },
  { username: "meghna_iitg", displayName: "Meghna Choudhury", college: "IIT Guwahati", year: "Y3", rating: 2077, peakRating: 2099, solvedEasy: 151, solvedMedium: 201, solvedHard: 72, streakDays: 27, longestStreak: 58, joinedAt: "2023-08-12", ratingDelta: -19 },
  { username: "raghav_tez", displayName: "Raghav Kalita", college: "Tezpur University", year: "Y4", rating: 1932, peakRating: 1955, solvedEasy: 138, solvedMedium: 177, solvedHard: 59, streakDays: 12, longestStreak: 40, joinedAt: "2023-09-05", ratingDelta: 25 },
  { username: "sara_nits", displayName: "Sara Iqbal", college: "NIT Silchar", year: "Y2", rating: 1798, peakRating: 1798, solvedEasy: 123, solvedMedium: 152, solvedHard: 39, streakDays: 20, longestStreak: 30, joinedAt: "2024-01-15", ratingDelta: 38 },
  { username: "yash_iitg", displayName: "Yash Agarwal", college: "IIT Guwahati", year: "Y2", rating: 1663, peakRating: 1671, solvedEasy: 107, solvedMedium: 122, solvedHard: 25, streakDays: 8, longestStreak: 21, joinedAt: "2024-02-09", ratingDelta: -11 },
  { username: "ira_tez", displayName: "Ira Dutta", college: "Tezpur University", year: "Y3", rating: 1544, peakRating: 1560, solvedEasy: 93, solvedMedium: 92, solvedHard: 14, streakDays: 15, longestStreak: 18, joinedAt: "2023-11-28", ratingDelta: 7 },
];

export function solvedTotal(user: DirectoryUser): number {
  return user.solvedEasy + user.solvedMedium + user.solvedHard;
}

export function findDirectoryUser(username: string): DirectoryUser | undefined {
  return DIRECTORY.find((user) => user.username === username);
}

export const COLLEGES: string[] = Array.from(
  new Set(DIRECTORY.map((user) => user.college)),
).sort();
