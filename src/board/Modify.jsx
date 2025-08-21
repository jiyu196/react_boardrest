import React, {useState, useEffect, useRef} from "react";
import axios from "axios";
import {useLocation, useNavigate} from "react-router-dom";

function Modify(props) {
  const [dto, setDto] = useState({
      bno: '', title:'',writer:'',  content:'', regDate:'', modDate:''}
  );
  // dto에 모르는 데이터가 있을 수 있으니까 지정해줬던거 삭제함.
  // change가 되니까 상관은 없긴하다고 하심
  const navigate = useNavigate();
  const location = useLocation();
  const initDto = useRef(null);
  // // 초기값을 null로 준거.useRef(use 레퍼런스 라는 훅으로

  const handleChange = (event) => {
    const{name, value} = event.target;   // name, value를 받아서 event.target처리함
    // 기존 form에 있는 데이터를 복제하고 값 변경 후
    // setForm을 통해서 변경된 전체 데이터를 넣어줌
    setDto((prevForm) => ({
      ...prevForm, [name]: value
    }));
  }

  const handleClick = (event) => {
    if(!dto.title || !dto.content) {
    // 두가지만 수정했으니까 title이랑 content만 확인하면됨
    alert("모든 항목을 입력해 주세요");
    return;
  }

    axios
        .post(`/boardrest/modify`, dto)
        .then((res) => {
          console.log("받은 데이터: ", res.data);

          navigate(`/read?bno=${dto.bno}`);
          // navigate(`/`)
        })
        .catch((error) => {
          console.log('error: ', error)
        });
      };
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);    // query값을 받는 변수
    console.log(location);
    console.log(queryParams.toString());  // 문자열로 변환
    const bno = queryParams.get('bno'); // 쿼리스트링에서 bno값 가지고 오는
    // 여기까지가 데이터 받아오는 과정

    axios.get(`boardrest/read?${queryParams.toString()}`)
        .then((res) => {  // res는 response로 들어오는 값이 res로 들어오는거
          console.log(res.data)  // 여기까지가 글받아지는거 확인하는
          console.log("data", res.data);// res : 리스폰스엔티티로 들어오는 값
          setDto(res.data);
          // Reset버튼을 위한 initDto
          if(initDto.current == null) {initDto.current = JSON.parse(JSON.stringify(res.data));}
        })
        .catch((error) => {
          console.log("error:", error);
        });
    // navigate(`/read?bno=${dto.bno}`); //  글 등록후 리스트로 이동
  }, []);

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
  };

  return(
      <div>
        {dto && (
            <div>
              <h1 className="my-3">Guestbook Modify Page</h1>
              <div className="form-group">
                <label htmlFor="bno">bno</label>
                <input type="text" className="form-control" id="bno" name="bno" placeholder="bno" value={dto.bno}
                       readOnly/>
              </div>

              <div className="form-group">
                <label htmlFor="title">title</label>
                <input type="text" className="form-control" id="title"
                       onChange={handleChange} name="title" placeholder="Title"
                       value={dto.title}/>
              </div>

              <div className="form-group">
                <label htmlFor="content">content</label>
                <textarea className="form-control" id="content"
                          onChange={handleChange}
                          name="content" placeholder="Content"
                          value={dto.content}
                          >{dto.content}</textarea>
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
                       value={formatDate(dto.regDate)}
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
        <button type="button" className="btn btn-primary"
                onClick={handleClick}
        >수정</button>
        <button type="button" className="btn btn-secondary"
                onClick={() => {
                  setDto(initDto.current);
                }}

        >다시쓰기</button>
      </div>
  );
}

export default Modify;