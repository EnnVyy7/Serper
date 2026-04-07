import Navbar from "../components/Layouts/Navbar";
import { createPost } from "../services/postData.service";

export const CreatePost = () => {
  const handleCreatePost = (e) => {
    e.preventDefault();

    // const rawImg = Array.from(e.target.attachments.files);
    // const imgArray = [];
    // rawImg.forEach((img) => {
    //   imgArray.push(img.name);
    // });

    const caption = e.target.caption.value;
    const imgArray = Array.from(e.target.attachments.files);
    const formData = new FormData();

    formData.append("caption", caption);
    imgArray.forEach((img) => {
      const index = imgArray.indexOf(img);
      formData.append(`attachments[${index}]`, img);
    });

    // const data = {
    //   caption: e.target.caption.value,
    //   // attachments: imgArray,
    //   attachments: Array.from(e.target.attachments.files),
    // };
    // console.log(data.attachments[0].);
    createPost(formData, (status, res) => {
      if (status) {
        console.log(res);

        window.location.href = "/myprofile";
      } else {
        console.log(res);
      }
    });
  };

  return (
    <>
      <Navbar></Navbar>

      <main className="mt-5">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-md-5">
              <div className="card">
                <div className="card-header d-flex align-items-center justify-content-between bg-transparent py-3">
                  <h5 className="mb-0">Create new post</h5>
                </div>
                <div className="card-body">
                  <form onSubmit={handleCreatePost}>
                    <div className="mb-2">
                      <label htmlFor="caption">Caption</label>
                      <textarea
                        className="form-control"
                        name="caption"
                        id="caption"
                        cols="30"
                        rows="3"
                      ></textarea>
                    </div>

                    <div className="mb-3">
                      <label htmlFor="attachments">Image(s)</label>
                      <input
                        type="file"
                        className="form-control"
                        id="attachments"
                        name="attachments"
                        multiple
                      />
                    </div>

                    <button type="submit" className="btn btn-primary w-100">
                      Share
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
