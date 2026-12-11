// Asset: gym_treadmill_v1 | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'gym_treadmill_v1',
    name: 'Commercial Treadmill',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.10, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['exercise_equipment', 'interactive_screen', 'active_state'],
    sceneTags: ['gym', 'fitness', 'treadmill', 'furniture', 'electronic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stealth_black', options: ['stealth_black', 'carbon_crimson', 'nordic_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckIncline: { type: 'number', group: 'proportion', default: 0.0, min: 0.0, max: 12.0, step: 2.0 },
        hasTabletHolder: { type: 'boolean', group: 'structure', default: true },
        beltSpeedRatio: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stealth Commercial Treadmill', values: { colorway: 'stealth_black', accentColor: '', deckIncline: 0.0, hasTabletHolder: true, beltSpeedRatio: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Home Running Deck', values: { colorway: 'nordic_cyan', accentColor: '', deckIncline: 0.0, hasTabletHolder: false, beltSpeedRatio: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Incline Pro-Trainer', values: { colorway: 'carbon_crimson', accentColor: '', deckIncline: 10.0, hasTabletHolder: true, beltSpeedRatio: 0.5, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night High-Intensity', values: { colorway: 'stealth_black', accentColor: '#FF3B6B', deckIncline: 4.0, hasTabletHolder: true, beltSpeedRatio: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aerodynamic Nordic Runner', values: { colorway: 'nordic_cyan', accentColor: '#00E5FF', deckIncline: 8.0, hasTabletHolder: false, beltSpeedRatio: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gym_elliptical_v1', 'gym_spin_bike_v1', 'gym_dumbbells_rack', 'gym_yoga_mat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stealth_black', 'carbon_crimson', 'nordic_cyan'], 'stealth_black');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckIncline = clamp(options.deckIncline, 0.0, 12.0, 0.0);
    const hasTabletHolder = options.hasTabletHolder !== undefined ? Boolean(options.hasTabletHolder) : true;
    const beltSpeedRatio = clamp(options.beltSpeedRatio, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckIncline, hasTabletHolder, beltSpeedRatio, nightMode, scale: S });

    const PALETTES = {
        stealth_black: { body: '#1C1F22', deck: '#141618', trim: '#FF9E2C', frame: '#2D3238', screen: '#0B0D0F', glow: '#FF9E2C' },
        carbon_crimson: { body: '#201A1B', deck: '#110F10', trim: '#C93B4B', frame: '#3A3F46', screen: '#0B0D0F', glow: '#FF3B6B' },
        nordic_cyan: { body: '#DEE5EC', deck: '#20252D', trim: '#00E5FF', frame: '#4A5260', screen: '#141A22', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.stealth_black;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        totalW: 0.86 * S,
        totalL: 1.80 * S,
        deckH: 0.22 * S,
        beltW: 0.54 * S,
        beltL: 1.54 * S,
        frameH: 1.34 * S,
        consoleW: 0.72 * S,
        consoleH: 0.32 * S,
        consoleD: 0.12 * S,
        handrailL: 0.68 * S,
        inclineRad: (deckIncline / 180) * Math.PI
    });

    const matBody = makeMat('mat_treadmill_body', 'primary_surface', { color: pal.body, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines' });
    const matDeck = makeMat('mat_treadmill_deck', 'secondary_trim', { color: pal.deck, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matTrim = makeMat('mat_treadmill_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.85 });
    const matFrame = makeMat('mat_treadmill_frame', 'metal_hardware', { color: pal.frame, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.82 });
    const matScreen = makeMat('mat_treadmill_screen', 'glass_clear', { color: pal.screen, roughness: 0.12, metalness: 0.45 });
    const matGlow = makeMat('mat_treadmill_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stealth_black;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_treadmill_body) matByName.mat_treadmill_body.color.set(p.body);
        if (matByName.mat_treadmill_deck) matByName.mat_treadmill_deck.color.set(p.deck);
        if (matByName.mat_treadmill_trim) matByName.mat_treadmill_trim.color.set(p.trim);
        if (matByName.mat_treadmill_frame) matByName.mat_treadmill_frame.color.set(p.frame);
        if (matByName.mat_treadmill_screen) matByName.mat_treadmill_screen.color.set(p.screen);
        if (matByName.mat_treadmill_glow) {
            matByName.mat_treadmill_glow.color.set(g);
            setDayEmissive(matByName.mat_treadmill_glow, g, 0.30);
            setNightEmissive(matByName.mat_treadmill_glow, g, 1.75);
        }
    });

    // 1. Deck Hinge Pivot Assembly (Simulate Incline Motor)
    const deckPivot = markNamedPart(mountPivotAtLocal('deck_incline_pivot', animGroup, [0, 0.06 * S, -L.totalL * 0.42], {
        role: 'deck_hinge', kind: 'rotational_hinge', axes: ['x'],
        limitsDegrees: { x: [0, 12] }, defaultOpenRatio: deckIncline / 12.0
    }));

    const deckOffset = makeOffsetGroup(deckPivot, 'deck_incline_offset', { rot: [L.inclineRad, 0, 0] });

    // Main Deck Frame & Running Belt
    const deckHangar = makeMesh('treadmill_deck_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.totalW, 0.12 * S, L.totalL, 0.024 * S, 2, 2.3)), matBody);
    deckHangar.position.set(0, L.deckH * 0.45, L.totalL * 0.42);
    deckOffset.add(deckHangar);

    const beltMesh = markNamedPart(makeMesh('treadmill_belt', makeRoundedBox(L.beltW, 0.012 * S, L.beltL, 0.008 * S, 1, 2.5), matDeck));
    beltMesh.position.set(0, L.deckH * 0.45 + 0.062 * S, L.totalL * 0.42);
    deckOffset.add(beltMesh);

    // Left & Right Foot Rails
    const footRailW = (L.totalW - L.beltW) * 0.42;
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const footRail = makeMesh(`treadmill_footrail_${sideTag}`, makeRoundedBox(footRailW, 0.016 * S, L.beltL + 0.04 * S, 0.004 * S, 1, 2.6), matBody);
        footRail.position.set(sx * (L.beltW * 0.5 + footRailW * 0.5 + 0.008 * S), L.deckH * 0.45 + 0.064 * S, L.totalL * 0.42);
        
        const railGrip = makeMesh(`treadmill_footrail_grip_${sideTag}`, makeRecessedPanel(footRailW * 0.85, 0.004 * S, L.beltL - 0.20 * S, 0.002 * S, 0.002 * S, 0.002 * S, { upAxis: '+y' }), matTrim);
        railGrip.position.set(sx * (L.beltW * 0.5 + footRailW * 0.5 + 0.008 * S), L.deckH * 0.45 + 0.073 * S, L.totalL * 0.42);
        
        deckOffset.add(footRail, railGrip);
    }

    // Rear Roller Guard & Leveling Feet
    const rearRollerGuard = makeMesh('treadmill_rear_roller_cap', makeRoundedBox(L.totalW + 0.012 * S, 0.08 * S, 0.08 * S, 0.012 * S, 1, 2.6), matBody);
    rearRollerGuard.position.set(0, L.deckH * 0.45 + 0.01 * S, L.totalL * 0.90);
    deckOffset.add(rearRollerGuard);

    // 2. Stationary Upright Frame (Connected directly to global scene root)
    const mastBase = makeMesh('treadmill_mast_base_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.03 * S, 0.22 * S, 0.38 * S, 0.024 * S, 2, 2.5)), matBody);
    mastBase.position.set(0, 0.11 * S, -L.totalL * 0.38);
    animGroup.add(mastBase);

    // Ground Stabilizers & Wheels
    const groundBar = makeMesh('treadmill_ground_stabilizer', makeRoundedBox(L.totalW * 0.95, 0.04 * S, 0.10 * S, 0.008 * S, 1, 2.5), matFrame);
    groundBar.position.set(0, 0.02 * S, -L.totalL * 0.44);
    animGroup.add(groundBar);

    // Struts/Stanchions holding the Console (Using high-level makeStrutBetween for ergonomic sweeps)
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const bottomPt = [sx * (L.totalW * 0.42), 0.14 * S, -L.totalL * 0.36];
        const midPt = [sx * (L.totalW * 0.40), L.frameH * 0.58, -L.totalL * 0.26];
        const topPt = [sx * (L.totalW * 0.36), L.frameH - 0.08 * S, -L.totalL * 0.14];

        makeStrutBetween(`treadmill_upright_mast_lower_${sideTag}`, bottomPt, midPt, 0.048 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`treadmill_upright_mast_upper_${sideTag}`, midPt, topPt, 0.042 * S, matFrame, { parent: animGroup, embed: 0.02 * S });

        // Ergonomic Side Handrails
        const handrailEnd = [sx * (L.totalW * 0.35), L.frameH - 0.09 * S, L.handrailL - L.totalL * 0.14];
        makeStrutBetween(`treadmill_handrail_cantilever_${sideTag}`, topPt, handrailEnd, 0.036 * S, matBody, { parent: animGroup, embed: 0.015 * S });
    }

    // 3. Ergonomic Commercial Console Assembly
    const consoleX = 0, consoleY = L.frameH - 0.04 * S, consoleZ = -L.totalL * 0.12;
    const consoleChassis = markNamedPart(makeMesh('treadmill_console_case', bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.022 * S, 2, 2.4)), matBody));
    consoleChassis.position.set(consoleX, consoleY, consoleZ);
    consoleChassis.rotation.x = -0.32; // Angled backward ergonomically
    animGroup.add(consoleChassis);

    // Built-in Heart-Rate Grip Handlebar (Sweeps in front of the console)
    const hrBarLeft = [-L.consoleW * 0.34, consoleY - 0.08 * S, consoleZ + 0.12 * S];
    const hrBarRight = [L.consoleW * 0.34, consoleY - 0.08 * S, consoleZ + 0.12 * S];
    const hrGrip = makeStrutBetween('treadmill_hr_handlebar', hrBarLeft, hrBarRight, 0.028 * S, matFrame, { parent: animGroup, embed: 0.01 * S });
    
    // Metallic Heart-Rate Contact Plates
    for (const sx of [-1, 1]) {
        const hPlate = makeMesh(`treadmill_hr_sensor_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.03 * S, 0.03 * S, 0.004 * S, 1, 2.5), matTrim);
        hPlate.position.set(sx * 0.14 * S, consoleY - 0.08 * S, consoleZ + 0.122 * S);
        animGroup.add(hPlate);
    }

    // Large Glass-Panel Screen UI Decal Integration
    const screenW = L.consoleW * 0.72;
    const screenH = L.consoleH * 0.58;
    const tvScreen = makeMesh('treadmill_screen_glass', makeRoundedBox(screenW, screenH, 0.014 * S, 0.008 * S, 1, 2.5), matScreen);
    tvScreen.position.set(0, 0.02 * S, 0.054 * S);
    consoleChassis.add(tvScreen);

    // Glowing Speedometer & Distance Stats
    const displayStat = makeMesh('treadmill_active_emissive_hud', makeRoundedBox(screenW * 0.92, screenH * 0.88, 0.002 * S, 0.004 * S, 1, 2.6), matGlow, false);
    displayStat.position.set(0, 0.02 * S, 0.062 * S);
    consoleChassis.add(displayStat);

    // Secondary Accent Trims on Console Side Panels
    for (const sx of [-1, 1]) {
        const sidePanel = makeMesh(`treadmill_console_trim_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, L.consoleH * 0.82, L.consoleD * 0.78, 0.004 * S, 1, 2.6), matTrim);
        sidePanel.position.set(sx * (L.consoleW * 0.5 - 0.012 * S), 0, 0);
        consoleChassis.add(sidePanel);
    }

    // 4. Optional Struct-Dependent Tablet Holder Extension
    if (hasTabletHolder) {
        const tabletPivot = makeMesh('treadmill_tablet_mount', makeRoundedBox(0.18 * S, 0.10 * S, 0.02 * S, 0.006 * S, 1, 2.5), matFrame);
        tabletPivot.position.set(0, L.consoleH * 0.5 + 0.05 * S, -0.01 * S);
        consoleChassis.add(tabletPivot);

        const tabletShelf = makeMesh('treadmill_tablet_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.15 * S, 0.018 * S, 0.006 * S, 1, 2.6)), matBody);
        tabletShelf.position.set(0, L.consoleH * 0.5 + 0.09 * S, 0.01 * S);
        tabletShelf.rotation.x = 0.12;
        consoleChassis.add(tabletShelf);

        // Security bracket lock bar
        const tabletLock = makeMesh('treadmill_tablet_lip', makeRoundedBox(0.24 * S, 0.014 * S, 0.014 * S, 0.002 * S, 1, 2.5), matTrim);
        tabletLock.position.set(0, L.consoleH * 0.5 + 0.02 * S, 0.018 * S);
        consoleChassis.add(tabletLock);
    }

    // Bottom floor colliders for physics system
    addAutoCollider(animGroup, { name: 'col_treadmill_deck', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_treadmill_mast', type: 'box', parentNode: consoleChassis, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}