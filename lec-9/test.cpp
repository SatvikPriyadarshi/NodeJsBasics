#include<iostream>
#include<bits/stdc++.h>

using namespace std; 

void solve(int * arr, int n ){

    int ans = arr[0] ; 
    
    for(int i=0; i<n; i++){
        ans = ans^arr[i]; 
    }
    cout<<ans; 
}

int main(){
       int  nums[] = {2,2,3,2}; 
       solve(nums, 4);
    return 0; 
}