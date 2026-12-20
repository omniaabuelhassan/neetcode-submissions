class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let list = new Map();
        for (let i =0 ; i<nums.length;i++){
            if (list.has(nums[i])){
                let count = list.get(nums[i]);
                count = count+1;
                list.set(nums[i],count);
            }else{
                list.set(nums[i],1);
            }
            
        }
        
        let sorted =  [...list].sort(((a,b)=>b[1]-a[1]));
         let rerurned = [];
    for (let i =0;i<k;i++){
      rerurned.push(sorted[i][0]);
}
return rerurned;

    }
}
