// src/components/CompleteShipment.js
import React, { useState } from "react";
import {
  Box,
  Button,
  Input,
  Heading,
  VStack,
  FormControl,
  FormLabel,
  useToast,
} from "@chakra-ui/react";
import { ethers } from "ethers";
import { getContract } from "../wallet";

const CompleteShipment = ({ signer }) => {
  const [shipmentId, setShipmentId] = useState("");
  const [amount, setAmount] = useState("");
  const toast = useToast();

  const handleComplete = async () => {
    try {
      const contract = getContract(signer);
      const tx = await contract.completeShipment(shipmentId, {
        value: ethers.parseEther(amount),
      });
      await tx.wait();
      toast({ title: `Shipment #${shipmentId} completed`, status: "success" });
    } catch (err) {
      toast({ title: "Error", description: err.message, status: "error" });
    }
  };

  return (
    <Box p={6} borderWidth={1} borderRadius="md">
      <Heading size="md" mb={4}>Complete Shipment</Heading>
      <VStack spacing={4} align="stretch">
        <FormControl>
          <FormLabel>Shipment ID</FormLabel>
          <Input
            placeholder="Enter Shipment ID"
            value={shipmentId}
            onChange={(e) => setShipmentId(e.target.value)}
          />
        </FormControl>
        <FormControl>
          <FormLabel>Payment Amount (ETH)</FormLabel>
          <Input
            placeholder="Enter ETH amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </FormControl>
        <Button colorScheme="green" onClick={handleComplete}>Complete Shipment</Button>
      </VStack>
    </Box>
  );
};

export default CompleteShipment;
