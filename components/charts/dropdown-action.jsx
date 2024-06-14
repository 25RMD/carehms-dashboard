'use client';

import { useState } from 'react';
import { Select } from 'rizzui';
import cn from '../../app/utils/class-names';
import { PiCalendarBlank, PiCaretDownBold } from 'react-icons/pi';

// Define prop types for DropdownAction
// Removed TypeScript specific syntax and replaced it with prop-types or plain JavaScript

export default function DropdownAction({
  options,
  onChange,
  className,
  prefixIconClassName,
  suffixIconClassName,
  selectClassName,
  dropdownClassName,
}) {
  const [viewType, setViewType] = useState(options[0]);

  function handleOnChange(data) {
    setViewType(data);
    onChange && onChange(data.value);
  }

  return (
    <Select
      variant="text"
      value={viewType.value}
      options={options}
      onChange={handleOnChange}
      displayValue={(selected) =>
        options.find((option) => option.value === selected)?.label
      }
      selectClassName={cn('py-1 px-2 leading-[32px] h-8 me-2', selectClassName)}
      optionClassName="py-1 px-2 leading-[32px] h-8"
      dropdownClassName={cn('w-32 p-2 gap-1 grid !z-0', dropdownClassName)}
      placement="bottom-end"
      prefix={
        <PiCalendarBlank
          className={cn('h-5 w-5 text-gray-500', prefixIconClassName)}
        />
      }
      suffix={
        <PiCaretDownBold className={cn('h-3 w-3', suffixIconClassName)} />
      }
      className={cn('w-auto', className)}
    />
  );
}
