'use client';
import * as React from 'react';
import {Slot} from '@radix-ui/react-slot';
import {cn} from '@/lib/utils';
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>{asChild?:boolean;variant?:'primary'|'outline'|'ghost'|'icon';}
export const Button=React.forwardRef<HTMLButtonElement,ButtonProps>(({className,asChild=false,variant='primary',...props},ref)=>{const Comp=asChild?Slot:'button';return <Comp ref={ref} className={cn(variant==='icon'?'icon-btn':`pill ${variant}`,className)} {...props}/>});
Button.displayName='Button';
