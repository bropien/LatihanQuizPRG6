import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ScrollView,
} from "react-native";
import axios from "axios";

// Langsung taro BASE_URL disini
const BASE_URL = "http://10.1.11.239:8080/api/phonebook";

export default function DetailScreen({ route, navigation }) {
  const item = route.params?.item || null;
  const isEdit = !!item;

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    birthDate: "",
    phoneNumber: "",
    status: "2", // Default Single
    address: "",
  });

  useEffect(() => {
    if (item) {
      setForm({
        firstName: item.firstName || "",
        lastName: item.lastName || "",
        birthDate: item.birthDate || "",
        phoneNumber: item.phoneNumber || "",
        status: item.status || "2",
        address: item.address || "",
      });
    }
  }, [item]);

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  // CREATE atau UPDATE
  const handleSave = async () => {
    // Validasi
    if (!form.firstName.trim()) {
      Alert.alert("Error", "First Name is required");
      return;
    }
    if (!form.phoneNumber.trim()) {
      Alert.alert("Error", "Phone Number is required");
      return;
    }
    if (!/^\d+$/.test(form.phoneNumber)) {
      Alert.alert("Error", "Phone Number must contain only numbers");
      return;
    }

    try {
      if (isEdit) {
        // UPDATE
        const response = await axios.put(`${BASE_URL}/${item.idContanct}`, form);
        console.log("Update response:", response.data);
        Alert.alert("Success", "Contact Updated Successfully");
      } else {
        // CREATE
        const response = await axios.post(BASE_URL, form);
        console.log("Create response:", response.data);
        Alert.alert("Success", "Contact Created Successfully");
      }
      navigation.goBack();
    } catch (error) {
      console.log("Save error:", error.message);
      console.log("Error details:", error.response?.data);
      
      if (error.message === "Network Error") {
        Alert.alert("Network Error", `Cannot connect to:\n${BASE_URL}`);
      } else if (error.response?.status === 400) {
        Alert.alert("Validation Error", "Please check your input");
      } else {
        Alert.alert("Error", "Failed to save contact");
      }
    }
  };

  // DELETE
  const handleDelete = async () => {
    Alert.alert(
      "Confirm Delete",
      `Are you sure you want to delete ${form.firstName}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await axios.delete(`${BASE_URL}/${item.idContanct}`);
              Alert.alert("Success", "Contact Deleted Successfully");
              navigation.goBack();
            } catch (error) {
              console.log("Delete error:", error.message);
              Alert.alert("Error", "Failed to delete contact");
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.label}>First Name *</Text>
        <TextInput
          style={styles.input}
          value={form.firstName}
          onChangeText={(v) => handleChange("firstName", v)}
          placeholder="Enter first name"
        />

        <Text style={styles.label}>Last Name</Text>
        <TextInput
          style={styles.input}
          value={form.lastName}
          onChangeText={(v) => handleChange("lastName", v)}
          placeholder="Enter last name"
        />

        <Text style={styles.label}>Birth Date (YYYY-MM-DD)</Text>
        <TextInput
          style={styles.input}
          value={form.birthDate}
          onChangeText={(v) => handleChange("birthDate", v)}
          placeholder="1990-01-01"
        />

        <Text style={styles.label}>Phone Number *</Text>
        <TextInput
          style={styles.input}
          value={form.phoneNumber}
          onChangeText={(v) => handleChange("phoneNumber", v.replace(/[^0-9]/g, ""))}
          placeholder="Enter phone number"
          keyboardType="numeric"
        />

        <Text style={styles.label}>Status *</Text>
        <View style={styles.statusContainer}>
          <TouchableOpacity
            style={[
              styles.statusButton,
              form.status === "1" && styles.statusButtonActive,
            ]}
            onPress={() => handleChange("status", "1")}
          >
            <Text
              style={[
                styles.statusText,
                form.status === "1" && styles.statusTextActive,
              ]}
            >
              Married (M)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.statusButton,
              form.status === "2" && styles.statusButtonActive,
            ]}
            onPress={() => handleChange("status", "2")}
          >
            <Text
              style={[
                styles.statusText,
                form.status === "2" && styles.statusTextActive,
              ]}
            >
              Single (S)
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Address</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={form.address}
          onChangeText={(v) => handleChange("address", v)}
          placeholder="Enter address"
          multiline
          numberOfLines={3}
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.buttonText}>{isEdit ? "Update" : "Add Data"}</Text>
        </TouchableOpacity>

        {isEdit && (
          <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
            <Text style={styles.buttonText}>Delete</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  formContainer: {
    padding: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 5,
    marginTop: 10,
    color: "#333",
  },
  input: {
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  statusContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  statusButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#2196F3",
    alignItems: "center",
    backgroundColor: "#FFF",
  },
  statusButtonActive: {
    backgroundColor: "#2196F3",
  },
  statusText: {
    color: "#2196F3",
    fontWeight: "600",
  },
  statusTextActive: {
    color: "#FFF",
  },
  saveButton: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  deleteButton: {
    backgroundColor: "#F44336",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});