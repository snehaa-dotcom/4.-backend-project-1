import axios from "axios";
import { useNavigate } from "react-router-dom";

const Createpost = () => {

    const navigate = useNavigate();

    const handlesubmit = async (e) => {

        e.preventDefault();

        const formData = new FormData(e.target);

        try {

            const res = await axios.post(
                "http://localhost:3000/create-post",
                formData
            );

            alert("Post is created!");

            navigate("/feed");

        } catch (error) {

            console.log(error);
            alert("Something went wrong!");

        }

    };

    return (

        <section className="create-post-section">

            <h1>Create Post</h1>

            <form onSubmit={handlesubmit}>

                <input
                    type="file"
                    name="image"
                    accept="image/*"
                    required
                />

                <input
                    type="text"
                    name="caption"
                    required
                />

                <button type="submit">
                    Submit
                </button>

            </form>

        </section>

    );
};

export default Createpost;