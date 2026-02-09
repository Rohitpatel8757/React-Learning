const element =React.createElement("h1",{id:"first",className:"rohan", style:{backgroundColor:"blue",fontSize:"30px",color:"red"}},"Hello coder army");
const element2 =React.createElement("h2",{id:"second",className:"rohan", style:{backgroundColor:"black",fontSize:"30px",color:"red"}},"Kaise ho sab");
// ReactDOM.render(element,document.getElementById('root'));

const div1 = React.createElement("div",{},[element,element2]);
const ReactRoot = ReactDOM.createRoot(document.getElementById('root'));
// React root container:is
// ReactRoot.render(element);
// ReactRoot.render(element2);

ReactRoot.render(div1);


// {/* <div>
//     <div>
//         <h1></h1>
//         <h2></h2>
//     </div>
// </div> */}



