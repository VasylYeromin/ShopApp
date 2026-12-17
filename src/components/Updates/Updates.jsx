
import {useState} from "react";
import Users from "../Users/Users";

const uiUpdates = [
    {
        id: 1,
        title: "New Gradient Buttons",
        description: "Buttons now use smooth gradients and soft shadows.",
        type: "design",
        isNew: true,
    },
    {
        id: 2,
        title: "Improved Card Layout",
        description: "Cards have better spacing and hover animation.",
        type: "layout",
        isNew: false,
    },
    {
        id: 3,
        title: "Typography Refresh",
        description: "Better font sizes and readable hierarchy.",
        type: "text",
        isNew: false,
    },
]

const Updates = () => {

    const [darkMode, setDarkMode] = useState(true);


    return (
        <div>


            <h1 className='text-4xl font-bold text-center mb-8'>
                All Interface Updates
            </h1>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>

                {uiUpdates.map((item) => (
                    <div key={item.id} className={`p-6 rounded-2xl shadow-lg transform hover:scale-105 transition duration-300
                        ${darkMode ? "bg-slate-800" : "bg-white"}
                        ${item.type === "color" ? "border-4 border-sky-400" : item.type === "design"
                        ? "border-4 border-purple-400" : item.type === "layout"
                        ? "border-4 border-emerald-400" : "border-4 border-amber-400"
                    }
                    `}>

                        <h2 className='text-2xl font-bold flex items-center gap-3'>
                            {item.title}

                            <span className={`text-xs px-3 py-1 rounded-full font-bold ${item.isNew 
                                ? "bg-red-500 text-white" : "bg-gray-400 text-black"
                            }`}>
                                {item.isNew ? "NEW" : "OLD"}
                            </span>
                        </h2>

                        <p className='mt-5 text-lg text-orange-500'>{item.description}</p>

                        <p className='mt-6 italic text-sm'>
                            Type: {' '}
                            {item.type === 'design' ? 'Design' : item.type === 'layout' ? 'Layout' : item.type === 'color' ? 'Colors' : 'Text'}
                        </p>

                    </div>
                ))}

            </div>

            <Users />

        </div>
    )
}



export default Updates;