import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { managerErrors } from '../../../../utils/managerErrors'

const fetchMenuItems = async () => {
  const API_URL = import.meta.env.VITE_APP_API_URL
  try {
    const res = await axios.get(`${API_URL}/modules/me`)
    return res.data.data
  } catch (error) {
    // TODO: revisar esto
    // localStorage.removeItem('kt-auth-react-v');
    throw new Error(managerErrors(error));
  }
 
}

export const useMenuItems = () => {
  return useQuery({
    queryKey: ['menuItems'],
    queryFn: fetchMenuItems,
    staleTime: 1000 * 60 * 5,
  })
}
