import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import { Paper } from "@material-ui/core";

const useStyles = makeStyles((theme) => ({
  root: {
    display: "flex",
    justifyContent: "center",
    maxWidth: "100%",
  },
  paper: {
    margin: theme.spacing(1),
    width: (props) => `min(${props.width}px, calc(100vw - 32px))`,
    maxWidth: "100%",
    height: "auto",
    maxHeight: "90vh",
    overflow: "hidden",
    borderRadius: "var(--radius-dialog)",
    fontFamily: "var(--font-primary)",
    fontSize: "14px",
    userSelect: "none",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
  },
  body: {
    width: "100%",
    padding: "20px 26px 12px",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    overflowY: "auto",
    flex: "1 1 auto",
    minHeight: 0,
  },
  bodyNoFooter: {
    paddingBottom: "22px",
  },
  footer: {
    width: "100%",
    padding: "10px 26px 18px",
    boxSizing: "border-box",
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    flexShrink: 0,
  },
}));

const DetailDialogShell = ({ width = 480, footer, children }) => {
  const classes = useStyles({ width });

  return (
    <div className={classes.root}>
      <Paper elevation={0} className={classes.paper}>
        <div
          className={`${classes.body} ${footer ? "" : classes.bodyNoFooter}`}
        >
          {children}
        </div>
        {footer && <div className={classes.footer}>{footer}</div>}
      </Paper>
    </div>
  );
};

export default React.memo(DetailDialogShell);
