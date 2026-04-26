# 🚕 Taxi App — Navis

Мобильное приложение для заказа такси и доставки. Разработано на **React Native + Expo**.

---

## 🚀 Запуск проекта

### 1. Установка зависимостей
```bash
yarn install
```

### 2. Запуск
```bash
# Общий запуск (сканируй QR в Expo Go)
yarn start

# Android
yarn android

# iOS
yarn ios
```

---

## 📁 Архитектура проекта

Проект построен по **Feature-Based Architecture** — каждая фича изолирована в своей папке.

```
src/
├── app/
│   ├── navigation/         # Навигация
│   │   ├── RootNavigator.tsx   # Корневой навигатор (Auth / Main)
│   │   ├── AuthStack.tsx       # Стек экранов авторизации
│   │   ├── MainStack.tsx       # Стек главных экранов
│   │   ├── BottomTabs.tsx      # Нижние табы
│   │   ├── OrdersStack.tsx     # Стек заказов
│   │   └── ProfileStack.tsx    # Стек профиля
│   └── store/
│       ├── useAuthStore.ts     # Стор авторизации
│       ├── useOrdersStore.ts   # Стор заказов
│       └── useUserStore.ts     # Стор пользователя
│
├── features/
│   ├── auth/               # Экраны авторизации
│   │   ├── PhoneScreen.tsx         # Ввод номера телефона
│   │   ├── CodeScreen.tsx          # Ввод SMS-кода
│   │   ├── PasswordScreen.tsx      # Создание пароля
│   │   ├── NameScreen.tsx          # Ввод имени
│   │   ├── LoginScreen.tsx         # Вход в аккаунт
│   │   └── ForgotPasswordScreen.tsx # Восстановление пароля
│   ├── home/               # Главный экран
│   ├── orders/             # Заказы
│   └── profile/            # Профиль
│
└── shared/
    ├── api/
    │   └── authApi.ts      # API запросы авторизации
    ├── components/         # Переиспользуемые компоненты
    ├── lib/
    │   └── tokenStorage.ts # Безопасное хранение токенов
    └── theme/              # Цвета, типографика
```

---

## 🔐 Авторизация

Авторизация реализована через **SMS OTP** с REST API `https://ego.kg/api`.

### Флоу регистрации:
```
PhoneScreen → (POST send-code) → CodeScreen → (POST verify-code) → PasswordScreen → NameScreen → MainStack
```

### Флоу входа:
```
LoginScreen → (POST send-code) → CodeScreen → (POST verify-code) → MainStack
```

### Флоу восстановления пароля:
```
ForgotPasswordScreen → (POST send-code) → CodeScreen → PasswordScreen → LoginScreen
```

### API эндпоинты:
| Метод | URL | Описание |
|-------|-----|----------|
| POST | `/api/users/send-code/` | Отправить SMS-код |
| POST | `/api/users/verify-code/` | Подтвердить код → получить токен |
| PATCH | `/api/users/profile-update/` | Обновить профиль (имя) |
| POST | `/api/users/logout/profile` | Выход |

---

## 📦 Библиотеки

| Библиотека | Версия | Назначение |
|-----------|--------|------------|
| `expo` | ~54.0.33 | Основной фреймворк |
| `react-native` | 0.81.5 | UI компоненты |
| `@react-navigation/native` | ^7.2.2 | Навигация |
| `@react-navigation/native-stack` | ^7.14.12 | Stack навигация |
| `@react-navigation/bottom-tabs` | ^7.15.10 | Tab навигация |
| `zustand` | ^5.0.12 | Глобальный стейт менеджмент |
| `expo-secure-store` | ~15.0.8 | Безопасное хранение токенов |
| `react-native-safe-area-context` | ~5.6.0 | Safe area отступы |
| `react-native-screens` | ~4.16.0 | Нативные экраны |

---

## ⚠️ Известные проблемы

SMS-сообщения не доставляются на некоторые номера в процессе разработки — проблема на стороне SMS-провайдера бэкенда. Интеграция с API реализована полностью, код корректно отправляет запросы и обрабатывает ответы.

---

## 🛠 Стек технологий

- **React Native** + **Expo**
- **TypeScript**
- **Zustand** — state management
- **React Navigation** — навигация
- **expo-secure-store** — хранение JWT токенов
