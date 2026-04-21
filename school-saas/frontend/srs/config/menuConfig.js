const menuConfig = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: "📊",
    roles: ["admin", "teacher", "student"]
  },
  {
    name: "Students",
    path: "/students",
    icon: "👨‍🎓",
    roles: ["admin"]
  },
  {
    name: "Reports",
    icon: "📈",
    roles: ["admin"],
    children: [
      {
        name: "Fees Report",
        path: "/reports/fees"
      },
      {
        name: "Attendance",
        path: "/reports/attendance"
      }
    ]
  }
];

export default menuConfig;