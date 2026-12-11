// Asset: crew_sleeping_alcove | Pack: interior | OpenPoly3D V1.0 Recipe
// Ergonomic crew sleeping berth with sliding privacy shutter, dual under-berth drawers, and optional overhead locker.

export const meta = {
    id: 'crew_sleeping_alcove',
    name: 'Crew Sleeping Alcove',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sleeping_berth', 'openable_drawer', 'sliding_privacy_door', 'surface_placement'],
    sceneTags: ['alcove', 'bed', 'bunk', 'crew', 'cabin', 'sleeping_pod', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_cream', options: ['orbital_cream', 'naval_slate', 'warm_cabin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.05, min: 1.85, max: 2.25, step: 0.10 },
        hasUpperLocker: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Crew Berth', values: { colorway: 'orbital_cream', accentColor: '', widthSpan: 2.05, hasUpperLocker: true, openAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Solo Pod', values: { colorway: 'naval_slate', accentColor: '', widthSpan: 1.85, hasUpperLocker: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Captain Wide Berth', values: { colorway: 'warm_cabin', accentColor: '', widthSpan: 2.25, hasUpperLocker: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Watch Rest', values: { colorway: 'orbital_cream', accentColor: '#FF9E2C', widthSpan: 2.15, hasUpperLocker: true, openAmount: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Cabin Bunk', values: { colorway: 'warm_cabin', accentColor: '#00E5FF', widthSpan: 1.95, hasUpperLocker: false, openAmount: 0.25, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['crew_footlocker_bench', 'cabin_folding_desk', 'compact_galley_unit', 'quarters_storage_locker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_cream', 'naval_slate', 'warm_cabin'], 'orbital_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.85, 2.25, 2.05);
    const hasUpperLocker = options.hasUpperLocker !== undefined ? Boolean(options.hasUpperLocker) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasUpperLocker, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_cream: { shell: '#E7E4DC', trim: '#525964', fabric: '#3B566E', blanket: '#C94B4B', wood: '#A47548', metal: '#B8C4D0', accent: '#D4A24C', glow: '#FF9E2C' },
        naval_slate: { shell: '#586472', trim: '#2E343E', fabric: '#364454', blanket: '#2F6FD6', wood: '#7D5836', metal: '#C2CDD8', accent: '#E0A83E', glow: '#00E5FF' },
        warm_cabin: { shell: '#D8C7AF', trim: '#5C4432', fabric: '#4B6356', blanket: '#C26B3B', wood: '#8B5A32', metal: '#C9A86A', accent: '#D4A24C', glow: '#FFB85C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const alcoveW = widthSpan * S;
    const alcoveD = 1.06 * S;
    const wallThick = 0.095 * S;
    const backThick = 0.085 * S;
    const baseH = 0.34 * S;
    const cavityH = 1.02 * S;
    const roofThick = 0.11 * S;
    const lockerH = 0.40 * S;
    const innerW = alcoveW - wallThick * 2;
    const innerD = alcoveD - backThick - 0.05 * S;
    const mattressH = 0.11 * S;
    const roofTopY = baseH + cavityH + roofThick;
    const totalTopY = hasUpperLocker ? roofTopY + lockerH : roofTopY;

    const L = strictLayout({
        S, alcoveW, alcoveD, wallThick, backThick, baseH, cavityH, roofThick, lockerH,
        innerW, innerD, mattressH, roofTopY, totalTopY,
        mattressTopY: baseH + mattressH,
        drawerW: (innerW - 0.08 * S) * 0.5,
        drawerH: 0.21 * S,
        drawerD: alcoveD * 0.64,
        drawerStroke: 0.36 * S,
        shutterW: innerW * 0.48,
        shutterH: cavityH - 0.055 * S,
        shutterThick: 0.036 * S,
        shutterStroke: innerW * 0.47,
        shelfY: baseH + 0.56 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matShell = makeMat('mat_alcove_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_alcove_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.16, hdrMetalness: 0.38
    });
    const matFabric = makeMat('mat_alcove_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBlanket = makeMat('mat_alcove_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_alcove_pillow', 'cloth_accent', {
        color: '#F2ECE1', roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_alcove_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matMetal = makeMat('mat_alcove_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matAccentMetal = makeMat('mat_alcove_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_alcove_glass', 'glass_clear', {
        color: '#9FD9F2', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_alcove_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPanelDecal = makeCanvasDecal('decal_berth_panel', (ctx, w, h) => {
        ctx.fillStyle = '#141B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('BERTH 04', 24, 52, w - 48);
        ctx.fillStyle = '#9AD8FF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('O2  21.0%', 24, 98, w - 48);
        ctx.fillText('TMP 21.5C', 24, 130, w - 48);
        ctx.fillStyle = '#2B3A4C';
        ctx.fillRect(24, 154, w - 48, 22);
        ctx.fillStyle = glowHex;
        ctx.fillRect(24, 154, (w - 48) * 0.72, 22);
        ctx.fillStyle = '#DCE8F2';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('REST CYCLE OK', 24, 214, w - 48);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('decal_berth_badge', (ctx, w, h) => {
        ctx.fillStyle = '#242B35';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(0, 0, 26, h);
        ctx.fillStyle = '#F2EFE9';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('CREW 04', 42, 74, w - 56);
    }, { width: 256, height: 112, transparent: false, roughness: 0.36, metalness: 0.15 });

    const matRearDecal = makeCanvasDecal('decal_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#2A303A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E8E4DC';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('HAB-UNIT 04B', 22, 48, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('24V DC / HVAC', 22, 86, w - 44);
    }, { width: 256, height: 112, transparent: false, roughness: 0.45, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alcove_shell) matByName.mat_alcove_shell.color.set(p.shell);
        if (matByName.mat_alcove_trim) matByName.mat_alcove_trim.color.set(p.trim);
        if (matByName.mat_alcove_fabric) matByName.mat_alcove_fabric.color.set(p.fabric);
        if (matByName.mat_alcove_blanket) matByName.mat_alcove_blanket.color.set(p.blanket);
        if (matByName.mat_alcove_wood) matByName.mat_alcove_wood.color.set(p.wood);
        if (matByName.mat_alcove_metal) matByName.mat_alcove_metal.color.set(p.metal);
        if (matByName.mat_alcove_accent) matByName.mat_alcove_accent.color.set(p.accent);
        if (matByName.mat_alcove_glow) {
            matByName.mat_alcove_glow.color.set(g);
            setDayEmissive(matByName.mat_alcove_glow, g, 0.28);
            setNightEmissive(matByName.mat_alcove_glow, g, 1.55);
        }
        if (matByName.decal_berth_panel) {
            setDayEmissive(matByName.decal_berth_panel, g, 0.30);
            setNightEmissive(matByName.decal_berth_panel, g, 1.15);
        }
    });

    // 1. Base Plinth, Floor Rails & Recessed Under-Berth Drawer Bay
    const toeKickH = 0.055 * S;
    const toeKick = markNamedPart(makeMesh('alcove_toe_kick', makeRoundedBox(L.alcoveW - 0.08 * S, toeKickH, L.alcoveD - 0.08 * S, 0.012 * S, 2, L.smooth), matTrim));
    toeKick.position.set(0, toeKickH * 0.5, 0);
    animGroup.add(toeKick);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const skid = makeMesh(`alcove_floor_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.048 * S, L.alcoveD - 0.02 * S, 0.012 * S, 2, 2.5)), matMetal);
        skid.position.set(sgn * (L.alcoveW * 0.5 - 0.06 * S), 0.024 * S, 0);
        animGroup.add(skid);
    }

    const baseCoreH = L.baseH - toeKickH;
    const baseCoreY = toeKickH + baseCoreH * 0.5;
    const baseBay = markNamedPart(makeMesh('alcove_base_bay', makeRecessedPanel(L.alcoveW, baseCoreH, L.alcoveD, 0.045 * S, L.alcoveD * 0.68, 0.012 * S, { upAxis: '+z' }), matShell));
    baseBay.position.set(0, baseCoreY, 0);
    animGroup.add(baseBay);

    const bunkDeck = markNamedPart(makeMesh('alcove_bunk_deck', makeRoundedBox(L.innerW + 0.04 * S, 0.036 * S, L.alcoveD - 0.04 * S, 0.008 * S, 2, L.smooth), matTrim));
    bunkDeck.position.set(0, L.baseH - 0.012 * S, 0);
    animGroup.add(bunkDeck);

    const stepLed = makeMesh('alcove_step_led', makeRoundedBox(L.innerW * 0.72, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
    stepLed.position.set(0, toeKickH - 0.006 * S, L.alcoveD * 0.5 - 0.036 * S);
    animGroup.add(stepLed);

    // Dual Prismatic-Slide Under-Berth Crew Drawers
    let drawerLOff = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const dx = sgn * (L.drawerW * 0.5 + 0.018 * S);
        const slideFactor = sgn < 0 ? openAmount : openAmount * 0.45;
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [dx, baseCoreY, L.alcoveD * 0.5 - 0.02 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: slideFactor
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_offset`, { pos: [0, 0, slideFactor * L.drawerStroke] });
        if (sgn < 0) drawerLOff = dOff;

        const dBox = makeMesh(`drawer_box_${tag}`, makeRecessedPanel(L.drawerW - 0.012 * S, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matTrim);
        dBox.position.set(0, 0, -L.drawerD * 0.5);
        const dFront = markNamedPart(makeMesh(`drawer_front_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, L.drawerH + 0.018 * S, 0.028 * S, 0.010 * S, 2, L.smooth)), matShell));
        dFront.position.set(0, 0, 0.008 * S);
        const dPull = makeMesh(`drawer_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matMetal);
        dPull.position.set(0, 0.025 * S, 0.026 * S);
        const dTag = makeMesh(`drawer_accent_${tag}`, makeRoundedBox(0.06 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.4), matAccentMetal);
        dTag.position.set(-L.drawerW * 0.34, 0.025 * S, 0.022 * S);
        dOff.add(dBox, dFront, dPull, dTag);

        if (sgn < 0) {
            const kitCase = makeMesh('drawer_gear_case', makeRoundedBox(L.drawerW * 0.42, 0.08 * S, L.drawerD * 0.38, 0.012 * S, 2, 2.4), matAccentMetal);
            kitCase.position.set(-0.08 * S, -0.02 * S, -L.drawerD * 0.34);
            kitCase.rotation.y = 0.05;
            const foldedShirt = makeMesh('drawer_folded_linen', makeRoundedBox(L.drawerW * 0.36, 0.065 * S, L.drawerD * 0.34, 0.016 * S, 2, 2.2), matFabric);
            foldedShirt.position.set(0.14 * S, -0.025 * S, -L.drawerD * 0.38);
            dOff.add(kitCase, foldedShirt);
        }
    }

    // 2. Alcove Shell: End Bulkheads, Rear Wall, Roof & Top Ribs
    const sideWallH = L.cavityH + L.roofThick * 0.4;
    const sideWallY = L.baseH + sideWallH * 0.5 - 0.01 * S;
    let wallLMesh = null;
    let wallRMesh = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const wx = sgn * (L.alcoveW * 0.5 - L.wallThick * 0.5);
        const wall = markNamedPart(makeMesh(`alcove_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, sideWallH, L.alcoveD, 0.022 * S, 2, L.smooth)), matShell));
        wall.position.set(wx, sideWallY, 0);
        animGroup.add(wall);
        if (sgn < 0) wallLMesh = wall; else wallRMesh = wall;

        const pad = makeMesh(`alcove_inner_pad_${tag}`, makeRoundedBox(0.028 * S, L.cavityH * 0.72, L.innerD * 0.84, 0.010 * S, 2, 2.2), matFabric);
        pad.position.set(sgn * (L.innerW * 0.5 - 0.014 * S), L.baseH + L.cavityH * 0.44, -0.02 * S);
        animGroup.add(pad);
    }

    const backWallY = L.baseH + L.cavityH * 0.5;
    const backWall = markNamedPart(makeMesh('alcove_back_wall', makeRecessedPanel(L.innerW + 0.04 * S, L.cavityH + 0.04 * S, L.backThick, 0.06 * S, 0.028 * S, 0.010 * S, { upAxis: '-z' }), matShell));
    backWall.position.set(0, backWallY, -L.alcoveD * 0.5 + L.backThick * 0.5);
    animGroup.add(backWall);

    // Interior Acoustic Quilted Back Panels
    for (let i = -1; i <= 1; i++) {
        const backPad = makeMesh(`alcove_back_pad_${i + 2}`, makeRoundedBox(L.innerW * 0.30, L.cavityH * 0.62, 0.026 * S, 0.010 * S, 2, 2.2), matFabric);
        backPad.position.set(i * L.innerW * 0.315, L.baseH + L.cavityH * 0.46, -L.alcoveD * 0.5 + L.backThick + 0.012 * S);
        animGroup.add(backPad);
    }

    const backWoodRail = makeMesh('alcove_back_wood_rail', makeRoundedBox(L.innerW - 0.04 * S, 0.048 * S, 0.028 * S, 0.008 * S, 2, 2.5), matWood);
    backWoodRail.position.set(0, L.baseH + L.cavityH * 0.83, -L.alcoveD * 0.5 + L.backThick + 0.014 * S);
    animGroup.add(backWoodRail);

    // Roof Bulkhead & Top-Down Structural Ribs
    const roofMesh = markNamedPart(makeMesh('alcove_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.02 * S, L.roofThick, L.alcoveD + 0.02 * S, 0.024 * S, 2, L.smooth)), matShell));
    roofMesh.position.set(0, L.baseH + L.cavityH + L.roofThick * 0.5, 0);
    animGroup.add(roofMesh);

    const roofTrim = makeMesh('alcove_roof_fascia', makeRoundedBox(L.alcoveW - 0.04 * S, 0.036 * S, 0.03 * S, 0.008 * S, 1, 2.5), matTrim);
    roofTrim.position.set(0, L.baseH + L.cavityH + L.roofThick * 0.5, L.alcoveD * 0.5 + 0.004 * S);
    animGroup.add(roofTrim);

    if (!hasUpperLocker) {
        for (const rx of [-L.innerW * 0.34, 0, L.innerW * 0.34]) {
            const rib = makeMesh(`roof_rib_${Math.round((rx + 2) * 10)}`, makeRoundedBox(0.08 * S, 0.026 * S, L.alcoveD - 0.14 * S, 0.008 * S, 1, 2.5), matTrim);
            rib.position.set(rx, L.roofTopY + 0.010 * S, 0);
            animGroup.add(rib);
        }
    }

    // 3. Rear Exterior Detailing (Back 3/4 View: Service Louvers, Conduit & Spec Plaque)
    for (const rx of [-L.innerW * 0.28, L.innerW * 0.28]) {
        const stiffener = makeMesh(`rear_stiffener_${rx < 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, L.cavityH * 0.86, 0.026 * S, 0.008 * S, 1, 2.5), matTrim);
        stiffener.position.set(rx, backWallY, -L.alcoveD * 0.5 - 0.008 * S);
        animGroup.add(stiffener);
    }
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`rear_louver_${i + 1}`, makeRoundedBox(0.36 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.5), matMetal);
        louver.position.set(L.innerW * 0.12, L.baseH + 0.24 * S + i * 0.048 * S, -L.alcoveD * 0.5 - 0.006 * S);
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }
    const conduitPts = [
        [-L.innerW * 0.36, 0.14 * S, -L.alcoveD * 0.5 - 0.024 * S],
        [-L.innerW * 0.36, L.baseH + 0.48 * S, -L.alcoveD * 0.5 - 0.024 * S],
        [-L.innerW * 0.18, L.baseH + 0.64 * S, -L.alcoveD * 0.5 - 0.024 * S],
        [-L.innerW * 0.18, L.baseH + 0.92 * S, -L.alcoveD * 0.5 - 0.024 * S]
    ];
    const rearConduit = makeMesh('rear_power_conduit', makeTaperedTube(conduitPts, 0.016 * S, 14, 8), matMetal);
    animGroup.add(rearConduit);

    const rearPlaque = makeMesh('rear_spec_plaque', makeRoundedBox(0.27 * S, 0.125 * S, 0.014 * S, 0.004 * S, 1, 2.5), matTrim);
    mountOnBounds(rearPlaque, backWall, '-z', 0.003 * S, [-L.innerW * 0.02, 0.24 * S, 0], animGroup);
    mountSurfaceDecal('rear_spec_decal', rearPlaque, matRearDecal, [0.24 * S, 0.105 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup });

    // 4. Exterior Side Flanks (Asymmetric Ladder Rungs on -X, Grab Rail & Box on +X)
    for (let i = 0; i < 3; i++) {
        const ry = L.baseH + 0.16 * S + i * 0.30 * S;
        makeStrutBetween(`side_ladder_rung_${i + 1}`,
            [-L.alcoveW * 0.5 - 0.024 * S, ry, -0.18 * S],
            [-L.alcoveW * 0.5 - 0.024 * S, ry, 0.18 * S],
            0.013 * S, matMetal, { parent: animGroup, embed: 0.008 * S });
        for (const sz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`side_ladder_standoff_${i + 1}_${sz < 0 ? 'b' : 'f'}`,
                [-L.alcoveW * 0.5 + 0.01 * S, ry, sz],
                [-L.alcoveW * 0.5 - 0.024 * S, ry, sz],
                0.011 * S, matTrim, { parent: animGroup, embed: 0.006 * S });
        }
    }

    const sideUtilityBox = makeMesh('side_utility_box', makeRecessedPanel(0.055 * S, 0.34 * S, 0.28 * S, 0.022 * S, 0.022 * S, 0.006 * S, { upAxis: '+x' }), matTrim);
    mountOnBounds(sideUtilityBox, wallRMesh, '+x', 0.008 * S, [0, 0.08 * S, -0.06 * S], animGroup);
    const sideGrab = makeStrutBetween('side_grab_handle',
        [L.alcoveW * 0.5 + 0.026 * S, L.baseH + 0.22 * S, 0.28 * S],
        [L.alcoveW * 0.5 + 0.026 * S, L.baseH + 0.62 * S, 0.28 * S],
        0.013 * S, matAccentMetal, { parent: animGroup, embed: 0.008 * S });
    for (const sy of [L.baseH + 0.22 * S, L.baseH + 0.62 * S]) {
        makeStrutBetween(`side_grab_mount_${sy > L.baseH + 0.4 * S ? 't' : 'b'}`,
            [L.alcoveW * 0.5 - 0.01 * S, sy, 0.28 * S],
            [L.alcoveW * 0.5 + 0.026 * S, sy, 0.28 * S],
            0.011 * S, matTrim, { parent: animGroup, embed: 0.006 * S });
    }
    void sideGrab;

    // 5. Ergonomic Sleeping Berth Interior (Mattress, Pillow, Folded Duvet, Lamp, Telemetry Panel, Shelf)
    const mattress = markNamedPart(makeMesh('berth_mattress', makeRoundedBox(L.innerW - 0.04 * S, L.mattressH, L.innerD - 0.04 * S, 0.042 * S, 3, 2.2), matFabric));
    mattress.position.set(0, L.baseH + L.mattressH * 0.5 - 0.006 * S, 0.02 * S);
    animGroup.add(mattress);

    const blanketW = L.innerW * 0.58;
    const blanket = markNamedPart(makeMesh('berth_blanket', makeRoundedBox(blanketW, 0.052 * S, L.innerD - 0.02 * S, 0.022 * S, 3, 2.15), matBlanket));
    blanket.position.set(L.innerW * 0.18, L.mattressTopY + 0.016 * S, 0.025 * S);
    blanket.rotation.y = -0.025;
    animGroup.add(blanket);

    const blanketCuff = makeMesh('berth_blanket_cuff', makeRoundedBox(0.16 * S, 0.058 * S, L.innerD - 0.01 * S, 0.024 * S, 2, 2.15), matPillow);
    blanketCuff.position.set(L.innerW * 0.18 - blanketW * 0.5 + 0.06 * S, L.mattressTopY + 0.022 * S, 0.025 * S);
    blanketCuff.rotation.y = -0.025;
    animGroup.add(blanketCuff);

    const pillow = markNamedPart(makeMesh('berth_pillow', makeRoundedBox(0.36 * S, 0.115 * S, 0.56 * S, 0.048 * S, 3, 2.1), matPillow));
    pillow.position.set(-L.innerW * 0.34, L.mattressTopY + 0.048 * S, -0.04 * S);
    pillow.rotation.set(0.04, 0.07, -0.14);
    animGroup.add(pillow);

    // Headboard Reading Lamp & Environmental Control Panel (Left -X Interior Wall)
    const headWallInnerX = -L.innerW * 0.5;
    const lampBase = makeMesh('reading_lamp_mount', makeRoundedBox(0.028 * S, 0.09 * S, 0.09 * S, 0.008 * S, 1, 2.5), matTrim);
    lampBase.position.set(headWallInnerX + 0.014 * S, L.baseH + 0.72 * S, -0.14 * S);
    const lampShadeGeo = makeLatheProfile([[0, 0.08 * S], [0.022 * S, 0.08 * S], [0.048 * S, 0], [0, 0]], 10);
    const lampShade = makeMesh('reading_lamp_shade', lampShadeGeo, matMetal);
    lampShade.position.set(headWallInnerX + 0.085 * S, L.baseH + 0.68 * S, -0.14 * S);
    lampShade.rotation.z = 0.42;
    const lampLens = makeMesh('reading_lamp_lens', new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
    lampLens.position.set(headWallInnerX + 0.095 * S, L.baseH + 0.675 * S, -0.14 * S);
    animGroup.add(lampBase, lampShade, lampLens);
    lampShadeGeo.dispose();
    makeStrutBetween('reading_lamp_arm',
        [headWallInnerX + 0.016 * S, L.baseH + 0.72 * S, -0.14 * S],
        [headWallInnerX + 0.075 * S, L.baseH + 0.73 * S, -0.14 * S],
        0.009 * S, matMetal, { parent: animGroup, embed: 0.006 * S });

    const panelFrame = markNamedPart(makeMesh('berth_control_panel', makeRoundedBox(0.026 * S, 0.19 * S, 0.21 * S, 0.008 * S, 1, 2.5), matTrim));
    panelFrame.position.set(headWallInnerX + 0.022 * S, L.baseH + 0.46 * S, 0.10 * S);
    animGroup.add(panelFrame);
    mountSurfaceDecal('berth_panel_screen', panelFrame, matPanelDecal, [0.165 * S, 0.15 * S], {
        face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Footboard Personal Shelf & Crew Datapad (Right +X Interior Wall)
    const footWallInnerX = L.innerW * 0.5;
    const footShelf = markNamedPart(makeMesh('berth_foot_shelf', makeRoundedBox(0.24 * S, 0.026 * S, 0.48 * S, 0.008 * S, 2, 2.5), matWood));
    footShelf.position.set(footWallInnerX - 0.12 * S, L.shelfY, -0.04 * S);
    const shelfLip = makeMesh('berth_shelf_lip', makeRoundedBox(0.016 * S, 0.036 * S, 0.46 * S, 0.004 * S, 1, 2.5), matMetal);
    shelfLip.position.set(footWallInnerX - 0.232 * S, L.shelfY + 0.016 * S, -0.04 * S);
    const crewPad = makeMesh('berth_crew_datapad', makeRoundedBox(0.14 * S, 0.016 * S, 0.20 * S, 0.006 * S, 1, 2.5), matTrim);
    crewPad.position.set(footWallInnerX - 0.12 * S, L.shelfY + 0.020 * S, -0.08 * S);
    crewPad.rotation.y = 0.16;
    const crewMugGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.038 * S, 0.088 * S], [0.032 * S, 0.088 * S], [0.028 * S, 0.012 * S], [0, 0.012 * S]], 10);
    const crewMug = makeMesh('berth_crew_mug', crewMugGeo, matAccentMetal);
    crewMug.position.set(footWallInnerX - 0.11 * S, L.shelfY + 0.013 * S, 0.11 * S);
    animGroup.add(footShelf, shelfLip, crewPad, crewMug);
    crewMugGeo.dispose();

    // 6. Front Guide Tracks & Sliding Privacy Shutter (prismatic_slide along +X)
    const trackZ = L.alcoveD * 0.5 - 0.032 * S;
    const trackBot = makeMesh('shutter_track_bot', makeRoundedBox(L.innerW + 0.02 * S, 0.024 * S, 0.046 * S, 0.005 * S, 1, 2.6), matMetal);
    trackBot.position.set(0, L.baseH + 0.012 * S, trackZ);
    const trackTop = makeMesh('shutter_track_top', makeRoundedBox(L.innerW + 0.02 * S, 0.028 * S, 0.046 * S, 0.005 * S, 1, 2.6), matMetal);
    trackTop.position.set(0, L.baseH + L.cavityH - 0.014 * S, trackZ);
    animGroup.add(trackBot, trackTop);

    const shutterBaseX = -L.innerW * 0.5 + L.shutterW * 0.5 + 0.015 * S;
    const shutterPivot = markNamedPart(mountPivotAtLocal('shutter_pivot', animGroup, [shutterBaseX, L.baseH + L.cavityH * 0.5, trackZ], {
        role: 'sliding_door', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, L.shutterStroke] }, defaultOpenRatio: openAmount
    }));
    const shutterOff = makeOffsetGroup(shutterPivot, 'shutter_slide_offset', { pos: [openAmount * L.shutterStroke, 0, 0] });

    const shutterBody = markNamedPart(makeMesh('privacy_shutter_panel', makeRecessedPanel(L.shutterW, L.shutterH, L.shutterThick, 0.055 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' }), matShell));
    const shutterWindow = makeMesh('privacy_shutter_window', makeRoundedBox(L.shutterW * 0.58, L.shutterH * 0.30, 0.012 * S, 0.006 * S, 1, 2.5), matGlass, false);
    shutterWindow.position.set(0, L.shutterH * 0.18, 0.002 * S);
    const shutterWindowFrame = makeMesh('privacy_shutter_win_frame', makeRecessedPanel(L.shutterW * 0.64, L.shutterH * 0.35, 0.022 * S, 0.026 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }), matTrim);
    shutterWindowFrame.position.set(0, L.shutterH * 0.18, 0.012 * S);
    shutterOff.add(shutterBody, shutterWindow, shutterWindowFrame);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`shutter_slat_${i + 1}`, makeRoundedBox(L.shutterW * 0.66, 0.026 * S, 0.016 * S, 0.004 * S, 1, 2.5), matTrim);
        slat.position.set(0, -L.shutterH * 0.32 + i * 0.072 * S, 0.014 * S);
        shutterOff.add(slat);
    }

    makeStrutBetween('shutter_grab_bar',
        [-L.shutterW * 0.39, -0.14 * S, 0.036 * S],
        [-L.shutterW * 0.39, 0.14 * S, 0.036 * S],
        0.012 * S, matMetal, { parent: shutterOff, embed: 0.006 * S });
    for (const hy of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(`shutter_grab_post_${hy > 0 ? 't' : 'b'}`,
            [-L.shutterW * 0.39, hy, 0.010 * S],
            [-L.shutterW * 0.39, hy, 0.036 * S],
            0.010 * S, matTrim, { parent: shutterOff, embed: 0.005 * S });
    }

    const shutterBadge = makeMesh('shutter_badge_plate', makeRoundedBox(0.20 * S, 0.088 * S, 0.012 * S, 0.004 * S, 1, 2.5), matTrim);
    mountOnBounds(shutterBadge, shutterBody, '+z', 0.002 * S, [0, L.shutterH * 0.41, 0], shutterOff);
    mountSurfaceDecal('shutter_badge_decal', shutterBadge, matBadgeDecal, [0.18 * S, 0.074 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: shutterOff
    });

    // 7. Optional Overhead Crew Stowage Locker (Structure Knob + Top-Hinged Lid)
    if (hasUpperLocker) {
        const lockerW = L.alcoveW - 0.06 * S;
        const lockerD = L.alcoveD - 0.08 * S;
        const lockerCenterY = L.roofTopY + L.lockerH * 0.5 - 0.008 * S;
        const lockerBody = markNamedPart(makeMesh('upper_locker_body', makeRecessedPanel(lockerW, L.lockerH, lockerD, 0.045 * S, lockerD * 0.72, 0.012 * S, { upAxis: '+z' }), matShell));
        lockerBody.position.set(0, lockerCenterY, -0.02 * S);
        animGroup.add(lockerBody);

        const lockerDiv = makeMesh('upper_locker_divider', makeRoundedBox(0.032 * S, L.lockerH - 0.08 * S, lockerD * 0.68, 0.006 * S, 1, 2.5), matTrim);
        lockerDiv.position.set(0, lockerCenterY, -0.02 * S);
        const stowBox = makeMesh('upper_locker_stow_box', makeRoundedBox(lockerW * 0.28, 0.16 * S, lockerD * 0.46, 0.016 * S, 2, 2.4), matAccentMetal);
        stowBox.position.set(-lockerW * 0.24, lockerCenterY - 0.06 * S, -0.04 * S);
        animGroup.add(lockerDiv, stowBox);

        const lidHingeY = L.roofTopY + L.lockerH - 0.032 * S;
        const lidHingeZ = -0.02 * S + lockerD * 0.5 + 0.006 * S;
        const lidPivot = markNamedPart(mountPivotAtLocal('locker_lid_pivot', animGroup, [0, lidHingeY, lidHingeZ], {
            role: 'hinged_hatch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount * 0.7
        }));
        const lidOff = makeOffsetGroup(lidPivot, 'locker_lid_offset', { rot: [-openAmount * 0.85, 0, 0] });
        const lidH = L.lockerH - 0.055 * S;
        const lidPanel = markNamedPart(makeMesh('upper_locker_lid', bakeConvexEdgeHighlight(makeRoundedBox(lockerW - 0.05 * S, lidH, 0.030 * S, 0.010 * S, 2, L.smooth)), matShell));
        lidPanel.position.set(0, -lidH * 0.5, 0.010 * S);
        const lidHandle = makeMesh('upper_locker_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matMetal);
        lidHandle.position.set(0, -lidH + 0.045 * S, 0.028 * S);
        const lidLed = makeMesh('upper_locker_led', makeRoundedBox(0.14 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
        lidLed.position.set(lockerW * 0.34, -0.045 * S, 0.024 * S);
        lidOff.add(lidPanel, lidHandle, lidLed);

        // Top-Down HVAC Vent Cowl on Locker Roof
        const ventCowl = makeMesh('upper_locker_vent_cowl', makeRecessedPanel(lockerW * 0.46, 0.042 * S, lockerD * 0.46, 0.03 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
        ventCowl.position.set(0, L.totalTopY + 0.014 * S, -0.04 * S);
        animGroup.add(ventCowl);
    }

    // 8. Corner Chunky Hardware Bolts (Vinyl Chibi 1.5x Hardware Detail)
    const boltGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.014 * S], [0.010 * S, 0.018 * S], [0, 0.018 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sy of [L.baseH + 0.08 * S, L.baseH + L.cavityH - 0.06 * S]) {
            const bolt = makeMesh(`front_bolt_${sx < 0 ? 'l' : 'r'}_${sy > L.baseH + 0.5 * S ? 't' : 'b'}`, boltGeo, matMetal);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(sx * (L.alcoveW * 0.5 - L.wallThick * 0.5), sy, L.alcoveD * 0.5 - 0.004 * S);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 9. Standard Sockets & Physics Collider
    addSocket('seat_point', animGroup, [0, L.mattressTopY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [footWallInnerX - 0.12 * S, L.shelfY + 0.014 * S, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerLOff || animGroup, [0, -0.02 * S, -L.drawerD * 0.36], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.totalTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_alcove_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}