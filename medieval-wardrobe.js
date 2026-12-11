// Asset: medieval_wardrobe | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (storage_display_case) | Rig: hinge_mechanism
// Features: Hollow recessed armoire, outward-swinging double doors, sliding base drawer, Gothic crest & iron lantern.

export const meta = {
    id: 'medieval_wardrobe',
    name: 'Medieval Wardrobe',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_doors', 'openable_drawer', 'surface_placement'],
    sceneTags: ['wardrobe', 'armoire', 'cabinet', 'medieval', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_oak', options: ['aged_oak', 'royal_walnut', 'ebony_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.24, min: 1.00, max: 1.48, step: 0.12 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Oak Armoire', values: { colorway: 'aged_oak', accentColor: '', widthSpan: 1.24, hasCrownCrest: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cottage Wardrobe', values: { colorway: 'aged_oak', accentColor: '', widthSpan: 1.00, hasCrownCrest: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Royal Armoire', values: { colorway: 'royal_walnut', accentColor: '', widthSpan: 1.48, hasCrownCrest: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Ebony Chamber', values: { colorway: 'ebony_iron', accentColor: '#FF9E2C', widthSpan: 1.24, hasCrownCrest: true, openAmount: 0.40, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Flat-Top Walnut Cabinet', values: { colorway: 'royal_walnut', accentColor: '#00E5FF', widthSpan: 1.36, hasCrownCrest: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_four_poster_bed', 'medieval_oak_chest', 'medieval_writing_desk', 'medieval_wall_bookshelf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_oak', 'royal_walnut', 'ebony_iron'], 'aged_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.00, 1.48, 1.24);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCrownCrest, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aged_oak: { wood: '#845632', dark: '#56361D', cedar: '#AB7A4F', iron: '#353B45', brass: '#D4A24C', clothA: '#B83948', clothB: '#387050', leather: '#5E3B23', glow: '#FF9E2C', crestBg: '#3D2418' },
        royal_walnut: { wood: '#5E3721', dark: '#3D2214', cedar: '#94653F', iron: '#2C313A', brass: '#E0B256', clothA: '#2E5DA8', clothB: '#C29B48', leather: '#4C2E1B', glow: '#FFB84D', crestBg: '#243456' },
        ebony_iron: { wood: '#3A3533', dark: '#242120', cedar: '#6B523E', iron: '#495260', brass: '#C79B50', clothA: '#8E2F42', clothB: '#4A5B6B', leather: '#3B2820', glow: '#FF9E2C', crestBg: '#2C242B' }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_oak;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const cabW = widthSpan * S;
    const cabH = 1.90 * S;
    const cabD = 0.64 * S;
    const footH = 0.12 * S;
    const plinthH = 0.085 * S;
    const drawerZoneH = 0.26 * S;
    const corniceH = 0.105 * S;
    const wallThick = 0.048 * S;
    const doorThick = 0.036 * S;
    const doorGap = 0.012 * S;
    const upperY0 = footH + plinthH + drawerZoneH;
    const bodyH = cabH - upperY0 - corniceH;
    const doorW = (cabW - wallThick * 2 - doorGap * 2) * 0.5;
    const doorH = bodyH - 0.022 * S;

    const L = strictLayout({
        S, cabW, cabH, cabD, footH, plinthH, drawerZoneH, corniceH,
        wallThick, doorThick, doorGap, upperY0, bodyH, doorW, doorH,
        drawerW: cabW - wallThick * 2 - 0.026 * S,
        drawerH: drawerZoneH - 0.044 * S,
        drawerD: cabD - 0.095 * S,
        drawerStroke: 0.34 * S,
        doorHingeX: cabW * 0.5 - wallThick * 0.65,
        doorHingeZ: cabD * 0.5 + 0.004 * S,
        maxOpenRad: (108 * Math.PI) / 180,
        crestH: hasCrownCrest ? 0.24 * S : 0,
        rRod: 0.015 * S,
        rRing: 0.026 * S
    });

    const matWood = makeMat('mat_wardrobe_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matDark = makeMat('mat_wardrobe_dark', 'secondary_trim', { color: pal.dark, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matCedar = makeMat('mat_wardrobe_cedar', 'wood_natural', { color: pal.cedar, roughness: 0.76, metalness: 0.02 });
    const matIron = makeMat('mat_wardrobe_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_wardrobe_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matClothA = makeMat('mat_wardrobe_cloth_a', 'cloth_accent', { color: pal.clothA, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
    const matClothB = makeMat('mat_wardrobe_cloth_b', 'cloth_accent', { color: pal.clothB, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_wardrobe_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather' });
    const matGlass = makeMat('mat_wardrobe_glass', 'glass_clear', { color: '#C6E7F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false });
    const matGlow = makeMat('mat_wardrobe_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_wardrobe_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.brass, accentColor: pal.clothA, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(6, w * 0.035);
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.22, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wardrobe_wood) matByName.mat_wardrobe_wood.color.set(p.wood);
        if (matByName.mat_wardrobe_dark) matByName.mat_wardrobe_dark.color.set(p.dark);
        if (matByName.mat_wardrobe_cedar) matByName.mat_wardrobe_cedar.color.set(p.cedar);
        if (matByName.mat_wardrobe_iron) matByName.mat_wardrobe_iron.color.set(p.iron);
        if (matByName.mat_wardrobe_brass) matByName.mat_wardrobe_brass.color.set(p.brass);
        if (matByName.mat_wardrobe_cloth_a) matByName.mat_wardrobe_cloth_a.color.set(p.clothA);
        if (matByName.mat_wardrobe_cloth_b) matByName.mat_wardrobe_cloth_b.color.set(p.clothB);
        if (matByName.mat_wardrobe_leather) matByName.mat_wardrobe_leather.color.set(p.leather);
        if (matByName.mat_wardrobe_glow) {
            matByName.mat_wardrobe_glow.color.set(g);
            setDayEmissive(matByName.mat_wardrobe_glow, g, 0.28);
            setNightEmissive(matByName.mat_wardrobe_glow, g, 1.65);
        }
    });

    // 1. Turned Medieval Bun Feet & Molded Plinth Base
    const footGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.044 * S, 0.025 * S], [0.064 * S, 0.065 * S],
        [0.048 * S, 0.102 * S], [0.056 * S, L.footH + 0.022 * S], [0, L.footH + 0.022 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`wardrobe_foot_${tag}`, footGeo, matDark));
            foot.position.set(sx * (L.cabW * 0.5 - 0.095 * S), 0, sz * (L.cabD * 0.5 - 0.095 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthBase = markNamedPart(makeMesh('wardrobe_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.056 * S, L.plinthH, L.cabD + 0.056 * S, 0.016 * S, 2, sm)), matDark));
    plinthBase.position.set(0, L.footH + L.plinthH * 0.5, 0);
    const plinthCap = makeMesh('wardrobe_plinth_collar', makeRoundedBox(L.cabW + 0.024 * S, 0.024 * S, L.cabD + 0.024 * S, 0.008 * S, 1, sm), matWood);
    plinthCap.position.set(0, L.footH + L.plinthH + 0.008 * S, 0);
    animGroup.add(plinthBase, plinthCap);

    // 2. Lower Drawer Bay Housing & Sliding Drawer (prismatic_slide)
    const drawerBayY = L.footH + L.plinthH + L.drawerZoneH * 0.5;
    const drawerHousing = markNamedPart(makeMesh('wardrobe_drawer_housing', makeRecessedPanel(L.cabW, L.drawerZoneH, L.cabD, L.wallThick, L.cabD - L.wallThick, 0.008 * S, { upAxis: '+z' }), matWood));
    drawerHousing.position.set(0, drawerBayY, 0);
    animGroup.add(drawerHousing);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_base_pivot', animGroup, [0, drawerBayY, L.cabD * 0.5 - 0.022 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_base_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('wardrobe_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matCedar));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('wardrobe_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.026 * S, L.drawerH + 0.018 * S, 0.028 * S, 0.008 * S, 2, sm)), matWood);
    drawerFront.position.set(0, 0, 0.010 * S);
    drawerOff.add(drawerBox, drawerFront);

    // Drawer brass ring pulls & iron corner straps
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0065 * S, 8, 14);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * (L.drawerW * 0.28);
        const plate = makeMesh(`drawer_pull_plate_${tag}`, makeRoundedBox(0.058 * S, 0.058 * S, 0.010 * S, 0.004 * S, 1, 2.5), matIron);
        plate.position.set(px, 0, 0.026 * S);
        const boss = makeMesh(`drawer_pull_boss_${tag}`, makeRoundedBox(0.020 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.4), matBrass);
        boss.position.set(px, 0.010 * S, 0.032 * S);
        const ring = makeMesh(`drawer_pull_ring_${tag}`, ringGeo, matBrass);
        ring.position.set(px, -0.014 * S, 0.038 * S);
        ring.rotation.x = 0.22;
        const strap = makeMesh(`drawer_strap_${tag}`, makeRoundedBox(0.085 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.5), matIron);
        strap.position.set(sx * (L.drawerW * 0.5 - 0.036 * S), 0, 0.025 * S);
        drawerOff.add(plate, boss, ring, strap);
    }

    // Folded linen inside lower drawer
    const drawerCloth = makeMesh('drawer_folded_linen', makeRoundedBox(L.drawerW * 0.42, 0.068 * S, L.drawerD * 0.52, 0.020 * S, 2, 2.2), matClothB);
    drawerCloth.position.set(-L.drawerW * 0.16, -L.drawerH * 0.10, -L.drawerD * 0.48);
    drawerCloth.rotation.y = (rand() - 0.5) * 0.12;
    drawerOff.add(drawerCloth);

    // 3. Main Hollow Wardrobe Carcass
    const bodyCenterY = L.upperY0 + L.bodyH * 0.5;
    const mainCarcass = markNamedPart(makeMesh('wardrobe_carcass', makeRecessedPanel(L.cabW, L.bodyH, L.cabD, L.wallThick, L.cabD - L.wallThick, 0.010 * S, { upAxis: '+z' }), matWood));
    mainCarcass.position.set(0, bodyCenterY, 0);
    animGroup.add(mainCarcass);

    // Decorative corner pilasters (stepped proud of side/front seams to prevent coplanar z-fighting)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pilaster = makeMesh(`wardrobe_pilaster_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bodyH + L.drawerZoneH - 0.016 * S, 0.032 * S, 0.009 * S, 2, sm)), matDark);
        pilaster.position.set(sx * (L.cabW * 0.5 - 0.018 * S), L.footH + L.plinthH + (L.bodyH + L.drawerZoneH) * 0.5, L.cabD * 0.5 - 0.002 * S);
        animGroup.add(pilaster);
    }

    // Mid-rail divider molding between drawer bay and upper doors
    const midRail = makeMesh('wardrobe_mid_rail', makeRoundedBox(L.cabW + 0.026 * S, 0.034 * S, L.cabD + 0.024 * S, 0.009 * S, 2, sm), matDark);
    midRail.position.set(0, L.upperY0, 0);
    animGroup.add(midRail);

    // 4. Hollow Interior Details: Hanging Rod, Medieval Tunics, Interior Shelf & Leather Satchel
    const rodY = L.upperY0 + L.bodyH - 0.15 * S;
    makeStrutBetween('wardrobe_hanging_rod', [-L.cabW * 0.5 + L.wallThick * 0.7, rodY, 0.01 * S], [L.cabW * 0.5 - L.wallThick * 0.7, rodY, 0.01 * S], L.rRod, matIron, { parent: animGroup, embed: 0.012 * S });

    const garmentSpecs = [
        { name: 'cloak_red', x: -L.cabW * 0.20, w: 0.24 * S, h: 0.74 * S, d: 0.11 * S, mat: matClothA, tilt: 0.04 },
        { name: 'tunic_green', x: 0.04 * S, w: 0.22 * S, h: 0.66 * S, d: 0.10 * S, mat: matClothB, tilt: -0.05 },
        { name: 'mantle_leather', x: L.cabW * 0.22, w: 0.20 * S, h: 0.62 * S, d: 0.095 * S, mat: matLeather, tilt: 0.03 }
    ];
    for (const g of garmentSpecs) {
        const hanger = makeMesh(`hanger_${g.name}`, makeRoundedBox(g.w * 0.82, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.4), matCedar);
        hanger.position.set(g.x, rodY - 0.042 * S, 0.01 * S);
        hanger.rotation.y = g.tilt;
        makeStrutBetween(`hanger_hook_${g.name}`, [g.x, rodY, 0.01 * S], [g.x, rodY - 0.042 * S, 0.01 * S], 0.006 * S, matBrass, { parent: animGroup, embed: 0.006 * S });
        const cloth = makeMesh(`interior_${g.name}`, makeRoundedBox(g.w, g.h, g.d, 0.032 * S, 2, 2.2, 0.86), g.mat);
        cloth.position.set(g.x, rodY - 0.045 * S - g.h * 0.5, 0.01 * S);
        cloth.rotation.set(0, g.tilt, (rand() - 0.5) * 0.04);
        animGroup.add(hanger, cloth);
    }

    const shelfY = L.upperY0 + 0.34 * S;
    const innerShelf = markNamedPart(makeMesh('wardrobe_inner_shelf', makeRoundedBox(L.cabW - L.wallThick * 2 - 0.006 * S, 0.028 * S, L.cabD - L.wallThick * 1.4, 0.006 * S, 1, 2.5), matCedar));
    innerShelf.position.set(0, shelfY, -0.01 * S);
    const satchel = makeMesh('interior_leather_satchel', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.16 * S, 0.18 * S, 0.026 * S, 2, 2.2)), matLeather);
    satchel.position.set(-L.cabW * 0.22, shelfY + 0.092 * S, 0.02 * S);
    satchel.rotation.y = 0.14;
    const satchelClasp = makeMesh('interior_satchel_clasp', makeRoundedBox(0.042 * S, 0.052 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
    satchelClasp.position.set(-L.cabW * 0.22 + 0.012 * S, shelfY + 0.096 * S, 0.112 * S);
    const foldedStack = makeMesh('interior_folded_cloth', makeRoundedBox(0.24 * S, 0.11 * S, 0.22 * S, 0.022 * S, 2, 2.2), matClothA);
    foldedStack.position.set(L.cabW * 0.20, shelfY + 0.068 * S, 0.01 * S);
    foldedStack.rotation.y = -0.08;
    animGroup.add(innerShelf, satchel, satchelClasp, foldedStack);

    // 5. Outward-Swinging Articulated Double Doors (Zeroed Pivots + Offset Groups)
    const openRad = openAmount * L.maxOpenRad;
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const limitsY = sgn > 0 ? [0, 108] : [-108, 0];
        const previewRotY = sgn > 0 ? openRad : -openRad;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * L.doorHingeX, bodyCenterY, L.doorHingeZ], {
            role: 'door_hinge', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, previewRotY, 0] });
        const doorCenterX = -sgn * (L.doorW * 0.5);

        const doorPanel = markNamedPart(makeMesh(`wardrobe_door_${tag}`, makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.054 * S, 0.015 * S, 0.007 * S, { upAxis: '+z' }), matWood));
        doorPanel.position.set(doorCenterX, 0, L.doorThick * 0.5);
        doorOff.add(doorPanel);

        // Linenfold / Gothic recessed center rail & cross-mullion
        const centerMullion = makeMesh(`door_${tag}_mullion`, makeRoundedBox(0.036 * S, L.doorH - 0.13 * S, 0.014 * S, 0.005 * S, 1, 2.5), matDark);
        centerMullion.position.set(doorCenterX, 0, L.doorThick - 0.008 * S);
        const crossRail = makeMesh(`door_${tag}_cross_rail`, makeRoundedBox(L.doorW - 0.12 * S, 0.044 * S, 0.015 * S, 0.005 * S, 1, 2.5), matDark);
        crossRail.position.set(doorCenterX, 0.12 * S, L.doorThick - 0.007 * S);
        doorOff.add(centerMullion, crossRail);

        // Inner door brace (visible when doors swing open)
        const innerBrace = makeMesh(`door_${tag}_inner_brace`, makeRoundedBox(L.doorW - 0.09 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.5), matCedar);
        innerBrace.position.set(doorCenterX, -0.18 * S, 0.002 * S);
        doorOff.add(innerBrace);

        // Twin forged iron strap hinges + brass rivets
        for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const hTag = hy > 0 ? 'top' : 'bot';
            const knuckle = makeMesh(`door_${tag}_knuckle_${hTag}`, makeRoundedBox(0.024 * S, 0.068 * S, 0.026 * S, 0.008 * S, 1, 2.4), matIron);
            knuckle.position.set(0, hy, L.doorThick * 0.55);
            const strapLen = L.doorW * 0.54;
            const strap = makeMesh(`door_${tag}_hinge_strap_${hTag}`, bakeConvexEdgeHighlight(makeRoundedBox(strapLen, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matIron);
            strap.position.set(-sgn * (strapLen * 0.5), hy, L.doorThick + 0.004 * S);
            const rivet = makeMesh(`door_${tag}_hinge_rivet_${hTag}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.4), matBrass);
            rivet.position.set(-sgn * (strapLen * 0.82), hy, L.doorThick + 0.009 * S);
            doorOff.add(knuckle, strap, rivet);
        }

        // Brass door handle escutcheon & drop ring near meeting stile
        const handleX = -sgn * (L.doorW - 0.056 * S);
        const escutcheon = makeMesh(`door_${tag}_escutcheon`, makeRoundedBox(0.044 * S, 0.135 * S, 0.012 * S, 0.005 * S, 1, 2.5), matIron);
        escutcheon.position.set(handleX, -0.04 * S, L.doorThick + 0.005 * S);
        const handleBoss = makeMesh(`door_${tag}_handle_boss`, makeRoundedBox(0.022 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.4), matBrass);
        handleBoss.position.set(handleX, -0.015 * S, L.doorThick + 0.012 * S);
        const handleRing = makeMesh(`door_${tag}_handle_ring`, ringGeo, matBrass);
        handleRing.position.set(handleX, -0.042 * S, L.doorThick + 0.020 * S);
        handleRing.rotation.x = 0.18;
        doorOff.add(escutcheon, handleBoss, handleRing);
    }
    ringGeo.dispose();

    // 6. Side & Rear Architectural Paneling (Back-3/4 & Side Polish)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(`wardrobe_side_panel_${tag}`, makeRecessedPanel(0.026 * S, L.bodyH - 0.12 * S, L.cabD - 0.14 * S, 0.044 * S, 0.012 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matDark);
        sidePanel.position.set(sx * (L.cabW * 0.5 + 0.005 * S), bodyCenterY, 0);
        animGroup.add(sidePanel);
    }

    const rearBayW = (L.cabW - 0.14 * S) / 3;
    for (let i = -1; i <= 1; i++) {
        const rearPanel = makeMesh(`wardrobe_rear_panel_${i + 2}`, makeRecessedPanel(rearBayW - 0.018 * S, L.bodyH - 0.14 * S, 0.024 * S, 0.036 * S, 0.011 * S, 0.005 * S, { upAxis: '-z' }), matDark);
        rearPanel.position.set(i * rearBayW, bodyCenterY, -L.cabD * 0.5 - 0.005 * S);
        animGroup.add(rearPanel);
    }
    const rearBrace = makeMesh('wardrobe_rear_iron_brace', makeRoundedBox(L.cabW - 0.10 * S, 0.038 * S, 0.016 * S, 0.004 * S, 1, 2.5), matIron);
    rearBrace.position.set(0, bodyCenterY, -L.cabD * 0.5 - 0.018 * S);
    animGroup.add(rearBrace);

    // 7. Stepped Crown Cornice (Non-Coplanar Tiers + Top-Down Polish)
    const corniceLowY = L.upperY0 + L.bodyH + L.corniceH * 0.28;
    const corniceTopY = L.upperY0 + L.bodyH + L.corniceH * 0.78;
    const corniceLow = markNamedPart(makeMesh('wardrobe_cornice_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.048 * S, L.corniceH * 0.50, L.cabD + 0.048 * S, 0.012 * S, 2, sm)), matDark));
    corniceLow.position.set(0, corniceLowY, 0);
    const corniceTop = markNamedPart(makeMesh('wardrobe_cornice_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.105 * S, L.corniceH * 0.52, L.cabD + 0.105 * S, 0.016 * S, 2, sm)), matWood));
    corniceTop.position.set(0, corniceTopY, 0);
    const topCapPanel = makeMesh('wardrobe_top_cap_inlay', makeRoundedBox(L.cabW - 0.06 * S, 0.016 * S, L.cabD - 0.06 * S, 0.006 * S, 1, 2.5), matDark);
    topCapPanel.position.set(0, L.cabH + 0.006 * S, 0);
    animGroup.add(corniceLow, corniceTop, topCapPanel);

    // 8. Optional Gothic Crown Crest, Heraldic Shield Decal & Asymmetric Hanging Iron Lantern
    if (hasCrownCrest) {
        const cw = L.cabW * 0.62;
        const ch = L.crestH;
        const crestPts = [
            [-cw * 0.5, 0], [cw * 0.5, 0], [cw * 0.44, ch * 0.34],
            [cw * 0.24, ch * 0.72], [0, ch], [-cw * 0.24, ch * 0.72], [-cw * 0.44, ch * 0.34]
        ];
        const crestMesh = markNamedPart(makeMesh('wardrobe_crown_crest', bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.064 * S, 0.012 * S, { cornerRadius: 0.025 * S })), matDark));
        crestMesh.position.set(0, L.cabH + 0.004 * S, L.cabD * 0.5 - 0.032 * S);
        animGroup.add(crestMesh);

        // Heraldic shield plaque mounted proud on pediment front + 256px medieval_heraldry decal
        const shieldPlaque = makeMesh('wardrobe_heraldic_plaque', makeRoundedBox(0.16 * S, 0.16 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBrass);
        mountOnBounds(shieldPlaque, crestMesh, '+z', 0.002 * S, [0, -0.018 * S, 0], animGroup);
        mountSurfaceDecal('wardrobe_heraldry_decal', shieldPlaque, matCrestDecal, [0.132 * S, 0.132 * S], { face: '+z', surfaceOffset: 0.0045 * S });

        // Twin turned finials at crown corners
        const finialGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.026 * S, 0.038 * S], [0.042 * S, 0.092 * S],
            [0.018 * S, 0.145 * S], [0.004 * S, 0.185 * S], [0, 0.19 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            const finial = makeMesh(`wardrobe_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            finial.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.cabH + 0.002 * S, L.cabD * 0.5 + 0.004 * S);
            animGroup.add(finial);
        }
        finialGeo.dispose();

        // Asymmetric hero accent: Forged iron side lantern on right (-X) flank
        const lanX = -(L.cabW * 0.5 + 0.115 * S);
        const lanY = L.upperY0 + L.bodyH - 0.22 * S;
        const lanZ = 0.06 * S;
        const wallMount = makeMesh('lantern_wall_plate', makeRoundedBox(0.018 * S, 0.14 * S, 0.056 * S, 0.005 * S, 1, 2.5), matIron);
        wallMount.position.set(-L.cabW * 0.5 - 0.008 * S, lanY + 0.05 * S, lanZ);
        animGroup.add(wallMount);
        makeStrutBetween('lantern_bracket_top', [-L.cabW * 0.5 - 0.008 * S, lanY + 0.10 * S, lanZ], [lanX, lanY + 0.10 * S, lanZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.008 * S });
        makeStrutBetween('lantern_bracket_brace', [-L.cabW * 0.5 - 0.008 * S, lanY - 0.01 * S, lanZ], [lanX + 0.045 * S, lanY + 0.095 * S, lanZ], 0.008 * S, matIron, { parent: animGroup, embed: 0.008 * S });
        makeStrutBetween('lantern_chain', [lanX, lanY + 0.10 * S, lanZ], [lanX, lanY + 0.045 * S, lanZ], 0.006 * S, matBrass, { parent: animGroup, embed: 0.005 * S });

        const lanCap = makeMesh('lantern_roof_cap', makeRoundedBox(0.115 * S, 0.036 * S, 0.115 * S, 0.010 * S, 2, 2.4, 0.48), matIron);
        lanCap.position.set(lanX, lanY + 0.032 * S, lanZ);
        const lanBase = makeMesh('lantern_base_pan', makeRoundedBox(0.102 * S, 0.026 * S, 0.102 * S, 0.008 * S, 1, 2.5), matIron);
        lanBase.position.set(lanX, lanY - 0.112 * S, lanZ);
        const lanGlass = makeMesh('lantern_glass_housing', makeRoundedBox(0.088 * S, 0.125 * S, 0.088 * S, 0.008 * S, 1, 2.6), matGlass, false);
        lanGlass.position.set(lanX, lanY - 0.042 * S, lanZ);
        const candleCore = makeMesh('lantern_candle_flame', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
        candleCore.position.set(lanX, lanY - 0.048 * S, lanZ);
        animGroup.add(lanCap, lanBase, lanGlass, candleCore);
    }

    // 9. Sockets & Analytical Collider
    addSocket('top_stack', animGroup, [0, L.cabH + 0.012 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, shelfY + 0.020 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOff, [L.drawerW * 0.18, -L.drawerH * 0.18, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_wardrobe_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}