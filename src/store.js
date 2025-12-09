import { configureStore } from "@reduxjs/toolkit"
//todo:import the need slices
import weatherApiSliceReaducer from "./weatherApiSlice"
export default configureStore({
    reducer:{ weather :weatherApiSliceReaducer},
})