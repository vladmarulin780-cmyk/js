const countVowels = (word) => {
  const vowels = ['a', 'e', 'i', 'o', 'u'];
  const chars = word.toLowerCase().split(''); 
  const onlyVowels = chars.filter((ch) => vowels.includes(ch));
  return onlyVowels.length; 
};
