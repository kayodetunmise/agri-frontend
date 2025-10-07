import { ethers } from "ethers";
import abi from "./abi/AgriSupplyChain.json";

const contractAddress = "0x5546eDF6693aF8048542303b98B60a5345dC4503";

export const getContract = (signer) => {
  return new ethers.Contract(contractAddress, abi.abi, signer);
};
