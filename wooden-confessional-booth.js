// Asset: wooden_confessional_booth | Pack: interior | OpenPoly3D V1.0 Recipe
// 3-Bay Gothic Oak Confessional Booth with hinged center doors, sliding privacy grilles, pleated curtains & sanctuary lantern.

export const meta = {
    id: 'wooden_confessional_booth',
    name: 'Wooden Confessional Booth',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['openable_door', 'seating_chamber', 'sacred_furniture', 'kneeler_bench'],
    sceneTags: ['confessional', 'booth', 'church', 'chapel', 'wood', 'furniture', 'interior', 'gothic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_oak', options: ['aged_oak', 'dark_walnut', 'monastery_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.50, max: 2.10, step: 0.15 },
        hasCrownPediment: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Oak Sanctuary', values: { colorway: 'aged_oak', accentColor: '', widthSpan: 1.80, hasCrownPediment: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Chapel Booth', values: { colorway: 'dark_walnut', accentColor: '', widthSpan: 1.50, hasCrownPediment: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Cathedral Open', values: { colorway: 'aged_oak', accentColor: '', widthSpan: 2.10, hasCrownPediment: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Vespers', values: { colorway: 'monastery_ebony', accentColor: '#FF9E2C', widthSpan: 1.65, hasCrownPediment: true, openAmount: 0.40, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flat-Crown Walnut', values: { colorway: 'dark_walnut', accentColor: '#FFD166', widthSpan: 1.95, hasCrownPediment: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carved_wooden_church_pew', 'gothic_brass_lectern', 'chapel_votive_candle_stand', 'sacristy_oak_vestment_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_oak', 'dark_walnut', 'monastery_ebony'], 'aged_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.50, 2.10, 1.80);
    const hasCrownPediment = options.hasCrownPediment !== undefined ? Boolean(options.hasCrownPediment) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCrownPediment, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.45);

    const PALETTES = {
        aged_oak: { wood: '#8B5A32', darkWood: '#5A371C', velvet: '#7D202C', brass: '#D4A24C', iron: '#3A4048', glass: '#E8D5B5', glow: '#FF9E2C', book: '#4B2820' },
        dark_walnut: { wood: '#664026', darkWood: '#3F2515', velvet: '#5C1E3A', brass: '#CFA052', iron: '#30353D', glass: '#DFD2BD', glow: '#FFB84D', book: '#2D3A4B' },
        monastery_ebony: { wood: '#47362B', darkWood: '#2A1F18', velvet: '#6B242B', brass: '#C89B46', iron: '#252930', glass: '#D2C8B8', glow: '#FF9E2C', book: '#5E2C24' }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boothW = widthSpan * S;
    const centerW = boothW * 0.44;
    const sideW = (boothW - centerW) * 0.5;
    const boothD = 0.96 * S;
    const boothH = 2.08 * S;
    const plinthH = 0.09 * S;
    const wallT = 0.055 * S;
    const divT = 0.045 * S;
    const pilasterW = 0.085 * S;
    const friezeH = 0.24 * S;
    const doorBotY = plinthH + 0.008 * S;
    const doorTopY = boothH - friezeH - 0.012 * S;
    const doorH = doorTopY - doorBotY;
    const centerOpenW = centerW - pilasterW;
    const doorLeafW = centerOpenW * 0.5 - 0.004 * S;
    const doorThick = 0.036 * S;

    const L = strictLayout({
        S, boothW, centerW, sideW, boothD, boothH, plinthH, wallT, divT, pilasterW, friezeH,
        doorBotY, doorTopY, doorH, centerOpenW, doorLeafW, doorThick,
        seatH: 0.46 * S, shelfY: 0.78 * S, grilleY: 1.08 * S, grilleW: 0.26 * S, grilleH: 0.30 * S,
        kneelerH: 0.22 * S, armrestY: 0.76 * S, shutterStroke: 0.14 * S,
        frontZ: boothD * 0.5, backZ: -boothD * 0.5,
        hasCrownPediment
    });

    const matOak = makeMat('mat_oak_main', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matDarkWood = makeMat('mat_oak_dark', 'secondary_trim', { color: pal.darkWood, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
    const matVelvet = makeMat('mat_velvet_curtain', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matPad = makeMat('mat_velvet_pad', 'cloth_accent', { color: pal.velvet, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_iron_dark', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matBook = makeMat('mat_prayer_book', 'secondary_trim', { color: pal.book, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_candle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B1B10';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.lineWidth = 2;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#E6BE6A';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PAX VOBISCUM', w * 0.5, h * 0.52, w - 96);
        for (const cx of [44, w - 44]) {
            ctx.fillRect(cx - 3, h * 0.5 - 16, 6, 32);
            ctx.fillRect(cx - 12, h * 0.5 - 6, 24, 6);
        }
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oak_main) matByName.mat_oak_main.color.set(p.wood);
        if (matByName.mat_oak_dark) matByName.mat_oak_dark.color.set(p.darkWood);
        if (matByName.mat_velvet_curtain) matByName.mat_velvet_curtain.color.set(p.velvet);
        if (matByName.mat_velvet_pad) matByName.mat_velvet_pad.color.set(p.velvet);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_iron_dark) matByName.mat_iron_dark.color.set(p.iron);
        if (matByName.mat_prayer_book) matByName.mat_prayer_book.color.set(p.book);
        if (matByName.mat_candle_glow) {
            matByName.mat_candle_glow.color.set(g);
            setDayEmissive(matByName.mat_candle_glow, g, 0.22);
            setNightEmissive(matByName.mat_candle_glow, g, 1.65);
        }
    });

    const staticBodyMeshes = [];

    const plinth = markNamedPart(makeMesh('booth_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.06 * S, L.plinthH, L.boothD + 0.06 * S, 0.016 * S, 2, smooth)), matDarkWood));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    staticBodyMeshes.push(plinth);

    const plinthTrim = makeMesh('booth_plinth_molding', makeRoundedBox(L.boothW + 0.025 * S, 0.026 * S, L.boothD + 0.025 * S, 0.008 * S, 2, smooth), matOak);
    plinthTrim.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(plinthTrim);

    const wallBodyH = L.boothH - L.plinthH;
    const wallCenterY = L.plinthH + wallBodyH * 0.5;
    const backWall = markNamedPart(makeMesh('booth_back_wall', makeRoundedBox(L.boothW - 0.01 * S, wallBodyH, L.wallT, 0.012 * S, 2, smooth), matOak));
    backWall.position.set(0, wallCenterY, L.backZ + L.wallT * 0.5);
    animGroup.add(backWall);
    staticBodyMeshes.push(backWall);

    const rearBayOffsets = [-L.centerW * 0.5 - L.sideW * 0.5, 0, L.centerW * 0.5 + L.sideW * 0.5];
    const rearBayWidths = [L.sideW - 0.09 * S, L.centerW - 0.10 * S, L.sideW - 0.09 * S];
    for (let i = 0; i < 3; i++) {
        const rw = rearBayWidths[i];
        const rx = rearBayOffsets[i];
        const rLower = makeMesh(`booth_rear_panel_low_${i}`, makeRecessedPanel(rw, wallBodyH * 0.38, 0.026 * S, 0.032 * S, 0.016 * S, 0.006 * S, { face: '-z' }), matDarkWood);
        rLower.position.set(rx, L.plinthH + wallBodyH * 0.23, L.backZ - 0.006 * S);
        const rUpper = makeMesh(`booth_rear_panel_up_${i}`, makeRecessedPanel(rw, wallBodyH * 0.44, 0.026 * S, 0.032 * S, 0.016 * S, 0.006 * S, { face: '-z' }), matDarkWood);
        rUpper.position.set(rx, L.plinthH + wallBodyH * 0.68, L.backZ - 0.006 * S);
        animGroup.add(rLower, rUpper);
    }
    for (let v = 0; v < 4; v++) {
        const louver = makeMesh(`booth_rear_vent_slat_${v}`, makeRoundedBox(L.centerW * 0.42, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.5), matBrass);
        louver.position.set(0, L.boothH - 0.18 * S - v * 0.026 * S, L.backZ - 0.012 * S);
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(`booth_side_wall_${tag}`, makeRoundedBox(L.wallT, wallBodyH, L.boothD - 0.01 * S, 0.012 * S, 2, smooth), matOak));
        sideWall.position.set(sgn * (L.boothW * 0.5 - L.wallT * 0.5), wallCenterY, 0);
        animGroup.add(sideWall);
        staticBodyMeshes.push(sideWall);

        const faceDir = sgn > 0 ? '+x' : '-x';
        const sideLow = makeMesh(`booth_side_panel_low_${tag}`, makeRecessedPanel(0.024 * S, wallBodyH * 0.36, L.boothD - 0.18 * S, 0.035 * S, 0.015 * S, 0.006 * S, { face: faceDir }), matDarkWood);
        sideLow.position.set(sgn * (L.boothW * 0.5 + 0.005 * S), L.plinthH + wallBodyH * 0.23, 0);
        const sideUp = makeMesh(`booth_side_panel_up_${tag}`, makeRecessedPanel(0.024 * S, wallBodyH * 0.44, L.boothD - 0.18 * S, 0.035 * S, 0.015 * S, 0.006 * S, { face: faceDir }), matDarkWood);
        sideUp.position.set(sgn * (L.boothW * 0.5 + 0.005 * S), L.plinthH + wallBodyH * 0.68, 0);
        animGroup.add(sideLow, sideUp);
    }

    const rBar = 0.0055 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const divX = sgn * (L.centerW * 0.5);
        const divWall = markNamedPart(makeMesh(`booth_divider_wall_${tag}`, makeRoundedBox(L.divT, wallBodyH - 0.01 * S, L.boothD - L.wallT - 0.04 * S, 0.009 * S, 2, smooth), matOak));
        divWall.position.set(divX, wallCenterY, 0.01 * S);
        animGroup.add(divWall);

        const grilleZ = -0.02 * S;
        const grilleFrame = markNamedPart(makeMesh(`confessional_grille_frame_${tag}`, makeRecessedPanel(L.divT + 0.026 * S, L.grilleH, L.grilleW, 0.024 * S, 0.012 * S, 0.005 * S, { face: sgn > 0 ? '+x' : '-x' }), matDarkWood));
        grilleFrame.position.set(divX, L.grilleY, grilleZ);
        animGroup.add(grilleFrame);

        const grilleInnerX = divX + sgn * (L.divT * 0.5 + 0.008 * S);
        for (let gi = -1; gi <= 1; gi++) {
            const gz = grilleZ + gi * (L.grilleW * 0.22);
            makeStrutBetween(`grille_vbar_${tag}_${gi + 1}`, [grilleInnerX, L.grilleY - L.grilleH * 0.38, gz], [grilleInnerX, L.grilleY + L.grilleH * 0.38, gz], rBar, matBrass, { parent: animGroup, embed: 0.006 * S });
            const gy = L.grilleY + gi * (L.grilleH * 0.24);
            makeStrutBetween(`grille_hbar_${tag}_${gi + 1}`, [grilleInnerX, gy, grilleZ - L.grilleW * 0.36], [grilleInnerX, gy, grilleZ + L.grilleW * 0.36], rBar, matBrass, { parent: animGroup, embed: 0.006 * S });
        }

        const shutterX = divX - sgn * (L.divT * 0.5 + 0.012 * S);
        const shutterPivot = markNamedPart(mountPivotAtLocal(`shutter_${tag}_pivot`, animGroup, [shutterX, L.grilleY, grilleZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.shutterStroke, 0] }, defaultOpenRatio: openAmount
        }));
        const shutterOff = makeOffsetGroup(shutterPivot, `shutter_${tag}_slide_offset`, { pos: [0, 0, -openAmount * L.shutterStroke] });
        const shutterLeaf = makeMesh(`shutter_leaf_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.grilleH - 0.03 * S, L.grilleW - 0.03 * S, 0.004 * S, 1, 2.5)), matDarkWood);
        const shutterKnob = makeMesh(`shutter_knob_${tag}`, new THREE.SphereGeometry(0.012 * S, 8, 6), matBrass);
        shutterKnob.position.set(-sgn * 0.014 * S, 0, 0.04 * S);
        shutterOff.add(shutterLeaf, shutterKnob);
    }

    const pilasterXs = [-L.boothW * 0.5 + L.pilasterW * 0.5, -L.centerW * 0.5, L.centerW * 0.5, L.boothW * 0.5 - L.pilasterW * 0.5];
    for (let i = 0; i < pilasterXs.length; i++) {
        const px = pilasterXs[i];
        const pilShaft = makeMesh(`booth_pilaster_${i}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, wallBodyH - L.friezeH, 0.072 * S, 0.012 * S, 2, smooth)), matOak);
        pilShaft.position.set(px, L.plinthH + (wallBodyH - L.friezeH) * 0.5, L.frontZ - 0.022 * S);
        const pilBase = makeMesh(`booth_pilaster_base_${i}`, makeRoundedBox(L.pilasterW + 0.022 * S, 0.075 * S, 0.092 * S, 0.010 * S, 2, smooth), matDarkWood);
        pilBase.position.set(px, L.plinthH + 0.042 * S, L.frontZ - 0.020 * S);
        const pilCap = makeMesh(`booth_pilaster_cap_${i}`, makeRoundedBox(L.pilasterW + 0.026 * S, 0.068 * S, 0.096 * S, 0.010 * S, 2, smooth), matDarkWood);
        pilCap.position.set(px, L.doorTopY - 0.024 * S, L.frontZ - 0.018 * S);
        animGroup.add(pilShaft, pilBase, pilCap);
    }

    const transomFrieze = markNamedPart(makeMesh('booth_transom_frieze', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.01 * S, L.friezeH, 0.095 * S, 0.012 * S, 2, smooth)), matOak));
    transomFrieze.position.set(0, L.boothH - L.friezeH * 0.5, L.frontZ - 0.026 * S);
    animGroup.add(transomFrieze);

    const roofDeck = markNamedPart(makeMesh('booth_roof_deck', makeRoundedBox(L.boothW + 0.02 * S, 0.055 * S, L.boothD + 0.02 * S, 0.012 * S, 2, smooth), matOak));
    roofDeck.position.set(0, L.boothH + 0.022 * S, 0);
    const corniceCrown = markNamedPart(makeMesh('booth_cornice_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.12 * S, 0.068 * S, L.boothD + 0.12 * S, 0.018 * S, 2, smooth)), matDarkWood));
    corniceCrown.position.set(0, L.boothH + 0.078 * S, 0);
    const roofTopPanel = makeMesh('booth_roof_coffer', makeRecessedPanel(L.boothW - 0.12 * S, 0.032 * S, L.boothD - 0.14 * S, 0.055 * S, 0.018 * S, 0.008 * S, { face: '+y' }), matOak);
    roofTopPanel.position.set(0, L.boothH + 0.122 * S, 0);
    animGroup.add(roofDeck, corniceCrown, roofTopPanel);
    staticBodyMeshes.push(roofDeck, corniceCrown);

    const plaqueFrame = markNamedPart(makeMesh('booth_front_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.centerW * 0.72, 0.115 * S, 0.026 * S, 0.007 * S, 2, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, transomFrieze, '+z', 0.004 * S, [0, 0.008 * S, 0], animGroup);
    mountSurfaceDecal('booth_front_plaque_text', plaqueFrame, matPlaqueDecal, [L.centerW * 0.66, 0.092 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const lanternY = L.boothH - 0.02 * S;
    const lanternZ = L.frontZ + 0.095 * S;
    const lanternWallPlate = makeMesh('sconce_wall_plate', makeRoundedBox(0.062 * S, 0.11 * S, 0.022 * S, 0.008 * S, 2, 2.5), matBrass);
    lanternWallPlate.position.set(0, lanternY + 0.04 * S, L.frontZ + 0.032 * S);
    animGroup.add(lanternWallPlate);
    makeStrutBetween('sconce_arm', [0, lanternY + 0.06 * S, L.frontZ + 0.032 * S], [0, lanternY + 0.06 * S, lanternZ], 0.009 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.042 * S, 0.032 * S], [0.016 * S, 0.055 * S], [0, 0.062 * S]], 10);
    const lanternCap = makeMesh('sconce_lantern_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(0, lanternY + 0.012 * S, lanternZ);
    const lanternBaseGeo = makeLatheProfile([[0, -0.022 * S], [0.018 * S, -0.012 * S], [0.046 * S, 0], [0, 0]], 10);
    const lanternBase = makeMesh('sconce_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(0, lanternY - 0.072 * S, lanternZ);
    const lanternGlass = makeMesh('sconce_lantern_glass', makeRoundedBox(0.074 * S, 0.088 * S, 0.074 * S, 0.014 * S, 2, 2.4), matGlass, false);
    lanternGlass.position.set(0, lanternY - 0.030 * S, lanternZ);
    const lanternCore = makeMesh('sconce_flame_core', new THREE.SphereGeometry(0.020 * S, 8, 6), matGlow, false);
    lanternCore.scale.set(0.85, 1.35, 0.85);
    lanternCore.position.set(0, lanternY - 0.034 * S, lanternZ);
    animGroup.add(lanternCap, lanternBase, lanternGlass, lanternCore);
    lanternCapGeo.dispose(); lanternBaseGeo.dispose();

    const maxOpenRad = (100 * Math.PI) / 180;
    const openRad = openAmount * maxOpenRad;
    const doorPivotZ = L.frontZ - 0.018 * S;
    const rPull = 0.024 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.centerOpenW * 0.5);
        const limitsY = sgn > 0 ? [0, 105] : [-105, 0];
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, L.doorBotY + L.doorH * 0.5, doorPivotZ], {
            role: 'door_hinge', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, sgn * openRad, 0] });
        const leafCenterX = -sgn * (L.doorLeafW * 0.5);

        const doorLeaf = markNamedPart(makeMesh(`door_leaf_${tag}`, bakeConvexEdgeHighlight(makeRecessedPanel(L.doorLeafW, L.doorH, L.doorThick, 0.042 * S, 0.016 * S, 0.006 * S, { face: '+z' })), matOak));
        doorLeaf.position.set(leafCenterX, 0, 0);

        const doorLowerTrim = makeMesh(`door_lower_panel_${tag}`, makeRecessedPanel(L.doorLeafW - 0.095 * S, L.doorH * 0.36, 0.020 * S, 0.022 * S, 0.010 * S, 0.005 * S, { face: '+z' }), matDarkWood);
        doorLowerTrim.position.set(leafCenterX, -L.doorH * 0.24, 0.008 * S);

        const doorUpperGrille = makeMesh(`door_upper_lancet_${tag}`, makeRecessedPanel(L.doorLeafW - 0.095 * S, L.doorH * 0.34, 0.022 * S, 0.022 * S, 0.012 * S, 0.005 * S, { face: '+z' }), matDarkWood);
        doorUpperGrille.position.set(leafCenterX, L.doorH * 0.22, 0.008 * S);

        const doorMullion = makeMesh(`door_mullion_${tag}`, makeRoundedBox(0.012 * S, L.doorH * 0.30, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
        doorMullion.position.set(leafCenterX, L.doorH * 0.22, 0.018 * S);

        const pullBackplate = makeMesh(`door_pull_plate_${tag}`, makeRoundedBox(0.036 * S, 0.072 * S, 0.012 * S, 0.006 * S, 1, 2.5), matBrass);
        pullBackplate.position.set(-sgn * (L.doorLeafW - 0.048 * S), -0.04 * S, L.doorThick * 0.5 + 0.006 * S);
        const pullRing = makeMesh(`door_pull_ring_${tag}`, new THREE.TorusGeometry(rPull, 0.0055 * S, 8, 14), matBrass);
        pullRing.position.set(-sgn * (L.doorLeafW - 0.048 * S), -0.056 * S, L.doorThick * 0.5 + 0.018 * S);
        pullRing.rotation.x = 0.25;

        doorOff.add(doorLeaf, doorLowerTrim, doorUpperGrille, doorMullion, pullBackplate, pullRing);

        for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const strap = makeMesh(`door_hinge_strap_${tag}_${hy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.095 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.5), matIron);
            strap.position.set(-sgn * 0.045 * S, hy, L.doorThick * 0.5 + 0.006 * S);
            doorOff.add(strap);
        }
    }

    const priestSeatW = L.centerW - L.divT - 0.04 * S;
    const priestSeatD = 0.42 * S;
    const priestSeatZ = -0.10 * S;
    const priestBenchTop = markNamedPart(makeMesh('priest_bench_seat', makeRoundedBox(priestSeatW, 0.046 * S, priestSeatD, 0.014 * S, 2, smooth), matDarkWood));
    priestBenchTop.position.set(0, L.seatH - 0.042 * S, priestSeatZ);
    const priestCushion = markNamedPart(makeMesh('priest_seat_cushion', makeRoundedBox(priestSeatW - 0.06 * S, 0.052 * S, priestSeatD - 0.05 * S, 0.022 * S, 3, 2.2), matPad));
    priestCushion.position.set(0, L.seatH - 0.004 * S, priestSeatZ + 0.01 * S);
    const priestBack = makeMesh('priest_bench_backrest', makeRoundedBox(priestSeatW - 0.04 * S, 0.44 * S, 0.036 * S, 0.012 * S, 2, smooth), matDarkWood);
    priestBack.position.set(0, L.seatH + 0.20 * S, L.backZ + L.wallT + 0.025 * S);
    animGroup.add(priestBenchTop, priestCushion, priestBack);

    for (const sgn of [-1, 1]) {
        const legTag = sgn > 0 ? 'l' : 'r';
        const benchLeg = makeMesh(`priest_bench_leg_${legTag}`, makeRoundedBox(0.044 * S, L.seatH - L.plinthH - 0.04 * S, priestSeatD - 0.06 * S, 0.010 * S, 2, smooth), matDarkWood);
        benchLeg.position.set(sgn * (priestSeatW * 0.5 - 0.04 * S), L.plinthH + (L.seatH - L.plinthH - 0.04 * S) * 0.5, priestSeatZ);
        animGroup.add(benchLeg);
    }

    const innerShelf = makeMesh('priest_reading_shelf', makeRoundedBox(priestSeatW * 0.55, 0.026 * S, 0.16 * S, 0.008 * S, 2, smooth), matDarkWood);
    innerShelf.position.set(0, L.shelfY, L.backZ + L.wallT + 0.09 * S);
    const candleStickGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.022 * S, 0.018 * S], [0.010 * S, 0.038 * S], [0.016 * S, 0.065 * S], [0, 0.065 * S]], 10);
    const votiveHolder = makeMesh('interior_votive_holder', candleStickGeo, matBrass);
    votiveHolder.position.set(0.09 * S, L.shelfY + 0.012 * S, L.backZ + L.wallT + 0.11 * S);
    const votiveFlame = makeMesh('interior_votive_flame', new THREE.SphereGeometry(0.014 * S, 8, 6), matGlow, false);
    votiveFlame.scale.set(0.8, 1.4, 0.8);
    votiveFlame.position.set(0.09 * S, L.shelfY + 0.092 * S, L.backZ + L.wallT + 0.11 * S);
    animGroup.add(innerShelf, votiveHolder, votiveFlame);
    candleStickGeo.dispose();

    const rRod = 0.011 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bayCenterX = sgn * (L.centerW * 0.5 + L.sideW * 0.5);
        const bayInnerW = L.sideW - L.wallT - L.divT * 0.5 - 0.02 * S;

        const kneelerX = sgn * (L.centerW * 0.5 + 0.18 * S);
        const kneelerBase = makeMesh(`kneeler_base_${tag}`, makeRoundedBox(0.24 * S, L.kneelerH - L.plinthH, 0.48 * S, 0.012 * S, 2, smooth), matDarkWood);
        kneelerBase.position.set(kneelerX, L.plinthH + (L.kneelerH - L.plinthH) * 0.5, -0.02 * S);
        const kneelerPad = markNamedPart(makeMesh(`kneeler_pad_${tag}`, makeRoundedBox(0.20 * S, 0.052 * S, 0.44 * S, 0.020 * S, 3, 2.2), matPad));
        kneelerPad.position.set(kneelerX, L.kneelerH + 0.014 * S, -0.02 * S);
        kneelerPad.rotation.z = sgn * 0.10;

        const armrest = makeMesh(`penitent_armrest_${tag}`, makeRoundedBox(0.14 * S, 0.032 * S, 0.44 * S, 0.010 * S, 2, smooth), matDarkWood);
        armrest.position.set(sgn * (L.centerW * 0.5 + 0.085 * S), L.armrestY, -0.02 * S);
        const armrestCorbel = makeMesh(`penitent_corbel_${tag}`, makeRoundedBox(0.10 * S, 0.09 * S, 0.045 * S, 0.008 * S, 1, 2.5), matOak);
        armrestCorbel.position.set(sgn * (L.centerW * 0.5 + 0.065 * S), L.armrestY - 0.052 * S, -0.02 * S);
        animGroup.add(kneelerBase, kneelerPad, armrest, armrestCorbel);

        const rodY = L.doorTopY - 0.055 * S;
        const rodZ = L.frontZ - 0.035 * S;
        makeStrutBetween(`curtain_rod_${tag}`, [bayCenterX - bayInnerW * 0.52, rodY, rodZ], [bayCenterX + bayInnerW * 0.52, rodY, rodZ], rRod, matBrass, { parent: animGroup, embed: 0.012 * S });

        const curtainH = rodY - L.plinthH - 0.045 * S;
        const curtainW = bayInnerW * 0.56;
        const curtainGeo = makeSubdividedSheet(curtainW, curtainH, 0.014 * S, {
            segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.88,
            curveZ: 0.028 * S, pleatAmp: 0.018 * S, pleatCount: 4, centered: false
        });
        const curtain = markNamedPart(makeMesh(`velvet_curtain_${tag}`, curtainGeo, matVelvet));
        curtain.receiveShadow = false;
        curtain.position.set(bayCenterX + sgn * (bayInnerW * 0.22), rodY - 0.008 * S, rodZ + 0.006 * S);
        const tieBand = makeMesh(`curtain_tieback_${tag}`, makeRoundedBox(curtainW * 0.72, 0.036 * S, 0.048 * S, 0.010 * S, 2, 2.4), matBrass);
        tieBand.position.set(bayCenterX + sgn * (bayInnerW * 0.26), L.plinthH + curtainH * 0.42, rodZ + 0.012 * S);
        animGroup.add(curtain, tieBand);
    }

    const prayerBook = makeMesh('penitent_prayer_book', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.15 * S, 0.005 * S, 2, 2.5)), matBook);
    prayerBook.position.set(L.centerW * 0.5 + 0.088 * S, L.armrestY + 0.028 * S, 0.06 * S);
    prayerBook.rotation.y = (rand() - 0.5) * 0.18 + 0.14;
    const bookClasp = makeMesh('prayer_book_clasp', makeRoundedBox(0.016 * S, 0.028 * S, 0.032 * S, 0.004 * S, 1, 2.5), matBrass);
    bookClasp.position.set(0.052 * S, 0, 0);
    prayerBook.add(bookClasp);
    animGroup.add(prayerBook);

    const fontBasinGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.008 * S], [0.048 * S, 0.042 * S], [0.056 * S, 0.068 * S], [0.044 * S, 0.068 * S], [0.034 * S, 0.045 * S], [0, 0.040 * S]], 12);
    const holyWaterFont = makeMesh('pilaster_holy_water_font', fontBasinGeo, matBrass);
    holyWaterFont.position.set(-L.boothW * 0.5 + L.pilasterW * 0.5, 1.04 * S, L.frontZ + 0.046 * S);
    animGroup.add(holyWaterFont);
    fontBasinGeo.dispose();

    const crownGroup = makeGroup('booth_crown_pediment_group');
    if (L.hasCrownPediment) {
        const pedW = L.centerW + 0.28 * S;
        const pedH = 0.28 * S;
        const pedPts = [[-pedW * 0.5, 0], [pedW * 0.5, 0], [pedW * 0.34, pedH * 0.55], [0, pedH], [-pedW * 0.34, pedH * 0.55]];
        const pedGeo = makeBeveledExtrude(pedPts, 0.12 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 });
        const pediment = markNamedPart(makeMesh('crown_gothic_pediment', bakeConvexEdgeHighlight(pedGeo), matDarkWood));
        pediment.position.set(0, L.boothH + 0.11 * S, L.frontZ - 0.06 * S);
        crownGroup.add(pediment);

        const medallionGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.058 * S, 0.018 * S], [0, 0.022 * S]], 12);
        const medallion = makeMesh('crown_medallion', medallionGeo, matBrass);
        medallion.rotation.x = Math.PI * 0.5;
        medallion.position.set(0, L.boothH + 0.22 * S, L.frontZ + 0.008 * S);
        crownGroup.add(medallion);
        medallionGeo.dispose();

        const crossBaseY = L.boothH + 0.11 * S + pedH - 0.02 * S;
        const crossVert = markNamedPart(makeMesh('crown_finial_cross_v', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.22 * S, 0.030 * S, 0.008 * S, 2, 2.5)), matBrass));
        crossVert.position.set(0, crossBaseY + 0.10 * S, L.frontZ - 0.02 * S);
        const crossHoriz = makeMesh('crown_finial_cross_h', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.030 * S, 0.030 * S, 0.008 * S, 2, 2.5)), matBrass);
        crossHoriz.position.set(0, crossBaseY + 0.145 * S, L.frontZ - 0.02 * S);
        crownGroup.add(crossVert, crossHoriz);

        const finialGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.038 * S, 0.045 * S], [0.028 * S, 0.11 * S], [0.012 * S, 0.175 * S], [0, 0.20 * S]], 10);
        for (const sgn of [-1, 1]) {
            const pinnacle = makeMesh(`crown_corner_pinnacle_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matDarkWood);
            pinnacle.position.set(sgn * (L.boothW * 0.5 - 0.04 * S), L.boothH + 0.105 * S, L.frontZ - 0.02 * S);
            crownGroup.add(pinnacle);
        }
        finialGeo.dispose();
        animGroup.add(crownGroup);
    }

    addSocket('seat_point', animGroup, [0, L.seatH, priestSeatZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.shelfY + 0.015 * S, L.backZ + L.wallT + 0.09 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.boothH + 0.115 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(staticBodyMeshes, { name: 'col_confessional_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (L.hasCrownPediment) {
        addAutoCollider(crownGroup, { name: 'col_confessional_crown', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}