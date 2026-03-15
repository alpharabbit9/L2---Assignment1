# TypeScript Assignment - Problem Solving

## Blog Post (Interview Questions)

---

## 1. What are some differences between Interfaces and Types in TypeScript?

TypeScript আধুনিক JavaScript ডেভেলপমেন্টে **type safety** এবং কোড maintain করা সহজ করে। বিশেষ করে **Interfaces, Types, Union Types, এবং Intersection Types** ডেভেলপারদের শক্তিশালী টাইপ সিস্টেম ব্যবহার করতে সাহায্য করে। নিচে এগুলো নিয়ে সংক্ষেপে আলোচনা করা হলো।

### Interface এবং Type এর মধ্যে পার্থক্য

TypeScript এ **Interface** এবং **Type** দুটোই ডাটা স্ট্রাকচার বা object এর **shape** নির্ধারণ করতে ব্যবহৃত হয়। তবে এদের মধ্যে কিছু গুরুত্বপূর্ণ পার্থক্য আছে।

---

### 1. Declaration Merging

**Interface** একই নাম ব্যবহার করে একাধিকবার declare করা যায় এবং সেগুলো automatically merge হয়ে যায়। কিন্তু **Type** এ এটি সম্ভব নয়।

```ts
interface User {
  name: string;
}

interface User {
  age: number;
}

const user: User = {
  name: "Rifat",
  age: 22
};
```

এখানে দুইটি `User` interface একত্রে merge হয়েছে।

কিন্তু `type` ব্যবহার করলে error হবে।

---

### 2. Object Structure এর জন্য বেশি ব্যবহৃত

**Interface** সাধারণত object structure define করার জন্য বেশি ব্যবহার করা হয়।

```ts
interface Product {
  id: number;
  name: string;
  price: number;
}
```

---

### 3. Type বেশি Flexible

`type` দিয়ে শুধু object নয়, **primitive, union, tuple, intersection** ইত্যাদিও define করা যায়।

```ts
type ID = string | number;
```

---

## 2. Provide an example of using Union and Intersection Types in TypeScript

### Union Type

Union type ব্যবহার করা হয় যখন একটি variable একাধিক টাইপের যেকোনো একটি হতে পারে।

```ts
type UserId = string | number;

let id: UserId;

id = "abc123";
id = 1001;
```

এখানে `id` হতে পারে **string অথবা number**।

---

### Intersection Type

Intersection type ব্যবহার করা হয় যখন একাধিক টাইপকে combine করে একটি নতুন টাইপ তৈরি করা হয়।

```ts
type Person = {
  name: string;
};

type Employee = {
  employeeId: number;
};

type Staff = Person & Employee;

const staff1: Staff = {
  name: "Rifat",
  employeeId: 101
};
```

এখানে `Staff` টাইপে **Person এবং Employee দুইটির properties থাকতে হবে**।

---

## Conclusion

TypeScript এ **Interface** এবং **Type** দুটোই গুরুত্বপূর্ণ। Interface সাধারণত object structure define করতে ব্যবহার করা হয়, আর **Type বেশি flexible হওয়ায় union, intersection সহ অনেক complex type তৈরি করা যায়**।

অন্যদিকে:

- **Union Type** একটি variable কে একাধিক টাইপের যেকোনো একটি হতে দেয়  
- **Intersection Type** একাধিক টাইপকে combine করে নতুন টাইপ তৈরি করে  

এই ফিচারগুলো ব্যবহার করলে কোড আরও **type-safe, readable এবং maintainable** হয়।