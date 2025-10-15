import { network } from "hardhat";

const { viem } = await network.connect();
const simpleStorage = await viem.deployContract("SimpleStorage");

await simpleStorage.write.store([1n]);

console.log("Favorite number:", await simpleStorage.read.retrieve());


const personName = "Koyal";
const personFavNumber = 42n;
console.log(`\nAdding person: ${personName} with favorite number ${personFavNumber}`);

await simpleStorage.write.addPerson([personName, personFavNumber]);
const mappedNumber = await simpleStorage.read.nameToFavoriteNumber([personName]);
console.log(`\nVerified ${personName}'s favorite number from mapping: ${mappedNumber}`);
