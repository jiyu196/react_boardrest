import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import axios from "axios";

function Register(props) {
  const [form, setForm] = useState({
    title:'',
    content:'',
    writerEmail:''
  });
  const navigate = useNavigate();

  const handleChange = (event) => {
    const{name, value} = event.target;   // name, value를 받아서 event.target처리함
    // 기존 form에 있는 데이터를 복제하고 값 변경 후
    // setForm을 통해서 변경된 전체 데이터를 넣어줌
    setForm((prevForm) => ({
      ...prevForm, [name]: value
    }));
  }

  const handleSubmit = (event) => {
    event.preventDefault();  // 리액트에서는 form의 action으로 이동하지 않고
    // react-dom-router를 통해서 페이지를 이동하기 때문에 항상 써줘야함.

    // 데이터가 있는지 검사
    if(!form.title || !form.content || !form.writerEmail) {
      alert("모든 항목을 입력해 주세요");
      return;
    }

    axios
        .post('/boardrest/register', form)
        .then((res) => {
          console.log("받은 데이터: ", res.data);
        })
        .catch((error) => {
          console.log('error: ', error)
        });
    navigate('/');  // 글 등록 후, 루트인 list로 이동
  };

  return(
      <div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">title</label>
            <input type="text" className="form-control"
                   onChange={handleChange} value={form.title}
                   id="title" name="title" placeholder="Title"/>
          </div>

          <div class="form-group">
            <label for="content">content</label>
            <textarea class="form-control" id="content"
                      onChange={handleChange} value={form.content}
                      name="content" placeholder="Content"></textarea>
          </div>

          <div class="form-group">
            <label for="title">writer</label>
            <input type="text" class="form-control" id="writerEmail"
                   onChange={handleChange} value={form.writerEmail}
                   name="writerEmail" placeholder="Writer" />
          </div>

          <button type="submit" class="btn btn-primary">Submit</button>
        </form>
      </div>
  );
}

export default Register;