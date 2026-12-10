import { FormHelperText, Grid, InputLabel, MenuItem, Select, TextField } from "@mui/material";
import { useEffect } from "react";
import ActorSelect from "./ActorSelect";
import KettleSelect from "./KettleSelect";
import FermenterSelect from "./FermenterSelect";
import SensorSelect from "./SensorSelect";

const SelectInput = ({ label, description="", options=[], value, onChange }) => {
    return (
      <>
        <InputLabel shrink id="demo-simple-select-placeholder-label-label">
          {label}
        </InputLabel>
        <Select variant="standard" fullWidth labelId="demo-simple-select-label" id="demo-simple-select" value={value} onChange={onChange}>
        <MenuItem key="actor-non" value="">---</MenuItem>
          {options.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </Select>
        <FormHelperText>{description}</FormHelperText>
      </>
    );
  };


const PropsEdit = ({ config, onChange = () => {}, data={}}) => {
  useEffect(() => {}, [config, data]);
  //console.log(config)
  if (!config) {
    return <></>;
  }
  
  const render_input = (item) => {
    const val = data[item.label] ?? "";
    switch (item.type) {
      case "select":
        //console.log(1,item.description)
        return <SelectInput description={item.description} label={item.label} options={item.options} value={val} onChange={(e) => onChange(item.label, e.target.value)} />;
      case "kettle":
        return <KettleSelect description={item.description} value={val} onChange={(e) => onChange(item.label, e.target.value)} />;
      case "fermenter":
        return <FermenterSelect description={item.description} value={val} onChange={(e) => onChange(item.label, e.target.value)} />;
      case "sensor":
        return <SensorSelect description={item.description} value={val} onChange={(e) => onChange(item.label, e.target.value)} />;
      case "actor":
        return <ActorSelect description={item.description} value={val} onChange={(e) => onChange(item.label, e.target.value)} />;
      case "number":
        return <TextField variant="standard" helperText={item.description}  value={val} onChange={(e) => onChange(item.label, e.target.value)} type="number" label={item.label} fullWidth/>;
      default:
        return <TextField variant="standard" helperText={item.description} value={val} onChange={(e) => onChange(item.label, e.target.value)} label={item.label} fullWidth/>;
    }
  };

  return (
    <>
      {config.map((item) => (
        <Grid item  lg={2} sm={4} xs={12} md={6} key={item.label}>
          {render_input(item)}
        </Grid>
      ))}
    </>
  );
};

export const initialProps = (config) => {
  const draft = {};
  (config || []).forEach((item) => {
    if (!item || !item.label) {
      return;
    }
    if (item.default_value !== null && item.default_value !== undefined) {
      draft[item.label] = item.default_value;
    }
  });
  return draft;
};

export default PropsEdit;
