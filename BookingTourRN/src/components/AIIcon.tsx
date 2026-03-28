import React from 'react';
import {View} from 'react-native';

type Props = {
  name:
    | 'home'
    | 'tour'
    | 'favorites'
    | 'history'
    | 'profile'
    | 'tours'
    | 'bookings'
    | 'company'
    | 'users'
    | 'categories';
  size?: number;
  color?: string;
  focused?: boolean;
};

const AIIcon: React.FC<Props> = ({name, size = 22, color = '#333', focused}) => {
  const s = size;
  const c = color;
  const dim = {width: s, height: s};
  const stroke = focused ? 2.5 : 2;
  if (name === 'home')
    return (
      <View style={[{justifyContent: 'flex-end', alignItems: 'center'}, dim]}>
        <View
          style={{
            width: 0,
            height: 0,
            borderLeftWidth: s * 0.5,
            borderRightWidth: s * 0.5,
            borderBottomWidth: s * 0.45,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderBottomColor: c,
            position: 'absolute',
            top: 0,
          }}
        />
        <View
          style={{
            width: s * 0.9,
            height: s * 0.55,
            backgroundColor: c,
            borderRadius: s * 0.08,
            alignItems: 'center',
            justifyContent: 'flex-end',
          }}>
          <View
            style={{
              width: s * 0.22,
              height: s * 0.28,
              backgroundColor: '#fff',
              marginBottom: s * 0.08,
              borderRadius: s * 0.04,
            }}
          />
        </View>
      </View>
    );
  if (name === 'tour' || name === 'tours')
    return (
      <View style={[{justifyContent: 'center', alignItems: 'center'}, dim]}>
        <View
          style={{
            width: s * 0.7,
            height: s * 0.7,
            borderRadius: s * 0.35,
            borderWidth: stroke,
            borderColor: c,
            backgroundColor: '#fff',
          }}
        />
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            width: 0,
            height: 0,
            borderLeftWidth: s * 0.12,
            borderRightWidth: s * 0.12,
            borderTopWidth: s * 0.18,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderTopColor: c,
          }}
        />
      </View>
    );
  if (name === 'favorites')
    return (
      <View style={[{justifyContent: 'center', alignItems: 'center'}, dim]}>
        <View
          style={{
            position: 'absolute',
            width: s * 0.36,
            height: s * 0.36,
            borderRadius: s * 0.18,
            backgroundColor: c,
            left: s * 0.12,
            top: s * 0.18,
          }}
        />
        <View
          style={{
            position: 'absolute',
            width: s * 0.36,
            height: s * 0.36,
            borderRadius: s * 0.18,
            backgroundColor: c,
            right: s * 0.12,
            top: s * 0.18,
          }}
        />
        <View
          style={{
            position: 'absolute',
            width: s * 0.5,
            height: s * 0.5,
            backgroundColor: c,
            transform: [{rotate: '45deg'}],
            bottom: s * 0.12,
          }}
        />
      </View>
    );
  if (name === 'history')
    return (
      <View style={[{justifyContent: 'center', alignItems: 'center'}, dim]}>
        <View
          style={{
            width: s * 0.9,
            height: s * 0.9,
            borderRadius: s * 0.45,
            borderWidth: stroke,
            borderColor: c,
          }}
        />
        <View
          style={{
            position: 'absolute',
            width: stroke,
            height: s * 0.28,
            backgroundColor: c,
            top: s * 0.2,
          }}
        />
        <View
          style={{
            position: 'absolute',
            width: s * 0.22,
            height: stroke,
            backgroundColor: c,
            top: s * 0.44,
          }}
        />
      </View>
    );
  if (name === 'profile')
    return (
      <View style={[{justifyContent: 'center', alignItems: 'center'}, dim]}>
        <View
          style={{
            width: s * 0.45,
            height: s * 0.45,
            borderRadius: s * 0.225,
            backgroundColor: c,
            marginBottom: s * 0.05,
          }}
        />
        <View
          style={{
            width: s * 0.8,
            height: s * 0.35,
            backgroundColor: c,
            borderTopLeftRadius: s * 0.2,
            borderTopRightRadius: s * 0.2,
            borderBottomLeftRadius: s * 0.25,
            borderBottomRightRadius: s * 0.25,
          }}
        />
      </View>
    );
  if (name === 'bookings')
    return (
      <View style={[{justifyContent: 'center', alignItems: 'center'}, dim]}>
        <View
          style={{
            width: s * 0.9,
            height: s * 0.6,
            borderWidth: stroke,
            borderColor: c,
            borderRadius: s * 0.12,
            backgroundColor: '#fff',
          }}
        />
        <View
          style={{
            position: 'absolute',
            width: s * 0.5,
            height: stroke,
            backgroundColor: c,
          }}
        />
      </View>
    );
  if (name === 'company')
    return (
      <View style={[{justifyContent: 'flex-end', alignItems: 'center'}, dim]}>
        <View
          style={{
            width: s * 0.7,
            height: s * 0.7,
            borderWidth: stroke,
            borderColor: c,
            backgroundColor: '#fff',
          }}
        />
        <View
          style={{
            position: 'absolute',
            width: s * 0.12,
            height: s * 0.25,
            backgroundColor: c,
            bottom: s * 0.05,
          }}
        />
      </View>
    );
  if (name === 'users')
    return (
      <View style={[{justifyContent: 'center', alignItems: 'center'}, dim]}>
        <View
          style={{
            position: 'absolute',
            top: s * 0.08,
            left: s * 0.08,
            width: s * 0.34,
            height: s * 0.34,
            borderRadius: s * 0.17,
            backgroundColor: c,
          }}
        />
        <View
          style={{
            position: 'absolute',
            top: s * 0.12,
            right: s * 0.08,
            width: s * 0.28,
            height: s * 0.28,
            borderRadius: s * 0.14,
            backgroundColor: c,
            opacity: 0.9,
          }}
        />
        <View
          style={{
            position: 'absolute',
            bottom: s * 0.1,
            width: s * 0.9,
            height: s * 0.32,
            backgroundColor: c,
            borderTopLeftRadius: s * 0.22,
            borderTopRightRadius: s * 0.22,
            borderBottomLeftRadius: s * 0.18,
            borderBottomRightRadius: s * 0.18,
          }}
        />
      </View>
    );
  if (name === 'categories')
    return (
      <View style={[{justifyContent: 'center', alignItems: 'center'}, dim]}>
        <View
          style={{
            position: 'absolute',
            top: s * 0.18,
            width: s * 0.9,
            height: s * 0.6,
            backgroundColor: c,
            borderRadius: s * 0.1,
          }}
        />
        <View
          style={{
            position: 'absolute',
            top: s * 0.12,
            left: s * 0.12,
            width: s * 0.38,
            height: s * 0.18,
            backgroundColor: c,
            borderTopLeftRadius: s * 0.05,
            borderTopRightRadius: s * 0.05,
          }}
        />
        <View
          style={{
            position: 'absolute',
            top: s * 0.22,
            left: s * 0.18,
            width: s * 0.54,
            height: s * 0.04,
            backgroundColor: '#fff',
            opacity: 0.9,
          }}
        />
      </View>
    );
  return <View style={dim} />;
};

export default AIIcon;

