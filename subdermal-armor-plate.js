// Asset: subdermal_armor_plate | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Cyberware subdermal ballistic armor implant with hex-weave lamellae, rear neural pins, and optional cryo-dock cradle.

export const meta = {
    id: 'subdermal_armor_plate',
    name: 'Subdermal Armor Plate',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'armor_upgrade', 'cyberware_implant'],
    sceneTags: ['cyberware', 'subdermal', 'armor', 'plate', 'implant', 'cyberpunk', 'scifi', 'pickup', 'powerup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        tier: { type: 'select', group: 'style', default: 'mil_spec', options: ['street', 'mil_spec', 'prototype'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plateThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasBioCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mil-Spec Implant', values: { tier: 'mil_spec', accentColor: '', plateThickness: 1.0, hasBioCradle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Street Bare Plate', values: { tier: 'street', accentColor: '', plateThickness: 0.75, hasBioCradle: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Heavy Prototype Rig', values: { tier: 'prototype', accentColor: '', plateThickness: 1.35, hasBioCradle: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Active Bio-Sync', values: { tier: 'mil_spec', accentColor: '#00E5FF', plateThickness: 1.05, hasBioCradle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unmounted Crimson Prototype', values: { tier: 'prototype', accentColor: '#FF3B6B', plateThickness: 1.15, hasBioCradle: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['neural_reflex_booster', 'cyber_optic_module', 'nanite_med_injector', 'tactical_shield_cell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tier = pick(options.tier, ['street', 'mil_spec', 'prototype'], 'mil_spec');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plateThickness = clamp(options.plateThickness, 0.75, 1.35, 1.0);
    const hasBioCradle = options.hasBioCradle !== undefined ? Boolean(options.hasBioCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ tier, accentColor, plateThickness, hasBioCradle, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        street: { armor: '#48505C', frame: '#8E99A8', silicone: '#2B3038', cradle: '#3A414A', glow: '#FF9E2C', pins: '#C99B49' },
        mil_spec: { armor: '#343C48', frame: '#B8C4D0', silicone: '#232830', cradle: '#464F5C', glow: '#00E5FF', pins: '#D4A24C' },
        prototype: { armor: '#E8EDF2', frame: '#3A414A', silicone: '#2A2F38', cradle: '#525964', glow: '#FF3B6B', pins: '#E6B84C' }
    };
    const pal = PALETTES[tier] || PALETTES.mil_spec;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plateW: 0.30 * S,
        plateH: 0.32 * S,
        plateD: 0.042 * S * plateThickness,
        bayW: 0.118 * S,
        bayH: 0.118 * S,
        bayD: 0.022 * S,
        cradleW: 0.36 * S,
        cradleH: 0.078 * S,
        cradleD: 0.21 * S,
        plateCenterY: (hasBioCradle ? 0.228 : 0.172) * S,
        plateTiltX: hasBioCradle ? -0.20 : -0.10,
        rBolt: 0.011 * S,
        rPin: 0.0085 * S,
        rCore: 0.032 * S,
        rCable: 0.0065 * S
    });

    const matArmor = makeMat('mat_armor_carbon', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.55,
        microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_titanium_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSilicone = makeMat('mat_bio_silicone', 'secondary_trim', {
        color: pal.silicone, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
    });
    const matCradle = makeMat('mat_cradle_chassis', 'secondary_trim', {
        color: pal.cradle, roughness: 0.68, metalness: 0.08, microKind: 'panel_lines'
    });
    const matGoldPins = makeMat('mat_gold_pins', 'metal_hardware', {
        color: pal.pins, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_sight_glass', 'glass_clear', {
        color: '#BCEEFF', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_nano_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalPlateMat = makeCanvasDecal('decal_plate_spec', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 26, 34, 0.88)';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = glowHex;
        ctx.fillRect(28, 30, 14, h - 60);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 40px monospace';
        ctx.fillText('SUB-ARMOR MK.IV', 58, 74, w - 84);
        ctx.fillStyle = '#9FB3C8';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('DERMAL WEAVE // +180 DEF', 58, 114, w - 84);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i < 5 ? glowHex : '#465260';
            ctx.fillRect(58 + i * 48, 134, 38, 18);
        }
    }, {
        width: 512, height: 192, roughness: 0.32, metalness: 0.08, transparent: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const decalCradleMat = makeCanvasDecal('decal_cradle_hud', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(14, 20, 28, 0.92)';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('BIO-SYNC READY', 32, 62, w - 64);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(32, 112);
        ctx.lineTo(130, 112);
        ctx.lineTo(160, 82);
        ctx.lineTo(192, 134);
        ctx.lineTo(222, 112);
        ctx.lineTo(w - 32, 112);
        ctx.stroke();
    }, {
        width: 512, height: 160, roughness: 0.24, metalness: 0.05, transparent: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.tier] || PALETTES.mil_spec;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_armor_carbon) matByName.mat_armor_carbon.color.set(p.armor);
        if (matByName.mat_titanium_frame) matByName.mat_titanium_frame.color.set(p.frame);
        if (matByName.mat_bio_silicone) matByName.mat_bio_silicone.color.set(p.silicone);
        if (matByName.mat_cradle_chassis) matByName.mat_cradle_chassis.color.set(p.cradle);
        if (matByName.mat_gold_pins) matByName.mat_gold_pins.color.set(p.pins);
        if (matByName.mat_nano_core) {
            matByName.mat_nano_core.color.set(g);
            setDayEmissive(matByName.mat_nano_core, g, 0.38);
            setNightEmissive(matByName.mat_nano_core, g, 1.45);
        }
        if (matByName.decal_plate_spec) {
            setDayEmissive(matByName.decal_plate_spec, g, 0.12);
            setNightEmissive(matByName.decal_plate_spec, g, 0.55);
        }
        if (matByName.decal_cradle_hud) {
            setDayEmissive(matByName.decal_cradle_hud, g, 0.18);
            setNightEmissive(matByName.decal_cradle_hud, g, 0.72);
        }
    });

    const plateHost = makeOffsetGroup(animGroup, 'plate_tilt_offset', {
        rot: [L.plateTiltX, 0, 0],
        pos: [0, L.plateCenterY, 0]
    });

    // Primary chamfered octagonal subdermal armor chassis
    const hw = L.plateW * 0.5;
    const hh = L.plateH * 0.5;
    const chassisPts = [
        [-hw * 0.62, hh], [hw * 0.62, hh],
        [hw, hh * 0.54], [hw, -hh * 0.42],
        [hw * 0.56, -hh], [-hw * 0.56, -hh],
        [-hw, -hh * 0.42], [-hw, hh * 0.54]
    ];
    const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chassisPts, L.plateD, 0.008 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, smoothBevel: true
    }));
    const chassisMesh = markNamedPart(makeMesh('armor_chassis_core', chassisGeo, matArmor));
    plateHost.add(chassisMesh);
    chassisGeo.dispose();

    // Outer titanium perimeter ribs (left/right structural rails)
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.plateH * 0.58, L.plateD + 0.012 * S, 0.005 * S, 2, 2.3));
    for (const [idx, sgn] of [-1, 1].entries()) {
        const rail = makeMesh(`armor_side_rail_${idx === 0 ? 'r' : 'l'}`, railGeo, matFrame);
        rail.position.set(sgn * (hw + 0.004 * S), 0.012 * S, 0);
        plateHost.add(rail);
    }
    railGeo.dispose();

    // Rubberized shock bumpers at lower flanks
    const bumperGeo = makeRoundedBox(0.024 * S, 0.072 * S, L.plateD + 0.018 * S, 0.007 * S, 2, 2.4);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const bumper = makeMesh(`armor_flank_bumper_${idx === 0 ? 'r' : 'l'}`, bumperGeo, matSilicone);
        bumper.position.set(sgn * (hw * 0.90), -hh * 0.54, 0);
        bumper.rotation.z = sgn * 0.42;
        plateHost.add(bumper);
    }
    bumperGeo.dispose();

    // 4 overlapping segmented ceramic-carbon ballistic lamellae on +Z face
    const frontZ = L.plateD * 0.5;
    const upperPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.62, 0.070 * S, 0.018 * S, 0.005 * S, 2, 2.35));
    const upperPlate = markNamedPart(makeMesh('armor_lamella_top', upperPlateGeo, matArmor));
    upperPlate.position.set(0, hh * 0.60, frontZ + 0.007 * S);
    plateHost.add(upperPlate);
    upperPlateGeo.dispose();

    mountSurfaceDecal('plate_spec_decal', upperPlate, decalPlateMat, [L.plateW * 0.52, 0.050 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: plateHost
    });

    const lowerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.54, 0.062 * S, 0.018 * S, 0.005 * S, 2, 2.35, 1.12));
    const lowerPlate = makeMesh('armor_lamella_bottom', lowerPlateGeo, matArmor);
    lowerPlate.position.set(0, -hh * 0.64, frontZ + 0.007 * S);
    plateHost.add(lowerPlate);
    lowerPlateGeo.dispose();

    const sideLamellaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.128 * S, 0.016 * S, 0.005 * S, 2, 2.35));
    for (const [idx, sgn] of [-1, 1].entries()) {
        const wing = makeMesh(`armor_lamella_${idx === 0 ? 'r' : 'l'}`, sideLamellaGeo, matArmor);
        wing.position.set(sgn * (hw * 0.64), -0.006 * S, frontZ + 0.006 * S);
        plateHost.add(wing);
    }
    sideLamellaGeo.dispose();

    // Central recessed nano-core telemetry bay (proud of frontZ so zero coplanar Z-fighting)
    const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' }));
    const bayMesh = markNamedPart(makeMesh('armor_core_bay', bayGeo, matFrame));
    bayMesh.position.set(0, -0.006 * S, frontZ + 0.008 * S);
    plateHost.add(bayMesh);
    bayGeo.dispose();

    // Energy core pivot (zeroed rest pose) + faceted nano-capacitor prism + sight glass
    const corePivot = mountPivotAtLocal('core_pivot', plateHost, [0, -0.006 * S, frontZ + 0.012 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });

    const corePrismGeo = makeFaceted(makeLatheProfile([
        [0, -0.006 * S], [L.rCore * 0.85, -0.006 * S], [L.rCore, 0],
        [L.rCore * 0.72, 0.009 * S], [0, 0.011 * S]
    ], 6));
    const corePrism = markNamedPart(makeMesh('nano_core_cell', corePrismGeo, matCore, false));
    corePrism.rotation.x = Math.PI * 0.5;
    corePivot.add(corePrism);
    corePrismGeo.dispose();

    const coreRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCore * 1.05, -0.004 * S], [L.rCore * 1.32, -0.004 * S],
        [L.rCore * 1.32, 0.005 * S], [L.rCore * 1.05, 0.005 * S]
    ], 12));
    const coreRing = makeMesh('nano_core_collar', coreRingGeo, matGoldPins);
    coreRing.rotation.x = Math.PI * 0.5;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    const sightGlassGeo = makeRoundedBox(L.bayW - 0.024 * S, L.bayH - 0.024 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    const sightGlass = makeMesh('armor_core_sight_glass', sightGlassGeo, matGlass, false);
    sightGlass.position.set(0, -0.006 * S, frontZ + 0.023 * S);
    plateHost.add(sightGlass);
    sightGlassGeo.dispose();

    // 4 chunky titanium corner lock bolts (watertight lathe profiles)
    const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.007 * S], [L.rBolt * 0.65, 0.011 * S], [0, 0.011 * S]
    ], 6));
    const boltCoords = [
        [-hw * 0.68, hh * 0.62], [hw * 0.68, hh * 0.62],
        [-hw * 0.62, -hh * 0.64], [hw * 0.62, -hh * 0.64]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const bolt = makeMesh(`armor_lock_bolt_${i + 1}`, boltGeo, matFrame);
        bolt.position.set(boltCoords[i][0], boltCoords[i][1], frontZ + 0.004 * S);
        bolt.rotation.x = Math.PI * 0.5;
        plateHost.add(bolt);
    }
    boltGeo.dispose();

    // Asymmetric hero accent: top-right neural diagnostic jack + sync LED
    const jackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.028 * S, L.plateD * 0.82, 0.005 * S, 2, 2.2));
    const jackMesh = markNamedPart(makeMesh('armor_diagnostic_port', jackGeo, matFrame));
    jackMesh.position.set(hw * 0.42, hh + 0.008 * S, 0);
    plateHost.add(jackMesh);
    jackGeo.dispose();

    const ledGeo = makeRoundedBox(0.022 * S, 0.009 * S, 0.010 * S, 0.002 * S, 1, 2.2);
    const ledMesh = makeMesh('armor_sync_led', ledGeo, matCore, false);
    ledMesh.position.set(hw * 0.42, hh + 0.010 * S, L.plateD * 0.42);
    plateHost.add(ledMesh);
    ledGeo.dispose();

    // Back-3/4 Subdermal Bio-Interface: silicone dermal pad, rear bio-bus, 6 gold anchor pins, twin conduits
    const backZ = -L.plateD * 0.5;
    const dermalPadGeo = makeRoundedBox(L.plateW * 0.78, L.plateH * 0.78, 0.014 * S, 0.006 * S, 2, 2.5);
    const dermalPad = markNamedPart(makeMesh('subdermal_gel_pad', dermalPadGeo, matSilicone));
    dermalPad.position.set(0, 0, backZ - 0.004 * S);
    plateHost.add(dermalPad);
    dermalPadGeo.dispose();

    const rearBusGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.088 * S, 0.072 * S, 0.016 * S, 0.012 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' }));
    const rearBus = makeMesh('subdermal_bio_bus', rearBusGeo, matFrame);
    rearBus.position.set(0, 0.004 * S, backZ - 0.015 * S);
    plateHost.add(rearBus);
    rearBusGeo.dispose();

    const rearDiodeGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const rearDiode = makeMesh('subdermal_bus_diode', rearDiodeGeo, matCore, false);
    rearDiode.position.set(0, 0.004 * S, backZ - 0.019 * S);
    plateHost.add(rearDiode);
    rearDiodeGeo.dispose();

    const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPin * 1.25, 0], [L.rPin * 1.25, 0.005 * S],
        [L.rPin * 0.78, 0.007 * S], [L.rPin * 0.58, 0.022 * S], [0, 0.025 * S]
    ], 10));
    const pinYs = [hh * 0.48, 0.0, -hh * 0.48];
    let pinIdx = 0;
    for (const sgn of [-1, 1]) {
        for (const py of pinYs) {
            pinIdx++;
            const pin = makeMesh(`subdermal_anchor_pin_${pinIdx}`, pinGeo, matGoldPins);
            pin.position.set(sgn * hw * 0.56, py, backZ - 0.008 * S);
            pin.rotation.x = -Math.PI * 0.5;
            plateHost.add(pin);
        }
    }
    pinGeo.dispose();

    for (const [idx, sgn] of [-1, 1].entries()) {
        const conduitPts = [
            [sgn * 0.032 * S, 0.024 * S, backZ - 0.012 * S],
            [sgn * 0.056 * S, hh * 0.34, backZ - 0.018 * S],
            [sgn * hw * 0.52, hh * 0.46, backZ - 0.010 * S]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, L.rCable, 10, 6, { profile: 'round' });
        plateHost.add(makeMesh(`subdermal_conduit_${idx === 0 ? 'r' : 'l'}`, conduitGeo, matGoldPins));
        conduitGeo.dispose();
    }

    // Conditional Structure: Surgical Cryo-Docking Cradle vs Compact Bio-Seal Foot
    if (hasBioCradle) {
        const cradleGroup = makeGroup('bio_cradle_group');
        animGroup.add(cradleGroup);

        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH * 0.62, L.cradleD, 0.010 * S, 2, 2.35, 0.92));
        const baseMesh = markNamedPart(makeMesh('cradle_plinth_base', baseGeo, matCradle));
        baseMesh.position.set(0, L.cradleH * 0.31, 0);
        cradleGroup.add(baseMesh);
        baseGeo.dispose();

        const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW * 0.84, L.cradleH * 0.46, L.cradleD * 0.72, 0.008 * S, 2, 2.3));
        const deckMesh = makeMesh('cradle_dock_deck', deckGeo, matFrame);
        deckMesh.position.set(0, L.cradleH * 0.74, -0.010 * S);
        cradleGroup.add(deckMesh);
        deckGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.096 * S, 0.072 * S, 0.006 * S, 2, 2.3));
        const clampBoltGeo = makeLatheProfile([
            [0, 0], [L.rBolt * 0.9, 0], [L.rBolt * 0.9, 0.008 * S], [0, 0.010 * S]
        ], 8);
        for (const [idx, sgn] of [-1, 1].entries()) {
            const clampMesh = makeMesh(`cradle_side_clamp_${idx === 0 ? 'r' : 'l'}`, clampGeo, matFrame);
            clampMesh.position.set(sgn * (hw * 0.76), L.cradleH * 1.18, -0.008 * S);
            clampMesh.rotation.z = sgn * 0.14;
            cradleGroup.add(clampMesh);

            const cBolt = makeMesh(`cradle_clamp_bolt_${idx === 0 ? 'r' : 'l'}`, clampBoltGeo, matGoldPins);
            cBolt.position.set(sgn * (hw * 0.84), L.cradleH * 1.24, -0.008 * S);
            cBolt.rotation.z = -sgn * Math.PI * 0.5;
            cradleGroup.add(cBolt);
        }
        clampGeo.dispose();
        clampBoltGeo.dispose();

        const hudBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.048 * S, 0.022 * S, 0.005 * S, 2, 2.3));
        const hudBezel = markNamedPart(makeMesh('cradle_hud_bezel', hudBezelGeo, matSilicone));
        hudBezel.position.set(0, L.cradleH * 0.54, L.cradleD * 0.44);
        hudBezel.rotation.x = -0.34;
        cradleGroup.add(hudBezel);
        hudBezelGeo.dispose();

        mountSurfaceDecal('cradle_hud_decal', hudBezel, decalCradleMat, [0.146 * S, 0.036 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cradleGroup
        });

        // Rear cryo-cell canister on cradle for back_34 polish
        const cellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.068 * S], [0.022 * S, -0.068 * S], [0.026 * S, -0.056 * S],
            [0.026 * S, 0.056 * S], [0.022 * S, 0.068 * S], [0, 0.068 * S]
        ], 12));
        const cellMesh = makeMesh('cradle_rear_cryo_cell', cellGeo, matFrame);
        cellMesh.position.set(0, L.cradleH * 0.64, -L.cradleD * 0.44);
        cellMesh.rotation.z = Math.PI * 0.5;
        cradleGroup.add(cellMesh);
        cellGeo.dispose();

        const footGeo = makeRoundedBox(0.068 * S, 0.014 * S, L.cradleD * 0.86, 0.004 * S, 1, 2.2);
        for (const [idx, sgn] of [-1, 1].entries()) {
            const foot = makeMesh(`cradle_rubber_foot_${idx === 0 ? 'r' : 'l'}`, footGeo, matSilicone);
            foot.position.set(sgn * (L.cradleW * 0.34), 0.007 * S, 0);
            cradleGroup.add(foot);
        }
        footGeo.dispose();
    } else {
        const sealFootGeo = makeRoundedBox(L.plateW * 0.56, 0.022 * S, L.plateD + 0.018 * S, 0.006 * S, 2, 2.4);
        const sealFoot = markNamedPart(makeMesh('plate_bottom_bio_seal', sealFootGeo, matSilicone));
        sealFoot.position.set(0, -hh - 0.004 * S, 0);
        plateHost.add(sealFoot);
        sealFootGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.plateCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_subdermal_armor_plate', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}