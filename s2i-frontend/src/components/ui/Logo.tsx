interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Logo = ({ className = '', size = 'md' }: LogoProps) => {
  const sizeClasses = {
    sm: 'h-8 w-auto',
    md: 'h-10 w-auto',
    lg: 'h-12 w-auto'
  };

  return (
    <div className={`flex items-center ${className}`}>
      <div className={`${sizeClasses[size]} flex items-center`}>
        {/* S2I Logo */}
        <div className="flex items-center space-x-1">
          {/* S2 part - Red */}
          <div className="bg-primary-600 text-white font-bold text-2xl px-2 py-1 rounded-l">
            S2
          </div>
          {/* I part - Blue */}
          <div className="bg-secondary-600 text-white font-bold text-2xl px-2 py-1 rounded-r">
            I
          </div>
        </div>
        {/* International text */}
        <div className="ml-3 flex flex-col">
          <span className="text-secondary-600 font-bold text-lg leading-none">
            S2 INTERNATIONAL
          </span>
          <span className="text-accent-600 text-xs uppercase tracking-wide">
            Construction Management
          </span>
        </div>
      </div>
    </div>
  );
};

export default Logo;