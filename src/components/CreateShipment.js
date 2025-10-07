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
  Text,
} from "@chakra-ui/react";
import { ethers } from "ethers";
import { getContract } from "../wallet";

const CreateShipment = ({ signer }) => {
  const [customer, setCustomer] = useState("");
  const [productType, setProductType] = useState("");
  const [quantity, setQuantity] = useState("");
  const [paymentAmount, setPaymentAmount] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleCreate = async () => {
    if (!signer) {
      toast({
        title: "Wallet not connected",
        description: "Please connect your wallet before creating a shipment.",
        status: "warning",
        duration: 4000,
        isClosable: true,
      });
      return;
    }

    setIsLoading(true);

    try {
      const contract = getContract(signer);
      const tx = await contract.createShipment(
        customer,
        productType,
        parseInt(quantity),
        ethers.parseEther(paymentAmount.toString())
      );

      const receipt = await tx.wait();

      // Parse logs to get Shipment ID from event
      const event = receipt.logs
        .map((log) => {
          try {
            return contract.interface.parseLog(log);
          } catch {
            return null;
          }
        })
        .find((e) => e && e.name === "ShipmentCreated");

      const shipmentId = event?.args?.shipmentId?.toString();

      toast({
        title: "Shipment Created",
        description: shipmentId
          ? `Shipment ID: ${shipmentId}`
          : "Shipment created successfully.",
        status: "success",
        duration: 5000,
        isClosable: true,
      });

      // Reset form
      setCustomer("");
      setProductType("");
      setQuantity("");
      setPaymentAmount("");
    } catch (err) {
      toast({
        title: "Transaction Failed",
        description: err.reason || err.message || "An error occurred.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box p={6} borderWidth={1} borderRadius="md">
      <Heading size="md" mb={4}>Create Shipment</Heading>
      <VStack spacing={4} align="stretch">
        <FormControl isRequired>
          <FormLabel>Customer Address</FormLabel>
          <Input
            placeholder="0xCustomerAddress"
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Product Type</FormLabel>
          <Input
            placeholder="e.g. Tomatoes"
            value={productType}
            onChange={(e) => setProductType(e.target.value)}
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Quantity</FormLabel>
          <Input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Payment Amount (ETH)</FormLabel>
          <Input
            type="number"
            value={paymentAmount}
            onChange={(e) => setPaymentAmount(e.target.value)}
          />
        </FormControl>

        <Button
          colorScheme="teal"
          onClick={handleCreate}
          isLoading={isLoading}
          loadingText="Creating..."
        >
          Submit
        </Button>
      </VStack>

      {!signer && (
        <Text color="red.500" mt={4}>
          Wallet not connected.
        </Text>
      )}
    </Box>
  );
};

export default CreateShipment;
