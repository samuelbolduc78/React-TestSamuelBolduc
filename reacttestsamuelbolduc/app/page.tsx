function MyButton(){
  return (<button className=" text-green-200"> My button </button>)
}
function PageInfo(){
  return (
    <div>
  <h1>OUi</h1>
  <h1> oui <br />non</h1>
  </div>)
}
export default function MainPage(){
  return (
    <div className="flex m-4 align-center justify-center">
        <MyButton />
       <h1> Hello</h1>
       <PageInfo/>
    </div> 
    );
}