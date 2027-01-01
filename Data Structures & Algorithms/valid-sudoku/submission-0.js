class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
       
        for (let i =0 ; i <board.length ; i++){
             let set_row= new Set()
            let set_col= new Set()
            for (let j = 0 ; j<board[i].length ; j++){
                
                if (set_row.has(board[i][j]) || set_col.has(board[j][i])) {
                    return false 
                }else {
                    if(board[i][j]!="."){
                        set_row.add(board[i][j])
                    }
                    if(board[j][i]!="."){
                        set_col.add(board[j][i])
                    }

                 
                 
                }
               

            }
        

        }

        for (let i1=0;i1<9;i1 = i1+3){
            for (let i2 =0 ; i2<9;i2= i2+3){
                let set_box = new Set()
                for (let i3=i1;i3<i1+3;i3++){
                    for (let i4 = i2;i4<i2+3;i4++){
                        if(set_box.has(board[i3][i4])){
                            return false 
                        }else{
                            if(board[i3][i4]!='.'){
                                set_box.add(board[i3][i4])
                            }
                        }
                    }
                }
            }
        }
        return true
    }
}
