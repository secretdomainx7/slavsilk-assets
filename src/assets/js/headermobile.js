// 缓存常用的 DOM 元素
var headerSearch = document.querySelector('.header-search');
var searchIcon = document.getElementById('search-icon');
var dropdown = document.getElementById('mobile-menu-dropdown');
var mobileMenuIcon = document.getElementById('mobile-menu');
var closeIcon = document.querySelector('#mobile-menu-dropdown .material-icons');
var bodyOverlay = document.createElement('div');
bodyOverlay.className = 'body-overlay';

// 切换显示状态和颜色
function toggleDisplay(element, isVisible, icon, color) {
    element.style.display = isVisible ? 'none' : 'block';
    icon.style.color = isVisible ? '' : color;
}

// 切换搜索框显示状态
function toggleSearch() {
    if (dropdown.style.display === 'block') {
        toggleDisplay(dropdown, true, mobileMenuIcon, '');
        if (document.body.contains(bodyOverlay)) {
            document.body.removeChild(bodyOverlay);
        }
    }

    headerSearch.classList.toggle('show-search');
    searchIcon.style.color = headerSearch.classList.contains('show-search') ? '#bc2323' : '';
}

// 切换下拉菜单显示状态
function toggleMenu() {
    if (headerSearch.classList.contains('show-search')) {
        headerSearch.classList.remove('show-search');
        searchIcon.style.color = ''; // 重置为默认样式
    }

    var isDropdownVisible = dropdown.style.display === 'block';
    toggleDisplay(dropdown, isDropdownVisible, mobileMenuIcon, '#bc2323');

    // 添加或移除背景遮罩
    if (isDropdownVisible) {
        if (document.body.contains(bodyOverlay)) {
            document.body.removeChild(bodyOverlay);
        }
    } else {
        document.body.appendChild(bodyOverlay);
    }
}

// 关闭按钮点击事件
closeIcon.addEventListener('click', function() {
    toggleDisplay(dropdown, true, mobileMenuIcon, '');
    if (document.body.contains(bodyOverlay)) {
        document.body.removeChild(bodyOverlay);
    }
});

// 添加事件监听
searchIcon.addEventListener('click', toggleSearch);
mobileMenuIcon.addEventListener('click', toggleMenu);