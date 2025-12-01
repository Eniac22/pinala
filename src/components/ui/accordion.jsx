import React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const AccordionContext = React.createContext({});

const Accordion = ({ type = 'single', collapsible = true, defaultValue, className, children, ...props }) => {
  const [openItems, setOpenItems] = React.useState(
    type === 'single' ? defaultValue || null : defaultValue || []
  );

  const handleToggle = (value) => {
    if (type === 'single') {
      setOpenItems(openItems === value && collapsible ? null : value);
    } else {
      setOpenItems(
        openItems.includes(value)
          ? openItems.filter((item) => item !== value)
          : [...openItems, value]
      );
    }
  };

  return (
    <AccordionContext.Provider value={{ openItems, handleToggle, type }}>
      <div className={cn('w-full', className)} {...props}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
};

const AccordionItem = React.forwardRef(({ value, className, children, ...props }, ref) => {
  return (
    <div ref={ref} className={cn('border-b', className)} {...props}>
      {React.Children.map(children, (child) =>
        React.isValidElement(child) ? React.cloneElement(child, { value }) : child
      )}
    </div>
  );
});

AccordionItem.displayName = 'AccordionItem';

const AccordionTrigger = React.forwardRef(({ value, className, children, ...props }, ref) => {
  const { openItems, handleToggle, type } = React.useContext(AccordionContext);
  const isOpen = type === 'single' ? openItems === value : openItems.includes(value);

  return (
    <button
      ref={ref}
      type="button"
      className={cn(
        'flex w-full items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180',
        className
      )}
      onClick={() => handleToggle(value)}
      data-state={isOpen ? 'open' : 'closed'}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
    </button>
  );
});

AccordionTrigger.displayName = 'AccordionTrigger';

const AccordionContent = React.forwardRef(({ value, className, children, ...props }, ref) => {
  const { openItems, type } = React.useContext(AccordionContext);
  const isOpen = type === 'single' ? openItems === value : openItems.includes(value);

  return (
    <div
      ref={ref}
      className={cn(
        'overflow-hidden text-sm transition-all',
        isOpen ? 'animate-accordion-down' : 'animate-accordion-up',
        className
      )}
      data-state={isOpen ? 'open' : 'closed'}
      {...props}
    >
      {isOpen && <div className="pb-4 pt-0">{children}</div>}
    </div>
  );
});

AccordionContent.displayName = 'AccordionContent';

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };

