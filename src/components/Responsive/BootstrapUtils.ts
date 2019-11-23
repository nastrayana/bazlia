import { Aim, Breakpoint } from './BootstrapMediaQuery';
import debounce from 'lodash/debounce';
import { sizes as SIZES } from './BootstrapConsts';

export const getWindowsSize = () => {
  return {
    width: document.body.clientWidth,
    height: document.body.clientHeight,
  };
};

export const resizeListener = () => {
  window.addEventListener('resize', debounce(getWindowsSize, 500));
};

export const removeListenner = () => {
  window.removeEventListener('resize', debounce(getWindowsSize, 500));
};

export const mediaQueryCheck = (aim: Aim, breakpoint: Breakpoint) => {
  const currentSize = getWindowsSize();
  if (aim === 'up') {
    return SIZES[breakpoint] <= currentSize.width;
  } else if (aim === 'down') {
    return SIZES[breakpoint] >= currentSize.width;
  } else if (aim === 'only') {
    return SIZES[breakpoint] === currentSize.width;
  }
};
