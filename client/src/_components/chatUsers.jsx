import React,{ useEffect }  from 'react'
import { useUsersStore } from '@/app/zustand/useUsersStore'
import { useChatReceiverStore } from '@/app/zustand/useChatReceiverStore';
import { useChatMsgsStore } from '@/app/zustand/useChatMsgsStore';
import axios from 'axios';
import { useAuthStore } from '@/app/zustand/useAuthStore';

const ChatUsers = () => {
	const { users } = useUsersStore();
	const { chatReceiver, updateChatReceiver } = useChatReceiverStore();
	const { chatMsgs, updateChatMsgs } = useChatMsgsStore();
	const { authName } = useAuthStore();

	const setChatReceiver = (user) => {
		updateChatReceiver(user.username);
	}

	useEffect(() => {
       const getMsgs = async () => {
		console.log('getting msgs-------------');
           const res = await axios.get(`${process.env.NEXT_PUBLIC_BE_HOST}:8080/msgs`,
               {
                   params: {
                       'sender': authName,
                       'receiver': chatReceiver
                   }
               },
               {
                   withCredentials: true
               });
           if (res.data.length !== 0) {
			console.log('msg hai');
			console.log(res.data);
               updateChatMsgs(res.data);
           } else {
			console.log('msg ni hai');
               updateChatMsgs([]);
           }
       }
       if(chatReceiver) {
           getMsgs();
       }
   }, [chatReceiver])


	return (
		<div>
			{users.map((user, index) => (
				<div onClick={() => setChatReceiver(user)}
					key={index} className='bg-blue-300 rounded-xl m-3 p-5'>
					{user.username}
				</div>
			))}
		</div>
	)
}

export default ChatUsers