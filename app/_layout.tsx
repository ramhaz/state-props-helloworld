import { Tabs } from 'expo-router';
// this tab import makes u slide between different pages. 
// this is the import that we make

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"    
        options={{
          title: 'Home',
        }} 
        />
      <Tabs.Screen
        name="index2"
        options={{
          title: 'Grettings',
        }}
        />
      <Tabs.Screen
        name="TextInput"
        options={{
          title: 'TextInput',
        }}
        />
      <Tabs.Screen
        name="State_Button"
        options={{
          title: 'State',
        }}
        />
      <Tabs.Screen
        name="List"    
        options={{
          title: 'More_than_one',
        }} 
        />
    </Tabs>
  );
  }