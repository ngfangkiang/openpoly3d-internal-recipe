// Asset: scalpel_surgical | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'scalpel_surgical',
    name: 'Surgical Scalpel',
    pack: 'hospital_clinic',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'surgical_tool', 'replaceable_blade'],
    sceneTags: ['scalpel', 'surgical', 'medical', 'hospital', 'tool', 'blade', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'stainless', options: ['stainless', 'titanium', 'sterile_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeProfile: { type: 'select', group: 'structure', default: 'no10_curved', options: ['no10_curved', 'no11_pointed', 'no15_micro'] },
        bladeLength: { type: 'number', group: 'proportion', default: 0.19, min: 0.14, max: 0.25, step: 0.01 },
        hasSafetySheath: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'No.10 Sterile Steel', values: { finish: 'stainless', accentColor: '', bladeProfile: 'no10_curved', bladeLength: 0.19, hasSafetySheath: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'No.15 Micro Precision', values: { finish: 'stainless', accentColor: '', bladeProfile: 'no15_micro', bladeLength: 0.14, hasSafetySheath: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Surgeon Gold Edition', values: { finish: 'sterile_gold', accentColor: '', bladeProfile: 'no10_curved', bladeLength: 0.25, hasSafetySheath: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'UV-Guided Titanium', values: { finish: 'titanium', accentColor: '#00E5FF', bladeProfile: 'no11_pointed', bladeLength: 0.21, hasSafetySheath: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'No.11 Lancet Stripped', values: { finish: 'titanium', accentColor: '#2F6FD6', bladeProfile: 'no11_pointed', bladeLength: 0.18, hasSafetySheath: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['surgical_instrument_tray', 'medical_syringe_prop', 'operating_room_lamp', 'first_aid_kit_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['stainless', 'titanium', 'sterile_gold'], 'stainless');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeProfile = pick(options.bladeProfile, ['no10_curved', 'no11_pointed', 'no15_micro'], 'no10_curved');
    const bladeLength = clamp(options.bladeLength, 0.14, 0.25, 0.19);
    const hasSafetySheath = options.hasSafetySheath !== undefined ? Boolean(options.hasSafetySheath) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeProfile, bladeLength, hasSafetySheath, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: finish === 'sterile_gold' ? 'legendary' : 'rare' });

    const PALETTES = {
        stainless: { handle: '#B8C4D0', blade: '#DCE6F0', edge: '#EEF5FB', core: '#3A414A', grip: '#2D6B7E', accent: '#2F8FD6', glow: '#00E5FF', glass: '#8FD3F4' },
        titanium: { handle: '#6B7785', blade: '#CEDAE6', edge: '#E6F0FA', core: '#262C34', grip: '#323842', accent: '#00B8D9', glow: '#00E5FF', glass: '#7CC6E8' },
        sterile_gold: { handle: '#D4A24C', blade: '#E2EBF2', edge: '#F5FAFF', core: '#35312D', grip: '#3B5968', accent: '#C93B4B', glow: '#FF9E2C', glass: '#B2E4FA' }
    };
    const pal = PALETTES[finish] || PALETTES.stainless;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        handleBotY: -0.215 * S,
        handleTopY: 0.115 * S,
        handleThickX: 0.032 * S,
        handleWidthZ: 0.056 * S,
        bolsterY: 0.122 * S,
        bolsterThickX: 0.044 * S,
        bolsterWidthZ: 0.088 * S,
        tangBaseY: 0.132 * S,
        tangLen: 0.078 * S,
        bladeBaseY: 0.158 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.016 * S,
        rButt: 0.022 * S,
        rBolt: 0.0085 * S,
        rStud: 0.0065 * S,
        rGem: 0.015 * S,
        rLed: 0.026 * S,
        rLanyard: 0.018 * S
    });

    const matHandle = makeMat('mat_scalpel_handle', 'primary_surface', {
        color: pal.handle, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matBlade = makeMat('mat_scalpel_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matEdge = makeMat('mat_scalpel_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.14, metalness: 0.58, hdrMetalness: 0.96
    });
    const matCore = makeMat('mat_scalpel_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matGrip = makeMat('mat_scalpel_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.80, metalness: 0.03, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_scalpel_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_scalpel_sheath', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matGem = makeMat('mat_scalpel_led', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.stainless;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.accent);
        if (matByName.mat_scalpel_handle) matByName.mat_scalpel_handle.color.set(p.handle);
        if (matByName.mat_scalpel_blade) matByName.mat_scalpel_blade.color.set(p.blade);
        if (matByName.mat_scalpel_edge) matByName.mat_scalpel_edge.color.set(p.edge);
        if (matByName.mat_scalpel_core) matByName.mat_scalpel_core.color.set(p.core);
        if (matByName.mat_scalpel_grip) matByName.mat_scalpel_grip.color.set(p.grip);
        if (matByName.mat_scalpel_accent) matByName.mat_scalpel_accent.color.set(a);
        if (matByName.mat_scalpel_sheath) matByName.mat_scalpel_sheath.color.set(p.glass);
        if (matByName.mat_scalpel_led) {
            matByName.mat_scalpel_led.color.set(g);
            setDayEmissive(matByName.mat_scalpel_led, g, 0.25);
            setNightEmissive(matByName.mat_scalpel_led, g, 1.45);
        }
    });

    // Layer 1: Sculpted Ergonomic Handle & Dark Inner Tang
    const handlePts = [
        [-0.017 * S, L.handleBotY],
        [0.017 * S, L.handleBotY],
        [0.025 * S, -0.155 * S],
        [0.029 * S, -0.060 * S],
        [0.024 * S, 0.045 * S],
        [0.028 * S, L.handleTopY],
        [-0.026 * S, L.handleTopY],
        [-0.022 * S, 0.045 * S],
        [-0.028 * S, -0.060 * S],
        [-0.023 * S, -0.155 * S]
    ];
    const handleGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(handlePts, L.handleThickX, 0.0055 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }),
        0.12
    );
    const handleMesh = markNamedPart(makeMesh('scalpel_handle_core', handleGeo, matHandle));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const buttGeo = makeLatheProfile([
        [0, -0.024 * S],
        [0.012 * S, -0.022 * S],
        [L.rButt * 0.92, -0.012 * S],
        [L.rButt, 0.006 * S],
        [L.rButt * 0.85, 0.016 * S],
        [0, 0.016 * S]
    ], 16, [0.76, 1.0, 1.0]);
    const buttCap = markNamedPart(makeMesh('scalpel_butt_cap', buttGeo, matCore));
    buttCap.position.set(0, L.handleBotY + 0.004 * S, 0);
    animGroup.add(buttCap);
    buttGeo.dispose();

    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, L.tangLen, 0.028 * S, 0.004 * S, 2, 2.4));
    const tangMesh = markNamedPart(makeMesh('scalpel_tang_spine', tangGeo, matCore));
    tangMesh.position.set(0, L.tangBaseY + L.tangLen * 0.5, -0.003 * S);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    // Layer 2: Recessed Silicone Grip Channels & Tactile Finger Ribs
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const recGeo = makeRecessedPanel(0.010 * S, 0.145 * S, 0.032 * S, 0.0045 * S, 0.0045 * S, 0.002 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const recMesh = makeMesh(`scalpel_handle_recess_${tag}`, recGeo, matCore);
        recMesh.position.set(sx * (L.handleThickX * 0.5 + 0.0015 * S), -0.075 * S, 0);
        animGroup.add(recMesh);
        recGeo.dispose();

        const padGeo = makeRoundedBox(0.006 * S, 0.128 * S, 0.021 * S, 0.0025 * S, 2, 2.4);
        const padMesh = markNamedPart(makeMesh(`scalpel_grip_pad_${tag}`, padGeo, matGrip));
        padMesh.position.set(sx * (L.handleThickX * 0.5 + 0.0045 * S), -0.075 * S, 0);
        animGroup.add(padMesh);
        padGeo.dispose();

        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.082 * S, 0.034 * S, 0.002 * S, 2, 2.4));
        const plateMesh = markNamedPart(makeMesh(`scalpel_ruler_plate_${tag}`, plateGeo, matHandle));
        plateMesh.position.set(sx * (L.handleThickX * 0.5 + 0.0025 * S), 0.048 * S, 0);
        animGroup.add(plateMesh);
        plateGeo.dispose();
    }

    for (let i = 0; i < 5; i++) {
        const ry = -0.132 * S + i * 0.028 * S;
        const ribGeo = makeRoundedBox(L.handleThickX + 0.014 * S, 0.010 * S, L.handleWidthZ + 0.006 * S, 0.004 * S, 2, 2.5);
        const ribMesh = makeMesh(`scalpel_rib_${i + 1}`, ribGeo, matGrip);
        ribMesh.position.set(0, ry, 0);
        animGroup.add(ribMesh);
        ribGeo.dispose();
    }

    const fingerRestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.020 * S, -0.022 * S],
        [0.010 * S, -0.022 * S],
        [0.018 * S, 0.010 * S],
        [0.002 * S, 0.028 * S],
        [-0.018 * S, 0.018 * S]
    ], L.handleThickX * 0.84, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.10);
    const fingerRest = markNamedPart(makeMesh('scalpel_finger_rest', fingerRestGeo, matGrip));
    fingerRest.position.set(0, 0.088 * S, -0.024 * S);
    animGroup.add(fingerRest);
    fingerRestGeo.dispose();

    // Layer 3: Sculpted Bolster, Bayonet Lock & Fasteners
    const ringGeo = makeLatheProfile([
        [0, -0.009 * S],
        [L.rLed * 1.08, -0.009 * S],
        [L.rLed * 1.15, 0],
        [L.rLed * 1.08, 0.009 * S],
        [0, 0.009 * S]
    ], 18, [0.80, 1.0, 1.12]);
    const bolsterRing = markNamedPart(makeMesh('scalpel_bolster_ring', ringGeo, matAccent));
    bolsterRing.position.set(0, L.handleTopY - 0.004 * S, 0);
    animGroup.add(bolsterRing);
    ringGeo.dispose();

    const bh = L.bolsterWidthZ * 0.5;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-bh * 0.78, -0.016 * S],
        [bh * 0.72, -0.018 * S],
        [bh, 0.006 * S],
        [bh * 0.86, 0.024 * S],
        [bh * 0.42, 0.032 * S],
        [-bh * 0.52, 0.028 * S],
        [-bh * 0.86, 0.010 * S]
    ], L.bolsterThickX, 0.0065 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('scalpel_bolster_collar', bolsterGeo, matHandle));
    bolsterMesh.position.set(0, L.bolsterY, 0.004 * S);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.55, 0.032 * S, 0.016 * S, 0.003 * S, 2, 2.4));
    const bayonetLug = markNamedPart(makeMesh('scalpel_bayonet_lug', lugGeo, matAccent));
    bayonetLug.position.set(0, L.bladeBaseY + 0.014 * S, -0.002 * S);
    animGroup.add(bayonetLug);
    lugGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, 0],
        [L.rBolt, 0],
        [L.rBolt, 0.005 * S],
        [L.rBolt * 0.65, 0.009 * S],
        [0, 0.009 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const bolt = makeMesh(`scalpel_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matAccent);
        bolt.position.set(sx * (L.bolsterThickX * 0.5 - 0.001 * S), L.bolsterY + 0.004 * S, 0.012 * S);
        bolt.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (let i = 0; i < 2; i++) {
        const stud = makeMesh(`scalpel_spine_stud_${i + 1}`, studGeo, matBlade);
        stud.position.set(0, -0.172 * S + i * 0.022 * S, -0.023 * S);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Layer 4: Profile-Driven Surgical Blade & Honed Edge
    const bL = L.bladeLen;
    let bladePts;
    let edgePts;
    let spinePts;
    let tipZ;
    let bladeBadge;

    if (bladeProfile === 'no11_pointed') {
        bladeBadge = 'No.11';
        tipZ = 0.002 * S;
        bladePts = [
            [-0.016 * S, 0],
            [0.024 * S, 0],
            [0.032 * S, bL * 0.22],
            [0.024 * S, bL * 0.56],
            [0.009 * S, bL * 0.94],
            [0.002 * S, bL],
            [-0.007 * S, bL * 0.94],
            [-0.015 * S, bL * 0.45],
            [-0.018 * S, bL * 0.12]
        ];
        edgePts = [
            [0.020 * S, bL * 0.08],
            [0.036 * S, bL * 0.22],
            [0.028 * S, bL * 0.56],
            [0.012 * S, bL * 0.94],
            [0.003 * S, bL * 0.99],
            [0.013 * S, bL * 0.54],
            [0.018 * S, bL * 0.22]
        ];
        spinePts = [
            [0, L.bladeBaseY + 0.006 * S, -0.017 * S],
            [0, L.bladeBaseY + bL * 0.45, -0.014 * S],
            [0, L.bladeBaseY + bL * 0.90, -0.006 * S]
        ];
    } else if (bladeProfile === 'no15_micro') {
        bladeBadge = 'No.15';
        tipZ = -0.004 * S;
        bladePts = [
            [-0.015 * S, 0],
            [0.018 * S, 0],
            [0.016 * S, bL * 0.34],
            [0.024 * S, bL * 0.64],
            [0.021 * S, bL * 0.86],
            [0.004 * S, bL],
            [-0.010 * S, bL * 0.94],
            [-0.014 * S, bL * 0.50],
            [-0.016 * S, bL * 0.14]
        ];
        edgePts = [
            [0.012 * S, bL * 0.34],
            [0.028 * S, bL * 0.64],
            [0.025 * S, bL * 0.86],
            [0.006 * S, bL * 0.99],
            [0.013 * S, bL * 0.82],
            [0.014 * S, bL * 0.62]
        ];
        spinePts = [
            [0, L.bladeBaseY + 0.006 * S, -0.015 * S],
            [0, L.bladeBaseY + bL * 0.50, -0.013 * S],
            [0, L.bladeBaseY + bL * 0.90, -0.009 * S]
        ];
    } else {
        bladeBadge = 'No.10';
        tipZ = -0.006 * S;
        bladePts = [
            [-0.017 * S, 0],
            [0.024 * S, 0],
            [0.034 * S, bL * 0.24],
            [0.039 * S, bL * 0.56],
            [0.032 * S, bL * 0.82],
            [0.011 * S, bL * 0.97],
            [-0.006 * S, bL],
            [-0.014 * S, bL * 0.86],
            [-0.017 * S, bL * 0.42],
            [-0.018 * S, bL * 0.12]
        ];
        edgePts = [
            [0.021 * S, bL * 0.10],
            [0.038 * S, bL * 0.26],
            [0.043 * S, bL * 0.56],
            [0.036 * S, bL * 0.82],
            [0.013 * S, bL * 0.97],
            [0.022 * S, bL * 0.78],
            [0.026 * S, bL * 0.54],
            [0.022 * S, bL * 0.24]
        ];
        spinePts = [
            [0, L.bladeBaseY + 0.006 * S, -0.017 * S],
            [0, L.bladeBaseY + bL * 0.44, -0.016 * S],
            [0, L.bladeBaseY + bL * 0.86, -0.013 * S]
        ];
    }

    const bladeGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(bladePts, L.bladeThickX, 0.0035 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }),
        0.16
    );
    const bladeMesh = markNamedPart(makeMesh('scalpel_blade_body', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const edgeGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(edgePts, L.bladeThickX * 0.46, 0.0018 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }),
        0.18
    );
    const edgeMesh = markNamedPart(makeMesh('scalpel_blade_edge', edgeGeo, matEdge));
    edgeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    for (const sx of [-1, 1]) {
        const slotGeo = makeRoundedBox(0.0032 * S, 0.044 * S, 0.010 * S, 0.0015 * S, 2, 2.4);
        const slotMesh = makeMesh(`scalpel_slot_${sx > 0 ? 'l' : 'r'}`, slotGeo, matCore);
        slotMesh.position.set(sx * (L.bladeThickX * 0.5 + 0.0014 * S), L.bladeBaseY + 0.036 * S, -0.001 * S);
        animGroup.add(slotMesh);
        slotGeo.dispose();
    }

    const spineGeo = makeTaperedTube(spinePts, [0.0055 * S, 0.005 * S, 0.0032 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 0, -1] });
    const spineMesh = makeMesh('scalpel_blade_spine_rib', spineGeo, matHandle);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Layer 5: Localized LED / Core Pivot, Clinical Decals & Optional Safety Sheath
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bolsterY + 0.006 * S, -0.020 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('scalpel_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const ledRingGeo = new THREE.TorusGeometry(L.rLed * 0.96, 0.0038 * S, 8, 18);
    const ledRing = markNamedPart(makeMesh('scalpel_led_ring', ledRingGeo, matGem, false));
    ledRing.position.set(0, L.handleTopY + 0.003 * S, 0);
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.scale.set(0.84, 1.12, 1.0);
    animGroup.add(ledRing);
    ledRingGeo.dispose();

    const rulerMat = makeCanvasDecal('mat_scalpel_ruler', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.blade;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = pal.blade;
        for (let i = 0; i <= 10; i++) {
            const yy = 44 + i * 34;
            const len = i % 5 === 0 ? 78 : 44;
            ctx2d.fillRect(20, yy, len, 5);
        }
        ctx2d.fillStyle = accentHex;
        ctx2d.fillRect(w - 68, 36, 44, 110);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(bladeBadge, w * 0.56, h - 42, w * 0.72);
    }, { width: 256, height: 512, roughness: 0.28, metalness: 0.22 });

    const plateL = animGroup.getObjectByName('scalpel_ruler_plate_l');
    const plateR = animGroup.getObjectByName('scalpel_ruler_plate_r');
    if (plateL) mountSurfaceDecal('scalpel_ruler_decal_l', plateL, rulerMat, [0.026 * S, 0.072 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    if (plateR) mountSurfaceDecal('scalpel_ruler_decal_r', plateR, rulerMat, [0.026 * S, 0.072 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const stampMat = makeCanvasDecal('mat_scalpel_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3A414A';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#262C34';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(bladeBadge, w * 0.5, h * 0.54, w - 48);
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('STERILE', w * 0.5, h * 0.80, w - 48);
    }, { width: 256, height: 256, roughness: 0.24, metalness: 0.35 });
    mountSurfaceDecal('scalpel_blade_stamp', bladeMesh, stampMat, [0.024 * S, 0.024 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.004 * S, -bL * 0.14], parent: animGroup
    });

    if (hasSafetySheath) {
        const sheathPivot = markNamedPart(mountPivotAtLocal('sheath_slider_pivot', animGroup, [0, L.bolsterY + 0.010 * S, 0], {
            role: 'safety_sheath', kind: 'prismatic_slide', axes: ['y'],
            limitsMeters: { y: [0, L.bladeLen * 0.85] }, defaultOpenRatio: 0
        }));

        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX + 0.012 * S, 0.056 * S, L.bolsterWidthZ * 0.72, 0.008 * S, 2, 2.5));
        const sheathCollar = markNamedPart(makeMesh('scalpel_sheath_collar', collarGeo, matGlass, false));
        sheathCollar.position.set(0, 0.020 * S, 0.004 * S);
        sheathPivot.add(sheathCollar);
        collarGeo.dispose();

        const thumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.4));
        const thumbTab = markNamedPart(makeMesh('scalpel_sheath_thumb_tab', thumbGeo, matAccent));
        thumbTab.position.set(0, 0.018 * S, L.bolsterWidthZ * 0.38 + 0.004 * S);
        sheathPivot.add(thumbTab);
        thumbGeo.dispose();

        for (const sx of [-1, 1]) {
            const railGeo = makeRoundedBox(0.006 * S, 0.052 * S, 0.012 * S, 0.002 * S, 2, 2.4);
            const rail = makeMesh(`scalpel_sheath_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matCore);
            rail.position.set(sx * (L.bolsterThickX * 0.5 + 0.005 * S), 0.018 * S, -0.004 * S);
            sheathPivot.add(rail);
            railGeo.dispose();
        }

        const lanyardGeo = new THREE.TorusGeometry(L.rLanyard, 0.005 * S, 8, 16);
        const lanyardRing = markNamedPart(makeMesh('scalpel_lanyard_ring', lanyardGeo, matHandle));
        lanyardRing.position.set(0, L.handleBotY - 0.026 * S, 0);
        lanyardRing.rotation.y = Math.PI * 0.5;
        animGroup.add(lanyardRing);
        lanyardGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeBaseY + L.bladeLen, tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_scalpel_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}