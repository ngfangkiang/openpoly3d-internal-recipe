// Asset: tactical_flare_canister | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical signal flare canister with striker cap, pull-pin spoon, vent crown, protective cage, and luminous flare core.

export const meta = {
    id: 'tactical_flare_canister',
    name: 'Tactical Flare Canister',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_consumable', 'signal_flare'],
    sceneTags: ['tactical', 'flare', 'canister', 'military', 'scifi', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'signal_red', options: ['signal_red', 'tactical_olive', 'hazard_amber', 'arctic_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canisterHeight: { type: 'number', group: 'proportion', default: 0.38, min: 0.30, max: 0.48, step: 0.02 },
        hasProtectiveCage: { type: 'boolean', group: 'structure', default: true },
        hasPullPinAndSpoon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Signal Red M18 Flare', values: { colorway: 'signal_red', accentColor: '', canisterHeight: 0.38, hasProtectiveCage: true, hasPullPinAndSpoon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pocket Flare', values: { colorway: 'tactical_olive', accentColor: '', canisterHeight: 0.30, hasProtectiveCage: false, hasPullPinAndSpoon: true, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Heavy Rescue Beacon', values: { colorway: 'hazard_amber', accentColor: '', canisterHeight: 0.48, hasProtectiveCage: true, hasPullPinAndSpoon: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Ignited Night Signal', values: { colorway: 'signal_red', accentColor: '#FF3B6B', canisterHeight: 0.40, hasProtectiveCage: true, hasPullPinAndSpoon: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Arctic Stripped Tube', values: { colorway: 'arctic_rescue', accentColor: '#00E5FF', canisterHeight: 0.36, hasProtectiveCage: false, hasPullPinAndSpoon: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_medkit_case', 'signal_flare_launcher', 'tactical_ammo_crate', 'smoke_grenade_canister'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeBeveledExtrude, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, mountPivotAtLocal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['signal_red', 'tactical_olive', 'hazard_amber', 'arctic_rescue'], 'signal_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canisterHeight = clamp(options.canisterHeight, 0.30, 0.48, 0.38);
    const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
    const hasPullPinAndSpoon = options.hasPullPinAndSpoon !== undefined ? Boolean(options.hasPullPinAndSpoon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, canisterHeight, hasProtectiveCage, hasPullPinAndSpoon, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        signal_red: { body: '#C93B4B', metal: '#525B66', brass: '#D4A24C', grip: '#2B3038', flare: '#FF4E50', stripe: '#F5C451' },
        tactical_olive: { body: '#4A6344', metal: '#434A54', brass: '#C99B42', grip: '#25292E', flare: '#FF9E2C', stripe: '#E8B84B' },
        hazard_amber: { body: '#D9822B', metal: '#4A525C', brass: '#D8AD54', grip: '#262A30', flare: '#FFB02E', stripe: '#262A30' },
        arctic_rescue: { body: '#DCE6F0', metal: '#626E7C', brass: '#C8A252', grip: '#333C48', flare: '#00E5FF', stripe: '#FF4E50' }
    };
    const pal = PALETTES[colorway] || PALETTES.signal_red;
    const flareHex = resolveHex(accentColor, pal.flare);

    const bodyH = canisterHeight * S;
    const L = strictLayout({
        S,
        bodyH,
        rBody: 0.088 * S,
        rGrip: 0.094 * S,
        rCollar: 0.100 * S,
        rCrown: 0.082 * S,
        rCap: 0.062 * S,
        rCore: 0.036 * S,
        rDome: 0.052 * S,
        baseH: 0.044 * S,
        gripBotY: 0.066 * S,
        gripTopY: bodyH * 0.56,
        upperCollarY: bodyH * 0.60,
        collarH: 0.028 * S,
        crownBotY: bodyH * 0.84,
        capH: 0.064 * S,
        coreY: bodyH + 0.022 * S,
        hasProtectiveCage,
        hasPullPinAndSpoon
    });

    const matBody = makeMat('mat_flare_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.42,
        metalness: 0.14,
        hdrMetalness: 0.36,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matGrip = makeMat('mat_flare_grip', 'secondary_trim', {
        color: pal.grip,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_flare_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_flare_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_flare_glass', 'glass_clear', {
        color: '#E6F4FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matCore = makeMat('mat_flare_core', 'emissive_core', {
        color: flareHex,
        roughness: 0.16,
        metalness: 0.06,
        emissive: flareHex,
        emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: flareHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: flareHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_flare_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, 0, w, 28);
        ctx.fillRect(0, h - 24, w, 24);
        ctx.fillStyle = '#1E232A';
        for (let sx = -40; sx < w + 40; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 20, 0);
            ctx.lineTo(sx + 4, 28);
            ctx.lineTo(sx - 16, 28);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-18 FLARE', w * 0.5, h * 0.42, w - 36);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('SIGNAL // 90S BURN', w * 0.5, h * 0.72, w - 40);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.08, transparent: true });

    const matTopCapDecal = makeCanvasDecal('mat_flare_top_cap', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B33';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PULL', cx, cy - 22, w * 0.65);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 30px monospace';
        ctx.fillText('STRIKE', cx, cy + 24, w * 0.65);
    }, { size: 256, roughness: 0.45, metalness: 0.12, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.signal_red;
        const g = rHex(applied.accentColor, p.flare);
        if (matByName.mat_flare_body) matByName.mat_flare_body.color.set(p.body);
        if (matByName.mat_flare_metal) matByName.mat_flare_metal.color.set(p.metal);
        if (matByName.mat_flare_brass) matByName.mat_flare_brass.color.set(p.brass);
        if (matByName.mat_flare_grip) matByName.mat_flare_grip.color.set(p.grip);
        if (matByName.mat_flare_core) {
            matByName.mat_flare_core.color.set(g);
            setDayEmissive(matByName.mat_flare_core, g, 0.38);
            setNightEmissive(matByName.mat_flare_core, g, 1.55);
        }
    });

    // 1. Primary Silhouette: Base Boot, Main Hull, Knurled Grip, Bumper Collars, Vent Crown
    const baseBootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBody * 0.86, 0],
        [L.rCollar, 0.008 * S],
        [L.rCollar, L.baseH * 0.72],
        [L.rBody * 0.96, L.baseH],
        [0, L.baseH]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('canister_base_boot', baseBootGeo, matGrip)));
    baseBootGeo.dispose();

    const hullGeo = makeLatheProfile([
        [0, L.baseH * 0.65],
        [L.rBody, L.baseH * 0.65],
        [L.rBody, L.crownBotY],
        [L.rCrown * 1.02, L.crownBotY + 0.018 * S],
        [L.rCrown, L.bodyH],
        [0, L.bodyH]
    ], 22);
    const hullMesh = markNamedPart(makeMesh('canister_main_hull', hullGeo, matBody));
    animGroup.add(hullMesh);
    hullGeo.dispose();

    const gSpan = L.gripTopY - L.gripBotY;
    const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.gripBotY],
        [L.rBody * 0.98, L.gripBotY],
        [L.rGrip, L.gripBotY + gSpan * 0.08],
        [L.rGrip, L.gripBotY + gSpan * 0.28],
        [L.rBody * 1.01, L.gripBotY + gSpan * 0.33],
        [L.rGrip, L.gripBotY + gSpan * 0.38],
        [L.rGrip, L.gripBotY + gSpan * 0.62],
        [L.rBody * 1.01, L.gripBotY + gSpan * 0.67],
        [L.rGrip, L.gripBotY + gSpan * 0.72],
        [L.rGrip, L.gripBotY + gSpan * 0.92],
        [L.rBody * 0.98, L.gripTopY],
        [0, L.gripTopY]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('canister_knurled_grip', gripGeo, matGrip)));
    gripGeo.dispose();

    const lowerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.004 * S],
        [L.rCollar * 0.98, L.baseH - 0.004 * S],
        [L.rCollar * 1.02, L.baseH + L.collarH * 0.25],
        [L.rCollar * 1.02, L.baseH + L.collarH * 0.75],
        [L.rCollar * 0.95, L.baseH + L.collarH],
        [0, L.baseH + L.collarH]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('canister_lower_collar', lowerCollarGeo, matMetal)));
    lowerCollarGeo.dispose();

    const upperCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.upperCollarY - L.collarH * 0.5],
        [L.rCollar * 0.96, L.upperCollarY - L.collarH * 0.5],
        [L.rCollar * 1.02, L.upperCollarY - L.collarH * 0.25],
        [L.rCollar * 1.02, L.upperCollarY + L.collarH * 0.25],
        [L.rCollar * 0.96, L.upperCollarY + L.collarH * 0.5],
        [0, L.upperCollarY + L.collarH * 0.5]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('canister_upper_collar', upperCollarGeo, matMetal)));
    upperCollarGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.crownBotY - 0.006 * S],
        [L.rBody * 1.03, L.crownBotY - 0.006 * S],
        [L.rBody * 1.05, L.crownBotY + 0.010 * S],
        [L.rCrown * 1.06, L.bodyH - 0.006 * S],
        [L.rCap * 1.18, L.bodyH + 0.012 * S],
        [0, L.bodyH + 0.012 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('canister_vent_crown', crownGeo, matMetal)));
    crownGeo.dispose();

    // 2. Energy Core Pivot (Luminous Flare Emitter + Outer Polycarbonate Dome + Striker Ring)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });

    const coreGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rCore * 0.85, -0.018 * S],
        [L.rCore, 0.004 * S],
        [L.rCore * 0.72, 0.030 * S],
        [0, 0.038 * S]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('flare_emitter_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, -0.016 * S],
        [L.rDome, -0.016 * S],
        [L.rDome, 0.018 * S],
        [L.rDome * 0.80, 0.042 * S],
        [L.rDome * 0.42, 0.052 * S],
        [0, 0.054 * S]
    ], 18);
    corePivot.add(markNamedPart(makeMesh('flare_emitter_dome', domeGeo, matGlass, false)));
    domeGeo.dispose();

    const strikerCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH + 0.056 * S],
        [L.rCap * 0.78, L.bodyH + 0.056 * S],
        [L.rCap * 0.86, L.bodyH + 0.068 * S],
        [L.rCap * 0.82, L.bodyH + L.capH + 0.018 * S],
        [0, L.bodyH + L.capH + 0.018 * S]
    ], 16));
    const strikerCapMesh = markNamedPart(makeMesh('canister_striker_cap', strikerCapGeo, matBrass));
    animGroup.add(strikerCapMesh);
    strikerCapGeo.dispose();

    const topCapDiameter = L.rCap * 0.82 * 2;
    const topDecalSize = topCapDiameter * 0.88;
    mountSurfaceDecal('top_striker_decal', strikerCapMesh, matTopCapDecal, [topDecalSize, topDecalSize], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    // 3. Radial Emitter Vent Ports (6 evenly spaced around the vent crown)
    const ventBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.3));
    const ventGlowGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const ventY = (L.crownBotY + L.bodyH) * 0.5 + 0.004 * S;
    const rVent = L.rCrown * 1.02;
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + Math.PI / 6;
        const bezel = makeMesh(`vent_port_bezel_${i + 1}`, ventBezelGeo, matGrip);
        bezel.position.set(Math.sin(ang) * rVent, ventY, Math.cos(ang) * rVent);
        bezel.rotation.y = ang;
        animGroup.add(bezel);

        const glow = makeMesh(`vent_port_glow_${i + 1}`, ventGlowGeo, matCore, false);
        glow.position.set(Math.sin(ang) * (rVent + 0.007 * S), ventY, Math.cos(ang) * (rVent + 0.007 * S));
        glow.rotation.y = ang;
        animGroup.add(glow);
    }
    ventBezelGeo.dispose();
    ventGlowGeo.dispose();

    // 4. Front (+Z) Tactical Data Plate + Stencil Decal + Asymmetric Status LED
    const plateW = 0.096 * S;
    const plateH = Math.max(0.052 * S, (L.crownBotY - L.upperCollarY - L.collarH * 0.5) * 0.72);
    const plateD = 0.018 * S;
    const plateY = (L.upperCollarY + L.collarH * 0.5 + L.crownBotY) * 0.5;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.004 * S, 2, 2.4));
    const dataPlate = markNamedPart(makeMesh('front_data_plate', plateGeo, matMetal));
    dataPlate.position.set(0, plateY, L.rBody + 0.002 * S);
    animGroup.add(dataPlate);
    plateGeo.dispose();

    mountSurfaceDecal('front_stencil_decal', dataPlate, matStencil, [plateW * 0.88, plateH * 0.82], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    const ledBezelGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0.008 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);
    const ledBezel = makeMesh('front_status_led_bezel', ledBezelGeo, matBrass);
    ledBezel.position.set(0.056 * S, plateY + plateH * 0.24, L.rBody * 0.80);
    ledBezel.rotation.x = Math.PI * 0.5;
    ledBezel.rotation.z = -0.58;
    animGroup.add(ledBezel);
    ledBezelGeo.dispose();

    const ledLensGeo = new THREE.SphereGeometry(0.007 * S, 10, 8);
    const ledLens = makeMesh('front_status_led', ledLensGeo, matCore, false);
    ledLens.position.set(0.062 * S, plateY + plateH * 0.24, L.rBody * 0.88);
    animGroup.add(ledLens);
    ledLensGeo.dispose();

    // 5. Back (-Z) Pressure Relief Valve & Recessed Charge Window (Back-3/4 Polish)
    const backGaugeW = 0.064 * S;
    const backGaugeH = plateH * 0.78;
    const backGaugeD = 0.018 * S;
    const backGaugeGeo = bakeConvexEdgeHighlight(makeRecessedPanel(backGaugeW, backGaugeH, backGaugeD, 0.009 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' }));
    const backGauge = markNamedPart(makeMesh('back_charge_housing', backGaugeGeo, matMetal));
    backGauge.position.set(0, plateY, -(L.rBody + 0.002 * S));
    animGroup.add(backGauge);
    backGaugeGeo.dispose();

    const chargeBarGeo = makeRoundedBox(backGaugeW * 0.62, backGaugeH * 0.36, 0.008 * S, 0.002 * S, 1, 2.2);
    const chargeBar = makeMesh('back_charge_indicator', chargeBarGeo, matCore, false);
    chargeBar.position.set(0, plateY, -(L.rBody + 0.004 * S));
    animGroup.add(chargeBar);
    chargeBarGeo.dispose();

    const valveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.014 * S], [0.011 * S, 0.022 * S], [0, 0.022 * S]
    ], 6));
    const valveMesh = makeMesh('back_pressure_valve', valveGeo, matBrass);
    valveMesh.position.set(-0.044 * S, L.upperCollarY, -(L.rCollar * 0.88));
    valveMesh.rotation.x = -Math.PI * 0.5;
    valveMesh.rotation.z = 0.42;
    animGroup.add(valveMesh);
    valveGeo.dispose();

    // 6. Tertiary Collar Rivets (8 chunky brass fasteners)
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const rx = Math.sin(ang) * (L.rCollar * 1.02);
        const rz = Math.cos(ang) * (L.rCollar * 1.02);

        const revLow = makeMesh(`collar_rivet_low_${i + 1}`, rivetGeo, matBrass);
        revLow.position.set(rx, L.baseH + L.collarH * 0.5, rz);
        animGroup.add(revLow);

        const revUp = makeMesh(`collar_rivet_up_${i + 1}`, rivetGeo, matBrass);
        revUp.position.set(rx, L.upperCollarY, rz);
        animGroup.add(revUp);
    }
    rivetGeo.dispose();

    // 7. Structure Knob 1: Protective Impact Cage Rails, Emitter Guard Hoops & Asymmetric Side MOLLE Clip
    if (hasProtectiveCage) {
        const rRail = L.rCollar + 0.005 * S;
        const railBotY = L.baseH + L.collarH * 0.35;
        const railTopY = L.crownBotY + 0.008 * S;
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const sx = Math.sin(ang);
            const sz = Math.cos(ang);
            const railPts = [
                [sx * (L.rCollar * 0.90), railBotY, sz * (L.rCollar * 0.90)],
                [sx * rRail, railBotY + 0.018 * S, sz * rRail],
                [sx * rRail, (railBotY + railTopY) * 0.5, sz * rRail],
                [sx * rRail, railTopY - 0.018 * S, sz * rRail],
                [sx * (L.rBody * 0.94), railTopY, sz * (L.rBody * 0.94)]
            ];
            const railGeo = makeTaperedTube(railPts, 0.0075 * S, 10, 6, { profile: 'strap', aspect: 0.65 });
            animGroup.add(makeMesh(`cage_impact_rail_${i + 1}`, railGeo, matMetal));
            railGeo.dispose();
        }

        const hoopY0 = L.bodyH + 0.004 * S;
        const hoopYTop = L.bodyH + 0.068 * S;
        for (const [idx, ang] of [0, Math.PI].entries()) {
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const hoopPts = [
                [c * L.rDome * 1.18, hoopY0, s * L.rDome * 1.18],
                [c * L.rDome * 1.24, hoopY0 + 0.032 * S, s * L.rDome * 1.24],
                [c * L.rCap * 0.88, hoopYTop, s * L.rCap * 0.88],
                [c * L.rCap * 0.55, hoopYTop + 0.004 * S, s * L.rCap * 0.55]
            ];
            const hoopGeo = makeTaperedTube(hoopPts, 0.006 * S, 10, 6, { profile: 'round' });
            animGroup.add(makeMesh(`emitter_guard_hoop_${idx + 1}`, hoopGeo, matMetal));
            hoopGeo.dispose();
        }

        const clipPts = [
            [-0.012 * S, 0.055 * S],
            [0.012 * S, 0.055 * S],
            [0.018 * S, 0.038 * S],
            [0.018 * S, -0.048 * S],
            [0.004 * S, -0.064 * S],
            [-0.008 * S, -0.056 * S],
            [0.004 * S, -0.042 * S],
            [0.004 * S, 0.034 * S],
            [-0.012 * S, 0.034 * S]
        ];
        const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clipPts, 0.024 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
        const molleClip = markNamedPart(makeMesh('side_molle_clip', clipGeo, matMetal));
        molleClip.position.set(-(L.rGrip + 0.008 * S), (L.gripBotY + L.gripTopY) * 0.52, 0);
        molleClip.rotation.y = Math.PI;
        animGroup.add(molleClip);
        clipGeo.dispose();
    }

    // 8. Structure Knob 2: Safety Spoon Lever, Pull-Pin Ring & Retention Lanyard
    if (hasPullPinAndSpoon) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.028 * S, 0.028 * S, 0.004 * S, 1, 2.3));
        const bracket = makeMesh('striker_hinge_bracket', bracketGeo, matMetal);
        bracket.position.set(L.rCap * 0.86, L.bodyH + L.capH * 0.82, 0);
        animGroup.add(bracket);
        bracketGeo.dispose();

        const rSpoon = L.rCollar + 0.016 * S;
        const spoonPts = [
            [L.rCap * 0.45, L.bodyH + L.capH + 0.016 * S, 0],
            [L.rCap * 1.18, L.bodyH + L.capH + 0.006 * S, 0],
            [rSpoon, L.bodyH - 0.010 * S, 0],
            [rSpoon + 0.004 * S, L.upperCollarY, 0],
            [rSpoon, L.gripBotY + 0.030 * S, 0],
            [rSpoon + 0.010 * S, L.gripBotY + 0.006 * S, 0]
        ];
        const spoonGeo = makeTaperedTube(spoonPts, [0.015 * S, 0.016 * S, 0.016 * S, 0.015 * S, 0.014 * S, 0.015 * S], 14, 6, {
            profile: 'strap',
            aspect: 0.24,
            normalHint: [1, 0, 0]
        });
        animGroup.add(markNamedPart(makeMesh('safety_spoon_lever', spoonGeo, matMetal)));
        spoonGeo.dispose();

        const pinShankGeo = makeLatheProfile([
            [0, -0.022 * S], [0.005 * S, -0.022 * S], [0.005 * S, 0.024 * S], [0, 0.024 * S]
        ], 8);
        const pinShank = makeMesh('pull_pin_shank', pinShankGeo, matBrass);
        pinShank.position.set(L.rCap * 0.90, L.bodyH + L.capH * 0.82, 0.006 * S);
        pinShank.rotation.x = Math.PI * 0.5;
        animGroup.add(pinShank);
        pinShankGeo.dispose();

        const rRing = 0.032 * S;
        const ringPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rRing, Math.sin(a) * rRing, 0]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0048 * S, 18, 6, { closed: true, profile: 'round' });
        const pullRing = markNamedPart(makeMesh('pull_pin_ring', ringGeo, matBrass));
        pullRing.position.set(L.rCap * 0.94 + rRing * 0.55, L.bodyH + L.capH * 0.78, 0.034 * S);
        pullRing.rotation.set(0.24, -0.45, -0.28);
        animGroup.add(pullRing);
        ringGeo.dispose();

        const lanyardPts = [
            [L.rCap * 0.94, L.bodyH + L.capH * 0.72, 0.018 * S],
            [L.rCollar * 1.06, L.bodyH - 0.015 * S, 0.042 * S],
            [L.rCollar * 0.94, L.upperCollarY + 0.006 * S, 0.032 * S]
        ];
        const lanyardGeo = makeTaperedTube(lanyardPts, 0.0032 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('pin_retention_lanyard', lanyardGeo, matGrip));
        lanyardGeo.dispose();
    }

    // 9. Sockets & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('emitter_fx', animGroup, [0, L.bodyH + L.capH + 0.020 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_flare_canister', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}