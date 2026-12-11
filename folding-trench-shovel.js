// Asset: folding_trench_shovel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi tactical folding entrenching tool with articulated spade & pick hinges, knurled lock collar, D-handle, and skinned paracord lanyard.

export const meta = {
    id: 'folding_trench_shovel',
    name: 'Folding Trench Shovel',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'folding_tool', 'digging_implement'],
    sceneTags: ['weapon', 'tool', 'shovel', 'trench', 'military', 'survival', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'arctic_steel', 'night_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.44, max: 0.72, step: 0.04 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        hasPickSpike: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Entrencher', values: { finish: 'olive_drab', accentColor: '', shaftLength: 0.56, foldAmount: 0.0, hasPickSpike: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stowed Pack Shovel', values: { finish: 'desert_tan', accentColor: '', shaftLength: 0.44, foldAmount: 1.0, hasPickSpike: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Sapper Spade', values: { finish: 'arctic_steel', accentColor: '', shaftLength: 0.72, foldAmount: 0.0, hasPickSpike: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops E-Tool', values: { finish: 'night_ops', accentColor: '#00E5FF', shaftLength: 0.60, foldAmount: 0.0, hasPickSpike: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: '90-Deg Trench Hoe', values: { finish: 'desert_tan', accentColor: '#FF9E2C', shaftLength: 0.52, foldAmount: 0.5, hasPickSpike: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_field_canteen', 'survival_hatchet_axe', 'canvas_supply_rucksack', 'military_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['olive_drab', 'desert_tan', 'arctic_steel', 'night_ops'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.44, 0.72, 0.56);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasPickSpike = options.hasPickSpike !== undefined ? Boolean(options.hasPickSpike) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, foldAmount, hasPickSpike, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'night_ops' ? 'epic' : 'rare'
    });

    const PALETTES = {
        olive_drab: { blade: '#4E5D46', frame: '#363C42', hardware: '#C89B4B', grip: '#6E4C30', cord: '#C94A38', glow: '#7CFF5B', stencil: '#E6DEC8' },
        desert_tan: { blade: '#B89E72', frame: '#443D36', hardware: '#D4A24C', grip: '#5A3E28', cord: '#D67B2F', glow: '#FF9E2C', stencil: '#362D24' },
        arctic_steel: { blade: '#BCC7D4', frame: '#3C4654', hardware: '#8F9EAD', grip: '#4A525C', cord: '#2F6FD6', glow: '#4FD8FF', stencil: '#25303C' },
        night_ops: { blade: '#2E343E', frame: '#1F242C', hardware: '#5E6B7B', grip: '#2D3138', cord: '#00B8D4', glow: '#00E5FF', stencil: '#9BE8FF' }
    };
    const pal = PALETTES[finish] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        rShaft: 0.022 * S,
        upperShaftLen: shaftLength * 0.46 * S,
        rCollar: 0.040 * S,
        collarH: 0.068 * S,
        clevisH: 0.066 * S,
        clevisSpanZ: 0.072 * S,
        rBolt: 0.018 * S,
        spadeLen: 0.30 * S,
        spadeHalfW: 0.118 * S,
        spadeThickX: 0.022 * S,
        dHalfW: 0.078 * S,
        dDropH: 0.112 * S,
        rHandle: 0.017 * S,
        pickLen: 0.185 * S,
        spadeFoldRad: -foldAmount * Math.PI * 0.86,
        pickFoldRad: foldAmount * Math.PI * 0.80,
        hasPickSpike
    });

    const matBlade = makeMat('mat_shovel_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_shovel_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matHardware = makeMat('mat_shovel_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_shovel_grip', 'wood_natural', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: finish === 'night_ops' ? 'knurled_grip' : 'wood'
    });
    const matCord = makeMat('mat_shovel_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_shovel_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shovel_blade) matByName.mat_shovel_blade.color.set(p.blade);
        if (matByName.mat_shovel_frame) matByName.mat_shovel_frame.color.set(p.frame);
        if (matByName.mat_shovel_hardware) matByName.mat_shovel_hardware.color.set(p.hardware);
        if (matByName.mat_shovel_grip) matByName.mat_shovel_grip.color.set(p.grip);
        if (matByName.mat_shovel_cord) matByName.mat_shovel_cord.color.set(p.cord);
        if (matByName.mat_shovel_glow) {
            matByName.mat_shovel_glow.color.set(g);
            setDayEmissive(matByName.mat_shovel_glow, g, 0.25);
            setNightEmissive(matByName.mat_shovel_glow, g, 1.55);
        }
    });

    // 1. Central Ergonomic Grip (strictly centered at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matHardware, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip,
        wrapStyle: finish === 'night_ops' ? 'knurled_tactical' : 'leather_spiral',
        name: 'shovel_main_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Upper Tubular Shaft & Reinforcement Bands
    const collarY = gripRes.topY + L.upperShaftLen;
    const hingeY = collarY + L.collarH * 0.5 + L.clevisH * 0.58;
    const shaftBotY = gripRes.topY - 0.018 * S;
    const shaftTopY = collarY + 0.018 * S;
    const shaftGeo = makeLatheProfile([
        [0, shaftBotY], [L.rShaft * 1.12, shaftBotY], [L.rShaft * 1.12, shaftBotY + 0.022 * S],
        [L.rShaft, shaftBotY + 0.030 * S], [L.rShaft * 0.96, (shaftBotY + shaftTopY) * 0.5],
        [L.rShaft * 1.06, shaftTopY - 0.020 * S], [L.rShaft * 1.14, shaftTopY], [0, shaftTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('shovel_upper_shaft', shaftGeo, matFrame)));
    shaftGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rShaft * 1.24, -0.012 * S], [L.rShaft * 1.28, -0.004 * S],
        [L.rShaft * 1.28, 0.004 * S], [L.rShaft * 1.24, 0.012 * S], [0, 0.012 * S]
    ], 14);
    for (const [idx, frac] of [0.32, 0.68].entries()) {
        const band = makeMesh(`shaft_clamp_band_${idx + 1}`, bandGeo, matHardware);
        band.position.set(0, shaftBotY + (shaftTopY - shaftBotY) * frac, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    // 3. Lower D-Handle Pommel Frame & Crossbar
    const dTopY = gripRes.pommelBottomY - 0.012 * S;
    const dBotY = dTopY - L.dDropH;
    const ferruleGeo = makeLatheProfile([
        [0, dTopY - 0.016 * S], [L.rShaft * 1.22, dTopY - 0.016 * S],
        [L.rShaft * 1.18, dTopY + 0.028 * S], [0, dTopY + 0.028 * S]
    ], 12);
    animGroup.add(makeMesh('d_handle_ferrule', ferruleGeo, matFrame));
    ferruleGeo.dispose();

    const dArchGeo = makeTaperedTube([
        [0, dBotY, -L.dHalfW],
        [0, dBotY + L.dDropH * 0.54, -L.dHalfW * 0.92],
        [0, dTopY, -0.018 * S],
        [0, dTopY + 0.006 * S, 0],
        [0, dTopY, 0.018 * S],
        [0, dBotY + L.dDropH * 0.54, L.dHalfW * 0.92],
        [0, dBotY, L.dHalfW]
    ], [L.rHandle, L.rHandle * 0.94, L.rHandle * 1.05, L.rHandle * 1.15, L.rHandle * 1.05, L.rHandle * 0.94, L.rHandle], 22, 10);
    animGroup.add(markNamedPart(makeMesh('d_handle_arch', dArchGeo, matFrame)));
    dArchGeo.dispose();

    const crossBarGeo = makeLatheProfile([
        [0, -L.dHalfW - 0.010 * S], [L.rHandle * 0.95, -L.dHalfW - 0.010 * S],
        [L.rHandle * 1.18, -L.dHalfW * 0.72], [L.rHandle * 1.28, 0],
        [L.rHandle * 1.18, L.dHalfW * 0.72], [L.rHandle * 0.95, L.dHalfW + 0.010 * S],
        [0, L.dHalfW + 0.010 * S]
    ], 14);
    const crossBar = markNamedPart(makeMesh('d_handle_crossbar', crossBarGeo, matGrip));
    crossBar.rotation.x = Math.PI * 0.5;
    crossBar.position.set(0, dBotY, 0);
    animGroup.add(crossBar);
    crossBarGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHandle * 2.5, 0.036 * S, 0.034 * S, 0.008 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const sleeve = makeMesh(`d_handle_corner_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matHardware);
        sleeve.position.set(0, dBotY + 0.004 * S, sz * L.dHalfW);
        animGroup.add(sleeve);
    }
    cornerGeo.dispose();

    // 4. Skinned Paracord Wrist Lanyard (Hero Asymmetry)
    const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0048 * S, 6, 12);
    const lanyardRing = makeMesh('lanyard_brass_ring', ringGeo, matHardware);
    lanyardRing.position.set(0, dBotY, -L.dHalfW - 0.020 * S);
    lanyardRing.rotation.y = Math.PI * 0.5;
    animGroup.add(lanyardRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, dBotY - 0.008 * S, -L.dHalfW - 0.026 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('shovel_paracord_lanyard', [
        [0, 0, 0],
        [0.006 * S, -0.048 * S, -0.012 * S],
        [0.010 * S, -0.098 * S, -0.018 * S],
        [0.005 * S, -0.135 * S, -0.014 * S]
    ], [0.010 * S, 0.013 * S, 0.015 * S, 0.009 * S], matCord, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 5. Knurled Spin-Lock Collar & Wing-Nut Ears
    const collarGeo = makeLatheProfile([
        [0, -L.collarH * 0.5], [L.rCollar * 0.88, -L.collarH * 0.5],
        [L.rCollar, -L.collarH * 0.36], [L.rCollar, L.collarH * 0.36],
        [L.rCollar * 0.88, L.collarH * 0.5], [0, L.collarH * 0.5]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('locking_collar_body', collarGeo, matHardware));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const knurlGeo = makeRoundedBox(0.010 * S, L.collarH * 0.72, 0.010 * S, 0.003 * S, 1, 2.3);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rib = makeMesh(`collar_knurl_${i + 1}`, knurlGeo, matFrame);
        rib.position.set(Math.cos(ang) * (L.rCollar * 0.96), collarY, Math.sin(ang) * (L.rCollar * 0.96));
        rib.rotation.y = -ang;
        animGroup.add(rib);
    }
    knurlGeo.dispose();

    const wingEarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, -0.020 * S], [0.026 * S, -0.015 * S],
        [0.032 * S, 0.0], [0.026 * S, 0.015 * S], [-0.016 * S, 0.020 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const ear = makeMesh(`collar_wing_ear_${sz > 0 ? 'f' : 'b'}`, wingEarGeo, matHardware);
        ear.position.set(0, collarY, sz * (L.rCollar + 0.012 * S));
        if (sz < 0) ear.rotation.y = Math.PI;
        animGroup.add(ear);
    }
    wingEarGeo.dispose();

    const pipGeo = makeRoundedBox(0.012 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const collarPip = makeMesh('collar_tritium_pip', pipGeo, matGlow, false);
    collarPip.position.set(L.rCollar + 0.003 * S, collarY, 0);
    animGroup.add(collarPip);
    pipGeo.dispose();

    // 6. Forged Hinge Clevis Yoke, Bolt & Circular Compass Medallion
    const clevisBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, L.clevisSpanZ * 1.18, 0.009 * S, 2, 2.5));
    const clevisBase = markNamedPart(makeMesh('hinge_clevis_base', clevisBaseGeo, matFrame));
    clevisBase.position.set(0, collarY + L.collarH * 0.5 + 0.010 * S, 0);
    animGroup.add(clevisBase);
    clevisBaseGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.clevisH, 0.018 * S, 0.006 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const cheek = makeMesh(`hinge_clevis_cheek_${sz > 0 ? 'f' : 'b'}`, cheekGeo, matFrame);
        cheek.position.set(0, hingeY - 0.010 * S, sz * (L.clevisSpanZ * 0.5 + 0.006 * S));
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const boltHalfZ = L.clevisSpanZ * 0.5 + 0.024 * S;
    const boltGeo = makeLatheProfile([
        [0, -boltHalfZ], [L.rBolt * 1.25, -boltHalfZ], [L.rBolt * 1.25, -boltHalfZ + 0.012 * S],
        [L.rBolt, -boltHalfZ + 0.014 * S], [L.rBolt, boltHalfZ - 0.014 * S],
        [L.rBolt * 1.25, boltHalfZ - 0.012 * S], [L.rBolt * 1.25, boltHalfZ], [0, boltHalfZ]
    ], 14);
    const hingeBolt = markNamedPart(makeMesh('hinge_pivot_bolt', boltGeo, matHardware));
    hingeBolt.rotation.x = Math.PI * 0.5;
    hingeBolt.position.set(0, hingeY, 0);
    animGroup.add(hingeBolt);
    boltGeo.dispose();

    const compassMat = makeCanvasDecal('mat_shovel_compass', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#182028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - w * 0.30);
        ctx2d.lineTo(cx + w * 0.08, cy);
        ctx2d.lineTo(cx - w * 0.08, cy);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#D9E4EC';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy + w * 0.28);
        ctx2d.lineTo(cx + w * 0.07, cy);
        ctx2d.lineTo(cx - w * 0.07, cy);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('N', cx, cy - w * 0.33, w * 0.24);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const compassDiam = L.rBolt * 2.15;
    mountSurfaceDecal('hinge_compass_dial', hingeBolt, compassMat, [compassDiam, compassDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // 7. Articulated Folding Spade Assembly (Zeroed Pivot -> Offset Sink)
    const spadeHingePivot = markNamedPart(mountPivotAtLocal('spade_hinge_pivot', animGroup, [0, hingeY, 0], {
        role: 'hinge_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-160, 15] }
    }));
    const spadeHingeOffset = makeOffsetGroup(spadeHingePivot, 'spade_hinge_offset', { rot: [0, 0, L.spadeFoldRad] });

    const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, L.clevisSpanZ * 0.78, 0.010 * S, 2, 2.5));
    spadeHingeOffset.add(makeMesh('spade_hinge_knuckle', knuckleGeo, matFrame));
    knuckleGeo.dispose();

    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.082 * S, 0.064 * S, 0.009 * S, 2, 2.5));
    const tangMesh = makeMesh('spade_forged_tang', tangGeo, matFrame);
    tangMesh.position.set(0, 0.048 * S, 0);
    spadeHingeOffset.add(tangMesh);
    tangGeo.dispose();

    const hw = L.spadeHalfW;
    const sl = L.spadeLen;
    const bladeStartY = 0.068 * S;
    const spadePts = [
        [-hw, 0.0],
        [-hw * 0.96, sl * 0.46],
        [-hw * 0.64, sl * 0.78],
        [0, sl],
        [hw * 0.64, sl * 0.78],
        [hw * 0.96, sl * 0.56],
        [hw * 0.84, sl * 0.49],
        [hw * 1.00, sl * 0.42],
        [hw * 0.85, sl * 0.34],
        [hw * 1.02, sl * 0.26],
        [hw * 0.86, sl * 0.18],
        [hw * 1.02, sl * 0.10],
        [hw, 0.0]
    ];
    const spadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spadePts, L.spadeThickX, 0.006 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.16);
    const spadeMesh = markNamedPart(makeMesh('spade_blade_body', spadeGeo, matBlade));
    spadeMesh.position.set(0, bladeStartY, 0);
    spadeHingeOffset.add(spadeMesh);
    spadeGeo.dispose();

    // Stepped Boot-Tread Flanges at Spade Base
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.022 * S, hw * 0.72, 0.006 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const tread = makeMesh(`spade_boot_tread_${sz > 0 ? 'f' : 'b'}`, treadGeo, matFrame);
        tread.position.set(0.008 * S, bladeStartY + 0.006 * S, sz * (hw * 0.58));
        spadeHingeOffset.add(tread);
    }
    treadGeo.dispose();

    // Recessed Stamped Fuller on +X Scoop Face (proud back plane, zero Z-fighting)
    const fullerGeo = makeRecessedPanel(0.016 * S, sl * 0.48, hw * 1.08, 0.018 * S, 0.007 * S, 0.003 * S, { upAxis: '+x' });
    const fullerMesh = makeMesh('spade_scoop_fuller', fullerGeo, matBlade);
    fullerMesh.position.set(L.spadeThickX * 0.5 + 0.005 * S, bladeStartY + sl * 0.40, 0);
    spadeHingeOffset.add(fullerMesh);
    fullerGeo.dispose();

    // Back-Face Reinforced Spine & Twin Gusset Ribs (-X Back-3/4 Polish)
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, sl * 0.62, 0.044 * S, 0.007 * S, 2, 2.4, 0.65));
    const spineMesh = makeMesh('spade_back_spine', spineGeo, matFrame);
    spineMesh.position.set(-L.spadeThickX * 0.5 - 0.006 * S, bladeStartY + sl * 0.28, 0);
    spadeHingeOffset.add(spineMesh);
    spineGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, sl * 0.34, 0.018 * S, 0.005 * S, 2, 2.4, 0.55));
    for (const sz of [-1, 1]) {
        const gusset = makeMesh(`spade_back_gusset_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matHardware);
        gusset.position.set(-L.spadeThickX * 0.5 - 0.004 * S, bladeStartY + sl * 0.17, sz * (hw * 0.36));
        gusset.rotation.x = sz * -0.18;
        spadeHingeOffset.add(gusset);
    }
    gussetGeo.dispose();

    // Domed Tang Rivets on Both Faces
    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`spade_rivet_${sx > 0 ? 'p' : 'n'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
            riv.position.set(sx * (L.spadeThickX * 0.5 + 0.005 * S), bladeStartY + 0.042 * S, sz * 0.024 * S);
            spadeHingeOffset.add(riv);
        }
    }
    rivetGeo.dispose();

    // Military Stencil Marking Decal on +X Spade Face
    const stencilMat = makeCanvasDecal('mat_shovel_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stencil;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(16, 26, w - 32, h - 52);
        ctx2d.fillStyle = pal.stencil;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('E-TOOL', w * 0.5, h * 0.44, w * 0.78);
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('M-51 // 04', w * 0.5, h * 0.72, w * 0.78);
    }, { width: 256, height: 192, roughness: 0.55, metalness: 0.12 });
    mountSurfaceDecal('spade_stencil_decal', fullerMesh, stencilMat, [hw * 0.86, sl * 0.24], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: spadeHingeOffset
    });

    // 8. Optional Rear Folding Forged Pick Spike (Structure Knob)
    if (L.hasPickSpike) {
        const pickHingePivot = markNamedPart(mountPivotAtLocal('pick_hinge_pivot', animGroup, [0, hingeY, 0], {
            role: 'hinge_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-15, 160] }
        }));
        const pickHingeOffset = makeOffsetGroup(pickHingePivot, 'pick_hinge_offset', { rot: [0, 0, L.pickFoldRad] });

        const pickCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, L.clevisSpanZ * 0.52, 0.008 * S, 2, 2.5));
        const pickCollar = makeMesh('pick_hinge_collar', pickCollarGeo, matFrame);
        pickCollar.position.set(-0.020 * S, 0, 0);
        pickHingeOffset.add(pickCollar);
        pickCollarGeo.dispose();

        const pl = L.pickLen;
        const pickGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.012 * S, 0.022 * S],
            [-pl * 0.48, 0.018 * S],
            [-pl * 0.82, 0.004 * S],
            [-pl, -0.024 * S],
            [-pl * 0.72, -0.026 * S],
            [-pl * 0.36, -0.016 * S],
            [-0.012 * S, -0.020 * S]
        ], 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.16);
        pickHingeOffset.add(markNamedPart(makeMesh('pick_forged_spike', pickGeo, matBlade)));
        pickGeo.dispose();

        const pickPipGeo = makeRoundedBox(0.018 * S, 0.010 * S, 0.028 * S, 0.003 * S, 1, 2.3);
        const pickPip = makeMesh('pick_alignment_pip', pickPipGeo, matGlow, false);
        pickPip.position.set(-pl * 0.28, 0.002 * S, 0);
        pickHingeOffset.add(pickPip);
        pickPipGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, dBotY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', spadeHingeOffset, [0, bladeStartY + L.spadeLen, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shovel_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}