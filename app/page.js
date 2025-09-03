
import '@/app/globals.css';
import ChatArea from '@/pages/ChatArea';
import ChatUsers from '@/pages/ChatUsers';
import Left from "@/pages/Left";
import Right from "@/pages/Right";

export default function Home() {
  return (
   <div className="flex flex-row border border-red-400 ">
    <ChatUsers />
    <ChatArea />
   {/* <Left />
   <Right /> */}
   </div>
  );
}
