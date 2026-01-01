// Images
import team3 from "assets/images/team-3.jpg";

const profilesListData = [
  {
    image: team3,
    name: "string",
    description: "Hi! I need more information..",
    action: {
      type: "internal",
      route: "/pages/profile/profile-overview",
      color: "info",
      label: "Reply",
    },
    user: {
      id: 0,
      full_name: "string",
      unique_id: "677cf8c4-9b37-4a4b-b000-2ee947357c3a",
      phone_number: "string",
      email: "user@example.com",
      email_verified: true,
      national_code: "string",
      status: 1,
      access_levels: {},
      user_type: "super_admin",
      department: 0,
      created_at: "2019-08-24T14:15:22Z",
      last_visit: "2019-08-24T14:15:22Z",
      total_time_spent: 0,
      is_staff: true,
      is_active: true,
      password: "string",
    },
  },
];

export default profilesListData;