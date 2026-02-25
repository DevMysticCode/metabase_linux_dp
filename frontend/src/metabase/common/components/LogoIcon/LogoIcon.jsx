import cx from "classnames";
import PropTypes from "prop-types";
import { Component } from "react";

import CS from "metabase/css/core/index.css";
import { PLUGIN_LOGO_ICON_COMPONENTS } from "metabase/plugins";

export class DefaultLogoIcon extends Component {
  static defaultProps = {
    height: 32,
  };
  static propTypes = {
    width: PropTypes.number,
    height: PropTypes.number,
    dark: PropTypes.bool,
    fill: PropTypes.string,
  };

  render() {
    const { dark, height, width, fill = "currentcolor" } = this.props;
    return (
      <svg
        width="100"
        height="100"
        viewBox="0 0 1196 444"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_606_1270)">
          <rect width="100" height="100" fill="#F7F9FA"></rect>
          <path
            d="M965.18 101C965.18 99.8954 966.075 99 967.18 99H1172.73C1173.83 99 1174.73 99.8954 1174.73 101V154.179C1174.73 155.284 1173.83 156.179 1172.73 156.179H967.18C966.075 156.179 965.18 155.284 965.18 154.179V101Z"
            fill="url(#paint0_linear_606_1270)"
          ></path>
          <rect
            x="963"
            y="231.312"
            width="215"
            height="57.1791"
            rx="2"
            fill="url(#paint1_linear_606_1270)"
          ></rect>
          <rect
            x="965.18"
            y="374.561"
            width="208.46"
            height="57.1791"
            rx="2"
            fill="url(#paint2_linear_606_1270)"
          ></rect>
          <path
            d="M655.781 432C643.385 432 637.188 426.189 637.188 414.568V116.139C637.188 104.518 643.385 98.707 655.781 98.707H734.805C794.305 98.707 834.436 106.067 855.199 120.787C876.117 135.352 886.576 157.82 886.576 188.189C886.576 209.417 878.751 225.842 863.102 237.463C847.607 249.084 832.577 255.824 818.012 257.684V258.381C832.112 259.311 848.691 266.438 867.75 279.764C886.809 293.089 896.338 311.915 896.338 336.242C896.338 364.753 884.717 387.84 861.475 405.504C838.232 423.168 799.883 432 746.426 432H655.781ZM705.055 375.289H738.988C771.837 375.289 794.15 372.423 805.926 366.689C817.857 360.956 823.822 349.335 823.822 331.826C823.822 315.402 816.927 304.09 803.137 297.893C789.501 291.54 768.118 288.363 738.988 288.363H705.055V375.289ZM705.055 233.512H735.502C755.49 233.512 774.161 230.025 791.516 223.053C809.025 216.08 817.779 205.234 817.779 190.514C817.779 179.048 812.898 170.37 803.137 164.482C793.53 158.439 770.985 155.418 735.502 155.418H705.055V233.512Z"
            fill="url(#paint3_linear_606_1270)"
          ></path>
          <path
            d="M500 99H563V429C563 430.657 561.657 432 560 432H503C501.343 432 500 430.657 500 429V99Z"
            fill="url(#paint4_linear_606_1270)"
          ></path>
          <g opacity="0.98">
            <path d="M252.5 10L192 117H317L252.5 10Z" fill="#5AA4ED"></path>
            <path d="M316.5 117L377 10H252L316.5 117Z" fill="#3D8CE0"></path>
            <path d="M376.5 10L316 117H441L376.5 10Z" fill="#044AD6"></path>
            <path d="M440.5 117L501 10H376L440.5 117Z" fill="#277BE3"></path>
            <path d="M380.5 224L441 117H316L380.5 224Z" fill="#032A80"></path>
            <path d="M316.5 117L256 224H381L316.5 117Z" fill="#031D59"></path>
            <path d="M320.5 331L381 224H256L320.5 331Z" fill="#02184A"></path>
            <path d="M256.5 224L196 331H321L256.5 224Z" fill="#3C8CE8"></path>
            <path d="M260.5 438L321 331H196L260.5 438Z" fill="#59A2EB"></path>
            <path d="M196.5 331L257 224H132L196.5 331Z" fill="#277BE3"></path>
            <path
              opacity="0.98"
              d="M127.5 10L67 117H192L127.5 10Z"
              fill="#031D59"
            ></path>
            <path d="M192.5 117L132 224H257L192.5 117Z" fill="#0446D4"></path>
            <path d="M132.5 224L193 117H68L132.5 224Z" fill="#02297D"></path>
            <path d="M67.5 117L128 10H3L67.5 117Z" fill="#02174D"></path>
          </g>
        </g>
        <defs>
          <linearGradient
            id="paint0_linear_606_1270"
            x1="965.18"
            y1="127.59"
            x2="1174.73"
            y2="127.59"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.185836" stopColor="#032880"></stop>
            <stop offset="0.758197" stopColor="#3C8CE8"></stop>
          </linearGradient>
          <linearGradient
            id="paint1_linear_606_1270"
            x1="963"
            y1="259.901"
            x2="1178"
            y2="259.901"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.18236" stopColor="#02184A"></stop>
            <stop offset="0.719144" stopColor="#0449D4"></stop>
          </linearGradient>
          <linearGradient
            id="paint2_linear_606_1270"
            x1="1145.02"
            y1="402.89"
            x2="985.162"
            y2="402.89"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.143056" stopColor="#3C8CE8"></stop>
            <stop offset="0.71468" stopColor="#032880"></stop>
          </linearGradient>
          <linearGradient
            id="paint3_linear_606_1270"
            x1="850.691"
            y1="412.106"
            x2="570.614"
            y2="241.962"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.171367" stopColor="#3C8CE8"></stop>
            <stop offset="0.375199" stopColor="#0449D4"></stop>
            <stop offset="0.680565" stopColor="#032880"></stop>
            <stop offset="0.907364" stopColor="#02184A"></stop>
          </linearGradient>
          <linearGradient
            id="paint4_linear_606_1270"
            x1="531.5"
            y1="99"
            x2="531.009"
            y2="392.853"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.242798" stopColor="#032880"></stop>
            <stop offset="0.575444" stopColor="#0449D4"></stop>
            <stop offset="0.891539" stopColor="#3C8CE8"></stop>
          </linearGradient>
          <clipPath id="clip0_606_1270">
            <rect width="1196" height="444" fill="white"></rect>
          </clipPath>
        </defs>
      </svg>
    );
  }
}

export default function LogoIcon(props) {
  const [Component = DefaultLogoIcon] = PLUGIN_LOGO_ICON_COMPONENTS;
  return <Component {...props} />;
}
