import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import axios from "axios";

// Langsung taro BASE_URL disini
const BASE_URL = "http://10.1.11.239:8080/api/phonebook";

export default function ListScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fungsi untuk mengambil data dari backend
  const fetchData = async () => {
    try {
      console.log("Fetching from:", BASE_URL);
      
      const response = await axios.get(BASE_URL);
      
      console.log("Response status:", response.status);
      console.log("Data:", response.data);
      
      if (Array.isArray(response.data)) {
        setData(response.data);
      } else {
        setData([]);
      }
    } catch (error) {
      console.log("Error:", error.message);
      
      if (error.message === "Network Error") {
        Alert.alert(
          "Network Error",
          `Tidak bisa connect ke:\n${BASE_URL}\n\nPastikan:\n1. Backend running di port 8080\n2. Matikan firewall\n3. HP & komputer 1 WiFi`
        );
      } else {
        Alert.alert("Error", "Gagal mengambil data");
      }
      setData([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Pull to refresh
  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  // Load pertama kali
  useEffect(() => {
    fetchData();
  }, []);

  // Refresh setiap kali screen focus
  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      fetchData();
    });
    return unsubscribe;
  }, [navigation]);

  // Status display (M = Married, S = Single)
  const getStatusDisplay = (status) => {
    return status === "1" ? "M" : "S";
  };

  const getStatusColor = (status) => {
    return status === "1" ? "#FF9800" : "#4CAF50";
  };

  // Render item
  const renderItem = ({ item, index }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("Detail", { item })}
      activeOpacity={0.7}
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 16,
        paddingHorizontal: 16,
        backgroundColor: "#FFFFFF",
        borderBottomWidth: 1,
        borderBottomColor: "#E0E0E0",
      }}
    >
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: "bold", color: "#212121" }}>
          {index + 1}. {item.firstName || "No Name"} {item.lastName || ""}
        </Text>
        <Text style={{ fontSize: 14, color: "#757575", marginTop: 4 }}>
          {item.phoneNumber || "-"}
        </Text>
      </View>

      <View
        style={{
          backgroundColor: getStatusColor(item.status),
          paddingHorizontal: 14,
          paddingVertical: 6,
          borderRadius: 20,
          minWidth: 45,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#FFFFFF", fontWeight: "bold", fontSize: 14 }}>
          {getStatusDisplay(item.status)}
        </Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#F5F5F5" }}>
        <ActivityIndicator size="large" color="#2196F3" />
        <Text style={{ marginTop: 16, fontSize: 14, color: "#757575" }}>Loading contacts...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      {/* Tombol Add New Contact */}
      <TouchableOpacity
        onPress={() => navigation.navigate("Detail", { item: null })}
        style={{
          backgroundColor: "#2196F3",
          margin: 16,
          paddingVertical: 14,
          borderRadius: 8,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#FFFFFF", fontWeight: "bold", fontSize: 16 }}>
          + New Contact
        </Text>
      </TouchableOpacity>

      {/* List Contact */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.idContanct?.toString() || Math.random().toString()}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#2196F3"]} />
        }
        ListEmptyComponent={
          <View style={{ padding: 48, alignItems: "center" }}>
            <Text style={{ fontSize: 16, color: "#999", textAlign: "center" }}>
              No contacts available
            </Text>
            <Text style={{ fontSize: 14, color: "#BDBDBD", marginTop: 8, textAlign: "center" }}>
              Tap "+ New Contact" to add one
            </Text>
          </View>
        }
      />
    </View>
  );
}
