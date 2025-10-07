// src/components/SwitchRole.js
import React from "react";
import { Button, HStack, useToast } from "@chakra-ui/react";
import { getContract } from "../wallet";

const roles = [
  { label: "Farmer", method: "registerAsFarmer", value: 1 },
  { label: "Certifier", method: "registerAsCertifier", value: 2 },
  { label: "Distributor", method: "registerAsDistributor", value: 3 },
  { label: "Customer", method: "registerAsCustomer", value: 4 },
  { label: "Retailer", method: "registerAsRetailer", value: 5 },
];

const SwitchRole = ({ signer, setUserRole }) => {
  const toast = useToast();

  const handleSwitch = async (method, value) => {
    try {
      const contract = getContract(signer);
      const tx = await contract[method]();
      await tx.wait();

      setUserRole(value);
      toast({ title: `Switched to ${method.replace("registerAs", "")}`, status: "success" });
    } catch (err) {
      toast({ title: "Switch failed", description: err.message, status: "error" });
    }
  };

  return (
    <HStack spacing={3}>
      {roles.map((r) => (
        <Button key={r.value} size="sm" colorScheme="purple" onClick={() => handleSwitch(r.method, r.value)}>
          {r.label}
        </Button>
      ))}
    </HStack>
  );
};

export default SwitchRole;
