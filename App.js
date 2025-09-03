import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, FlatList } from "react-native";
import axios from "axios";

const API_URL = "http://192.168.1.36:8000/api/expenses/"; // ✅ use your PC’s IP

export default function App() {
  const [item, setItem] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    const res = await axios.get(API_URL);   // ✅ use API_URL here
    setExpenses(res.data);
  };

  const addExpense = async () => {
    await axios.post(API_URL, {            // ✅ use API_URL here
      item,
      amount,
    });
    setItem("");
    setAmount("");
    fetchExpenses();
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <View style={{ padding: 20, marginTop: 50 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 10 }}>
        Vegetable Expense Tracker
      </Text>

      <TextInput
        placeholder="Item"
        value={item}
        onChangeText={setItem}
        style={{ borderWidth: 1, marginBottom: 5, padding: 5 }}
      />
      <TextInput
        placeholder="Amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"    // 🔥 makes it number pad
        style={{ borderWidth: 1, marginBottom: 5, padding: 5 }}
      />
      <Button title="Add Expense" onPress={addExpense} />

      <FlatList
        data={expenses}
        keyExtractor={(e) => e.id.toString()}
        renderItem={({ item }) => (
          <Text style={{ marginTop: 5 }}>
            {item.item} - ₹{item.amount}
          </Text>
        )}
      />
    </View>
  );
}
