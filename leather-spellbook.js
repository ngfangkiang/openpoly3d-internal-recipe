// Asset: leather_spellbook | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Persona: Cozy Artisan Wood & Arcane Dungeon Trap (Hybrid)
// Vinyl Chibi Pop Mart Proportion: Chunky 1.5x-2.0x bezels & rounded edges.

export const meta = {
    id: 'leather_spellbook',
    name: 'Leather Spellbook',
    pack: 'loot_pack',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'interactive_prop', 'spellcasting_focus'],
    sceneTags: ['spellbook', 'grimoire', 'magic', 'book', 'leather', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_sage', options: ['crimson_sage', 'royal_purple', 'ancient_tome'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        thickness: { type: 'number', group: 'proportion', default: 0.08, min: 0.06, max: 0.12, step: 0.01 },
        hasMetalCorners: { type: 'boolean', group: 'structure', default: true },
        isOpen: { type: 'boolean', group: 'state', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grimoire of the Sage', values: { colorway: 'crimson_sage', accentColor: '', thickness: 0.08, hasMetalCorners: true, isOpen: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Pamphlet', values: { colorway: 'ancient_tome', accentColor: '', thickness: 0.06, hasMetalCorners: false, isOpen: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Archmage Codex', values: { colorway: 'royal_purple', accentColor: '', thickness: 0.12, hasMetalCorners: true, isOpen: false, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Astral Luminous Ledger', values: { colorway: 'royal_purple', accentColor: '#00E5FF', thickness: 0.09, hasMetalCorners: true, isOpen: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unbound Runetome', values: { colorway: 'crimson_sage', accentColor: '#FF3B6B', thickness: 0.10, hasMetalCorners: false, isOpen: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_arcane_vortex_rune', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_sage', 'royal_purple', 'ancient_tome'], 'crimson_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const thickness = clamp(options.thickness, 0.06, 0.12, 0.08);
    const hasMetalCorners = options.hasMetalCorners !== undefined ? Boolean(options.hasMetalCorners) : true;
    const isOpen = Boolean(options.isOpen);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, thickness, hasMetalCorners, isOpen, nightMode, scale: S });

    const STYLE_PALETTES = {
        crimson_sage: { leather: '#9C2E35', metal: '#D4A24C', pages: '#FFF6E5', gem: '#FF3B6B' },
        royal_purple: { leather: '#51337A', metal: '#E6B84C', pages: '#FFF2D4', gem: '#00E5FF' },
        ancient_tome: { leather: '#4A3321', metal: '#8E99A8', pages: '#EED9B3', gem: '#FF9E2C' }
    };
    const pal = STYLE_PALETTES[colorway] || STYLE_PALETTES.crimson_sage;
    const gemHex = resolveHex(accentColor, pal.gem);

    // Strict dimensions keeping vinyl_chibi aesthetics (thick pages, bevel bindings)
    const L = strictLayout({
        S,
        bookW: 0.24 * S,
        bookH: 0.32 * S,
        bookD: thickness * S,
        spineR: (thickness * 0.52) * S,
        pageMargin: 0.012 * S,
        hardwareThick: 0.006 * S
    });

    // PBR Roughness Ladder
    const matCover = makeMat('mat_book_cover', 'primary_surface', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matPages = makeMat('mat_book_pages', 'stone_mineral', { color: pal.pages, roughness: 0.86, metalness: 0.0 });
    const matMetal = makeMat('mat_book_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.92 });
    const matRibbon = makeMat('mat_book_ribbon', 'cloth_accent', { color: pal.gem, roughness: 0.65, metalness: 0.0 });
    const matGem = makeMat('mat_book_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.40,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.40, nightEmissive: gemHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = STYLE_PALETTES[applied.colorway] || STYLE_PALETTES.crimson_sage;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_book_cover) matByName.mat_book_cover.color.set(p.leather);
        if (matByName.mat_book_metal) matByName.mat_book_metal.color.set(p.metal);
        if (matByName.mat_book_pages) matByName.mat_book_pages.color.set(p.pages);
        if (matByName.mat_book_ribbon) matByName.mat_book_ribbon.color.set(g);
        if (matByName.mat_book_gem) {
            matByName.mat_book_gem.color.set(g);
            setDayEmissive(matByName.mat_book_gem, g, 0.40);
            setNightEmissive(matByName.mat_book_gem, g, 1.65);
        }
    });

    // Create central book group containing spine, covers, and pages
    const bookContainer = new THREE.Group();
    bookContainer.name = 'spellbook_pivot_container';
    animGroup.add(bookContainer);

    if (!isOpen) {
        // --- CLOSED BOOK GEOMETRY ---
        // Spine binding (Left side along -X)
        const spineGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.bookH * 0.5],
            [L.spineR * 0.95, -L.bookH * 0.5],
            [L.spineR * 1.15, -L.bookH * 0.32],
            [L.spineR * 1.15, L.bookH * 0.32],
            [L.spineR * 0.95, L.bookH * 0.5],
            [0, L.bookH * 0.5]
        ], 16));
        const spineMesh = makeMesh('book_spine_cover', spineGeo, matCover);
        spineMesh.position.set(-L.bookW * 0.5 + L.spineR * 0.3, L.bookD * 0.5, 0);
        spineMesh.rotation.z = Math.PI * 0.5;
        bookContainer.add(spineMesh);
        spineGeo.dispose();

        // Top cover plate (Front facing +Y when flat, closed model height is Z-up)
        const topCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW, L.bookH, 0.012 * S, 0.005 * S, 2, 2.5));
        const topCover = makeMesh('book_cover_top', topCoverGeo, matCover);
        topCover.position.set(0, L.bookD - 0.006 * S, 0);
        bookContainer.add(topCover);
        topCoverGeo.dispose();

        // Bottom cover plate
        const botCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW, L.bookH, 0.012 * S, 0.005 * S, 2, 2.5));
        const botCover = makeMesh('book_cover_bottom', botCoverGeo, matCover);
        botCover.position.set(0, 0.006 * S, 0);
        bookContainer.add(botCover);
        botCoverGeo.dispose();

        // Page Block (Compressed high-beveled block with stylized layered details)
        const pagesInnerW = L.bookW - L.pageMargin * 1.4;
        const pagesInnerH = L.bookH - L.pageMargin * 2.0;
        const pagesInnerD = L.bookD - 0.024 * S;
        const pageBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(pagesInnerW, pagesInnerH, pagesInnerD, 0.003 * S, 2, 2.0));
        const pageBlock = makeMesh('book_pages_block', pageBlockGeo, matPages);
        pageBlock.position.set(L.pageMargin * 0.4, L.bookD * 0.5, 0);
        bookContainer.add(pageBlock);
        pageBlockGeo.dispose();

        // Stylized page cuts (lathe-lines wrapping the sides for vinyl toy representation)
        const pageCutGeo = makeLatheProfile([
            [pagesInnerW * 0.49, -pagesInnerH * 0.48],
            [pagesInnerW * 0.51, -pagesInnerH * 0.48],
            [pagesInnerW * 0.51, pagesInnerH * 0.48],
            [pagesInnerW * 0.49, pagesInnerH * 0.48]
        ], 8);
        const pageCutsRight = makeMesh('book_pages_crease_r', pageCutGeo, matPages);
        pageCutsRight.position.set(L.pageMargin * 0.4, L.bookD * 0.5, 0);
        bookContainer.add(pageCutsRight);
        pageCutGeo.dispose();

        // Center Amulet Emblem Plate on Top Cover
        const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.038 * S, 0], [0.042 * S, 0.006 * S], [0.035 * S, 0.008 * S], [0, 0.010 * S]
        ], 14));
        const medallion = makeMesh('book_center_plate', medallionGeo, matMetal);
        medallion.position.set(0, L.bookD, 0);
        medallion.rotation.x = Math.PI * 0.5;
        bookContainer.add(medallion);
        medallionGeo.dispose();

        // Inset Gem in Amulet (Glows in Night Mode)
        const gemGeo = new THREE.SphereGeometry(0.016 * S, 8, 8);
        gemGeo.scale(1, 0.5, 1);
        const gem = makeMesh('book_medallion_gem', gemGeo, matGem);
        gem.position.set(0, L.bookD + 0.007 * S, 0);
        gem.rotation.x = Math.PI * 0.5;
        bookContainer.add(markNamedPart(gem));
        gemGeo.dispose();

        // Corner Guards (Fills of stylized brass accents)
        if (hasMetalCorners) {
            const cornerH = 0.048 * S;
            const cornerW = 0.048 * S;
            const cornerD = 0.014 * S;
            const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(cornerW, cornerH, cornerD, 0.004 * S, 2, 2.0));

            // Back-Right Corners
            for (const [ci, cx, cy, cz] of [
                [1, L.bookW * 0.5 - 0.018 * S, L.bookH * 0.5 - 0.018 * S, L.bookD - 0.006 * S],
                [2, L.bookW * 0.5 - 0.018 * S, -L.bookH * 0.5 + 0.018 * S, L.bookD - 0.006 * S],
                [3, L.bookW * 0.5 - 0.018 * S, L.bookH * 0.5 - 0.018 * S, 0.006 * S],
                [4, L.bookW * 0.5 - 0.018 * S, -L.bookH * 0.5 + 0.018 * S, 0.006 * S]
            ]) {
                const corner = makeMesh(`book_metal_corner_${ci}`, cornerGeo, matMetal);
                corner.position.set(cx, cz, cy);
                bookContainer.add(corner);
            }
            cornerGeo.dispose();
        }

        // Heavy Book Lock Buckle (Strap holding front cover to back cover)
        const strapLockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.072 * S, 0.014 * S, 0.004 * S, 2, 2.0));
        const strapLock = makeMesh('book_closure_strap', strapLockGeo, matCover);
        strapLock.position.set(L.bookW * 0.5, L.bookD * 0.5, 0);
        bookContainer.add(strapLock);
        strapLockGeo.dispose();

        const metalLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.048 * S, 0.018 * S, 0.003 * S, 2, 2.0));
        const metalLatch = makeMesh('book_closure_latch', metalLatchGeo, matMetal);
        metalLatch.position.set(L.bookW * 0.5 + 0.005 * S, L.bookD * 0.5, 0);
        bookContainer.add(metalLatch);
        metalLatchGeo.dispose();

        // Stylized Bookmark Ribbon hanging dynamically from the bottom page stack
        const ribbonPoints = [
            [0, L.bookD * 0.5, -L.bookH * 0.45],
            [0.015 * S, L.bookD * 0.46, -L.bookH * 0.45 - 0.04 * S],
            [0.035 * S, L.bookD * 0.42, -L.bookH * 0.45 - 0.09 * S],
            [0.040 * S, L.bookD * 0.40, -L.bookH * 0.45 - 0.12 * S]
        ];
        const ribbonGeo = makeTaperedTube(ribbonPoints, 0.018 * S, 8, 4, { profile: 'strap' });
        const ribbon = makeMesh('book_ribbon_hanging', ribbonGeo, matRibbon);
        bookContainer.add(markNamedPart(ribbon));
        ribbonGeo.dispose();

    } else {
        // --- OPEN BOOK GEOMETRY (Interactive variant) ---
        // Spine plate laid flat on floor/desk
        const openSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, L.bookH, 0.010 * S, 0.004 * S, 2, 2.0));
        const openSpine = makeMesh('book_spine_open', openSpineGeo, matCover);
        openSpine.position.set(0, 0.005 * S, 0);
        bookContainer.add(openSpine);
        openSpineGeo.dispose();

        // Left Cover (Rotated/laid open on ground)
        const coverLeftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW, L.bookH, 0.012 * S, 0.005 * S, 2, 2.5));
        const coverLeft = makeMesh('book_cover_left', coverLeftGeo, matCover);
        coverLeft.position.set(-L.bookW * 0.5 - 0.015 * S, 0.006 * S, 0);
        coverLeft.rotation.z = 0.08; // slightly resting angled up
        bookContainer.add(coverLeft);
        coverLeftGeo.dispose();

        // Right Cover
        const coverRightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW, L.bookH, 0.012 * S, 0.005 * S, 2, 2.5));
        const coverRight = makeMesh('book_cover_right', coverRightGeo, matCover);
        coverRight.position.set(L.bookW * 0.5 + 0.015 * S, 0.006 * S, 0);
        coverRight.rotation.z = -0.08;
        bookContainer.add(coverRight);
        coverRightGeo.dispose();

        // Left Page Stack
        const pageLeftW = L.bookW - L.pageMargin * 1.5;
        const pageLeftH = L.bookH - L.pageMargin * 2.0;
        const pageLeftGeo = bakeConvexEdgeHighlight(makeRoundedBox(pageLeftW, pageLeftH, 0.045 * S, 0.004 * S, 2, 2.0));
        const pageLeft = makeMesh('book_pages_left_stack', pageLeftGeo, matPages);
        pageLeft.position.set(-L.bookW * 0.5 - 0.010 * S, 0.028 * S, 0);
        pageLeft.rotation.z = 0.08;
        bookContainer.add(pageLeft);
        pageLeftGeo.dispose();

        // Right Page Stack
        const pageRightGeo = bakeConvexEdgeHighlight(makeRoundedBox(pageLeftW, pageLeftH, 0.045 * S, 0.004 * S, 2, 2.0));
        const pageRight = makeMesh('book_pages_right_stack', pageRightGeo, matPages);
        pageRight.position.set(L.bookW * 0.5 + 0.010 * S, 0.028 * S, 0);
        pageRight.rotation.z = -0.08;
        bookContainer.add(pageRight);
        pageRightGeo.dispose();

        // Floating/resting center glowing crystal floating out of the center spine region
        const shardGeo = new THREE.OctahedronGeometry(0.024 * S, 0);
        shardGeo.scale(0.8, 1.8, 0.8);
        const floatShard = makeMesh('book_floating_crystal', shardGeo, matGem);
        floatShard.position.set(0, 0.12 * S, 0);
        // Visual indicator that this is a magical floating object
        floatShard.userData.allowFloat = true;
        bookContainer.add(markNamedPart(floatShard));
        shardGeo.dispose();

        // Floating magic dust rings (VFX Signifiers using low-poly cylinders)
        const haloGeo = makeLatheProfile([
            [0.038 * S, -0.004 * S],
            [0.042 * S, -0.004 * S],
            [0.042 * S, 0.004 * S],
            [0.038 * S, 0.004 * S]
        ], 12);
        const halo = makeMesh('book_floating_vfx_halo', haloGeo, matGem);
        halo.position.set(0, 0.12 * S, 0);
        halo.rotation.x = Math.PI * 0.5;
        bookContainer.add(halo);
        haloGeo.dispose();
    }

    // Align the entire book to be standing or flat-resting correctly on floor
    bookContainer.position.y = 0.0;

    // Standard pickup & magic focus sockets
    addSocket('pickup_center', bookContainer, [0, L.bookD * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('spell_emanate', bookContainer, [0, isOpen ? 0.18 * S : L.bookD, 0], [0, 0, 0], { provides: 'magic_source' });

    // Rig auto-colliders
    addAutoCollider(bookContainer, { name: 'col_book_body', type: 'box', size: [L.bookW, L.bookD, L.bookH], parentNode: bookContainer, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-center', rigMetrics: {}
    });
}