import React, {useEffect, useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
// useLocation 은 주소창의 값을 가져올 떄 사용하는 hook
import dayjs from "dayjs";
import axios from "axios";

function Read(props) {
  const [dto, setDto] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();


  const formatDate = (dateString) => { // 날짜 집어넣으려고 함수 만듦
    if (!dateString) return '';

    const date = new Date(dateString);

    //유효한 날짜인지 확인
    if(isNaN(date.getTime())) return '';

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // 2자리 숫자인데 아니라면 0으로 채워라
    // 자바스크립트에서는 월은 0~11을 리턴하기 때문에 1을 더해야함
    //padStart는 두자리로 변경하는데 비어있는 곳을 두번째 파라미터(0)으로 채움
    const day = String(date.getDate()).padStart(2,'0');

    const hour = String(date.getDate()).padStart(2,'0');
    const min = String(date.getDate()).padStart(2,'0');

    return `${year}-${month}-${day} ${hour}:${min}`;
  }

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);    // query값을 받는 변수
    console.log(location);
    console.log(queryParams.toString());  // 문자열로 변환
    const bno = queryParams.get('bno'); // 쿼리스트링에서 bno값 가지고 오는
    // 여기까지가 데이터 받아오는 과정

    axios.get(`boardrest/read?${queryParams.toString()}`)
        .then((res) => {  // res는 response로 들어오는 값이 res로 들어오는거
          console.log(res.data)  // 여기까지가 글받아지는거 확인하는
          setDto(res.data);
        })
        .catch((error) => {
          console.log("error:", error);
        });
  }, []);

  const handleClickDelete = () => {
    const confirmed = window.confirm("삭제하시겠습니까?")
    if(!confirmed) return;  // confirmed가 아니면 return해라
    axios.post(`/boardrest/remove`, dto.bno, {
      headers: {
        'content-Type' : 'application/json'  // hearer에  json형태라는걸 알려주는
      }
    })
        .then((res) => {
          alert(res.data);

          // 삭제가 성공되면 리스트로 이동
          navigate('/')
        })
        .catch((error) => {
          console.log('error: ', error);
        });
  };

  return (
      <div>
        {dto && (
            <div>
              <h1 className="my-3">Guestbook Read Page</h1>
              <div className="form-group">
                <label htmlFor="bno">bno</label>
                <input type="text" className="form-control" id="bno" name="bno" placeholder="bno" value={dto.bno}
                       readOnly/>
              </div>

              <div className="form-group">
                <label htmlFor="title">title</label>
                <input type="text" className="form-control" id="title" name="title" placeholder="Title"
                       value={dto.title}
                       readOnly/>
              </div>

              <div className="form-group">
                <label htmlFor="content">content</label>
                <textarea className="form-control" id="content" name="content" placeholder="Content"
                          readOnly>{dto.content}</textarea>
              </div>

              <div className="form-group">
                <label htmlFor="writer">writer</label>
                <input type="text" className="form-control" id="writer" name="writer" placeholder="Writer"
                       value={dto.writerName}
                       readOnly/>
              </div>

              <div className="form-group">
                <label htmlFor="regDate">regDate</label>
                <input type="text" className="form-control" id="regDate" name="regDate" placeholder="regDate"
                       value={dayjs(dto.regDate).format('YYYY-MM-DD HH:mm')}
                       readOnly/>
              </div>

              <div className="form-group my-4">
                <label htmlFor="modDate">modDate</label>

                <input type="text" className="form-control" id="modDate" name="modDate" placeholder="modDate"
                       value={formatDate(dto.modDate)}
                       readOnly/>
              </div>
            </div>
        )}
        <button type="button" className="btn btn-primary" onClick={() => {
          navigate(`/modify?bno=${dto.bno}`);
        }}>수정</button>
        <button className="btn btn-secondary" onClick={() => {
          navigate(`/`);
        }}>리스트</button>
        <button className="btn btn-danger" onClick={handleClickDelete}>삭제</button>
      </div>
  );
}

export default Read;