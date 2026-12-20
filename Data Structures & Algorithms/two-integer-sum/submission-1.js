class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let seen = new Map();
        for (let i =0 ;i <nums.length;i++){
            let search = target-nums[i];
            if(seen.has(search)){
                return [seen.get(search),i]
            }
            seen.set(nums[i],i);
        }
}
}