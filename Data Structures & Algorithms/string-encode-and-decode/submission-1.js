class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let string=""
        for (let str of strs){
            string+=str.length+"#"+str
        }
        return string
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let arr=[]
        let i = 0   
        
            while(i < str.length){
                let num = ""
                while(str[i] !="#"){
                num += str[i]
                i++
                }
                let j=i+1
                num = Number(num);
                arr.push(str.slice(j,j+num))
                i =j+num

            }

            return arr
    }
}
