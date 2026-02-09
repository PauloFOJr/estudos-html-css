document.addEventListener('DOMContentLoaded', () => {
    //1.No JS, pegar o evneto de submit o formuláriopara evitar o recarregamento da página
    const form = document.querySelector('.form');
    const btn = document.querySelector('.btn');
    const htmlCode = document.querySelector('.html-code');
    const cssCode = document.querySelector('.css-code');
    const preview = document.querySelector('.preview-area');

    form.addEventListener('submit', async event => {
        event.preventDefault(); //Etiva o recarregamento da página
        const description = document.getElementById('description').value;
        setLoadingState(true); // Define o estado de carregamento
        try {
            const response = await fetch("https://paulojr.app.n8n.cloud/webhook/984b733a-196b-431b-8276-395529ffd095", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ description })
            });

            const data = await response.json();
            console.log(data);
           
            htmlCode.textContent = data.code;
            cssCode.textContent = data.style;
           
            preview.style.display = "block";
            preview.innerHTML = data.code;

            let styleTag = document.getElementById('dynamic-style');
            if (styleTag) styleTag.remove();
            if (data.style) {
                styleTag = document.createElement('style');
                styleTag.id = 'dynamic-style';
                styleTag.textContent = data.style;
                document.head.appendChild(styleTag);
            }

        } catch (error) {
            console.error('Erro:', error);
        } finally {
            setLoadingState(false); // Restaura o estado do botão
         }
    })

    function setLoadingState(isLoading) {
        btn.innerHTML = isLoading ? 'Gerando Background...' : 'Gerar Background';
    }
});
