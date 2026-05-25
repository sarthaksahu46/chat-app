import {create} from 'zustand';


export const useUsersStore = create( (set) => ({
   users: [],
   updateUsers: (users) => set({ users: users }),
}));


// chat page

/*
import ChatUsers from '../_components/chatUsers';


const { updateUsers } = useUsersStore();


const getUserData = async () => {
           const res = await axios.get('http://localhost:8082/users',
                   {
                       withCredentials: true
                   })
           updateUsers(res.data);
       }
*/