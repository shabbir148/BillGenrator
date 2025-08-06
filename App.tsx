import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import OpenAnything from 'react-native-openanything';

const App = () => {
  const [item, setItem] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [price, setPrice] = useState('0');
  const [items, setItems] = useState([]);

  const addItem = () => {
    if (!item || Number(quantity) <= 0 || Number(price) <= 0) {
      Alert.alert('Error', 'Please enter valid item, quantity, and price.');
      return;
    }

    const newItem = {
      id: Date.now().toString(),
      name: item,
      quantity: parseInt(quantity),
      price: parseFloat(price),
    };

    setItems([...items, newItem]);
    setItem('');
    setQuantity('1');
    setPrice('0');
  };

  const deleteItem = (id) => {
    setItems(items.filter((i) => i.id !== id));
  };

  const totalAmount = items.reduce((sum, i) => sum + i.quantity * i.price, 0);

  const generatePDF = async () => {
    let htmlContent = `
      <h1>Invoice</h1>
      <ul>
        ${items
          .map(
            (i) =>
              `<li>${i.name} - Quantity: ${i.quantity}, Price: $${i.price}</li>`
          )
          .join('')}
      </ul>
      <h2>Total Amount: $${totalAmount.toFixed(2)}</h2>
    `;

    let options = {
      html: htmlContent,
      fileName: 'invoice',
      directory: 'Documents',
    };

    try {
      let file = await RNHTMLtoPDF.convert(options);
      Alert.alert('PDF Generated', `Path: ${file.filePath}`);
      // if (file?.filePath) {
      //   OpenAnything.Pdf(file.filePath); // 👈 Immediately opens PDF
      // }
    } catch (error) {
      Alert.alert('Error', 'Could not generate PDF');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Bill/Invoice Generator</Text>

      <TextInput
        style={styles.input}
        placeholder="Item"
        value={item}
        onChangeText={setItem}
      />
      <TextInput
        style={styles.input}
        placeholder="Quantity"
        keyboardType="number-pad"
        value={quantity}
        onChangeText={setQuantity}
      />
      <TextInput
        style={styles.input}
        placeholder="Price"
        keyboardType="decimal-pad"
        value={price}
        onChangeText={setPrice}
      />
      <Button title="Add Item" onPress={addItem} color="green" />

      <Text style={styles.sectionTitle}>Item List</Text>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text>
              {item.name} | Quantity: {item.quantity} | Price: ${item.price}
            </Text>
            <TouchableOpacity onPress={() => deleteItem(item.id)}>
              <Text style={styles.delete}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Text style={styles.total}>Total Amount: ${totalAmount.toFixed(2)}</Text>

      <Button title="Download PDF" onPress={generatePDF} color="green" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
    backgroundColor: '#fff',
  },
  sectionTitle: {
    fontSize: 18,
    marginVertical: 10,
    fontWeight: 'bold',
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  delete: {
    color: 'red',
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 10,
  },
});

export default App;
