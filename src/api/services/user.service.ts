import axios from '../config/axios.config';

export const userService = {
  getUsers() {
    return axios.get('/admin/users');
  },
  lockUser(userId: string) {
    return axios.put(`/account/lock-user/${userId}`);
  },
  unlockUser(userId: string) {
    return axios.put(`/account/unlock-user/${userId}`);
  },
};
