/**
  * Header Connect
  * retinaLogo
  * ajaxContactForm
  * headerFixed
  * select js
  * mobileNav
  * ajaxSubscribe
  * alertBox
  * loadmore
*/

; (function ($) {
    "use strict";

    var themesflatTheme = {

        // Main init function
        init: function () {
            this.config();
            this.events();
        },

        // Define vars for caching
        config: function () {
            this.config = {
                $window: $(window),
                $document: $(document),
            };
        },

        // Events
        events: function () {
            var self = this;

            // Run on document ready
            self.config.$document.on('ready', function () {


                // Retina Logos
                self.retinaLogo();


            });

            // Run on Window Load
            self.config.$window.on('load', function () {

            });
        },

    }; // end themesflatTheme

    // Start things up
    themesflatTheme.init();

    
    //  show logo home2 
    $('#showlogo').prepend('<a href="index.html"><img id="theImg" src="assets/images/logo/logo2.png" /></a>');

    $('.select_js').niceSelect();

    //Submenu Dropdown Toggle
    if ($('.main-header li.dropdown2 ul').length) {
        $('.main-header li.dropdown2').append('<div class="dropdown2-btn"></div>');

        //Dropdown Button
        $('.main-header li.dropdown2 .dropdown2-btn').on('click', function () {
            $(this).prev('ul').slideToggle(500);
        });

        //Disable dropdown parent link
        $('.navigation li.dropdown2 > a').on('click', function (e) {
            e.preventDefault();
        });

        //Disable dropdown parent link
        $('.main-header .navigation li.dropdown2 > a,.hidden-bar .side-menu li.dropdown2 > a').on('click', function (e) {
            e.preventDefault();
        });

        $('.price-block .features .arrow').on('click', function (e) {
            $(e.target.offsetParent.offsetParent.offsetParent).toggleClass('active-show-hidden')
        });

    }
    // Mobile Nav Hide Show
    if ($('.mobile-menu').length) {

        //$('.mobile-menu .menu-box').mCustomScrollbar();

        var mobileMenuContent = $('.main-header .nav-outer .main-menu').html();
        $('.mobile-menu .menu-box .menu-outer').append(mobileMenuContent);
        $('.sticky-header .main-menu').append(mobileMenuContent);

        //Hide / Show Submenu
        $('.mobile-menu .navigation > li.dropdown2 > .dropdown2-btn').on('click', function (e) {
            e.preventDefault();
            var target = $(this).parent('li').children('ul');

            if ($(target).is(':visible')) {
                $(this).parent('li').removeClass('open');
                $(target).slideUp(500);
                $(this).parents('.navigation').children('li.dropdown2').removeClass('open');
                $(this).parents('.navigation').children('li.dropdown2 > ul').slideUp(500);
                return false;
            } else {
                $(this).parents('.navigation').children('li.dropdown2').removeClass('open');
                $(this).parents('.navigation').children('li.dropdown2').children('ul').slideUp(500);
                $(this).parent('li').toggleClass('open');
                $(this).parent('li').children('ul').slideToggle(500);
            }
        });

        //3rd Level Nav
        $('.mobile-menu .navigation > li.dropdown2 > ul  > li.dropdown2 > .dropdown2-btn').on('click', function (e) {
            e.preventDefault();
            var targetInner = $(this).parent('li').children('ul');

            if ($(targetInner).is(':visible')) {
                $(this).parent('li').removeClass('open');
                $(targetInner).slideUp(500);
                $(this).parents('.navigation > ul').find('li.dropdown2').removeClass('open');
                $(this).parents('.navigation > ul').find('li.dropdown > ul').slideUp(500);
                return false;
            } else {
                $(this).parents('.navigation > ul').find('li.dropdown2').removeClass('open');
                $(this).parents('.navigation > ul').find('li.dropdown2 > ul').slideUp(500);
                $(this).parent('li').toggleClass('open');
                $(this).parent('li').children('ul').slideToggle(500);
            }
        });

        //Menu Toggle Btn
        $('.mobile-nav-toggler').on('click', function () {
            $('body').addClass('mobile-menu-visible');

        });

        //Menu Toggle Btn
        $('.mobile-menu .menu-backdrop, .close-btn').on('click', function () {
            $('body').removeClass('mobile-menu-visible');
            $('.mobile-menu .navigation > li').removeClass('open');
            $('.mobile-menu .navigation li ul').slideUp(0);
        });

        $(document).keydown(function (e) {
            if (e.keyCode === 27) {
                $('body').removeClass('mobile-menu-visible');
                $('.mobile-menu .navigation > li').removeClass('open');
                $('.mobile-menu .navigation li ul').slideUp(0);
            }
        });

    }

    var ajaxSubscribe = {
        obj: {
            subscribeEmail: $('#subscribe-email'),
            subscribeButton: $('#subscribe-button'),
            subscribeMsg: $('#subscribe-msg'),
            subscribeContent: $("#subscribe-content"),
            dataMailchimp: $('#subscribe-form').attr('data-mailchimp'),
            success_message: '<div class="notification_ok">Thank you for joining our mailing list! Please check your email for a confirmation link.</div>',
            failure_message: '<div class="notification_error">Error! <strong>There was a problem processing your submission.</strong></div>',
            noticeError: '<div class="notification_error">{msg}</div>',
            noticeInfo: '<div class="notification_error">{msg}</div>',
            basicAction: 'mail/subscribe.php',
            mailChimpAction: 'mail/subscribe-mailchimp.php'
        },

        eventLoad: function () {
            var objUse = ajaxSubscribe.obj;

            $(objUse.subscribeButton).on('click', function () {
                if (window.ajaxCalling) return;
                var isMailchimp = objUse.dataMailchimp === 'true';

                if (isMailchimp) {
                    ajaxSubscribe.ajaxCall(objUse.mailChimpAction);
                } else {
                    ajaxSubscribe.ajaxCall(objUse.basicAction);
                }
            });
        },

        ajaxCall: function (action) {
            window.ajaxCalling = true;
            var objUse = ajaxSubscribe.obj;
            var messageDiv = objUse.subscribeMsg.html('').hide();
            $.ajax({
                url: action,
                type: 'POST',
                dataType: 'json',
                data: {
                    subscribeEmail: objUse.subscribeEmail.val()
                },
                success: function (responseData, textStatus, jqXHR) {
                    if (responseData.status) {
                        objUse.subscribeContent.fadeOut(500, function () {
                            messageDiv.html(objUse.success_message).fadeIn(500);
                        });
                    } else {
                        switch (responseData.msg) {
                            case "email-required":
                                messageDiv.html(objUse.noticeError.replace('{msg}', 'Error! <strong>Email is required.</strong>'));
                                break;
                            case "email-err":
                                messageDiv.html(objUse.noticeError.replace('{msg}', 'Error! <strong>Email invalid.</strong>'));
                                break;
                            case "duplicate":
                                messageDiv.html(objUse.noticeError.replace('{msg}', 'Error! <strong>Email is duplicate.</strong>'));
                                break;
                            case "filewrite":
                                messageDiv.html(objUse.noticeInfo.replace('{msg}', 'Error! <strong>Mail list file is open.</strong>'));
                                break;
                            case "undefined":
                                messageDiv.html(objUse.noticeInfo.replace('{msg}', 'Error! <strong>undefined error.</strong>'));
                                break;
                            case "api-error":
                                objUse.subscribeContent.fadeOut(500, function () {
                                    messageDiv.html(objUse.failure_message);
                                });
                        }
                        messageDiv.fadeIn(500);
                    }
                },
                error: function (jqXHR, textStatus, errorThrown) {
                    alert('Connection error');
                },
                complete: function (data) {
                    window.ajaxCalling = false;
                }
            });
        }
    };

    var alertBox = function () {
        $(document).on('click', '.close', function (e) {
            $(this).closest('.flat-alert').remove();
            e.preventDefault();
        })
    };

    $("#newsearch").focus(function () {
        $(".search-content").slideDown(250).show();
    });

    $("#newsearch").on("change, blur", function () {
        $(".search-content").slideUp().hide(250);
    });

    $(".faq-question").on('click', function () {
        let box = $(this).closest(".faq");
        if (box.hasClass('faq-active')) {
            box.find('.faq-answer').slideUp(300);
            box.removeClass('faq-active');
        } else {
            box.find('.faq-answer').slideDown(300);
            box.addClass('faq-active');
        }
    });
  
    
    // Dom Ready
    $(function () {
        ajaxSubscribe.eventLoad();
        alertBox();
       
    });

})(jQuery);

/* Global 3-language support for all template pages */
(function () {
    "use strict";

    var STORAGE_KEY = "myweb_lang";
    var supported = ["uz", "ru", "en"];
    var currentLang = localStorage.getItem(STORAGE_KEY) || "uz";
    if (supported.indexOf(currentLang) === -1) currentLang = "uz";
    var originalTextMap = new WeakMap();
    var isApplyingTranslations = false;

    var translations = {
        uz: {
            "Vitour - Travel & Tour Booking HTML Template": "MyWeb Travel - O'zbekiston bo'ylab sayohat va tur bron qilish",
            "Home": "Bosh sahifa",
            "Tour": "Turlar",
            "Destination": "Yo'nalishlar",
            "Blog": "Blog",
            "Pages": "Sahifalar",
            "Dashboard": "Boshqaruv",
            "Contact": "Aloqa",
            "About Us": "Biz haqimizda",
            "Team member": "Jamoa",
            "Gallery": "Galereya",
            "Terms & Condition": "Shartlar va qoidalar",
            "Help center": "Yordam markazi",
            "My booking": "Buyurtmalarim",
            "My Listing": "Ro'yxatim",
            "Add Tour": "Tur qo'shish",
            "My Favorites": "Sevimlilarim",
            "My profile": "Profilim",
            "Sign in": "Kirish",
            "Booking": "Bron qilish",
            "Booking Now": "Hozir bron qilish",
            "Search": "Qidirish",
            "Type": "Tur turi",
            "Duration": "Davomiyligi",
            "Guests": "Mehmonlar",
            "Направления": "Yo'nalishlar",
            "Destination": "Yo'nalish",
            "Search here...": "Qidiruv...",
            "Explore the world": "Dunyoni kashf eting",
            "Tour Travel & Adventure": "O'zbekistonda sayohat va sarguzasht",
            "Who we are": "Biz kimmiz",
            "Get In Touch": "Bog'lanish",
            "Get in touch": "Bog'laning",
            "Read More": "Batafsil",
            "Learn More": "Ko'proq",
            "View all tours": "Barcha turlar",
            "Client Testimonials": "Mijozlar fikri",
            "What They Say": "Ular nima deydi",
            "Follow Us:": "Bizni kuzating:",
            "Services": "Xizmatlar",
            "Newsletter": "Yangiliklar",
            "Enter Email Address": "Email kiriting",
            "The world’s first and largest digital market place for crypto collectibles and non-fungible tokens NFTs. Buy": "MyWeb — O'zbekiston bo'ylab ishonchli sayohat xizmati.",
            "Copyright © 2024 Vitour. All Rights Reserved.": "Mualliflik huquqi © 2024 MyWeb. Barcha huquqlar himoyalangan.",
            "Tashkent": "Toshkent",
            "Samarkand": "Samarqand",
            "Bukhara": "Buxoro",
            "Khiva": "Xiva",
            "Fergana": "Farg'ona",
            "Uzbekistan": "O'zbekiston",
            "Trusted travel guide": "Ishonchli gidlar",
            "Personalized Trips": "Shaxsiy tur paketlari",
            "Ready to adventure and enjoy natural beauty?": "Sarguzashtga va go'zal tabiatga tayyormisiz?",
            "Let's get started": "Boshlash",
            "Checkout Beautiful Places Around The World.": "O'zbekistonning go'zal joylarini kashf eting.",
            "Checkout Beautiful Places Around Uzbekistan.": "O'zbekistonning go'zal joylarini kashf eting.",
            "info@example.com": "info@myweb.uz",
            "+(123) 1800-567-8990": "+998 71 200-00-01",
            "+123 222 777 6565": "+998 90 123-45-67",
            "London, United Kingdom": "Toshkent, O'zbekiston",
            "350 5th Ave, New York, USA": "Amir Temur ko'chasi 108, Toshkent",
            "USD": "UZS",
            "$": "UZS ",
            "Melborn ,Australia": "Toshkent, O'zbekiston",
            "HaNoi ,Vietnam": "Samarqand, O'zbekiston",
            "Tokyo , Janpan": "Buxoro, O'zbekiston",
            "Seoul , Korea": "Xiva, O'zbekiston",
            "Language": "Til",
            "Japan": "O'zbek",
            "Vietnames": "Rus",
            "Korea": "Ingliz",
            "Any": "Istalgan",
            "Month": "Oy",
            "1 Month": "1 oy",
            "2 Month": "2 oy",
            "3 Month": "3 oy",
            "10-15 day": "10-15 kun",
            "15-30 day": "15-30 kun",
            "20-30 day": "20-30 kun",
            "Accepts Credit Cards": "Karta orqali to'lov",
            "Car Parking": "Avtoturargoh",
            "Free Coupons": "Bepul kuponlar",
            "Laundry Service": "Kir yuvish xizmati",
            "Outdoor Seating": "Ochiq joyda o'tirish",
            "Booking Type": "Tur turi",
            "2-4 days tour": "2-4 kunlik tur",
            "3-6 days tour": "3-6 kunlik tur",
            "4-8 days tour": "4-8 kunlik tur",
            "5-10 days tour": "5-10 kunlik tur"
            ,
            "Samarkand Registan Tour": "Samarqand Registon sayohati",
            "Bukhara Old City Journey": "Buxoro eski shahar sayohati",
            "Khiva Ichan Kala Experience": "Xiva Ichan-Qal'a tajribasi",
            "Tashkent City Discovery": "Toshkent shahar sayohati",
            "Fergana Valley Culture Trip": "Farg'ona vodiysi madaniy safari",
            "Nukus Savitsky Museum Tour": "Nukus Savitskiy muzeyi sayohati",
            "Chimgan Mountains Adventure": "Chimyon tog'lari sarguzashti",
            "Charvak Lake Weekend": "Chorvoq ko'li dam olish safari",
            "Samarkand, Uzbekistan": "Samarqand, O'zbekiston",
            "Bukhara, Uzbekistan": "Buxoro, O'zbekiston",
            "Khiva, Uzbekistan": "Xiva, O'zbekiston",
            "Tashkent, Uzbekistan": "Toshkent, O'zbekiston",
            "Fergana, Uzbekistan": "Farg'ona, O'zbekiston",
            "Nukus, Uzbekistan": "Nukus, O'zbekiston",
            "Chimgan, Uzbekistan": "Chimyon, O'zbekiston",
            "Charvak, Uzbekistan": "Chorvoq, O'zbekiston"
        },
        ru: {
            "Vitour - Travel & Tour Booking HTML Template": "MyWeb Travel - Туры и бронирование по Узбекистану",
            "Home": "Главная",
            "Tour": "Туры",
            "Destination": "Направления",
            "Blog": "Блог",
            "Pages": "Страницы",
            "Dashboard": "Панель",
            "Contact": "Контакты",
            "About Us": "О нас",
            "Team member": "Команда",
            "Gallery": "Галерея",
            "Terms & Condition": "Условия и правила",
            "Help center": "Центр помощи",
            "My booking": "Мои бронирования",
            "My Listing": "Мои туры",
            "Add Tour": "Добавить тур",
            "My Favorites": "Избранное",
            "My profile": "Профиль",
            "Sign in": "Войти",
            "Booking": "Бронирование",
            "Booking Now": "Забронировать",
            "Search": "Поиск",
            "Type": "Тип",
            "Duration": "Длительность",
            "Guests": "Гости",
            "Destination": "Направление",
            "Направления": "Направления",
            "Search here...": "Поиск...",
            "Explore the world": "Откройте мир",
            "Tour Travel & Adventure": "Путешествия и приключения по Узбекистану",
            "Who we are": "Кто мы",
            "Get In Touch": "Связаться",
            "Get in touch": "Свяжитесь с нами",
            "Read More": "Подробнее",
            "Learn More": "Узнать больше",
            "View all tours": "Все туры",
            "Client Testimonials": "Отзывы клиентов",
            "What They Say": "Что говорят",
            "Follow Us:": "Мы в соцсетях:",
            "Services": "Услуги",
            "Newsletter": "Новости",
            "Enter Email Address": "Введите email",
            "The world’s first and largest digital market place for crypto collectibles and non-fungible tokens NFTs. Buy": "MyWeb — надежный сервис путешествий по Узбекистану.",
            "Copyright © 2024 Vitour. All Rights Reserved.": "Авторские права © 2024 MyWeb. Все права защищены.",
            "Tashkent": "Ташкент",
            "Samarkand": "Самарканд",
            "Bukhara": "Бухара",
            "Khiva": "Хива",
            "Fergana": "Фергана",
            "Uzbekistan": "Узбекистан",
            "Trusted travel guide": "Надежные гиды",
            "Personalized Trips": "Персональные туры",
            "Ready to adventure and enjoy natural beauty?": "Готовы к приключениям и красоте природы?",
            "Let's get started": "Начать",
            "Checkout Beautiful Places Around The World.": "Откройте красивые места Узбекистана.",
            "Checkout Beautiful Places Around Uzbekistan.": "Откройте красивые места Узбекистана.",
            "info@example.com": "info@myweb.uz",
            "+(123) 1800-567-8990": "+998 71 200-00-01",
            "+123 222 777 6565": "+998 90 123-45-67",
            "London, United Kingdom": "Ташкент, Узбекистан",
            "350 5th Ave, New York, USA": "проспект Амира Темура 108, Ташкент",
            "USD": "UZS",
            "$": "UZS ",
            "Melborn ,Australia": "Ташкент, Узбекистан",
            "HaNoi ,Vietnam": "Самарканд, Узбекистан",
            "Tokyo , Janpan": "Бухара, Узбекистан",
            "Seoul , Korea": "Хива, Узбекистан",
            "Language": "Язык",
            "Japan": "Узбекский",
            "Vietnames": "Русский",
            "Korea": "Английский",
            "Any": "Любой",
            "Month": "Месяц",
            "1 Month": "1 месяц",
            "2 Month": "2 месяца",
            "3 Month": "3 месяца",
            "10-15 day": "10-15 дней",
            "15-30 day": "15-30 дней",
            "20-30 day": "20-30 дней",
            "Accepts Credit Cards": "Оплата картой",
            "Car Parking": "Парковка",
            "Free Coupons": "Бесплатные купоны",
            "Laundry Service": "Прачечная",
            "Outdoor Seating": "Летняя терраса",
            "Booking Type": "Тип тура",
            "2-4 days tour": "Тур 2-4 дня",
            "3-6 days tour": "Тур 3-6 дней",
            "4-8 days tour": "Тур 4-8 дней",
            "5-10 days tour": "Тур 5-10 дней",
            "Samarkand Registan Tour": "Тур по Регистану в Самарканде",
            "Bukhara Old City Journey": "Путешествие по старой Бухаре",
            "Khiva Ichan Kala Experience": "Экскурсия по Ичан-Кале в Хиве",
            "Tashkent City Discovery": "Знакомство с Ташкентом",
            "Fergana Valley Culture Trip": "Культурный тур по Ферганской долине",
            "Nukus Savitsky Museum Tour": "Тур в музей Савицкого в Нукусе",
            "Chimgan Mountains Adventure": "Приключение в горах Чимгана",
            "Charvak Lake Weekend": "Выходные на озере Чарвак",
            "Samarkand, Uzbekistan": "Самарканд, Узбекистан",
            "Bukhara, Uzbekistan": "Бухара, Узбекистан",
            "Khiva, Uzbekistan": "Хива, Узбекистан",
            "Tashkent, Uzbekistan": "Ташкент, Узбекистан",
            "Fergana, Uzbekistan": "Фергана, Узбекистан",
            "Nukus, Uzbekistan": "Нукус, Узбекистан",
            "Chimgan, Uzbekistan": "Чимган, Узбекистан",
            "Charvak, Uzbekistan": "Чарвак, Узбекистан"
        },
        en: {
            "Vitour - Travel & Tour Booking HTML Template": "MyWeb Travel - Uzbekistan Tours & Booking",
            "Home": "Home",
            "Tour": "Tours",
            "Destination": "Destinations",
            "Blog": "Blog",
            "Pages": "Pages",
            "Dashboard": "Dashboard",
            "Contact": "Contact",
            "About Us": "About Us",
            "Team member": "Team",
            "Gallery": "Gallery",
            "Terms & Condition": "Terms & Conditions",
            "Help center": "Help Center",
            "My booking": "My Booking",
            "My Listing": "My Listing",
            "Add Tour": "Add Tour",
            "My Favorites": "My Favorites",
            "My profile": "My Profile",
            "Sign in": "Sign in",
            "Booking": "Booking",
            "Booking Now": "Book Now",
            "Search": "Search",
            "Type": "Type",
            "Duration": "Duration",
            "Guests": "Guests",
            "Destination": "Destination",
            "Направления": "Destinations",
            "Search here...": "Search...",
            "Explore the world": "Explore Uzbekistan",
            "Tour Travel & Adventure": "Uzbekistan Travel & Adventure",
            "Who we are": "Who we are",
            "Get In Touch": "Get in Touch",
            "Get in touch": "Get in touch",
            "Read More": "Read More",
            "Learn More": "Learn More",
            "View all tours": "View all tours",
            "Client Testimonials": "Client Testimonials",
            "What They Say": "What They Say",
            "Follow Us:": "Follow Us:",
            "Services": "Services",
            "Newsletter": "Newsletter",
            "Enter Email Address": "Enter Email",
            "The world’s first and largest digital market place for crypto collectibles and non-fungible tokens NFTs. Buy": "MyWeb is a trusted travel service for trips across Uzbekistan.",
            "Copyright © 2024 Vitour. All Rights Reserved.": "Copyright © 2024 MyWeb. All Rights Reserved.",
            "Tashkent": "Tashkent",
            "Samarkand": "Samarkand",
            "Bukhara": "Bukhara",
            "Khiva": "Khiva",
            "Fergana": "Fergana",
            "Uzbekistan": "Uzbekistan",
            "Trusted travel guide": "Trusted travel guides",
            "Personalized Trips": "Personalized Trips",
            "Ready to adventure and enjoy natural beauty?": "Ready for adventure and natural beauty?",
            "Let's get started": "Let's get started",
            "Checkout Beautiful Places Around The World.": "Explore Beautiful Places Around Uzbekistan.",
            "Checkout Beautiful Places Around Uzbekistan.": "Explore Beautiful Places Around Uzbekistan.",
            "info@example.com": "info@myweb.uz",
            "+(123) 1800-567-8990": "+998 71 200-00-01",
            "+123 222 777 6565": "+998 90 123-45-67",
            "London, United Kingdom": "Tashkent, Uzbekistan",
            "350 5th Ave, New York, USA": "Amir Temur Avenue 108, Tashkent",
            "USD": "UZS",
            "$": "UZS ",
            "Melborn ,Australia": "Tashkent, Uzbekistan",
            "HaNoi ,Vietnam": "Samarkand, Uzbekistan",
            "Tokyo , Janpan": "Bukhara, Uzbekistan",
            "Seoul , Korea": "Khiva, Uzbekistan",
            "Language": "Language",
            "Japan": "Uzbek",
            "Vietnames": "Russian",
            "Korea": "English",
            "Any": "Any",
            "Month": "Month",
            "1 Month": "1 Month",
            "2 Month": "2 Months",
            "3 Month": "3 Months",
            "10-15 day": "10-15 days",
            "15-30 day": "15-30 days",
            "20-30 day": "20-30 days",
            "Accepts Credit Cards": "Accepts Credit Cards",
            "Car Parking": "Car Parking",
            "Free Coupons": "Free Coupons",
            "Laundry Service": "Laundry Service",
            "Outdoor Seating": "Outdoor Seating",
            "Booking Type": "Booking Type",
            "2-4 days tour": "2-4 days tour",
            "3-6 days tour": "3-6 days tour",
            "4-8 days tour": "4-8 days tour",
            "5-10 days tour": "5-10 days tour",
            "Samarkand Registan Tour": "Samarkand Registan Tour",
            "Bukhara Old City Journey": "Bukhara Old City Journey",
            "Khiva Ichan Kala Experience": "Khiva Ichan Kala Experience",
            "Tashkent City Discovery": "Tashkent City Discovery",
            "Fergana Valley Culture Trip": "Fergana Valley Culture Trip",
            "Nukus Savitsky Museum Tour": "Nukus Savitsky Museum Tour",
            "Chimgan Mountains Adventure": "Chimgan Mountains Adventure",
            "Charvak Lake Weekend": "Charvak Lake Weekend",
            "Samarkand, Uzbekistan": "Samarkand, Uzbekistan",
            "Bukhara, Uzbekistan": "Bukhara, Uzbekistan",
            "Khiva, Uzbekistan": "Khiva, Uzbekistan",
            "Tashkent, Uzbekistan": "Tashkent, Uzbekistan",
            "Fergana, Uzbekistan": "Fergana, Uzbekistan",
            "Nukus, Uzbekistan": "Nukus, Uzbekistan",
            "Chimgan, Uzbekistan": "Chimgan, Uzbekistan",
            "Charvak, Uzbekistan": "Charvak, Uzbekistan"
        }
    };

    var universalReplacements = {
        "Vitour": "MyWeb",
        "VITOUR": "MYWEB",
        "Themeflat": "MyWeb",
        "themeflat": "myweb",
        "Envato": "MyWeb",
        "envato": "myweb"
    };

    var extraTranslations = {
        uz: {
            "More about us": "Biz haqimizda batafsil",
            "Amazing Featured TourPackage": "Ajoyib tavsiya etilgan tur paketlari",
            "2,500 people booked Tommorow land Event in last 24 hours": "So'nggi 24 soatda 2,500 kishi Tomorrowland tadbirini bron qildi",
            "Great opportunity for adventure & travels": "Sarguzasht va sayohat uchun ajoyib imkoniyat",
            "Welcome to our Print 128 website! We are a professional and reliable printing company that offers a wide range of printing services to": "MyWeb Travel'ga xush kelibsiz! Biz O'zbekiston bo'ylab professional va ishonchli sayohat xizmatlarini taqdim etamiz.",
            "Welcome to our Print 128 wesit! company that offers a wide r": "MyWeb Travel sizga keng turdagi sayohat xizmatlarini taklif etadi.",
            "Pesonalized Trips": "Shaxsiy tur paketlari",
            "Ceo & Founder": "Bosh direktor va asoschi",
            "Checkout Beautiful Places Arround the World.": "O'zbekistonning go'zal joylarini kashf eting.",
            "Amazing Featured Tour Package the world": "Ajoyib tavsiya etilgan tur paketlari",
            "New York": "Toshkent",
            "London": "Samarqand",
            "Tokyo": "Buxoro",
            "Los Angelas": "Xiva",
            "Manila": "Farg'ona",
            "Image Listing": "Tur rasmi",
            "Bestseller": "Eng ko'p bron qilingan",
            "Trending": "Trend",
            "Hot sell": "Qizg'in sotuv",
            "United States USA": "O'zbekiston",
            "Days and 6 nights From Moscow": "5 kun 4 kecha O'zbekiston bo'ylab",
            "(1 Review)": "(1 ta sharh)",
            "5 days": "5 kun",
            "12 Person": "12 kishi",
            "From $169.00": "Narxi: UZS 1,690,000",
            "$199.00": "UZS 1,990,000",
            "View all tour": "Barcha turlar",
            "Activities": "Faoliyatlar",
            "Couple camping or cabin": "Oilaviy kemping yoki kottej",
            "Adventure & Climbing": "Sarguzasht va toqqa chiqish",
            "Fishing & Swimming": "Baliq ovlash va suzish",
            "Mountain & Hill Hiking": "Tog' va adir bo'ylab piyoda yurish",
            "Trailers & RV Sports": "Treyler va avto-sayohat",
            "Welcome to our Print": "MyWeb Travel'ga xush kelibsiz",
            "Real adventure & enjoy your dream tours": "Haqiqiy sarguzasht va orzuingizdagi turlar",
            "Real adventure Feel": "Haqiqiy sarguzashtni his eting",
            "Comfort & Secure trip": "Qulay va xavfsiz sayohat",
            "Get Started Today": "Bugun boshlang",
            "Welcome to our Print 128 website! We are a professional company that offers a wide range of printing": "MyWeb Travel O'zbekiston bo'ylab keng turdagi sayohat xizmatlarini taklif etadi.",
            "25 % off": "25% chegirma",
            "Discover Great Discount Deals Around the World": "O'zbekiston bo'ylab ajoyib chegirmalarni kashf eting",
            "Hurry Up!": "Shoshiling!",
            "Offer Ends in:": "Aksiya tugashiga:",
            "days": "kun",
            "hours": "soat",
            "minutes": "daqiqa",
            "seconds": "soniya",
            "Explore More": "Batafsil",
            "Ready to adventure and enjoy natural": "Sarguzasht va tabiatdan zavq olishga tayyormisiz?",
            "Lorem ipsum dolor sit amet, consectetur notted adipisicin": "MyWeb Travel bilan O'zbekistondagi eng yaxshi yo'nalishlarni tanlang.",
            "Happy": "Xursand",
            "Traveller": "Sayyoh",
            "Total Postive": "Jami ijobiy",
            "Reviews": "sharhlar",
            "Turlar": "Turlar",
            "Completed": "yakunlandi",
            "Awwards": "Mukofotlar",
            "Winning": "qo'lga kiritildi",
            "We provide top tourist destinations": "Biz eng yaxshi turistik yo'nalishlarni taqdim etamiz",
            "3 tours": "3 ta tur",
            "7 tours": "7 ta tur",
            "9 tours": "9 ta tur",
            "4 tours": "4 ta tur",
            "Switzerland": "Samarqand",
            "Thailand": "Buxoro",
            "united kingdom": "Toshkent",
            "Hongkong": "Xiva",
            "Sri lanka": "Farg'ona",
            "Singapore": "Nukus",
            "We’ve been mentioned in Below Brands": "Biz hamkorlik qiladigan brendlar",
            "Adventures for everyone": "Hamma uchun sarguzashtlar",
            "Hiking & Tracking": "Piyoda yurish va trekking",
            "River Cruises": "Daryo bo'ylab sayohat",
            "Adventure Tour": "Sarguzasht turi",
            "Animals plant": "Tabiat va hayvonot",
            "(3 Tour)": "(3 ta tur)",
            "$169.00": "UZS 1,690,000",
            "Piter Bowman": "Azizbek Karimov",
            "Business CEO": "MyWeb direktori",
            "Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative in approaches to corporate strategy data foster go to collaborative thinking.": "MyWeb jamoasi sizga xavfsiz, qulay va mazmunli sayohatlarni tashkil qiladi.",
            "Image Testimonial": "Mijoz rasmi",
            "Ready to travel with real adventure & enjoy natural": "Haqiqiy sarguzasht va tabiat bilan sayohat qilishga tayyormisiz",
            "Contact us at @Hooktheme.co": "Biz bilan bog'laning: info@myweb.uz",
            "Latest news & articles from the blog": "Blogdagi so'nggi yangiliklar va maqolalar",
            "Traveling": "Sayohat",
            "Coments (03)": "Izohlar (03)",
            "The 8 best things about Touristy": "O'zbekistonda sayohatning 8 ta afzalligi",
            "Business is the activity of making on cing or buying and selling pro": "Sayohat biznesi - xizmat sifati va mijozlar qulayligiga asoslanadi.",
            "Business": "Biznes",
            "Cavesse": "Madaniyat",
            "The world’s first and largest digital market for crypto collectibles and non-fungible": "MyWeb - O'zbekiston bo'ylab ishonchli sayohat xizmati.",
            "Info@webmail.com": "info@myweb.uz",
            "684 555-0102 490": "+998 90 123-45-67",
            "6391 Elgin St. Celina, NYC 10299": "Amir Temur ko'chasi 108, Toshkent, O'zbekiston",
            "Services Req": "Xizmatlar",
            "Our Team": "Jamoamiz",
            "Blog Insights": "Blog",
            "Let,s get started": "Boshlash"
        },
        ru: {
            "More about us": "Подробнее о нас",
            "Amazing Featured TourPackage": "Лучшие рекомендуемые турпакеты",
            "2,500 people booked Tommorow land Event in last 24 hours": "За последние 24 часа 2,500 человек забронировали событие Tomorrowland",
            "Great opportunity for adventure & travels": "Отличная возможность для приключений и путешествий",
            "Welcome to our Print 128 website! We are a professional and reliable printing company that offers a wide range of printing services to": "Добро пожаловать в MyWeb Travel! Мы предлагаем надежные туры по Узбекистану.",
            "Welcome to our Print 128 wesit! company that offers a wide r": "MyWeb Travel предлагает широкий выбор туристических услуг.",
            "Pesonalized Trips": "Персональные туры",
            "Ceo & Founder": "Генеральный директор и основатель",
            "Checkout Beautiful Places Arround the World.": "Откройте красивые места Узбекистана.",
            "Amazing Featured Tour Package the world": "Лучшие рекомендуемые турпакеты",
            "New York": "Ташкент",
            "London": "Самарканд",
            "Tokyo": "Бухара",
            "Los Angelas": "Хива",
            "Manila": "Фергана",
            "Image Listing": "Изображение тура",
            "Bestseller": "Хит продаж",
            "Trending": "Популярное",
            "Hot sell": "Горящий тур",
            "United States USA": "Узбекистан",
            "Days and 6 nights From Moscow": "5 дней и 4 ночи по Узбекистану",
            "(1 Review)": "(1 отзыв)",
            "5 days": "5 дней",
            "12 Person": "12 чел.",
            "From $169.00": "Цена: UZS 1,690,000",
            "$199.00": "UZS 1,990,000",
            "View all tour": "Все туры",
            "Activities": "Активности",
            "Couple camping or cabin": "Семейный кемпинг или коттедж",
            "Adventure & Climbing": "Приключения и альпинизм",
            "Fishing & Swimming": "Рыбалка и плавание",
            "Mountain & Hill Hiking": "Походы в горы и холмы",
            "Trailers & RV Sports": "Путешествия на трейлере",
            "Welcome to our Print": "Добро пожаловать в MyWeb Travel",
            "Real adventure & enjoy your dream tours": "Настоящие приключения и туры вашей мечты",
            "Real adventure Feel": "Почувствуйте настоящее приключение",
            "Comfort & Secure trip": "Комфортное и безопасное путешествие",
            "Get Started Today": "Начните сегодня",
            "Welcome to our Print 128 website! We are a professional company that offers a wide range of printing": "MyWeb Travel предлагает широкий выбор туров по Узбекистану.",
            "25 % off": "Скидка 25%",
            "Discover Great Discount Deals Around the World": "Откройте выгодные скидки по Узбекистану",
            "Hurry Up!": "Поторопитесь!",
            "Offer Ends in:": "До конца акции:",
            "days": "дней",
            "hours": "часов",
            "minutes": "минут",
            "seconds": "секунд",
            "Explore More": "Подробнее",
            "Ready to adventure and enjoy natural": "Готовы к приключениям и красоте природы?",
            "Lorem ipsum dolor sit amet, consectetur notted adipisicin": "Путешествуйте по лучшим направлениям Узбекистана с MyWeb Travel.",
            "Happy": "Довольных",
            "Traveller": "путешественников",
            "Total Postive": "Всего положительных",
            "Reviews": "отзывов",
            "Turlar": "Туров",
            "Completed": "завершено",
            "Awwards": "Награды",
            "Winning": "получено",
            "We provide top tourist destinations": "Мы предлагаем лучшие туристические направления",
            "3 tours": "3 тура",
            "7 tours": "7 туров",
            "9 tours": "9 туров",
            "4 tours": "4 тура",
            "Switzerland": "Самарканд",
            "Thailand": "Бухара",
            "united kingdom": "Ташкент",
            "Hongkong": "Хива",
            "Sri lanka": "Фергана",
            "Singapore": "Нукус",
            "We’ve been mentioned in Below Brands": "Наши партнерские бренды",
            "Adventures for everyone": "Приключения для всех",
            "Hiking & Tracking": "Походы и трекинг",
            "River Cruises": "Речные круизы",
            "Adventure Tour": "Приключенческий тур",
            "Animals plant": "Природа и животные",
            "(3 Tour)": "(3 тура)",
            "$169.00": "UZS 1,690,000",
            "Piter Bowman": "Азизбек Каримов",
            "Business CEO": "Директор MyWeb",
            "Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative in approaches to corporate strategy data foster go to collaborative thinking.": "Команда MyWeb организует для вас безопасные, удобные и содержательные поездки.",
            "Image Testimonial": "Фото клиента",
            "Ready to travel with real adventure & enjoy natural": "Готовы к настоящим приключениям и природе",
            "Contact us at @Hooktheme.co": "Свяжитесь с нами: info@myweb.uz",
            "Latest news & articles from the blog": "Последние новости и статьи из блога",
            "Traveling": "Путешествия",
            "Coments (03)": "Комментарии (03)",
            "The 8 best things about Touristy": "8 преимуществ путешествий по Узбекистану",
            "Business is the activity of making on cing or buying and selling pro": "Туристический бизнес строится на качестве сервиса и удобстве клиентов.",
            "Business": "Бизнес",
            "Cavesse": "Культура",
            "The world’s first and largest digital market for crypto collectibles and non-fungible": "MyWeb — надежный туристический сервис по Узбекистану.",
            "Info@webmail.com": "info@myweb.uz",
            "684 555-0102 490": "+998 90 123-45-67",
            "6391 Elgin St. Celina, NYC 10299": "проспект Амира Темура 108, Ташкент, Узбекистан",
            "Services Req": "Услуги",
            "Our Team": "Наша команда",
            "Blog Insights": "Блог",
            "Let,s get started": "Начать"
        },
        en: {
            "More about us": "More about us",
            "Amazing Featured TourPackage": "Amazing Featured Tour Packages",
            "2,500 people booked Tommorow land Event in last 24 hours": "2,500 people booked the Tomorrowland event in the last 24 hours",
            "Welcome to our Print 128 website! We are a professional and reliable printing company that offers a wide range of printing services to": "Welcome to MyWeb Travel. We offer reliable travel services across Uzbekistan.",
            "Welcome to our Print 128 wesit! company that offers a wide r": "MyWeb Travel offers a wide range of travel services.",
            "Pesonalized Trips": "Personalized Trips",
            "Checkout Beautiful Places Arround the World.": "Explore Beautiful Places Around Uzbekistan.",
            "Amazing Featured Tour Package the world": "Amazing Featured Tour Packages",
            "New York": "Tashkent",
            "London": "Samarkand",
            "Tokyo": "Bukhara",
            "Los Angelas": "Khiva",
            "Manila": "Fergana",
            "Image Listing": "Tour Image",
            "United States USA": "Uzbekistan",
            "Days and 6 nights From Moscow": "5 days and 4 nights across Uzbekistan",
            "(1 Review)": "(1 Review)",
            "From $169.00": "From UZS 1,690,000",
            "$199.00": "UZS 1,990,000",
            "View all tour": "View all tours",
            "Welcome to our Print": "Welcome to MyWeb Travel",
            "Welcome to our Print 128 website! We are a professional company that offers a wide range of printing": "MyWeb Travel offers a wide range of tours across Uzbekistan.",
            "Discover Great Discount Deals Around the World": "Discover Great Discount Deals Around Uzbekistan",
            "Ready to adventure and enjoy natural": "Ready for adventure and natural beauty",
            "Lorem ipsum dolor sit amet, consectetur notted adipisicin": "Choose the best destinations in Uzbekistan with MyWeb Travel.",
            "Switzerland": "Samarkand",
            "Thailand": "Bukhara",
            "united kingdom": "Tashkent",
            "Hongkong": "Khiva",
            "Sri lanka": "Fergana",
            "Singapore": "Nukus",
            "(3 Tour)": "(3 Tours)",
            "Piter Bowman": "Azizbek Karimov",
            "Business CEO": "MyWeb Director",
            "Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative in approaches to corporate strategy data foster go to collaborative thinking.": "MyWeb organizes safe, comfortable, and memorable trips for every traveler.",
            "Contact us at @Hooktheme.co": "Contact us at info@myweb.uz",
            "The 8 best things about Touristy": "8 best things about traveling in Uzbekistan",
            "Business is the activity of making on cing or buying and selling pro": "Travel business is built on service quality and customer comfort.",
            "Cavesse": "Culture",
            "The world’s first and largest digital market for crypto collectibles and non-fungible": "MyWeb is a trusted travel service across Uzbekistan.",
            "Info@webmail.com": "info@myweb.uz",
            "684 555-0102 490": "+998 90 123-45-67",
            "6391 Elgin St. Celina, NYC 10299": "Amir Temur Avenue 108, Tashkent, Uzbekistan",
            "Services Req": "Services",
            "Let,s get started": "Let's get started"
        }
    };
    Object.keys(extraTranslations).forEach(function (langKey) {
        translations[langKey] = Object.assign({}, translations[langKey], extraTranslations[langKey]);
    });

    var normalizedTranslations = { uz: {}, ru: {}, en: {} };
    var translationEntries = { uz: [], ru: [], en: [] };
    Object.keys(translations).forEach(function (langKey) {
        Object.keys(translations[langKey]).forEach(function (sourceKey) {
            normalizedTranslations[langKey][normalizeLookupKey(sourceKey)] = translations[langKey][sourceKey];
            translationEntries[langKey].push([sourceKey, translations[langKey][sourceKey]]);
        });
        translationEntries[langKey].sort(function (a, b) { return b[0].length - a[0].length; });
    });

    function normalizeLookupKey(text) {
        return (text || "")
            .replace(/\u2019/g, "'")
            .replace(/\u2018/g, "'")
            .replace(/\u201C|\u201D/g, '"')
            .replace(/\s+/g, " ")
            .replace(/\s*,\s*/g, ", ")
            .replace(/\s+:\s*/g, ": ")
            .trim()
            .toLowerCase();
    }

    function cleanupNoisyText(text) {
        var updated = text || "";
        updated = updated.replace(/\bimageimage\b/gi, "");
        updated = updated.replace(/\bimage\b/gi, "");
        updated = updated.replace(/\bpesonalized\b/gi, "Personalized");
        updated = updated.replace(/\btommorow\s*land\b/gi, "Tomorrowland");
        updated = updated.replace(/\barround\b/gi, "Around");
        updated = updated.replace(/\blet,s\b/gi, "Let's");
        updated = updated.replace(/\bcoments\b/gi, "Comments");
        updated = updated.replace(/(Bestseller|Trending|Hot sell)(United States USA|Uzbekistan)/gi, "$1 $2");
        updated = updated.replace(/([a-z])([A-Z])/g, "$1 $2");
        updated = updated.replace(/\s{2,}/g, " ").trim();
        return updated;
    }

    function escapeRegExp(text) {
        return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    function replaceKnownPhrases(text) {
        var entries = translationEntries[currentLang] || [];
        var updated = text;
        entries.forEach(function (pair) {
            var source = pair[0];
            var target = pair[1];
            if (!source || source.length < 5) return;
            var pattern = new RegExp(escapeRegExp(source), "gi");
            updated = updated.replace(pattern, target);
        });
        return updated;
    }

    function getTranslatedText(text) {
        var langMap = translations[currentLang] || {};
        var normalizedMap = normalizedTranslations[currentLang] || {};
        var cleaned = cleanupNoisyText(text);
        if (Object.prototype.hasOwnProperty.call(langMap, text)) {
            return langMap[text];
        }
        if (Object.prototype.hasOwnProperty.call(langMap, cleaned)) {
            return langMap[cleaned];
        }
        var normalizedKey = normalizeLookupKey(cleaned);
        if (Object.prototype.hasOwnProperty.call(normalizedMap, normalizedKey)) {
            return normalizedMap[normalizedKey];
        }
        var updated = replaceKnownPhrases(cleaned);
        Object.keys(universalReplacements).forEach(function (key) {
            if (updated.indexOf(key) > -1) {
                updated = updated.split(key).join(universalReplacements[key]);
            }
        });
        return updated;
    }

    function ensureOriginalText(node) {
        if (!originalTextMap.has(node)) {
            originalTextMap.set(node, node.nodeValue || "");
        }
        return originalTextMap.get(node) || "";
    }

    function translateTextNodes() {
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        var textNodes = [];
        while (walker.nextNode()) textNodes.push(walker.currentNode);

        textNodes.forEach(function (node) {
            if (!node.parentElement) return;
            var parentTag = node.parentElement.tagName;
            if (parentTag === "SCRIPT" || parentTag === "STYLE" || parentTag === "NOSCRIPT") return;
            if (parentTag === "TEXTAREA" || parentTag === "INPUT" || parentTag === "SELECT" || node.parentElement.isContentEditable) return;
            var original = ensureOriginalText(node);
            var translatedFull = getTranslatedText(original);
            node.nodeValue = translatedFull;
        });
    }

    function translateAttributes() {
        var attrList = ["placeholder", "title", "alt"];
        document.querySelectorAll("*").forEach(function (el) {
            attrList.forEach(function (attr) {
                var val = el.getAttribute(attr);
                if (!val) return;
                var originalAttrKey = "data-myweb-original-" + attr;
                if (!el.hasAttribute(originalAttrKey)) {
                    el.setAttribute(originalAttrKey, val);
                }
                var originalVal = el.getAttribute(originalAttrKey) || val;
                var translated = getTranslatedText(originalVal.trim());
                el.setAttribute(attr, originalVal.replace(originalVal.trim(), translated));
            });
        });
    }

    function removePlaceholderTextNodes() {
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        var textNodes = [];
        while (walker.nextNode()) textNodes.push(walker.currentNode);
        textNodes.forEach(function (node) {
            if (!node.parentElement) return;
            var tag = node.parentElement.tagName;
            if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") return;
            var raw = node.nodeValue || "";
            var cleaned = cleanupNoisyText(raw);
            if (!cleaned || cleaned === "Image" || cleaned === "image") {
                node.nodeValue = "";
            }
        });
    }

    function translateTitle() {
        if (!document.documentElement.hasAttribute("data-myweb-original-title")) {
            document.documentElement.setAttribute("data-myweb-original-title", document.title);
        }
        var originalTitle = document.documentElement.getAttribute("data-myweb-original-title") || document.title;
        document.title = getTranslatedText(originalTitle);
    }

    function applyLang() {
        isApplyingTranslations = true;
        document.documentElement.lang = currentLang;
        removePlaceholderTextNodes();
        translateTitle();
        translateTextNodes();
        translateAttributes();
        isApplyingTranslations = false;
    }

    function setLang(lang) {
        if (supported.indexOf(lang) === -1) return;
        currentLang = lang;
        localStorage.setItem(STORAGE_KEY, lang);
        applyLang();
        document.querySelectorAll(".myweb-lang-btn").forEach(function (btn) {
            btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
        });
    }

    function mountLanguageSwitcher() {
        if (document.getElementById("myweb-lang-switcher")) return;

        var style = document.createElement("style");
        style.textContent = "#myweb-lang-switcher{display:flex;align-items:center;border:1px solid #d7d7d7;border-radius:999px;overflow:hidden;background:#fff;max-height:36px}#myweb-lang-switcher .myweb-lang-btn{border:0;background:#fff;color:#111;font-weight:600;font-size:12px;padding:8px 10px;cursor:pointer;line-height:1}#myweb-lang-switcher .myweb-lang-btn.active{background:#3c79e6;color:#fff}.header-account .language{display:flex;align-items:center}.header-account .language > .nice-select{display:none!important}@media(max-width:991px){#myweb-lang-switcher{margin-left:8px}}";
        document.head.appendChild(style);

        var box = document.createElement("div");
        box.id = "myweb-lang-switcher";
        box.innerHTML = '<button class="myweb-lang-btn" data-lang="uz">UZ</button><button class="myweb-lang-btn" data-lang="ru">RU</button><button class="myweb-lang-btn" data-lang="en">EN</button>';
        var target = document.querySelector(".header-account .language") || document.querySelector(".header-account") || document.querySelector(".nav-outer");
        if (target) {
            target.appendChild(box);
        } else {
            document.body.appendChild(box);
        }

        box.querySelectorAll(".myweb-lang-btn").forEach(function (btn) {
            btn.addEventListener("click", function () {
                setLang(btn.getAttribute("data-lang"));
            });
        });
    }

    function removeTopHeaderBar() {
        document.querySelectorAll(".header-top").forEach(function (el) {
            el.remove();
        });
    }

    function localizeTourPackages() {
        var packages = [
            { title: "Samarkand Registan Tour", location: "Samarkand, Uzbekistan", days: "5 days", people: "12 Person", sale: "UZS 1,690,000", old: "UZS 1,990,000", img: "assets/images/tour/tour1.jpg" },
            { title: "Bukhara Old City Journey", location: "Bukhara, Uzbekistan", days: "4 days", people: "10 Person", sale: "UZS 1,520,000", old: "UZS 1,780,000", img: "assets/images/tour/tour2.jpg" },
            { title: "Khiva Ichan Kala Experience", location: "Khiva, Uzbekistan", days: "3 days", people: "8 Person", sale: "UZS 1,350,000", old: "UZS 1,560,000", img: "assets/images/tour/tour3.jpg" },
            { title: "Tashkent City Discovery", location: "Tashkent, Uzbekistan", days: "2 days", people: "14 Person", sale: "UZS 1,100,000", old: "UZS 1,280,000", img: "assets/images/tour/tour4.jpg" },
            { title: "Fergana Valley Culture Trip", location: "Fergana, Uzbekistan", days: "4 days", people: "10 Person", sale: "UZS 1,480,000", old: "UZS 1,700,000", img: "assets/images/tour/tour5.jpg" },
            { title: "Nukus Savitsky Museum Tour", location: "Nukus, Uzbekistan", days: "3 days", people: "9 Person", sale: "UZS 1,420,000", old: "UZS 1,650,000", img: "assets/images/tour/tour6.jpg" },
            { title: "Chimgan Mountains Adventure", location: "Chimgan, Uzbekistan", days: "2 days", people: "11 Person", sale: "UZS 980,000", old: "UZS 1,140,000", img: "assets/images/tour/tour7.jpg" },
            { title: "Charvak Lake Weekend", location: "Charvak, Uzbekistan", days: "2 days", people: "12 Person", sale: "UZS 920,000", old: "UZS 1,080,000", img: "assets/images/tour/tour8.jpg" }
        ];

        var cards = document.querySelectorAll(".tour-listing");
        cards.forEach(function (card, index) {
            if (card.getAttribute("data-myweb-localized") === "1") return;
            var item = packages[index % packages.length];

            var img = card.querySelector(".tour-listing-image img");
            if (img) img.setAttribute("src", item.img);

            var map = card.querySelector(".map");
            if (map) {
                var icon = map.querySelector("i");
                map.textContent = item.location;
                if (icon) map.prepend(icon);
            }

            var titleLink = card.querySelector(".title-tour-list a");
            if (titleLink) titleLink.textContent = item.title;

            var iconSpans = card.querySelectorAll(".icon-box .icons span");
            if (iconSpans[0]) iconSpans[0].textContent = item.days;
            if (iconSpans[1]) iconSpans[1].textContent = item.people;

            var salePrice = card.querySelector(".price-sale");
            if (salePrice) salePrice.textContent = item.sale;
            var oldPrice = card.querySelector(".price");
            if (oldPrice) oldPrice.textContent = item.old;

            card.setAttribute("data-myweb-localized", "1");
        });

        var cityTabs = ["Tashkent", "Samarkand", "Bukhara", "Khiva", "Fergana"];
        document.querySelectorAll(".tab-tour-list .nav-link").forEach(function (btn, i) {
            if (cityTabs[i]) btn.textContent = cityTabs[i];
        });
    }

    function tuneCarouselTypography() {
        if (document.getElementById("myweb-carousel-font-style")) return;
        var style = document.createElement("style");
        style.id = "myweb-carousel-font-style";
        style.textContent = ".slider .title-slide{font-size:48px!important;line-height:1.15!important}.slider .sub-title{font-size:24px!important}.slider .des{font-size:16px!important;max-width:760px}@media(max-width:991px){.slider .title-slide{font-size:34px!important}.slider .sub-title{font-size:20px!important}}";
        document.head.appendChild(style);
    }

    function addExtraSlides() {
        var wrapper = document.querySelector(".mySwiper .swiper-wrapper");
        if (!wrapper || wrapper.getAttribute("data-myweb-extra-slides") === "1") return;
        var baseSlide = wrapper.querySelector(".swiper-slide");
        if (!baseSlide) return;

        for (var i = 0; i < 4; i++) {
            var clone = baseSlide.cloneNode(true);
            clone.setAttribute("data-myweb-clone", String(i + 1));
            wrapper.appendChild(clone);
        }
        wrapper.setAttribute("data-myweb-extra-slides", "1");

        var swiperRoot = document.querySelector(".mySwiper");
        if (swiperRoot && swiperRoot.swiper && typeof swiperRoot.swiper.update === "function") {
            swiperRoot.swiper.update();
        }
    }

    function watchDynamicContent() {
        var debounceTimer;
        var observer = new MutationObserver(function () {
            if (isApplyingTranslations) return;
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(function () {
                applyLang();
            }, 80);
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    document.addEventListener("DOMContentLoaded", function () {
        removeTopHeaderBar();
        localizeTourPackages();
        tuneCarouselTypography();
        addExtraSlides();
        mountLanguageSwitcher();
        applyLang();
        setLang(currentLang);
        watchDynamicContent();
    });
})();
