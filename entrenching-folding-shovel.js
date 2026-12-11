// Asset: entrenching_folding_shovel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi tactical tri-fold entrenching shovel with articulated spade hinge, knurled lock collar, rear pick spike, and skinned paracord lanyard.
export const meta = {
    id: 'entrenching_folding_shovel',
    name: 'Entrenching Folding Shovel',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'folding_blade', 'energy_core'],
    sceneTags: ['weapon', 'tool', 'shovel', 'entrenching', 'tactical', 'military', 'survival', 'camping', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'desert_sand', 'rescue_orange', 'stealth_noir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.04 },
        hasPickSpike: { type: 'boolean', group: 'structure', default: true },
        foldMode: { type: 'select', group: 'state', default: 'deployed', options: ['deployed', 'hoe_90', 'stowed'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Field E-Tool', values: { finish: 'olive_tactical', accentColor: '', shaftLength: 0.42, hasPickSpike: true, foldMode: 'deployed', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stowed Desert Spade', values: { finish: 'desert_sand', accentColor: '', shaftLength: 0.32, hasPickSpike: false, foldMode: 'stowed', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Rescue Pioneer', values: { finish: 'rescue_orange', accentColor: '', shaftLength: 0.54, hasPickSpike: true, foldMode: 'deployed', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Tritium', values: { finish: 'stealth_noir', accentColor: '#00E5FF', shaftLength: 0.46, hasPickSpike: true, foldMode: 'deployed', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: '90-Deg Trenching Hoe', values: { finish: 'desert_sand', accentColor: '#FF9E2C', shaftLength: 0.38, hasPickSpike: true, foldMode: 'hoe_90', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_field_backpack', 'survival_camp_hatchet', 'military_ammo_crate', 'camping_gas_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['olive_tactical', 'desert_sand', 'rescue_orange', 'stealth_noir'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.32, 0.54, 0.42);
    const hasPickSpike = options.hasPickSpike !== undefined ? Boolean(options.hasPickSpike) : true;
    const foldMode = pick(options.foldMode, ['deployed', 'hoe_90', 'stowed'], 'deployed');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, hasPickSpike, foldMode, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        olive_tactical: { paint: '#4A5D3F', blade: '#B8C4D0', brass: '#D4A24C', core: '#323840', grip: '#3A342E', cord: '#C96A2B', glow: '#39FF88' },
        desert_sand: { paint: '#B89B6A', blade: '#C2CCD6', brass: '#C48F44', core: '#3B3630', grip: '#4A3828', cord: '#6E4726', glow: '#FF9E2C' },
        rescue_orange: { paint: '#D9532F', blade: '#DCE4EC', brass: '#D4A24C', core: '#2E333B', grip: '#2D3035', cord: '#F2C94C', glow: '#FFAE2C' },
        stealth_noir: { paint: '#353C45', blade: '#8E9AA8', brass: '#6D7785', core: '#20242B', grip: '#25282E', cord: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.olive_tactical;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bladeFoldRad = foldMode === 'stowed' ? -2.72 : (foldMode === 'hoe_90' ? -Math.PI * 0.5 : 0);
    const handleFoldRad = foldMode === 'stowed' ? 2.45 : 0;

    const L = strictLayout({
        S,
        gripLen: 0.22 * S,
        rGrip: 0.024 * S,
        upperShaftLen: (shaftLength - 0.22) * S,
        rShaft: 0.020 * S,
        collarH: 0.068 * S,
        rCollar: 0.036 * S,
        hingeY: (0.11 + (shaftLength - 0.22) + 0.072) * S,
        bladeBaseY: 0.044 * S,
        bladeLen: 0.30 * S,
        spadeW: 0.25 * S,
        spadeThickX: 0.028 * S,
        edgeThickX: 0.014 * S,
        dHandleHalfW: 0.078 * S,
        dHandleDrop: 0.118 * S,
        pickLen: 0.145 * S
    });

    const matPaint = makeMat('mat_etool_paint', 'primary_surface', {
        color: pal.paint, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matBlade = makeMat('mat_etool_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_etool_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, microKind: 'knurled_grip'
    });
    const matCore = makeMat('mat_etool_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_etool_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.03, microKind: 'rubber'
    });
    const matCord = makeMat('mat_etool_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBeacon = makeMat('mat_etool_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const stencilMat = makeCanvasDecal('mat_etool_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 22, w - 36, h - 44);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('E-TOOL', w * 0.5, h * 0.36, w - 56);
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('M43-HD', w * 0.5, h * 0.64, w - 56);
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(46, h * 0.77, w - 92, 10);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.olive_tactical;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_etool_paint) matByName.mat_etool_paint.color.set(p.paint);
        if (matByName.mat_etool_blade) matByName.mat_etool_blade.color.set(p.blade);
        if (matByName.mat_etool_brass) matByName.mat_etool_brass.color.set(p.brass);
        if (matByName.mat_etool_core) matByName.mat_etool_core.color.set(p.core);
        if (matByName.mat_etool_grip) matByName.mat_etool_grip.color.set(p.grip);
        if (matByName.mat_etool_cord) matByName.mat_etool_cord.color.set(p.cord);
        if (matByName.mat_etool_beacon) {
            matByName.mat_etool_beacon.color.set(g);
            setDayEmissive(matByName.mat_etool_beacon, g, 0.30);
            setNightEmissive(matByName.mat_etool_beacon, g, 1.45);
        }
    });

    // 1. Central Ergonomic Grip (Strictly centered at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matCore, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'etool_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Lower Folding D-Handle Assembly (Articulated via d_handle_pivot)
    const dHandlePivotY = gripRes.pommelBottomY - 0.012 * S;
    const dHandlePivot = markNamedPart(mountPivotAtLocal('d_handle_pivot', animGroup, [0, dHandlePivotY, 0], {
        role: 'handle_fold', order: 'XYZ', axes: ['z'], limitsDeg: { z: [0, 155] }
    }));
    const dHandleOffset = makeOffsetGroup(dHandlePivot, 'd_handle_offset', { rot: [0, 0, handleFoldRad] });

    const lowerHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.044 * S, 0.056 * S, 0.012 * S, 2, 2.5));
    const lowerHub = makeMesh('d_handle_hinge_hub', lowerHubGeo, matCore);
    lowerHub.position.set(0, -0.008 * S, 0);
    dHandleOffset.add(lowerHub);
    lowerHubGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, -0.036 * S], [0.012 * S, -0.036 * S], [0.012 * S, 0.036 * S], [0, 0.036 * S]
    ], 10);
    const lowerPin = makeMesh('d_handle_hinge_pin', pinGeo, matBrass);
    lowerPin.rotation.x = Math.PI * 0.5;
    dHandlePivot.add(lowerPin);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        makeStrutBetween(
            `d_handle_arm_${tag}`,
            [0, -0.014 * S, sz * 0.016 * S],
            [0, -L.dHandleDrop + 0.012 * S, sz * L.dHandleHalfW],
            [0.015 * S, 0.014 * S],
            matPaint,
            { embed: 0.014 * S, radialSeg: 10, parent: dHandleOffset }
        );
        const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.036 * S, 0.034 * S, 0.010 * S, 2, 2.5));
        const corner = makeMesh(`d_handle_corner_${tag}`, cornerGeo, matCore);
        corner.position.set(0, -L.dHandleDrop, sz * L.dHandleHalfW);
        dHandleOffset.add(corner);
        cornerGeo.dispose();
    }

    const crossBarGeo = makeLatheProfile([
        [0, -L.dHandleHalfW],
        [0.015 * S, -L.dHandleHalfW],
        [0.021 * S, -L.dHandleHalfW * 0.72],
        [0.023 * S, 0],
        [0.021 * S, L.dHandleHalfW * 0.72],
        [0.015 * S, L.dHandleHalfW],
        [0, L.dHandleHalfW]
    ], 12);
    const crossBar = markNamedPart(makeMesh('d_handle_crossbar', crossBarGeo, matGrip));
    crossBar.rotation.x = Math.PI * 0.5;
    crossBar.position.set(0, -L.dHandleDrop, 0);
    dHandleOffset.add(crossBar);
    crossBarGeo.dispose();

    // Skinned Paracord Wrist Lanyard on -Z corner of D-Handle
    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
    const lanyardRing = makeMesh('d_handle_lanyard_ring', ringGeo, matBrass);
    lanyardRing.position.set(0, -L.dHandleDrop - 0.018 * S, -L.dHandleHalfW - 0.004 * S);
    lanyardRing.rotation.y = Math.PI * 0.5;
    dHandleOffset.add(lanyardRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', dHandleOffset, [0, -L.dHandleDrop - 0.026 * S, -L.dHandleHalfW - 0.004 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyardRig = makeSkinnedTube('etool_paracord_lanyard', [
        [0, 0, 0],
        [0.008 * S, -0.062 * S, -0.014 * S],
        [0.014 * S, -0.132 * S, -0.022 * S]
    ], [0.011 * S, 0.015 * S, 0.008 * S], matCord, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.45
    });
    for (const b of lanyardRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 3. Upper Shaft, Detent Housing & Knurled Twist-Lock Collar
    const shaftStartY = gripRes.topY - 0.018 * S;
    const collarCenterY = gripRes.topY + L.upperShaftLen + 0.018 * S;
    const shaftGeo = makeLatheProfile([
        [0, shaftStartY],
        [L.rShaft * 1.12, shaftStartY],
        [L.rShaft, shaftStartY + 0.024 * S],
        [L.rShaft, collarCenterY - L.collarH * 0.45],
        [L.rShaft * 1.20, collarCenterY - L.collarH * 0.30],
        [0, collarCenterY - L.collarH * 0.30]
    ], 14);
    const upperShaft = markNamedPart(makeMesh('etool_upper_shaft', shaftGeo, matPaint));
    animGroup.add(upperShaft);
    shaftGeo.dispose();

    const detentGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.044 * S, 0.026 * S, 0.006 * S, 2, 2.4));
    const detentHousing = makeMesh('shaft_detent_housing', detentGeo, matCore);
    detentHousing.position.set(L.rShaft * 0.86, gripRes.topY + L.upperShaftLen * 0.48, 0);
    animGroup.add(detentHousing);
    detentGeo.dispose();

    const detentBtnGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const detentBtn = makeMesh('shaft_detent_button', detentBtnGeo, matBrass);
    detentBtn.position.set(L.rShaft * 0.86 + 0.010 * S, gripRes.topY + L.upperShaftLen * 0.48, 0);
    animGroup.add(detentBtn);
    detentBtnGeo.dispose();

    const lockCollarPivot = markNamedPart(mountPivotAtLocal('lock_collar_pivot', animGroup, [0, collarCenterY, 0], {
        role: 'collar_lock', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const collarGeo = makeLatheProfile([
        [0, -L.collarH * 0.5],
        [L.rCollar * 0.86, -L.collarH * 0.5],
        [L.rCollar * 1.04, -L.collarH * 0.36],
        [L.rCollar * 0.96, -L.collarH * 0.18],
        [L.rCollar * 0.96, L.collarH * 0.18],
        [L.rCollar * 1.04, L.collarH * 0.36],
        [L.rCollar * 0.88, L.collarH * 0.5],
        [0, L.collarH * 0.5]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('etool_lock_collar', collarGeo, matBrass));
    lockCollarPivot.add(collarMesh);
    collarGeo.dispose();

    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, L.collarH * 0.58, 0.011 * S, 0.003 * S, 2, 2.3));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const flute = makeMesh(`collar_flute_${i}`, fluteGeo, matCore);
        flute.position.set(Math.cos(ang) * L.rCollar * 0.96, 0, Math.sin(ang) * L.rCollar * 0.96);
        flute.rotation.y = -ang;
        lockCollarPivot.add(flute);
    }
    fluteGeo.dispose();

    // Twin-Cheek Clevis Bracket bridging Collar -> Spade Hinge
    const clevisBaseY = collarCenterY + L.collarH * 0.36;
    const clevisTopY = L.hingeY + 0.024 * S;
    const clevisH = clevisTopY - clevisBaseY;
    const clevisCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.028 * S, 0], [0.028 * S, 0],
        [0.024 * S, clevisH], [-0.024 * S, clevisH]
    ], 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    for (const sz of [-1, 1]) {
        const cheek = makeMesh(`clevis_cheek_${sz > 0 ? 'f' : 'b'}`, clevisCheekGeo, matCore);
        cheek.position.set(0, clevisBaseY, sz * 0.025 * S);
        animGroup.add(cheek);
    }
    clevisCheekGeo.dispose();

    const mainBoltGeo = makeLatheProfile([
        [0, -0.044 * S], [0.016 * S, -0.044 * S], [0.016 * S, -0.033 * S],
        [0.011 * S, -0.033 * S], [0.011 * S, 0.033 * S],
        [0.018 * S, 0.033 * S], [0.018 * S, 0.046 * S], [0, 0.046 * S]
    ], 8);
    const mainBolt = markNamedPart(makeMesh('hinge_main_bolt', mainBoltGeo, matBrass));
    mainBolt.rotation.x = Math.PI * 0.5;
    mainBolt.position.set(0, L.hingeY, 0);
    animGroup.add(mainBolt);
    mainBoltGeo.dispose();

    // Survival Tritium Beacon Core mounted on +Z Hinge Boss (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hingeY, 0.050 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const beaconBezel = makeMesh('beacon_bezel_ring', bezelGeo, matCore);
    beaconBezel.position.set(0, L.hingeY, 0.046 * S);
    animGroup.add(beaconBezel);
    bezelGeo.dispose();

    const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    corePivot.add(makeMesh('etool_tritium_core', beaconGeo, matBeacon, false));
    beaconGeo.dispose();

    // 4. Folding Spade Head Assembly (blade_hinge_pivot -> blade_hinge_offset)
    const bladeHingePivot = markNamedPart(mountPivotAtLocal('blade_hinge_pivot', animGroup, [0, L.hingeY, 0], {
        role: 'blade_fold', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-165, 90] }
    }));
    const bladeHingeOffset = makeOffsetGroup(bladeHingePivot, 'blade_hinge_offset', { rot: [0, 0, bladeFoldRad] });

    const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.056 * S, 0.034 * S, 0.010 * S, 2, 2.5));
    const knuckle = markNamedPart(makeMesh('spade_hinge_knuckle', knuckleGeo, matCore));
    knuckle.position.set(0, 0.010 * S, 0);
    bladeHingeOffset.add(knuckle);
    knuckleGeo.dispose();

    const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.054 * S, 0.052 * S, 0.009 * S, 2, 2.5, 1.24));
    const neck = makeMesh('spade_socket_neck', neckGeo, matCore);
    neck.position.set(0, 0.042 * S, 0);
    bladeHingeOffset.add(neck);
    neckGeo.dispose();

    // Primary Painted Spade Pan with Asymmetric Serrated Saw-Edge (+Z) & Smooth Chopping Edge (-Z)
    const hw = L.spadeW * 0.5;
    const b0 = L.bladeBaseY;
    const bTop = b0 + L.bladeLen;
    const panPts = [
        [-hw * 0.92, b0],
        [hw * 0.92, b0],
        [hw, b0 + L.bladeLen * 0.14],
        [hw * 0.98, b0 + L.bladeLen * 0.24],
        [hw * 0.85, b0 + L.bladeLen * 0.28],
        [hw * 0.99, b0 + L.bladeLen * 0.34],
        [hw * 0.84, b0 + L.bladeLen * 0.39],
        [hw * 0.96, b0 + L.bladeLen * 0.46],
        [hw * 0.81, b0 + L.bladeLen * 0.52],
        [hw * 0.91, b0 + L.bladeLen * 0.59],
        [hw * 0.72, b0 + L.bladeLen * 0.72],
        [hw * 0.34, b0 + L.bladeLen * 0.90],
        [0, bTop - 0.012 * S],
        [-hw * 0.36, b0 + L.bladeLen * 0.88],
        [-hw * 0.76, b0 + L.bladeLen * 0.68],
        [-hw * 0.96, b0 + L.bladeLen * 0.42],
        [-hw, b0 + L.bladeLen * 0.14]
    ];
    const panGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(panPts, L.spadeThickX, 0.007 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.14);
    const spadePan = markNamedPart(makeMesh('etool_spade_pan', panGeo, matPaint));
    bladeHingeOffset.add(spadePan);
    panGeo.dispose();

    // Ground-Steel Sharpened Cutting Edge Rim (inset in X by 0.007*S per side -> zero coplanar Z-fighting)
    const edgePts = [
        [-hw * 0.98, b0 + L.bladeLen * 0.12],
        [-hw * 1.07, b0 + L.bladeLen * 0.42],
        [-hw * 0.84, b0 + L.bladeLen * 0.72],
        [-hw * 0.40, b0 + L.bladeLen * 0.92],
        [0, bTop + 0.012 * S],
        [hw * 0.40, b0 + L.bladeLen * 0.92],
        [hw * 0.76, b0 + L.bladeLen * 0.74],
        [hw * 0.58, b0 + L.bladeLen * 0.68],
        [0, bTop - 0.040 * S],
        [-hw * 0.64, b0 + L.bladeLen * 0.62],
        [-hw * 0.84, b0 + L.bladeLen * 0.38],
        [-hw * 0.84, b0 + L.bladeLen * 0.14]
    ];
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, L.edgeThickX, 0.004 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.16);
    const cuttingEdge = markNamedPart(makeMesh('etool_cutting_edge', edgeGeo, matBlade));
    bladeHingeOffset.add(cuttingEdge);
    edgeGeo.dispose();

    // Folded Boot-Step Tread Flanges at Spade Base (left/right of socket neck)
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, hw * 0.62, 0.006 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const tread = makeMesh(`spade_foot_tread_${sz > 0 ? 'f' : 'b'}`, treadGeo, matCore);
        tread.position.set(0.006 * S, b0 + 0.008 * S, sz * (hw * 0.58));
        bladeHingeOffset.add(tread);
    }
    treadGeo.dispose();

    // Dual-Sided Reinforcement Spine Ribs & Chunky Domed Rivets (Front + Back 3/4 Polish)
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bladeLen * 0.52, 0.054 * S, 0.005 * S, 2, 2.4, 0.56));
    const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'front' : 'back';
        const spine = makeMesh(`spade_spine_${sideTag}`, spineGeo, matCore);
        spine.position.set(sx * (L.spadeThickX * 0.5 + 0.003 * S), b0 + L.bladeLen * 0.27, 0);
        bladeHingeOffset.add(spine);
        for (let r = 0; r < 3; r++) {
            const riv = makeMesh(`spade_rivet_${sideTag}_${r}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.spadeThickX * 0.5 + 0.009 * S), b0 + (0.042 + r * 0.048) * S, 0);
            bladeHingeOffset.add(riv);
        }
    }
    spineGeo.dispose();
    rivetGeo.dispose();

    // Military Stencil Decal on unobstructed upper +X spade pan
    mountSurfaceDecal('etool_spade_stencil', spadePan, stencilMat, [0.105 * S, 0.105 * S], {
        face: '+x', offsetUV: [0, 0.068 * S], surfaceOffset: 0.0045 * S, parent: bladeHingeOffset
    });

    // 5. Optional Rear Pickaxe / Trenching Spike (hasPickSpike structure knob)
    if (hasPickSpike) {
        const pickCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.042 * S, 0.044 * S, 0.008 * S, 2, 2.4));
        const pickCollar = makeMesh('pick_mount_collar', pickCollarGeo, matCore);
        pickCollar.position.set(-0.024 * S, 0.012 * S, 0);
        bladeHingeOffset.add(pickCollar);
        pickCollarGeo.dispose();

        const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.010 * S, 0.020 * S],
            [-L.pickLen * 0.45, 0.014 * S],
            [-L.pickLen, -0.014 * S],
            [-L.pickLen * 0.88, -0.032 * S],
            [-L.pickLen * 0.40, -0.014 * S],
            [0.010 * S, -0.020 * S]
        ], 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);
        const pickMesh = markNamedPart(makeMesh('etool_rear_pick_spike', pickGeo, matBlade));
        pickMesh.position.set(-0.028 * S, 0.012 * S, 0);
        bladeHingeOffset.add(pickMesh);
        pickGeo.dispose();

        const pickRivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        for (const sz of [-1, 1]) {
            const pRiv = makeMesh(`pick_rivet_${sz > 0 ? 'f' : 'b'}`, pickRivetGeo, matBrass);
            pRiv.position.set(-0.032 * S, 0.012 * S, sz * 0.022 * S);
            bladeHingeOffset.add(pRiv);
        }
        pickRivetGeo.dispose();
    }

    pinGeo.dispose();

    // 6. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', dHandleOffset, [0, -L.dHandleDrop, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', bladeHingeOffset, [0, bTop + 0.012 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_etool_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(bladeHingeOffset, { name: 'col_etool_spade', type: 'box', parentNode: bladeHingeOffset, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}