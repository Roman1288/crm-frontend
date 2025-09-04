export const stylesGlobals = {
  display: { xs: "block", md: "grid" },
  gridTemplateColumns: "repeat(2, 1fr)",
  height: "100dvh",
};

export const stylesImageBackground = {
  display: "block",
  width: "100%",
  height: "100vh",
  objectFit: "cover"
};

export const stylesHeaderForm = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
}; 

export const stylesImageContainer = {
  display: { xs: "none", md: "block" },
  position: "relative",
  width: "100%",
  height: "100%",
  "&::before": {
    content: '""',
    position: "absolute",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    width: "100%",
    height: "100%",
  }
};

export const stylesFormContainer = {
  padding: "40px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center"
};

export const stylesFormHeaderTitle = {
  color: "#3F3F3F",
  fontSize: "28px",
  marginTop: "30px",
  fontWeight: "bold"
};

export const stylesFormHeaderSubtitle = {
  color: "#3F3F3F",
  fontSize: "20px",
  marginTop: "30px",
  marginBottom: "20px",
  fontWeight: "bold"
};

export const stylesFormHeaderText = {
  color: "#949494",
  fontSize: "16px"
};

export const stylesFormControlContainer = {
  width: "100%"
};

export const stylesFormLabel = {
  fontSize: "20px",
  color: "#000"
};

export const stylesFormOutlinedInput = {
  width: "100%",
  marginBottom: "20px",
  marginTop: "20px"
};

export const stylesFormButton = {
  width: {
    xs: "100%",
    md: "40%"
  }
};  