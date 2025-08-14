// Deduplicator code for Saka Shingirai Madzudzo

const sample_json = [
  {
    id: 1,
    unique_key: "abc1234567890def",
    uuid: "ABCD-001010",
    data: {
      entries: [1, 2, 3],
    },
  },
  {
    id: 2,
    unique_key: "xyz9876543210ghi",
    uuid: "CDBA-908978",
    data: {
      entries: [4, 5],
    },
  },
  {
    id: 3,
    unique_key: "abc1234567890ddf",
    uuid: "ABCD-001010",
    data: {
      entries: [1, 2, 3],
    },
  },
];

export const deduplicator = () => {
  const found_combinations: string[] = [];
  const temp = sample_json.map((obj) => {
    const combination = obj.uuid + obj.unique_key.substring(0, 9);
    if (!found_combinations.includes(combination)) {
      found_combinations.push(combination);
      return obj;
    }
  });
  const result = temp.filter((obj) => !!obj);
  console.log(result);
};
