// Asset: tactical_flare_pack | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical signal flare supply rack with modular flare count, MOLLE clip, decal plate & vented igniter core.
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom

export const meta = {
    id: 'tactical_flare_pack',
    name: 'Tactical Flare Pack',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_consumable', 'signal_beacon'],
    sceneTags: ['flare', 'tactical', 'military', 'rescue', 'loot', 'pickup', 'supply', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'signal_red', options: ['signal_red', 'rescue_amber', 'recon_green', 'arctic_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flareCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        flareHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasCarryHandle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Signal Red 3-Pack', values: { colorway: 'signal_red', accentColor: '', flareCount: 3, flareHeight: 1.0, hasCarryHandle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Dual Pocket', values: { colorway: 'recon_green', accentColor: '', flareCount: 2, flareHeight: 0.85, hasCarryHandle: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Rescue 4-Pack', values: { colorway: 'rescue_amber', accentColor: '', flareCount: 4, flareHeight: 1.15, hasCarryHandle: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Active Arctic Beacon', values: { colorway: 'arctic_cyan', accentColor: '#00E5FF', flareCount: 3, flareHeight: 1.05, hasCarryHandle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Amber Quad', values: { colorway: 'rescue_amber', accentColor: '#FF9E2C', flareCount: 4, flareHeight: 0.90, hasCarryHandle: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_medkit_pouch', 'field_radio_transceiver', 'smoke_grenade_bundle', 'emergency_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['signal_red', 'rescue_amber', 'recon_green', 'arctic_cyan'], 'signal_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flareCount = clampInt(options.flareCount, 2, 4, 3);
    const flareHeight = clamp(options.flareHeight, 0.85, 1.20, 1.0);
    const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, flareCount, flareHeight, hasCarryHandle, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        signal_red: { casing: '#C93B4B', carrier: '#3A414A', rubber: '#282D35', metal: '#B8C4D0', brass: '#D4A24C', glow: '#FF453A', stripe: '#FFF6E5' },
        rescue_amber: { casing: '#E07A22', carrier: '#3E464F', rubber: '#262B32', metal: '#BAC5D1', brass: '#D4A24C', glow: '#FF9E2C', stripe: '#FFF6E5' },
        recon_green: { casing: '#3B8C5A', carrier: '#464D43', rubber: '#2A2F2A', metal: '#9AA5B1', brass: '#C49645', glow: '#5CE67A', stripe: '#E2C285' },
        arctic_cyan: { casing: '#2F6FD6', carrier: '#434C59', rubber: '#29303B', metal: '#C6D2DE', brass: '#D4A24C', glow: '#00E5FF', stripe: '#EEF5FB' }
    };
    const pal = PALETTES[colorway] || PALETTES.signal_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rFlare = 0.036 * S;
    const pitchX = rFlare * 2.38;
    const rackW = pitchX * (flareCount - 1) + rFlare * 2.75;
    const rackH = 0.165 * S;
    const rackD = rFlare * 2.70;
    const baseH = 0.036 * S;
    const tubeH = 0.295 * S * flareHeight;
    const tubeBaseY = baseH - 0.008 * S;
    const heroIndex = Math.floor((flareCount - 1) * 0.5);
    const heroX = (heroIndex - (flareCount - 1) * 0.5) * pitchX;
    const igniterY = tubeBaseY + tubeH + 0.036 * S;

    const L = strictLayout({
        S, flareCount, flareHeight, rFlare, pitchX,
        rackW, rackH, rackD, baseH, tubeH, tubeBaseY,
        rCap: rFlare * 1.10,
        rPin: 0.015 * S,
        rCore: rFlare * 0.54,
        rLed: 0.011 * S,
        heroIndex, heroX, igniterY,
        packCenterY: (tubeBaseY + tubeH) * 0.52,
        frontPlateZ: rackD * 0.5 + 0.008 * S
    });

    const matCarrier = makeMat('mat_flare_carrier', 'primary_surface', {
        color: pal.carrier, roughness: 0.82, metalness: 0.04, microKind: 'rubber', weathering: 'subtle'
    });
    const matRubber = makeMat('mat_flare_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.76, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matCasing = makeMat('mat_flare_casing', 'cloth_accent', {
        color: pal.casing, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_flare_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.48, metalness: 0.04
    });
    const matMetal = makeMat('mat_flare_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_flare_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_flare_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matLabelDecal = makeCanvasDecal('mat_flare_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.casing;
        ctx.fillRect(16, 16, w - 32, 48);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-IV FLARE', w * 0.5, 40, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('90S HIGH-VIS', w * 0.5, 92, w - 44);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#D4A24C' : '#282D35';
            ctx.fillRect(20 + i * 36, h - 38, 30, 18);
        }
    }, { width: 256, height: 160, roughness: 0.52, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.signal_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flare_carrier) matByName.mat_flare_carrier.color.set(p.carrier);
        if (matByName.mat_flare_rubber) matByName.mat_flare_rubber.color.set(p.rubber);
        if (matByName.mat_flare_casing) matByName.mat_flare_casing.color.set(p.casing);
        if (matByName.mat_flare_stripe) matByName.mat_flare_stripe.color.set(p.stripe);
        if (matByName.mat_flare_metal) matByName.mat_flare_metal.color.set(p.metal);
        if (matByName.mat_flare_brass) matByName.mat_flare_brass.color.set(p.brass);
        if (matByName.mat_flare_glow) {
            matByName.mat_flare_glow.color.set(g);
            setDayEmissive(matByName.mat_flare_glow, g, 0.42);
            setNightEmissive(matByName.mat_flare_glow, g, 1.65);
        }
    });

    // Primary: Rubberized base bumper plinth (grounded at y = 0)
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.018 * S, L.baseH, L.rackD + 0.016 * S, 0.010 * S, 2, 2.35));
    const baseMesh = makeMesh('flare_pack_base_bumper', baseGeo, matRubber);
    baseMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(markNamedPart(baseMesh));
    baseGeo.dispose();

    // Primary: Molded tactical holster carrier cradle
    const carrierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW, L.rackH, L.rackD, 0.014 * S, 2, 2.35));
    const carrierMesh = makeMesh('flare_pack_carrier_body', carrierGeo, matCarrier);
    carrierMesh.position.set(0, L.baseH + L.rackH * 0.5 - 0.008 * S, 0);
    animGroup.add(markNamedPart(carrierMesh));
    carrierGeo.dispose();

    // Secondary: Front recessed tactical plate + mounted spec decal
    const plateW = Math.min(L.rackW * 0.72, 0.165 * S);
    const plateH = L.rackH * 0.56;
    const plateD = 0.018 * S;
    const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.005 * S, 2, 2.4));
    const frontPlateMesh = makeMesh('flare_pack_front_plate', frontPlateGeo, matRubber);
    frontPlateMesh.position.set(0, L.baseH + L.rackH * 0.48 - 0.008 * S, L.rackD * 0.5 + plateD * 0.25);
    animGroup.add(markNamedPart(frontPlateMesh));
    frontPlateGeo.dispose();

    mountSurfaceDecal('flare_pack_spec_decal', frontPlateMesh, matLabelDecal, [plateW * 0.84, plateH * 0.80], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Secondary: Retention strap band & quick-release buckle across lower carrier
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.016 * S, 0.026 * S, L.rackD + 0.016 * S, 0.006 * S, 2, 2.3));
    const strapMesh = makeMesh('flare_pack_retention_strap', strapGeo, matRubber);
    strapMesh.position.set(0, L.baseH + L.rackH * 0.84 - 0.008 * S, 0);
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.020 * S, 0.005 * S, 2, 2.4));
    const buckleMesh = makeMesh('flare_pack_quick_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(0, L.baseH + L.rackH * 0.84 - 0.008 * S, L.rackD * 0.5 + 0.010 * S);
    animGroup.add(markNamedPart(buckleMesh));
    buckleGeo.dispose();

    // Back-3/4 Detail: Recessed MOLLE backplate & heavy brushed-steel belt clip
    const backRecessW = L.rackW * 0.78;
    const backRecessH = L.rackH * 0.68;
    const backPanelGeo = makeRecessedPanel(backRecessW, backRecessH, 0.018 * S, 0.012 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
    const backPanelMesh = makeMesh('flare_pack_molle_backplate', backPanelGeo, matRubber);
    backPanelMesh.position.set(0, L.baseH + L.rackH * 0.48 - 0.008 * S, -(L.rackD * 0.5 + 0.004 * S));
    animGroup.add(backPanelMesh);
    backPanelGeo.dispose();

    const clipPath = [
        [0, L.baseH + L.rackH * 0.80, -(L.rackD * 0.5 + 0.006 * S)],
        [0, L.baseH + L.rackH * 0.82, -(L.rackD * 0.5 + 0.026 * S)],
        [0, L.baseH + L.rackH * 0.28, -(L.rackD * 0.5 + 0.026 * S)],
        [0, L.baseH + L.rackH * 0.16, -(L.rackD * 0.5 + 0.034 * S)]
    ];
    const clipGeo = bakeConvexEdgeHighlight(makeTaperedTube(clipPath, 0.014 * S, 12, 8, { profile: 'strap', aspect: 0.35, widthHint: [1, 0, 0] }));
    animGroup.add(markNamedPart(makeMesh('flare_pack_belt_clip', clipGeo, matMetal)));
    clipGeo.dispose();

    // Asymmetry: Side LED telemetry pod on -X and striker pull-pin lug on +X
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.068 * S, 0.044 * S, 0.006 * S, 2, 2.3));
    const podMesh = makeMesh('flare_pack_status_pod', podGeo, matRubber);
    podMesh.position.set(-(L.rackW * 0.5 + 0.006 * S), L.baseH + L.rackH * 0.50 - 0.008 * S, 0);
    animGroup.add(podMesh);
    podGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
    const ledMesh = makeMesh('flare_pack_charge_led', ledGeo, matGlow, false);
    ledMesh.position.set(-(L.rackW * 0.5 + 0.018 * S), L.baseH + L.rackH * 0.58 - 0.008 * S, 0);
    animGroup.add(ledMesh);
    ledGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.038 * S, 0.036 * S, 0.006 * S, 2, 2.3));
    const lugMesh = makeMesh('flare_pack_striker_lug', lugGeo, matMetal);
    lugMesh.position.set(L.rackW * 0.5 + 0.006 * S, L.baseH + L.rackH * 0.54 - 0.008 * S, 0);
    animGroup.add(lugMesh);
    lugGeo.dispose();

    const ringPts = [];
    for (let k = 0; k <= 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        ringPts.push([L.rackW * 0.5 + 0.022 * S + Math.cos(a) * L.rPin, L.baseH + L.rackH * 0.36 - 0.008 * S + Math.sin(a) * L.rPin, 0]);
    }
    const pullRingGeo = makeTaperedTube(ringPts, 0.0042 * S, 14, 6, { closed: true });
    animGroup.add(makeMesh('flare_pack_pull_ring', pullRingGeo, matBrass));
    pullRingGeo.dispose();

    // Tertiary: 4 corner bolts on front carrier
    const boltGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.010 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const [bi, sx, sy] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
        const bolt = makeMesh(`flare_pack_corner_bolt_${bi}`, boltGeo, matMetal);
        bolt.position.set(sx * (L.rackW * 0.43), L.baseH + L.rackH * (0.48 + sy * 0.34) - 0.008 * S, L.rackD * 0.5 + 0.003 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Modular Flare Cylinders (flareCount: 2..4)
    const flareBodyGeo = makeLatheProfile([
        [0, 0], [L.rFlare * 0.88, 0], [L.rFlare, 0.012 * S],
        [L.rFlare, L.tubeH * 0.78], [L.rFlare * 1.05, L.tubeH * 0.82],
        [L.rFlare * 1.05, L.tubeH * 0.90], [L.rFlare * 0.94, L.tubeH], [0, L.tubeH]
    ], 16);
    const gripSleeveGeo = makeLatheProfile([
        [L.rFlare * 0.96, L.tubeH * 0.46], [L.rFlare * 1.09, L.tubeH * 0.48],
        [L.rFlare * 1.09, L.tubeH * 0.64], [L.rFlare * 0.96, L.tubeH * 0.66]
    ], 14);
    const stripeBandGeo = makeLatheProfile([
        [L.rFlare * 0.98, L.tubeH * 0.68], [L.rFlare * 1.04, L.tubeH * 0.69],
        [L.rFlare * 1.04, L.tubeH * 0.76], [L.rFlare * 0.98, L.tubeH * 0.77]
    ], 16);
    const crimpCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFlare * 0.92, L.tubeH * 0.90], [L.rFlare * 1.12, L.tubeH * 0.92],
        [L.rFlare * 1.12, L.tubeH * 0.99], [L.rFlare * 0.90, L.tubeH * 1.01]
    ], 14));
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.tubeH * 0.98], [L.rCap, L.tubeH * 0.98],
        [L.rCap, L.tubeH + 0.024 * S], [L.rCap * 0.84, L.tubeH + 0.036 * S], [0, L.tubeH + 0.038 * S]
    ], 14));

    for (let i = 0; i < L.flareCount; i++) {
        const fx = (i - (L.flareCount - 1) * 0.5) * L.pitchX;
        const isHero = i === L.heroIndex;
        const yLift = isHero ? 0.018 * S : 0;

        const body = makeMesh(`flare_tube_${i + 1}`, flareBodyGeo, matCasing);
        body.position.set(fx, L.tubeBaseY + yLift, 0);
        animGroup.add(markNamedPart(body));

        const sleeve = makeMesh(`flare_grip_sleeve_${i + 1}`, gripSleeveGeo, matRubber);
        sleeve.position.set(fx, L.tubeBaseY + yLift, 0);
        animGroup.add(sleeve);

        const stripe = makeMesh(`flare_hazard_band_${i + 1}`, stripeBandGeo, matStripe);
        stripe.position.set(fx, L.tubeBaseY + yLift, 0);
        animGroup.add(stripe);

        const crimp = makeMesh(`flare_crimp_collar_${i + 1}`, crimpCollarGeo, matMetal);
        crimp.position.set(fx, L.tubeBaseY + yLift, 0);
        animGroup.add(crimp);

        if (!isHero) {
            const cap = makeMesh(`flare_striker_cap_${i + 1}`, capGeo, matRubber);
            cap.position.set(fx, L.tubeBaseY + yLift, 0);
            animGroup.add(cap);
        }
    }
    flareBodyGeo.dispose();
    gripSleeveGeo.dispose();
    stripeBandGeo.dispose();
    crimpCollarGeo.dispose();
    capGeo.dispose();

    // Hero Center Flare: Vented igniter shroud + core_pivot energy core
    const heroTopY = L.tubeBaseY + 0.018 * S + L.tubeH;
    const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFlare * 0.72, heroTopY - 0.008 * S], [L.rCap * 1.04, heroTopY - 0.004 * S],
        [L.rCap * 1.04, heroTopY + 0.022 * S], [L.rFlare * 0.78, heroTopY + 0.026 * S],
        [L.rFlare * 0.64, heroTopY + 0.010 * S]
    ], 14));
    const shroudMesh = makeMesh('flare_igniter_shroud', shroudGeo, matBrass);
    shroudMesh.position.set(L.heroX, 0, 0);
    animGroup.add(markNamedPart(shroudMesh));
    shroudGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.heroX, heroTopY + 0.018 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0 }
    });
    const igniterCoreGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rCore * 0.90, -0.008 * S], [L.rCore, 0.012 * S],
        [L.rCore * 0.65, 0.032 * S], [0, 0.038 * S]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('flare_igniter_core', igniterCoreGeo, matGlow, false)));
    igniterCoreGeo.dispose();

    const prongGeo = makeRoundedBox(0.007 * S, 0.032 * S, 0.009 * S, 0.002 * S, 1, 2.2);
    for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2;
        const prong = makeMesh(`flare_igniter_prong_${k + 1}`, prongGeo, matMetal);
        prong.position.set(Math.cos(a) * L.rFlare * 0.86, 0.012 * S, Math.sin(a) * L.rFlare * 0.86);
        prong.rotation.y = -a;
        corePivot.add(prong);
    }
    prongGeo.dispose();

    // Optional Structure: Top tactical carry bail handle & side anchor brackets
    if (hasCarryHandle) {
        const handleY = L.tubeBaseY + L.tubeH + 0.088 * S;
        const handleX = L.rackW * 0.5 - 0.012 * S;
        const handlePts = [
            [-handleX, L.baseH + L.rackH * 0.72, 0],
            [-handleX - 0.014 * S, L.baseH + L.rackH * 0.98, 0],
            [-handleX * 0.65, handleY, 0],
            [0, handleY + 0.012 * S, 0],
            [handleX * 0.65, handleY, 0],
            [handleX + 0.014 * S, L.baseH + L.rackH * 0.98, 0],
            [handleX, L.baseH + L.rackH * 0.72, 0]
        ];
        const bailGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, 0.0095 * S, 18, 8, { profile: 'round' }));
        animGroup.add(markNamedPart(makeMesh('flare_pack_carry_handle', bailGeo, matMetal)));
        bailGeo.dispose();

        const handleGripGeo = makeRoundedBox(L.rackW * 0.44, 0.026 * S, 0.028 * S, 0.009 * S, 2, 2.3);
        const handleGrip = makeMesh('flare_pack_handle_grip', handleGripGeo, matRubber);
        handleGrip.position.set(0, handleY + 0.010 * S, 0);
        animGroup.add(markNamedPart(handleGrip));
        handleGripGeo.dispose();

        const bracketGeo = makeRoundedBox(0.018 * S, 0.032 * S, 0.030 * S, 0.005 * S, 1, 2.2);
        for (const [si, sgn] of [[1, -1], [2, 1]]) {
            const br = makeMesh(`flare_pack_handle_bracket_${si}`, bracketGeo, matBrass);
            br.position.set(sgn * (L.rackW * 0.5 + 0.002 * S), L.baseH + L.rackH * 0.76 - 0.008 * S, 0);
            animGroup.add(br);
        }
        bracketGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.packCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_emitter', corePivot, [0, 0.036 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_flare_pack_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}