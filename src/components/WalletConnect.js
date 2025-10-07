// src/components/WalletConnect.js
import React from "react";
import { Button, useToast } from "@chakra-ui/react";
import { connectWallet, getContract } from "../wallet";

const WalletConnect = ({ setWalletAddress, setSigner, setUserRole }) => {
  const toast = useToast();

  const handleConnect = async () => {
    try {
      const { signer, address } = await connectWallet();
      const contract = getContract(signer);
      const role = await contract.roles(address);

      setWalletAddress(address);
      setSigner(signer);
      setUserRole(Number(role));

      toast({ title: "Wallet connected", status: "success", duration: 3000 });
    } catch (err) {
      toast({ title: "Connection failed", description: err.message, status: "error" });
    }
  };

  return (
    <Button colorScheme="blue" onClick={handleConnect} mb={4}>
      Connect Wallet
    </Button>
  );
};

export default WalletConnect;
