import { ethers } from "ethers";
import ABI from "./abi/AgriSupplyChain.json";

const CONTRACT_ADDRESS = process.env.REACT_APP_CONTRACT_ADDRESS;

// Named export
export async function connectWallet() {
  if (!window.ethereum) {
    throw new Error("MetaMask not detected");
  }

  await window.ethereum.request({ method: "eth_requestAccounts" });

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  const address = await signer.getAddress();

  return { provider, signer, address };
}

// Named export
export function getContract(signerOrProvider) {
  if (!CONTRACT_ADDRESS) {
    throw new Error("Smart contract address not found in environment variables");
  }

  return new ethers.Contract(CONTRACT_ADDRESS, ABI.abi, signerOrProvider);
}
