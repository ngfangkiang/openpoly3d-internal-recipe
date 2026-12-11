// Asset: cafe_napkin_holder | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'cafe_napkin_holder',
    name: 'Cafe Napkin Holder',
    pack: 'food_pack',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.20, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['surface_placement', 'container'],
    sceneTags: ['tableware', 'cafe', 'napkin_holder', 'diner', 'kitchen', 'wood', 'metal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chrome_red', options: ['chrome_red', 'brass_wood', 'retro_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        holderWidth: { type: 'number', group: 'proportion', default: 0.14, min: 0.11, max: 0.18, step: 0.01 },
        napkinFill: { type: 'number', group: 'structure', default: 0.8, min: 0.0, max: 1.0, step: 0.2 },
        hasMenuCard: { type: 'boolean', group: 'structure', default: true },
        ambientGlow: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Chrome & Red Diner Dispenser', values: { colorway: 'chrome_red', accentColor: '', holderWidth: 0.14, napkinFill: 0.8, hasMenuCard: true, ambientGlow: false, scale: 1.0 } },
        compact_min: { label: 'Compact Minimal Brass', values: { colorway: 'brass_wood', accentColor: '', holderWidth: 0.11, napkinFill: 0.3, hasMenuCard: false, ambientGlow: false, scale: 0.90 } },
        grand_max: { label: 'Overstuffed Retro Bistro', values: { colorway: 'retro_mint', accentColor: '', holderWidth: 0.18, napkinFill: 1.0, hasMenuCard: true, ambientGlow: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Diner Glow', values: { colorway: 'chrome_red', accentColor: '#FF3B6B', holderWidth: 0.14, napkinFill: 0.6, hasMenuCard: true, ambientGlow: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Wood Tray Accent', values: { colorway: 'brass_wood', accentColor: '#00E5FF', holderWidth: 0.16, napkinFill: 0.0, hasMenuCard: true, ambientGlow: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'golden_medieval_tavern', 'golden_vinyl_ranger', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chrome_red', 'brass_wood', 'retro_mint'], 'chrome_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const holderWidth = clamp(options.holderWidth, 0.11, 0.18, 0.14);
    const napkinFill = clamp(options.napkinFill, 0.0, 1.0, 0.8);
    const hasMenuCard = options.hasMenuCard !== undefined ? Boolean(options.hasMenuCard) : true;
    const ambientGlow = Boolean(options.ambientGlow);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, holderWidth, napkinFill, hasMenuCard, ambientGlow, scale: S });

    const PALETTES = {
        chrome_red: { primary: '#B8C4D0', trim: '#C93B4B', accent: '#3A414A', napkin: '#EEF5FB', glow: '#FF3B6B' },
        brass_wood: { primary: '#D4A24C', trim: '#6E4726', accent: '#9C6B3F', napkin: '#FFF6E5', glow: '#FF9E2C' },
        retro_mint: { primary: '#56A846', trim: '#EEF5FB', accent: '#D4A24C', napkin: '#EEF5FB', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.chrome_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: holderWidth * S,
        baseH: 0.024 * S,
        baseD: 0.15 * S,
        sideWallW: 0.008 * S,
        sideWallH: 0.12 * S,
        sideWallD: 0.14 * S,
        napkinW: (holderWidth - 0.03) * S,
        napkinH: 0.11 * S,
        napkinD: 0.016 * S
    });

    const matMetal = makeMat('mat_holder_metal', 'metal_hardware', { color: pal.primary, roughness: 0.22, metalness: 0.58 });
    const matTrim = makeMat('mat_holder_trim', 'primary_surface', { color: pal.trim, roughness: 0.42, metalness: 0.08 });
    const matAccent = makeMat('mat_holder_accent', 'secondary_trim', { color: pal.accent, roughness: 0.50, metalness: 0.12 });
    const matNapkin = makeMat('mat_holder_napkin', 'cloth_accent', { color: pal.napkin, roughness: 0.88, metalness: 0.02 });
    const matGlow = makeMat('mat_holder_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: ambientGlow ? 1.40 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chrome_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_holder_metal) matByName.mat_holder_metal.color.set(p.primary);
        if (matByName.mat_holder_trim) matByName.mat_holder_trim.color.set(p.trim);
        if (matByName.mat_holder_accent) matByName.mat_holder_accent.color.set(p.accent);
        if (matByName.mat_holder_napkin) matByName.mat_holder_napkin.color.set(p.napkin);
        if (matByName.mat_holder_glow) {
            matByName.mat_holder_glow.color.set(g);
            setDayEmissive(matByName.mat_holder_glow, g, 0.0);
            setNightEmissive(matByName.mat_holder_glow, g, applied.ambientGlow ? 1.40 : 0.0);
        }
    });

    // 1. Base Plate
    const baseMesh = markNamedPart(makeMesh('holder_base', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.008 * S, 2, 2.5)), matMetal));
    baseMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseMesh);

    // 2. Rubber feet under the base
    const footGeo = makeLatheProfile([[0.010 * S, 0], [0.012 * S, 0.006 * S], [0, 0.006 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`holder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matAccent);
            foot.position.set(sx * (L.baseW * 0.5 - 0.018 * S), -0.002 * S, sz * (L.baseD * 0.5 - 0.018 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 3. Side Walls (Left and Right bookends holding the napkins)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(`holder_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sideWallW, L.sideWallH, L.sideWallD, 0.008 * S, 2, 2.5)), matTrim));
        sideWall.position.set(sgn * (L.baseW * 0.5 - L.sideWallW * 0.5 - 0.006 * S), L.baseH + L.sideWallH * 0.5 - 0.004 * S, 0);
        animGroup.add(sideWall);

        // Stylized logo insert or design medallion on the outer face
        const medallion = makeMesh(`holder_medallion_${tag}`, makeRoundedBox(0.004 * S, L.sideWallH * 0.40, L.sideWallD * 0.40, 0.004 * S, 1, 2.6), matMetal);
        medallion.position.set(sgn * (L.baseW * 0.5 - L.sideWallW * 0.5 + 0.002 * S), L.baseH + L.sideWallH * 0.5 - 0.004 * S, 0);
        animGroup.add(medallion);
    }

    // 4. Procedural Napkins inside the dispenser based on napkinFill
    if (napkinFill > 0) {
        const napkinGroup = makeOffsetGroup(animGroup, 'napkin_pack_offset');
        const maxNapkinsCount = Math.floor(14 * napkinFill);
        const trayInnerW = L.baseW - L.sideWallW * 2.0 - 0.02 * S;
        
        for (let i = 0; i < maxNapkinsCount; i++) {
            const progress = maxNapkinsCount > 1 ? i / (maxNapkinsCount - 1) : 0.5;
            const xShift = (progress - 0.5) * trayInnerW;
            // Introduce micro-tilts and offsets for playful physical look
            const microTiltZ = (Math.sin(i * 1.7) * 0.04);
            const microTiltY = (Math.cos(i * 1.3) * 0.03);
            const yElevation = L.baseH + L.napkinH * 0.5 + (Math.sin(i * 2.1) * 0.002 * S);

            const napkinMesh = makeMesh(`napkin_sheet_${i}`, makeRoundedBox(0.005 * S, L.napkinH, L.napkinD, 0.006 * S, 1, 2.2), matNapkin);
            napkinMesh.position.set(xShift, yElevation, 0);
            napkinMesh.rotation.set(0, microTiltY, microTiltZ);
            napkinGroup.add(napkinMesh);
        }
    }

    // 5. Menu Card holder slot on the back of the base (classic diner styling)
    if (hasMenuCard) {
        const menuSupport = makeMesh('holder_menu_support', makeRecessedPanel(L.baseW * 0.78, 0.04 * S, 0.014 * S, 0.008 * S, 0.024 * S, 0.004 * S), matMetal);
        menuSupport.position.set(0, L.baseH + 0.01 * S, -L.baseD * 0.5 + 0.016 * S);
        animGroup.add(menuSupport);

        // Rigid plastic/paper menu card
        const menuCard = makeMesh('holder_menu_card', makeRoundedBox(L.baseW * 0.70, L.sideWallH * 1.25, 0.004 * S, 0.004 * S, 1, 2.5), matAccent);
        menuCard.position.set(0, L.baseH + L.sideWallH * 0.75, -L.baseD * 0.5 + 0.016 * S);
        menuCard.rotation.x = -0.05; // Leans slightly back
        animGroup.add(menuCard);
    }

    // Optional subtle accent neon light or glowing element inside diner model
    if (ambientGlow) {
        const glowStrip = makeMesh('holder_neon_accent', makeRoundedBox(L.baseW * 0.92, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlow);
        glowStrip.position.set(0, L.baseH + 0.004 * S, L.baseD * 0.5 - 0.01 * S);
        animGroup.add(glowStrip);
    }

    // Sockets for attaching other table items or small props nearby
    addSocket('top_left_surface', animGroup, [-L.baseW * 0.35, L.baseH, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_right_surface', animGroup, [L.baseW * 0.35, L.baseH, 0], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_napkin_holder_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}