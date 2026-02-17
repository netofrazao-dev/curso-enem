/*
    AprovaMax ENEM
    JS puro:
    - Menu responsivo
    - Scroll suave
    - Animação de entrada das seções
    - Máscara de telefone
    - Validação do formulário de inscrição
    - Simulação de envio
    - Integração WhatsApp
    - Contadores animados
    - Preenchimento automático de plano ao clicar em "Quero este plano"
*/

document.addEventListener('DOMContentLoaded', function () {
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');
    const sectionsToReveal = document.querySelectorAll('.reveal');
    const telefoneInput = document.getElementById('telefone');
    const form = document.getElementById('inscricaoForm');
    const submitBtn = document.getElementById('submitInscricao');
    const whatsappBtn = document.getElementById('whatsappInscricao');
    const feedbackEl = document.getElementById('formFeedback');
    const counters = document.querySelectorAll('.counter');
    const planButtons = document.querySelectorAll('.plan-cta');
    const planoSelect = document.getElementById('plano');
    const currentYearSpan = document.getElementById('currentYear');

    /* MENU RESPONSIVO */
    if (navToggle && mainNav) {
        navToggle.addEventListener('click', function () {
            const isOpen = mainNav.classList.toggle('open');
            navToggle.classList.toggle('open', isOpen);
            navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 768 && mainNav.classList.contains('open')) {
                mainNav.classList.remove('open');
                navToggle.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    /* SCROLL SUAVE PARA ÂNCORAS */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId.length > 1) {
                const targetEl = document.querySelector(targetId);
                if (targetEl) {
                    e.preventDefault();
                    targetEl.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    /* ANIMAÇÃO DE ENTRADA DAS SEÇÕES */
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        sectionsToReveal.forEach(section => observer.observe(section));
    } else {
        sectionsToReveal.forEach(section => section.classList.add('visible'));
    }

    /* MÁSCARA TELEFONE BR - (00) 00000-0000 */
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function () {
            let digits = this.value.replace(/\D/g, '').slice(0, 11);
            let masked = digits;

            if (digits.length > 0) {
                masked = '(' + digits.substring(0, 2);
            }
            if (digits.length >= 3) {
                masked += ') ' + digits.substring(2, 7);
            }
            if (digits.length >= 8) {
                masked += '-' + digits.substring(7, 11);
            }

            this.value = masked;
        });
    }

    /* VALIDAÇÃO FORMULÁRIO INSCRIÇÃO */
    function showError(id, message) {
        const span = document.getElementById('error-' + id);
        if (span) span.textContent = message;
    }

    function clearErrors() {
        if (!form) return;
        const spans = form.querySelectorAll('.error-message');
        spans.forEach(span => (span.textContent = ''));
    }

    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(String(email).toLowerCase());
    }

    function validateForm() {
        if (!form) return false;
        let valid = true;

        const nome = form.nome.value.trim();
        const telefone = form.telefone.value.trim();
        const email = form.email.value.trim();
        const plano = form.plano.value;
        const modalidade = form.modalidade.value;

        clearErrors();

        if (nome.length < 3) {
            showError('nome', 'Informe seu nome completo.');
            valid = false;
        }

        const phoneDigits = telefone.replace(/\D/g, '');
        if (phoneDigits.length < 10) {
            showError('telefone', 'Informe um telefone válido.');
            valid = false;
        }

        if (!isValidEmail(email)) {
            showError('email', 'Informe um e-mail válido.');
            valid = false;
        }

        if (!plano) {
            showError('plano', 'Selecione um plano.');
            valid = false;
        }

        if (!modalidade) {
            showError('modalidade', 'Selecione uma modalidade.');
            valid = false;
        }

        return valid;
    }

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            if (!validateForm()) {
                if (feedbackEl) {
                    feedbackEl.textContent = 'Por favor, corrija os campos em destaque.';
                    feedbackEl.classList.remove('success');
                    feedbackEl.classList.add('error');
                }
                return;
            }

            if (feedbackEl) {
                feedbackEl.textContent = 'Enviando sua inscrição...';
                feedbackEl.classList.remove('error');
                feedbackEl.classList.add('success');
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Enviando...';
            }

            setTimeout(() => {
                if (feedbackEl) {
                    feedbackEl.textContent = 'Inscrição enviada com sucesso! Em breve nossa equipe entrará em contato.';
                    feedbackEl.classList.add('success');
                }
                form.reset();
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Enviar Inscrição';
                }
            }, 1500);
        });
    }

    /* INTEGRAÇÃO WHATSAPP - INSCRIÇÃO */
    if (whatsappBtn && form) {
        whatsappBtn.addEventListener('click', function () {
            const nome = form.nome.value.trim();
            const telefone = form.telefone.value.trim();
            const email = form.email.value.trim();
            const plano = form.plano.value;
            const modalidade = form.modalidade.value;

            let text = 'Ol%C3%A1%2C%20gostaria%20de%20me%20inscrever%20no%20curso%20AprovaMax%20ENEM.%0A%0A';

            if (nome) text += `Nome%3A%20${encodeURIComponent(nome)}%0A`;
            if (telefone) text += `Telefone%3A%20${encodeURIComponent(telefone)}%0A`;
            if (email) text += `E-mail%3A%20${encodeURIComponent(email)}%0A`;
            if (plano) text += `Plano%3A%20${encodeURIComponent(plano)}%0A`;
            if (modalidade) text += `Modalidade%3A%20${encodeURIComponent(modalidade)}%0A`;

            const url = `https://wa.me/5511988886060?text=${text}`;
            window.open(url, '_blank');
        });
    }

    /* CONTADORES ANIMADOS */
    function animateCounter(counterEl) {
        const target = parseInt(counterEl.getAttribute('data-target') || '0', 10);
        const suffix = counterEl.getAttribute('data-suffix') || '';
        let current = 0;
        const duration = 1600;
        const startTime = performance.now();

        function update(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            current = Math.floor(target * progress);
            counterEl.textContent = current + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                counterEl.textContent = target + suffix;
            }
        }

        requestAnimationFrame(update);
    }

    if (counters.length > 0) {
        if ('IntersectionObserver' in window) {
            const counterObserver = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            animateCounter(entry.target);
                            obs.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.4 }
            );

            counters.forEach(counter => counterObserver.observe(counter));
        } else {
            counters.forEach(counter => animateCounter(counter));
        }
    }

    /* PREENCHE PLANO AO CLICAR EM "QUERO ESTE PLANO" */
    if (planButtons.length && planoSelect) {
        planButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const plan = btn.getAttribute('data-plan');
                if (plan) {
                    planoSelect.value = plan;
                    document.getElementById('inscricao').scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    /* ANO ATUAL NO RODAPÉ */
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
});