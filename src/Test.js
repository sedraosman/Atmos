import * as React from 'react';
import Typography from '@mui/material/Typography';
import CloudIcon from '@mui/icons-material/Cloud';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import axios from 'axios';
//use
import { useEffect,useState } from 'react';

//libaries
import moment from 'moment/moment';
import 'moment/locale/ar'; // ✅ Important: load Arabic locale data
import 'moment/locale/en-gb'; // optional

//mui
import CircularProgress from '@mui/material/CircularProgress';
//translate
import { useTranslation } from 'react-i18next';
import i18n from './i18n.js';
//redux import 
import { useDispatch, useSelector } from 'react-redux';
import { featchWeather } from './weatherApiSlice';


moment.locale("ar");

let canselAxios= null;
export default function Test() {





const dispatch = useDispatch();
const result = useSelector((state)=>{
  console.log(state)
  return state.result
})

const isLoading = useSelector((state)=>{
  return state.weather.isLoading
})

const temp = useSelector((state)=>{
  return state.weather.weather
})


const { t, i18n } = useTranslation();
//state
const[local,setLocal]=useState("ar")
const [dateTime,setDateTime]=useState({
day:"" ,
time:""
})
// const [temp ,setTemp] = useState({
//   number:null,
//   description:"",
//   min:null,
//   max:null,
//   icon:null
// })
///event handeler
function handelLanguageClick(){
  if (local=="en"){
    setLocal("ar")
    i18n.changeLanguage("ar");
    moment.locale("ar");
  }
  else{
    setLocal("en")
    i18n.changeLanguage("en");
    moment.locale("en");
  }
   const time=moment().format('LT');
   const day= moment().format("MMM Do YY"); 
   setDateTime({day:day,time:time});
}
useEffect(()=>{
  console.log("hello")
  dispatch(featchWeather())
   i18n.changeLanguage(local);
},[])
  useEffect(()=>{
   
    const time=moment().format('LT');
    const day= moment().format("MMM Do YY"); 

    setDateTime({day:day,time:time});
})

  return (
   
      <Container maxWidth="xs" >
     {/* content contanir */}
      <div style={{height:"100vh",
                  display:"flex",
                  flexDirection:"column",
                   justifyContent:"center",
                   alignItems:"center"
                   ,}}> 
         {/* card div  */}

        <div
        dir={local == "ar" ? "rtl" : "ltr"}
         style={{background:"rgb(28 52 91 /36%)"
                    ,color:"white",
                    borderRadius:"15px",
                    boxShadow:"0px 11px 1px rgba(0,0,0,0.05)"
                   ,width:"100%"}}>
           {/* content */}
          <div style={{}}>
           {/* city & time */}
           <div style ={{display:"flex", 
                        justifyContent:"start",
                        alignItems:"end",
                        padding:"20px"}}>
               <Typography variant="h4" style={{marginLeft:"10px"}} >
                {t("London")}
                </Typography>
                 <Typography variant="h6"style={{marginLeft:"20px",paddingRight:"10px"}}  >
                 {dateTime.day} |  {dateTime.time}
                 
                </Typography>
           </div>
             {/*== city & time== */}
             <hr/>
             {/* container of dgr clouddd  */}
                <div style={{display:"flex",justifyContent:"space-around"}}>
             {/* degree and descriotion */}
             <div>
                {/* tmp */}
                <div 
                style={{
                  display:"flex",
                  justifyContent:"center",
                  alignItems:"center"
                }}>
                  { isLoading ?(<CircularProgress  style={{color:"white"}}/>)
                  : ("")
 }
                   
                <Typography variant="h1"
                   style={{textAlign:"left" ,margin:"10px"}} >
                {temp.responseTemp}
                </Typography>

                {/* todo:temp image  */}
                <img src={
                temp.icon
                  }/>
                </div>
                 {/*== tmp ==*/}
                <Typography variant="h6"
                   style={{}} >
                    {t(temp.description)}
                </Typography>
                  {/* min and max  */}

                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <h5>{t("min")} : {temp.min}</h5>
                    <h5>|</h5>
                    <h5>{t("max")}  : {temp.max}</h5>
                  </div>
                  {/* min and max  */}
             </div>
              {/* ==degree and descriotion ==*/}
                <CloudIcon style={{fontSize:"200px"}}/>
              {/* todo:temp image  */}
              </div>
              {/* ==container of dgr clouddd==  */}
          </div>
          {/* ==content== */}
        </div>

      {/* ==card div == */}
      {/* trn buuton */}
      <div style={{display:"flex",
                    justifyContent:"end",
                    width:"100%",
                    marginTop:"20px"}}>
       <Button style={{color:"white"}}variant="text" onClick={handelLanguageClick}>{local =="en" ? "Arabic":"انجليزي" }</Button>
      </div>
       {/*== trn button == */}
      </div>
      {/*  ==content contanir== */}
      </Container>
   
  );
}
