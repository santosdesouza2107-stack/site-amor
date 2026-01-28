$(document).ready(function() {
    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        $('#mobile_btn').find('i').toggleClass('fa-x');
    });

    const sections = $('section');
    const navItems = $('.nav-item');

    $(window).on('scroll', function () {
        const header = $('header');
        const scrollPosition = $(window).scrollTop() - header.outerHeight();

        let activeSectionIndex = 0;

        if (scrollPosition <= 0) {
            header.css('box-shadow', 'none');
        } else {
            header.css('box-shadow', '5px 1px 5px rgba(0, 0, 0, 0.1');
        }

        sections.each(function(i) {
            const section = $(this);
            const sectionTop = section.offset().top - 96;
            const sectionBottom = sectionTop+ section.outerHeight();

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                activeSectionIndex = i;
                return false;
            }
        })

        navItems.removeClass('active');
        $(navItems[activeSectionIndex]).addClass('active');
    });

    ScrollReveal().reveal('#cta', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('.dish', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('#testimonial_chef', {
        origin: 'left',
        duration: 2500,
        distance: '20%'
    })

    ScrollReveal().reveal('.feedback', {
        origin: 'right',
        duration: 3000,
        distance: '20%'
    })

    // Garante que `tatto.png` tenha o mesmo tamanho da primeira `.dish-image` (se necessário)
    const $tattoo = $('img[src="src/images/tatto.png"]');
    const $firstDishImage = $('.dish-image').first();

    if ($tattoo.length && $firstDishImage.length) {
        const matchDimensions = function () {
            const w = $firstDishImage.width();
            const h = $firstDishImage.height();
            $tattoo.css({ width: w + 'px', height: h + 'px' });
        };

        // ajustar quando primeira imagem carregar (caso carregue assíncronamente)
        $firstDishImage.on('load', matchDimensions);

        // se já estiver carregada
        if ($firstDishImage[0].complete) {
            matchDimensions();
        }
    }

    // Nota: remoção da cópia automática de dimensões do hero para beijinho
    // para permitir controle via CSS (reduzir o beijinho sem ser sobrescrito pelo JS).
});