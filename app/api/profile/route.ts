 import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "../../lib/mongodb";
import User from "../../models/User";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";
const TOKEN_EXPIRY = "1h";

export async function GET(req: Request) {
  try {
    await connectDB();
   
    
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { success: false, message: "No token provided" },
        { status: 401 }
      );
    }

    const oldToken = authHeader.split(" ")[1];
    let decoded: any;
  

     try {         
       decoded = jwt.verify(oldToken, JWT_SECRET);
          } catch (err: any) { 
           if (err.name === "TokenExpiredError") {
     return NextResponse.json( 
          { success: false, message: "Token expired. Login again." },
          { status: 401 }  
        );
      }
      return NextResponse.json(
        { success: false, message: "Invalid token" },
        { status: 401 }
      );
    }

  
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found!" },
        { status: 404 }
      );
    }

  
    const newToken = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: TOKEN_EXPIRY }
    );  

    return NextResponse.json({
      success: true,
      user,
      token: newToken,
    });

  } catch (error) {
    console.error("Profile fetch error:", error);
    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 }
    );
  }
}

/*import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectDB } from "../../lib/mongodb";
import User from "../../models/User";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";
const TOKEN_EXPIRY = "1h"; // access token expiry

export async function GET(req: Request) {
  try {
    await connectDB();

    // 1️⃣ Get token from header
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { success: false, message: "No token provided" },
        { status: 401 }
      );
    }

    const oldToken = authHeader.split(" ")[1];
    let decoded: any;

    // 2️⃣ Verify token and handle expired case
    try {
      decoded = jwt.verify(oldToken, JWT_SECRET);
    } catch (err: any) {
      if (err.name === "TokenExpiredError") {
        return NextResponse.json(   
          { success: false, message: "Token expired. Please login again." },
          { status: 401 }
        );
      } else {  
        return NextResponse.json( 
          { success: false, message: "Invalid token" },
          { status: 401 }
        );
      }
    }

    // 3️⃣ Fetch user from DB
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    // 4️⃣ Generate a NEW token to send to frontend
    const newToken = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: TOKEN_EXPIRY }
    );

    // 5️⃣ Return user data + new token
    return NextResponse.json({
      success: true,
      user,
      token: newToken, // frontend can update token automatically
    });
  } catch (error) {
    console.error("Profile fetch error:", error);
    return NextResponse.json(
      { success: false, message: "Error fetching profile" },
      { status: 500 }
    );
  }
}
*/ 


/*
class Student {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;  
    this.age = age;
  }
     display() {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
  }
}


   const student1 = new Student("Pawan", 22);
 
  student1.display();


// polymorpshium
    
     class Animal{
      sound (){
      console.log( " Animal speak anything")
   }
 }

    class Dog extends Animal {
  sound() {
    console.log("Dog barks");
  }
}


class Cat extends Animal {
  sound() {
    console.log("Cat meows");
  }
}
const animals: Animal[] = [new Dog(), new Cat()];
 
animals.forEach((a) => {
  a.sound();
});
 
// abstraction example
class Bank {
  getCustomerName() {
    return "Customer Name";
  }

//  create the abstract method 
  calinterset() {
    throw new Error(" implemented");

  }
    
  
  class SBI extends Bank {
  calinterset() {
    return "SBI interest is 5%";
  }
  }
   class punjab extends Bank{ 
    calinterset(){
       return " SBI interset is 5%";
    }
   }

class HDFC extends Bank {
  calinterset() {
    return "HDFC interest is 6%";
  }
} 

 const bank1 = new SBI();
console.log(bank1.calinterset());

const bank2 = new HDFC();
console.log(bank2.calinterset());

const bank3 = new punjab();
 console.log(bank3.calinterset());

}
 

// inheritance
 class Animal {
   eat (){
     console.log( " the animal eats something ");
   }
    class Cat extends Animal{ 
      speak(){
         console.log(" the cat sepak something ");
      }
       
      class Dog extends Animal{
         speak(){
           console.log(" dog bark ");
         }
      }
       const Dog1= new Dog ();

      const cat1= new cat ();
      cat1.eat();
      cat1.speak();
      Dog1.eat();
      Dog1.speak();


    }
 }


 */
 

