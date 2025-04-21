
import React from 'react';
import { Button } from "@/components/ui/button";

const StyleGuide = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8 text-brand-blue">Style Guide</h1>
      
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-brand-blue">Brand Colors</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="flex flex-col">
            <div className="w-full h-24 bg-brand-teal rounded-md"></div>
            <p className="mt-2 text-sm font-medium">Teal/Green</p>
            <p className="text-sm text-gray-500">#009688</p>
          </div>
          <div className="flex flex-col">
            <div className="w-full h-24 bg-brand-sun rounded-md"></div>
            <p className="mt-2 text-sm font-medium">Warm Sun</p>
            <p className="text-sm text-gray-500">#FFC107</p>
          </div>
          <div className="flex flex-col">
            <div className="w-full h-24 bg-brand-fieldLight rounded-md"></div>
            <p className="mt-2 text-sm font-medium">Field Light</p>
            <p className="text-sm text-gray-500">#CDDC39</p>
          </div>
          <div className="flex flex-col">
            <div className="w-full h-24 bg-brand-fieldDark rounded-md"></div>
            <p className="mt-2 text-sm font-medium">Field Dark</p>
            <p className="text-sm text-gray-500">#8BC34A</p>
          </div>
          <div className="flex flex-col">
            <div className="w-full h-24 bg-brand-blue rounded-md"></div>
            <p className="mt-2 text-sm font-medium">Blue</p>
            <p className="text-sm text-gray-500">#0D47A1</p>
          </div>
        </div>
      </section>
      
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-brand-blue">Typography</h2>
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold">Heading 1</h1>
            <p className="text-sm text-gray-500 mt-1">Poppins Bold, 36px</p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold">Heading 2</h2>
            <p className="text-sm text-gray-500 mt-1">Poppins SemiBold, 30px</p>
          </div>
          <div>
            <h3 className="text-2xl font-medium">Heading 3</h3>
            <p className="text-sm text-gray-500 mt-1">Poppins Medium, 24px</p>
          </div>
          <div>
            <h4 className="text-xl font-medium">Heading 4</h4>
            <p className="text-sm text-gray-500 mt-1">Poppins Medium, 20px</p>
          </div>
          <div>
            <p className="text-base">Body text - Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a diam lectus. Sed sit amet ipsum mauris.</p>
            <p className="text-sm text-gray-500 mt-1">Poppins Regular, 16px</p>
          </div>
          <div>
            <p className="text-sm">Small text - Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            <p className="text-sm text-gray-500 mt-1">Poppins Regular, 14px</p>
          </div>
        </div>
      </section>
      
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-brand-blue">Buttons</h2>
        <div className="flex flex-wrap gap-4">
          <div>
            <Button className="bg-brand-teal text-white hover:bg-opacity-90">Primary Button</Button>
            <p className="text-sm text-gray-500 mt-1">Primary Action</p>
          </div>
          <div>
            <Button variant="outline" className="border-brand-teal text-brand-teal hover:bg-brand-teal/10">Secondary Button</Button>
            <p className="text-sm text-gray-500 mt-1">Secondary Action</p>
          </div>
          <div>
            <Button variant="outline" className="border-brand-blue text-brand-blue hover:bg-brand-blue/10">Tertiary Button</Button>
            <p className="text-sm text-gray-500 mt-1">Tertiary Action</p>
          </div>
        </div>
      </section>
      
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-brand-blue">Component Naming Conventions</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><code className="bg-gray-100 px-1 py-0.5 rounded">Navbar</code> - Main navigation component</li>
          <li><code className="bg-gray-100 px-1 py-0.5 rounded">Hero</code> - Hero section with main heading and CTA</li>
          <li><code className="bg-gray-100 px-1 py-0.5 rounded">FeatureGrid</code> - Three-column feature grid</li>
          <li><code className="bg-gray-100 px-1 py-0.5 rounded">EventCard</code> - Card component for displaying event information</li>
          <li><code className="bg-gray-100 px-1 py-0.5 rounded">ArticleList</code> - Two-column list of articles</li>
          <li><code className="bg-gray-100 px-1 py-0.5 rounded">Footer</code> - Footer component with links and newsletter signup</li>
        </ul>
      </section>
    </div>
  );
};

export default StyleGuide;
