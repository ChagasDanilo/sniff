import { memo, useEffect, useMemo, useRef, useState } from 'react';

import { Icon } from '../Icon';
import { TextInput } from './TextInput';
import { SearchTextInputProps } from './types';

export const SearchTextInput = memo(SearchTextInputA);
function SearchTextInputA({ onSearch, ...props }: SearchTextInputProps) {
  const [searchText, setSearchText] = useState('');
  const memoSearchText = useMemo(() => searchText, [searchText]);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSearch = (text: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      onSearch(text);
    }, 500);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef?.current);
      }
    };
  }, []);

  return (
    <TextInput
      {...props}
      onChangeText={(text) => {
        handleSearch(text);
        setSearchText(text);
      }}
      onSubmitEditing={() => onSearch(searchText)}
      value={memoSearchText}
      LeftComponent={
        <Icon
          onPress={() => onSearch(searchText)}
          color="textOpacity"
          name="search"
        />
      }
      placeholder={props?.placeholder || 'Search'}
    />
  );
}
