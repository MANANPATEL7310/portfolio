================================================================================
                           JAVA OOP COMPLETE NOTES
================================================================================

------------------------------------------------------------------------------
1. CLASS
------------------------------------------------------------------------------

A class is a blueprint/template used to create objects.

Example:

class Student {
    String name;
    int age;
}

The class itself does not occupy memory for instance variables.
Memory is allocated only when an object is created.

------------------------------------------------------------------------------
2. OBJECT
------------------------------------------------------------------------------

An object is an instance of a class.

Student s = new Student();

new
    ↓
Allocates memory
Calls constructor
Returns reference

Memory:

Student s

s -----> Object

name
age

------------------------------------------------------------------------------
3. INSTANCE VARIABLES
------------------------------------------------------------------------------

Variables declared inside a class but outside methods.

class Student{
    String name;
    int age;
}

Each object gets its own copy.

Student s1 = new Student();
Student s2 = new Student();

s1.age = 20;
s2.age = 30;

Both are independent.

------------------------------------------------------------------------------
4. LOCAL VARIABLES
------------------------------------------------------------------------------

Declared inside methods.

void print(){

    int x = 10;

}

Only accessible inside that method.

------------------------------------------------------------------------------
5. CONSTRUCTOR
------------------------------------------------------------------------------

Special method used to initialize an object.

Rules

• Same name as class
• No return type
• Automatically called during object creation

Example

Student(){

}

Student s = new Student();

------------------------------------------------------------------------------
6. TYPES OF CONSTRUCTORS
------------------------------------------------------------------------------

1. Default Constructor

Student(){}

2. Parameterized Constructor

Student(String name,int age){

    this.name = name;
    this.age = age;

}

3. Copy Constructor (user defined)

Student(Student s){

    this.name = s.name;
    this.age = s.age;

}

------------------------------------------------------------------------------
7. this KEYWORD
------------------------------------------------------------------------------

this refers to the CURRENT OBJECT.

Example

class Student{

    String name;

    Student(String name){

        this.name = name;

    }

}

Left side

this.name

→ instance variable

Right side

name

→ parameter

---------------------------------------------------

Uses of this

1.

this.variable

Access current object's variable

2.

this.method()

Call another method of same class

3.

this()

Call another constructor

Example

Student(){

    this("Unknown");

}

Student(String name){

    this.name = name;

}

NOTE

this() must always be the FIRST statement.

------------------------------------------------------------------------------
8. static KEYWORD
------------------------------------------------------------------------------

Definition

static belongs to the CLASS, not to an OBJECT.

Only ONE copy exists.

---------------------------------------------------

Static Variable

class Student{

    static String school = "ABC";

}

Access

Student.school

Not

new Student().school

(Although Java allows it, it is bad practice.)

---------------------------------------------------

Static Method

class MathUtil{

    static int add(int a,int b){

        return a+b;

    }

}

Call

MathUtil.add(2,3);

---------------------------------------------------

Static Block

Runs only once when class loads.

class Test{

    static{

        System.out.println("Loaded");

    }

}

Output

Loaded

Runs before main().

---------------------------------------------------

Static Nested Class

class Outer{

    static class Inner{

    }

}

Create

Outer.Inner obj = new Outer.Inner();

No Outer object needed.

------------------------------------------------------------------------------
9. NON-STATIC MEMBERS
------------------------------------------------------------------------------

Belong to each object.

Need an object.

Student s = new Student();

s.name

s.print()

------------------------------------------------------------------------------
10. STATIC vs NON STATIC
------------------------------------------------------------------------------

Instance Variable

One copy per object

Static Variable

One copy for entire class

Instance Method

Needs object

Static Method

Needs no object

------------------------------------------------------------------------------
11. ACCESS RULES
------------------------------------------------------------------------------

Static Method

Can access

✓ Static variables

✓ Static methods

Cannot directly access

✗ Instance variables

✗ Instance methods

unless object is created.

---------------------------------------------------

Instance Method

Can access

✓ Static variables

✓ Static methods

✓ Instance variables

✓ Instance methods

------------------------------------------------------------------------------
12. WHY main() IS STATIC
------------------------------------------------------------------------------

Program starts before any object exists.

So Java calls

public static void main()

without creating an object.

------------------------------------------------------------------------------
13. ACCESS MODIFIERS
------------------------------------------------------------------------------

private

Only inside same class

default

Only same package

protected

Same package
+
Subclasses outside package

public

Accessible everywhere

------------------------------------------------------------------------------
14. ENCAPSULATION
------------------------------------------------------------------------------

Wrap data and methods together.

Hide data using private.

Example

class Student{

    private int age;

    public void setAge(int age){

        this.age = age;

    }

    public int getAge(){

        return age;

    }

}

------------------------------------------------------------------------------
15. ABSTRACTION
------------------------------------------------------------------------------

Hide implementation.

Show only required details.

Example

stack.push(10);

User doesn't know how push works.

Implemented using

Abstract class

Interface

------------------------------------------------------------------------------
16. INHERITANCE
------------------------------------------------------------------------------

One class acquires another class's properties.

IS-A Relationship

Animal

↓

Dog

Syntax

class Dog extends Animal{

}

------------------------------------------------------------------------------
17. TYPES OF INHERITANCE
------------------------------------------------------------------------------

Java supports

Single

Animal

↓

Dog

Multilevel

Animal

↓

Dog

↓

Puppy

Hierarchical

Animal

↙     ↘

Dog   Cat

Java does NOT support multiple inheritance using classes.

------------------------------------------------------------------------------
18. super KEYWORD
------------------------------------------------------------------------------

super refers to parent class.

Uses

1.

super.variable

Access parent variable

2.

super.method()

Call parent method

3.

super()

Call parent constructor

Example

class Animal{

    Animal(){

        System.out.println("Animal");

    }

}

class Dog extends Animal{

    Dog(){

        super();

        System.out.println("Dog");

    }

}

Output

Animal

Dog

super() is automatically inserted if omitted.

------------------------------------------------------------------------------
19. METHOD OVERRIDING
------------------------------------------------------------------------------

Same method

Same parameters

Child class changes implementation.

class Animal{

    void sound(){

    }

}

class Dog extends Animal{

    @Override

    void sound(){

    }

}

Runtime Polymorphism

------------------------------------------------------------------------------
20. METHOD OVERLOADING
------------------------------------------------------------------------------

Same method

Different parameters

Example

add(int,int)

add(double,double)

Compile-time Polymorphism

------------------------------------------------------------------------------
21. POLYMORPHISM
------------------------------------------------------------------------------

One interface

Many implementations.

Compile Time

Method Overloading

Runtime

Method Overriding

------------------------------------------------------------------------------
22. FINAL KEYWORD
------------------------------------------------------------------------------

final variable

Cannot change value

final int x = 10;

---------------------------------------------------

final method

Cannot override

---------------------------------------------------

final class

Cannot inherit

final class MathUtil{

}

------------------------------------------------------------------------------
23. ABSTRACT CLASS
------------------------------------------------------------------------------

Cannot create object.

May contain

Abstract methods

Normal methods

Variables

Constructor

Example

abstract class Animal{

    abstract void sound();

}

------------------------------------------------------------------------------
24. INTERFACE
------------------------------------------------------------------------------

Contains behavior contract.

Example

interface Animal{

    void sound();

}

Implements

class Dog implements Animal{

}

Java supports multiple interfaces.

------------------------------------------------------------------------------
25. DIFFERENCE
------------------------------------------------------------------------------

Abstract Class

extends

Constructor

Variables

Methods with body

Methods without body

Single inheritance

---------------------------------------------------

Interface

implements

No constructor

Constants only

Abstract methods

Default methods

Static methods

Multiple inheritance

------------------------------------------------------------------------------
26. HAS-A RELATIONSHIP
------------------------------------------------------------------------------

Composition

Car has Engine

Stack has Node

Student has Address

------------------------------------------------------------------------------
27. IS-A RELATIONSHIP
------------------------------------------------------------------------------

Inheritance

Dog is Animal

Circle is Shape

------------------------------------------------------------------------------
28. ASSOCIATION
------------------------------------------------------------------------------

Two independent objects communicate.

Teacher

Student

------------------------------------------------------------------------------
29. AGGREGATION
------------------------------------------------------------------------------

Weak HAS-A

Department

Teacher

Teacher can exist independently.

------------------------------------------------------------------------------
30. COMPOSITION
------------------------------------------------------------------------------

Strong HAS-A

House

Room

If house is destroyed

Rooms disappear.

------------------------------------------------------------------------------
31. OBJECT CLASS
------------------------------------------------------------------------------

Every Java class extends Object.

Methods

toString()

equals()

hashCode()

clone()

getClass()

------------------------------------------------------------------------------
32. == vs equals()
------------------------------------------------------------------------------

==

Compare references

equals()

Compare contents

------------------------------------------------------------------------------
33. UPCASTING
------------------------------------------------------------------------------

Animal a = new Dog();

Allowed

Automatic

------------------------------------------------------------------------------
34. DOWNCASTING
------------------------------------------------------------------------------

Dog d = (Dog)a;

Manual casting

------------------------------------------------------------------------------
35. INSTANCEOF
------------------------------------------------------------------------------

Checks object type

if(obj instanceof Dog)

------------------------------------------------------------------------------
36. NESTED CLASSES
------------------------------------------------------------------------------

Static Nested Class

No outer object required

Outer.Inner obj

---------------------------------------------------

Inner Class

Needs outer object

Outer o = new Outer();

Outer.Inner obj = o.new Inner();

------------------------------------------------------------------------------
37. IMMUTABLE CLASS
------------------------------------------------------------------------------

Rules

final class

private final variables

No setters

Initialize through constructor

------------------------------------------------------------------------------
38. GARBAGE COLLECTION
------------------------------------------------------------------------------

Objects without references become eligible.

Java automatically frees memory.

------------------------------------------------------------------------------
39. IMPORTANT INTERVIEW DIFFERENCES
------------------------------------------------------------------------------

Class vs Object

Static vs Instance

Abstract vs Interface

Overloading vs Overriding

Composition vs Inheritance

== vs equals()

this vs super

ArrayList vs LinkedList

HashMap vs Hashtable

------------------------------------------------------------------------------
40. STATIC SUMMARY
------------------------------------------------------------------------------

static Variable

✓ One copy

✓ Shared

✓ Access using ClassName.variable

---------------------------------------------------

static Method

✓ No object required

✓ Access static members directly

✗ Cannot directly access instance members

---------------------------------------------------

static Block

✓ Executes once

✓ Before main()

---------------------------------------------------

static Nested Class

✓ Independent of outer object

✓ Create using

Outer.Inner obj = new Outer.Inner();

------------------------------------------------------------------------------
41. this SUMMARY
------------------------------------------------------------------------------

this.variable

Current object's variable

this.method()

Current object's method

this()

Current class constructor

------------------------------------------------------------------------------
42. super SUMMARY
------------------------------------------------------------------------------

super.variable

Parent variable

super.method()

Parent method

super()

Parent constructor

------------------------------------------------------------------------------
43. MEMORY RULE
------------------------------------------------------------------------------

Class
↓

Loads once

↓

Static members created

↓

Objects created

↓

Instance variables created

------------------------------------------------------------------------------
44. GOLDEN RULES
------------------------------------------------------------------------------

• static belongs to class.

• Instance belongs to object.

• this refers to current object.

• super refers to parent object.

• Every object has its own instance variables.

• Static variables have only one copy.

• Static methods cannot directly access instance members.

• Instance methods can access everything.

• Constructors initialize objects.

• Abstract classes cannot be instantiated.

• Interfaces define behavior contracts.

• Inheritance models IS-A.

• Composition models HAS-A.

• Favor composition over inheritance unless inheritance truly models an IS-A relationship.

================================================================================