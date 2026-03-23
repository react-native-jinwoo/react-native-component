import React from 'react';
import { Pressable, Text } from 'react-native';

// 1. Props의 타입을 정의합니다. (any 대신 타입을 지정하면 코딩이 훨씬 편해져요!)
interface MyButtonProps {
  title?: string;      // ?는 필수가 아니라는 뜻입니다.
  children?: React.ReactNode;
  onPress: () => void;
}

// 2. 구조 분해 할당을 사용해 title의 기본값을 'Default Button'으로 설정합니다.
const MyButton = ({ title = 'Default Button', children, onPress }: MyButtonProps) => {
  return (
    <Pressable
      style={{
        backgroundColor: '#3498db',
        padding: 16,
        margin: 10,
        borderRadius: 8,
      }}
      onPress={() => onPress()}>
      <Text style={{ color: 'white', fontSize: 24 }}>
        {children || title}
      </Text>
    </Pressable>
  );
};

export default MyButton;