import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

const BarterTrade = () => {
  const [items, setItems] = useState([]);
  const [itemName, setItemName] = useState("");
  const [itemQuantity, setItemQuantity] = useState("");
  const [comparisonItem, setComparisonItem] = useState("");
  const [comparisonQuantity, setComparisonQuantity] = useState("");
  const [itemOwner, setItemOwner] = useState("");

  const handleAddItem = () => {
    if (itemName && itemQuantity && comparisonItem && comparisonQuantity && itemOwner) {
      setItems([...items, { 
        name: itemName, 
        quantity: itemQuantity, 
        comparisonItem: comparisonItem, 
        comparisonQuantity: comparisonQuantity, 
        owner: itemOwner 
      }]);
      setItemName("");
      setItemQuantity("");
      setComparisonItem("");
      setComparisonQuantity("");
      setItemOwner("");
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto bg-green-50 min-h-screen rounded-xl shadow-lg flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-6 text-center text-green-800">Barter Trading System</h1>
      <div className="w-full max-w-3xl grid gap-4 mb-6 bg-white p-8 rounded-lg shadow-md">
        <Input className="border-green-400 focus:border-green-600" placeholder="Item Name" value={itemName} onChange={(e) => setItemName(e.target.value)} />
        <Input className="border-green-400 focus:border-green-600" placeholder="Item Quantity" type="number" value={itemQuantity} onChange={(e) => setItemQuantity(e.target.value)} />
        <Input className="border-green-400 focus:border-green-600" placeholder="Item Needed in Exchange" value={comparisonItem} onChange={(e) => setComparisonItem(e.target.value)} />
        <Input className="border-green-400 focus:border-green-600" placeholder="Quantity Needed" type="number" value={comparisonQuantity} onChange={(e) => setComparisonQuantity(e.target.value)} />
        <Input className="border-green-400 focus:border-green-600" placeholder="Your Name" value={itemOwner} onChange={(e) => setItemOwner(e.target.value)} />
        <Button className="bg-green-700 hover:bg-green-800 text-white py-3" onClick={handleAddItem}>Post Trade Offer</Button>
      </div>
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, index) => (
          <motion.div key={index} whileHover={{ scale: 1.05 }} className="rounded-lg shadow-md bg-white p-5">
            <Card className="bg-gradient-to-r from-green-200 to-green-300 border border-green-500 rounded-lg">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold text-green-900">{item.name} ({item.quantity})</h2>
                <p className="text-gray-700 mt-2">Wants to exchange for: <span className="font-bold text-green-900">{item.comparisonItem} ({item.comparisonQuantity})</span></p>
                <p className="text-sm text-gray-600 mt-2">Owner: {item.owner}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default BarterTrade;