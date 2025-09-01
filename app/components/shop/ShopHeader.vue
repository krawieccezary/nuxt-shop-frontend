<template>
  <header class="main-header">
    <nav class="main-header__nav">
      <ul class="main-header__nav-items">
        <li><NuxtLink class="main-header__nav-item" to="/">Home</NuxtLink></li>
        <li><NuxtLink class="main-header__nav-item" to="/about">About</NuxtLink></li>
        <li><NuxtLink class="main-header__nav-item" to="/admin/products">Admin</NuxtLink></li>
        <li><NuxtLink class="main-header__nav-item" to="/login">Login</NuxtLink></li>
      </ul>
    </nav>
    <!-- <nav class="main-header__nav">
      <ul class="main-header__nav-items">
        {% if user %}
          <li>
            <div class="main-header__nav-item">
              <i class="fa-solid fa-user"></i>
              <ul class="main-header__submenu">
                <li class="main-header__submenu-item"><a class="main-header__submenu-link" href="/profile">Profile</a></li>
                {% if user and isUserAdmin %}
                  <li class="main-header__submenu-item"><a class="main-header__submenu-link" href="/admin">Admin Panel</a></li>
                {% endif %}
                <li class="main-header__submenu-item">
                  <form action="/logout" method="POST">
                    <button class="btn--link main-header__submenu-link" type="submit">Logout</button>
                    <input type="hidden" name="_csrfToken" value="{{ csrfToken }}">
                  </form>
                </li>
              </ul>
            </div>
          </li>
        {% else %}
          <li><a class="main-header__nav-item" href="/login"><i class="fa-solid fa-right-to-bracket"></i></a></li>
        {% endif %}
        <li>
          <a id="headerCart" class="main-header__nav-item header__cart__quantity" href="/cart">
            <i class="fa-solid fa-cart-shopping"></i>
            <span id="headerCartQuantity" class="header__cart__quantity-badge">{{ cartItemsQuantity }}</span>
          </a>
        </li>
      </ul>
    </nav> -->
  </header>
</template>

<style lang="scss">

.main-header {
  display: flex;
  justify-content: space-between;
  background-color: #000000;
}

.main-header__nav {
  padding: 20px;
}

.main-header__nav-items {
  margin: 0;
  padding: 0;
  display: flex;
  gap: 10px;
  list-style: none;
}

.main-header__nav-item {
  color: #ffffff;
  text-decoration: none;
  font-size: 16px;
  position: relative;
  cursor: pointer;
}

.main-header__submenu {
  display: none;
  position: absolute;
  top: 100%;
  right: -10%;
  background-color: $white;
  padding: 10px;
  border-radius: 5px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  z-index: 100;
  list-style: none;
  margin: 0;
  padding: 0;
  width: 150px;
  font-size: 14px;
  font-weight: 400;
  color: $black;
  overflow: hidden;
  animation: submenu-animation .5s ease-in-out;
}


@keyframes submenu-animation {
  0% {
    transform: translateY(-10%);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
}

.main-header__submenu-item {
  border-bottom: 1px solid $gray;
}

.main-header__submenu-link {
  display: block;
  text-decoration: none;
  color: $black;
  cursor: pointer;
  width: 100%;
  padding: 10px;
}

.main-header__submenu-item:last-child {
  border-bottom: none;
}

.main-header__submenu-item:hover {
  background-color: $gray;
}

.main-header__submenu-item a {
  color: $black;
  text-decoration: none;
}

.main-header__nav-item:hover > .main-header__submenu {
  display: block;
}

.header__cart__quantity {
  position: relative;
}

.header__cart__quantity-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  bottom: -7px;
  right: -7px;
  background-color: $accent-color;
  border-radius: 50%;
  width: 17px;
  height: 17px;
  font-size: 10px;
  font-weight: 600;
}
</style>
