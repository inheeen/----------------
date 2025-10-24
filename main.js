document.addEventListener('DOMContentLoaded', function() {
    const progressContainer = document.querySelector('.progress-section__container');
    const progress = new Progress(progressContainer, {
        size: 120,
        strokeWidth: 8,
        color: '#005BFF'
    });

    const valueInput = document.getElementById('value');
    const animateCheckbox = document.getElementById('animate');
    const hideCheckbox = document.getElementById('hide');

    valueInput.value = '0';
    progress.setValue(0);

    valueInput.addEventListener('input', function() {
        const value = parseInt(this.value) || 0;
        progress.setValue(value);
    });

    valueInput.addEventListener('blur', function() {
        const value = parseInt(this.value) || 0;
        const clampedValue = Math.max(0, Math.min(100, value));
        this.value = clampedValue;
        progress.setValue(clampedValue);
    });

    valueInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            this.blur();
        }
    });

    animateCheckbox.addEventListener('change', function() {
        progress.setAnimate(this.checked);
    });

    hideCheckbox.addEventListener('change', function() {
        progress.setVisible(!this.checked);
    });

    console.log('Progress API demo:');
    console.log('progress.setValue(50).startAnimation().show()');

    function handleResize() {
        const isPortrait = window.innerHeight > window.innerWidth;
        console.log('Orientation:', isPortrait ? 'portrait' : 'landscape');
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
});