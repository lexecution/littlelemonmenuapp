import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Categories from '../components/Categories';
import Header from '../components/Header';
import Hero from '../components/Hero';
import MenuItem from '../components/MenuItem';
import useDebounce from '../hooks/useDebounce';
import { createTable, fetchMenu, filterMenuItems, getMenuItems, saveMenuItems } from '../services/database';
import { colors, fonts, scale } from '../theme';

const SEARCH_DELAY = 500;

const Separator = () => <View style={styles.separator} />;

export default function Home({ navigation }) {
  const insets = useSafeAreaInsets();
  const [menu, setMenu] = useState([]);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState([]);
  const debouncedQuery = useDebounce(query, SEARCH_DELAY);

  useEffect(() => {
    let active = true;

    const loadMenu = async () => {
      try {
        await createTable();
        const stored = await getMenuItems();
        if (stored.length === 0) {
          await saveMenuItems(await fetchMenu());
        }
      } catch {
        if (active) setHasError(true);
      }
      if (active) setIsReady(true);
    };

    loadMenu();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!isReady) return undefined;
    let active = true;

    filterMenuItems(debouncedQuery, selected)
      .then((items) => {
        if (active) setMenu(items);
      })
      .catch(() => {
        if (active) setMenu([]);
      });

    return () => {
      active = false;
    };
  }, [isReady, debouncedQuery, selected]);

  const toggleCategory = (id) => {
    setSelected((current) =>
      current.includes(id) ? current.filter((category) => category !== id) : [...current, id]
    );
  };

  const emptyMessage = hasError && menu.length === 0
    ? 'The menu could not be loaded. Check your connection and restart the app.'
    : 'No dishes match your search.';

  return (
    <View style={styles.container}>
      <Header showAvatar onAvatarPress={() => navigation.navigate('Profile')} />
      <FlatList
        data={menu}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <MenuItem item={item} />}
        ItemSeparatorComponent={Separator}
        ListHeaderComponent={
          <View>
            <Hero showSearch query={query} onChangeQuery={setQuery} />
            <Text style={styles.sectionTitle}>Order for delivery!</Text>
            <Categories selected={selected} onToggle={toggleCategory} />
            <View style={styles.divider} />
          </View>
        }
        ListEmptyComponent={isReady ? <Text style={styles.empty}>{emptyMessage}</Text> : null}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={{ paddingBottom: insets.bottom + scale(16) }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  sectionTitle: {
    paddingHorizontal: scale(17),
    paddingTop: scale(34),
    paddingBottom: scale(14),
    color: colors.black,
    fontFamily: fonts.extraBold,
    fontSize: scale(20),
    textTransform: 'uppercase',
  },
  divider: {
    height: 1,
    marginTop: scale(30),
    marginHorizontal: scale(17),
    backgroundColor: '#BFC3C2',
  },
  separator: {
    height: 1,
    marginHorizontal: scale(17),
    backgroundColor: colors.divider,
  },
  empty: {
    padding: scale(24),
    color: colors.primary1,
    fontFamily: fonts.medium,
    fontSize: scale(16),
    textAlign: 'center',
  },
});
