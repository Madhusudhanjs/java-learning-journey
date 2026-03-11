// ============================================
// JAVA LEARNING JOURNEY - Main Script
// Professional Learning Platform
// ============================================

// Scroll to section
function scrollToConcepts() {
    document.getElementById("journey-path").scrollIntoView({ behavior: "smooth" });
}

// ============================================
// AI CHATBOT - MAAI (Your Java Teacher)
// ============================================
function toggleAIChat() {
    var chat = document.getElementById('aiChat');
    if (chat) chat.classList.toggle('active');
}

function sendMessage() {
    var input = document.getElementById('aiInput');
    if (!input) return;
    
    var message = input.value.trim();
    if (!message) return;
    
    addMessage(message, 'user');
    input.value = '';
    
    showLoading();
    
    setTimeout(function() {
        removeLoading();
        var response = getAIResponse(message);
        addMessage(response, 'ai');
    }, 600 + Math.random() * 800);
}

function addMessage(text, sender) {
    var messages = document.getElementById('aiMessages');
    if (!messages) return;
    
    var div = document.createElement('div');
    div.className = 'ai-message ' + sender;
    div.innerHTML = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
}

function showLoading() {
    var messages = document.getElementById('aiMessages');
    if (!messages) return;
    
    var div = document.createElement('div');
    div.className = 'ai-message ai';
    div.id = 'loading-msg';
    div.innerHTML = '<span class="ai-loading"></span> Thinking...';
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
}

function removeLoading() {
    var loading = document.getElementById('loading-msg');
    if (loading) loading.remove();
}

// ============================================
// JUMPING ANIMATION FOR JOURNEY PATH
// ============================================
function jumpToStation(stationNum) {
    var char = document.getElementById('journeyChar');
    if (char) {
        char.style.animation = 'jump 0.6s ease';
        setTimeout(function() {
            char.style.animation = '';
        }, 600);
    }
}

// Add jump animation CSS dynamically
if (typeof document !== 'undefined') {
    var jumpStyle = document.createElement('style');
    jumpStyle.textContent = '@keyframes jump {0%{transform:translateY(0)}30%{transform:translateY(-30px) rotate(-10deg)}50%{transform:translateY(-15px) rotate(5deg)}70%{transform:translateY(-25px) rotate(-5deg)}100%{transform:translateY(0)}}.journey-character{position:absolute;left:5px;font-size:32px;z-index:10;transition:top 0.5s ease}';
    document.head.appendChild(jumpStyle);
}

// ============================================
// INTERVIEW QUESTIONS - Toggle
// ============================================
function toggleQuestion(element) {
    if (!element) return;
    
    var answer = element.querySelector('.answer');
    if (!answer) return;
    
    var isOpen = element.classList.contains('open');
    
    // Toggle the open class
    if (isOpen) {
        element.classList.remove('open');
        answer.style.display = 'none';
    } else {
        element.classList.add('open');
        answer.style.display = 'block';
    }
}

// ============================================
// MEMORY SIMULATION
// ============================================
function runPrimitive() {
    var stack = document.getElementById("stackArea");
    if (!stack) return;
    stack.innerHTML = '';
    
    var x = document.createElement("div");
    x.className = "variable-block";
    x.innerHTML = "int x = 10";
    
    var y = document.createElement("div");
    y.className = "variable-block";
    y.innerHTML = "int y = 20";
    
    stack.appendChild(x);
    setTimeout(function() { stack.appendChild(y); }, 200);
}

function createObject() {
    var stack = document.getElementById("stackArea");
    var heap = document.getElementById("heapArea");
    if (!stack || !heap) return;
    
    var ref = document.createElement("div");
    ref.className = "variable-block";
    ref.innerHTML = "Person p → ref@0xA123";
    stack.appendChild(ref);
    
    var obj = document.createElement("div");
    obj.className = "object-block";
    obj.innerHTML = "Person Object<br>name: John<br>age: 25";
    heap.appendChild(obj);
}

function addFrame(name) {
    var stack = document.getElementById("stackFrames");
    if (!stack) return;
    
    var frame = document.createElement("div");
    frame.className = "frame";
    frame.innerText = name;
    stack.appendChild(frame);
}

function callMain() { addFrame("main()"); }
function callMethodA() { addFrame("methodA()"); }
function callMethodB() { addFrame("methodB()"); }

function returnMethod() {
    var stack = document.getElementById("stackFrames");
    if (stack && stack.lastChild) {
        stack.removeChild(stack.lastChild);
    }
}

// Array Highlight
function highlightIndex(index) {
    var blocks = document.querySelectorAll('.array-block');
    blocks.forEach(function(b) { b.classList.remove('highlighted'); });
    if (blocks[index]) blocks[index].classList.add('highlighted');
}

function clearHighlight() {
    var blocks = document.querySelectorAll('.array-block');
    blocks.forEach(function(b) { b.classList.remove('highlighted'); });
}

// Thread Animation
var threadInterval = null;
var threadCounters = {1: 0, 2: 0, 3: 0};

function startThreads() {
    if (threadInterval) return;
    
    threadInterval = setInterval(function() {
        for (var i = 1; i <= 3; i++) {
            var body = document.getElementById('thread' + i + 'Body');
            if (body) {
                var states = ['running', 'waiting', 'processing', 'sleeping'];
                threadCounters[i] = (threadCounters[i] + 1) % 4;
                body.innerText = states[threadCounters[i]];
            }
        }
    }, 800);
}

function stopThreads() {
    if (threadInterval) {
        clearInterval(threadInterval);
        threadInterval = null;
    }
    for (var i = 1; i <= 3; i++) {
        var body = document.getElementById('thread' + i + 'Body');
        if (body) body.innerText = 'stopped';
    }
}

// Timeline Highlight
function highlightTimeline(day) {
    var items = document.querySelectorAll('.timeline-item');
    items.forEach(function(item) { item.style.opacity = '0.5'; });
    if (items[day - 1]) {
        items[day - 1].style.opacity = '1';
    }
}

// OOP Detail
function showOOPDetail(type) {
    var visual = document.getElementById('oopVisual');
    if (!visual) return;
    
    visual.style.display = 'block';
    
    var content = {
        'class': '<h3>Class</h3><p>A blueprint defining properties and behaviors.</p><pre>class Car {\n  String color;\n  int speed;\n  void drive() { }\n}</pre>',
        'object': '<h3>Object</h3><p>An instance of a class created with new.</p><pre>Car myCar = new Car();</pre>',
        'encapsulation': '<h3>Encapsulation</h3><p>Wrapping data with access control.</p><pre>private int age;\npublic void setAge(int a) {\n  if(a > 0) age = a;\n}</pre>',
        'inheritance': '<h3>Inheritance</h3><p>Child inherits from parent using extends.</p><pre>class Dog extends Animal {\n  void bark() { }\n}</pre>',
        'polymorphism': '<h3>Polymorphism</h3><p>Same interface, different implementations.</p><pre>Animal dog = new Dog();\ndog.speak();</pre>',
        'abstraction': '<h3>Abstraction</h3><p>Hiding complexity, showing essentials.</p><pre>interface Animal {\n  void speak();\n}</pre>'
    };
    
    visual.innerHTML = content[type] || '';
    visual.style.animation = 'fadeIn 0.5s ease';
}

// Exception Flow Animation
function runExceptionFlow() {
    var tryBox = document.getElementById('tryBox');
    var catchBox = document.getElementById('catchBox');
    var finallyBox = document.getElementById('finallyBox');
    
    if (tryBox) {
        tryBox.style.background = 'rgba(95, 168, 211, 0.2)';
        tryBox.style.transform = 'scale(1.02)';
    }
    
    setTimeout(function() {
        if (tryBox) {
            tryBox.style.background = '';
            tryBox.style.transform = 'scale(1)';
        }
        if (catchBox) {
            catchBox.style.background = 'rgba(211, 175, 95, 0.2)';
            catchBox.style.transform = 'scale(1.02)';
        }
    }, 800);
    
    setTimeout(function() {
        if (catchBox) catchBox.style.transform = 'scale(1)';
        if (finallyBox) {
            finallyBox.style.background = 'rgba(95, 191, 126, 0.2)';
            finallyBox.style.transform = 'scale(1.02)';
        }
    }, 1600);
    
    setTimeout(function() {
        if (finallyBox) {
            finallyBox.style.background = '';
            finallyBox.style.transform = 'scale(1)';
        }
    }, 2400);
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
if (typeof IntersectionObserver !== 'undefined') {
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.path-station, .link-card, .oop-card, .history-item').forEach(function(el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ============================================
// AI RESPONSE FUNCTION - COMPREHENSIVE
// ============================================
function getAIResponse(question) {
    var q = question.toLowerCase();
    
    // Introduction to Computers
    if (q.indexOf('computer') !== -1 || q.indexOf('what is computer') !== -1) {
        return '<strong>🖥️ Introduction to Computers</strong><br><br><strong>What is a Computer?</strong><br>A computer is an electronic device that takes input, processes it, and produces output. It follows the <strong>IPO cycle</strong>: Input → Processing → Output.<br><br><strong>Basic Components:</strong><br>🔹 <strong>Hardware:</strong> Physical parts (CPU, RAM, Hard Disk, Monitor, Keyboard)<br>🔹 <strong>Software:</strong> Programs and applications that run on hardware<br><br><strong>How Java Relates to Computers:</strong><br>Java is a high-level programming language that humans use to give instructions to computers. When you write Java code: 1. You write source code (.java file)<br>2. Java Compiler converts it to bytecode<br>3. JVM (Java Virtual Machine) executes the bytecode<br><br><strong>Related Topics:</strong> <a href="pages/jvm.html">JVM Internals</a>, <a href="pages/variables.html">Variables & Data Types</a>';
    }
    
    // Java History
    if (q.indexOf('history') !== -1 || q.indexOf('when java') !== -1 || q.indexOf('java started') !== -1) {
        return '<strong>📜 Java History: When, How & Why</strong><br><br><strong>🚀 When Did Java Start?</strong><br><strong>1991:</strong> James Gosling and his team at Sun Microsystems started a project called "Oak" (named after an oak tree outside Gosling\'s office).<br><br><strong>🌐 How Did Java Evolve?</strong><br>• <strong>1991:</strong> Created for consumer electronics (TVs, VCRs)<br>• <strong>1995:</strong> Renamed to Java (from "Java" coffee)<br>• <strong>May 23, 1995:</strong> First public release<br>• <strong>1996:</strong> JDK 1.0 released<br>• <strong>2004:</strong> Java 5 (Tiger) - Major features added<br>• <strong>2014:</strong> Java 8 - Lambda expressions, Streams<br>• <strong>2023:</strong> Java 21 (Latest LTS)<br><br><strong>💡 Why Was Java Created?</strong><br>1. <strong>Platform Problem:</strong> Different devices needed different code<br>2. <strong>Solution:</strong> Write Once, Run Anywhere (WORA)<br><br><strong>Related:</strong> <a href="pages/jvm.html">JVM</a>';
    }
    
    // Why Java is Different
    if (q.indexOf('why java') !== -1 || q.indexOf('different from') !== -1 || q.indexOf('unique') !== -1) {
        return '<strong>💡 Why Java is Different from Other Languages</strong><br><br><strong>1. Write Once, Run Anywhere (WORA)</strong><br>Unlike C/C++ that compiles to machine code for specific platforms, Java compiles to <strong>bytecode</strong> that runs on any device with JVM!<br><br><strong>2. Pure Object-Oriented</strong><br>Everything in Java is an object (except 8 primitives). No standalone functions!<br><br><strong>3. No Pointer Arithmetic</strong><br>Java removed dangerous pointers that cause buffer overflows. Memory access is safe!<br><br><strong>4. Automatic Memory Management</strong><br>No more manual free()! The Garbage Collector automatically reclaims unused memory.<br><br><strong>5. Built-in Multi-threading</strong><br>Java was designed with threading from day one.<br><br><strong>Related:</strong> <a href="pages/jvm.html">JVM</a>, <a href="pages/oop.html">OOP</a>';
    }
    
    // Main Method
    if (q.indexOf('main method') !== -1 || q.indexOf('entry point') !== -1) {
        return '<strong>🚀 The Main Method - Your Java Entry Point</strong><br><br><strong>What is the Main Method?</strong><br>It\'s the entry point where your Java program starts execution. Think of it as the "front door" of your program.<br><br><strong>The Signature:</strong><br><pre>public static void main(String[] args)</pre><br><strong>Let\'s Break It Down:</strong><br>🔹 <strong>public:</strong> Accessible from anywhere - JVM needs to call it<br>🔹 <strong>static:</strong> Can be called without creating an object<br>🔹 <strong>void:</strong> Returns nothing<br>🔹 <strong>main:</strong> The method name JVM looks for<br>🔹 <strong>String[] args:</strong> Command-line arguments<br><br><strong>Example:</strong><br><pre>public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}</pre><br><strong>Related:</strong> <a href="pages/methods.html">Methods</a>, <a href="pages/static.html">Static</a>';
    }
    
    // Data Types
    if (q.indexOf('data type') !== -1 || q.indexOf('primitive') !== -1 || q.indexOf('int ') !== -1) {
        return '<strong>🔢 Java Data Types - The Building Blocks</strong><br><br><strong>📦 Primitive Data Types (8 types):</strong><br><br><table style="width:100%;font-size:12px;text-align:left;"><tr><th>Type</th><th>Size</th><th>Range</th></tr><tr><td>byte</td><td>8-bit</td><td>-128 to 127</td></tr><tr><td>short</td><td>16-bit</td><td>-32,768 to 32,767</td></tr><tr><td>int</td><td>32-bit</td><td>-2B to 2B</td></tr><tr><td>long</td><td>64-bit</td><td>Huge numbers</td></tr><tr><td>float</td><td>32-bit</td><td>Decimals</td></tr><tr><td>double</td><td>64-bit</td><td>Precise decimals</td></tr><tr><td>char</td><td>16-bit</td><td>Unicode</td></tr><tr><td>boolean</td><td>1-bit</td><td>true/false</td></tr></table><br><br><strong>Reference Data Types:</strong><br>• Classes (String, Scanner)<br>• Interfaces<br>• Arrays<br><br><strong>Related:</strong> <a href="pages/variables.html">Variables</a>';
    }
    
    // Variables
    if (q.indexOf('variable') !== -1 && q.indexOf('final') === -1) {
        return '<strong>📦 Java Variables - Storing Data</strong><br><br><strong>What is a Variable?</strong><br>A variable is a container that holds data which can change during program execution. Think of it as a labeled box!<br><br><strong>Types of Variables:</strong><br><br><strong>1. Local Variables:</strong><br>Declared inside methods. Must be initialized before use.<br><br><strong>2. Instance Variables:</strong><br>Declared inside class, outside methods. Each object has its own copy.<br><br><strong>3. Static Variables:</strong><br>Shared across all objects. Belongs to class.<br><br><strong>Naming Rules:</strong><br>✅ Can use letters, numbers, _, $<br>✅ Must start with letter<br>✅ Case-sensitive<br>✅ Use camelCase<br><br><strong>Related:</strong> <a href="pages/variables.html">Data Types</a>';
    }
    
    // Operators
    if (q.indexOf('operator') !== -1 || q.indexOf('arithmetic') !== -1 || q.indexOf('logical') !== -1) {
        return '<strong>🔢 Java Operators</strong><br><br><strong>1. Arithmetic:</strong> + - * / %<br><strong>2. Relational:</strong> == != > < >= <=<br><strong>3. Logical:</strong> && || !<br><strong>4. Ternary:</strong> condition ? valueIfTrue : valueIfFalse<br><strong>5. Assignment:</strong> = += -= *= /=<br><br><strong>Operator Precedence:</strong><br>1. Parentheses ()<br>2. Unary + - ! ~ ++ --<br>3. Multiplicative * / %<br>4. Additive + -<br>5. Relational < > <= >=<br>6. Equality == !=<br>7. Logical && ||<br><br><strong>Related:</strong> <a href="pages/methods.html">Methods</a>';
    }
    
    // Methods
    if ((q.indexOf('method') !== -1 || q.indexOf('function') !== -1) && q.indexOf('main method') === -1) {
        return '<strong>📝 Java Methods - Reusable Code Blocks</strong><br><br><strong>What is a Method?</strong><br>A method is a collection of statements that perform a specific task. It promotes code reusability.<br><br><strong>Method Structure:</strong><br><pre>accessModifier returnType methodName(parameters) {\n    return value;\n}</pre><br><strong>Types:</strong><br>• void noReturn() {}<br>• int getNumber() { return 5; }<br>• static int add(int a, int b) { return a + b; }<br><br><strong>Why Use Methods?</strong><br>✅ Code Reusability<br>✅ Better Organization<br>✅ Easier Testing<br><br><strong>Related:</strong> <a href="pages/constructors.html">Constructors</a>';
    }
    
    // Arrays
    if (q.indexOf('array') !== -1) {
        return '<strong>📊 Java Arrays - Storing Multiple Values</strong><br><br><strong>What is an Array?</strong><br>An array is a container that holds multiple values of the same type. Think of it as a row of numbered lockers!<br><br><strong>Declaration & Initialization:</strong><br><pre>int[] numbers = new int[5];\nint[] nums = {1, 2, 3, 4, 5};</pre><br><strong>Accessing Elements:</strong><br><pre>System.out.println(nums[0]);  // First element\nSystem.out.println(nums.length);  // Array length</pre><br><strong>Limitations:</strong><br>❌ Fixed size<br>❌ No built-in methods<br><br><strong>Solution: Use Collections!</strong><br><pre>ArrayList<String> list = new ArrayList<>();\nlist.add("John");</pre><br><strong>Related:</strong> <a href="pages/collections.html">Collections</a>';
    }
    
    // Strings
    if (q.indexOf('string') !== -1 || q.indexOf('stringbuilder') !== -1) {
        return '<strong>🔤 Java Strings - Working with Text</strong><br><br><strong>What is a String?</strong><br>In Java, String is an object (not a primitive) that represents a sequence of characters.<br><br><strong>Creating Strings:</strong><br><pre>String s1 = "Hello";  // String pool\nString s2 = new String("Hello");  // Heap</pre><br><strong>Common Methods:</strong><br>• length() - returns length<br>• toUpperCase() - uppercase<br>• charAt(index) - get character<br>• substring(start, end) - get part<br>• replace(old, new) - replace text<br><br><strong>StringBuilder vs StringBuffer:</strong><br>• StringBuilder: Faster, not synchronized<br>• StringBuffer: Thread-safe, slower<br><br><strong>Related:</strong> <a href="pages/variables.html">Variables</a>';
    }
    
    // Method Overloading
    if (q.indexOf('overload') !== -1 || q.indexOf('method overloading') !== -1) {
        return '<strong>⚡ Method Overloading - Same Name, Different Jobs</strong><br><br><strong>What is Method Overloading?</strong><br>Having multiple methods with the same name but different parameters. The compiler decides which one to call!<br><br><strong>Three Ways to Overload:</strong><br><br><strong>1. Different Number of Parameters:</strong><br><pre>public int add(int a, int b) { return a + b; }\npublic int add(int a, int b, int c) { return a + b + c; }</pre><br><strong>2. Different Data Types:</strong><br><pre>public int add(int a, int b) { return a + b; }\npublic double add(double a, double b) { return a + b; }</pre><br><strong>Related:</strong> <a href="pages/methods.html">Methods</a>';
    }
    
    // Encapsulation
    if (q.indexOf('encapsulation') !== -1 || q.indexOf('data hiding') !== -1) {
        return '<strong>🔒 Encapsulation - The 1st Pillar of OOP</strong><br><br><strong>What is Encapsulation?</strong><br>Bundling data (variables) and methods that operate on that data into a single unit (class). Also hiding the internal details.<br><br><strong>Example - Bank Account:</strong><br><pre>class BankAccount {\n    private double balance;  // HIDDEN\n    \n    public void deposit(double amount) {\n        if (amount > 0) balance += amount;\n    }\n    \n    public double getBalance() {\n        return balance;\n    }\n}</pre><br><strong>Benefits:</strong><br>✅ Data Hiding - Can\'t directly modify balance<br>✅ Validation - Withdraw checks for sufficient funds<br>✅ Security - Protects sensitive data<br><br><strong>Related:</strong> <a href="pages/access-modifiers.html">Access Modifiers</a>';
    }
    
    // Inheritance
    if (q.indexOf('inheritance') !== -1 || q.indexOf('extends') !== -1) {
        return '<strong>🧬 Inheritance - The 2nd Pillar of OOP</strong><br><br><strong>What is Inheritance?</strong><br>A mechanism where a child class acquires properties and behaviors from a parent class. Promotes code reuse.<br><br><strong>Example:</strong><br><pre>class Animal {\n    public void eat() { }\n}\n\nclass Dog extends Animal {\n    public void bark() { }\n}\n\nDog dog = new Dog();\ndog.eat();  // From parent\ndog.bark(); // Own method</pre><br><strong>Types:</strong><br>• Single: One parent → one child<br>• Multilevel: Grandparent → parent → child<br>• Hierarchical: One parent → multiple children<br><br><strong>Related:</strong> <a href="pages/oop.html">OOP</a>';
    }
    
    // Polymorphism
    if (q.indexOf('polymorphism') !== -1 || q.indexOf('override') !== -1) {
        return '<strong>🎭 Polymorphism - The 3rd Pillar of OOP</strong><br><br><strong>What is Polymorphism?</strong><br>"Many Forms" - The ability of an object to take on many forms.<br><br><strong>Two Types:</strong><br>1. <strong>Compile-time (Method Overloading)</strong> - Same name, different parameters<br>2. <strong>Runtime (Method Overriding)</strong> - Same signature, different implementation<br><br><strong>Runtime Example:</strong><br><pre>class Animal {\n    public void speak() { }\n}\n\nclass Dog extends Animal {\n    public void speak() { System.out.println("Woof!"); }\n}\n\nAnimal animal = new Dog();\nanimal.speak();  // Woof!</pre><br><strong>Related:</strong> <a href="pages/oop.html">OOP</a>';
    }
    
    // Abstraction
    if (q.indexOf('abstraction') !== -1 || q.indexOf('abstract') !== -1) {
        return '<strong>🎯 Abstraction - The 4th Pillar of OOP</strong><br><br><strong>What is Abstraction?</strong><br>Hiding complex implementation details and showing only essential features. Focus on "WHAT" not "HOW".<br><br><strong>Real-World Examples:</strong><br>📱 Phone: Press call, don\'t know network mechanics<br>🚗 Car: Use pedal, don\'t know engine details<br>💳 ATM: Withdraw cash, don\'t know transactions<br><br><strong>How Java Achieves:</strong><br>1. <strong>Abstract Classes</strong> - Partial abstraction<br>2. <strong>Interfaces</strong> - Full abstraction<br><br><strong>Related:</strong> <a href="pages/oop.html">OOP</a>';
    }
    
    // Constructors
    if (q.indexOf('constructor') !== -1) {
        return '<strong>🔨 Java Constructors - Object Initialization</strong><br><br><strong>What is a Constructor?</strong><br>A special method called when an object is created with <code>new</code>. It initializes the object.<br><br><strong>Rules:</strong><br>✅ Name = Class name exactly<br>✅ No return type (not even void)<br>✅ Called automatically when object is created<br><br><strong>Types:</strong><br>• Default (no-arg) - provided if none exists<br>• Parameterized - with parameters<br>• Constructor Overloading - multiple constructors<br><br><strong>Related:</strong> <a href="pages/oop.html">OOP</a>';
    }
    
    // Static
    if (q.indexOf('static') !== -1) {
        return '<strong>⚙️ Java Static Keyword - Class-Level Members</strong><br><br><strong>What is Static?</strong><br>Belongs to the class, not instances. Shared across all objects!<br><br><strong>Static Variables:</strong><br><pre>static int count;  // Shared by all objects</pre><br><strong>Static Methods:</strong><br><pre>static int square(int x) { return x * x; }\n// Call: int result = MathUtils.square(5);</pre><br><strong>Static Block:</strong><br>Runs once when class loads.<br><br><strong>Restrictions:</strong><br>❌ Cannot use <code>this</code> or <code>super</code><br><br><strong>Related:</strong> <a href="pages/methods.html">Methods</a>';
    }
    
    // Access Modifiers
    if (q.indexOf('access modifier') !== -1 || q.indexOf('private') !== -1 || q.indexOf('public') !== -1) {
        return '<strong>🔐 Java Access Modifiers</strong><br><br><table style="width:100%;font-size:12px;text-align:left;"><tr><th>Modifier</th><th>Same Class</th><th>Same Package</th><th>Subclass</th><th>Other</th></tr><tr><td>public</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr><tr><td>protected</td><td>✓</td><td>✓</td><td>✓</td><td>✗</td></tr><tr><td>default</td><td>✓</td><td>✓</td><td>✗</td><td>✗</td></tr><tr><td>private</td><td>✓</td><td>✗</td><td>✗</td><td>✗</td></tr></table><br><br><strong>When to Use:</strong><br>• <strong>private:</strong> Hide data (encapsulation!)<br>• <strong>protected:</strong> For inheritance<br>• <strong>public:</strong> APIs, constants<br><br><strong>Related:</strong> <a href="pages/encapsulation.html">Encapsulation</a>';
    }
    
    // Interfaces
    if (q.indexOf('interface') !== -1) {
        return '<strong>🔌 Java Interfaces - Contracts & Abstractions</strong><br><br><strong>What is an Interface?</strong><br>A blueprint of a class that defines what methods a class must implement. It\'s 100% abstract (before Java 8).<br><br><strong>Why Use Interfaces?</strong><br>✅ Multiple inheritance (Java classes can\'t extend multiple)<br>✅ Loose coupling<br>✅ Code flexibility<br><br><strong>Example:</strong><br><pre>interface Drawable {\n    void draw();\n}\n\nclass Circle implements Drawable {\n    public void draw() { }\n}</pre><br><strong>Related:</strong> <a href="pages/abstraction.html">Abstraction</a>';
    }
    
    // Exceptions
    if (q.indexOf('exception') !== -1 || q.indexOf('try') !== -1 || q.indexOf('catch') !== -1) {
        return '<strong>⚠️ Exception Handling - Managing Errors</strong><br><br><strong>What is an Exception?</strong><br>An event that disrupts normal program flow.<br><br><strong>Try-Catch-Finally:</strong><br><pre>try {\n    int result = 10 / 0;\n} catch (ArithmeticException e) {\n    System.out.println("Cannot divide by zero!");\n} finally {\n    System.out.println("This always runs!");\n}</pre><br><strong>Exception Hierarchy:</strong><br>Throwable → Error | Exception<br>Exception → RuntimeException | IOException<br><br><strong>Related:</strong> <a href="pages/threads.html">Multithreading</a>';
    }
    
    // Threads
    if (q.indexOf('thread') !== -1 || q.indexOf('multi') !== -1 || q.indexOf('concurr') !== -1) {
        return '<strong>⚡ Multithreading - Concurrent Execution</strong><br><br><strong>What is Multithreading?</strong><br>Running multiple threads simultaneously. Like having multiple workers doing different tasks at once!<br><br><strong>Creating Threads:</strong><br><pre>// Method 1: Extending Thread\nclass MyThread extends Thread {\n    public void run() { }\n}\nnew MyThread().start();\n\n// Method 2: Implementing Runnable\nclass MyRunnable implements Runnable {\n    public void run() { }\n}\nnew Thread(new MyRunnable()).start();</pre><br><strong>Thread Lifecycle:</strong><br>NEW → RUNNABLE → BLOCKED/WAITING → TERMINATED<br><br><strong>Related:</strong> <a href="pages/interfaces.html">Runnable</a>';
    }
    
    // Stack & Heap
    if ((q.indexOf('stack') !== -1 && q.indexOf('heap') !== -1) || q.indexOf('memory model') !== -1) {
        return '<strong>🧠 Stack vs Heap - JVM Memory Model</strong><br><br><strong>Stack Memory:</strong><br>🔹 Fast, LIFO<br>🔹 Stores: primitives, references, method calls<br>🔹 Thread-specific<br>🔹 Automatic cleanup when method returns<br><br><strong>Heap Memory:</strong><br>🔹 Larger, slower than stack<br>🔹 Stores: all objects<br>🔹 Shared across all threads<br>🔹 Garbage Collector manages it<br><br><strong>Visual:</strong><br><pre>int x = 10;  // Stack\nString s = "Hello";  // s→Stack, "Hello"→Heap\nPerson p = new Person(); // p→Stack, object→Heap</pre><br><strong>Related:</strong> <a href="pages/jvm.html">JVM</a>';
    }
    
    // Default Response
    return '<strong>👋 Welcome to Java Learning with MAAI!</strong><br><br>I\'m your AI teacher! Ask me about:<br><br>📜 <strong>Java History</strong> - When & why Java was created<br>💡 <strong>Why Java is Different</strong> - Unique features<br>🏛️ <strong>OOP (All 4 Pillars):</strong><br>• Encapsulation - Data hiding<br>• Inheritance - Code reuse<br>• Polymorphism - Many forms<br>• Abstraction - Hide complexity<br><br>🧠 <strong>Memory:</strong> Stack vs Heap<br>⚠️ <strong>Exceptions:</strong> Try-catch<br>⚡ <strong>Threads:</strong> Concurrency<br><br><a href="pages/oop.html">Explore OOP</a> | <a href="pages/threads.html">Explore Threads</a><br><br><em>Ask any question! 😊</em>';
}

