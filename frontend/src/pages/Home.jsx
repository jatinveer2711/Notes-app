import axios from 'axios';
import React, { useEffect, useState } from 'react' ;
import { useNavigate } from 'react-router-dom';
import { FaEdit, FaTrash, FaSignOutAlt ,FaMoon,FaSun} from "react-icons/fa";


export default function Home() {
    const navigate = useNavigate()
    const [createcontent, setCreateContent] = useState({
        tittle: "",
        content: ""
    });
 

    // get content
    const [getContent, setGetContent] = useState([]);

    // update content
    const [editContent, setEditcontent] = useState({
        tittle: "",
        content: ""
    })
    // error
    const [error, setError] = useState("");

    // loading

    const [loading, setLoading] = useState(false);



    // update id
    const [editId, setEditId] = useState(null);

    // handle change 

    const handleChange = (e) => {
          const { name, value } = e.target;

    if (editId) {
        setEditcontent({ ...editContent, [name]: value });
    } else {
        setCreateContent({ ...createcontent, [name]: value });
    }
    }

    //  create content
    const create = async (e) => {
        e.preventDefault();
        try {
            const newContent = await axios.post('https://notes-app-3-backend.onrender.com/api/notes/create', createcontent, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }

            })
            if (newContent.status === 201) {
                alert("content created successfully")
                getAllcontent();
                setCreateContent({
                    tittle:"",
                    content :""
                })
            }
        } catch (error) {
            setError(error.response?.data?.message || "something went wrong"  )

        }
    }
    // get all content

    const getAllcontent = async () => {
        setLoading(true);
        setError("")
        try {
            const allContent = await axios.get('https://notes-app-3-backend.onrender.com/api/notes/get', {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })
            if (allContent.status === 200) {
                setGetContent(allContent.data.notes);
            };
        } catch (error) {
            setError("something went wrond while fetching content")
        } finally {
            setLoading(false);

        };
    };

    // update content

    const updateContent = async (e) => {
        e.preventDefault();
        const id = editId;
        try {
            if (!id) return;
            const updated = await axios.put(`https://notes-app-3-backend.onrender.com/api/notes/update/${id}`, editContent, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })
            if (updated.status === 200) {
                alert("content updated successfully");
                setEditId(null);
                getAllcontent();
                setEditcontent({
                    tittle: "",
                    content: ""
                })
            }
        } catch (error) {
               setError(error.response?.data?.message || "something went wrong"  )
        }

    };

    // delete content
    const deleteContent =  async (id)=>{
        try {
            const res = await axios.delete(`https://notes-app-3-backend.onrender.com/api/notes/delete/${id}`,{
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })
            getAllcontent();
            
        } catch (error) {
            console.log(error);
            
        }
    }

    // handle logout

    const handleLogout = ()=>{
        localStorage.removeItem("token");
        alert("logged out successfully")
        navigate('/login');
        
    }

    useEffect(() => {
        getAllcontent();

    }, [])



    return (
    
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-purple-100 dark:from-gray-900 dark:to-gray-800 p-6 transition-all">

    {/* Header */}
    <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold font-serif bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
            My Notes
        </h1>

        <div className="flex items-center gap-3">
            
            
            {/* Logout */}
            <button
                onClick={handleLogout}
                className="p-2 rounded-full bg-red-500 text-white shadow hover:bg-red-600 hover:scale-110 transition"
            >
                <FaSignOutAlt />
            </button>
        </div>
    </div>

    {/* Form */}
    <form
        onSubmit={editId ? updateContent : create}
        className="bg-white/70 dark:bg-gray-800 backdrop-blur-lg p-6 rounded-xl shadow-xl mb-10 space-y-4"
    >
        <input
            type="text"
            name="tittle"
            placeholder="Note title"
            value={editId ? editContent.tittle : createcontent.tittle}
            onChange={handleChange}
            className="w-full border text-white border-gray-300 dark:border-gray-600 bg-transparent p-3 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
            required
        />

        <textarea
            name="content"
            placeholder="Write your note..."
            value={editId ? editContent.content : createcontent.content}
            onChange={handleChange}
            className="w-full border text-white border-gray-300 dark:border-gray-600 bg-transparent p-3 rounded-lg h-28 focus:ring-2 focus:ring-purple-500 outline-none"
            required
        />

        <button
            type="submit"
            className={`w-full py-3 rounded-lg text-white font-semibold transition ${
                editId
                    ? "bg-green-500 hover:bg-green-600"
                    : "bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90"
            }`}
        >
            {editId ? "Update Note" : "Create Note"}
        </button>
    </form>

    {/* Loading / Error */}

    {loading && <p className="text-center text-gray-500 animate-pulse">Loading...</p>}
    {error && <p className="text-center text-red-500">{error}</p>}

    {/* Notes Grid */}

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.isArray(getContent) &&
            getContent.map((note) => (
                <div
                    key={note._id}
                    className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all"
                >
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                        {note.tittle}
                    </h2>

                    <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-4">
                        {note.content}
                    </p>

                    <div className="flex justify-between items-center">
                        <button
                            onClick={() => {
                                setEditId(note._id);
                                setEditcontent({
                                    tittle: note.tittle,
                                    content: note.content
                                });
                            }}
                            className="p-2 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 hover:scale-110 transition"
                        >
                            <FaEdit />
                        </button>

                        <button
                            onClick={() => {
                                if (window.confirm("Are you sure you want to delete this note?")) {
                                    deleteContent(note._id);
                                }
                            }}
                            className="p-2 rounded-full bg-red-100 dark:bg-red-900 text-red-600 hover:scale-110 transition"
                        >
                            <FaTrash />
                        </button>
                    </div>
                </div>
            ))}
    </div>
</div>

);

    
}
