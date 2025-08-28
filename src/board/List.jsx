import React, {use, useEffect} from "react";
import axios from "axios";  // 서버에서 데이터만 가져올 때 사용하는 객체
import {useState} from "react";
import {useNavigate, useSearchParams} from "react-router-dom";  // useNavigate - 경로를 이동할 때 사용하는 훅

function List(props) {
  const [searchParams] = useSearchParams();
  const [data, setData] = useState(null);
  const [requestDto, setRequestDto] = useState({
    page: searchParams.get("page") || 1,
    size: searchParams.get("size") || 10,
    type: searchParams.get("type"),
    keyword: searchParams.get("keyword")
  })

  useEffect(() => {
    setRequestDto({
      page: searchParams.get("page") || 1,
      size: searchParams.get("size") || 10,
      type: searchParams.get("type"),
      keyword: searchParams.get("keyword")
    })
  }, [searchParams]);

  useEffect(() => {
    axios.get(`http://localhost:8080/boardrest/list?page=${requestDto.page}&size=${requestDto.size}&type=${requestDto.type}&keyword=${requestDto.keyword}`)
        .then(resp => setData(resp.data))
        .catch(err => console.log(err))
  }, [requestDto]);


  // const [list, setList] = useState(null);
  // const navigate = useNavigate();
  // const [page, setPage] = useState(1);
  // const [end, setEnd] = useState(1);
  // const [next, setNext] = useState(false);
  // const [prev, setPrev] = useState(false);
  // const [pageList, setPageList] = useState([]);
  // const [size, setSize] = useState(10);
  // const [start, setStart] = useState(1);
  // const [totalPage, setTotalPage] = useState(1);
  // const [searchOption, setSearchOption] = useState('');
  // const  [searchString, setSearchString] = useState("");

  // // List 컴포넌트가 생성될때 한번만 호출하도록구성
  // useEffect(()=>{
  //   //page=2&size=10&type=&keyword=
  //   axios.get(`boardrest/list?page=${page}&size=${size}&type=${searchOption}&keyword=${searchString}`)
  // .then((res) => {
  //     console.log(res.data);
  //     setList(res.data);
  //     setEnd(res.data.end);
  //     setNext(res.data.next);
  //     setPrev(res.data.prev);
  //     setSize(res.data.size);
  //     setStart(res.data.start);
  //     setTotalPage(res.data.totalPage);
  //     setPageList(res.data.pageList);
  //     console.log(res.data.pageList);
  //
  //   })
  //       .catch((error) => {
  //         console.log("error: ", error);
  //       });
  // }, [page]);
  // const handleClick = (e) => {
  //   const {name} = e.target;
  //   if (name == 'prev') {
  //     setPage(start - 1);
  //   }
  //   else if (name == 'next') {
  //     setPage(end+1);
  //   }
  //   else {
  //     console.log("handle click :", name);
  //     setPage(name);
  //   }
  // }
  // const handleChangeSelect = (e) => {
  //   setSearchOption(e.target.value);
  // }
  //
  // const handleChangeString = (e) => {
  //   setSearchString(e.target.value);
  // }
  //
  // const handleClickSearch = (e) => {
  //   // 버튼 눌렀을 때 호출
  //   setPage(1);
  // }

  return(
      <div>
      //   {/*<div>*/}
      //   {/*  <select value={searchOption} onChange={handleChangeSelect}>*/}
      //   {/*    <option value=''>-------------------</option>*/}
      //   {/*    <option value="t">제목</option>*/}
      //   {/*    <option value="c">내용</option>*/}
      //   {/*    <option value="w">작성자</option>*/}
      //   {/*    <option value="tc">제목+내용</option>*/}
      //   {/*    <option value="tcw">제목+내용+작성자</option>*/}
      //   {/*  </select>*/}
      //   {/*  <input type="text" value={searchString} onChange={handleChangeString}/>*/}
      //   {/*  <button type="button" onClick={handleClickSearch}>검색</button>*/}
      //   {/*</div>*/}
      {/*//   <table className="table table-hover">*/}
      {/*//     <thead>*/}
      {/*//     <tr>*/}
      {/*//       <th>글번호</th>*/}
      {/*//       <th>제목</th>*/}
      {/*//       <th>작성자</th>*/}
      {/*//     </tr>*/}
      {/*//     </thead>*/}
      {/*//     <tbody>*/}
      {/*//     /!*{Array.isArray(list?.list) && list.list.map((dto) => {*!/*/}
      {/*//     /!*  return <tr onClick={(event) => {*!/*/}
      {/*//     /!*    navigate(`/read?bno=${dto.bno}`);*!/*/}
      {/*//     /!*  }} className="clickpoint" key={dto.bno}>*!/*/}
      {/*//     /!*    <td>{dto.bno}</td>*!/*/}
      {/*//     /!*    <td>{dto.title}</td>*!/*/}
      {/*//     /!*    <td>{dto.writerName}</td>*!/*/}
      {/*//     /!*  </tr>*!/*/}
      {/*//     /!*})}*!/*/}
      {/*//     {data && }*/}
      {/*//     </tbody>*/}
      {/*//     <tfoot>*/}
      {/*//     <tr>*/}
      {/*//       <td colSpan="3">*/}
      {/*//         {prev && <button name="prev" onClick={handleClick}>prev</button>}*/}
      {/*//         {pageList.map(pageNo => {*/}
      {/*//           return <button name={pageNo} onClick={handleClick}>{pageNo}</button>*/}
      {/*//         })}*/}
      {/*//         {next && <button name="next" onClick={handleClick}>next</button>}*/}
      {/*//       </td>*/}
      {/*//     </tr>*/}
      {/*//     <tr>*/}
      {/*//       <td colSpan='3'>*/}
      {/*//         <button type="button" className="btn btn-primary" onClick={(event) => {*/}
      {/*//           navigate('/register');*/}
      {/*//         }}>글등록</button>*/}
      {/*//       </td>*/}
      {/*//     </tr>*/}
      {/*//     </tfoot>*/}
      {/*//   </table>*/}
      </div>
  );
}

export default List;

//   // const [list, setList] = useState([]);          // 글 목록
//   // const [page, setPage] = useState(1);           // 현재 페이지
//   // const [end, setEnd] = useState(1);             // 마지막 페이지 번호
//   // const [next, setNext] = useState(false);       // 다음 여부
//   // const [prev, setPrev] = useState(false);       // 이전 여부
//   // const [size, setSize] = useState(10);          // 페이지당 글 수
//   // const [start, setStart] = useState(1);         // 시작 페이지 번호
//   // const [totalPage, setTotalPage] = useState(1); // 전체 페이지 수
//   // const [pageList, setPageList] = useState([]);  // 페이지 번호 목록
//
//   const [list, setList] = useState([]);
//   const [page, setPage] = useState(1);
//   const [size, setSize] = useState(10);
//   const [start, setStart] = useState(1);
//   const [end, setEnd] = useState(1);
//   const [prev, setPrev] = useState(false);
//   const [next, setNext] = useState(false);
//   const [totalPage, setTotalPage] = useState(1);
//   const [pageList, setPageList] = useState([]);
//
//   // 검색 입력 상태
//   const [type, setType] = useState("");
//   const [keyword, setKeyword] = useState("");
//
//   // 실제 검색에 적용될 상태
//   const [searchParams, setSearchParams] = useState({ type: "", keyword: "" });
//
//   const navigate = useNavigate();
//
//   // 리스트 불러오기
//   useEffect(() => {
//     axios
//         .get("http://localhost:8080/boardrest/list", {
//           params: { page, size, ...searchParams },
//         })
//         .then((res) => {
//           const data = res.data;
//           setList(data.list);
//           setPage(data.page);
//           setStart(data.start);
//           setEnd(data.end);
//           setPrev(data.prev);
//           setNext(data.next);
//           setTotalPage(data.totalPage);
//           setPageList(data.pageList);
//         })
//         .catch((err) => console.log("err", err));
//   }, [page, size, searchParams]);
//
//   // 검색 실행
//   const handleSearch = (e) => {
//     e.preventDefault();
//     setPage(1); // 항상 1페이지부터 시작
//     setSearchParams({ type, keyword });
//   };
//
//   // 검색 초기화
//   const handleClear = () => {
//     setType("");
//     setKeyword("");
//     setPage(1);
//     setSearchParams({ type: "", keyword: "" });
//   };
//
//   return (
//       <div className="m-6 bg-white rounded-2xl shadow-md p-6 max-w-4xl mx-auto border border-gray-500">
//         <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
//           📋 게시판 목록
//         </h2>
//
//         {/* 검색 창*/}
//         <form
//             onSubmit={handleSearch}
//             className="flex items-center gap-2 mb-4 justify-center">
//           <select
//               value={type}
//               onChange={(e) => setType(e.target.value)}
//               className="form-select border rounded-lg px-2 py-1">
//             <option value="">------------</option>
//             <option value="t">제목</option>
//             <option value="c">내용</option>
//             <option value="w">작성자</option>
//             <option value="tc">제목 + 내용</option>
//             <option value="tcw">제목 + 내용 + 작성자</option>
//           </select>
//           <input type="text"
//                  value={keyword}
//                  onChange={(e) => setKeyword(e.target.value)}
//                  className="form-control border px-3 py-1 rounded-lg w-1/2"
//                  placeholder="검색어 입력"/>
//           <button type="submit"
//                   className="btn btn-outline-secondary border px-3 py-1 rounded-lg"> Search
//           </button>
//           <button type="button"
//                   onClick={handleClear}
//                   className="btn btn-outline-secondary border px-3 py-1 rounded-lg"> Clear
//           </button>
//         </form>
//
//         {/* 게시글 테이블 */}
//         <div className="overflow-x-auto">
//           <table className="w-full border-collapse rounded-lg overflow-hidden table-fixed">
//             <thead>
//             <tr className="bg-gray-100 text-gray-700 text-sm uppercase">
//               <th className="w-20 px-6 py-3 text-center border-b">글 번호</th>
//               <th className="w-[400px] px-6 py-3 text-left border-b">제목</th>
//               <th className="w-40 px-6 py-3 text-center border-b">작성자</th>
//             </tr>
//             </thead>
//             <tbody className="text-gray-700">
//             {Array.isArray(list) && list.length > 0 ? (
//                 list.map((dto) => (
//                     <tr key={dto.bno}
//                         key={dto.bno}
//                         className="hover:bg-blue-50 transition-colors cursor-pointer"
//                         onClick={() => navigate(`/read/${dto.bno}`)} >
//                       <td className="px-6 py-3 text-center border-b">{dto.bno}</td>
//                       <td className="px-6 py-3 border-b font-medium truncate overflow-hidden whitespace-nowrap">
//                         {dto.title}</td>
//                       <td className="px-6 py-3 text-center border-b">{dto.writerEmail}</td>
//                     </tr>
//                 ))) : (
//                 <tr>
//                   <td colSpan="3" className="text-center py-4 text-gray-500">데이터가 없습니다.</td>
//                 </tr>
//             )}
//             </tbody>
//           </table>
//         </div>
//
//         {/* 페이지네이션 처리*/}
//         <div className="mt-6 flex justify-center items-center gap-2">
//           {prev && (
//               <button
//                   onClick={() => setPage(start - 1)}
//                   className="px-3 py-1 bg-gray-200 rounded-lg"
//               >
//                 이전
//               </button>
//           )}
//           {Array.isArray(pageList) && pageList.map((num) => (
//               <button key={num}
//                       onClick={() => setPage(num)}
//                       className={`px-3 py-1 rounded-lg ${page === num ? "bg-blue-400 text-black" : "bg-gray-200"}`}>
//                 {num}
//               </button>))}
//           {next && (<button onClick={() => setPage(end + 1)} className="px-3 py-1 bg-gray-200 rounded-lg">
//             다음
//           </button>)}
//         </div>
//
//         {/* 글 작성 버튼 */}
//         <div className="mt-6 flex justify-end">
//           <button
//               onClick={() => navigate("/register")}
//               className="bg-blue-400 hover:bg-blue-500 text-black font-semibold rounded-xl px-5 py-2 shadow-md transition-all"
//           >
//             글 작성
//           </button>
//         </div>
//       </div>
//   );
// }

// export default List;