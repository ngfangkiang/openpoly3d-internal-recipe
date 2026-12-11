// Asset: repulsion_armor_plate | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup (handheld_showcase) | Stylized Tactical Repulsion Armor Plate

export const meta = {
    id: 'repulsion_armor_plate',
    name: 'Repulsion Armor Plate',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'armor_shield_pickup'],
    sceneTags: ['armor', 'plate', 'repulsion', 'shield', 'scifi', 'tactical', 'powerup', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plateThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        hasSideCapacitors: { type: 'boolean', group: 'structure', default: true },
        hasFieldRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Mk-IV Repulsor',
            values: { rarity: 'epic', accentColor: '', plateThickness: 1.0, hasSideCapacitors: true, hasFieldRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Scout Plate',
            values: { rarity: 'rare', accentColor: '', plateThickness: 0.8, hasSideCapacitors: false, hasFieldRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Aegis Bastion',
            values: { rarity: 'legendary', accentColor: '', plateThickness: 1.3, hasSideCapacitors: true, hasFieldRing: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Overcharged Pulse Plate',
            values: { rarity: 'epic', accentColor: '#00E5FF', plateThickness: 1.1, hasSideCapacitors: true, hasFieldRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Vanguard Core',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', plateThickness: 0.9, hasSideCapacitors: false, hasFieldRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_med_stim_pack', 'kinetic_shield_battery', 'cyber_supply_crate', 'pulse_grenade_canister'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plateThickness = clamp(options.plateThickness, 0.8, 1.3, 1.0);
    const hasSideCapacitors = options.hasSideCapacitors !== undefined ? Boolean(options.hasSideCapacitors) : true;
    const hasFieldRing = options.hasFieldRing !== undefined ? Boolean(options.hasFieldRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, plateThickness, hasSideCapacitors, hasFieldRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { ceramic: '#2F6FD6', trim: '#2E333B', metal: '#B8C4D0', brass: '#D4A24C', core: '#00E5FF' },
        epic: { ceramic: '#4B5568', trim: '#282D36', metal: '#C2CDD9', brass: '#D4A24C', core: '#00E5FF' },
        legendary: { ceramic: '#2F3642', trim: '#22262E', metal: '#D4A24C', brass: '#E6B84C', core: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        plateW: 0.36 * S,
        plateH: 0.44 * S,
        plateD: 0.072 * S * plateThickness,
        footH: 0.032 * S,
        baseY: 0.022 * S,
        frontZ: 0.036 * S * plateThickness,
        backZ: -0.036 * S * plateThickness,
        coreY: 0.225 * S,
        bayW: 0.175 * S,
        bayH: 0.175 * S,
        bayD: 0.032 * S,
        rCore: 0.036 * S,
        rCollarIn: 0.048 * S,
        rCollarOut: 0.068 * S,
        rRingIn: 0.068 * S,
        rRingOut: 0.082 * S,
        rBolt: 0.011 * S,
        capX: 0.215 * S,
        capY: 0.215 * S,
        capH: 0.175 * S,
        rCap: 0.028 * S
    });

    const matCeramic = makeMat('mat_plate_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_plate_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.03, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_plate_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_plate_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_plate_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_plate_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_plate_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });

    const matDecal = makeCanvasDecal('mat_plate_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 26, 36, 0.86)';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);

        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('MK-IV REPULSOR', 38, h * 0.34, w - 160);

        ctx.fillStyle = coreHex;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('KINETIC FIELD READY', 38, h * 0.68, w - 180);

        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = i < 3 ? coreHex : 'rgba(255,255,255,0.25)';
            ctx.fillRect(w - 116 + i * 22, h * 0.26, 15, h * 0.48);
        }
    }, {
        width: 512, height: 192, roughness: 0.34, metalness: 0.08,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_plate_ceramic) matByName.mat_plate_ceramic.color.set(p.ceramic);
        if (matByName.mat_plate_trim) matByName.mat_plate_trim.color.set(p.trim);
        if (matByName.mat_plate_metal) matByName.mat_plate_metal.color.set(p.metal);
        if (matByName.mat_plate_brass) matByName.mat_plate_brass.color.set(p.brass);
        if (matByName.mat_plate_core) {
            matByName.mat_plate_core.color.set(g);
            setDayEmissive(matByName.mat_plate_core, g, 0.35);
            setNightEmissive(matByName.mat_plate_core, g, 1.45);
        }
        if (matByName.mat_plate_decal) {
            setDayEmissive(matByName.mat_plate_decal, g, 0.18);
            setNightEmissive(matByName.mat_plate_decal, g, 0.85);
        }
    });

    const halfW = L.plateW * 0.5;
    const sapiPts = [
        [-halfW * 0.86, L.baseY],
        [halfW * 0.86, L.baseY],
        [halfW, L.baseY + L.plateH * 0.14],
        [halfW, L.baseY + L.plateH * 0.68],
        [halfW * 0.60, L.baseY + L.plateH],
        [-halfW * 0.60, L.baseY + L.plateH],
        [-halfW, L.baseY + L.plateH * 0.68],
        [-halfW, L.baseY + L.plateH * 0.14]
    ];
    const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sapiPts, L.plateD, 0.015 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2, smoothBevel: true
    }));
    const chassisMesh = markNamedPart(makeMesh('plate_chassis_main', chassisGeo, matCeramic));
    animGroup.add(chassisMesh);
    chassisGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.82, L.footH, L.plateD * 1.18, 0.009 * S, 2, 2.4));
    const footMesh = markNamedPart(makeMesh('plate_bottom_bumper', footGeo, matRubber));
    footMesh.position.set(0, L.footH * 0.5, 0);
    animGroup.add(footMesh);
    footGeo.dispose();

    const upperYokeW = L.plateW * 0.62;
    const upperYokeH = 0.088 * S;
    const upperYokeD = 0.022 * S;
    const upperYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(upperYokeW, upperYokeH, upperYokeD, 0.008 * S, 2, 2.35, 0.88));
    const upperYokeMesh = markNamedPart(makeMesh('plate_upper_chest_slab', upperYokeGeo, matTrim));
    upperYokeMesh.position.set(0, L.baseY + L.plateH * 0.84, L.frontZ + upperYokeD * 0.5 - 0.004 * S);
    animGroup.add(upperYokeMesh);
    upperYokeGeo.dispose();

    mountSurfaceDecal('plate_status_decal', upperYokeMesh, matDecal, [upperYokeW * 0.78, upperYokeH * 0.64], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const lowerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.66, 0.072 * S, 0.024 * S, 0.009 * S, 2, 2.4, 1.08));
    const lowerGuardMesh = makeMesh('plate_lower_ab_guard', lowerGuardGeo, matTrim);
    lowerGuardMesh.position.set(0, L.baseY + 0.056 * S, L.frontZ + 0.008 * S);
    animGroup.add(lowerGuardMesh);
    lowerGuardGeo.dispose();

    const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.020 * S, 0.018 * S, 0.005 * S, { upAxis: '+z' }));
    const bayMesh = markNamedPart(makeMesh('emitter_bay_frame', bayGeo, matMetal));
    bayMesh.position.set(0, L.coreY, L.frontZ + L.bayD * 0.5 - 0.006 * S);
    animGroup.add(bayMesh);
    bayGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCollarIn, 0], [L.rCollarOut, 0], [L.rCollarOut * 0.94, 0.020 * S],
        [L.rCollarIn, 0.024 * S], [L.rCollarIn, 0]
    ], 18));
    const collarMesh = makeMesh('emitter_collar_ring', collarGeo, matBrass);
    collarMesh.rotation.x = Math.PI * 0.5;
    collarMesh.position.set(0, L.coreY, L.frontZ + 0.010 * S);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.frontZ + 0.026 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    coreGeo.scale(1.0, 1.0, 0.55);
    corePivot.add(markNamedPart(makeMesh('repulsor_core_crystal', coreGeo, matCore, false)));
    coreGeo.dispose();

    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const vane = makeMesh(`emitter_vane_${i + 1}`, vaneGeo, matBrass);
        vane.position.set(Math.cos(ang) * (L.rCore + 0.004 * S), Math.sin(ang) * (L.rCore + 0.004 * S), 0);
        vane.rotation.z = ang - Math.PI * 0.5;
        corePivot.add(vane);
    }
    vaneGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, 0.022 * S], [L.rCollarIn * 0.62, 0.019 * S], [L.rCollarIn * 0.96, 0.004 * S],
        [L.rCollarIn * 0.96, 0], [0, 0]
    ], 16);
    const domeMesh = makeMesh('emitter_lens_dome', domeGeo, matGlass, false);
    domeMesh.rotation.x = Math.PI * 0.5;
    domeMesh.position.set(0, L.coreY, L.frontZ + 0.024 * S);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    if (hasFieldRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, L.frontZ + 0.032 * S], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRingIn, -0.007 * S], [L.rRingOut, -0.005 * S], [L.rRingOut, 0.005 * S],
            [L.rRingIn, 0.007 * S], [L.rRingIn, -0.007 * S]
        ], 20));
        const ringMesh = makeMesh('repulsor_field_ring', ringGeo, matMetal);
        ringMesh.rotation.x = Math.PI * 0.5;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.3));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const node = makeMesh(`field_ring_node_${i + 1}`, nodeGeo, matBrass);
            node.position.set(Math.cos(ang) * ((L.rRingIn + L.rRingOut) * 0.5), Math.sin(ang) * ((L.rRingIn + L.rRingOut) * 0.5), 0);
            node.rotation.z = ang;
            ringPivot.add(node);
        }
        nodeGeo.dispose();
    }

    if (hasSideCapacitors) {
        const capBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.capH * 0.5], [L.rCap * 0.78, -L.capH * 0.5], [L.rCap, -L.capH * 0.38],
            [L.rCap, L.capH * 0.38], [L.rCap * 0.78, L.capH * 0.5], [0, L.capH * 0.5]
        ], 14));
        const capBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCap * 0.96, -0.014 * S], [L.rCap * 1.14, -0.010 * S],
            [L.rCap * 1.14, 0.010 * S], [L.rCap * 0.96, 0.014 * S], [L.rCap * 0.96, -0.014 * S]
        ], 14));
        const stripGeo = makeRoundedBox(0.010 * S, L.capH * 0.52, 0.012 * S, 0.003 * S, 1, 2.2);

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const pod = markNamedPart(makeMesh(`capacitor_pod_${side}`, capBodyGeo, matTrim));
            pod.position.set(sgn * L.capX, L.capY, 0.004 * S);
            animGroup.add(pod);

            for (const [bi, by] of [['top', 0.048 * S], ['bot', -0.048 * S]]) {
                const band = makeMesh(`capacitor_coil_${bi}_${side}`, capBandGeo, matBrass);
                band.position.set(sgn * L.capX, L.capY + by, 0.004 * S);
                animGroup.add(band);

                animGroup.add(makeStrutBetween(
                    `capacitor_strut_${bi}_${side}`,
                    [sgn * (halfW - 0.012 * S), L.capY + by, 0.004 * S],
                    [sgn * L.capX, L.capY + by, 0.004 * S],
                    0.012 * S, matMetal, { embed: 0.014 * S }
                ));
            }

            const strip = makeMesh(`capacitor_charge_${side}`, stripGeo, matCore, false);
            strip.position.set(sgn * (L.capX + L.rCap * 0.85), L.capY, 0.012 * S);
            animGroup.add(strip);
        }
        capBodyGeo.dispose();
        capBandGeo.dispose();
        stripGeo.dispose();
    }

    const handlePts = [
        [-0.068 * S, L.baseY + L.plateH - 0.012 * S, 0],
        [-0.060 * S, L.baseY + L.plateH + 0.036 * S, 0],
        [0, L.baseY + L.plateH + 0.046 * S, 0],
        [0.060 * S, L.baseY + L.plateH + 0.036 * S, 0],
        [0.068 * S, L.baseY + L.plateH - 0.012 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 12, 8, { profile: 'strap', aspect: 1.35, normalHint: [0, 0, 1] });
    animGroup.add(markNamedPart(makeMesh('top_carry_handle', handleGeo, matRubber)));
    handleGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.026 * S, 0.034 * S, 0.006 * S, 1, 2.3));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const buckle = makeMesh(`shoulder_strap_buckle_${side}`, buckleGeo, matMetal);
        buckle.position.set(sgn * halfW * 0.68, L.baseY + L.plateH * 0.90, 0);
        buckle.rotation.z = -sgn * 0.65;
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.3));
    const beaconBase = makeMesh('transponder_housing', beaconBaseGeo, matMetal);
    beaconBase.position.set(-halfW * 0.42, L.baseY + L.plateH + 0.006 * S, 0.010 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLedGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const beaconLed = makeMesh('transponder_status_led', beaconLedGeo, matCore, false);
    beaconLed.position.set(-halfW * 0.42, L.baseY + L.plateH + 0.024 * S, 0.010 * S);
    animGroup.add(beaconLed);
    beaconLedGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.010 * S], [L.rBolt * 0.72, 0.014 * S], [0, 0.014 * S]
    ], 6);
    const boltCoords = [
        [-halfW * 0.76, L.baseY + L.plateH * 0.66],
        [halfW * 0.76, L.baseY + L.plateH * 0.66],
        [-halfW * 0.76, L.baseY + L.plateH * 0.22],
        [halfW * 0.76, L.baseY + L.plateH * 0.22]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const bolt = makeMesh(`front_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(boltCoords[i][0], boltCoords[i][1], L.frontZ - 0.002 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const backPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.74, L.plateH * 0.44, 0.024 * S, 0.010 * S, 2, 2.5));
    const backPad = markNamedPart(makeMesh('back_trauma_cushion', backPadGeo, matTrim));
    backPad.position.set(0, L.baseY + L.plateH * 0.32, L.backZ - 0.008 * S);
    animGroup.add(backPad);
    backPadGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.54, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.2));
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`back_heatsink_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, L.baseY + L.plateH * (0.62 + i * 0.068), L.backZ - 0.007 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.082 * S, 0.022 * S, 0.007 * S, 1, 2.3));
    const backClasp = makeMesh('back_docking_clasp', claspGeo, matBrass);
    backClasp.position.set(0, L.baseY + L.plateH * 0.32, L.backZ - 0.022 * S);
    animGroup.add(backClasp);
    claspGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.baseY + L.plateH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_repulsion_plate', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}