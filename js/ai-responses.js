// ============================================
// JAVA LEARNING JOURNEY - AI Responses
// Comprehensive Java Learning with MAAI
// ============================================

// ============================================
// COMPREHENSIVE AI RESPONSE SYSTEM
// ============================================
function getAIResponse(question) {
    const q = question.toLowerCase();
    
    // ============================================
    // INTRODUCTION TO COMPUTERS
    // ============================================
    if (q.includes('computer') || q.includes('what is computer') || q.includes('how computer works')) {
        return `<strong>🖥️ Introduction to Computers</strong><br><br>
        <strong>What is a Computer?</strong><br>
        A computer is an electronic device that takes input, processes it, and produces output. It follows the <strong>IPO cycle</strong>: Input → Processing → Output.<br><br>
        
        <strong>Basic Components:</strong><br>
        🔹 <strong>Hardware:</strong> Physical parts (CPU, RAM, Hard Disk, Monitor, Keyboard)<br>
        🔹 <strong>Software:</strong> Programs and applications that run on hardware<br><br>
        
        <strong>How Java Relates to Computers:</strong><br>
        Java is a high-level programming language that humans use to give instructions to computers. When you write Java code:<br>
        1. You write source code (.java file)<br>
        2. Java Compiler converts it to bytecode<br>
        3. JVM (Java Virtual Machine) executes the bytecode<br>
        4. Computer processor executes the instructions<br><br>
        
        <strong>Related Topics:</strong> <a href="pages/jvm.html">JVM Internals</a>, <a href="pages/variables.html">Variables & Data Types</a>`;
    }
    
    // ============================================
    // JAVA HISTORY - WHEN, HOW, WHY
    // ============================================
    if (q.includes('history') || q.includes('when java') || q.includes('java started') || q.includes('origin of java') || q.includes('who created java')) {
        return `<strong>📜 Java History: When, How & Why</strong><br><br>
        
        <strong>🚀 When Did Java Start?</strong><br>
        <strong>1991:</strong> The journey began! James Gosling and his team at Sun Microsystems started a project called "Oak" (named after an oak tree outside Gosling's office).<br><br>
        
        <strong>🌐 How Did Java Evolve?</strong><br>
        • <strong>1991:</strong> Created for consumer electronics (TVs, VCRs)<br>
        • <strong>1995:</strong> Renamed to Java (from "Java" coffee - hence the coffee cup logo!)<br>
        • <strong>May 23, 1995:</strong> First public release<br>
        • <strong>1996:</strong> JDK 1.0 released<br>
        • <strong>2004:</strong> Java 5 (Tiger) - Major features added<br>
        • <strong>2014:</strong> Java 8 - Lambda expressions, Streams<br>
        • <strong>2023:</strong> Java 21 (Latest LTS)<br><br>
        
        <strong>💡 Why Was Java Created?</strong><br>
        1. <strong>Platform Problem:</strong> Different devices needed different code<br>
        2. <strong>Solution:</strong> Write Once, Run Anywhere (WORA)<br>
        3. <strong>Goal:</strong> Create a language that could run on any device with a chip<br><br>
        
        <strong>Why the Name "Java"?</strong><br>
        "Oak" was already trademarked, so they named it Java - a slang for coffee, referencing the Starbucks coffee near the office!<br><br>
        
        <strong>Related:</strong> <a href="pages/jvm.html">JVM</a>, <a href="index.html">Why Java is Different</a>`;
    }
    
    // ============================================
    // WHY JAVA IS DIFFERENT / UNIQUE
    // ============================================
    if (q.includes('why java') || q.includes('different from') || q.includes('unique') || q.includes('features of java') || q.includes('java vs')) {
        return `<strong>💡 Why Java is Different from Other Languages</strong><br><br>
        
        <strong>1. Write Once, Run Anywhere (WORA)</strong><br>
        Unlike C/C++ that compiles to machine code for specific platforms, Java compiles to <strong>bytecode</strong> that runs on any device with JVM!<br>
        <pre>C/C++: Source → Machine Code (Windows/Mac/Linux separately)
Java: Source → Bytecode → Any Platform with JVM</pre><br>
        
        <strong>2. Pure Object-Oriented</strong><br>
        Everything in Java is an object (except 8 primitives). No standalone functions like in Python or JavaScript!<br>
        <pre>// Java - Every method must be in a class
class Hello {
    public static void main(String[] args) {
        System.out.println("Hello!");
    }
}</pre><br>
        
        <strong>3. No Pointer Arithmetic</strong><br>
        Java removed dangerous pointers that cause buffer overflows in C/C++. Memory access is safe!<br><br>
        
        <strong>4. Automatic Memory Management</strong><br>
        No more manual free()! The Garbage Collector automatically reclaims unused memory.<br><br>
        
        <strong>5. Built-in Multi-threading</strong><br>
        Java was designed with threading from day one. No external libraries needed!<br><br>
        
        <strong>6. Rich Standard Library</strong><br>
        JDK has 4,000+ classes! Networking, GUI, Database, Concurrency - all built-in!<br><br>
        
        <strong>7. Backward Compatibility</strong><br>
        Code written in Java 1.0 can still run on Java 21! That's 28 years of compatibility!<br><br>
        
        <strong>Related:</strong> <a href="pages/jvm.html">JVM</a>, <a href="pages/oop.html">OOP</a>, <a href="pages/threads.html">Multithreading</a>`;
    }
    
    // ============================================
    // MAIN METHOD
    // ============================================
    if (q.includes('main method') || q.includes('public static void main') || q.includes('entry point') || q.includes('how to run java')) {
        return `<strong>🚀 The Main Method - Your Java Entry Point</strong><br><br>
        
        <strong>What is the Main Method?</strong><br>
        It's the entry point where your Java program starts execution. Think of it as the "front door" of your program.<br><br>
        
        <strong>The Signature:</strong><br>
        <pre>public static void main(String[] args)</pre>
        
        <strong>Let's Break It Down:</strong><br>
        🔹 <strong>public:</strong> Accessible from anywhere - JVM needs to call it<br>
        🔹 <strong>static:</strong> Can be called without creating an object<br>
        🔹 <strong>void:</strong> Returns nothing<br>
        🔹 <strong>main:</strong> The method name JVM looks for<br>
        🔹 <strong>String[] args:</strong> Command-line arguments<br><br>
        
        <strong>Real-World Analogy:</strong><br>
        Imagine a building with many doors. The main method is like the main entrance that visitors MUST use to enter. Without it, the building is inaccessible!<br><br>
        
        <strong>Example:</strong><br>
        <pre>public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}</pre><br>
        
        <strong>How Java Executes:</strong><br>
        1. JVM looks for <code>main(String[] args)</code><br>
        2. Loads the class<br>
        3. Executes the code line by line<br><br>
        
        <strong>Related:</strong> <a href="pages/methods.html">Methods</a>, <a href="pages/static.html">Static Keyword</a>, <a href="pages/variables.html">Variables</a>`;
    }
    
    // ============================================
    // DATA TYPES
    // ============================================
    if (q.includes('data type') || q.includes('primitive') || q.includes('int ') || q.includes('boolean') || q.includes('double') || q.includes('char')) {
        return `<strong>🔢 Java Data Types - The Building Blocks</strong><br><br>
        
        <strong>Why Data Types Matter?</strong><br>
        Data types tell the computer how much memory to allocate and what operations you can perform. It's like having different containers for different liquids!<br><br>
        
        <strong>📦 Primitive Data Types (8 types):</strong><br><br>
        
        <table style="width:100%;font-size:12px;text-align:left;">
        <tr><th style="color:#5fa8d3;">Type</th><th style="color:#5fa8d3;">Size</th><th style="color:#5fa8d3;">Range</th><th style="color:#5fa8d3;">Default</th></tr>
        <tr><td>byte</td><td>8-bit</td><td>-128 to 127</td><td>0</td></tr>
        <tr><td>short</td><td>16-bit</td><td>-32,768 to 32,767</td><td>0</td></tr>
        <tr><td>int</td><td>32-bit</td><td>-2B to 2B</td><td>0</td></tr>
        <tr><td>long</td><td>64-bit</td><td>Huge numbers</td><td>0L</td></tr>
        <tr><td>float</td><td>32-bit</td><td>Decimals</td><td>0.0f</td></tr>
        <tr><td>double</td><td>64-bit</td><td>Precise decimals</td><td>0.0</td></tr>
        <tr><td>char</td><td>16-bit</td><td>Unicode</td><td>'\\u0000'</td></tr>
        <tr><td>boolean</td><td>1-bit</td><td>true/false</td><td>false</td></tr>
        </table><br><br>
        
        <strong>🔗 Reference Data Types:</strong><br>
        • Classes (String, Scanner)<br>
        • Interfaces<br>
        • Arrays<br>
        • Enums<br><br>
        
        <strong>Wrapper Classes:</strong><br>
        Primitives have object versions: Integer, Double, Boolean - needed for Collections!<br><br>
        
        <strong>Related:</strong> <a href="pages/variables.html">Variables</a>, <a href="pages/arrays.html">Arrays</a>, <a href="pages/strings.html">Strings</a>`;
    }
    
    // ============================================
    // VARIABLES
    // ============================================
    if (q.includes('variable') && !q.includes('final')) {
        return `<strong>📦 Java Variables - Storing Data</strong><br><br>
        
        <strong>What is a Variable?</strong><br>
        A variable is a container that holds data which can change during program execution. Think of it as a labeled box!<br><br>
        
        <strong>Three Parts of a Variable:</strong><br>
        1. <strong>Type:</strong> What kind of data (int, String, etc.)<br>
        2. <strong>Name:</strong> The identifier (age, name, price)<br>
        3. <strong>Value:</strong> The actual data (25, "John", 99.99)<br><br>
        
        <strong>Types of Variables:</strong><br><br>
        
        <strong>1. Local Variables:</strong><br>
        Declared inside methods. Must be initialized before use.<br>
        <pre>public void printName() {
    String name = "John"; // Local variable
}</pre><br>
        
        <strong>2. Instance Variables:</strong><br>
        Declared inside class, outside methods. Each object has its own copy.<br>
        <pre>class Student {
    String name; // Instance variable
    int age;
}</pre><br>
        
        <strong>3. Static Variables:</strong><br>
        Shared across all objects. Belongs to class.<br>
        <pre>class Student {
    static String school = "ABC High";
}</pre><br>
        
        <strong>Naming Rules:</strong><br>
        ✅ Can use letters, numbers, _, $<br>
        ✅ Must start with letter<br>
        ✅ Case-sensitive<br>
        ✅ Cannot use Java keywords<br>
        ✅ Use camelCase<br><br>
        
        <strong>Related:</strong> <a href="pages/variables.html">Data Types</a>, <a href="pages/methods.html">Methods</a>`;
    }
    
    // ============================================
    // OPERATORS
    // ============================================
    if (q.includes('operator') || q.includes('arithmetic') || q.includes('logical') || q.includes('bitwise') || q.includes('ternary') || q.includes('++') || q.includes('--')) {
        return `<strong>🔢 Java Operators - Performing Operations</strong><br><br>
        
        <strong>1. Arithmetic Operators:</strong><br>
        <pre>+   Addition       (5 + 3 = 8)
-   Subtraction    (5 - 3 = 2)
*   Multiplication (5 * 3 = 15)
/   Division       (5 / 3 = 1)
%   Modulus        (5 % 3 = 2)</pre><br>
        
        <strong>2. Relational Operators:</strong><br>
        <pre>==  Equal to          (![](false)
!=  Not equal         (![](true)
>   Greater than      (![](true)
<   Less than         (![](false)</pre><br>
        
        <strong>3. Logical Operators:</strong><br>
        <pre>&&  AND  (true && false = false)
||  OR   (true || false = true)
!   NOT  (!true = false)</pre><br>
        
        <strong>4. Ternary Operator:</strong><br>
        <pre>condition ? valueIfTrue : valueIfFalse
int max = (a > b) ? a : b;</pre><br>
        
        <strong>Operator Precedence:</strong><br>
        1. Parentheses ()<br>
        2. Unary + - ! ~ ++ --<br>
        3. Multiplicative * / %<br>
        4. Additive + -<br>
        5. Relational < > <= >=<br>
        6. Equality == !=<br>
        7. Logical && ||<br>
        8. Ternary ?:<br>
        9. Assignment = += -= etc.<br><br>
        
        <strong>Related:</strong> <a href="pages/methods.html">Methods</a>`;
    }
    
    // ============================================
    // METHODS
    // ============================================
    if ((q.includes('method') || q.includes('function')) && !q.includes('main method')) {
        return `<strong>📝 Java Methods - Reusable Code Blocks</strong><br><br>
        
        <strong>What is a Method?</strong><br>
        A method is a collection of statements that perform a specific task. It promotes code reusability and organization.<br><br>
        
        <strong>Method Structure:</strong><br>
        <pre>accessModifier returnType methodName(parameters) {
    // body
    return value;
}</pre><br>
        
        <strong>Components:</strong><br>
        🔹 <strong>Access Modifier:</strong> public, private, protected, default<br>
        🔹 <strong>Return Type:</strong> What the method returns (void if nothing)<br>
        🔹 <strong>Method Name:</strong> Identifier (camelCase)<br>
        🔹 <strong>Parameters:</strong> Input values (optional)<br><br>
        
        <strong>Types of Methods:</strong><br><br>
        
        <strong>1. No Return (void):</strong><br>
        <pre>public void greet() {
    System.out.println("Hello!");
}</pre><br>
        
        <strong>2. With Return:</strong><br>
        <pre>public int add(int a, int b) {
    return a + b;
}</pre><br>
        
        <strong>3. Static Method:</strong><br>
        <pre>public static int square(int x) {
    return x * x;
}</pre><br>
        
        <strong>Why Use Methods?</strong><br>
        ✅ Code Reusability<br>
        ✅ Better Organization<br>
        ✅ Easier Testing<br>
        ✅ Improved Readability<br><br>
        
        <strong>Related:</strong> <a href="pages/constructors.html">Constructors</a>, <a href="pages/static.html">Static</a>`;
    }
    
    // ============================================
    // ARRAYS
    // ============================================
    if (q.includes('array')) {
        return `<strong>📊 Java Arrays - Storing Multiple Values</strong><br><br>
        
        <strong>What is an Array?</strong><br>
        An array is a container that holds multiple values of the same type. Think of it as a row of numbered lockers!<br><br>
        
        <strong>Declaration & Initialization:</strong><br>
        <pre>// Method 1: Declare and allocate
int[] numbers = new int[5];

// Method 2: Initialize directly
int[] numbers = {1, 2, 3, 4, 5};</pre><br>
        
        <strong>Accessing Elements:</strong><br>
        <pre>int[] nums = {10, 20, 30, 40, 50};
System.out.println(nums[0]);  // 10
System.out.println(nums.length);  // 5</pre><br>
        
        <strong>Looping Through Arrays:</strong><br>
        <pre>// Enhanced for loop
for (int num : nums) {
    System.out.println(num);
}</pre><br>
        
        <strong>2D Arrays:</strong><br>
        <pre>int[][] matrix = {{1,2,3}, {4,5,6}};
System.out.println(matrix[1][2]);  // 6</pre><br>
        
        <strong>Limitations:</strong><br>
        ❌ Fixed size<br>
        ❌ No built-in methods<br><br>
        
        <strong>Solution: Use Collections!</strong><br>
        <pre>ArrayList<String> list = new ArrayList<>();
list.add("John");</pre><br>
        
        <strong>Related:</strong> <a href="pages/collections.html">Collections</a>`;
    }
    
    // ============================================
    // STRINGS
    // ============================================
    if (q.includes('string') || q.includes('stringbuilder') || q.includes('stringbuffer')) {
        return `<strong>🔤 Java Strings - Working with Text</strong><br><br>
        
        <strong>What is a String?</strong><br>
        In Java, String is an object (not a primitive) that represents a sequence of characters.<br><br>
        
        <strong>Creating Strings:</strong><br>
        <pre>// Using String literal (goes to String Pool)
String s1 = "Hello";

// Using new keyword (creates new object in Heap)
String s2 = new String("Hello");</pre><br>
        
        <strong>String Pool:</strong><br>
        <pre>String s1 = "Hello";
String s2 = "Hello";
s1 == s2    // true (same reference in pool)
s1.equals(s2)  // true (same content)</pre><br>
        
        <strong>Common String Methods:</strong><br>
        <pre>String s = "Hello World";
s.length()           // 11
s.toUpperCase()      // "HELLO WORLD"
s.charAt(0)          // 'H'
s.substring(0, 5)    // "Hello"
s.replace("World", "Java")</pre><br>
        
        <strong>StringBuilder vs StringBuffer:</strong><br>
        <pre>// StringBuilder - Faster, not synchronized
StringBuilder sb = new StringBuilder("Hello");
sb.append(" World");

// StringBuffer - Thread-safe, slower
StringBuffer sf = new StringBuffer("Hello");</pre><br>
        
        <strong>Related:</strong> <a href="pages/variables.html">Variables</a>, <a href="pages/stack-heap.html">Memory</a>`;
    }
    
    // ============================================
    // METHOD OVERLOADING
    // ============================================
    if (q.includes('overload') || q.includes('method overloading')) {
        return `<strong>⚡ Method Overloading - Same Name, Different Jobs</strong><br><br>
        
        <strong>What is Method Overloading?</strong><br>
        Having multiple methods with the same name but different parameters. The compiler decides which one to call!<br><br>
        
        <strong>Three Ways to Overload:</strong><br><br>
        
        <strong>1. Different Number of Parameters:</strong><br>
        <pre>public int add(int a, int b) { return a + b; }
public int add(int a, int b, int c) { return a + b + c; }</pre><br>
        
        <strong>2. Different Data Types:</strong><br>
        <pre>public int add(int a, int b) { return a + b; }
public double add(double a, double b) { return a + b; }</pre><br>
        
        <strong>Not Overloading:</strong><br>
        ❌ Same parameters, different return type<br><br>
        
        <strong>Related:</strong> <a href="pages/methods.html">Methods</a>, <a href="pages/oop.html">Polymorphism</a>`;
    }
    
    // ============================================
    // OOP - ALL 4 PILLARS
    // ============================================
    
    // ENCAPSULATION
    if (q.includes('encapsulation') || q.includes('data hiding')) {
        return `<strong>🔒 Encapsulation - The 1st Pillar of OOP</strong><br><br>
        
        <strong>What is Encapsulation?</strong><br>
        Bundling data (variables) and methods that operate on that data into a single unit (class). Also hiding the internal details.<br><br>
        
        <strong>Real-World Example - Bank Account:</strong><br>
        <pre>class BankAccount {
    private double balance;  // HIDDEN
    
    public void deposit(double amount) {
        if (amount > 0) balance += amount;
    }
    
    public double getBalance() {
        return balance;
    }
}</pre>
        
        <strong>Benefits:</strong><br>
        ✅ Data Hiding - Can't directly modify balance<br>
        ✅ Validation - Withdraw checks for sufficient funds<br>
        ✅ Flexibility - Can change internal implementation<br>
        ✅ Security - Protects sensitive data<br><br>
        
        <strong>How to Achieve:</strong><br>
        1. Make variables <code>private</code><br>
        2. Create <code>public</code> getter/setter methods<br>
        3. Add validation in setters<br><br>
        
        <strong>Related:</strong> <a href="pages/access-modifiers.html">Access Modifiers</a>, <a href="pages/oop.html">OOP</a>`;
    }
    
    // INHERITANCE
    if (q.includes('inheritance') || q.includes('extends')) {
        return `<strong>🧬 Inheritance - The 2nd Pillar of OOP</strong><br><br>
        
        <strong>What is Inheritance?</strong><br>
        A mechanism where a child class acquires properties and behaviors from a parent class. Promotes code reuse.<br><br>
        
        <strong>Example:</strong><br>
        <pre>// Parent Class
class Animal {
    public void eat() {
        System.out.println("Eating");
    }
}

// Child Class
class Dog extends Animal {
    public void bark() {
        System.out.println("Woof!");
    }
}

// Usage
Dog dog = new Dog();
dog.eat();  // From parent
dog.bark(); // Own method</pre>
        
        <strong>Types of Inheritance:</strong><br>
        • <strong>Single:</strong> One parent → one child<br>
        • <strong>Multilevel:</strong> Grandparent → parent → child<br>
        • <strong>Hierarchical:</strong> One parent → multiple children<br><br>
        
        <strong>Important Points:</strong><br>
        • Use <code>extends</code> keyword<br>
        • Use <code>super()</code> to call parent constructor<br>
        • Use <code>@Override</code> for method overriding<br>
        • Java doesn't support multiple inheritance<br><br>
        
        <strong>Related:</strong> <a href="pages/oop.html">OOP</a>, <a href="pages/interfaces.html">Interfaces</a>`;
    }
    
    // POLYMORPHISM
    if (q.includes('polymorphism') || q.includes('override')) {
        return `<strong>🎭 Polymorphism - The 3rd Pillar of OOP</strong><br><br>
        
        <strong>What is Polymorphism?</strong><br>
        "Many Forms" - The ability of an object to take on many forms. Same method behaves differently based on the object.<br><br>
        
        <strong>Two Types:</strong><br>
        1. <strong>Compile-time (Method Overloading)</strong> - Same name, different parameters<br>
        2. <strong>Runtime (Method Overriding)</strong> - Same signature, different implementation<br><br>
        
        <strong>Runtime Polymorphism Example:</strong><br>
        <pre>class Animal {
    public void speak() {
        System.out.println("Some sound");
    }
}

class Dog extends Animal {
    @Override
    public void speak() {
        System.out.println("Woof!");
    }
}

class Cat extends Animal {
    @Override
    public void speak() {
        System.out.println("Meow!");
    }
}

// Usage
Animal animal = new Dog();
animal.speak();  // Woof!

animal = new Cat();
animal.speak();  // Meow!</pre>
        
        <strong>Key Points:</strong><br>
        ✅ Parent reference can hold child object<br>
        ✅ Method called depends on actual object type<br>
        ✅ @Override ensures correct overriding<br><br>
        
        <strong>Related:</strong> <a href="pages/oop.html">OOP</a>, <a href="pages/interfaces.html">Interfaces</a>`;
    }
    
    // ABSTRACTION
    if (q.includes('abstraction') || q.includes('abstract')) {
        return `<strong>🎯 Abstraction - The 4th Pillar of OOP</strong><br><br>
        
        <strong>What is Abstraction?</strong><br>
        Hiding complex implementation details and showing only essential features. Focus on "WHAT" not "HOW".<br><br>
        
        <strong>Real-World Examples:</strong><br>
        📱 Phone: Press call, don't know network mechanics<br>
        🚗 Car: Use pedal, don't know engine details<br>
        💳 ATM: Withdraw cash, don't know transactions<br><br>
        
        <strong>How Java Achieves Abstraction:</strong><br>
        1. <strong>Abstract Classes</strong> - Partial abstraction<br>
        2. <strong>Interfaces</strong> - Full abstraction<br><br>
        
        <strong>Abstract Class Example:</strong><br>
        <pre>abstract class Animal {
    abstract void speak();  // No implementation
        
    void sleep() {  // Has implementation
        System.out.println("Sleeping");
    }
}</pre>
        
        <strong>Interface vs Abstract Class:</strong><br>
        <pre>// Interface - 100% abstract
interface Drawable {
    void draw();
}

// Abstract Class - Can have both
abstract class Shape {
    abstract void draw();
    void color() { }
}</pre>
        
        <strong>Benefits:</strong><br>
        ✅ Simpler user experience<br>
        ✅ Change internal without affecting users<br>
        ✅ Reduces complexity<br><br>
        
        <strong>Related:</strong> <a href="pages/oop.html">OOP</a>, <a href="pages/interfaces.html">Interfaces</a>`;
    }
    
    // ============================================
    // CONSTRUCTORS
    // ============================================
    if (q.includes('constructor')) {
        return `<strong>🔨 Java Constructors - Object Initialization</strong><br><br>
        
        <strong>What is a Constructor?</strong><br>
        A special method called when an object is created with <code>new</code>. It initializes the object.<br><br>
        
        <strong>Rules:</strong><br>
        ✅ Name = Class name exactly<br>
        ✅ No return type (not even void)<br>
        ✅ Called automatically when object is created<br><br>
        
        <strong>Types of Constructors:</strong><br><br>
        
        <strong>1. Default Constructor:</strong><br>
        <pre>class Student {
    String name;
    int age;
}</pre><br>
        
        <strong>2. Parameterized Constructor:</strong><br>
        <pre>class Student {
    String name;
    int age;
    
    public Student(String n, int a) {
        name = n;
        age = a;
    }
}

Student s = new Student("John", 20);</pre><br>
        
        <strong>3. Constructor Overloading:</strong><br>
        <pre>class Student {
    public Student() { }
    public Student(String name) { }
    public Student(String name, int age) { }
}</pre><br>
        
        <strong>this() and super():</strong><br>
        <pre>public Student(String name, int grade) {
    super(name);  // Call parent constructor
    this.grade = grade;
}</pre><br>
        
        <strong>Related:</strong> <a href="pages/oop.html">OOP</a>, <a href="pages/encapsulation.html">Encapsulation</a>`;
    }
    
    // ============================================
    // STATIC KEYWORD
    // ============================================
    if (q.includes('static')) {
        return `<strong>⚙️ Java Static Keyword - Class-Level Members</strong><br><br>
        
        <strong>What is Static?</strong><br>
        Belongs to the class, not instances. Shared across all objects!<br><br>
        
        <strong>Static vs Instance:</strong><br>
        <pre>class Student {
    String name;           // Instance - each student has own
    static String school;  // Static - shared by all
}</pre><br>
        
        <strong>Static Variables:</strong><br>
        <pre>class Counter {
    static int count = 0;
    
    public Counter() {
        count++;
    }
}

new Counter();  // count = 1
new Counter();  // count = 2
System.out.println(Counter.count);  // 2</pre><br>
        
        <strong>Static Methods:</strong><br>
        <pre>class MathUtils {
    static int square(int x) {
        return x * x;
    }
}

int result = MathUtils.square(5);  // 25</pre><br>
        
        <strong>Static Block:</strong><br>
        <pre>class Config {
    static {
        // Runs once when class loads
    }
}</pre><br>
        
        <strong>Restrictions:</strong><br>
        ❌ Cannot use <code>this</code> or <code>super</code><br>
        ❌ Can only call other static members<br><br>
        
        <strong>Related:</strong> <a href="pages/methods.html">Methods</a>, <a href="pages/jvm.html">JVM Memory</a>`;
    }
    
    // ============================================
    // ACCESS MODIFIERS
    // ============================================
    if (q.includes('access modifier') || q.includes('private') || q.includes('public') || q.includes('protected') || q.includes('default')) {
        return `<strong>🔐 Java Access Modifiers - Controlling Visibility</strong><br><br>
        
        <strong>The Four Levels:</strong><br><br>
        
        <table style="width:100%;font-size:12px;text-align:left;">
        <tr><th>Modifier</th><th>Same Class</th><th>Same Package</th><th>Subclass</th><th>Other Packages</th></tr>
        <tr><td>public</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>
        <tr><td>protected</td><td>✓</td><td>✓</td><td>✓</td><td>✗</td></tr>
        <tr><td>default</td><td>✓</td><td>✓</td><td>✗</td><td>✗</td></tr>
        <tr><td>private</td><td>✓</td><td>✗</td><td>✗</td><td>✗</td></tr>
        </table><br><br>
        
        <strong>Examples:</strong><br>
        <pre>class BankAccount {
    private double balance;      // Only in this class
    protected String accountNo;  // + subclasses
    String pin;                  // Same package only
    public void deposit() { }   // Anywhere
}</pre><br>
        
        <strong>When to Use:</strong><br>
        • <strong>private:</strong> Hide data (encapsulation!)<br>
        • <strong>protected:</strong> For inheritance<br>
        • <strong>public:</strong> APIs, constants<br>
        • <strong>default:</strong> Package-private helpers<br><br>
        
        <strong>Related:</strong> <a href="pages/encapsulation.html">Encapsulation</a>, <a href="pages/inheritance.html">Inheritance</a>`;
    }
    
    // ============================================
    // INTERFACES
    // ============================================
    if (q.includes('interface')) {
        return `<strong>🔌 Java Interfaces - Contracts & Abstractions</strong><br><br>
        
        <strong>What is an Interface?</strong><br>
        A blueprint of a class that defines what methods a class must implement. It's 100% abstract (before Java 8).<br><br>
        
        <strong>Why Use Interfaces?</strong><br>
        ✅ Multiple inheritance (Java classes can't extend multiple)<br>
        ✅ Loose coupling<br>
        ✅ Code flexibility<br><br>
        
        <strong>Interface Example:</strong><br>
        <pre>interface Drawable {
    void draw();
}

class Circle implements Drawable {
    @Override
    public void draw() {
        System.out.println("Drawing Circle");
    }
}</pre>
        
        <strong>Java 8+ Features:</strong><br>
        <pre>interface Vehicle {
    void start();
    
    default void stop() {  // Default method
        System.out.println("Stopping");
    }
}</pre><br>
        
        <strong>Functional Interfaces:</strong><br>
        Interface with only one abstract method. Used for Lambda!<br>
        <pre>@FunctionalInterface
interface Calculator {
    int add(int a, int b);
}

Calculator calc = (a, b) -> a + b;
calc.add(5, 3);  // 8</pre><br>
        
        <strong>Related:</strong> <a href="pages/abstraction.html">Abstraction</a>, <a href="pages/oop.html">Polymorphism</a>`;
    }
    
    // ============================================
    // EXCEPTION HANDLING
    // ============================================
    if (q.includes('exception') || q.includes('try') || q.includes('catch') || q.includes('throw') || q.includes('finally')) {
        return `<strong>⚠️ Exception Handling - Managing Errors Gracefully</strong><br><br>
        
        <strong>What is an Exception?</strong><br>
        An event that disrupts normal program flow. Think of it as an error or unexpected situation!<br><br>
        
        <strong>Exception Hierarchy:</strong><br>
        <pre>Throwable
├── Error (system errors - don't handle)
└── Exception (handle these!)
    ├── RuntimeException (unchecked)
    │   ├── NullPointerException
    │   └── ArrayIndexOutOfBoundsException
    └── IOException (checked)</pre><br>
        
        <strong>Try-Catch-Finally:</strong><br>
        <pre>try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero!");
} finally {
    System.out.println("This always runs!");
}</pre>
        
        <strong>Throwing Exceptions:</strong><br>
        <pre>public void withdraw(double amount) throws Exception {
    if (amount > balance) {
        throw new Exception("Insufficient funds");
    }
}</pre>
        
        <strong>Best Practices:</strong><br>
        ✅ Catch specific exceptions, not Exception<br>
        ✅ Use finally for cleanup<br>
        ✅ Log exceptions<br><br>
        
        <strong>Related:</strong> <a href="pages/threads.html">Multithreading</a>, <a href="pages/oop.html">OOP</a>`;
    }
    
    // ============================================
    // MULTITHREADING
    // ============================================
    if (q.includes('thread') || q.includes('multi') || q.includes('concurr') || q.includes('synchronize')) {
        return `<strong>⚡ Multithreading - Concurrent Execution</strong><br><br>
        
        <strong>What is Multithreading?</strong><br>
        Running multiple threads simultaneously. Like having multiple workers doing different tasks at once!<br><br>
        
        <strong>Why Use Multithreading?</strong><br>
        ✅ Better CPU utilization<br>
        ✅ Faster execution on multi-core processors<br>
        ✅ Responsive UIs<br><br>
        
        <strong>Creating Threads - Method 1: Extending Thread</strong><br>
        <pre>class MyThread extends Thread {
    public void run() {
        System.out.println("Thread running");
    }
}
new MyThread().start();</pre><br>
        
        <strong>Method 2: Implementing Runnable</strong><br>
        <pre>class MyRunnable implements Runnable {
    public void run() {
        System.out.println("Runnable running");
    }
}
new Thread(new MyRunnable()).start();</pre><br>
        
        <strong>Method 3: Lambda (Java 8+)</strong><br>
        <pre>Runnable r = () -> System.out.println("Lambda");
new Thread(r).start();</pre><br>
        
        <strong>Thread Lifecycle:</strong><br>
        NEW → RUNNABLE → BLOCKED/WAITING → TERMINATED<br><br>
        
        <strong>Synchronization:</strong><br>
        <pre>synchronized void increment() {
    count++;
}</pre>
        
        <strong>Thread Safety Issues:</strong><br>
        ❌ Race Condition<br>
        ❌ Deadlock<br><br>
        
        <strong>Related:</strong> <a href="pages/interfaces.html">Runnable Interface</a>, <a href="pages/collections.html">Concurrent Collections</a>`;
    }
    
    // ============================================
    // STACK & HEAP MEMORY
    // ============================================
    if ((q.includes('stack') && q.includes('heap')) || q.includes('memory model') || q.includes('jvm memory')) {
        return `<strong>🧠 Stack vs Heap - JVM Memory Model</strong><br><br>
        
        <strong>Why Memory Matters?</strong><br>
        Understanding where variables are stored helps you write efficient, bug-free code!<br><br>
        
        <strong>Stack Memory:</strong><br>
        🔹 Fast, LIFO (Last In, First Out)<br>
        🔹 Stores: primitives, references, method calls<br>
        🔹 Thread-specific (each thread has own stack)<br>
        🔹 Size: ~1MB per thread<br>
        🔹 Automatic cleanup when method returns<br><br>
        
        <strong>Heap Memory:</strong><br>
        🔹 Larger, slower than stack<br>
        🔹 Stores: all objects<br>
        🔹 Shared across all threads<br>
        🔹 Garbage Collector manages it<br><br>
        
        <strong>Visual:</strong><br>
        <pre>void main() {
    int x = 10;              // Stack
    String s = "Hello";      // s→Stack, "Hello"→String Pool
    Person p = new Person(); // p→Stack, Person object→Heap
}</pre>
        
        <strong>Common Memory Issues:</strong><br>
        ❌ StackOverflowError - Too many method calls<br>
        ❌ OutOfMemoryError - Heap full<br><br>
        
        <strong>Related:</strong> <a href="pages/jvm.html">JVM Internals</a>, <a href="pages/arrays.html">Arrays</a>`;
    }
    
    // ============================================
    // DEFAULT RESPONSE
    // ============================================
    return `<strong>👋 Welcome to Java Learning with MAAI!</strong><br><br>
    I'm your AI teacher! Ask me about:<br><br>
    📜 <strong>Java History</strong> - When & why Java was created<br>
    💡 <strong>Why Java is Different</strong> - Unique features<br>
    🏛️ <strong>OOP (All 4 Pillars):</strong><br>
    • Encapsulation - Data hiding<br>
    • Inheritance - Code reuse<br>
    • Polymorphism - Many forms<br>
    • Abstraction - Hide complexity<br><br>
    🧠 <strong>Memory:</strong> Stack vs Heap<br>
    ⚠️ <strong>Exceptions:</strong> Try-catch<br>
    ⚡ <strong>Threads:</strong> Concurrency<br>
    📚 <a href="pages/oop.html">Explore OOP</a> | <a href="pages/threads.html">Explore Threads</a><br><br>
    <em>Ask any question! 😊</em>`;
}

