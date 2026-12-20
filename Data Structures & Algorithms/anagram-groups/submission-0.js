class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let seen = new Map(); 
        for (let i =0; i <strs.length ; i++){
            let key =strs[i].split('').sort().join()
        if(seen.has(key)){
            let group = seen.get(key);
            group.push(strs[i]);
            }else {
                seen.set(key,[strs[i]]);
            }
        }
        return Array.from(seen.values());
    }
     
}
