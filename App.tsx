/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet } from 'react-native';
import styled from 'styled-components/native';

const StyledView = styled.View`
  background-color: papayawhip;
`;

const StyledText = styled.Text`
  color: #bf4f74;
`;

const App = () => {
  return (
    <StyledView>
      <StyledText>RED TEXT</StyledText>
    </StyledView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 50,
    backgroundColor: 'white',
  },
  bigBlue: {
    color: 'blue',
    fontWeight: 'bold',
    fontSize: 30,
  },
  red: {
    color: 'red',
  },
});

export default App;
