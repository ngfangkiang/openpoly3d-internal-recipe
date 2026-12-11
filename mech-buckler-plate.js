// Asset: mech_buckler_plate | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Tactical Mech Buckler Plate (aegis_shield · handheld_showcase · grip-center)
// Layers: Dark Gunmetal Frame -> Faceted Mech Plate -> ERA/Bulwark Armor -> Recessed Aegis Core -> Rear Arm Cradle

export const meta = {
    id: 'mech_buckler_plate',
    name: 'Mech Buckler Plate',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'reactive_armor', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'buckler', 'mech', 'scifi', 'trooper', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plateWidth: { type: 'number', group: 'proportion', default: 0.58, min: 0.46, max: 0.72, step: 0.04 },
        plateHeight: { type: 'number', group: 'proportion', default: 0.70, min: 0.56, max: 0.86, step: 0.05 },
        reactiveStyle: { type: 'select', group: 'structure', default: 'twin_era', options: ['clean', 'twin_era', 'heavy_bulwark'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard ERA Buckler', values: { rarity: 'epic', accentColor: '', plateWidth: 0.58, plateHeight: 0.70, reactiveStyle: 'twin_era', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Light Buckler', values: { rarity: 'rare', accentColor: '', plateWidth: 0.46, plateHeight: 0.56, reactiveStyle: 'clean', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Bulwark Plate', values: { rarity: 'legendary', accentColor: '', plateWidth: 0.72, plateHeight: 0.86, reactiveStyle: 'heavy_bulwark', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Aegis', values: { rarity: 'epic', accentColor: '#00E5FF', plateWidth: 0.60, plateHeight: 0.72, reactiveStyle: 'twin_era', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Breacher Wide Shield', values: { rarity: 'legendary', accentColor: '#FF9E2C', plateWidth: 0.66, plateHeight: 0.62, reactiveStyle: 'heavy_bulwark', nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['scifi_mech_trooper', 'tactical_pulse_carbine', 'mech_thruster_pack', 'industrial_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plateWidth = clamp(options.plateWidth, 0.46, 0.72, 0.58);
    const plateHeight = clamp(options.plateHeight, 0.56, 0.86, 0.70);
    const reactiveStyle = pick(options.reactiveStyle, ['clean', 'twin_era', 'heavy_bulwark'], 'twin_era');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, plateWidth, plateHeight, reactiveStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { armor: '#5D738A', era: '#425366', frame: '#2E343D', trim: '#B8C4D0', grip: '#2B3038', pad: '#3B424D', glow: '#2F81F7' },
        epic: { armor: '#D6DDE6', era: '#4A5668', frame: '#2A303A', trim: '#D4A24C', grip: '#2C313A', pad: '#3F4652', glow: '#00E5FF' },
        legendary: { armor: '#2F3947', era: '#C93B4B', frame: '#232830', trim: '#D8A648', grip: '#3A2C22', pad: '#483D38', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plateW: plateWidth * S,
        plateH: plateHeight * S,
        halfW: plateWidth * 0.5 * S,
        halfH: plateHeight * 0.5 * S,
        frameThick: 0.044 * S,
        plateThick: 0.048 * S,
        frameZ: 0.088 * S,
        plateZ: 0.124 * S,
        plateFrontZ: 0.148 * S,
        bayY: 0.055 * S,
        bayW: Math.min(plateWidth * 0.36, 0.22) * S,
        bayH: Math.min(plateHeight * 0.30, 0.21) * S,
        bayD: 0.036 * S,
        bayZ: 0.160 * S,
        coreZ: 0.174 * S,
        gripLen: 0.21 * S,
        rGrip: 0.022 * S,
        rCore: 0.040 * S,
        rRing: 0.068 * S,
        rRivet: 0.011 * S
    });

    const matArmor = makeMat('mat_buckler_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.58,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matEra = makeMat('mat_buckler_era', 'secondary_trim', {
        color: pal.era, roughness: 0.44, metalness: 0.20, hdrMetalness: 0.48,
        microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_buckler_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84
    });
    const matTrim = makeMat('mat_buckler_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_buckler_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matPad = makeMat('mat_buckler_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_buckler_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matCore = makeMat('mat_buckler_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_buckler_armor) matByName.mat_buckler_armor.color.set(p.armor);
        if (matByName.mat_buckler_era) matByName.mat_buckler_era.color.set(p.era);
        if (matByName.mat_buckler_frame) matByName.mat_buckler_frame.color.set(p.frame);
        if (matByName.mat_buckler_trim) matByName.mat_buckler_trim.color.set(p.trim);
        if (matByName.mat_buckler_grip) matByName.mat_buckler_grip.color.set(p.grip);
        if (matByName.mat_buckler_pad) matByName.mat_buckler_pad.color.set(p.pad);
        if (matByName.mat_buckler_core) {
            matByName.mat_buckler_core.color.set(g);
            setDayEmissive(matByName.mat_buckler_core, g, 0.38);
            setNightEmissive(matByName.mat_buckler_core, g, 1.50);
        }
    });

    // 1. Grip Assembly centered strictly at [0, 0, 0] + Rear Forearm Cradle (-Z detail)
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'buckler_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.105 * S, 0.008 * S, 2, 2.5));
    for (const [idx, sy] of [-1, 1].entries()) {
        const stanchion = makeMesh(`grip_stanchion_${idx === 0 ? 'bot' : 'top'}`, stanchionGeo, matFrame);
        stanchion.position.set(0, sy * (L.gripLen * 0.44), 0.038 * S);
        animGroup.add(stanchion);
    }
    stanchionGeo.dispose();

    const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.42, L.plateH * 0.62, 0.038 * S, 0.012 * S, 2, 2.5));
    const rearSpine = markNamedPart(makeMesh('buckler_rear_spine', rearSpineGeo, matFrame));
    rearSpine.position.set(0, 0, 0.068 * S);
    animGroup.add(rearSpine);
    rearSpineGeo.dispose();

    const padGeo = makeRoundedBox(L.plateW * 0.30, L.plateH * 0.42, 0.026 * S, 0.010 * S, 2, 2.4);
    const armPad = markNamedPart(makeMesh('buckler_forearm_pad', padGeo, matPad));
    armPad.position.set(0, 0, 0.049 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.038 * S, 0.020 * S, 0.006 * S, 2, 2.5));
    for (const [idx, sy] of [-1, 1].entries()) {
        const yStrap = sy * (L.plateH * 0.21);
        const strapSpanX = L.plateW * 0.24;
        const strapGeo = makeTaperedTube([
            [-strapSpanX, yStrap, 0.072 * S],
            [-strapSpanX * 0.85, yStrap, -0.012 * S],
            [0, yStrap, -0.044 * S],
            [strapSpanX * 0.85, yStrap, -0.012 * S],
            [strapSpanX, yStrap, 0.072 * S]
        ], 0.015 * S, 18, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`forearm_strap_${idx === 0 ? 'bot' : 'top'}`, strapGeo, matGrip));
        strapGeo.dispose();

        for (const [bIdx, sx] of [-1, 1].entries()) {
            const buckle = makeMesh(`strap_buckle_${idx}_${bIdx}`, buckleGeo, matTrim);
            buckle.position.set(sx * strapSpanX * 0.86, yStrap, 0.038 * S);
            animGroup.add(buckle);
        }
    }
    buckleGeo.dispose();

    // Rear diagonal shock struts bridging spine to outer frame corners
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            makeStrutBetween(
                `rear_damper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
                [sx * L.plateW * 0.14, sy * L.plateH * 0.20, 0.068 * S],
                [sx * L.halfW * 0.72, sy * L.halfH * 0.66, L.frameZ - 0.008 * S],
                [0.012 * S, 0.009 * S], matTrim, { embed: 0.012 * S, parent: animGroup }
            );
        }
    }

    // Rear asymmetric capacitor pack (hero asymmetry on BACK 3/4)
    const capPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.135 * S, 0.036 * S, 0.010 * S, 2, 2.5));
    const capPack = markNamedPart(makeMesh('rear_capacitor_pack', capPackGeo, matEra));
    capPack.position.set(-L.halfW * 0.44, L.halfH * 0.38, 0.060 * S);
    animGroup.add(capPack);
    capPackGeo.dispose();

    const capCellGeo = makeRoundedBox(0.022 * S, 0.072 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const capCell = makeMesh('rear_capacitor_cell', capCellGeo, matCore, false);
    capCell.position.set(-L.halfW * 0.44 - 0.020 * S, L.halfH * 0.38, 0.044 * S);
    animGroup.add(capCell);
    capCellGeo.dispose();

    // 2. Layer 1: Dark Gunmetal Octagonal Inner Chassis
    const fW = L.halfW * 0.94;
    const fH = L.halfH * 0.94;
    const framePts = [
        [-fW * 0.62, fH], [fW * 0.62, fH],
        [fW, fH * 0.56], [fW * 0.94, -fH * 0.48],
        [fW * 0.44, -fH], [-fW * 0.44, -fH],
        [-fW * 0.94, -fH * 0.48], [-fW, fH * 0.56]
    ];
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(framePts, L.frameThick, 0.012 * S, {
        axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 2
    }), 0.12);
    const frameMesh = markNamedPart(makeMesh('buckler_inner_frame', frameGeo, matFrame));
    frameMesh.position.set(0, 0, L.frameZ);
    animGroup.add(frameMesh);
    frameGeo.dispose();

    // 3. Layer 2: Main Faceted Mech Armor Buckler Plate
    const pW = L.halfW;
    const pH = L.halfH;
    const platePts = [
        [-pW * 0.56, pH], [pW * 0.56, pH],
        [pW, pH * 0.50], [pW * 0.90, -pH * 0.44],
        [pW * 0.38, -pH], [-pW * 0.38, -pH],
        [-pW * 0.90, -pH * 0.44], [-pW, pH * 0.50]
    ];
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateThick, 0.014 * S, {
        axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2
    }), 0.15);
    const plateMesh = markNamedPart(makeMesh('buckler_main_plate', plateGeo, matArmor));
    plateMesh.position.set(0, 0, L.plateZ);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    // Top & Bottom Forged Impact Bumpers
    const topBumpGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-pW * 0.54, 0.036 * S], [pW * 0.54, 0.036 * S],
        [pW * 0.66, -0.026 * S], [-pW * 0.66, -0.026 * S]
    ], 0.062 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const topBump = markNamedPart(makeMesh('buckler_top_bumper', topBumpGeo, matTrim));
    topBump.position.set(0, pH - 0.010 * S, L.plateZ + 0.006 * S);
    animGroup.add(topBump);
    topBumpGeo.dispose();

    const botBumpGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-pW * 0.42, 0.028 * S], [pW * 0.42, 0.028 * S],
        [pW * 0.26, -0.044 * S], [-pW * 0.26, -0.044 * S]
    ], 0.060 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const botBump = markNamedPart(makeMesh('buckler_bottom_bumper', botBumpGeo, matTrim));
    botBump.position.set(0, -pH + 0.008 * S, L.plateZ + 0.006 * S);
    animGroup.add(botBump);
    botBumpGeo.dispose();

    // 4. Layer 3: Recessed Central Emitter Bay + Rotating Energy Aegis Core
    const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.026 * S, 0.016 * S, 0.006 * S, {
        face: '+z'
    }), 0.13);
    const bayMesh = markNamedPart(makeMesh('buckler_core_bay', bayGeo, matFrame));
    bayMesh.position.set(0, L.bayY, L.bayZ);
    animGroup.add(bayMesh);
    bayGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGemGeo.scale(1.0, 1.0, 0.58);
    corePivot.add(makeMesh('buckler_aegis_crystal', coreGemGeo, matCore, false));
    coreGemGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bayY, L.coreZ - 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: -10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.010 * S, 8, 24);
    ringPivot.add(makeMesh('buckler_emitter_ring', ringGeo, matTrim));
    ringGeo.dispose();

    const emitterFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.028 * S, 0.018 * S, 0.004 * S, 2, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`emitter_fin_${i}`, emitterFinGeo, matFrame);
        fin.position.set(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0.004 * S);
        fin.rotation.z = ang;
        ringPivot.add(fin);
    }
    emitterFinGeo.dispose();

    // 5. Hero Asymmetry: Top-Left Tactical Sensor Pod + Comms Whip Antenna
    const podX = pW * 0.56;
    const podY = pH * 0.68;
    const sensorPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.072 * S, 0.064 * S, 0.012 * S, 2, 2.5));
    const sensorPod = markNamedPart(makeMesh('buckler_sensor_pod', sensorPodGeo, matFrame));
    sensorPod.position.set(podX, podY, L.plateZ + 0.020 * S);
    animGroup.add(sensorPod);
    sensorPodGeo.dispose();

    const lensGeo = new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.016 * S, 12);
    lensGeo.rotateX(Math.PI * 0.5);
    const lensMesh = makeMesh('buckler_sensor_lens', lensGeo, matGlass, false);
    lensMesh.position.set(podX, podY, L.plateZ + 0.052 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const antennaGeo = new THREE.CylinderGeometry(0.004 * S, 0.008 * S, 0.13 * S, 8);
    const antennaMesh = makeMesh('buckler_comms_antenna', antennaGeo, matTrim);
    antennaMesh.position.set(podX + 0.028 * S, podY + 0.088 * S, L.plateZ + 0.008 * S);
    antennaMesh.rotation.z = -0.14;
    animGroup.add(antennaMesh);
    antennaGeo.dispose();

    // 6. Structure Knob Geometry: Reactive ERA Tiles & Heavy Bulwark Extensions
    if (reactiveStyle === 'twin_era' || reactiveStyle === 'heavy_bulwark') {
        const eraW = pW * 0.34;
        const eraH = pH * 0.42;
        const eraGeo = bakeConvexEdgeHighlight(makeRoundedBox(eraW, eraH, 0.032 * S, 0.010 * S, 2, 2.55), 0.14);
        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(eraW * 0.82, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            const tile = markNamedPart(makeMesh(`buckler_era_tile_${sx > 0 ? 'l' : 'r'}`, eraGeo, matEra));
            tile.position.set(sx * (pW * 0.66), -0.02 * S, L.plateFrontZ + 0.012 * S);
            tile.rotation.y = sx * 0.14;
            animGroup.add(tile);

            for (const sy of [-1, 1]) {
                const clip = makeMesh(`era_bracket_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, clipGeo, matTrim);
                clip.position.set(sx * (pW * 0.66), -0.02 * S + sy * (eraH * 0.36), L.plateFrontZ + 0.026 * S);
                clip.rotation.y = sx * 0.14;
                animGroup.add(clip);
            }
        }
        eraGeo.dispose();
        clipGeo.dispose();
    }

    if (reactiveStyle === 'heavy_bulwark') {
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, pH * 0.36], [0.085 * S, pH * 0.24],
            [0.072 * S, -pH * 0.30], [0, -pH * 0.38]
        ], 0.044 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
        for (const sx of [-1, 1]) {
            const wing = markNamedPart(makeMesh(`bulwark_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matArmor));
            wing.position.set(sx * (pW - 0.018 * S), 0.02 * S, L.plateZ - 0.008 * S);
            if (sx < 0) wing.rotation.y = Math.PI;
            animGroup.add(wing);
        }
        wingGeo.dispose();

        const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(pW * 0.88, 0.056 * S, 0.068 * S, 0.012 * S, 2, 2.55));
        const brow = markNamedPart(makeMesh('bulwark_brow_hood', browGeo, matEra));
        brow.position.set(0, pH * 0.72, L.plateFrontZ + 0.016 * S);
        brow.rotation.x = 0.22;
        animGroup.add(brow);
        browGeo.dispose();

        const ramGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.065 * S, 0.028 * S], [0.065 * S, 0.028 * S],
            [0.022 * S, -0.105 * S], [-0.022 * S, -0.105 * S]
        ], 0.044 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
        const ram = markNamedPart(makeMesh('bulwark_breach_ram', ramGeo, matFrame));
        ram.position.set(0, -pH - 0.022 * S, L.plateZ + 0.010 * S);
        animGroup.add(ram);
        ramGeo.dispose();
    }

    // 7. Tertiary Hardware: Domed 1.5x Rivets & 512px Front Tactical Stencil Decal
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [-pW * 0.44, pH * 0.82], [pW * 0.30, pH * 0.82],
        [-pW * 0.72, pH * 0.38], [pW * 0.72, pH * 0.38],
        [-pW * 0.46, -pH * 0.66], [pW * 0.46, -pH * 0.66]
    ];
    for (const [idx, [rx, ry]] of rivetCoords.entries()) {
        const riv = makeMesh(`plate_rivet_${idx}`, rivetGeo, matTrim);
        riv.position.set(rx, ry, L.plateFrontZ + 0.002 * S);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const stencilMat = makeCanvasDecal('mat_buckler_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(36, 36, w - 72, 92);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 178);
        ctx2d.lineTo(w * 0.74, 290);
        ctx2d.lineTo(w * 0.5, 250);
        ctx2d.lineTo(w * 0.26, 290);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 52px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AEGIS-04', w * 0.5, 84, w - 96);
        ctx2d.fillStyle = pal.frame;
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(48 + i * 72, h - 98, 42, 46);
        }
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.22 });

    mountSurfaceDecal('buckler_front_stencil', plateMesh, stencilMat, [L.plateW * 0.28, L.plateH * 0.16], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, -L.plateH * 0.23],
        parent: animGroup
    });

    // 8. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.bayY, L.coreZ + 0.045 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_buckler_plate', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}