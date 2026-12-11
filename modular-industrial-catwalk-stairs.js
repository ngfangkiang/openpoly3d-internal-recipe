// Asset: modular_industrial_catwalk_stairs | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// 2m-locked industrial catwalk staircase with perforated steel treads, safety nosings, modular handrails, X-braced rear frame, and caged work lights.

export const meta = {
    id: 'modular_industrial_catwalk_stairs',
    name: 'Modular Industrial Catwalk Stairs',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'catwalk_connector'],
    sceneTags: ['industrial', 'warehouse', 'catwalk', 'stairs', 'modular', 'factory', 'steel'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_steel', options: ['safety_steel', 'rust_foundry', 'clean_facility'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        stepCount: { type: 'integer', group: 'proportion', default: 7, min: 5, max: 9, step: 1 },
        railStyle: { type: 'select', group: 'structure', default: 'dual_industrial', options: ['dual_industrial', 'caged_guard', 'open_left'] },
        hasWorkLights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Safety Steel Catwalk', values: { colorway: 'safety_steel', accentColor: '', deckHeight: 1.8, stepCount: 7, railStyle: 'dual_industrial', hasWorkLights: true, nightMode: false } },
        compact_min: { label: 'Low Open-Side Flight', values: { colorway: 'clean_facility', accentColor: '', deckHeight: 1.4, stepCount: 5, railStyle: 'open_left', hasWorkLights: false, nightMode: false } },
        grand_max: { label: 'High Caged Foundry', values: { colorway: 'rust_foundry', accentColor: '', deckHeight: 2.2, stepCount: 9, railStyle: 'caged_guard', hasWorkLights: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Lit', values: { colorway: 'safety_steel', accentColor: '#FF9E2C', deckHeight: 1.8, stepCount: 8, railStyle: 'dual_industrial', hasWorkLights: true, nightMode: true } },
        alt_silhouette: { label: 'Foundry Guard Unlit', values: { colorway: 'rust_foundry', accentColor: '#00E5FF', deckHeight: 2.0, stepCount: 7, railStyle: 'caged_guard', hasWorkLights: false, nightMode: false } }
    },
    relatedAssets: ['modular_industrial_catwalk_straight', 'modular_industrial_catwalk_corner', 'warehouse_pallet_rack_2m', 'industrial_safety_gate_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, registerStyleUpdater, markNamedPart,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, inferSpatialPropRoleProfile,
        makeCanvasDecal, mountSurfaceDecal,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_steel', 'rust_foundry', 'clean_facility'], 'safety_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckHeight = clamp(options.deckHeight, 1.4, 2.2, 1.8);
    const stepCount = clampInt(options.stepCount, 5, 9, 7);
    const railStyle = pick(options.railStyle, ['dual_industrial', 'caged_guard', 'open_left'], 'dual_industrial');
    const hasWorkLights = options.hasWorkLights !== undefined ? Boolean(options.hasWorkLights) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, deckHeight, stepCount, railStyle, hasWorkLights, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_steel: { steel: '#46505C', grating: '#2F353D', safety: '#E8A824', hardware: '#A4B0BD', concrete: '#7D848D', led: '#FF9E2C' },
        rust_foundry: { steel: '#5B453A', grating: '#322B28', safety: '#D97228', hardware: '#8F8A84', concrete: '#6F6A64', led: '#FF842C' },
        clean_facility: { steel: '#6E7C8C', grating: '#3A424D', safety: '#2F80ED', hardware: '#C4CED8', concrete: '#969DA6', led: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_steel;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        deckH: deckHeight,
        deckThick: 0.12,
        landingD: 0.62,
        landingFrontZ: -0.38,
        landingCenterZ: -0.69,
        stairStartZ: 0.86,
        runZ: 1.24,
        stairW: 1.66,
        stringerX: 0.855,
        stringerThick: 0.064,
        colX: 0.86,
        colRearZ: -0.88,
        colFrontZ: -0.46,
        railX: 0.885,
        railH: 1.02,
        midRailH: 0.54,
        rPost: 0.024,
        rRail: 0.022,
        rBrace: 0.020,
        rConduit: 0.015,
        rLamp: 0.052,
        totalH: deckHeight + 1.16
    });

    const matSteel = makeMat('mat_catwalk_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78,
        microTexture: true, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.totalH]
    });
    const matGrating = makeMat('mat_grating_dark', 'secondary_trim', {
        color: pal.grating, roughness: 0.84, metalness: 0.14, hdrMetalness: 0.32,
        microTexture: true, microKind: 'knurled_grip',
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.totalH]
    });
    const matSafety = makeMat('mat_safety_yellow', 'secondary_trim', {
        color: pal.safety, roughness: 0.38, metalness: 0.10,
        weathering: roleProfile.weatheringPreset, aoYRange: [0, L.totalH]
    });
    const matHardware = makeMat('mat_bolt_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matConcrete = makeMat('mat_concrete_pad', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.totalH]
    });
    const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matLed = makeMat('mat_safety_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCautionDecal = makeCanvasDecal('mat_caution_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.safety;
        const stripeW = 36;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0); ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - 30, 32); ctx.lineTo(sx - 30, 32);
            ctx.closePath(); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 32); ctx.lineTo(sx + stripeW, h - 32);
            ctx.lineTo(sx + stripeW - 30, h); ctx.lineTo(sx - 30, h);
            ctx.closePath(); ctx.fill();
        }
        ctx.strokeStyle = pal.safety;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 38, w - 20, h - 76);
        ctx.fillStyle = pal.safety;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION', w * 0.5, h * 0.39, w - 48);
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('WATCH YOUR STEP · S-04', w * 0.5, h * 0.67, w - 48);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_steel;
        const glow = rHex(applied.accentColor, p.led);
        if (matByName.mat_catwalk_steel) matByName.mat_catwalk_steel.color.set(p.steel);
        if (matByName.mat_grating_dark) matByName.mat_grating_dark.color.set(p.grating);
        if (matByName.mat_safety_yellow) matByName.mat_safety_yellow.color.set(p.safety);
        if (matByName.mat_bolt_hardware) matByName.mat_bolt_hardware.color.set(p.hardware);
        if (matByName.mat_concrete_pad) matByName.mat_concrete_pad.color.set(p.concrete);
        if (matByName.mat_safety_led) {
            matByName.mat_safety_led.color.set(glow);
            setDayEmissive(matByName.mat_safety_led, glow, 0.22);
            setNightEmissive(matByName.mat_safety_led, glow, 1.55);
        }
    });

    // --- 1. Upper Catwalk Landing Deck (Exact 2.000m Mating Width on X) ---
    const deckBeamGeo = makeRoundedBox(L.tileW, L.deckThick, L.landingD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const deckBeam = markNamedPart(makeMesh('catwalk_landing_deck', deckBeamGeo, matSteel));
    deckBeam.position.set(0, L.deckH - L.deckThick * 0.5, L.landingCenterZ);
    animGroup.add(deckBeam);
    deckBeamGeo.dispose();

    const deckGrateGeo = makeRecessedPanel(1.86, 0.032, L.landingD - 0.10, 0.048, 0.016, 0.006, { upAxis: '+y' });
    const deckGrate = markNamedPart(makeMesh('catwalk_landing_grating', deckGrateGeo, matGrating));
    deckGrate.position.set(0, L.deckH + 0.004, L.landingCenterZ);
    animGroup.add(deckGrate);
    deckGrateGeo.dispose();

    const landingNosing = makeMesh('landing_front_nosing', bakeConvexEdgeHighlight(makeRoundedBox(1.80, 0.024, 0.046, 0.006, 1, 2.5)), matSafety);
    landingNosing.position.set(0, L.deckH + 0.010, L.landingFrontZ + 0.018);
    animGroup.add(landingNosing);

    const joistGeo = makeRoundedBox(0.056, 0.072, L.landingD - 0.14, 0.006, 1, 2.5);
    for (const [ji, jx] of [-0.54, -0.18, 0.18, 0.54].entries()) {
        const joist = makeMesh(`landing_joist_${ji + 1}`, joistGeo, matSteel);
        joist.position.set(jx, L.deckH - L.deckThick - 0.028, L.landingCenterZ);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    // --- 2. Ground Entry Threshold (Exact 2.000m Mating Base Girder on X) ---
    const baseGirderGeo = makeRoundedBox(L.tileW, 0.060, 0.16, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const baseGirder = markNamedPart(makeMesh('entry_base_girder', baseGirderGeo, matSteel));
    baseGirder.position.set(0, 0.030, 0.90);
    animGroup.add(baseGirder);
    baseGirderGeo.dispose();

    const entryPad = markNamedPart(makeMesh('entry_threshold_grate', makeRoundedBox(1.66, 0.026, 0.14, 0.006, 1, 2.5), matGrating));
    entryPad.position.set(0, 0.062, 0.89);
    animGroup.add(entryPad);

    const entryHazard = makeMesh('entry_hazard_strip', makeRoundedBox(1.60, 0.014, 0.036, 0.004, 1, 2.5), matSafety);
    entryHazard.position.set(0, 0.074, 0.955);
    animGroup.add(entryHazard);

    // --- 3. Rear Structural Columns, Concrete Footings & X-Bracing ---
    const plinthGeo = makeRoundedBox(0.20, 0.096, 0.20, 0.012, 1, 2.4);
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.156, 0.024, 0.156, 0.006, 1, 2.6));
    const colH = L.deckH - L.deckThick - 0.08;
    const colGeo = makeRoundedBox(0.092, colH + 0.02, 0.092, 0.010, 1, 2.6);
    const boltGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.022, 6);

    const colCoords = [
        ['rear_l', L.colX, L.colRearZ],
        ['rear_r', -L.colX, L.colRearZ],
        ['mid_l', L.colX, L.colFrontZ],
        ['mid_r', -L.colX, L.colFrontZ]
    ];
    for (const [tag, cx, cz] of colCoords) {
        const plinth = makeMesh(`footing_plinth_${tag}`, plinthGeo, matConcrete);
        plinth.position.set(cx, 0.048, cz);
        animGroup.add(plinth);

        const plate = makeMesh(`col_baseplate_${tag}`, basePlateGeo, matHardware);
        plate.position.set(cx, 0.102, cz);
        animGroup.add(plate);

        const col = markNamedPart(makeMesh(`support_col_${tag}`, colGeo, matSteel));
        col.position.set(cx, 0.098 + colH * 0.5, cz);
        animGroup.add(col);

        for (const [bx, bz] of [[-0.056, -0.056], [0.056, -0.056], [-0.056, 0.056], [0.056, 0.056]]) {
            const bolt = makeMesh(`anchor_bolt_${tag}_${bx > 0 ? 'p' : 'n'}${bz > 0 ? 'p' : 'n'}`, boltGeo, matHardware, false);
            bolt.position.set(cx + bx, 0.118, cz + bz);
            animGroup.add(bolt);
        }
    }
    plinthGeo.dispose();
    basePlateGeo.dispose();
    colGeo.dispose();

    const braceBotY = 0.22;
    const braceTopY = L.deckH - L.deckThick - 0.10;
    makeStrutBetween('rear_xbrace_a', [-L.colX, braceBotY, L.colRearZ], [L.colX, braceTopY, L.colRearZ], L.rBrace, matSteel, { embed: 0.018, radialSeg: 8, parent: animGroup });
    makeStrutBetween('rear_xbrace_b', [L.colX, braceBotY, L.colRearZ], [-L.colX, braceTopY, L.colRearZ], L.rBrace, matSteel, { embed: 0.018, radialSeg: 8, parent: animGroup });
    makeStrutBetween('rear_tie_bar', [-L.colX, braceBotY, L.colRearZ], [L.colX, braceBotY, L.colRearZ], 0.022, matSteel, { embed: 0.018, radialSeg: 8, parent: animGroup });

    const gusset = markNamedPart(makeMesh('rear_xbrace_gusset', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.16, 0.052, 0.008, 1, 2.5)), matHardware));
    gusset.position.set(0, (braceBotY + braceTopY) * 0.5, L.colRearZ);
    animGroup.add(gusset);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`side_brace_${tag}_a`, [sgn * L.colX, braceBotY, L.colRearZ], [sgn * L.colX, braceTopY, L.colFrontZ], 0.018, matSteel, { embed: 0.018, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`side_brace_${tag}_b`, [sgn * L.colX, braceBotY, L.colFrontZ], [sgn * L.colX, braceBotY, L.colRearZ], 0.020, matSteel, { embed: 0.018, radialSeg: 8, parent: animGroup });
    }

    // --- 4. Twin Sloped Industrial Steel Stair Stringers ---
    const stringerPts = [
        [0.92, 0.03],
        [0.92, 0.24],
        [L.landingFrontZ, L.deckH + 0.01],
        [L.landingFrontZ - 0.09, L.deckH + 0.01],
        [L.landingFrontZ - 0.09, L.deckH - 0.22],
        [0.70, 0.03]
    ];
    const stringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stringerPts, L.stringerThick, 0.008, { axis: 'x', cornerRadius: 0.010 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringer = markNamedPart(makeMesh(`stair_stringer_${tag}`, stringerGeo, matSteel));
        stringer.position.set(sgn * L.stringerX, 0, 0);
        animGroup.add(stringer);

        const kneeBracket = makeMesh(`stringer_gusset_${tag}`, makeRoundedBox(0.082, 0.14, 0.14, 0.008, 1, 2.5), matHardware);
        kneeBracket.position.set(sgn * L.stringerX, L.deckH - 0.15, L.landingFrontZ - 0.06);
        animGroup.add(kneeBracket);
    }
    stringerGeo.dispose();

    // --- 5. Perforated Industrial Stair Treads, Safety Nosings & Night LED Strips ---
    const stepRise = L.deckH / (stepCount + 1);
    const treadPitchZ = L.runZ / stepCount;
    const treadD = Math.min(0.24, Math.max(0.15, treadPitchZ * 1.08));
    const treadGeo = makeRoundedBox(L.stairW, 0.044, treadD, 0.007, 1, 2.4);
    const nosingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stairW - 0.04, 0.020, 0.034, 0.005, 1, 2.6));
    const ledStripGeo = makeRoundedBox(L.stairW - 0.26, 0.012, 0.014, 0.003, 1, 2.2);

    for (let i = 0; i < stepCount; i++) {
        const sy = stepRise * (i + 1);
        const sz = L.stairStartZ - (i + 0.5) * treadPitchZ;

        const tread = makeMesh(`stair_tread_${i + 1}`, treadGeo, matGrating);
        tread.position.set(0, sy, sz);
        animGroup.add(tread);

        const nosing = makeMesh(`stair_nosing_${i + 1}`, nosingGeo, matSafety);
        nosing.position.set(0, sy + 0.015, sz + treadD * 0.5 - 0.010);
        animGroup.add(nosing);

        const ledStrip = makeMesh(`stair_led_${i + 1}`, ledStripGeo, matLed, false);
        ledStrip.position.set(0, sy - 0.016, sz + treadD * 0.5 - 0.008);
        animGroup.add(ledStrip);
    }
    treadGeo.dispose();
    nosingGeo.dispose();
    ledStripGeo.dispose();

    // --- 6. Modular Handrails, Stanchions, Kickplates & Caged Guard Panels ---
    const activeRailSides = railStyle === 'open_left' ? [-1] : [-1, 1];
    const elbowGeo = new THREE.SphereGeometry(L.rRail * 1.24, 8, 8);
    const collarGeo = new THREE.CylinderGeometry(L.rPost * 1.45, L.rPost * 1.45, 0.036, 8);

    const slopeTopY0 = 0.20 + L.railH;
    const slopeMidY0 = 0.20 + L.midRailH;
    const deckTopY = L.deckH + L.railH;
    const deckMidY = L.deckH + L.midRailH;

    for (const sgn of activeRailSides) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.railX;

        const postAnchors = [
            ['bot', 0.86, 0.14, slopeTopY0],
            ['mid', 0.24, L.deckH * 0.5 + 0.08, (slopeTopY0 + deckTopY) * 0.5],
            ['land_f', L.landingFrontZ - 0.03, L.deckH - 0.02, deckTopY],
            ['land_r', -0.94, L.deckH - 0.02, deckTopY]
        ];
        for (const [ptag, pz, y0, y1] of postAnchors) {
            makeStrutBetween(`rail_post_${tag}_${ptag}`, [rx, y0, pz], [rx, y1, pz], L.rPost, matSafety, { embed: 0.016, radialSeg: 8, parent: animGroup });
            const collar = makeMesh(`rail_collar_${tag}_${ptag}`, collarGeo, matHardware, false);
            collar.position.set(rx, y0 + 0.024, pz);
            animGroup.add(collar);
        }

        // Top and mid handrails (sloped flight + level upper landing)
        makeStrutBetween(`handrail_top_flight_${tag}`, [rx, slopeTopY0, 0.86], [rx, deckTopY, L.landingFrontZ - 0.03], L.rRail, matSafety, { embed: 0.012, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`handrail_top_land_${tag}`, [rx, deckTopY, L.landingFrontZ - 0.03], [rx, deckTopY, -0.94], L.rRail, matSafety, { embed: 0.012, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`handrail_mid_flight_${tag}`, [rx, slopeMidY0, 0.86], [rx, deckMidY, L.landingFrontZ - 0.03], L.rRail * 0.86, matSafety, { embed: 0.012, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`handrail_mid_land_${tag}`, [rx, deckMidY, L.landingFrontZ - 0.03], [rx, deckMidY, -0.94], L.rRail * 0.86, matSafety, { embed: 0.012, radialSeg: 8, parent: animGroup });

        for (const [ei, [ey, ez]] of [[slopeTopY0, 0.86], [deckTopY, L.landingFrontZ - 0.03], [deckTopY, -0.94]].entries()) {
            const cap = makeMesh(`rail_elbow_${tag}_${ei + 1}`, elbowGeo, matHardware, false);
            cap.position.set(rx, ey, ez);
            animGroup.add(cap);
        }

        // Upper landing toe kickplate
        const kick = markNamedPart(makeMesh(`landing_kickplate_${tag}`, makeRoundedBox(0.026, 0.13, L.landingD - 0.04, 0.005, 1, 2.5), matSafety));
        kick.position.set(sgn * (L.railX + 0.028), L.deckH + 0.068, L.landingCenterZ);
        animGroup.add(kick);

        if (railStyle === 'caged_guard') {
            for (let bi = 1; bi <= 3; bi++) {
                const u = bi / 4;
                const bz = 0.86 + (L.landingFrontZ - 0.03 - 0.86) * u;
                const by0 = 0.20 + (L.deckH - 0.20) * u;
                const by1 = slopeTopY0 + (deckTopY - slopeTopY0) * u;
                makeStrutBetween(`cage_picket_${tag}_${bi}`, [rx, by0, bz], [rx, by1, bz], 0.013, matSteel, { embed: 0.014, radialSeg: 6, parent: animGroup });
            }
            const cagePanel = makeMesh(`landing_guard_panel_${tag}`, makeRecessedPanel(0.028, 0.44, L.landingD - 0.14, 0.036, 0.010, 0.005, { upAxis: sgn > 0 ? '+x' : '-x' }), matGrating);
            cagePanel.position.set(rx, L.deckH + 0.34, L.landingCenterZ);
            animGroup.add(cagePanel);

            makeStrutBetween(`entry_grab_bar_${tag}`, [rx, slopeTopY0 - 0.18, 0.86], [rx, 0.42, 0.94], 0.016, matHardware, { embed: 0.014, radialSeg: 8, parent: animGroup });
        }
    }

    if (railStyle === 'open_left') {
        const lowCurb = makeMesh('open_side_edge_curb', makeRoundedBox(0.036, 0.068, L.landingD - 0.04, 0.006, 1, 2.5), matSafety);
        lowCurb.position.set(L.railX + 0.024, L.deckH + 0.036, L.landingCenterZ);
        animGroup.add(lowCurb);
    }

    elbowGeo.dispose();
    collarGeo.dispose();

    // --- 7. Caution Stencil Placard (Mounted on Right Landing Kickplate / Outer Frame) ---
    const signHost = markNamedPart(makeMesh('caution_sign_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.22, 0.44, 0.006, 1, 2.6)), matSteel));
    signHost.position.set(-L.railX - 0.046, L.deckH + 0.34, L.landingCenterZ);
    animGroup.add(signHost);
    mountSurfaceDecal('caution_sign_decal', signHost, matCautionDecal, [0.40, 0.19], {
        face: '-x', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // --- 8. Optional Caged Industrial Work Lights, Conduit & NEMA Junction Box ---
    if (hasWorkLights) {
        const lampHousingGeo = makeRoundedBox(0.095, 0.14, 0.095, 0.012, 1, 2.5);
        const lampGlassGeo = new THREE.SphereGeometry(L.rLamp, 10, 8);
        const lampCoreGeo = new THREE.SphereGeometry(L.rLamp * 0.56, 8, 6);
        const lampCageGeo = new THREE.TorusGeometry(L.rLamp * 1.06, 0.008, 6, 12);

        for (const sgn of activeRailSides) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.railX - 0.038);
            const ly = deckTopY - 0.14;
            const lz = L.landingFrontZ - 0.03;

            const housing = markNamedPart(makeMesh(`work_lamp_housing_${tag}`, lampHousingGeo, matHardware));
            housing.position.set(lx, ly, lz);
            animGroup.add(housing);

            const core = makeMesh(`work_lamp_core_${tag}`, lampCoreGeo, matLed, false);
            core.position.set(lx - sgn * 0.036, ly, lz);
            animGroup.add(core);

            const glass = makeMesh(`work_lamp_glass_${tag}`, lampGlassGeo, matGlass, false);
            glass.position.set(lx - sgn * 0.036, ly, lz);
            animGroup.add(glass);

            const cage = makeMesh(`work_lamp_cage_${tag}`, lampCageGeo, matSteel, false);
            cage.position.set(lx - sgn * 0.036, ly, lz);
            cage.rotation.y = Math.PI * 0.5;
            animGroup.add(cage);
        }

        const conduitPts = [
            [-L.colX + 0.068, 0.18, L.colRearZ + 0.032],
            [-L.colX + 0.068, L.deckH * 0.55, L.colRearZ + 0.032],
            [-L.colX + 0.068, L.deckH - 0.10, L.colRearZ + 0.032],
            [-L.colX + 0.068, L.deckH - 0.10, L.landingFrontZ - 0.03]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 14, 8, { profile: 'round' });
        const conduit = markNamedPart(makeMesh('rear_electrical_conduit', conduitGeo, matHardware));
        animGroup.add(conduit);
        conduitGeo.dispose();

        const jbox = markNamedPart(makeMesh('nema_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.24, 0.11, 0.012, 1, 2.5)), matSteel));
        jbox.position.set(-L.colX + 0.16, Math.min(1.05, L.deckH * 0.62), L.colRearZ + 0.03);
        animGroup.add(jbox);

        const jboxLed = makeMesh('nema_status_led', new THREE.SphereGeometry(0.016, 8, 6), matLed, false);
        jboxLed.position.set(-L.colX + 0.16, Math.min(1.05, L.deckH * 0.62) + 0.06, L.colRearZ - 0.028);
        animGroup.add(jboxLed);

        lampHousingGeo.dispose();
        lampGlassGeo.dispose();
        lampCoreGeo.dispose();
        lampCageGeo.dispose();
    }

    boltGeo.dispose();

    // --- 9. Standard 2m Modular Sockets & Analytical Physics Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('entry_port', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });
    addSocket('exit_port', animGroup, [0, L.deckH, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall'] });

    const slopeRad = Math.atan2(L.deckH, L.runZ);
    const flightLen = Math.hypot(L.runZ, L.deckH);
    addCollider({
        name: 'col_landing_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckH - L.deckThick * 0.5, L.landingCenterZ],
        halfExtents: [1.0, L.deckThick * 0.5 + 0.02, L.landingD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_stair_ramp', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, (L.stairStartZ + L.landingFrontZ) * 0.5],
        rot: [slopeRad, 0, 0],
        halfExtents: [0.90, 0.11, flightLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_rear_frame', type: 'box', parentNode: animGroup,
        center: [0, (L.deckH - L.deckThick) * 0.5, L.landingCenterZ],
        halfExtents: [0.96, (L.deckH - L.deckThick) * 0.5, 0.30],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_rail_r', type: 'box', parentNode: animGroup,
        center: [-L.railX, L.deckH * 0.5 + L.railH * 0.5, 0],
        halfExtents: [0.06, L.deckH * 0.5 + L.railH * 0.5, 0.96],
        layer: 'architecture'
    });
    if (railStyle !== 'open_left') {
        addCollider({
            name: 'col_rail_l', type: 'box', parentNode: animGroup,
            center: [L.railX, L.deckH * 0.5 + L.railH * 0.5, 0],
            halfExtents: [0.06, L.deckH * 0.5 + L.railH * 0.5, 0.96],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}