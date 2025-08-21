import React, {useEffect} from "react";
import axios from "axios";  // 서버에서 데이터만 가져올 때 사용하는 객체
import {useState} from "react";
import {useNavigate} from "react-router-dom";  // useNavigate - 경로를 이동할 때 사용하는 훅

function List(props) {
  const [list, setList] = useState(null);
  const navigate = useNavigate();

  // List 컴포넌트가 생성될 때 한번만 호출하도록 구성(useEffect)
  useEffect(() => {
  axios.get(`boardrest/list`) //  /(슬래쉬)를 통해서 경로설정.
      .then((res) => {  // res는 response로 들어오는 값이 res로 들어오는거
        setList(res.data);
      })
      .catch((error) => {
        console.log("error:", error);
      });
  }, []);

  return(
      <table className="table table-hover">
        <thead>
          <tr>
            <th>글번호</th>
            <th>제목</th>
            <th>작성자</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(list?.list) && list.list.map((dto) => {
            return <tr onClick={(event) => {
              navigate(`/read?bno=${dto.bno}`);
            }} className="clickpoint">
              <td>{dto.bno}</td>
              <td>{dto.title}</td>
              <td>{dto.writerName}</td>
            </tr>
          })}
        </tbody>
        <tfoot>
          <button type="button" className="btn btn-primary" onClick={() => {
            navigate("/register");
          }}>글등록</button>
        </tfoot>
      </table>
  );
}

export default List;