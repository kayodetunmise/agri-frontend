// src/components/ViewShipment.js
import React, { useState } from "react";
import {
  Box,
  Button,
  Input,
  Heading,
  VStack,
  FormControl,
  FormLabel,
  Text,
  Stack,
  useToast,
} from "@chakra-ui/react";
import { getContract } from "../wallet";

const ViewShipment = ({ signer }) => {
  const [shipmentId, setShipmentId] = useState("");
  const [shipmentData, setShipmentData] = useState(null);
  const [sensorData, setSensorData] = useState([]);
  const [verification, setVerification] = useState(null);
  const toast = useToast();

  const handleFetch = async () => {
    try {
      const contract = getContract(signer);
      const shipment = await contract.getShipment(shipmentId);
      const sensors = await contract.getSensorData(shipmentId);
      const verify = await contract.getVerification(shipmentId);
      setShipmentData(shipment);
      setSensorData(sensors);
      setVerification(verify);
      toast({ title: "Shipment data loaded", status: "success" });
    } catch (err) {
      toast({ title: "Error", description: err.message, status: "error" });
    }
  };

  return (
    <Box p={6} borderWidth={1} borderRadius="md">
      <Heading size="md" mb={4}>View Shipment</Heading>
      <VStack spacing={4} align="stretch" mb={4}>
        <FormControl>
          <FormLabel>Shipment ID</FormLabel>
          <Input
            placeholder="Enter Shipment ID"
            value={shipmentId}
            onChange={(e) => setShipmentId(e.target.value)}
          />
        </FormControl>
        <Button colorScheme="teal" onClick={handleFetch}>Fetch Shipment</Button>
      </VStack>

      {shipmentData && (
        <Box mt={6}>
          <Heading size="sm" mb={2}>Shipment Details</Heading>
          <Stack spacing={1}>
            <Text><strong>Producer:</strong> {shipmentData.producer}</Text>
            <Text><strong>Customer:</strong> {shipmentData.customer}</Text>
            <Text><strong>Product Type:</strong> {shipmentData.productType}</Text>
            <Text><strong>Quantity:</strong> {shipmentData.quantity}</Text>
            <Text><strong>Status:</strong> {["Packaged", "In Transit", "Delivered"][shipmentData.status]}</Text>
            <Text><strong>Verified:</strong> {shipmentData.isVerified ? "Yes" : "No"}</Text>
            <Text><strong>Payment Made:</strong> {shipmentData.paymentMade ? "Yes" : "No"}</Text>
            <Text><strong>Payment Amount:</strong> {Number(shipmentData.paymentAmount) / 1e18} ETH</Text>
          </Stack>
        </Box>
      )}

      {verification && verification.verified && (
        <Box mt={6}>
          <Heading size="sm" mb={2}>Verification Info</Heading>
          <Stack spacing={1}>
            <Text><strong>Verifier:</strong> {verification.verifier}</Text>
            <Text><strong>Remarks:</strong> {verification.remarks}</Text>
            <Text><strong>Verified At:</strong> {new Date(Number(verification.verifiedAt) * 1000).toLocaleString()}</Text>
          </Stack>
        </Box>
      )}

      {sensorData.length > 0 && (
        <Box mt={6}>
          <Heading size="sm" mb={2}>Sensor Logs</Heading>
          {sensorData.map((log, index) => (
            <Box key={index} p={2} borderWidth={1} borderRadius="md" mb={2}>
              <Text><strong>Time:</strong> {new Date(Number(log.timestamp) * 1000).toLocaleString()}</Text>
              <Text><strong>Temp:</strong> {log.temperature} °C</Text>
              <Text><strong>Humidity:</strong> {log.humidity} %</Text>
              <Text><strong>GPS:</strong> {log.gpsLocation}</Text>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default ViewShipment;
