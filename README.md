# monster-card-frontend_vue_3

This is a demo project to show off my skills of coding web page using Vue 3. In this project, I am exploring some ideas of how a complex project can be setup and what the architecture should look like. Also in this project, I've demonstrated that there is no need for VueX, Pinia anymore with the builtin Composition API, composable and provide inject. These tools are very powerful as we can achieve a root/global store as well as cross namespaced store communication without state contamination and the codes are highly reusable!

# Some notes to remind web developer coding Vue 3
1. When using vapor mode, install your dependencies with the flag --legacy-peer-deps, use createVaporApp in main.js and add vapor prop to script setup
2. When using composition API, need not register your components like options API does
3. watching individual property inside reactive object, use arrow function (aka getter): https://vuejs.org/guide/essentials/watchers.html#watchers
4. computed is a ref!
5. file name of the Vue 3 scrip setup component is the name of the component, we shall not declare name property in Composition API component
6. use toRaw if you need to use the reactive value outside a vue component's script
7. from vue doc: With scoped, the parent component's styles will not leak into child components. However, a child component's root node will be affected by both the parent's scoped CSS and the child's scoped CSS. This is by design so that the parent can style the child root element for layout purposes
8. use :slotted in the slot receiving child component to target the passed in slot style: https://vuejs.org/api/sfc-css-features.html#slotted-selectors
9. remember to wrap named slot content with template tag in passing end (parent component)
10. We will lose reactivity in Vue 3 even just reassigning a 1st layer nested object inside a reactive object. It seems we need to reset individual key: value pairs of any nested objects
11. As Vue 3 advances, it adds props auto unwrap features but it's still nice to keep using this syntax props.propName in the template until all Vue 3 syntax sugars are mature!
12. no access to local variable in defineEmits and define props while in script setup, so we cannot do something like the following (explanation: https://vuejs.org/guide/components/props#prop-validation):
    const emit = defineEmits({
    "change-items-per-page": itemCount => props.itemsPerPageArray.includes(itemCount)
    });
13. 

TODOs: make Criteria.vue and Accordion.vue more reusable!
