class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let map = new Map()
        for (let i =0 ; i<nums.length;i++){
            let remain=target-nums[i]
            if(map.has(remain)){
                let first = map.get(remain)
                return [first,i]
            }else{
                map.set(nums[i],i)
            }
        }
    }
}
