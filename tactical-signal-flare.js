// Asset: tactical_signal_flare | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical signal flare pickup with hinged striker cap, pull-ring pin, recessed charge gauge,
// 512px hazard stencil decal, folding tripod stand, and glowing phosphor ignition core.

export const meta = {
    id: 'tactical_signal_flare',
    name: 'Tactical Signal Flare',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_consumable', 'signal_beacon'],
    sceneTags: ['flare', 'signal', 'tactical', 'military', 'rescue', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_red', options: ['rescue_red', 'olive_tactical', 'hazard_amber', 'arctic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        hasTripodStand: { type: 'boolean', group: 'structure', default: true },
        capOpen: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rescue Signal Flare', values: { colorway: 'rescue_red', accentColor: '', bodyHeight: 0.44, hasTripodStand: true, capOpen: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stowed Olive Flare', values: { colorway: 'olive_tactical', accentColor: '', bodyHeight: 0.34, hasTripodStand: false, capOpen: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Beacon Flare', values: { colorway: 'hazard_amber', accentColor: '', bodyHeight: 0.54, hasTripodStand: true, capOpen: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Ignition Beacon', values: { colorway: 'rescue_red', accentColor: '#FF3B6B', bodyHeight: 0.48, hasTripodStand: true, capOpen: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Handheld Arctic Flare', values: { colorway: 'arctic_cobalt', accentColor: '#00E5FF', bodyHeight: 0.40, hasTripodStand: false, capOpen: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_smoke_grenade', 'emergency_med_stim', 'military_ammo_crate', 'field_radio_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeVolumetricShellPair,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_red', 'olive_tactical', 'hazard_amber', 'arctic_cobalt'], 'rescue_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.34, 0.56, 0.44);
    const hasTripodStand = options.hasTripodStand !== undefined ? Boolean(options.hasTripodStand) : true;
    const capOpen = options.capOpen !== undefined ? Boolean(options.capOpen) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, hasTripodStand, capOpen, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        rescue_red: { body: '#C93B4B', grip: '#2D323A', steel: '#5B6572', brass: '#D4A24C', core: '#FF453A', stripe: '#F4C430' },
        olive_tactical: { body: '#4D6443', grip: '#2A2E2B', steel: '#4D555E', brass: '#C79A4B', core: '#FF9E2C', stripe: '#E8C547' },
        hazard_amber: { body: '#D9822B', grip: '#2C3138', steel: '#525B66', brass: '#DFB054', core: '#FF6B00', stripe: '#1E2228' },
        arctic_cobalt: { body: '#2F6FD6', grip: '#2C3440', steel: '#9BA8B8', brass: '#D4A24C', core: '#00E5FF', stripe: '#F2F6FA' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_red;
    const coreHex = resolveHex(accentColor, pal.core);

    const bodyH = bodyHeight * S;
    const baseH = 0.048 * S;
    const rBody = 0.060 * S;
    const rCollar = rBody * 1.15;
    const gripY1 = baseH + bodyH * 0.44;
    const upperY1 = baseH + bodyH;
    const collarY0 = upperY1 - 0.012 * S;
    const collarY1 = upperY1 + 0.048 * S;
    const nozzleTopY = collarY1 + 0.024 * S;

    const L = strictLayout({
        S,
        bodyH,
        baseH,
        rBody,
        rCollar,
        rCap: rCollar * 0.94,
        rCore: rBody * 0.56,
        rFoot: 0.014 * S,
        gripY1,
        upperY1,
        collarY0,
        collarY1,
        nozzleTopY,
        capH: 0.052 * S,
        tripodSpread: rBody * 2.35,
        tripodMountY: baseH + 0.028 * S
    });

    const matBody = makeMat('mat_flare_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matGrip = makeMat('mat_flare_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_flare_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_flare_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_flare_glass', 'glass_clear', {
        color: '#BCE8FF', roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_flare_core', 'emissive_core', {
        color: coreHex, roughness: 0.16, metalness: 0.06,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matFlameHalo = makeMat('mat_flare_halo', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.0,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.65,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_flare_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.stripe;
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 64, 14);
            ctx.lineTo(i * 64 + 32, 14);
            ctx.lineTo(i * 64 + 14, 58);
            ctx.lineTo(i * 64 - 18, 58);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(0, 0, 10, h);
        ctx.fillRect(w - 10, 0, 10, h);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SIGNAL FLARE', w * 0.5, h * 0.36, w - 44);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 42px monospace';
        ctx.fillText('MK-IV // 180S', w * 0.5, h * 0.58, w - 44);
        ctx.strokeStyle = '#9BA8B8';
        ctx.lineWidth = 4;
        ctx.strokeRect(24, h * 0.72, w - 48, h * 0.18);
        ctx.fillStyle = '#D8E2EC';
        ctx.font = 'bold 30px monospace';
        ctx.fillText('PULL PIN - IGNITE', w * 0.5, h * 0.81, w - 64);
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.08, transparent: true });

    const matCapDecal = makeCanvasDecal('mat_flare_cap_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1F242B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.19);
        ctx.lineTo(w * 0.76, h * 0.68);
        ctx.lineTo(w * 0.24, h * 0.68);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1F242B';
        ctx.font = 'bold 120px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', w * 0.5, h * 0.52, w * 0.35);
    }, { size: 256, roughness: 0.45, metalness: 0.08, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_red;
        const glow = rHex(applied.accentColor, p.core);
        if (matByName.mat_flare_body) matByName.mat_flare_body.color.set(p.body);
        if (matByName.mat_flare_grip) matByName.mat_flare_grip.color.set(p.grip);
        if (matByName.mat_flare_steel) matByName.mat_flare_steel.color.set(p.steel);
        if (matByName.mat_flare_brass) matByName.mat_flare_brass.color.set(p.brass);
        if (matByName.mat_flare_core) {
            matByName.mat_flare_core.color.set(glow);
            setDayEmissive(matByName.mat_flare_core, glow, 0.45);
            setNightEmissive(matByName.mat_flare_core, glow, 1.65);
        }
        if (matByName.mat_flare_halo) {
            matByName.mat_flare_halo.color.set(glow);
            setDayEmissive(matByName.mat_flare_halo, glow, 0.65);
            setNightEmissive(matByName.mat_flare_halo, glow, 1.85);
        }
    });

    // Primary Massing: Weighted Rubber Base Bumper -> Knurled Grip -> Painted Canister -> Ignition Collar
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBody * 1.04, 0],
        [L.rBody * 1.13, 0.010 * S],
        [L.rBody * 1.13, L.baseH - 0.010 * S],
        [L.rBody * 1.06, L.baseH],
        [0, L.baseH]
    ], 16));
    const baseMesh = markNamedPart(makeMesh('flare_base_bumper', baseGeo, matGrip));
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const gripGeo = makeLatheProfile([
        [0, L.baseH - 0.008 * S],
        [L.rBody * 1.02, L.baseH - 0.008 * S],
        [L.rBody * 1.03, L.gripY1 + 0.008 * S],
        [0, L.gripY1 + 0.008 * S]
    ], 16);
    const gripMesh = markNamedPart(makeMesh('flare_grip_sleeve', gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripSpan = L.gripY1 - L.baseH;
    for (let i = 0; i < 4; i++) {
        const ry = L.baseH + gripSpan * (0.18 + i * 0.21);
        const ribGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBody * 1.00, ry - 0.009 * S],
            [L.rBody * 1.09, ry - 0.006 * S],
            [L.rBody * 1.09, ry + 0.006 * S],
            [L.rBody * 1.00, ry + 0.009 * S]
        ], 16));
        animGroup.add(makeMesh(`flare_grip_rib_${i + 1}`, ribGeo, matGrip));
        ribGeo.dispose();
    }

    const waistGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody * 0.96, L.gripY1 - 0.012 * S],
        [L.rBody * 1.11, L.gripY1 - 0.008 * S],
        [L.rBody * 1.11, L.gripY1 + 0.012 * S],
        [L.rBody * 0.96, L.gripY1 + 0.016 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('flare_waist_band', waistGeo, matSteel)));
    waistGeo.dispose();

    const upperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.gripY1 - 0.008 * S],
        [L.rBody, L.gripY1 - 0.008 * S],
        [L.rBody, L.upperY1 - 0.014 * S],
        [L.rBody * 0.94, L.upperY1 + 0.006 * S],
        [0, L.upperY1 + 0.006 * S]
    ], 18));
    const upperMesh = markNamedPart(makeMesh('flare_upper_body', upperGeo, matBody));
    animGroup.add(upperMesh);
    upperGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.collarY0],
        [L.rBody * 0.96, L.collarY0],
        [L.rCollar, L.collarY0 + 0.012 * S],
        [L.rCollar, L.collarY1 - 0.008 * S],
        [L.rCollar * 0.92, L.collarY1],
        [L.rBody * 0.64, L.collarY1],
        [L.rBody * 0.58, L.collarY1 - 0.018 * S],
        [0, L.collarY1 - 0.018 * S]
    ], 18));
    const collarMesh = markNamedPart(makeMesh('flare_ignition_collar', collarGeo, matSteel));
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // Secondary Detailing: Brass Vent Crown, Radial Shroud Fins, Collar Bolts
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.collarY1 - 0.014 * S],
        [L.rBody * 0.68, L.collarY1 - 0.014 * S],
        [L.rBody * 0.78, L.collarY1 + 0.004 * S],
        [L.rBody * 0.74, L.nozzleTopY],
        [L.rCore * 0.96, L.nozzleTopY],
        [L.rCore * 0.84, L.collarY1 - 0.006 * S],
        [0, L.collarY1 - 0.006 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('flare_vent_crown', crownGeo, matBrass)));
    crownGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.026 * S, 0.016 * S, 0.002 * S, 1, 2.4));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const fin = makeMesh(`flare_vent_fin_${i + 1}`, finGeo, matSteel);
        fin.position.set(Math.sin(ang) * L.rBody * 0.76, L.collarY1 + 0.008 * S, Math.cos(ang) * L.rBody * 0.76);
        fin.rotation.y = ang;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.010 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const bolt = makeMesh(`flare_collar_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.sin(ang) * (L.rCollar - 0.001 * S), (L.collarY0 + L.collarY1) * 0.5 + 0.003 * S, Math.cos(ang) * (L.rCollar - 0.001 * S));
        bolt.rotation.y = ang;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Front (+Z) Chamfered Tactical Stencil Plaque + 512px Hazard Decal
    const upperMidY = (L.gripY1 + L.upperY1) * 0.5 + 0.006 * S;
    const plateH = Math.min(0.115 * S, (L.upperY1 - L.gripY1) * 0.62);
    const plateW = L.rBody * 1.18;
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.018 * S, 0.004 * S, 2, 2.5));
    const plateMesh = markNamedPart(makeMesh('flare_stencil_plate', plateGeo, matSteel));
    plateMesh.position.set(0, upperMidY, L.rBody - 0.002 * S);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    mountSurfaceDecal('flare_stencil_decal', plateMesh, matStencilDecal, [plateW * 0.88, plateH * 0.88], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045 * S, conformToSurface: false, parent: animGroup
    });

    // Right (+X) Recessed Charge-Indicator Sight Window (Hero front-3/4 visibility)
    const gaugeH = Math.min(0.105 * S, (L.upperY1 - L.gripY1) * 0.56);
    const gaugeW = 0.038 * S;
    const gaugeD = 0.022 * S;
    const gaugeGeo = bakeConvexEdgeHighlight(makeRecessedPanel(gaugeD, gaugeH, gaugeW, 0.007 * S, 0.010 * S, 0.003 * S, { upAxis: '+x' }));
    const gaugeMesh = markNamedPart(makeMesh('flare_charge_housing', gaugeGeo, matSteel));
    gaugeMesh.position.set(L.rBody + 0.002 * S, upperMidY, 0);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const barGeo = makeRoundedBox(0.006 * S, gaugeH * 0.68, gaugeW * 0.44, 0.002 * S, 1, 2.4);
    const barMesh = markNamedPart(makeMesh('flare_charge_bar', barGeo, matCore, false));
    barMesh.position.set(L.rBody + 0.006 * S, upperMidY, 0);
    animGroup.add(barMesh);
    barGeo.dispose();

    const lensGeo = makeRoundedBox(0.003 * S, gaugeH * 0.74, gaugeW * 0.56, 0.001 * S, 1, 2.2);
    const lensMesh = makeMesh('flare_charge_lens', lensGeo, matGlass, false);
    lensMesh.position.set(L.rBody + 0.012 * S, upperMidY, 0);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    // Left (-X) Safety Pull-Ring Pin Assembly
    const pinY = (L.collarY0 + L.collarY1) * 0.5 + 0.004 * S;
    const pinBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.012 * S, 0.022 * S], [0.009 * S, 0.026 * S], [0, 0.026 * S]
    ], 10));
    pinBossGeo.rotateZ(Math.PI * 0.5);
    const pinBoss = markNamedPart(makeMesh('flare_pin_boss', pinBossGeo, matBrass));
    pinBoss.position.set(-L.rCollar + 0.006 * S, pinY, 0);
    animGroup.add(pinBoss);
    pinBossGeo.dispose();

    const ringPts = [];
    const rPull = 0.026 * S;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ringPts.push([
            -L.rCollar - 0.014 * S - rPull * (1 - Math.cos(a)) * 0.88,
            pinY - rPull * 0.92 + Math.sin(a) * rPull * 0.92,
            Math.cos(a) * 0.005 * S
        ]);
    }
    const pullRingGeo = makeTaperedTube(ringPts, 0.0042 * S, 18, 6, { closed: true });
    animGroup.add(markNamedPart(makeMesh('flare_pull_ring', pullRingGeo, matBrass)));
    pullRingGeo.dispose();

    // Back (-Z) Spring-Steel Tactical Belt Clip & Lower Lanyard Bail (Back-3/4 Polish)
    const clipMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.032 * S, 0.018 * S, 0.004 * S, 1, 2.4));
    const clipMount = markNamedPart(makeMesh('flare_belt_clip_mount', clipMountGeo, matSteel));
    clipMount.position.set(0, L.upperY1 - 0.042 * S, -L.rBody - 0.002 * S);
    animGroup.add(clipMount);
    clipMountGeo.dispose();

    const clipPts = [
        [0, L.upperY1 - 0.038 * S, -L.rBody - 0.006 * S],
        [0, L.upperY1 - 0.048 * S, -L.rBody - 0.024 * S],
        [0, L.gripY1 + 0.028 * S, -L.rBody - 0.026 * S],
        [0, L.gripY1 + 0.004 * S, -L.rBody - 0.016 * S],
        [0, L.gripY1 - 0.012 * S, -L.rBody - 0.026 * S]
    ];
    const clipGeo = bakeConvexEdgeHighlight(makeTaperedTube(clipPts, 0.009 * S, 14, 6, { profile: 'strap', aspect: 0.36 }));
    animGroup.add(markNamedPart(makeMesh('flare_belt_clip_tongue', clipGeo, matSteel)));
    clipGeo.dispose();

    const bailPts = [
        [-0.018 * S, L.baseH * 0.52, -L.rBody * 1.02],
        [-0.020 * S, L.baseH * 0.44, -L.rBody * 1.34],
        [0, L.baseH * 0.36, -L.rBody * 1.44],
        [0.020 * S, L.baseH * 0.44, -L.rBody * 1.34],
        [0.018 * S, L.baseH * 0.52, -L.rBody * 1.02]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0045 * S, 12, 6);
    animGroup.add(makeMesh('flare_lanyard_bail', bailGeo, matBrass));
    bailGeo.dispose();

    // Standard Energy Core Pivot (`core_pivot`) + Ignited Phosphor Flame Bud
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY1 + 0.004 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });

    const coreGeo = makeLatheProfile([
        [0, -0.008 * S],
        [L.rCore * 0.88, -0.008 * S],
        [L.rCore * 0.94, 0.012 * S],
        [L.rCore * 0.62, 0.026 * S],
        [0, 0.032 * S]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('flare_phosphor_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    if (capOpen) {
        const flameGeo = makeLatheProfile([
            [0, 0.014 * S],
            [L.rCore * 0.56, 0.022 * S],
            [L.rCore * 0.68, 0.048 * S],
            [L.rCore * 0.36, 0.088 * S],
            [0, 0.118 * S]
        ], 12);
        const flamePair = makeVolumetricShellPair('flare_ignition_flame', flameGeo, matCore, matFlameHalo, {
            coreScale: 0.66, gltfSafeOpaqueCore: true
        });
        corePivot.add(flamePair.group);
        flameGeo.dispose();
    }

    // Articulated Hinged Striker Cap (`cap_pivot` zeroed, preview angle in `cap_open_offset`)
    const capPivot = mountPivotAtLocal('cap_pivot', animGroup, [0, L.collarY1 + 0.002 * S, -L.rCollar * 0.96], {
        role: 'hinge_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-125, 0] },
        defaultOpenRatio: capOpen ? 1 : 0
    });

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.4));
    const hingeBlock = makeMesh('flare_cap_hinge_knuckle', hingeGeo, matBrass);
    hingeBlock.position.set(0, L.collarY1 - 0.002 * S, -L.rCollar * 0.96);
    animGroup.add(hingeBlock);
    hingeGeo.dispose();

    const capOffset = makeOffsetGroup(capPivot, 'cap_open_offset', { rot: [capOpen ? -1.92 : 0, 0, 0] });

    const capArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.024 * S, 0.003 * S, 1, 2.3));
    const capArm = makeMesh('flare_cap_hinge_arm', capArmGeo, matSteel);
    capArm.position.set(0, 0.008 * S, 0.012 * S);
    capOffset.add(capArm);
    capArmGeo.dispose();

    const capDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCap * 0.84, 0],
        [L.rCap, 0.004 * S],
        [L.rCap, L.capH * 0.56],
        [L.rCap * 0.86, L.capH * 0.88],
        [L.rCap * 0.72, L.capH],
        [0, L.capH]
    ], 16));
    const capDome = markNamedPart(makeMesh('flare_striker_cap', capDomeGeo, matGrip));
    capDome.position.set(0, 0, L.rCollar * 0.96);
    capOffset.add(capDome);
    capDomeGeo.dispose();

    const capRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCap * 0.96, 0.004 * S],
        [L.rCap * 1.06, 0.008 * S],
        [L.rCap * 1.06, 0.022 * S],
        [L.rCap * 0.96, 0.026 * S]
    ], 16));
    const capRim = makeMesh('flare_striker_rim', capRimGeo, matBrass);
    capRim.position.set(0, 0, L.rCollar * 0.96);
    capOffset.add(capRim);
    capRimGeo.dispose();

    const capLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.3));
    const capLatch = makeMesh('flare_cap_latch_tab', capLatchGeo, matBrass);
    capLatch.position.set(0, 0.012 * S, L.rCollar * 0.96 + L.rCap + 0.004 * S);
    capOffset.add(capLatch);
    capLatchGeo.dispose();

    mountSurfaceDecal('flare_cap_warning_decal', capDome, matCapDecal, [L.rCap * 1.24, L.rCap * 1.24], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: false, parent: capOffset
    });

    // Optional Folding Wire Tripod Stabilizer Stand (Flat Floor Contact at y = 0)
    if (hasTripodStand) {
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.4));
        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rFoot, 0], [L.rFoot * 1.08, 0.008 * S], [L.rFoot * 0.72, 0.016 * S], [0, 0.016 * S]
        ], 10));

        for (let i = 0; i < 3; i++) {
            const ang = (i * 120 + 30) * (Math.PI / 180);
            const sx = Math.sin(ang);
            const cz = Math.cos(ang);

            const lug = makeMesh(`flare_tripod_lug_${i + 1}`, lugGeo, matSteel);
            lug.position.set(sx * (L.rBody * 1.04), L.tripodMountY, cz * (L.rBody * 1.04));
            lug.rotation.y = ang;
            animGroup.add(lug);

            const pTop = [sx * (L.rBody * 1.06), L.tripodMountY, cz * (L.rBody * 1.06)];
            const pFoot = [sx * L.tripodSpread, 0.012 * S, cz * L.tripodSpread];
            makeStrutBetween(`flare_tripod_leg_${i + 1}`, pTop, pFoot, [0.0065 * S, 0.0055 * S], matSteel, {
                embedA: 0.008 * S, embedB: 0.006 * S, radialSeg: 8, parent: animGroup
            });

            const foot = makeMesh(`flare_tripod_foot_${i + 1}`, footGeo, matGrip);
            foot.position.set(pFoot[0], 0, pFoot[2]);
            animGroup.add(foot);
        }
        lugGeo.dispose();
        footGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('pickup_center', animGroup, [0, L.baseH + L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('nozzle_fx', animGroup, [0, L.nozzleTopY + 0.012 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([baseMesh, gripMesh, upperMesh, collarMesh], {
        name: 'col_flare_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup'
    });
    if (hasTripodStand) {
        addCollider({
            name: 'col_flare_stand', type: 'box', parentNode: animGroup,
            center: [0, L.baseH * 0.65, 0], halfExtents: [L.tripodSpread, L.baseH * 0.65, L.tripodSpread],
            layer: 'pickup'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}