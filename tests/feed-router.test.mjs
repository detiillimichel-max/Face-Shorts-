import assert from "node:assert/strict";import {mixFeed,localPriority} from "../js/feed-router.js";
assert.deepEqual(mixFeed(["B1","B2","B3"],["F1","F2","F3","F4","F5","F6","F7"]),["B1","F1","F2","B2","F3","F4","B3","F5","F6","F7"]);
assert.deepEqual(mixFeed([],["F1","F2"]),["F1","F2"]);
assert.deepEqual(mixFeed(["B1","B2"],[]),["B1","B2"]);
assert.deepEqual(mixFeed(["B1","B2","B3"],["F1"]),["B1","F1","B2","B3"]);
assert.deepEqual(mixFeed([],[]),[]);
assert.deepEqual(localPriority([{id:1,watched:true,addedAt:9},{id:2,addedAt:1},{id:3,addedAt:3}]).map(x=>x.id),[3,2,1]);console.log("Feed router OK");