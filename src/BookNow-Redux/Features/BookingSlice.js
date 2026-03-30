import { createSlice } from '@reduxjs/toolkit';

const INCENSE_PRICE = 8;
const FRAGRANCE_PRICE = 4;

const initialState = {
  step: 1,
  selectedService: null,
  cart: [],
  steam: false,
  incense: false,
  oudConfirmed: false,
  selectedOud: null,
  perfume: false,
  selectedFragrance: null,
  perfumeConfirmed: false,
  selectedPackaging: null,
  cardFrom: "",
  cardTo: "",
  couponCode: "",
};

const booknowSlice = createSlice({
  name: "booknow",
  initialState,
  reducers: {
    // Step
    setStep: (state, action) => {
      state.step = action.payload;
    },
    nextStep: (state) => {
      state.step += 1;
    },
    prevStep: (state) => {
      state.step -= 1;
    },

    // Service
    setSelectedService: (state, action) => {
      state.selectedService = action.payload;
    },

    // Cart
    addItem: (state, action) => {
      const existing = state.cart.find(item => item.id === action.payload.id);
      if (existing) {
        existing.qty += 1;
      } else {
        state.cart.push({ ...action.payload, qty: 1 });
      }
    },
    increaseQty: (state, action) => {
      const item = state.cart.find(item => item.id === action.payload);
      if (item) item.qty += 1;
    },
    decreaseQty: (state, action) => {
      const item = state.cart.find(item => item.id === action.payload);
      if (item && item.qty > 1) {
        item.qty -= 1;
      } else if (item && item.qty === 1) {
        state.cart = state.cart.filter(i => i.id !== action.payload);
      }
    },
    removeItem: (state, action) => {
      state.cart = state.cart.filter(item => item.id !== action.payload);
    },

    // Steam
    setSteam: (state, action) => {
      state.steam = action.payload;
    },

    // Incense
    setIncense: (state, action) => {
      state.incense = action.payload;
      if (!action.payload) {
        state.oudConfirmed = false;
        state.selectedOud = null;
      }
    },
    setOudConfirmed: (state, action) => {
      state.oudConfirmed = action.payload;
    },
    setSelectedOud: (state, action) => {
      state.selectedOud = action.payload;
    },

    // Perfume
    setPerfume: (state, action) => {
      state.perfume = action.payload;
      if (!action.payload) {
        state.selectedFragrance = null;
        state.perfumeConfirmed = false;
      }
    },
    setSelectedFragrance: (state, action) => {
      state.selectedFragrance = action.payload;
    },
    setPerfumeConfirmed: (state, action) => {
      state.perfumeConfirmed = action.payload;
    },

    // Packaging
    setSelectedPackaging: (state, action) => {
      state.selectedPackaging = action.payload;
    },

    // Card
    setCardFrom: (state, action) => {
      state.cardFrom = action.payload;
    },
    setCardTo: (state, action) => {
      state.cardTo = action.payload;
    },

    // Coupon
    setCouponCode: (state, action) => {
      state.couponCode = action.payload;
    },

    // Reset
    resetForm: () => initialState,
  },
});

export const {
  setStep, nextStep, prevStep,
  setSelectedService,
  addItem, increaseQty, decreaseQty, removeItem,
  setSteam,
  setIncense, setOudConfirmed, setSelectedOud,
  setPerfume, setSelectedFragrance, setPerfumeConfirmed,
  setSelectedPackaging,
  setCardFrom, setCardTo,
  setCouponCode,
  resetForm,
} = booknowSlice.actions;

export default booknowSlice.reducer;