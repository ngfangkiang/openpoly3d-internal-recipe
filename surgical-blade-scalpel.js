// Asset: surgical_blade_scalpel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi surgical scalpel with bayonet lock, sculpted bolster, knurled grip & bio-charge core.
export const meta = {
    id: 'surgical_blade_scalpel',
    name: 'Surgical Blade Scalpel',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'precision_tool', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'blade', 'scalpel', 'surgical', 'medical', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'surgical_steel', options: ['surgical_steel', 'titanium_black', 'cyber_sterile'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        bladeStyle: { type: 'select', group: 'structure', default: 'curved_10', options: ['curved_10', 'lancet_11', 'precision_15'] },
        hasSafetyGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'No.10 Surgical Hero', values: { finish: 'surgical_steel', accentColor: '', bladeLength: 0.22, bladeStyle: 'curved_10', hasSafetyGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'No.15 Micro Precision', values: { finish: 'surgical_steel', accentColor: '', bladeLength: 0.16, bladeStyle: 'precision_15', hasSafetyGuard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Cyber Cryo Scalpel', values: { finish: 'cyber_sterile', accentColor: '', bladeLength: 0.30, bladeStyle: 'curved_10', hasSafetyGuard: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops Lancet', values: { finish: 'titanium_black', accentColor: '#00E5FF', bladeLength: 0.24, bladeStyle: 'lancet_11', hasSafetyGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian No.11 Striker', values: { finish: 'titanium_black', accentColor: '#FF9E2C', bladeLength: 0.20, bladeStyle: 'lancet_11', hasSafetyGuard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['sterile_medkit_case', 'surgical_instrument_tray', 'bio_stasis_injector', 'cyber_medic_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['surgical_steel', 'titanium_black', 'cyber_sterile'], 'surgical_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.16, 0.30, 0.22);
    const bladeStyle = pick(options.bladeStyle, ['curved_10', 'lancet_11', 'precision_15'], 'curved_10');
    const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, bladeStyle, hasSafetyGuard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: finish === 'cyber_sterile' ? 'epic' : 'rare' });

    const PALETTES = {
        surgical_steel: { blade: '#DCE6F0', bolster: '#B4C2D0', core: '#38414C', grip: '#2F6FD6', lanyard: '#C93B4B', glow: '#00E5FF' },
        titanium_black: { blade: '#B8C4D0', bolster: '#4A525E', core: '#262B33', grip: '#343A44', lanyard: '#FF9E2C', glow: '#FF9E2C' },
        cyber_sterile: { blade: '#E4EEF8', bolster: '#EEF5FB', core: '#2E3846', grip: '#3B8C5A', lanyard: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.surgical_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        handleLen: 0.24 * S,
        handleThickX: 0.036 * S,
        handleDepthZ: 0.056 * S,
        bolsterThickX: 0.052 * S,
        bolsterDepthZ: 0.092 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.018 * S,
        rRivet: 0.0075 * S,
        rGem: 0.018 * S
    });

    const matBlade = makeMat('mat_scalpel_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBolster = makeMat('mat_scalpel_bolster', 'primary_surface', {
        color: pal.bolster, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.86
    });
    const matCore = makeMat('mat_scalpel_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGrip = makeMat('mat_scalpel_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matLanyard = makeMat('mat_scalpel_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_scalpel_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.surgical_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scalpel_blade) matByName.mat_scalpel_blade.color.set(p.blade);
        if (matByName.mat_scalpel_bolster) matByName.mat_scalpel_bolster.color.set(p.bolster);
        if (matByName.mat_scalpel_core) matByName.mat_scalpel_core.color.set(p.core);
        if (matByName.mat_scalpel_grip) matByName.mat_scalpel_grip.color.set(p.grip);
        if (matByName.mat_scalpel_lanyard) matByName.mat_scalpel_lanyard.color.set(p.lanyard);
        if (matByName.mat_scalpel_gem) {
            matByName.mat_scalpel_gem.color.set(g);
            setDayEmissive(matByName.mat_scalpel_gem, g, 0.32);
            setNightEmissive(matByName.mat_scalpel_gem, g, 1.45);
        }
    });

    // 1. Ergonomic Flat-Oval Handle & Dark Inner Spine Tang (centered on grip [0,0,0])
    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleThickX, L.handleLen, L.handleDepthZ, 0.011 * S, 2, 2.45, 1.08), 0.10);
    const handleMesh = markNamedPart(makeMesh('scalpel_handle_core', handleGeo, matBolster));
    handleMesh.position.set(0, 0, 0);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const tangGeo = makeRoundedBox(L.handleThickX * 0.56, L.handleLen * 0.92, 0.020 * S, 0.005 * S, 2, 2.4);
    const tangMesh = makeMesh('scalpel_spine_tang', tangGeo, matCore);
    tangMesh.position.set(0, 0.008 * S, -L.handleDepthZ * 0.42);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    // Knurled Rubber Grip Sleeve & 4 Sculpted Tactile Ribs
    const sleeveGeo = makeRoundedBox(L.handleThickX + 0.012 * S, 0.112 * S, L.handleDepthZ + 0.012 * S, 0.012 * S, 2, 2.4);
    const sleeveMesh = markNamedPart(makeMesh('scalpel_grip_sleeve_main', sleeveGeo, matGrip));
    sleeveMesh.position.set(0, -0.012 * S, 0);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const ribGeo = makeRoundedBox(L.handleThickX + 0.022 * S, 0.011 * S, L.handleDepthZ + 0.022 * S, 0.005 * S, 2, 2.4);
    const ribYs = [-0.048 * S, -0.024 * S, 0.0, 0.024 * S];
    for (const [idx, ry] of ribYs.entries()) {
        const rib = makeMesh(`scalpel_grip_rib_${idx}`, ribGeo, matCore);
        rib.position.set(0, ry, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 2. Weighted Tapered Pommel, Sterilization Ring & Skinned ID Ribbon
    const pommelTopY = -L.handleLen * 0.5 + 0.012 * S;
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.060 * S],
        [0.014 * S, -0.056 * S],
        [0.024 * S, -0.036 * S],
        [0.029 * S, -0.014 * S],
        [0.024 * S, 0.0],
        [0, 0.0]
    ], 14, [0.82, 1.0, 1.15]), 0.12);
    const pommelMesh = markNamedPart(makeMesh('scalpel_pommel_cap', pommelGeo, matCore));
    pommelMesh.position.set(0, pommelTopY, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const pommelBezelGeo = makeLatheProfile([
        [0, -0.014 * S],
        [0.031 * S, -0.014 * S],
        [0.033 * S, -0.006 * S],
        [0.031 * S, 0.002 * S],
        [0, 0.002 * S]
    ], 14, [0.84, 1.0, 1.16]);
    const pommelBezel = makeMesh('scalpel_pommel_bezel', pommelBezelGeo, matBolster);
    pommelBezel.position.set(0, pommelTopY - 0.008 * S, 0);
    animGroup.add(pommelBezel);
    pommelBezelGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const pommelRing = makeMesh('scalpel_pommel_ring', ringGeo, matBlade);
    pommelRing.position.set(0, pommelTopY - 0.064 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelTopY - 0.072 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const ribbon = makeSkinnedTube('scalpel_sterile_ribbon', [
        [0, 0, 0],
        [0.005 * S, -0.048 * S, -0.006 * S],
        [0.009 * S, -0.105 * S, -0.010 * S]
    ], [0.012 * S, 0.018 * S, 0.007 * S], matLanyard, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of ribbon.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 3. Oversized Sculpted Bolster, Finger Ramp, Bayonet Collar & Quick-Release Slider
    const bolsterY = L.handleLen * 0.5 + 0.014 * S;
    const hw = L.bolsterDepthZ * 0.5;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.88, -0.022 * S],
        [hw * 0.84, -0.022 * S],
        [hw, 0.008 * S],
        [hw * 0.78, 0.032 * S],
        [-hw * 0.72, 0.028 * S],
        [-hw * 0.96, 0.006 * S]
    ], L.bolsterThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('scalpel_bolster_main', bolsterGeo, matBolster));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [hw * 0.22, -0.018 * S],
        [hw * 1.18, 0.004 * S],
        [hw * 0.92, 0.034 * S],
        [hw * 0.18, 0.028 * S]
    ], L.bolsterThickX * 0.74, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const rampMesh = makeMesh('scalpel_finger_ramp', rampGeo, matCore);
    rampMesh.position.set(0, bolsterY + 0.004 * S, 0);
    animGroup.add(rampMesh);
    rampGeo.dispose();

    const collarY = bolsterY + 0.042 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.046 * S, 0.062 * S, 0.008 * S, 2, 2.45), 0.12);
    const collarMesh = markNamedPart(makeMesh('scalpel_bayonet_collar', collarGeo, matCore));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const bayonetKeyGeo = makeRoundedBox(L.bladeThickX + 0.010 * S, 0.056 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    const bayonetKey = makeMesh('scalpel_bayonet_key', bayonetKeyGeo, matCore);
    bayonetKey.position.set(0, collarY + 0.034 * S, -0.004 * S);
    animGroup.add(bayonetKey);
    bayonetKeyGeo.dispose();

    // Asymmetric +X Quick-Release Blade Lock Slider (prismatic_slide)
    const lockPivot = markNamedPart(mountPivotAtLocal('blade_lock_pivot', animGroup, [L.bolsterThickX * 0.48, bolsterY + 0.006 * S, -0.006 * S], {
        role: 'blade_release_slide', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.014 * S, 0] }
    }));
    const sliderGeo = makeRoundedBox(0.016 * S, 0.034 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    lockPivot.add(makeMesh('scalpel_lock_slider', sliderGeo, matCore));
    sliderGeo.dispose();
    const nubGeo = makeRoundedBox(0.008 * S, 0.012 * S, 0.014 * S, 0.003 * S, 2, 2.4);
    const nubMesh = makeMesh('scalpel_lock_nub', nubGeo, matGrip);
    nubMesh.position.set(0.008 * S, 0, 0);
    lockPivot.add(nubMesh);
    nubGeo.dispose();

    // 4 Oversized Domed Surgical Fasteners on Bolster
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`scalpel_bolster_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.bolsterThickX * 0.48), bolsterY + 0.004 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Bio-Charge Core Bezel & Energy Core Crystal on core_pivot
    const bezelGeo = makeLatheProfile([
        [0, -0.012 * S],
        [0.022 * S, -0.012 * S],
        [0.024 * S, 0.004 * S],
        [0.018 * S, 0.012 * S],
        [0, 0.012 * S]
    ], 12);
    const coreBezel = makeMesh('scalpel_core_bezel', bezelGeo, matCore);
    coreBezel.rotation.z = Math.PI * 0.5;
    coreBezel.position.set(-L.bolsterThickX * 0.48, bolsterY + 0.004 * S, 0);
    animGroup.add(coreBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-L.bolsterThickX * 0.56, bolsterY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('scalpel_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 4. Faceted Surgical Blade (+Y Tip, +Z Curved Cutting Edge, -Z Reinforced Spine)
    const bladeBaseY = collarY + 0.014 * S;
    let bladePts;
    let tipZ = -0.008 * S;
    if (bladeStyle === 'lancet_11') {
        tipZ = -0.006 * S;
        bladePts = [
            [-0.018 * S, 0],
            [0.028 * S, 0],
            [0.026 * S, L.bladeLen * 0.24],
            [0.015 * S, L.bladeLen * 0.62],
            [tipZ, L.bladeLen],
            [-0.021 * S, L.bladeLen * 0.78],
            [-0.021 * S, L.bladeLen * 0.24]
        ];
    } else if (bladeStyle === 'precision_15') {
        tipZ = -0.008 * S;
        bladePts = [
            [-0.016 * S, 0],
            [0.019 * S, 0],
            [0.021 * S, L.bladeLen * 0.42],
            [0.032 * S, L.bladeLen * 0.72],
            [0.018 * S, L.bladeLen * 0.90],
            [tipZ, L.bladeLen],
            [-0.019 * S, L.bladeLen * 0.84],
            [-0.019 * S, L.bladeLen * 0.36]
        ];
    } else {
        tipZ = -0.008 * S;
        bladePts = [
            [-0.019 * S, 0],
            [0.024 * S, 0],
            [0.038 * S, L.bladeLen * 0.30],
            [0.036 * S, L.bladeLen * 0.64],
            [0.019 * S, L.bladeLen * 0.86],
            [tipZ, L.bladeLen],
            [-0.023 * S, L.bladeLen * 0.88],
            [-0.023 * S, L.bladeLen * 0.28]
        ];
    }

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.0045 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('scalpel_blade_main', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.026 * S, 0],
        [-0.010 * S, 0],
        [-0.010 * S, L.bladeLen * 0.68],
        [-0.024 * S, L.bladeLen * 0.74]
    ], L.bladeThickX + 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.14);
    const spineMesh = makeMesh('scalpel_blade_spine', spineGeo, matBolster);
    spineMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Recessed Fuller Panels on Both Blade Faces (+X and -X)
    const fullerH = L.bladeLen * 0.34;
    const fullerY = bladeBaseY + L.bladeLen * 0.36;
    for (const sx of [-1, 1]) {
        const fGeo = makeRecessedPanel(0.012 * S, fullerH, 0.018 * S, 0.003 * S, 0.004 * S, 0.0015 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const fMesh = makeMesh(`scalpel_blade_fuller_${sx > 0 ? 'l' : 'r'}`, fGeo, roleProfile.enableEnergyCore ? matGem : matCore);
        fMesh.position.set(sx * (L.bladeThickX * 0.5 + 0.002 * S), fullerY, 0.004 * S);
        animGroup.add(fMesh);
        fGeo.dispose();
    }

    // 5. Optional Protective Safety Guard Rails & Front Finger-Stop Fin (Structure Knob)
    if (hasSafetyGuard) {
        const railGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.028 * S, -0.010 * S],
            [0.036 * S, -0.006 * S],
            [0.044 * S, 0.038 * S],
            [0.018 * S, 0.056 * S],
            [-0.026 * S, 0.042 * S]
        ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
        const claspGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.024 * S, 0.004 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const rail = makeMesh(`scalpel_guard_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matGrip);
            rail.position.set(sx * (L.bolsterThickX * 0.50), collarY + 0.006 * S, 0.004 * S);
            animGroup.add(rail);
            const clasp = makeMesh(`scalpel_guard_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBolster);
            clasp.position.set(sx * (L.bolsterThickX * 0.56), collarY + 0.020 * S, 0.004 * S);
            animGroup.add(clasp);
        }
        railGeo.dispose();
        claspGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.016 * S, -0.016 * S],
            [0.068 * S, 0.008 * S],
            [0.054 * S, 0.036 * S],
            [0.014 * S, 0.032 * S]
        ], 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        const finMesh = markNamedPart(makeMesh('scalpel_guard_fin_front', finGeo, matBolster));
        finMesh.position.set(0, collarY + 0.008 * S, 0.016 * S);
        animGroup.add(finMesh);
        finGeo.dispose();
    }

    // 6. 512px Sterile Surgical Metric Ruler Decal on Unobstructed Upper Handle Flats
    const bladeCode = bladeStyle === 'lancet_11' ? 'NO. 11' : bladeStyle === 'precision_15' ? 'NO. 15' : 'NO. 10';
    const rulerMat = makeCanvasDecal('mat_scalpel_ruler', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(bladeCode, w * 0.5, h * 0.34, w * 0.82);
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 6;
        for (let i = 0; i < 7; i++) {
            const tx = w * (0.16 + i * 0.11);
            const len = i % 2 === 0 ? 52 : 30;
            ctx2d.beginPath();
            ctx2d.moveTo(tx, h * 0.86);
            ctx2d.lineTo(tx, h * 0.86 - len);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('STERILE · CM', w * 0.5, h * 0.58, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.25 });

    mountSurfaceDecal('scalpel_ruler_decal_l', handleMesh, rulerMat, [0.038 * S, 0.040 * S], {
        face: '+x', offsetUV: [0, 0.078 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('scalpel_ruler_decal_r', handleMesh, rulerMat, [0.038 * S, 0.040 * S], {
        face: '-x', offsetUV: [0, 0.078 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 7. Standard Handheld Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_scalpel_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}