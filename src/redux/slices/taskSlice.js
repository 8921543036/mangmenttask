import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { db } from '../../services/firebase';
import { 
  ref, 
  push, 
  set, 
  get, 
  update, 
  remove, 
  query, 
  orderByChild, 
  equalTo
} from 'firebase/database';

// Thunks
export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (userId, { rejectWithValue }) => {
    try {
      const tasksRef = ref(db, 'tasks');
      const q = query(tasksRef, orderByChild('userId'), equalTo(userId));
      const snapshot = await get(q);
      
      const tasks = [];
      if (snapshot.exists()) {
        snapshot.forEach((childSnapshot) => {
          tasks.push({ id: childSnapshot.key, ...childSnapshot.val() });
        });
      }
      
      return tasks.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addTask = createAsyncThunk(
  'tasks/addTask',
  async (taskData, { rejectWithValue }) => {
    try {
      const tasksRef = ref(db, 'tasks');
      const newTaskRef = push(tasksRef);
      const taskWithTimestamp = {
        ...taskData,
        createdAt: Date.now(),
      };
      await set(newTaskRef, taskWithTimestamp);
      return { id: newTaskRef.key, ...taskWithTimestamp };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateTask = createAsyncThunk(
  'tasks/updateTask',
  async ({ id, updates }, { rejectWithValue }) => {
    try {
      const taskRef = ref(db, `tasks/${id}`);
      await update(taskRef, updates);
      return { id, updates };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (id, { rejectWithValue }) => {
    try {
      const taskRef = ref(db, `tasks/${id}`);
      await remove(taskRef);
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: [],
  status: 'idle', 
  error: null,
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const { id, updates } = action.payload;
        const existingTask = state.items.find(task => task.id === id);
        if (existingTask) {
          Object.assign(existingTask, updates);
        }
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter(task => task.id !== action.payload);
      });
  },
});

export default taskSlice.reducer;

