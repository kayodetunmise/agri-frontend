// src/components/StartShipment.js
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
import { getContract } from "../wallet";

const StartShipment = ({ signer }) => {
  const [shipmentId, setShipmentId] = useState("");
  const toast = useToast();

  const handleStart = async () => {
    try {
      const contract = getContract(signer);
      const tx = await contract.startShipment(shipmentId);
      await tx.wait();
      toast({ title: `Shipment #${shipmentId} started`, status: "success" });
    } catch (err) {
      toast({ title: "Error", description: err.message, status: "error" });
    }
  };

  return (
    <Box p={6} borderWidth={1} borderRadius="md">
      <Heading size="md" mb={4}>Start Shipment</Heading>
      <VStack spacing={4} align="stretch">
        <FormControl>
          <FormLabel>Shipment ID</FormLabel>
          <Input
            placeholder="Enter Shipment ID"
            value={shipmentId}
            onChange={(e) => setShipmentId(e.target.value)}
          />
        </FormControl>
        <Button colorScheme="blue" onClick={handleStart}>Start Shipment</Button>
      </VStack>
    </Box>
  );
};

export default StartShipment;
