// Asset: crew_bunk_alcove | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'crew_bunk_alcove',
    name: 'Crew Bunk Alcove',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sleeping_bunk', 'openable_drawer', 'sliding_shutter', 'surface_placement'],
    sceneTags: ['bunk', 'alcove', 'bed', 'crew', 'cabin', 'furniture', 'interior', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_slate', options: ['orbital_slate', 'deep_sub_navy', 'warm_cabin_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.05, min: 1.85, max: 2.25, step: 0.10 },
        bunkTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Double Bunk', values: { colorway: 'orbital_slate', accentColor: '', widthSpan: 2.05, bunkTiers: 2, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single Cabin', values: { colorway: 'warm_cabin_oak', accentColor: '', widthSpan: 1.85, bunkTiers: 1, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Sub Bunk', values: { colorway: 'deep_sub_navy', accentColor: '', widthSpan: 2.25, bunkTiers: 2, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Watch Berth', values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', widthSpan: 2.15, bunkTiers: 2, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Single Deluxe Alcove', values: { colorway: 'warm_cabin_oak', accentColor: '#00E5FF', widthSpan: 2.05, bunkTiers: 1, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crew_locker_bay', 'mess_hall_table', 'captain_ready_desk', 'medbay_cryo_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_slate', 'deep_sub_navy', 'warm_cabin_oak'], 'orbital_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.85, 2.25, 2.05);
    const bunkTiers = clampInt(options.bunkTiers, 1, 2, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, bunkTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_slate: { shell: '#D8DFE6', frame: '#434C58', metal: '#B8C4D0', mattress: '#EEF3F7', blanket: '#2F6FD6', pad: '#5B6777', glow: '#FF9E2C', ui: '#00E5FF' },
        deep_sub_navy: { shell: '#4F637A', frame: '#293442', metal: '#D4A24C', mattress: '#E8E4D9', blanket: '#C93B4B', pad: '#364556', glow: '#FF9E2C', ui: '#4AF2C5' },
        warm_cabin_oak: { shell: '#A57449', frame: '#5E3D22', metal: '#D4A24C', mattress: '#FFF6E5', blanket: '#3B8C5A', pad: '#755033', glow: '#FFB84D', ui: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_slate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const uiHex = resolveHex(accentColor, pal.ui);

    const alcoveW = widthSpan * S;
    const alcoveD = 1.02 * S;
    const wallT = 0.085 * S;
    const backT = 0.08 * S;
    const plinthH = 0.34 * S;
    const deckT = 0.05 * S;
    const tierClearH = 0.86 * S;
    const roofT = 0.085 * S;
    const lockerH = 0.36 * S;
    const innerW = alcoveW - wallT * 2;
    const innerD = alcoveD - backT;
    const totalH = bunkTiers === 2
        ? plinthH + deckT + tierClearH * 2 + deckT + roofT
        : plinthH + deckT + tierClearH + lockerH + roofT;
    const lowerDeckTopY = plinthH + deckT;
    const mattressH = 0.115 * S;
    const lowerSeatY = lowerDeckTopY + mattressH;
    const upperDeckTopY = lowerDeckTopY + tierClearH + deckT;
    const drawerW = innerW * 0.455;
    const drawerH = plinthH - 0.085 * S;
    const drawerD = innerD - 0.08 * S;
    const drawerStroke = 0.40 * S;
    const shutterW = innerW * 0.44;
    const shutterH = tierClearH - 0.06 * S;
    const shutterStroke = innerW * 0.48;

    const L = strictLayout({
        S, bunkTiers, alcoveW, alcoveD, wallT, backT, plinthH, deckT, tierClearH, roofT, lockerH,
        innerW, innerD, totalH, lowerDeckTopY, mattressH, lowerSeatY, upperDeckTopY,
        drawerW, drawerH, drawerD, drawerStroke, shutterW, shutterH, shutterStroke,
        rRail: 0.018 * S, rRung: 0.013 * S, rRivet: 0.011 * S, rLamp: 0.026 * S
    });

    const isWood = colorway === 'warm_cabin_oak';
    const sm = clamp(roleProfile.smoothness, 2.25, 2.6, 2.45);
    const matShell = makeMat('mat_bunk_shell', isWood ? 'wood_natural' : 'primary_surface', {
        color: pal.shell, roughness: isWood ? 0.68 : 0.44, metalness: isWood ? 0.03 : 0.12,
        microKind: isWood ? 'wood' : 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_bunk_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.50, metalness: 0.28, hdrMetalness: 0.55, weathering: 'subtle'
    });
    const matMetal = makeMat('mat_bunk_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMattress = makeMat('mat_bunk_mattress', 'cloth_accent', {
        color: pal.mattress, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBlanket = makeMat('mat_bunk_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPad = makeMat('mat_bunk_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matRubber = makeMat('mat_bunk_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_bunk_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_bunk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bunk_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#232A34';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(24, 24, 18, h - 48);
        ctx.fillStyle = '#EEF3F7';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('BERTH 04-A', 62, 74, w - 84);
        ctx.fillStyle = '#9FB0C4';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('CREW QUARTERS · DECK 2', 62, 114, w - 84);
    }, { width: 512, height: 144, roughness: 0.32, metalness: 0.35, transparent: false });

    const matConsoleDecal = makeCanvasDecal('mat_bunk_console', (ctx, w, h) => {
        ctx.fillStyle = '#121B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = uiHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = uiHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('ENV · 21.5C', 28, 56, w - 56);
        ctx.fillStyle = '#A8E6CF';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('O2 99%  |  QUIET', 28, 100, w - 56);
        ctx.fillStyle = '#273848';
        ctx.fillRect(28, 126, w - 56, 26);
        ctx.fillStyle = uiHex;
        ctx.fillRect(28, 126, (w - 56) * 0.72, 26);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('WAKE 06:30', 28, 198, w - 56);
    }, {
        width: 512, height: 240, roughness: 0.14, metalness: 0.10, transparent: false,
        emissive: uiHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: uiHex, dayEmissiveIntensity: 0.25,
        nightEmissive: uiHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
        const g = rHex(applied.accentColor, p.glow);
        const u = rHex(applied.accentColor, p.ui);
        if (matByName.mat_bunk_shell) matByName.mat_bunk_shell.color.set(p.shell);
        if (matByName.mat_bunk_frame) matByName.mat_bunk_frame.color.set(p.frame);
        if (matByName.mat_bunk_metal) matByName.mat_bunk_metal.color.set(p.metal);
        if (matByName.mat_bunk_mattress) matByName.mat_bunk_mattress.color.set(p.mattress);
        if (matByName.mat_bunk_blanket) matByName.mat_bunk_blanket.color.set(p.blanket);
        if (matByName.mat_bunk_pad) matByName.mat_bunk_pad.color.set(p.pad);
        if (matByName.mat_bunk_glow) {
            matByName.mat_bunk_glow.color.set(g);
            setDayEmissive(matByName.mat_bunk_glow, g, 0.22);
            setNightEmissive(matByName.mat_bunk_glow, g, 1.55);
        }
        if (matByName.mat_bunk_console) {
            setDayEmissive(matByName.mat_bunk_console, u, 0.25);
            setNightEmissive(matByName.mat_bunk_console, u, 0.95);
        }
    });

    // ---- 1. Primary Bulkhead Shell & Continuous Plinth Base ----
    const toeKick = markNamedPart(makeMesh('alcove_toe_kick', makeRoundedBox(L.alcoveW - 0.06 * S, 0.055 * S, L.alcoveD - 0.06 * S, 0.012 * S, 2, sm), matRubber));
    toeKick.position.set(0, 0.0275 * S, 0);
    animGroup.add(toeKick);

    const plinthCarcass = markNamedPart(makeMesh('alcove_plinth_carcass', makeRecessedPanel(L.alcoveW - 0.012 * S, L.plinthH - 0.04 * S, L.alcoveD - 0.012 * S, 0.045 * S, L.innerD - 0.04 * S, 0.010 * S, { upAxis: '+z' }), matFrame));
    plinthCarcass.position.set(0, 0.04 * S + (L.plinthH - 0.04 * S) * 0.5, 0);
    animGroup.add(plinthCarcass);

    const plinthCenterDiv = makeMesh('alcove_plinth_divider', makeRoundedBox(0.036 * S, L.plinthH - 0.07 * S, L.innerD - 0.04 * S, 0.006 * S, 1, 2.5), matFrame);
    plinthCenterDiv.position.set(0, 0.045 * S + (L.plinthH - 0.07 * S) * 0.5, 0.02 * S);
    animGroup.add(plinthCenterDiv);

    const lowerDeck = markNamedPart(makeMesh('bunk_deck_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW, L.deckT, L.alcoveD, 0.014 * S, 2, sm)), matShell));
    lowerDeck.position.set(0, L.plinthH + L.deckT * 0.5, 0);
    animGroup.add(lowerDeck);

    const wallH = L.totalH - L.plinthH - L.roofT + 0.02 * S;
    const wallCenterY = L.plinthH + wallH * 0.5 - 0.01 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideWall = markNamedPart(makeMesh(`alcove_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, wallH, L.alcoveD, 0.018 * S, 2, sm)), matShell));
        sideWall.position.set(sgn * (L.alcoveW * 0.5 - L.wallT * 0.5), wallCenterY, 0);
        const sideTrim = makeMesh(`alcove_side_trim_${tag}`, makeRecessedPanel(0.022 * S, wallH - 0.16 * S, L.alcoveD - 0.18 * S, 0.04 * S, 0.012 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        sideTrim.position.set(sgn * (L.alcoveW * 0.5 + 0.008 * S), wallCenterY, 0);
        const grabBar = makeStrutBetween(`alcove_grab_${tag}`, [sgn * (L.alcoveW * 0.5 - L.wallT * 0.5), L.lowerDeckTopY + 0.24 * S, L.alcoveD * 0.5 + 0.028 * S], [sgn * (L.alcoveW * 0.5 - L.wallT * 0.5), L.lowerDeckTopY + 0.58 * S, L.alcoveD * 0.5 + 0.028 * S], 0.011 * S, matMetal, { parent: animGroup });
        makeStrutBetween(`alcove_grab_top_${tag}`, [sgn * (L.alcoveW * 0.5 - L.wallT * 0.5), L.lowerDeckTopY + 0.58 * S, L.alcoveD * 0.5 - 0.01 * S], [sgn * (L.alcoveW * 0.5 - L.wallT * 0.5), L.lowerDeckTopY + 0.58 * S, L.alcoveD * 0.5 + 0.028 * S], 0.009 * S, matMetal, { parent: animGroup });
        makeStrutBetween(`alcove_grab_bot_${tag}`, [sgn * (L.alcoveW * 0.5 - L.wallT * 0.5), L.lowerDeckTopY + 0.24 * S, L.alcoveD * 0.5 - 0.01 * S], [sgn * (L.alcoveW * 0.5 - L.wallT * 0.5), L.lowerDeckTopY + 0.24 * S, L.alcoveD * 0.5 + 0.028 * S], 0.009 * S, matMetal, { parent: animGroup });
        animGroup.add(sideWall, sideTrim);
    }

    // Rear bulkhead wall with rich BACK 3/4 architectural detail
    const backWall = markNamedPart(makeMesh('alcove_back_wall', makeRecessedPanel(L.innerW + 0.03 * S, wallH, L.backT, 0.065 * S, 0.032 * S, 0.010 * S, { upAxis: '-z' }), matShell));
    backWall.position.set(0, wallCenterY, -L.alcoveD * 0.5 + L.backT * 0.5);
    animGroup.add(backWall);

    const rearServiceBox = makeMesh('alcove_rear_service_bay', makeRecessedPanel(L.innerW * 0.42, 0.34 * S, 0.048 * S, 0.025 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' }), matFrame);
    rearServiceBox.position.set(-L.innerW * 0.18, L.plinthH + 0.52 * S, -L.alcoveD * 0.5 - 0.020 * S);
    animGroup.add(rearServiceBox);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`alcove_rear_louver_${i}`, makeRoundedBox(L.innerW * 0.26, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.5), matMetal);
        louver.position.set(L.innerW * 0.24, L.plinthH + (0.36 + i * 0.055) * S, -L.alcoveD * 0.5 - 0.012 * S);
        louver.rotation.x = 0.25;
        animGroup.add(louver);
    }
    makeStrutBetween('alcove_rear_conduit_a', [L.innerW * 0.06, 0.12 * S, -L.alcoveD * 0.5 - 0.026 * S], [L.innerW * 0.06, L.totalH - 0.14 * S, -L.alcoveD * 0.5 - 0.026 * S], 0.016 * S, matMetal, { parent: animGroup });
    makeStrutBetween('alcove_rear_conduit_b', [L.innerW * 0.12, 0.12 * S, -L.alcoveD * 0.5 - 0.024 * S], [L.innerW * 0.12, L.totalH - 0.14 * S, -L.alcoveD * 0.5 - 0.024 * S], 0.012 * S, matFrame, { parent: animGroup });

    // Top bulkhead crown & TOP-DOWN detail
    const roofCap = markNamedPart(makeMesh('alcove_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.024 * S, L.roofT, L.alcoveD + 0.024 * S, 0.018 * S, 2, sm)), matShell));
    roofCap.position.set(0, L.totalH - L.roofT * 0.5, 0);
    animGroup.add(roofCap);

    const roofVent = makeMesh('alcove_roof_vent_unit', makeRecessedPanel(L.innerW * 0.44, 0.048 * S, L.alcoveD * 0.52, 0.032 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' }), matFrame);
    roofVent.position.set(-L.innerW * 0.16, L.totalH + 0.022 * S, -0.04 * S);
    const hatchGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.14 * S, 0.024 * S], [0.11 * S, 0.036 * S], [0, 0.036 * S]], 12);
    const roofHatch = makeMesh('alcove_roof_hatch', hatchGeo, matMetal);
    roofHatch.position.set(L.innerW * 0.25, L.totalH - 0.004 * S, -0.04 * S);
    hatchGeo.dispose();
    animGroup.add(roofVent, roofHatch);

    for (const sz of [-1, 1]) {
        makeStrutBetween(`alcove_roof_rail_${sz > 0 ? 'f' : 'b'}`, [-L.alcoveW * 0.44, L.totalH + 0.032 * S, sz * (L.alcoveD * 0.40)], [L.alcoveW * 0.44, L.totalH + 0.032 * S, sz * (L.alcoveD * 0.40)], 0.011 * S, matMetal, { parent: animGroup });
    }

    // Front fascia nameplate plaque via mountOnBounds + mountSurfaceDecal
    const plaqueFrame = markNamedPart(makeMesh('alcove_nameplate_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.072 * S, 0.018 * S, 0.006 * S, 1, 2.5)), matFrame));
    mountOnBounds(plaqueFrame, roofCap, '+z', 0.002 * S, [-L.alcoveW * 0.26, 0, 0], animGroup);
    mountSurfaceDecal('alcove_nameplate_decal', plaqueFrame, matPlaqueDecal, [0.34 * S, 0.056 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // ---- 2. Helper to Sculpt Cozy Crew Bedding & Lighting per Tier ----
    const lampShadeGeo = makeLatheProfile([[0, 0.055 * S], [0.026 * S, 0.055 * S], [0.048 * S, 0], [0.038 * S, 0], [0.018 * S, 0.046 * S], [0, 0.046 * S]], 10);
    const buildBunkTier = (tierIdx, deckTopY) => {
        const suffix = tierIdx === 0 ? 'lower' : 'upper';
        const matW = L.innerW - 0.05 * S;
        const matD = L.innerD - 0.06 * S;
        const matZ = 0.025 * S;

        const mattress = markNamedPart(makeMesh(`bunk_mattress_${suffix}`, makeRoundedBox(matW, L.mattressH, matD, 0.044 * S, 3, 2.2), matMattress));
        mattress.position.set(0, deckTopY + L.mattressH * 0.5 - 0.006 * S, matZ);
        animGroup.add(mattress);

        const pillow = makeMesh(`bunk_pillow_${suffix}`, makeRoundedBox(0.36 * S, 0.095 * S, matD * 0.62, 0.042 * S, 3, 2.15), matMattress);
        pillow.position.set(matW * 0.5 - 0.24 * S, deckTopY + L.mattressH + 0.034 * S, matZ - 0.02 * S);
        pillow.rotation.set(0, (rand() - 0.5) * 0.08, -0.14);
        animGroup.add(pillow);

        const blanket = markNamedPart(makeMesh(`bunk_blanket_${suffix}`, makeRoundedBox(matW * 0.56, 0.046 * S, matD + 0.018 * S, 0.020 * S, 2, 2.2), matBlanket));
        blanket.position.set(-matW * 0.20, deckTopY + L.mattressH + 0.012 * S, matZ + 0.004 * S);
        const blanketFold = makeMesh(`bunk_blanket_fold_${suffix}`, makeRoundedBox(0.14 * S, 0.052 * S, matD + 0.026 * S, 0.022 * S, 2, 2.2), matMattress);
        blanketFold.position.set(matW * 0.06, deckTopY + L.mattressH + 0.016 * S, matZ + 0.006 * S);
        blanketFold.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(blanket, blanketFold);

        const bolster = makeMesh(`bunk_bolster_${suffix}`, makeRoundedBox(0.055 * S, 0.24 * S, matD * 0.78, 0.024 * S, 2, 2.2), matPad);
        bolster.position.set(L.innerW * 0.5 - 0.028 * S, deckTopY + L.mattressH + 0.15 * S, matZ);
        animGroup.add(bolster);

        // Interior head-end bedside shelf & reading sconce
        const shelf = makeMesh(`bunk_shelf_${suffix}`, makeRoundedBox(0.32 * S, 0.024 * S, 0.14 * S, 0.006 * S, 1, 2.5), matFrame);
        shelf.position.set(L.innerW * 0.5 - 0.22 * S, deckTopY + 0.34 * S, -L.alcoveD * 0.5 + L.backT + 0.068 * S);
        animGroup.add(shelf);

        const lampX = L.innerW * 0.5 - 0.18 * S;
        const lampY = deckTopY + 0.62 * S;
        const lampZ = -L.alcoveD * 0.5 + L.backT + 0.05 * S;
        const lampMount = makeMesh(`bunk_lamp_mount_${suffix}`, makeRoundedBox(0.06 * S, 0.08 * S, 0.03 * S, 0.008 * S, 1, 2.5), matFrame);
        lampMount.position.set(lampX, lampY, lampZ - 0.03 * S);
        const lampShade = makeMesh(`bunk_lamp_shade_${suffix}`, lampShadeGeo, matMetal);
        lampShade.position.set(lampX - 0.02 * S, lampY - 0.02 * S, lampZ + 0.04 * S);
        lampShade.rotation.set(0.38, 0, 0.28);
        const lampBulb = makeMesh(`bunk_lamp_bulb_${suffix}`, new THREE.SphereGeometry(L.rLamp, 8, 6), matGlow, false);
        lampBulb.position.set(lampX - 0.025 * S, lampY - 0.015 * S, lampZ + 0.046 * S);
        animGroup.add(lampMount, lampShade, lampBulb);

        // Environmental control console on rear inner wall
        const consoleFrame = makeMesh(`bunk_console_${suffix}`, makeRoundedBox(0.26 * S, 0.14 * S, 0.026 * S, 0.008 * S, 1, 2.5), matFrame);
        consoleFrame.position.set(L.innerW * 0.5 - 0.44 * S, deckTopY + 0.52 * S, -L.alcoveD * 0.5 + L.backT + 0.012 * S);
        animGroup.add(consoleFrame);
        mountSurfaceDecal(`bunk_console_screen_${suffix}`, consoleFrame, matConsoleDecal, [0.22 * S, 0.105 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

        // Recessed accent light strip under upper ceiling of each berth
        const stripLight = makeMesh(`bunk_strip_light_${suffix}`, makeRoundedBox(L.innerW * 0.48, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5), matGlow, false);
        stripLight.position.set(0, deckTopY + L.tierClearH - 0.012 * S, -L.alcoveD * 0.5 + L.backT + 0.06 * S);
        animGroup.add(stripLight);
    };

    buildBunkTier(0, L.lowerDeckTopY);

    // ---- 3. Structure Knob: Double-Decker Upper Bunk & Ladder vs Single Deluxe Overhead Locker ----
    let lidOffset = null;
    if (bunkTiers === 2) {
        const upperDeck = markNamedPart(makeMesh('bunk_deck_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.02 * S, L.deckT, L.alcoveD - 0.02 * S, 0.014 * S, 2, sm)), matShell));
        upperDeck.position.set(0, L.upperDeckTopY - L.deckT * 0.5, 0);
        animGroup.add(upperDeck);

        buildBunkTier(1, L.upperDeckTopY);

        // Upper safety guard rail on +Z left/center span (leaves ladder entry clear on -X)
        const railY = L.upperDeckTopY + 0.25 * S;
        const railZ = L.alcoveD * 0.5 - 0.032 * S;
        const railX0 = L.innerW * 0.5 - 0.02 * S;
        const railX1 = -L.innerW * 0.12;
        makeStrutBetween('upper_guard_rail_top', [railX0, railY, railZ], [railX1, railY, railZ], L.rRail, matMetal, { parent: animGroup, embed: 0.016 * S });
        makeStrutBetween('upper_guard_rail_mid', [railX0, railY - 0.11 * S, railZ], [railX1, railY - 0.11 * S, railZ], L.rRung, matMetal, { parent: animGroup, embed: 0.016 * S });
        for (const px of [railX0 - 0.06 * S, (railX0 + railX1) * 0.5, railX1 + 0.02 * S]) {
            makeStrutBetween(`upper_guard_post_${px.toFixed(2)}`, [px, L.upperDeckTopY - 0.015 * S, railZ], [px, railY + 0.008 * S, railZ], L.rRung, matFrame, { parent: animGroup });
        }

        // Asymmetric climb ladder on right-front (-X) embedded cleanly into plinth & upper deck
        const ladX1 = -L.innerW * 0.5 + 0.09 * S;
        const ladX2 = ladX1 + 0.36 * S;
        const ladZ = L.alcoveD * 0.5 + 0.038 * S;
        const ladTopY = L.upperDeckTopY + 0.18 * S;
        const ladBotY = 0.03 * S;
        makeStrutBetween('ladder_stile_outer', [ladX1, ladBotY, ladZ], [ladX1, ladTopY, ladZ], L.rRail, matMetal, { parent: animGroup });
        makeStrutBetween('ladder_stile_inner', [ladX2, ladBotY, ladZ], [ladX2, ladTopY, ladZ], L.rRail, matMetal, { parent: animGroup });
        for (const sx of [ladX1, ladX2]) {
            makeStrutBetween(`ladder_mount_top_${sx.toFixed(2)}`, [sx, ladTopY - 0.02 * S, ladZ], [sx, ladTopY - 0.02 * S, L.alcoveD * 0.5 - 0.03 * S], L.rRung, matFrame, { parent: animGroup });
            makeStrutBetween(`ladder_mount_bot_${sx.toFixed(2)}`, [sx, 0.12 * S, ladZ], [sx, 0.12 * S, L.alcoveD * 0.5 - 0.03 * S], L.rRung, matFrame, { parent: animGroup });
        }
        for (let r = 0; r < 5; r++) {
            const ry = (0.34 + r * 0.30) * S;
            makeStrutBetween(`ladder_rung_${r}`, [ladX1, ry, ladZ], [ladX2, ry, ladZ], L.rRung, matFrame, { parent: animGroup, embed: 0.014 * S });
        }
    } else {
        // Single deluxe bunk: recessed overhead storage locker bay + upward-hinged lid_pivot
        const lockerY = L.lowerDeckTopY + L.tierClearH + L.lockerH * 0.5;
        const lockerBay = markNamedPart(makeMesh('overhead_locker_bay', makeRecessedPanel(L.innerW + 0.02 * S, L.lockerH, L.alcoveD - 0.02 * S, 0.035 * S, L.innerD * 0.72, 0.008 * S, { upAxis: '+z' }), matFrame));
        lockerBay.position.set(0, lockerY, 0);
        animGroup.add(lockerBay);

        const stowedCrate = makeMesh('overhead_stowed_crate', makeRoundedBox(0.38 * S, 0.18 * S, 0.32 * S, 0.018 * S, 2, 2.4), matBlanket);
        stowedCrate.position.set(-L.innerW * 0.20, lockerY - 0.05 * S, 0.06 * S);
        const stowedPack = makeMesh('overhead_stowed_pack', makeRoundedBox(0.28 * S, 0.16 * S, 0.24 * S, 0.032 * S, 2, 2.3), matPad);
        stowedPack.position.set(L.innerW * 0.18, lockerY - 0.06 * S, 0.08 * S);
        stowedPack.rotation.y = 0.18;
        animGroup.add(stowedCrate, stowedPack);

        const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, lockerY + L.lockerH * 0.5 - 0.018 * S, L.alcoveD * 0.5 - 0.012 * S], {
            role: 'overhead_locker_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
        }));
        lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (Math.PI * 0.46), 0, 0] });
        const lidPanel = markNamedPart(makeMesh('overhead_locker_door', bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.04 * S, L.lockerH - 0.036 * S, 0.028 * S, 0.010 * S, 2, sm)), matShell));
        lidPanel.position.set(0, -(L.lockerH - 0.036 * S) * 0.5, 0.014 * S);
        const lidHandle = makeMesh('overhead_locker_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5)), matMetal);
        lidHandle.position.set(0, -(L.lockerH - 0.08 * S), 0.036 * S);
        lidOffset.add(lidPanel, lidHandle);
    }
    lampShadeGeo.dispose();

    // ---- 4. Articulated Under-Bunk Sliding Footlocker Drawers (prismatic_slide) ----
    const drawerCenterY = 0.045 * S + L.drawerH * 0.5 + 0.006 * S;
    const drawerFrontZ = L.alcoveD * 0.5 - 0.018 * S;

    const drawerLPivot = markNamedPart(mountPivotAtLocal('drawer_l_pivot', animGroup, [L.innerW * 0.25, drawerCenterY, drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerLOff = makeOffsetGroup(drawerLPivot, 'drawer_l_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerLBox = markNamedPart(makeMesh('drawer_l_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matFrame));
    drawerLBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerLFront = makeMesh('drawer_l_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, sm)), matShell);
    drawerLFront.position.set(0, 0, 0.008 * S);
    const drawerLPull = makeMesh('drawer_l_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matMetal);
    drawerLPull.position.set(0, 0.02 * S, 0.028 * S);
    const crewKit = makeMesh('drawer_l_crew_kit', makeRoundedBox(L.drawerW * 0.52, L.drawerH * 0.56, L.drawerD * 0.48, 0.016 * S, 2, 2.3), matBlanket);
    crewKit.position.set(-0.04 * S, -0.01 * S, -L.drawerD * 0.42);
    crewKit.rotation.y = 0.08;
    drawerLOff.add(drawerLBox, drawerLFront, drawerLPull, crewKit);

    const drawerRPivot = markNamedPart(mountPivotAtLocal('drawer_r_pivot', animGroup, [-L.innerW * 0.25, drawerCenterY, drawerFrontZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount * 0.55
    }));
    const drawerROff = makeOffsetGroup(drawerRPivot, 'drawer_r_offset', { pos: [0, 0, openAmount * 0.55 * L.drawerStroke] });
    const drawerRBox = markNamedPart(makeMesh('drawer_r_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matFrame));
    drawerRBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerRFront = makeMesh('drawer_r_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, sm)), matShell);
    drawerRFront.position.set(0, 0, 0.008 * S);
    const drawerRPull = makeMesh('drawer_r_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matMetal);
    drawerRPull.position.set(0, 0.02 * S, 0.028 * S);
    drawerROff.add(drawerRBox, drawerRFront, drawerRPull);

    // ---- 5. Lower Bunk Sliding Privacy Shutter (prismatic_slide along X) ----
    const trackZ = L.alcoveD * 0.5 - 0.036 * S;
    const trackTop = makeMesh('shutter_track_top', makeRoundedBox(L.innerW, 0.024 * S, 0.032 * S, 0.005 * S, 1, 2.5), matMetal);
    trackTop.position.set(0, L.lowerDeckTopY + L.tierClearH - 0.012 * S, trackZ);
    const trackBot = makeMesh('shutter_track_bot', makeRoundedBox(L.innerW, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.5), matMetal);
    trackBot.position.set(0, L.lowerDeckTopY + 0.009 * S, trackZ);
    animGroup.add(trackTop, trackBot);

    const shutterBaseX = -L.innerW * 0.5 + L.shutterW * 0.5 + 0.016 * S;
    const shutterPivot = markNamedPart(mountPivotAtLocal('shutter_slide_pivot', animGroup, [shutterBaseX, L.lowerDeckTopY + L.tierClearH * 0.5, trackZ], {
        role: 'privacy_shutter_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, L.shutterStroke] }, defaultOpenRatio: openAmount
    }));
    const shutterOff = makeOffsetGroup(shutterPivot, 'shutter_slide_offset', { pos: [openAmount * L.shutterStroke, 0, 0] });
    const shutterPanel = markNamedPart(makeMesh('privacy_shutter_panel', makeRecessedPanel(L.shutterW, L.shutterH, 0.026 * S, 0.038 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }), matFrame));
    const shutterGlass = makeMesh('privacy_shutter_window', makeRoundedBox(L.shutterW * 0.58, L.shutterH * 0.22, 0.012 * S, 0.004 * S, 1, 2.5), matGlass, false);
    shutterGlass.position.set(0, L.shutterH * 0.24, 0);
    const shutterGrip = makeMesh('privacy_shutter_handle', makeRoundedBox(0.024 * S, 0.18 * S, 0.032 * S, 0.006 * S, 1, 2.5), matMetal);
    shutterGrip.position.set(L.shutterW * 0.38, -0.04 * S, 0.014 * S);
    shutterOff.add(shutterPanel, shutterGlass, shutterGrip);

    // ---- 6. Tertiary Corner Rivets ----
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.014 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const ry of [L.plinthH + 0.025 * S, L.totalH - L.roofT * 0.5]) {
            const riv = makeMesh(`alcove_rivet_${sx > 0 ? 'l' : 'r'}_${ry.toFixed(2)}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.alcoveW * 0.5 - L.wallT * 0.5), ry, L.alcoveD * 0.5 + 0.004 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.lowerSeatY, 0.06 * S], [0, 0, 0], { accepts: ['character_driver', 'character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerLOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.innerW * 0.5 - 0.22 * S, L.lowerDeckTopY + 0.355 * S, -L.alcoveD * 0.5 + L.backT + 0.07 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    if (bunkTiers === 2) {
        addSocket('slot_2', animGroup, [L.innerW * 0.5 - 0.22 * S, L.upperDeckTopY + 0.355 * S, -L.alcoveD * 0.5 + L.backT + 0.07 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    } else if (lidOffset) {
        addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider([toeKick, plinthCarcass, lowerDeck, backWall, roofCap], { name: 'col_alcove_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([drawerLBox, drawerLFront], { name: 'col_drawer_l', type: 'box', parentNode: drawerLOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}