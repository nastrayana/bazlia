import React from 'react';
import MediaQuery, { MediaQueryProps } from 'react-responsive';
import { lg, md, sizes, sm, xl } from './BootstrapConsts';

export enum Aim {
  Up = 'up',
  Down = 'down',
  Only = 'only',
}

export enum Breakpoint {
  XS = 'xs',
  SM = 'sm',
  MD = 'md',
  LG = 'lg',
  XL = 'xl',
}

interface BootstrapMediaQuery extends MediaQueryProps {
  breakpoint?: Breakpoint;
  aim?: Aim;
  children?: JSX.Element;
}

// @ts-ignore
const BootstrapMediaQuery: React.FC<BootstrapMediaQuery> = (props: BootstrapMediaQuery) => {
  const { aim, breakpoint, children, ...otherProps } = props;

  // breakpoint and up
  if (aim === Aim.Up) {
    return (
      <MediaQuery {...otherProps} minWidth={sizes[breakpoint!] + 1}>
        {children}
      </MediaQuery>
    );
  }

  // breakpoint and down
  if (aim === Aim.Down) {
    return (
      <MediaQuery {...otherProps} maxWidth={sizes[breakpoint!] || 'xl'}>
        {children}
      </MediaQuery>
    );
  }

  // breakpoint only
  if (aim === Aim.Only) {
    if (breakpoint === Breakpoint.XS) {
      return (
        <MediaQuery {...otherProps} maxWidth={sm}>
          {children}
        </MediaQuery>
      );
    }
    if (breakpoint === Breakpoint.SM) {
      return (
        <MediaQuery {...otherProps} minWidth={sm} maxWidth={md}>
          {children}
        </MediaQuery>
      );
    }
    if (breakpoint === Breakpoint.MD) {
      return (
        <MediaQuery {...otherProps} minWidth={md} maxWidth={lg}>
          {children}
        </MediaQuery>
      );
    }
    if (breakpoint === Breakpoint.LG) {
      return (
        <MediaQuery {...otherProps} minWidth={lg} maxWidth={xl}>
          {children}
        </MediaQuery>
      );
    }
    if (breakpoint === Breakpoint.XL) {
      return (
        <MediaQuery {...otherProps} minWidth={xl}>
          {children}
        </MediaQuery>
      );
    }
    return null;
  }
};

BootstrapMediaQuery.defaultProps = {
  breakpoint: Breakpoint.XS,
  aim: Aim.Up,
};

export default BootstrapMediaQuery;
