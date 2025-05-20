import { update } from '@react-spring/web';

const BASE_URL = 'http://localhost:5000/api';
// const BASE_URL = 'https://redlink.om/api/api';

const API_ENDPOINTS = {
  services: {
    add: `${BASE_URL}/services/add`,
  },
  feedback: {
    all: `${BASE_URL}/feedback/all`,
    add: `${BASE_URL}/feedback/add`,
    update: () => `${BASE_URL}/feedback/up/${id}`,
  },
};

export default API_ENDPOINTS;
