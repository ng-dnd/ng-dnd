'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">@ng-dnd/sortable documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search">
    <input type="text" placeholder="Type to search">
    <button type="button"
        class="search-input-clear"
        aria-label="Clear search"
        data-search-input-clear>&times;</button>
</div>
` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                                <li class="link">
                                    <a href="overview.html" data-type="chapter-link">
                                        <span class="icon ion-ios-keypad"></span>Overview
                                    </a>
                                </li>

                            <li class="link">
                                <a href="index.html" data-type="chapter-link">
                                    <span class="icon ion-ios-paper"></span>
                                        README
                                </a>
                            </li>
                        <li class="link">
                            <a href="changelog.html"  data-type="chapter-link">
                                <span class="icon ion-ios-paper"></span>CHANGELOG
                            </a>
                        </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>

                    </ul>
                </li>
                    <li class="chapter additional">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#additional-pages"'
                            : 'data-bs-target="#xs-additional-pages"' }>
                            <span class="icon ion-ios-book"></span>
                            <span>Additional documentation</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="additional-pages"' : 'id="xs-additional-pages"' }>
                                    <li class="link ">
                                        <a href="additional-documentation/sortablespec-lifecycle.html" data-type="entity-link" data-context-id="additional">SortableSpec Lifecycle</a>
                                    </li>
                        </ul>
                    </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/DndSortableModule.html" data-type="entity-link" >DndSortableModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#components-links-module-DndSortableModule-af2986372b02eb6044f7264b3bebc2c87cd2b9c2dfc84f78d410e23dfbce141a2dda78e442699c85bfa3d777406c1e8dc34710434281bed8cdaa7768012b08c4"' : 'data-bs-target="#xs-components-links-module-DndSortableModule-af2986372b02eb6044f7264b3bebc2c87cd2b9c2dfc84f78d410e23dfbce141a2dda78e442699c85bfa3d777406c1e8dc34710434281bed8cdaa7768012b08c4"' }>
                                            <span class="icon ion-md-cog"></span>
                                            <span>Components</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="components-links-module-DndSortableModule-af2986372b02eb6044f7264b3bebc2c87cd2b9c2dfc84f78d410e23dfbce141a2dda78e442699c85bfa3d777406c1e8dc34710434281bed8cdaa7768012b08c4"' :
                                            'id="xs-components-links-module-DndSortableModule-af2986372b02eb6044f7264b3bebc2c87cd2b9c2dfc84f78d410e23dfbce141a2dda78e442699c85bfa3d777406c1e8dc34710434281bed8cdaa7768012b08c4"' }>
                                            <li class="link">
                                                <a href="components/DndSortableList.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DndSortableList</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#directives-links-module-DndSortableModule-af2986372b02eb6044f7264b3bebc2c87cd2b9c2dfc84f78d410e23dfbce141a2dda78e442699c85bfa3d777406c1e8dc34710434281bed8cdaa7768012b08c4"' : 'data-bs-target="#xs-directives-links-module-DndSortableModule-af2986372b02eb6044f7264b3bebc2c87cd2b9c2dfc84f78d410e23dfbce141a2dda78e442699c85bfa3d777406c1e8dc34710434281bed8cdaa7768012b08c4"' }>
                                        <span class="icon ion-md-code-working"></span>
                                        <span>Directives</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="directives-links-module-DndSortableModule-af2986372b02eb6044f7264b3bebc2c87cd2b9c2dfc84f78d410e23dfbce141a2dda78e442699c85bfa3d777406c1e8dc34710434281bed8cdaa7768012b08c4"' :
                                        'id="xs-directives-links-module-DndSortableModule-af2986372b02eb6044f7264b3bebc2c87cd2b9c2dfc84f78d410e23dfbce141a2dda78e442699c85bfa3d777406c1e8dc34710434281bed8cdaa7768012b08c4"' }>
                                        <li class="link">
                                            <a href="directives/DndSortable.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DndSortable</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/DndSortableExternal.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DndSortableExternal</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/DndSortableRenderer.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DndSortableRenderer</a>
                                        </li>
                                        <li class="link">
                                            <a href="directives/DndSortableTemplate.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DndSortableTemplate</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                </ul>
                </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#components-links"' :
                            'data-bs-target="#xs-components-links"' }>
                            <span class="icon ion-md-cog"></span>
                            <span>Components</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="components-links"' : 'id="xs-components-links"' }>
                            <li class="link">
                                <a href="components/DndSortableList.html" data-type="entity-link" >DndSortableList</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#directives-links"' :
                                'data-bs-target="#xs-directives-links"' }>
                                <span class="icon ion-md-code-working"></span>
                                <span>Directives</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="directives-links"' : 'id="xs-directives-links"' }>
                                <li class="link">
                                    <a href="directives/DndSortable.html" data-type="entity-link" >DndSortable</a>
                                </li>
                                <li class="link">
                                    <a href="directives/DndSortableExternal.html" data-type="entity-link" >DndSortableExternal</a>
                                </li>
                                <li class="link">
                                    <a href="directives/DndSortableRenderer.html" data-type="entity-link" >DndSortableRenderer</a>
                                </li>
                                <li class="link">
                                    <a href="directives/DndSortableTemplate.html" data-type="entity-link" >DndSortableTemplate</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/BeginDragAction.html" data-type="entity-link" >BeginDragAction&lt;AT, T&gt;</a>
                            </li>
                            <li class="link">
                                <a href="classes/DropAction.html" data-type="entity-link" >DropAction&lt;AT, T&gt;</a>
                            </li>
                            <li class="link">
                                <a href="classes/EndDragAction.html" data-type="entity-link" >EndDragAction&lt;AT, T&gt;</a>
                            </li>
                            <li class="link">
                                <a href="classes/HoverAction.html" data-type="entity-link" >HoverAction&lt;AT, T&gt;</a>
                            </li>
                            <li class="link">
                                <a href="classes/NgRxSortable.html" data-type="entity-link" >NgRxSortable&lt;D&gt;</a>
                            </li>
                            <li class="link">
                                <a href="classes/Size.html" data-type="entity-link" >Size</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interfaces-links"' :
                            'data-bs-target="#xs-interfaces-links"' }>
                            <span class="icon ion-md-information-circle-outline"></span>
                            <span>Interfaces</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? ' id="interfaces-links"' : 'id="xs-interfaces-links"' }>
                            <li class="link">
                                <a href="interfaces/Dispatcher.html" data-type="entity-link" >Dispatcher</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/DraggedItem.html" data-type="entity-link" >DraggedItem&lt;Data&gt;</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/NgRxSortableConfiguration.html" data-type="entity-link" >NgRxSortableConfiguration&lt;D&gt;</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/RenderContext.html" data-type="entity-link" >RenderContext&lt;Data&gt;</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SortableSpec.html" data-type="entity-link" >SortableSpec&lt;Data, Type &#x3D; string | symbol&gt;</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/SpillConfiguration.html" data-type="entity-link" >SpillConfiguration&lt;Data&gt;</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/TemplateContext.html" data-type="entity-link" >TemplateContext&lt;Data&gt;</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/enumerations.html" data-type="entity-link">Enums</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/typealiases.html" data-type="entity-link">Type aliases</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});
