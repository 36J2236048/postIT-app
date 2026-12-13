import { describe, it, expect } from "vitest";// Import necessary testing functions from Vitest
import About from "../Components/About";
import React from "react"; // Import React to support JSX syntax 
import { render,screen } from "@testing-library/react";// Import the render and screen function from React Testing Library to render React components in a test environment

describe("About Component Testing", () => 
{   //check the heading in the About.jsx page
    it("Should render the About components", ()=> 
    {
        render(<About/>);
        const aboutEle = screen.getByRole("heading", {level:1}); //level:1 means heading h1 tag is there or not
        expect(aboutEle).toBeDefined(); //checking aboutEle is there or not //check there is hading like this or not
    });
    
     //check the About component (which is in the About.jsx page : About this project)
     it("Should render the About components", ()=> 
    {
        render(<About/>);
        const text = screen.queryByText(/about/i); //check the text
        expect(text).toBeDefined(); //check that is there or not
    });
     
    //check the alternative text of the image which is alt in img tag in the About.jsx page
     it("Should have the Image", ()=> 
    {
        render(<About/>);
        const alt = screen.getAllByAltText('devimage');
        expect(alt).toBeTruthy();
    });
     
    //check the developer image in the img tag in About.jsx page
     it("Should render the developer image", ()=> 
    {
        render(<About/>);
        const image = screen.getByRole('img');
        expect(image).toBeDefined();
    });

    //check the attribute alt=devimage which is in the About.jsx page
    it("Should have the correct alt attribute", ()=> 
    {
        render(<About/>);
        const image = screen.getByRole("img");
        expect(image.getAttribute("alt")).toBe("devimage");
    });

    //check the classname "userimage" which is the CSS in image in the About.jsx page
    it("Should have the correct CSS class", ()=> 
    {
        render(<About/>);
        const image = screen.getByRole("img");
        expect(image.classList.contains("userImage")).toBe(true);
    });


    //check the text in the button in the button tag in About.jsx page
    it("Should display the correct button text", ()=> 
    {
        render(<About/>);
        const button = screen.getByRole("button");
        expect(button.textContent).toBe("Contact developer");
    });

    //check heading attribute align (ex: align="center" which is in the About.jsx page), the value center
    it("Should render the About components", ()=> 
    {
        render(<About/>);
        const head = screen.getByRole("heading", {level:1}); //level:1 means heading h1 tag is there or not
        expect(head.getAttribute("align")).toBe("center"); //toBe check the value is there
    }); 
});
