// src/App.js
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {
  ChakraProvider,
  Box,
  Container,
  Button,
  Text,
  Flex,
  Spacer,
  useToast,
} from "@chakra-ui/react";

import SideNav from "./components/SideNav";
import WalletConnect from "./components/WalletConnect";
import RoleRegistrationButtons from "./components/RoleRegistrationButtons";
import SwitchRole from "./components/SwitchRole";
import CreateShipment from "./components/CreateShipment";
import VerifyProduct from "./components/VerifyProduct";
import StartShipment from "./components/StartShipment";
import CompleteShipment from "./components/CompleteShipment";
import ViewShipment from "./components/ViewShipment";

function App() {
  const [walletAddress, setWalletAddress] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [signer, setSigner] = useState(null);
  const toast = useToast();

  const handleDisconnect = () => {
    setWalletAddress(null);
    setUserRole(null);
    setSigner(null);
    toast({ title: "Wallet disconnected", status: "info", duration: 3000 });
  };

  return (
    <ChakraProvider>
      <Router>
        <Box display="flex" minH="100vh">
          <SideNav role={userRole} />
          <Container maxW="container.md" py={6} px={4} flexGrow={1}>
            <Flex mb={4} alignItems="center">
              <Box>
                <Text fontWeight="bold">
                  {walletAddress
                    ? `Logged in as: ${roleLabel(userRole)}`
                    : "Not connected"}
                </Text>
                {walletAddress && (
                  <Text fontSize="sm" color="gray.500">
                    {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                  </Text>
                )}
              </Box>
              <Spacer />
              {walletAddress && (
                <Button colorScheme="red" size="sm" onClick={handleDisconnect}>
                  Disconnect
                </Button>
              )}
            </Flex>

            {!walletAddress && (
              <WalletConnect
                setWalletAddress={setWalletAddress}
                setUserRole={setUserRole}
                setSigner={setSigner}
              />
            )}

            {walletAddress && !userRole && (
              <RoleRegistrationButtons
                signer={signer}
                setUserRole={setUserRole}
              />
            )}

            {walletAddress && userRole && (
              <Box mb={4}>
                <SwitchRole
                  signer={signer}
                  setUserRole={setUserRole}
                  setWalletAddress={setWalletAddress}
                  setSigner={setSigner}
                />
              </Box>
            )}

            <Routes>
              {userRole === 1 && (
                <Route
                  path="/create"
                  element={<CreateShipment signer={signer} />}
                />
              )}
              {userRole === 2 && (
                <Route
                  path="/verify"
                  element={<VerifyProduct signer={signer} />}
                />
              )}
              {userRole === 1 && (
                <Route
                  path="/start"
                  element={<StartShipment signer={signer} />}
                />
              )}
              {userRole === 4 && (
                <Route
                  path="/complete"
                  element={<CompleteShipment signer={signer} />}
                />
              )}
              {[1, 2, 3, 4, 5].includes(userRole) && (
                <Route path="/view" element={<ViewShipment signer={signer} />} />
              )}
              <Route
                path="/"
                element={
                  <Box mt={10} textAlign="center">
                    <Text fontSize="2xl" fontWeight="bold">Welcome to AgriChain</Text>
                    <Text mt={2}>Use the sidebar to access features based on your role.</Text>
                  </Box>
                }
              />
            </Routes>
          </Container>
        </Box>
      </Router>
    </ChakraProvider>
  );
}

function roleLabel(role) {
  switch (role) {
    case 1: return "Farmer";
    case 2: return "Certifier";
    case 3: return "Distributor";
    case 4: return "Customer";
    case 5: return "Retailer";
    default: return "Unknown";
  }
}

export default App;
