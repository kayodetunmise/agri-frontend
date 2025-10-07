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

const VerifyProduct = ({ signer }) => {
  const [shipmentId, setShipmentId] = useState("");
  const [remarks, setRemarks] = useState("");
  const toast = useToast();

  const handleVerify = async () => {
    try {
      if (!shipmentId || !remarks) {
        toast({
          title: "Missing Fields",
          description: "Please provide both Shipment ID and remarks.",
          status: "warning",
          duration: 4000,
          isClosable: true,
        });
        return;
      }

      const contract = getContract(signer);
      const tx = await contract.verifyProduct(shipmentId, remarks);
      await tx.wait();

      toast({
        title: "Product Verified",
        description: `Shipment ID ${shipmentId} has been verified successfully.`,
        status: "success",
        duration: 5000,
        isClosable: true,
      });

      setShipmentId("");
      setRemarks("");
    } catch (err) {
      toast({
        title: "Verification Failed",
        description: err.message,
        status: "error",
        duration: 6000,
        isClosable: true,
      });
    }
  };

  return (
    <Box p={6} borderWidth={1} borderRadius="md" boxShadow="md">
      <Heading size="md" mb={4}>
        Verify Product
      </Heading>
      <VStack spacing={4} align="stretch">
        <FormControl>
          <FormLabel>Shipment ID</FormLabel>
          <Input
            type="number"
            value={shipmentId}
            onChange={(e) => setShipmentId(e.target.value)}
            placeholder="Enter shipment ID"
          />
        </FormControl>

        <FormControl>
          <FormLabel>Remarks</FormLabel>
          <Input
            type="text"
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            placeholder="e.g. Inspected and verified"
          />
        </FormControl>

        <Button colorScheme="green" onClick={handleVerify}>
          Verify Product
        </Button>
      </VStack>
    </Box>
  );
};

export default VerifyProduct;
