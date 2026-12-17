// import {useState} from "react";
// import Calendar from "react-calendar";
//
// const ReactCalendar = () => {
//
//     const [date, setDate] = useState(new Date());
//
//     return (
//             <div className="mt-5 mb-11 flex items-center justify-center bg-gradient-to-br from-indigo-200 to-blue-300 dark:from-slate-900 dark:to-slate-800">
//
//                 <details className="group rounded-3xl bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl shadow-2xl">
//
//                     <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-4 text-lg font-semibold text-slate-800 dark:text-slate-100">
//                         <span>📅 Open Calendar And Choose Date For Order</span>
//
//                         <span className="transition-transform duration-300 group-open:rotate-180">▼</span>
//                     </summary>
//
//                     <div className="h-px bg-slate-200/50 dark:bg-slate-700/50" />
//
//                     <div className="px-6 py-5">
//                         <Calendar
//                             value={date}
//                             onChange={setDate}
//                             className="!border-none !w-full" />
//
//                         <div className="mt-5 rounded-2xl bg-white/60 dark:bg-slate-800/60 px-4 py-3 text-center shadow-inner">
//                             <span className="text-sm text-slate-500 dark:text-slate-400">
//                                 Selected date
//                             </span>
//
//                             <div className="text-lg font-semibold text-indigo-600 dark:text-indigo-400">
//                                 {date.toLocaleDateString()}
//                             </div>
//                         </div>
//                     </div>
//                 </details>
//             </div>
//     )
// }
//
// export default ReactCalendar;