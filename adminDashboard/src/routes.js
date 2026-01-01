import Dashboard from "layouts/dashboard";
import Cartable from "layouts/cartable";
import CartableRequest from "layouts/cartable/request";
import Card from "layouts/card";
import Charts from "layouts/charts";
import Tables from "layouts/tables";
import Billing from "layouts/billing";
import VirtualReality from "layouts/virtual-reality";
import RTL from "layouts/rtl";
import Profile from "layouts/profile";
import SignIn from "layouts/authentication/sign-in";
import SignUp from "layouts/authentication/sign-up";
import SiteSetting from "layouts/site/setting";
import Services from "layouts/site/services";
import AddServices from "layouts/site/services/add";
import EditServices from "layouts/site/services/edit";
import Portfolios from "layouts/site/portfolios";
import Blogs from "layouts/site/blogs";
import Ads from "layouts/site/ads";
import Users from "layouts/usersManage/users";
import UsersSetting from "layouts/usersManage/setting";
import Ticets from "layouts/usersManage/ticets";
import Contacts from "layouts/usersManage/contacts";
import Brands from "layouts/usersManage/brands";
import Departments from "layouts/site/departments";
import AddDepartments from "layouts/site/departments/add";
import OverviewUser from "layouts/usersManage/users/profile";
import ContactMassage from "layouts/usersManage/contacts/contactMassage";
import TicetMassage from "layouts/usersManage/ticets/ticetMassage";
import CoreSetting from "layouts/core";
import ArgonBox from "components/ArgonBox";
import AddBlog from "layouts/site/blogs/add";
import EditBlog from "layouts/site/blogs/edit";

const routes = [
  {
    type: "route",
    name: "Dashboard",
    key: "dashboard",
    route: "/dashboard",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <Dashboard />,
    roles: ["admin", "super_admin", "employee", "department_manager", "project_manager"],
  },
  {
    type: "route",
    name: "پروفایل",
    key: "profile",
    route: "/profile",
    icon: <ArgonBox component="i" color="dark" fontSize="14px" className="ni ni-single-02" />,
    component: <Profile />,
    roles: ["admin", "super_admin", "employee", "department_manager", "project_manager"],
  },
  {
    type: "route",
    name: "کارتابل",
    key: "cartable",
    route: "/cartable",
    icon: <ArgonBox component="i" color="" fontSize="14px" className="ni ni-books" />,
    component: <Cartable />,
    roles: ["employee", "super_admin", "department_manager", "project_manager"],
  },
  {
    type: "link",
    name: "درخواست",
    key: "request",
    route: "/cartable/request/:id",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <CartableRequest />,
    roles: ["employee", "super_admin", "department_manager"],
  },
  {
    type: "route",
    name: "مدیریت کاربران",
    key: "users-manage",
    route: "/users-manage",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-user-run" />,
    component: <UsersSetting />,
    roles: ["admin", "super_admin"],
  },
  {
    type: "link",
    name: "کاربران",
    key: "users",
    route: "/users-manage/users",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-user-run" />,
    component: <Users />,
    roles: ["admin", "super_admin"],
  },
  {
    type: "link",
    name: "مدل کاربر",
    key: "overview-user",
    route: "/users-manage/users/:id",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-user-run" />,
    component: <OverviewUser />,
    roles: ["admin", "super_admin"],
  },
  {
    type: "link",
    name: "درخواست مشاوره ها",
    key: "contacts",
    route: "/users-manage/contacts",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-user-run" />,
    component: <Contacts />,
    roles: ["admin", "super_admin", "department_manager"],
  },
  {
    type: "link",
    name: "پیام درخواست مشاوره",
    key: "contactsMassage",
    route: "/users-manage/contacts/massage/:id",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-user-run" />,
    component: <ContactMassage />,
    roles: ["admin", "super_admin", "department_manager"],
  },
  {
    type: "link",
    name: "برند ها",
    key: "brands",
    route: "/users-manage/brands",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-user-run" />,
    component: <Brands />,
    roles: ["admin", "super_admin"],
  },
  {
    type: "link",
    name: "تیکت ها",
    key: "ticets",
    route: "/users-manage/ticets",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-user-run" />,
    component: <Ticets />,
    roles: ["admin", "super_admin", "department_manager"],
  },
  {
    type: "link",
    name: "پیام تیکت",
    key: "ticetMassage",
    route: "/users-manage/ticets/massage/:id",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-user-run" />,
    component: <TicetMassage />,
    roles: ["admin", "super_admin", "department_manager"],
  },
  {
    type: "route",
    name: "تنظیمات سایت",
    key: "siteSetting",
    route: "/siteSetting",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-world-2" />,
    component: <SiteSetting />,
    roles: ["admin", "super_admin", "department_manager"],
  },
  {
    type: "link",
    name: "خدمات",
    key: "services",
    route: "/siteSetting/services",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <Services />,
    roles: ["admin", "super_admin", "department_manager"],
  },
  {
    type: "link",
    name: "افزودن خدمات",
    key: "addservices",
    route: "/siteSetting/services/add",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <AddServices />,
    roles: ["admin", "super_admin"],
  },
  {
    type: "link",
    name: "ویرایش خدمات",
    key: "editservices",
    route: "/siteSetting/services/edit/:id",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <EditServices />,
    roles: ["admin", "super_admin"],
  },
  {
    type: "link",
    name: "نمونه کار ها",
    key: "ExamplesOfWorks",
    route: "/siteSetting/examplesofworks",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <Portfolios />,
    roles: ["admin", "super_admin", "department_manager"],
  },
  {
    type: "link",
    name: "تبلیغات ها",
    key: "ads",
    route: "/siteSetting/ads",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <Ads />,
    roles: ["admin", "super_admin"],
  },
  {
    type: "link",
    name: "دپارتمان ها",
    key: "departments",
    route: "/siteSetting/departments",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-world-2" />,
    component: <Departments />,
    roles: ["admin", "super_admin"],
  },
  {
    type: "link",
    name: "اضافه کردن دپارتمان",
    key: "addDepartments",
    route: "/siteSetting/departments/add",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-world-2" />,
    component: <AddDepartments />,
    roles: ["admin", "super_admin"],
  },
  {
    type: "link",
    name: "بلاگ ها",
    key: "blogs",
    route: "/siteSetting/blogs",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <Blogs />,
    roles: ["admin", "super_admin", "department_manager"],
  },
  {
    type: "link",
    name: "افزودن بلاگ",
    key: "blogs",
    route: "/siteSetting/blogs/add",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <AddBlog />,
    roles: ["admin", "super_admin", "department_manager"],
  },
  {
    type: "link",
    name: "ویرایش بلاگ",
    key: "blogs",
    route: "/siteSetting/blogs/edit/:id",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <EditBlog />,
    roles: ["admin", "super_admin", "department_manager"],
  },
  {
    type: "route",
    name: "core",
    key: "core",
    route: "/core",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <CoreSetting />,
    roles: ["super_admin"],
  },
  {
    type: "route",
    name: "پروژه ها",
    key: "projects2",
    route: "/projects2",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <Dashboard />,
    roles: ["project_manager", "admin", "super_admin"],
  },
  {
    type: "route",
    name: "گذارشات",
    key: "projects1",
    route: "/projects1",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <Dashboard />,
    roles: ["project_manager", "admin", "super_admin"],
  },
  {
    type: "route",
    name: "جلسات",
    key: "projects4",
    route: "/projects4",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <Dashboard />,
    roles: ["project_manager", "admin", "super_admin"],
  },
  {
    type: "link",
    name: "مقالات",
    key: "projects3",
    route: "/projects3",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <Dashboard />,
    roles: ["admin", "super_admin"],
  },
  {
    type: "link",
    name: "تیکت ها",
    key: "charts",
    route: "/charts",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <Charts />,
    roles: ["admin", "super_admin", "department_manager"],
  },
  {
    type: "route",
    name: "Charts1",
    key: "Charts1",
    route: "/Charts1",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <Charts />,
    roles: ["admin", "super_admin"],
  },
  {
    type: "route",
    name: "Card",
    key: "card",
    route: "/card",
    icon: <ArgonBox component="i" color="primary" fontSize="14px" className="ni ni-tv-2" />,
    component: <Card />,
    roles: ["admin", "super_admin"],
  },
  {
    type: "route",
    name: "Tables",
    key: "tables",
    route: "/tables",
    icon: (
      <ArgonBox component="i" color="warning" fontSize="14px" className="ni ni-calendar-grid-58" />
    ),
    component: <Tables />,
    roles: ["admin", "super_admin"],
  },
  {
    type: "route",
    name: "Billing",
    key: "billing",
    route: "/billing",
    icon: <ArgonBox component="i" color="success" fontSize="14px" className="ni ni-credit-card" />,
    component: <Billing />,
    roles: ["admin", "super_admin"],
  },
  {
    type: "route",
    name: "Virtual Reality",
    key: "virtual-reality",
    route: "/virtual-reality",
    icon: <ArgonBox component="i" color="info" fontSize="14px" className="ni ni-app" />,
    component: <VirtualReality />,
    roles: ["admin", "super_admin"],
  },
  {
    type: "route",
    name: "RTL",
    key: "rtl",
    route: "/rtl",
    icon: <ArgonBox component="i" color="error" fontSize="14px" className="ni ni-world-2" />,
    component: <RTL />,
    roles: ["admin", "super_admin"],
  },
  { type: "title", title: "Account Pages", key: "account-pages" },
  {
    type: "route",
    name: "Sign In",
    key: "sign-in",
    route: "/authentication/sign-in",

    icon: (
      <ArgonBox component="i" color="warning" fontSize="14px" className="ni ni-single-copy-04" />
    ),
    component: <SignIn />,
  },
  {
    type: "route",
    name: "Sign Up",
    key: "sign-up",
    route: "/authentication/sign-up",
    icon: <ArgonBox component="i" color="info" fontSize="14px" className="ni ni-collection" />,
    component: <SignUp />,
  },
];

export default routes;