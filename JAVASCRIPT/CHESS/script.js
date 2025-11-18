// tarika 1 :
const chess=document.querySelector(".chessboard");
const oddRow= `<div class="square"></div>`.repeat(8);
const evenRow=`<div class="square-rev"></div>`.repeat(8);
const completeHtml=`${oddRow} ${evenRow}`.repeat(4);
chess.innerHTML=completeHtml;

// tarika 2 : (aadha adhura he)
// const chessboard=document.querySelector(".chessboard");
// let row=1;
// for(let i=1;i<=64;i++){
    
//     const box=document.createElement('div');
//     if(row%2==1){
//         box.className=(i%2===1)?  'odd' : 'even';
//     }
//     else(row%2==0){
//         box.className=(i%2===0) ? 'odd' : 'even';
//     }
//     if(i%8==0) row++;
//     chessboard.appendChild(box);
// }


