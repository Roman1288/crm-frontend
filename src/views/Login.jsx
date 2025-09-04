//Login es un componente que mandaremos llamar en App.jsx

import { useState } from "react";

// InputAdornment es para poner un icono dentro del input
// IconButton es para que el icono sea clickeable
import { Typography, Box, FormControl, InputLabel, OutlinedInput, Button, InputAdornment, IconButton } from "@mui/material";
import {  stylesGlobals, 
          stylesImageBackground, 
          stylesHeaderForm, 
          stylesImageContainer,
          stylesFormContainer, 
          stylesFormHeaderTitle,
          stylesFormHeaderSubtitle,
          stylesFormHeaderText,
          stylesFormControlContainer,
          stylesFormLabel,
          stylesFormOutlinedInput,
          stylesFormButton} from "./styles/styles.js";

//Iconos de Material UI que van en el input de la contraseña para mostrar y ocultar la contraseña
import { Visibility, VisibilityOff } from "@mui/icons-material";

import backgroundImage from "../assets/loginImage.jpg";

//sfc es un snippet para crear un componente funcional
const Login = () => {

  //Se creará un estado donde se guardarán correo y contraseña.
  const [auth, setAuth] = useState({
    correo: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  //Desestructuramos auth para no tener que poner auth.correo y auth.password
  const { correo, password } = auth;

  //Por convensión siempre que haya un evento se pone la palabra on, luego el nombre del evento y de ahi lo que va a manejar.
  const onChangeFormulario = event => {
    setAuth({
      ...auth,
      [event.target.name]: event.target.value //Con esto se actualiza el estado (correo o password dependiendo de cual se modifique. Es como si pusiera correo: "lg88@gmail.com". Con el name sabra si es correo o contraseña.
    });
    console.log(event.target.value);
  };

  //Por convensión cuando aparece la palabra handle es que va a manejar algo
  //En este caso manejará el click del icono para mostrar u ocultar la contraseña
  //Seria handle-evento-loQueVaAHacer
  const handleClickShowPassword = () => {
    //Toggle de showPassword (Booleano)
    setShowPassword(showPassword => !showPassword);
  };

  const onSubmit = event => {
    event.preventDefault(); //Previene que se recargue la página al enviar el formulario
    if (correo === "" || password === "") {
      console.log("Todos los campos son obligatorios");
      return;
    }
    console.log("Enviando formulario");
    console.log(auth);
  }; //Esta función se ejecutará cuando se envie el formulario

  //Box es un div que tiene la capacidad de usar sx (estilos de Material UI)
  //component es para decirle que tipo de etiqueta html es (div, form, header, section, article, etc)
  //sx es para los estilos

  return (
    <Box component="div" sx={stylesGlobals}>
      <Box component="div" sx={ stylesImageContainer }>
        <img src={backgroundImage} alt="Imagen de login" style={stylesImageBackground}/>
      </Box>

      <Box
        component="form"
        onSubmit={(e) => onSubmit(e)}
        sx={ stylesFormContainer }
      >
        <Box component="header" sx={stylesHeaderForm}>
          <Typography sx={ stylesFormHeaderTitle }>
            CRM APP
          </Typography>
          <Typography sx={ stylesFormHeaderSubtitle }>
            Inicia sesión
          </Typography>
          <Typography sx={ stylesFormHeaderText } >
            Introduce tu correo y contraseña
          </Typography>
        </Box>

        <FormControl variant="standard" sx={ stylesFormControlContainer }>
          <InputLabel shrink sx={ stylesFormLabel }>
            Correo
          </InputLabel>
          {/* El name es como lo tengo en la base de datos */}
          <OutlinedInput sx={ stylesFormOutlinedInput } name="correo" value={correo} onChange={(event) => onChangeFormulario(event)}/> 
          {/*Si no lo pongo así la función se ejecuta y no espera a que haya un cambio o yo escriba, de este modo espera un evento.*/}
        </FormControl>

        <FormControl variant="standard" sx={ stylesFormControlContainer }>
          <InputLabel shrink sx={ stylesFormLabel }>
            Contraseña
          </InputLabel>
          {/* El name es como lo tengo en la base de datos */}
          <OutlinedInput
          sx={ stylesFormOutlinedInput }
          name="password"
          value={password}
          type={showPassword ? "text" : "password"} //Si showPassword es true el tipo será text (se ve la contraseña) si no es password (no se ve la contraseña)
          onChange={(event) => onChangeFormulario(event)}
          endAdornment={
            <InputAdornment>
              <IconButton onClick={handleClickShowPassword}>
                { showPassword ? <VisibilityOff /> : <Visibility /> }
              </IconButton>
            </InputAdornment>
          }/>
        </FormControl>

        <Box component="div" sx={ stylesFormControlContainer } >
          <Button variant="contained" type="submit" sx={ stylesFormButton }>
            Iniciar sesión
          </Button>
        </Box>

      </Box>
    </Box>
  );
};
 
export default Login;