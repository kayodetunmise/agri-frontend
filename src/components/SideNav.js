// src/components/SideNav.js
import React from "react";
import { VStack, Box, Link, Text, Divider } from "@chakra-ui/react";
import { NavLink } from "react-router-dom";

const SideNav = ({ role }) => {
  const navItems = [
    { label: "Home", path: "/" },
    { label: "Create Shipment", path: "/create", roles: [1] },         // Farmer
    { label: "Verify Product", path: "/verify", roles: [2] },          // Certifier
    { label: "Start Shipment", path: "/start", roles: [1] },           // Farmer
    { label: "Complete Shipment", path: "/complete", roles: [4] },     // Customer
    { label: "View Shipment", path: "/view", roles: [1, 2, 3, 4, 5] }, // All roles
  ];

  return (
    <Box
      w="230px"
      p={5}
      borderRight="1px"
      borderColor="gray.200"
      minH="100vh"
      bg="gray.50"
      boxShadow="md"
    >
      <Text fontSize="2xl" fontWeight="bold" color="teal.600" mb={4}>
        AgriChain
      </Text>
      <Divider mb={4} />
      <VStack align="start" spacing={3}>
        {navItems.map((item) =>
          !item.roles || item.roles.includes(role) ? (
            <Link
              key={item.path}
              as={NavLink}
              to={item.path}
              fontWeight="medium"
              _hover={{ textDecoration: "none", color: "teal.500" }}
              _activeLink={{
                fontWeight: "bold",
                color: "teal.600",
                borderLeft: "3px solid teal",
                pl: 2,
              }}
              style={({ isActive }) => ({
                display: "block",
                width: "100%",
              })}
            >
              {item.label}
            </Link>
          ) : null
        )}
      </VStack>
    </Box>
  );
};

export default SideNav;
