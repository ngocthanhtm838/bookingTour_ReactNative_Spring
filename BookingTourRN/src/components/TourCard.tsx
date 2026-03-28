import React from 'react';
import {View, Text, Image, StyleSheet, TouchableOpacity, Dimensions} from 'react-native';
import {COLORS, SIZES, responsive} from '../theme';
import {TourItem} from '../types';
import {formatVND} from '../utils/format';

const CARD_WIDTH = (Dimensions.get('window').width - 48) / 2;

interface Props {
  item: TourItem;
  onPress: () => void;
  onFavoriteToggle?: (toFav: boolean) => void;
  removalMode?: boolean;
}

const TourCard: React.FC<Props> = ({item, onPress, onFavoriteToggle, removalMode}) => (
  <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
    {item.thumbnail ? (
      <Image
        source={{uri: item.thumbnail}}
        style={styles.image}
      />
    ) : (
      <View style={styles.imagePlaceholder} />
    )}
    <View style={styles.info}>
      <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
      <Text style={styles.price}>{formatVND(item.priceAdult)}</Text>
      <Text style={styles.subtitle} numberOfLines={1}>
        {item.durationDays ? `${item.durationDays}N` : ''}{item.departurePlace ? ` • ${item.departurePlace}` : ''}
      </Text>
    </View>
    {onFavoriteToggle && (
      <TouchableOpacity
        style={styles.favBtn}
        onPress={() => {
          if (removalMode) onFavoriteToggle(false);
          else onFavoriteToggle(!item.isFavorite);
        }}>
        <Text style={styles.star}>{item.isFavorite ? '★' : '☆'}</Text>
      </TouchableOpacity>
    )}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radius,
    marginBottom: responsive(12),
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  image: {width: '100%', height: responsive(120), resizeMode: 'cover'},
  imagePlaceholder: {width: '100%', height: responsive(120), backgroundColor: COLORS.border},
  info: {padding: responsive(10)},
  name: {fontSize: responsive(13), fontWeight: '700', color: COLORS.text, marginBottom: 4},
  price: {fontSize: responsive(13), fontWeight: '700', color: COLORS.primary},
  subtitle: {fontSize: responsive(11), color: COLORS.textLight, marginTop: 2},
  favBtn: {position: 'absolute', top: 8, right: 8, padding: 4},
  star: {fontSize: responsive(22), color: COLORS.star},
});

export default TourCard;
