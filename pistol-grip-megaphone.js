// Asset: pistol_grip_megaphone | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi ergonomic pistol-grip rescue megaphone with thick-walled exponential horn,
// articulated trigger, rear mic console & volume dial, optional skinned wrist lanyard and strobe beacon.

export const meta = {
    id: 'pistol_grip_megaphone',
    name: 'Pistol Grip Megaphone',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'trigger_action', 'acoustic_emitter'],
    sceneTags: ['megaphone', 'bullhorn', 'pistol_grip', 'rescue', 'tool', 'handheld', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_red', options: ['rescue_red', 'hazard_yellow', 'tactical_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.46, step: 0.02 },
        hornFlare: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        accessoryKit: { type: 'select', group: 'structure', default: 'full_rescue', options: ['minimal', 'strap_only', 'full_rescue'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rescue Bullhorn', values: { colorway: 'rescue_red', accentColor: '', hornLength: 0.34, hornFlare: 0.26, accessoryKit: 'full_rescue', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Hailer', values: { colorway: 'tactical_navy', accentColor: '', hornLength: 0.24, hornFlare: 0.20, accessoryKit: 'minimal', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Stadium Megaphone', values: { colorway: 'hazard_yellow', accentColor: '', hornLength: 0.46, hornFlare: 0.34, accessoryKit: 'full_rescue', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Patrol Siren', values: { colorway: 'tactical_navy', accentColor: '#00E5FF', hornLength: 0.36, hornFlare: 0.26, accessoryKit: 'full_rescue', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coach Field Horn', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', hornLength: 0.30, hornFlare: 0.32, accessoryKit: 'strap_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rescue_walkie_talkie', 'tactical_searchlight', 'emergency_flare_gun', 'safety_traffic_cone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_red', 'hazard_yellow', 'tactical_navy'], 'rescue_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornLength = clamp(options.hornLength, 0.24, 0.46, 0.34);
    const hornFlare = clamp(options.hornFlare, 0.20, 0.34, 0.26);
    const accessoryKit = pick(options.accessoryKit, ['minimal', 'strap_only', 'full_rescue'], 'full_rescue');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, hornLength, hornFlare, accessoryKit, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        rescue_red: { horn: '#EEF3F8', body: '#C93B4B', trim: '#2E333B', metal: '#B8C4D0', brass: '#D4A24C', strap: '#3A414A', glow: '#FF9E2C' },
        hazard_yellow: { horn: '#FFF4D6', body: '#E5A924', trim: '#2A2E35', metal: '#B8C4D0', brass: '#D4A24C', strap: '#2E333B', glow: '#FF5A36' },
        tactical_navy: { horn: '#DCE4EC', body: '#2F528F', trim: '#232830', metal: '#A8B6C6', brass: '#D4A24C', strap: '#3A414A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasStrap = accessoryKit === 'strap_only' || accessoryKit === 'full_rescue';
    const hasBeacon = accessoryKit === 'full_rescue';

    const L = strictLayout({
        S,
        hasStrap,
        hasBeacon,
        gripThickX: 0.044 * S,
        bodyY: 0.132 * S,
        bodyRearZ: -0.118 * S,
        bodyFrontZ: 0.078 * S,
        rRear: 0.056 * S,
        rBody: 0.068 * S,
        rFlange: 0.078 * S,
        rThroat: 0.058 * S,
        rHorn: hornFlare * 0.5 * S,
        hornLen: hornLength * S,
        hornStartZ: 0.064 * S,
        hornTipZ: (0.064 + hornLength) * S,
        hornWall: 0.011 * S,
        rDial: 0.016 * S,
        rBeacon: 0.024 * S
    });

    const matHorn = makeMat('mat_mega_horn', 'primary_surface', { color: pal.horn, roughness: 0.42, metalness: 0.06 });
    const matBody = makeMat('mat_mega_body', 'primary_surface', { color: pal.body, roughness: 0.44, metalness: 0.06 });
    const matRubber = makeMat('mat_mega_rubber', 'secondary_trim', { color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
    const matGripPad = makeMat('mat_mega_grip_pad', 'secondary_trim', { color: '#262B32', roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip' });
    const matSteel = makeMat('mat_mega_steel', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkIron = makeMat('mat_mega_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_mega_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matStrap = makeMat('mat_mega_strap', 'cloth_accent', { color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_mega_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_mega_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mega_horn) matByName.mat_mega_horn.color.set(p.horn);
        if (matByName.mat_mega_body) matByName.mat_mega_body.color.set(p.body);
        if (matByName.mat_mega_rubber) matByName.mat_mega_rubber.color.set(p.trim);
        if (matByName.mat_mega_steel) matByName.mat_mega_steel.color.set(p.metal);
        if (matByName.mat_mega_strap) matByName.mat_mega_strap.color.set(p.strap);
        if (matByName.mat_mega_led) {
            matByName.mat_mega_led.color.set(g);
            setDayEmissive(matByName.mat_mega_led, g, 0.32);
            setNightEmissive(matByName.mat_mega_led, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip (centered at [0, 0, 0])
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, 0.080 * S], [0.036 * S, 0.080 * S],
        [0.026 * S, 0.032 * S], [0.030 * S, 0.004 * S],
        [0.017 * S, -0.028 * S], [0.010 * S, -0.072 * S],
        [-0.044 * S, -0.076 * S], [-0.038 * S, -0.010 * S],
        [-0.028 * S, 0.042 * S]
    ], L.gripThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const gripMesh = markNamedPart(makeMesh('megaphone_pistol_grip', gripGeo, matRubber));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const gripPadGeo = makeRoundedBox(0.010 * S, 0.096 * S, 0.032 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`grip_knurl_pad_${sx > 0 ? 'l' : 'r'}`, gripPadGeo, matGripPad);
        pad.position.set(sx * (L.gripThickX * 0.5 + 0.003 * S), -0.008 * S, -0.008 * S);
        pad.rotation.x = 0.22;
        animGroup.add(pad);
    }
    gripPadGeo.dispose();

    const heelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripThickX * 1.18, 0.022 * S, 0.068 * S, 0.006 * S, 2, 2.4));
    const heelCap = makeMesh('grip_heel_cap', heelCapGeo, matDarkIron);
    heelCap.position.set(0, -0.078 * S, -0.018 * S);
    heelCap.rotation.x = 0.08;
    animGroup.add(heelCap);
    heelCapGeo.dispose();

    // 2. Trigger Guard & Articulated Trigger
    const guardOuter = [
        [0.020 * S, 0.078 * S], [0.092 * S, 0.074 * S],
        [0.096 * S, 0.024 * S], [0.068 * S, 0.004 * S],
        [0.018 * S, 0.006 * S], [0.018 * S, 0.022 * S],
        [0.062 * S, 0.020 * S], [0.078 * S, 0.032 * S],
        [0.076 * S, 0.060 * S], [0.020 * S, 0.062 * S]
    ];
    const triggerGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardOuter, 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.10);
    const triggerGuard = markNamedPart(makeMesh('megaphone_trigger_guard', triggerGuardGeo, matRubber));
    animGroup.add(triggerGuard);
    triggerGuardGeo.dispose();

    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, 0.062 * S, 0.044 * S], {
        role: 'trigger_pull', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 0] }
    }));
    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.008 * S, 0.008 * S], [0.014 * S, 0.006 * S],
        [0.018 * S, -0.014 * S], [0.006 * S, -0.038 * S],
        [-0.008 * S, -0.034 * S], [0.002 * S, -0.014 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const triggerMesh = makeMesh('megaphone_trigger', trigGeo, matBody);
    triggerPivot.add(triggerMesh);
    trigGeo.dispose();

    // 3. Grip-to-Body Collar & Battery Bay
    const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.066 * S, 0.118 * S, 0.014 * S, 2, 2.45));
    const neckCollar = markNamedPart(makeMesh('battery_housing_collar', neckCollarGeo, matRubber));
    neckCollar.position.set(0, 0.088 * S, 0.006 * S);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const batteryDoorGeo = makeRecessedPanel(0.014 * S, 0.042 * S, 0.076 * S, 0.007 * S, 0.005 * S, 0.003 * S, { upAxis: '+x' });
    const batteryDoor = makeMesh('battery_bay_door', batteryDoorGeo, matDarkIron);
    batteryDoor.position.set(0.038 * S, 0.086 * S, 0.006 * S);
    animGroup.add(batteryDoor);
    batteryDoorGeo.dispose();

    // 4. Main Cylindrical Acoustic Driver Housing (Lathe rotated +90 deg X => +Y maps to +Z)
    const latheSeg = lodSeg(24, 14);
    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyRearZ],
        [L.rRear, L.bodyRearZ],
        [L.rRear, L.bodyRearZ + 0.018 * S],
        [L.rBody, L.bodyRearZ + 0.030 * S],
        [L.rBody, L.bodyFrontZ - 0.022 * S],
        [L.rFlange, L.bodyFrontZ - 0.014 * S],
        [L.rFlange, L.bodyFrontZ],
        [0, L.bodyFrontZ]
    ], latheSeg), 0.10);
    const bodyMesh = markNamedPart(makeMesh('acoustic_driver_body', bodyGeo, matBody));
    bodyMesh.position.set(0, L.bodyY, 0);
    bodyMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Rear Microphone Cap Housing
    const rearCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyRearZ - 0.024 * S],
        [L.rRear * 0.78, L.bodyRearZ - 0.024 * S],
        [L.rRear * 0.94, L.bodyRearZ - 0.016 * S],
        [L.rRear * 0.98, L.bodyRearZ + 0.008 * S],
        [0, L.bodyRearZ + 0.008 * S]
    ], latheSeg), 0.12);
    const rearCapMesh = markNamedPart(makeMesh('rear_mic_cap', rearCapGeo, matRubber));
    rearCapMesh.position.set(0, L.bodyY, 0);
    rearCapMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(rearCapMesh);
    rearCapGeo.dispose();

    // Side Recessed Acoustic Vent Bays (+X and -X)
    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.024 * S, 0.040 * S, 0.088 * S, 0.007 * S, 0.007 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const vent = makeMesh(`driver_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matDarkIron);
        vent.position.set(sx * (L.rBody + 0.005 * S), L.bodyY, -0.016 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    // Front Flange Clamping Lugs & Domed Rivets (4 diagonal positions)
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.036 * S, 0.005 * S, 2, 2.4));
    const boltGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const cx = Math.cos(ang) * (L.rFlange - 0.004 * S);
        const cy = L.bodyY + Math.sin(ang) * (L.rFlange - 0.004 * S);
        const lug = makeMesh(`flange_clamp_lug_${i + 1}`, lugGeo, matSteel);
        lug.position.set(cx, cy, L.bodyFrontZ - 0.008 * S);
        lug.rotation.z = ang;
        animGroup.add(lug);

        const bolt = makeMesh(`flange_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * (L.rFlange + 0.007 * S), L.bodyY + Math.sin(ang) * (L.rFlange + 0.007 * S), L.bodyFrontZ - 0.008 * S);
        animGroup.add(bolt);
    }
    lugGeo.dispose();
    boltGeo.dispose();

    // 5. Thick-Walled Watertight Exponential Megaphone Horn Bell
    const hornPts = [[0, L.hornStartZ]];
    const bellSteps = 8;
    for (let i = 0; i <= bellSteps; i++) {
        const t = i / bellSteps;
        const z = L.hornStartZ + t * L.hornLen;
        const r = L.rThroat + (L.rHorn - L.rThroat) * Math.pow(t, 1.52);
        hornPts.push([r, z]);
    }
    hornPts.push([L.rHorn - 0.003 * S, L.hornTipZ + 0.005 * S]);
    hornPts.push([L.rHorn - L.hornWall, L.hornTipZ]);
    for (let i = bellSteps - 1; i >= 1; i--) {
        const t = i / bellSteps;
        const z = L.hornStartZ + 0.016 * S + t * (L.hornLen - 0.016 * S);
        const rOut = L.rThroat + (L.rHorn - L.rThroat) * Math.pow(t, 1.52);
        hornPts.push([Math.max(0.022 * S, rOut - L.hornWall), z]);
    }
    hornPts.push([0, L.hornStartZ + 0.018 * S]);

    const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile(hornPts, lodSeg(28, 16)), 0.08);
    const hornMesh = markNamedPart(makeMesh('megaphone_horn_bell', hornGeo, matHorn));
    hornMesh.position.set(0, L.bodyY, 0);
    hornMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(hornMesh);
    hornGeo.dispose();

    // Protective Rubber Rim Bumper around Horn Mouth
    const rRimOut = L.rHorn + 0.010 * S;
    const rRimIn = L.rHorn - L.hornWall - 0.003 * S;
    const bumperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rRimIn, L.hornTipZ - 0.016 * S],
        [rRimOut, L.hornTipZ - 0.014 * S],
        [rRimOut + 0.003 * S, L.hornTipZ],
        [rRimOut, L.hornTipZ + 0.010 * S],
        [rRimIn + 0.003 * S, L.hornTipZ + 0.010 * S],
        [rRimIn, L.hornTipZ - 0.004 * S],
        [rRimIn, L.hornTipZ - 0.016 * S]
    ], lodSeg(28, 16)), 0.10);
    const bumperMesh = markNamedPart(makeMesh('horn_rubber_bumper', bumperGeo, matRubber));
    bumperMesh.position.set(0, L.bodyY, 0);
    bumperMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bumperMesh);
    bumperGeo.dispose();

    // Outer Horn Contrast Trim Bands
    for (let b = 0; b < 2; b++) {
        const t = b === 0 ? 0.16 : 0.34;
        const zBand = L.hornStartZ + t * L.hornLen;
        const rBand = L.rThroat + (L.rHorn - L.rThroat) * Math.pow(t, 1.52) + 0.005 * S;
        const bandGeo = makeLatheProfile([
            [rBand - 0.007 * S, zBand - 0.009 * S],
            [rBand, zBand - 0.007 * S],
            [rBand, zBand + 0.007 * S],
            [rBand - 0.007 * S, zBand + 0.009 * S]
        ], latheSeg);
        const band = makeMesh(`horn_trim_band_${b + 1}`, bandGeo, b === 0 ? matBody : matBrass);
        band.position.set(0, L.bodyY, 0);
        band.rotation.x = Math.PI * 0.5;
        animGroup.add(band);
        bandGeo.dispose();
    }

    // Inner Acoustic Phase Plug / Compression Driver Cone + 3 Radial Support Vanes
    const plugStartZ = L.hornStartZ + 0.012 * S;
    const plugTipZ = L.hornStartZ + Math.min(L.hornLen * 0.48, 0.155 * S);
    const plugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, plugStartZ],
        [0.036 * S, plugStartZ],
        [0.032 * S, plugStartZ + (plugTipZ - plugStartZ) * 0.45],
        [0.022 * S, plugTipZ - 0.012 * S],
        [0, plugTipZ]
    ], lodSeg(18, 12)), 0.12);
    const plugMesh = markNamedPart(makeMesh('acoustic_phase_plug', plugGeo, matDarkIron));
    plugMesh.position.set(0, L.bodyY, 0);
    plugMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(plugMesh);
    plugGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, plugTipZ - 0.018 * S],
        [0.024 * S, plugTipZ - 0.014 * S],
        [0.016 * S, plugTipZ + 0.004 * S],
        [0, plugTipZ + 0.009 * S]
    ], lodSeg(16, 10));
    const capMesh = makeMesh('phase_plug_diffuser_cap', capGeo, matBrass);
    capMesh.position.set(0, L.bodyY, 0);
    capMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(capMesh);
    capGeo.dispose();

    const vaneGeo = makeRoundedBox(0.008 * S, 0.056 * S, 0.028 * S, 0.002 * S, 1, 2.2);
    for (let v = 0; v < 3; v++) {
        const ang = (v * Math.PI * 2) / 3 + Math.PI / 6;
        const vane = makeMesh(`phase_plug_vane_${v + 1}`, vaneGeo, matSteel);
        vane.position.set(Math.cos(ang) * 0.036 * S, L.bodyY + Math.sin(ang) * 0.036 * S, plugStartZ + 0.032 * S);
        vane.rotation.z = ang + Math.PI * 0.5;
        animGroup.add(vane);
    }
    vaneGeo.dispose();

    // 6. Rear Control Console (Back 3/4 Hero Detail: Rotary Volume Dial, Toggle Switch, LED, Circular Mic Grille Decal)
    const dialPivot = markNamedPart(mountPivotAtLocal('volume_dial_pivot', animGroup, [0.034 * S, L.bodyY + 0.034 * S, L.bodyRearZ - 0.016 * S], {
        role: 'rotary_dial', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-135, 135] }
    }));
    const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [L.rDial, -0.014 * S], [L.rDial, 0.004 * S],
        [L.rDial * 0.85, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(14, 10)), 0.12);
    const dialMesh = makeMesh('volume_dial_knob', dialGeo, matSteel);
    dialMesh.rotation.x = Math.PI * 0.5;
    dialPivot.add(dialMesh);
    dialGeo.dispose();

    const notchGeo = makeRoundedBox(0.005 * S, 0.010 * S, 0.006 * S, 0.001 * S, 1, 2.0);
    const dialNotch = makeMesh('volume_dial_notch', notchGeo, matBody);
    dialNotch.position.set(0, L.rDial * 0.55, -0.015 * S);
    dialPivot.add(dialNotch);
    notchGeo.dispose();

    const toggleBaseGeo = makeRoundedBox(0.022 * S, 0.028 * S, 0.016 * S, 0.004 * S, 2, 2.2);
    const toggleBase = makeMesh('siren_toggle_base', toggleBaseGeo, matDarkIron);
    toggleBase.position.set(-0.034 * S, L.bodyY + 0.030 * S, L.bodyRearZ - 0.016 * S);
    animGroup.add(toggleBase);
    toggleBaseGeo.dispose();

    const toggleLeverGeo = makeRoundedBox(0.010 * S, 0.016 * S, 0.018 * S, 0.003 * S, 1, 2.2);
    const toggleLever = makeMesh('siren_toggle_lever', toggleLeverGeo, matBrass);
    toggleLever.position.set(-0.034 * S, L.bodyY + 0.034 * S, L.bodyRearZ - 0.026 * S);
    toggleLever.rotation.x = -0.35;
    animGroup.add(toggleLever);
    toggleLeverGeo.dispose();

    const ledBezelGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.2);
    const ledBezel = makeMesh('power_led_bezel', ledBezelGeo, matSteel);
    ledBezel.position.set(0, L.bodyY + 0.044 * S, L.bodyRearZ - 0.018 * S);
    animGroup.add(ledBezel);
    ledBezelGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.006 * S, 10, 8);
    const ledGem = makeMesh('power_led_gem', ledGeo, matEmissive, false);
    ledGem.position.set(0, L.bodyY + 0.044 * S, L.bodyRearZ - 0.024 * S);
    animGroup.add(ledGem);
    ledGeo.dispose();

    // Circular Rear Microphone Grille Decal
    const micDecalMat = makeCanvasDecal('mat_mega_mic_grille', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#525964';
        for (let r = 1; r <= 3; r++) {
            const count = r * 8;
            const rad = r * w * 0.105;
            for (let k = 0; k < count; k++) {
                const a = (k / count) * Math.PI * 2;
                ctx2d.beginPath();
                ctx2d.arc(w * 0.5 + Math.cos(a) * rad, h * 0.5 + Math.sin(a) * rad, 6, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }
        ctx2d.fillStyle = '#EEF3F8';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TALK', w * 0.5, h * 0.54, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.42 });
    mountSurfaceDecal('rear_mic_grille_decal', rearCapMesh, micDecalMat, [L.rRear * 1.18, L.rRear * 1.18], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.006 * S], parent: animGroup
    });

    // 7. Top Spec Plate & Top-Down Detail + Energy Core / Optional Strobe Siren Beacon
    const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.118 * S, 0.005 * S, 2, 2.4));
    const topPlate = markNamedPart(makeMesh('top_spec_plate', topPlateGeo, matDarkIron));
    topPlate.position.set(0, L.bodyY + L.rBody + 0.002 * S, -0.016 * S);
    animGroup.add(topPlate);
    topPlateGeo.dispose();

    const specDecalMat = makeCanvasDecal('mat_mega_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let i = -4; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 36, 0);
            ctx2d.lineTo(i * 36 + 18, 0);
            ctx2d.lineTo(i * 36 - 10, 40);
            ctx2d.lineTo(i * 36 - 28, 40);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF3F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('120 dB', w * 0.5, h * 0.56, w * 0.84);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('ACOUSTIC HAILER', w * 0.5, h * 0.82, w * 0.86);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.25 });
    mountSurfaceDecal('top_spec_decal', topPlate, specDecalMat, [0.056 * S, 0.056 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.022 * S], parent: animGroup
    });

    const coreY = L.bodyY + L.rBody + (L.hasBeacon ? 0.036 * S : 0.018 * S);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0.022 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: L.hasBeacon ? 48 : 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry((L.hasBeacon ? 0.015 : 0.010) * S, 0)));
    corePivot.add(makeMesh('siren_core_emitter', coreGeo, matEmissive, false));
    coreGeo.dispose();

    if (L.hasBeacon) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.05, 0.016 * S], [0, 0.016 * S]
        ], lodSeg(16, 10)));
        const beaconPlinth = markNamedPart(makeMesh('siren_beacon_plinth', plinthGeo, matSteel));
        beaconPlinth.position.set(0, L.bodyY + L.rBody + 0.008 * S, 0.022 * S);
        animGroup.add(beaconPlinth);
        plinthGeo.dispose();

        const domeGeo = makeLatheProfile([
            [L.rBeacon * 0.96, 0],
            [L.rBeacon * 0.94, 0.026 * S],
            [L.rBeacon * 0.72, 0.044 * S],
            [L.rBeacon * 0.36, 0.052 * S],
            [0, 0.054 * S]
        ], lodSeg(18, 12));
        const beaconDome = markNamedPart(makeMesh('siren_beacon_dome', domeGeo, matGlass, false));
        beaconDome.position.set(0, L.bodyY + L.rBody + 0.020 * S, 0.022 * S);
        animGroup.add(beaconDome);
        domeGeo.dispose();

        const cageGeo = new THREE.TorusGeometry(L.rBeacon * 1.18, 0.004 * S, 6, 16, Math.PI);
        for (let c = 0; c < 2; c++) {
            const cage = makeMesh(`beacon_guard_arch_${c + 1}`, cageGeo, matBrass);
            cage.position.set(0, L.bodyY + L.rBody + 0.040 * S, 0.022 * S);
            cage.rotation.y = c * Math.PI * 0.5;
            animGroup.add(cage);
        }
        cageGeo.dispose();

        // Asymmetric Hero Side Sling Clip (+X side)
        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, 0.042 * S, 0.004 * S, 2, 2.3));
        const sideClip = markNamedPart(makeMesh('side_sling_clip', clipGeo, matBrass));
        sideClip.position.set(L.rBody + 0.016 * S, L.bodyY + 0.024 * S, -0.052 * S);
        animGroup.add(sideClip);
        clipGeo.dispose();
    }

    // 8. Optional Skinned Wrist Lanyard Strap (from grip heel)
    if (L.hasStrap) {
        const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
        const dRing = markNamedPart(makeMesh('grip_lanyard_ring', ringGeo, matSteel));
        dRing.position.set(0, -0.090 * S, -0.026 * S);
        dRing.rotation.y = Math.PI * 0.5;
        animGroup.add(dRing);
        ringGeo.dispose();

        const strapPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -0.098 * S, -0.026 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const strapRes = makeSkinnedTube('wrist_lanyard_strap', [
            [0, 0, 0],
            [0.010 * S, -0.055 * S, -0.014 * S],
            [0.016 * S, -0.118 * S, -0.022 * S]
        ], [0.010 * S, 0.014 * S, 0.011 * S], matStrap, {
            boneCount: 3, bonePrefix: 'tassel', parent: strapPivot, profile: 'strap', aspect: 0.32
        });
        for (const b of strapRes.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const cinchGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.2);
        const cinch = makeMesh('lanyard_cinch_bead', cinchGeo, matBody);
        cinch.position.set(0.005 * S, -0.028 * S, -0.006 * S);
        strapRes.bones[0].add(cinch);
        cinchGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.bodyY, L.hornTipZ + 0.014 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([hornMesh, bumperMesh, bodyMesh, rearCapMesh], { name: 'col_megaphone_horn', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider([gripMesh, triggerGuard, neckCollar], { name: 'col_megaphone_grip', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}