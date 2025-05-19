import { StylesConfig } from "react-select";
import { OptionType } from "./CreateDocument";

export const customComponents = {
    IndicatorSeparator: () => null
};

export const customStyles: StylesConfig<OptionType, false> = {
    control: (provided) => ({
        ...provided,
        maxHeight: '30px',
        width: '100%',
        maxWidth: '100px',
        minWidth: '70%',
        border: '1px solid black',
        borderRadius: '10px',
        fontSize: '16px',
        transition: 'none',
        '&:hover': {
            border: '2px solid black',
        },
        boxShadow: 'none',
    }),
    placeholder: (provided) => ({
        ...provided,
        color: 'gray',
    }),
    singleValue: (provided) => ({
        ...provided,
        color: 'black',
    }),
    option: (provided, state) => ({
        ...provided,
        backgroundColor: state.isFocused
        ? '#e0e0e0'
        : state.isSelected
        ? '#c0c0c0'
        : 'white',
        color: 'black',
        padding: '10px',
        fontWeight: state.isSelected ? 'bold' : 'normal',
        cursor: 'pointer',
        fontSize: '15px',
        // maxWidth: '70%',
    }),
};

export const itemStyles: StylesConfig<OptionType, false> = {
    control: (provided) => ({
        ...provided,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: 'none',
        borderRadius: '5px',
        fontSize: '16px',
        padding: '0 8px',
        boxShadow: 'none',
        width: '110%',
        minWidth: '110%',
        maxWidth: '110%',
        height: '30px',
        minHeight: '30px',
        maxHeight: '30px',
    }),
    valueContainer: (provided) => ({
        ...provided,
        display: 'flex',
        alignItems: 'center',
        padding: '0',
        height: '100%',
    }),
    input: (provided) => ({
        ...provided,
        margin: 0,
        padding: 0,
    }),
    placeholder: (provided) => ({
        ...provided,
        color: 'gray',
        display: 'flex',
        alignItems: 'center',
    }),
    singleValue: (provided) => ({
        ...provided,
        color: 'black',
        display: 'flex',
        alignItems: 'center',
    }),
    indicatorsContainer: (provided) => ({
        ...provided,
        display: 'flex',
        alignItems: 'center',
        padding: 0,
        height: '100%',
    }),
    dropdownIndicator: (provided) => ({
        ...provided,
        padding: 0,
        display: 'flex',
        alignItems: 'center',
    }),
    option: (provided, state) => ({
        ...provided,
        backgroundColor: state.isFocused
        ? '#e0e0e0'
        : state.isSelected
        ? '#c0c0c0'
        : 'white',
        color: 'black',
        padding: '10px',
        fontWeight: state.isSelected ? 'bold' : 'normal',
        cursor: 'pointer',
        fontSize: '13px',
    }),
};
