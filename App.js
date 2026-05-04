import { View, Text, Button } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [Like, setLike] = useState(0);

  return (
    <View style={{ marginTop: 50, alignItems:'center'}}>
      <Button 
        title="👍 Like" 
        onPress={() => setLike(Like + 1)} 
      />
      
      <Button
      style = {{height :100}} 
        title="👎 Deslike" 
        onPress={() => setLike(Like - 1)} 
      />

        <Text>Likes: {Like}</Text>
    </View>
  );
}
