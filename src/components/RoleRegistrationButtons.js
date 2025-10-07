// src/components/RoleRegistrationButtons.js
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

const RoleRegistrationButtons = ({ signer, setUserRole }) => {
  const toast = useToast();

  const handleRegister = async (method, value) => {
    try {
      const contract = getContract(signer);
      const tx = await contract[method]();
      await tx.wait();

      setUserRole(value);
      toast({ title: `Registered as ${method.replace("registerAs", "")}`, status: "success" });
    } catch (err) {
      toast({ title: "Registration failed", description: err.message, status: "error" });
    }
  };

  return (
    <HStack spacing={3}>
      {roles.map((role) => (
        <Button key={role.value} onClick={() => handleRegister(role.method, role.value)} size="sm" colorScheme="teal">
          {role.label}
        </Button>
      ))}
    </HStack>
  );
};

export default RoleRegistrationButtons;
