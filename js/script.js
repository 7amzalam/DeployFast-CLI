// Copy functionality for command blocks
document.querySelectorAll('.copy-btn').forEach(button => {
  button.addEventListener('click', function() {
    const command = this.parentElement.nextElementSibling.textContent.trim();
    navigator.clipboard.writeText(command.replace('$ ', ''));
    
    // Visual feedback
    const originalText = this.innerHTML;
    this.innerHTML = 'Copied!';
    this.classList.add('bg-green-900/20', 'text-green-500');
    
    setTimeout(() => {
      this.innerHTML = originalText;
      this.classList.remove('bg-green-900/20', 'text-green-500');
    }, 2000);
  });
});

// Typing animation for the terminal
const terminalLines = document.querySelectorAll('.terminal-line');
terminalLines.forEach((line, index) => {
  const text = line.textContent;
  line.innerHTML = '';
  line.style.display = 'inline-block';
  
  // Create a span for the text that will be typed
  const textSpan = document.createElement('span');
  textSpan.textContent = text;
  textSpan.style.overflow = 'hidden';
  textSpan.style.whiteSpace = 'nowrap';
  textSpan.style.display = 'inline-block';
  textSpan.style.verticalAlign = 'bottom';
  
  // Set animation based on index
  if (index === 0) {
    textSpan.style.animation = 'typing 3s steps(30, end) forwards';
  } else if (index === 1) {
    textSpan.style.animation = 'typing-2 3s steps(30, end) 3s forwards';
    textSpan.style.width = '0';
  } else if (index === 2) {
    textSpan.style.animation = 'typing-3 3s steps(30, end) 6s forwards';
    textSpan.style.width = '0';
  }
  
  line.appendChild(textSpan);
});