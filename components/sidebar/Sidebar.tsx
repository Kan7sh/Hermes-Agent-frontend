 "use client";

 import { useEffect, useState } from "react";
 import {cn} from "@/lib/utils";
 import {useDispatch,useSelector} from "react-redux";
 import { AppDispatch,RootState } from "@/store";
 import { usePathname,useRouter,useParams } from "next/navigation";
 import AccountButton from "../accounts/AccountButton";

 import {
    Menu,
    MessageSquare,
    Bug,
    PanelRightClose,
    Plus
 } from "lucide-react";

 import {MenuItem} from "./MenuItem";
 import {menuConfig,threadList} from "../chat/Constants";
import { getUserFromLocalStorage } from "@/helper/getUserData";


 export default function Sidebar(){
  const dispatch = useDispatch<AppDispatch>();
    const [menuOpen,setMenuOpen] = useState(true);
    const {threads} = useSelector((state:RootState)=>state.thread);

    const router = useRouter();
    const pathname = usePathname();
    const params = useParams();
    const activeThreadId = params?.threadId as string;

    const isActive = (href:string)=>pathname?.startsWith(href);


    const selectThread = (threadId: string) => {
  router.push(`/chat/${threadId}`);
};

const createNewThread = async () => {


if (userData?._id) {
  await createThread(userData?._id);
  dispatch(fetchThreads(userData?._id));
}

};

useEffect(() => {
  if (userData?._id) {
    dispatch(fetchThreads(userData?._id));
  }
}, [dispatch, userData?._id]);

    useEffect(()=>{

      const userData = getUserFromLocalStorage();

      if(!userData){
        window.location.href ="/login"
      }


    },[])

return (
  <div className="relative flex h-full">
    {/* SIDEBAR */}
    <aside
      className={cn(
        "flex flex-col border-r bg-[#fbfbfb] transition-all duration-300 ease-in-out",
        menuOpen
          ? "w-64 translate-x-0"
          : "w-0 -translate-x-full opacity-0"
      )}
    >
      <div className="flex h-full flex-col px-4 py-4 overflow-y-auto">
        <div className="flex items-center gap-3 mb-6 px-2 text-slate-800">
          <Menu
            size={20}
            className="cursor-pointer text-slate-500 hover:text-slate-800 transition"
            onClick={() => setMenuOpen(false)}
          />

          <div className="flex items-center gap-2">
            <div className="bg-red-600 rounded-full p-1 text-white flex items-center justify-center">
              <Bug size={14} />
            </div>

        <nav className="flex-1 space-y-5">
<div className="flex flex-col">
  <span className="px-3 mb-2 text-[11px] font-medium text-slate-400">
    Chat
  </span>

  <div className="space-y-[2px]">
    {/* New Chat Button */}
<button
  onClick={createNewThread}
  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm"
>
  <Plus size={16} className="text-slate-500 shrink-0" />
  <span className="truncate">New Chat</span>
</button>

{Array.isArray(threads) && threads.length === 0 ? (
  <div className="flex flex-col items-center justify-center py-4 text-slate-400">
    <span className="text-xs">No chats yet</span>
  </div>
) : (
  threads?.map((thread) => (
    <MenuItem
      key={thread.threadId}
      active={activeThreadId === thread.threadId}
      onClick={() => selectThread(thread?.threadId)}
      icon={<MessageSquare size={16} strokeWidth={2} />}
      label={thread.title || "New Conversation"}
    />
  ))
)}

{menuConfig.map((group, index) => (
  <div key={index} className="flex flex-col">
    <span className="px-3 mb-1 text-[11px] font-medium text-slate-400">
      {group.section}
    </span>

    <div className="space-y-[2px]">
      {group.items.map((item) => (
        <MenuItem
          key={item.href}
          active={isActive(item.href)}
          onClick={() => router.push(item.href)}
          icon={<item.icon size={16} strokeWidth={2} />}
          label={item.label}
        />
      ))}
    </div>
  </div>
))}
  </div>
</div>  
        </nav>
        <div className="mt-auto pt-4">
            <AccountButton/>
        </div>
          </div>
        </div>
      </div>
    </aside>
    {/* EXTERNAL TOGGLE BUTTON */}
{!menuOpen && (
  <div className="pt-3 pl-3 absolute z-10">
    <button
      onClick={() => setMenuOpen(true)}
      className="rounded-md p-2 text-slate-500 hover:bg-slate-200 cursor-pointer"
      title="Open Sidebar"
    >
      <PanelRightClose size={20} />
    </button>
  </div>
)}
  </div>
);
 }
