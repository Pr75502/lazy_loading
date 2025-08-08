import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const initialState = {
  images: [],
  loading: false,
  error: null,
  page: 1,
};

export const fetchImages = createAsyncThunk('images/fetchImages', async (page) => {
  const response = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=10`);
  return response.data;
});

const imageSlice = createSlice({
  name: 'images',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchImages.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchImages.fulfilled, (state, action) => {
        state.loading = false;
        const newImages = action.payload.filter(newImage => {
          return !state.images.some(existingImage => existingImage.id === newImage.id);
        });
        state.images = [...state.images, ...newImages];
        state.page = state.page + 1;
      })
      .addCase(fetchImages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default imageSlice.reducer;
