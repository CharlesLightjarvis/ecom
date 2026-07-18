import * as React from 'react';

interface LogoProps extends React.SVGProps<SVGSVGElement> {
    className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = '', ...props }) => {
    return (
        <svg
            viewBox="0 0 178 40"
            className={className}
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Aurevo"
            {...props}
        >
            {/* icone — aurore stylisée */}
            <rect
                x="0"
                y="0"
                width="40"
                height="40"
                rx="12"
                className="fill-primary"
            />
            <circle
                cx="20"
                cy="15.5"
                r="5.5"
                className="fill-primary-foreground"
                fillOpacity="0.95"
            />
            <path
                d="M7 25.5 Q20 18 33 25.5"
                className="stroke-primary-foreground"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
            />
            <path
                d="M7 31.5 Q20 25 33 31.5"
                className="stroke-primary-foreground"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
                opacity="0.55"
            />

            {/* nom de marque */}
            <text
                x="50"
                y="28"
                fontFamily="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
                fontWeight="700"
                fontSize="25"
                letterSpacing="-0.5"
            >
                <tspan className="fill-foreground">Aure</tspan>
                <tspan className="fill-primary">vo</tspan>
            </text>
        </svg>
    );
};

export default Logo;
