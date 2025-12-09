import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";



 export const featchWeather = createAsyncThunk(
    "weatherApi/fetchweather",async()=>{
    console.log("hellllo calling fetchweather ")
   const response = await 
   axios.get(
      "https://api.openweathermap.org/data/2.5/weather?lat=44.34&lon=10.99&appid=05f92e5f799f88b73c0c26a199aa96ab",
        // {
        //   cancelToken :new axios.CancelToken((c)=>{
        //       canselAxios = c;
        //   }),
        // }
    );
    const responseTemp = Math.round(
      response.data.main.temp - 272.15)

      const min = Math.round(
      response.data.main.temp_min - 272.15 )

       const max = Math.round(
      response.data.main.temp_max  - 272.15)

       const description =
      response.data.weather[0].description 

      const icon_ =
      response.data.weather[0].icon 


    //   console.log(response)
    //   console.log(min)
    //   console.log(max)
    //   console.log(description)
    //   setTemp({number:responseTemp , 
    //           min:min,
    //           max:max,
    //           description:description,
    //           icon: `//openweathermap.org/img/wn/${icon}@2x.png`})
      
    return {responseTemp,min,max,description,icon: `//openweathermap.org/img/wn/${icon_}@2x.png`}
    });

    
 
    

const weatherApiSlice = createSlice({
    name :"weathweApi",

    initialState:{
        result:"empty",
        weather:{},
        isLoading:false,
    },
    reducers:{
        changeResultL:(state,action)=>{
            state.result="change";
        },

    },

    extraReducers(builder){
        builder.addCase(featchWeather.pending,(state,action)=>{
            console.log("sedraaaaa resave  eatherApi/fetchweather/pending ");
            console.log(state,action);
            state.isLoading=true;
        }).addCase(featchWeather.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.weather = action.payload;
        }).addCase(featchWeather.rejected,(state,action)=>{
            state.isLoading= false;
        });
    }
})

export const {changeResultL} = weatherApiSlice.actions;
export default weatherApiSlice.reducer;