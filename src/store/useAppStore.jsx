// Sample App Store
import { create } from "zustand";

const useAppStore = create(set => ({
  // HR "changes requested" payload (null when nothing is pending)
  // { hr: {name, role, sentAt, message}, items: [{ id, step, stepName, title, note, fixed }], timeline: [...] }
  changeRequest: null,
  setChangeRequest: value => set({ changeRequest: value }),
  markChangeFixed: id =>
    set(state =>
      state.changeRequest
        ? {
            changeRequest: {
              ...state.changeRequest,
              items: state.changeRequest.items.map(i =>
                i.id === id ? { ...i, fixed: true } : i
              ),
            },
          }
        : {}
    ),

  // ✅ Success Modal
  successModal: false,

  handleSuccessModal: value =>
    set({
      successModal: value,
    }),
  // ✅ create popup handle
  isCreateModalOpen: false,
  handleCreateModal: () =>
    set(state => ({ isCreateModalOpen: !state?.isCreateModalOpen })),

  //filter search
  filterSearch: "",
  handleFilterSearch: value => set(() => ({ filterSearch: value })),

  //objects handling
  resObj: {},
  getResObj: value => set(() => ({ resObj: value })),

  //filterApply
  queryFilter: "&appUserType=admin-user",
  filterObj: {},
  getFilterObj: value => {
    const userTypeQuery = `appUserType=${value?.userType || "admin-user"}`;

    const conCatqueryFilter = [
      userTypeQuery,
      value?.selectOption && value?.searchInput
        ? `${value.selectOption}=${value.searchInput}`
        : "",
      value?.fromDate && value?.toDate
        ? `fromDate=${value.fromDate}&toDate=${value?.toDate}`
        : "",
      value?.status ? `status=${value.status}` : "",
      value?.state ? `state=${value.state}` : "",
    ]
      .filter(Boolean)
      .join("&");

    const finalQuery = conCatqueryFilter ? `&${conCatqueryFilter}` : "";
    set(() => ({ queryFilter: finalQuery, filterObj: value }));
  },

  // ✅ Global state variables
  token: localStorage.getItem("token") || null,
  user: null,
  sidebarOpen: true,

  // ✅ Actions to update state
  setToken: token => {
    localStorage.setItem("token", token);
    set({ token });
  },

  clearToken: () => {
    localStorage.removeItem("token");
    set({ token: null });
  },

  setUser: user => set({ user }),
  toggleSidebar: () => set(state => ({ sidebarOpen: !state.sidebarOpen })),
  // Add caseObj state
  caseObj: null,

  // Setter for caseObj
  setCaseObj: obj => set(() => ({ caseObj: obj })),

  sessionExpired: false,
  setSessionExpired: state => set({ sessionExpired: state }),
}));

export default useAppStore;
