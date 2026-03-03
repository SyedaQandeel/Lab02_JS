// 1️⃣ Original User Data
let users = [
  { id: 1, username: "Ali", postsCount: 12, isOnline: true },
  { id: 2, username: "Fatima", postsCount: 5, isOnline: false },
  { id: 3, username: "Hamza", postsCount: 20, isOnline: true },
  { id: 4, username: "Ayesha", postsCount: 8, isOnline: true },
  { id: 5, username: "Usman", postsCount: 3, isOnline: false },
];

// 2️⃣ Filter Online Users
const onlineUsers = users.filter((user) => user.isOnline);

// 3️⃣ Format User Profiles
const formattedUsers = onlineUsers.map(
  ({ username, postsCount }) => `User ${username} has ${postsCount} posts.`,
);

console.log("Online Users:");
console.log(formattedUsers);

// 4️⃣ Async Function to Add Guest User
const addGuestUser = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  users = [
    ...users,
    { id: 6, username: "Guest User", postsCount: 0, isOnline: false },
  ];

  return users;
};

// 5️⃣ Execute and Log Total Users
addGuestUser().then((updatedUsers) => {
  const totalUsers = updatedUsers?.length ?? 0;
  console.log(`Total Users After Update: ${totalUsers}`);
});
