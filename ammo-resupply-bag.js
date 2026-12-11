// Asset: ammo_resupply_bag | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical Vinyl-Chibi Ammo Resupply Bag with MOLLE Webbing, Brass Bandolier & Status Beacon
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'ammo_resupply_bag',
    name: 'Ammo Resupply Bag',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'ammo_resupply'],
    sceneTags: ['ammo', 'resupply', 'bag', 'tactical', 'loot', 'pickup', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'coyote_tan', 'urban_slate', 'hazard_rescue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bagWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasSidePouches: { type: 'boolean', group: 'structure', default: true },
        hasBandolier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Olive Resupply', values: { colorway: 'olive_drab', accentColor: '', bagWidth: 1.0, hasSidePouches: true, hasBandolier: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Patrol Satchel', values: { colorway: 'coyote_tan', accentColor: '', bagWidth: 0.85, hasSidePouches: false, hasBandolier: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Heavy Squad Ammo Pack', values: { colorway: 'olive_drab', accentColor: '#FF9E2C', bagWidth: 1.20, hasSidePouches: true, hasBandolier: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Night-Ops Beacon Pack', values: { colorway: 'urban_slate', accentColor: '#00E5FF', bagWidth: 1.05, hasSidePouches: true, hasBandolier: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hazard Drop Resupply', values: { colorway: 'hazard_rescue', accentColor: '#FF3B6B', bagWidth: 0.92, hasSidePouches: true, hasBandolier: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_medkit_case', 'armored_ammo_crate', 'frag_grenade_bundle', 'field_radio_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'coyote_tan', 'urban_slate', 'hazard_rescue'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bagWidth = clamp(options.bagWidth, 0.82, 1.22, 1.0);
    const hasSidePouches = options.hasSidePouches !== undefined ? Boolean(options.hasSidePouches) : true;
    const hasBandolier = options.hasBandolier !== undefined ? Boolean(options.hasBandolier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bagWidth, hasSidePouches, hasBandolier, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        olive_drab: { canvas: '#4B5D3B', rubber: '#2B3036', leather: '#5A3A22', steel: '#525964', brass: '#D4A24C', beacon: '#FF9E2C', stencil: '#F2E8CF' },
        coyote_tan: { canvas: '#9B7D56', rubber: '#332E29', leather: '#5E3D24', steel: '#4B525C', brass: '#D9A84E', beacon: '#FF9E2C', stencil: '#2A2520' },
        urban_slate: { canvas: '#455161', rubber: '#232830', leather: '#3B424D', steel: '#6D7785', brass: '#D4A24C', beacon: '#00E5FF', stencil: '#E6EEF8' },
        hazard_rescue: { canvas: '#C44536', rubber: '#282C32', leather: '#4D2B22', steel: '#58606B', brass: '#E2B44F', beacon: '#FF3B6B', stencil: '#FFF6E5' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const bodyW = 0.42 * bagWidth * S;
    const bodyH = 0.23 * S;
    const bodyD = 0.25 * S;
    const baseH = 0.036 * S;
    const flapH = 0.056 * S;
    const topDeckY = baseH + bodyH + flapH;

    const L = strictLayout({
        S, bagWidth, bodyW, bodyH, bodyD, baseH, flapH, topDeckY,
        frontPocketW: bodyW * 0.54,
        frontPocketH: bodyH * 0.54,
        frontPocketD: 0.056 * S,
        strapX: bodyW * 0.36,
        strapW: 0.028 * S,
        pouchW: 0.062 * S,
        pouchH: bodyH * 0.64,
        pouchD: bodyD * 0.58,
        rCasing: 0.0085 * S,
        rRing: 0.018 * S,
        rLed: 0.015 * S,
        beaconX: -bodyW * 0.32,
        beaconY: topDeckY + 0.016 * S,
        beaconZ: bodyD * 0.24
    });

    const matCanvas = makeMat('mat_bag_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRubber = makeMat('mat_bag_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.72, metalness: 0.04, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_bag_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.64, metalness: 0.04, microKind: 'leather'
    });
    const matSteel = makeMat('mat_bag_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bag_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBeacon = makeMat('mat_bag_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_bag_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        for (let i = 0; i < 3; i++) {
            const bx = 76 + i * 38;
            ctx.beginPath();
            ctx.moveTo(bx, 186);
            ctx.lineTo(bx, 96);
            ctx.quadraticCurveTo(bx + 11, 56, bx + 22, 96);
            ctx.lineTo(bx + 22, 186);
            ctx.closePath();
            ctx.fill();
            ctx.fillRect(bx - 2, 194, 26, 10);
        }
        ctx.font = '900 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('AMMO', 210, 106, w - 242);
        ctx.font = '700 32px monospace';
        ctx.fillText('RESUPPLY // 5.56', 210, 168, w - 242);
    }, { width: 512, height: 256, roughness: 0.58, metalness: 0.02 });

    const matRearTag = makeCanvasDecal('mat_bag_rear_tag', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#232830';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.stencil;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = pal.stencil;
        ctx.font = '800 40px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UNIT-04 // SUPPLY', w * 0.5, h * 0.42, w - 60);
        ctx.font = '700 26px monospace';
        ctx.fillText('HANDLE WITH CARE', w * 0.5, h * 0.72, w - 60);
    }, { width: 512, height: 192, roughness: 0.62, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const glow = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bag_canvas) matByName.mat_bag_canvas.color.set(p.canvas);
        if (matByName.mat_bag_rubber) matByName.mat_bag_rubber.color.set(p.rubber);
        if (matByName.mat_bag_leather) matByName.mat_bag_leather.color.set(p.leather);
        if (matByName.mat_bag_steel) matByName.mat_bag_steel.color.set(p.steel);
        if (matByName.mat_bag_brass) matByName.mat_bag_brass.color.set(p.brass);
        if (matByName.mat_bag_beacon) {
            matByName.mat_bag_beacon.color.set(glow);
            setDayEmissive(matByName.mat_bag_beacon, glow, 0.35);
            setNightEmissive(matByName.mat_bag_beacon, glow, 1.45);
        }
    });

    // 1. Primary Structure: Rubber Base Tray, Corner Bumpers, Main Canvas Hull, Domed Top Flap
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, L.baseH, L.bodyD + 0.016 * S, 0.012 * S, 2, 2.35));
    const baseMesh = markNamedPart(makeMesh('bag_rubber_base', baseGeo, matRubber));
    baseMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.044 * S, 0.052 * S, 0.014 * S, 2, 2.4));
    const cornerSigns = [[-1, 1], [1, 1], [-1, -1], [1, -1]];
    for (let i = 0; i < cornerSigns.length; i++) {
        const [sx, sz] = cornerSigns[i];
        const bumper = makeMesh(`bag_corner_bumper_${i + 1}`, bumperGeo, matRubber);
        bumper.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), L.baseH * 0.55, sz * (L.bodyD * 0.5 - 0.008 * S));
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH + 0.014 * S, L.bodyD, 0.036 * S, { segments: 3, smoothness: 2.35, taper: 0.93 });
    const bodyMesh = markNamedPart(makeMesh('bag_main_body', bodyGeo, matCanvas));
    bodyMesh.position.set(0, L.baseH + (L.bodyH - 0.010 * S) * 0.5, 0);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const flapGeo = makeRoundedBox(L.bodyW + 0.016 * S, L.flapH + 0.016 * S, L.bodyD + 0.016 * S, 0.024 * S, { segments: 3, smoothness: 2.4, taper: 0.92 });
    const flapMesh = markNamedPart(makeMesh('bag_top_flap', flapGeo, matCanvas));
    flapMesh.position.set(0, L.baseH + L.bodyH + (L.flapH - 0.016 * S) * 0.5, 0);
    animGroup.add(flapMesh);
    flapGeo.dispose();

    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, 0.016 * S, L.bodyD + 0.024 * S, 0.008 * S, 2, 2.3));
    const trimMesh = makeMesh('bag_flap_trim', trimGeo, matLeather);
    trimMesh.position.set(0, L.baseH + L.bodyH - 0.006 * S, 0);
    animGroup.add(trimMesh);
    trimGeo.dispose();

    const zipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.010 * S, 0.010 * S, L.bodyD + 0.010 * S, 0.004 * S, 1, 2.4));
    const zipMesh = makeMesh('bag_zipper_track', zipGeo, matSteel);
    zipMesh.position.set(0, L.baseH + L.bodyH - 0.018 * S, 0);
    animGroup.add(zipMesh);
    zipGeo.dispose();

    const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.030 * S, 0.008 * S, 0.003 * S, 1, 2.3));
    for (const [tag, px, tilt] of [['l', 0.045 * S, 0.14], ['r', -0.045 * S, -0.16]]) {
        const pull = makeMesh(`bag_zipper_pull_${tag}`, pullGeo, matBrass);
        pull.position.set(px, L.baseH + L.bodyH - 0.030 * S, L.bodyD * 0.5 + 0.009 * S);
        pull.rotation.set(0.22, 0, tilt);
        animGroup.add(pull);
    }
    pullGeo.dispose();

    // 2. Front Admin Pocket + Crisp Stencil Decal
    const frontPocketGeo = makeRoundedBox(L.frontPocketW, L.frontPocketH, L.frontPocketD, 0.014 * S, 2, 2.35);
    const frontPocketMesh = markNamedPart(makeMesh('bag_front_pocket', frontPocketGeo, matCanvas));
    frontPocketMesh.position.set(0, L.baseH + L.bodyH * 0.36, L.bodyD * 0.5 + L.frontPocketD * 0.5 - 0.014 * S);
    animGroup.add(frontPocketMesh);
    frontPocketGeo.dispose();

    const pocketLipGeo = makeRoundedBox(L.frontPocketW + 0.008 * S, 0.014 * S, L.frontPocketD + 0.008 * S, 0.006 * S, 1, 2.3);
    const pocketLip = makeMesh('bag_front_pocket_lip', pocketLipGeo, matLeather);
    pocketLip.position.set(0, L.baseH + L.bodyH * 0.36 + L.frontPocketH * 0.44, L.bodyD * 0.5 + L.frontPocketD * 0.5 - 0.014 * S);
    animGroup.add(pocketLip);
    pocketLipGeo.dispose();

    mountSurfaceDecal('bag_front_stencil_decal', frontPocketMesh, matStencil, [L.frontPocketW * 0.80, L.frontPocketH * 0.64], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.006 * S]
    });

    // 3. Compression Webbing Straps & Chunky Quick-Release Buckles (Front + Back 4-View Detail)
    const strapBarGeo = makeRoundedBox(L.strapW, L.bodyH * 0.90, 0.014 * S, 0.005 * S, 1, 2.3);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW * 1.38, 0.044 * S, 0.022 * S, 0.006 * S, 2, 2.35));
    const claspPinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapW * 1.15, 0.012 * S, 0.026 * S, 0.003 * S, 1, 2.3));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
        for (const [fbTag, sz] of [['f', 1], ['b', -1]]) {
            const strap = makeMesh(`bag_strap_cinch_${fbTag}${sideTag}`, strapBarGeo, matRubber);
            strap.position.set(sx * L.strapX, L.baseH + L.bodyH * 0.50, sz * (L.bodyD * 0.5 + 0.003 * S));
            animGroup.add(strap);

            const buckle = makeMesh(`bag_buckle_${fbTag}${sideTag}`, buckleGeo, matRubber);
            buckle.position.set(sx * L.strapX, L.baseH + L.bodyH * 0.54, sz * (L.bodyD * 0.5 + 0.010 * S));
            animGroup.add(buckle);

            const pin = makeMesh(`bag_buckle_pin_${fbTag}${sideTag}`, claspPinGeo, matBrass);
            pin.position.set(sx * L.strapX, L.baseH + L.bodyH * 0.54, sz * (L.bodyD * 0.5 + 0.011 * S));
            animGroup.add(pin);
        }
    }
    strapBarGeo.dispose();
    buckleGeo.dispose();
    claspPinGeo.dispose();

    // 4. Back Face MOLLE Webbing & Unit ID Patch (Back 3/4 Polish)
    const molleGeo = makeRoundedBox(L.bodyW * 0.52, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.3);
    for (let i = 0; i < 3; i++) {
        const molle = makeMesh(`bag_rear_molle_${i + 1}`, molleGeo, matRubber);
        molle.position.set(0, L.baseH + 0.045 * S + i * 0.046 * S, -(L.bodyD * 0.5 + 0.003 * S));
        animGroup.add(molle);
    }
    molleGeo.dispose();

    const rearPatchGeo = makeRoundedBox(L.bodyW * 0.44, 0.054 * S, 0.012 * S, 0.004 * S, 1, 2.3);
    const rearPatchMesh = makeMesh('bag_rear_id_patch', rearPatchGeo, matLeather);
    rearPatchMesh.position.set(0, L.baseH + L.bodyH * 0.80, -(L.bodyD * 0.5 + 0.004 * S));
    animGroup.add(rearPatchMesh);
    rearPatchGeo.dispose();

    mountSurfaceDecal('bag_rear_id_decal', rearPatchMesh, matRearTag, [L.bodyW * 0.40, 0.046 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Top Carry Handle Arch + Ribbed Grip + Side Sling D-Rings
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
        const strapPts = [
            [sx * L.strapX, L.topDeckY - 0.016 * S, 0],
            [sx * L.strapX * 0.92, L.topDeckY + 0.032 * S, 0],
            [sx * L.strapX * 0.48, L.topDeckY + 0.062 * S, 0],
            [sx * 0.032 * S, L.topDeckY + 0.068 * S, 0]
        ];
        const handleStrapGeo = makeTaperedTube(strapPts, 0.013 * S, 10, 6, { profile: 'strap', aspect: 0.42 });
        animGroup.add(makeMesh(`bag_handle_strap_${sideTag}`, handleStrapGeo, matRubber));
        handleStrapGeo.dispose();
    }

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.030 * S, 0.032 * S, 0.011 * S, 2, 2.4));
    const gripMesh = markNamedPart(makeMesh('bag_handle_grip', gripGeo, matLeather));
    gripMesh.position.set(0, L.topDeckY + 0.068 * S, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const tabGeo = makeRoundedBox(0.018 * S, 0.044 * S, 0.036 * S, 0.005 * S, 1, 2.3);
    const dRingGeo = new THREE.TorusGeometry(L.rRing, 0.0045 * S, 8, 14);
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
        const tab = makeMesh(`bag_sling_tab_${sideTag}`, tabGeo, matLeather);
        tab.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.baseH + L.bodyH * 0.84, 0);
        animGroup.add(tab);

        const ring = makeMesh(`bag_d_ring_${sideTag}`, dRingGeo, matSteel);
        ring.position.set(sx * (L.bodyW * 0.5 + 0.016 * S), L.baseH + L.bodyH * 0.84, 0);
        ring.rotation.set(0, Math.PI * 0.5, 0);
        animGroup.add(ring);
    }
    tabGeo.dispose();
    dRingGeo.dispose();

    // 6. Asymmetric Tactical Status Beacon Module (core_pivot + localized Night Emissive)
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.046 * S, 0.008 * S, 2, 2.35));
    const beaconBase = markNamedPart(makeMesh('bag_beacon_housing', beaconBaseGeo, matSteel));
    beaconBase.position.set(L.beaconX, L.topDeckY + 0.004 * S, L.beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.beaconX, L.beaconY, L.beaconZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });
    const ledGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rLed, -0.004 * S], [L.rLed * 0.92, 0.008 * S], [L.rLed * 0.55, 0.014 * S], [0, 0.016 * S]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('bag_beacon_led', ledGeo, matBeacon, false)));
    ledGeo.dispose();

    // 7. Structural Option A: Twin Gusseted Side Ammo Pouches
    if (hasSidePouches) {
        const sidePouchGeo = makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.015 * S, 2, 2.35);
        const sideFlapGeo = makeRoundedBox(L.pouchW + 0.008 * S, 0.028 * S, L.pouchD + 0.010 * S, 0.009 * S, 2, 2.35);
        const sideClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.026 * S, 0.024 * S, 0.004 * S, 1, 2.3));

        for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
            const px = sx * (L.bodyW * 0.5 + L.pouchW * 0.5 - 0.014 * S);
            const py = L.baseH + L.pouchH * 0.5 + 0.012 * S;
            const pouch = markNamedPart(makeMesh(`bag_side_pouch_${sideTag}`, sidePouchGeo, matCanvas));
            pouch.position.set(px, py, 0);
            animGroup.add(pouch);

            const sFlap = makeMesh(`bag_side_flap_${sideTag}`, sideFlapGeo, matLeather);
            sFlap.position.set(px + sx * 0.003 * S, py + L.pouchH * 0.44, 0);
            sFlap.rotation.z = sx * (-0.08 + (rand() - 0.5) * 0.04);
            animGroup.add(sFlap);

            const clasp = makeMesh(`bag_side_clasp_${sideTag}`, sideClaspGeo, matBrass);
            clasp.position.set(px + sx * (L.pouchW * 0.5 + 0.004 * S), py + L.pouchH * 0.24, 0);
            animGroup.add(clasp);
        }
        sidePouchGeo.dispose();
        sideFlapGeo.dispose();
        sideClaspGeo.dispose();
    }

    // 8. Structural Option B: Front Brass Cartridge Bandolier + Top Deck Spare Magazines
    if (hasBandolier) {
        const casingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCasing * 1.08, 0], [L.rCasing * 1.08, 0.006 * S], [L.rCasing * 0.92, 0.008 * S],
            [L.rCasing, 0.011 * S], [L.rCasing * 0.96, 0.042 * S], [L.rCasing * 0.68, 0.052 * S],
            [L.rCasing * 0.62, 0.064 * S], [L.rCasing * 0.36, 0.078 * S], [0, 0.084 * S]
        ], 10));
        const loopGeo = makeRoundedBox(L.rCasing * 2.55, 0.026 * S, L.rCasing * 2.35, 0.004 * S, 1, 2.3);
        const stripGeo = makeRoundedBox(L.frontPocketW * 0.96, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.3);

        const bandY = L.baseH + L.bodyH * 0.78;
        const bandZ = L.bodyD * 0.5 + 0.004 * S;
        const bandStrip = makeMesh('bag_bandolier_strip', stripGeo, matRubber);
        bandStrip.position.set(0, bandY, bandZ);
        animGroup.add(bandStrip);

        const roundCount = 5;
        const roundSpan = L.frontPocketW * 0.78;
        for (let i = 0; i < roundCount; i++) {
            const u = (i / (roundCount - 1)) - 0.5;
            const rx = u * roundSpan;
            const rnd = makeMesh(`bag_bandolier_round_${i + 1}`, casingGeo, matBrass);
            rnd.position.set(rx, bandY - 0.036 * S, bandZ + 0.011 * S);
            rnd.rotation.z = (rand() - 0.5) * 0.06;
            animGroup.add(rnd);

            const lp = makeMesh(`bag_bandolier_loop_${i + 1}`, loopGeo, matLeather);
            lp.position.set(rx, bandY, bandZ + 0.010 * S);
            animGroup.add(lp);
        }
        casingGeo.dispose();
        loopGeo.dispose();
        stripGeo.dispose();

        // Curved Spare Rifle Magazines Lashed to Rear Top Deck (Top-Down Silhouette Polish)
        const magPts = [
            [-0.056 * S, -0.022 * S], [0.056 * S, -0.022 * S],
            [0.064 * S, 0.020 * S], [-0.048 * S, 0.026 * S]
        ];
        const magGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(magPts, 0.022 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 }));
        const magCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.038 * S, 0.004 * S, 1, 2.3));
        const bungeeGeo = makeRoundedBox(0.014 * S, 0.012 * S, 0.092 * S, 0.004 * S, 1, 2.3);

        for (const [idx, mx, yaw] of [[1, -0.072 * S, 0.14], [2, 0.072 * S, -0.10]]) {
            const mag = markNamedPart(makeMesh(`bag_top_mag_${idx}`, magGeo, matSteel));
            mag.position.set(mx, L.topDeckY + 0.004 * S, -L.bodyD * 0.24);
            mag.rotation.y = yaw;
            animGroup.add(mag);

            const brassTop = makeMesh(`bag_top_mag_round_${idx}`, magCapGeo, matBrass);
            brassTop.position.set(mx + (idx === 1 ? 0.058 * S : -0.058 * S), L.topDeckY + 0.006 * S, -L.bodyD * 0.24);
            brassTop.rotation.y = yaw;
            animGroup.add(brassTop);
        }
        for (const [idx, bx] of [[1, -0.072 * S], [2, 0.072 * S]]) {
            const cord = makeMesh(`bag_top_bungee_${idx}`, bungeeGeo, matRubber);
            cord.position.set(bx, L.topDeckY + 0.016 * S, -L.bodyD * 0.24);
            animGroup.add(cord);
        }
        magGeo.dispose();
        magCapGeo.dispose();
        bungeeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.topDeckY * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ammo_bag_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}