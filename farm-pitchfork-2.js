// Asset: farm_pitchfork | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi harvest pitchfork with turned ash shaft, forged iron socket & yoke,
// variable 3-5 curved forged tines, spiral leather grips, skinned wrist loop, and hearth-ember core.

export const meta = {
    id: 'farm_pitchfork',
    name: 'Harvest Farm Pitchfork',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'tool', 'pitchfork', 'farm', 'harvest', 'polearm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'weathered_steel', 'gilded_harvest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.12, min: 0.90, max: 1.32, step: 0.06 },
        tineCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasGripWrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Harvest Pitchfork', values: { finish: 'forged_iron', accentColor: '', shaftLength: 1.12, tineCount: 4, hasGripWrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Garden Three-Prong Fork', values: { finish: 'weathered_steel', accentColor: '', shaftLength: 0.90, tineCount: 3, hasGripWrap: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Barn Hayfork', values: { finish: 'gilded_harvest', accentColor: '', shaftLength: 1.32, tineCount: 5, hasGripWrap: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Forged Nightfork', values: { finish: 'forged_iron', accentColor: '#FF9E2C', shaftLength: 1.16, tineCount: 4, hasGripWrap: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Trident Militia Pitchfork', values: { finish: 'weathered_steel', accentColor: '#00E5FF', shaftLength: 1.24, tineCount: 3, hasGripWrap: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wooden_barn_lantern', 'harvest_hay_bale', 'farmer_straw_hat', 'heavy_iron_scythe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_iron', 'weathered_steel', 'gilded_harvest'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.90, 1.32, 1.12);
    const tineCount = clampInt(options.tineCount, 3, 5, 4);
    const hasGripWrap = options.hasGripWrap !== undefined ? Boolean(options.hasGripWrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, tineCount, hasGripWrap, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: finish === 'gilded_harvest' ? 'epic' : 'rare' });

    const PALETTES = {
        forged_iron: { wood: '#9C6B3F', steel: '#A8B4C2', iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', glow: '#FF9E2C' },
        weathered_steel: { wood: '#845936', steel: '#B8C4D0', iron: '#4B535E', brass: '#B68A4A', leather: '#4B301E', glow: '#56C8FF' },
        gilded_harvest: { wood: '#7A4F2B', steel: '#DCE4EC', iron: '#313742', brass: '#E2B252', leather: '#6B3424', glow: '#FFB838' }
    };
    const pal = PALETTES[finish] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftLen = shaftLength * S;
    const buttY = -shaftLen * 0.52;
    const socketY = shaftLen * 0.48;
    const yokeY = socketY + 0.158 * S;
    const tineLen = (0.38 + (tineCount === 5 ? 0.04 : tineCount === 3 ? 0.02 : 0)) * S;
    const tineHalfSpan = (0.14 + (tineCount - 3) * 0.036) * S;

    const L = strictLayout({
        S, shaftLen, buttY, socketY, yokeY,
        offhandY: -shaftLen * 0.28,
        rShaft: 0.024 * S,
        rGrip: 0.027 * S,
        rFerruleBot: 0.033 * S,
        rFerruleMid: 0.037 * S,
        rFerruleTop: 0.044 * S,
        yokeHalfSpan: tineHalfSpan * 0.90,
        yokeThickX: 0.056 * S,
        tineHalfSpan,
        tineLen,
        tineScoopX: 0.048 * S,
        rTineBase: 0.017 * S,
        rTineTip: 0.006 * S,
        rRivet: 0.011 * S,
        tipTopY: yokeY + 0.022 * S + tineLen
    });

    const matWood = makeMat('mat_pf_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matSteel = makeMat('mat_pf_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_pf_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84 });
    const matBrass = makeMat('mat_pf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matLeather = makeMat('mat_pf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather' });
    const matCore = makeMat('mat_pf_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pf_wood) matByName.mat_pf_wood.color.set(p.wood);
        if (matByName.mat_pf_steel) matByName.mat_pf_steel.color.set(p.steel);
        if (matByName.mat_pf_iron) matByName.mat_pf_iron.color.set(p.iron);
        if (matByName.mat_pf_brass) matByName.mat_pf_brass.color.set(p.brass);
        if (matByName.mat_pf_leather) matByName.mat_pf_leather.color.set(p.leather);
        if (matByName.mat_pf_core) {
            matByName.mat_pf_core.color.set(g);
            setDayEmissive(matByName.mat_pf_core, g, 0.28);
            setNightEmissive(matByName.mat_pf_core, g, 1.45);
        }
    });

    // 1. Turned Ash Hardwood Shaft (ergonomic swells at grip and offhand zones)
    const shaftGeo = makeLatheProfile([
        [0, L.buttY],
        [L.rShaft * 0.96, L.buttY + 0.015 * S],
        [L.rShaft * 0.92, L.offhandY - 0.10 * S],
        [L.rGrip * 0.98, L.offhandY],
        [L.rShaft * 0.94, L.offhandY + 0.11 * S],
        [L.rShaft * 0.96, -0.11 * S],
        [L.rGrip, 0],
        [L.rShaft * 0.98, 0.11 * S],
        [L.rShaft * 0.90, L.socketY - 0.12 * S],
        [L.rShaft * 1.05, L.socketY + 0.04 * S],
        [0, L.socketY + 0.045 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('pitchfork_shaft', shaftGeo, matWood)));
    shaftGeo.dispose();

    // 2. Butt Ferrule Cap & Domed End Stud
    const buttGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.buttY - 0.042 * S],
        [L.rShaft * 0.72, L.buttY - 0.036 * S],
        [L.rShaft * 1.32, L.buttY - 0.012 * S],
        [L.rShaft * 1.24, L.buttY + 0.014 * S],
        [L.rShaft * 1.16, L.buttY + 0.058 * S],
        [L.rShaft * 0.94, L.buttY + 0.068 * S],
        [0, L.buttY + 0.068 * S]
    ], 14), 0.12);
    animGroup.add(markNamedPart(makeMesh('pitchfork_butt_ferrule', buttGeo, matIron)));
    buttGeo.dispose();

    const buttStudGeo = new THREE.SphereGeometry(L.rShaft * 0.56, 10, 8);
    const buttStud = makeMesh('pitchfork_butt_stud', buttStudGeo, matBrass);
    buttStud.position.set(0, L.buttY - 0.044 * S, 0);
    animGroup.add(buttStud);
    buttStudGeo.dispose();

    // 3. Grip & Offhand Forged Collars
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [L.rGrip * 1.18, -0.016 * S],
        [L.rGrip * 1.32, -0.006 * S],
        [L.rGrip * 1.32, 0.006 * S],
        [L.rGrip * 1.18, 0.016 * S],
        [0, 0.016 * S]
    ], 14), 0.12);
    for (const [tag, cy, matC] of [
        ['grip_collar_top', 0.122 * S, matBrass],
        ['grip_collar_bot', -0.122 * S, matBrass],
        ['offhand_band', L.offhandY - 0.094 * S, matIron]
    ]) {
        const cMesh = makeMesh(`pitchfork_${tag}`, collarGeo, matC);
        cMesh.position.set(0, cy, 0);
        animGroup.add(cMesh);
    }
    collarGeo.dispose();

    // 4. Optional Spiral Leather Grip Wraps & Skinned Wrist Loop
    if (hasGripWrap) {
        const mainWrapGeo = wrapRibbonOnSurface(() => L.rGrip * 1.04, -0.112 * S, 0.112 * S, {
            turns: 5.5, samples: 44, thickness: 0.007 * S, width: 0.028 * S, embed: 0.002 * S, profile: 'strap'
        });
        animGroup.add(markNamedPart(makeMesh('pitchfork_grip_wrap_main', mainWrapGeo, matLeather)));
        mainWrapGeo.dispose();

        const offWrapGeo = wrapRibbonOnSurface(() => L.rGrip * 1.01, L.offhandY - 0.082 * S, L.offhandY + 0.082 * S, {
            turns: 4.0, samples: 34, thickness: 0.0065 * S, width: 0.026 * S, embed: 0.002 * S, profile: 'strap'
        });
        animGroup.add(makeMesh('pitchfork_grip_wrap_offhand', offWrapGeo, matLeather));
        offWrapGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const buttRing = makeMesh('pitchfork_butt_ring', ringGeo, matBrass);
        buttRing.position.set(0, L.buttY - 0.056 * S, 0);
        animGroup.add(buttRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.buttY - 0.064 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const wristLoop = makeSkinnedTube('pitchfork_wrist_loop', [
            [0, 0, 0],
            [0.010 * S, -0.060 * S, -0.008 * S],
            [0.016 * S, -0.132 * S, -0.014 * S]
        ], [0.011 * S, 0.015 * S, 0.008 * S], matLeather, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.32
        });
        for (const b of wristLoop.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 5. Heavy Forged Socket Ferrule, Neck Ring, Tang Straps & Oversized Rivets
    const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.socketY - 0.032 * S],
        [L.rFerruleBot * 0.92, L.socketY - 0.032 * S],
        [L.rFerruleBot, L.socketY - 0.012 * S],
        [L.rFerruleMid, L.socketY + 0.055 * S],
        [L.rFerruleTop, L.socketY + 0.122 * S],
        [L.rFerruleTop * 1.12, L.socketY + 0.145 * S],
        [0, L.socketY + 0.148 * S]
    ], 16), 0.14);
    const socketMesh = markNamedPart(makeMesh('pitchfork_socket_ferrule', socketGeo, matIron));
    animGroup.add(socketMesh);
    socketGeo.dispose();

    const neckRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.socketY - 0.018 * S],
        [L.rFerruleBot * 1.24, L.socketY - 0.018 * S],
        [L.rFerruleBot * 1.34, L.socketY - 0.004 * S],
        [L.rFerruleBot * 1.24, L.socketY + 0.012 * S],
        [0, L.socketY + 0.012 * S]
    ], 14), 0.12);
    animGroup.add(makeMesh('pitchfork_socket_neck_ring', neckRingGeo, matBrass));
    neckRingGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.175 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const strap = makeMesh(`pitchfork_tang_strap_${sz > 0 ? 'f' : 'b'}`, strapGeo, matIron);
        strap.position.set(0, L.socketY - 0.088 * S, sz * (L.rShaft * 0.96));
        animGroup.add(strap);
        for (const [idx, ry] of [L.socketY - 0.058 * S, L.socketY - 0.128 * S].entries()) {
            const riv = makeMesh(`pitchfork_strap_rivet_${sz > 0 ? 'f' : 'b'}_${idx + 1}`, rivetGeo, matBrass);
            riv.position.set(0, ry, sz * (L.rShaft * 1.26));
            animGroup.add(riv);
        }
    }
    strapGeo.dispose();

    // Forged Blacksmith Maker's Mark Plate (+X) & Matching Rear Spine Boss (-X)
    const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.072 * S, 0.056 * S, 0.007 * S, 2, 2.5));
    const badgePlate = markNamedPart(makeMesh('pitchfork_maker_plate', badgePlateGeo, matIron));
    badgePlate.position.set(L.rFerruleMid * 0.84, L.socketY + 0.062 * S, 0);
    animGroup.add(badgePlate);

    const rearPlate = makeMesh('pitchfork_rear_boss', badgePlateGeo, matIron);
    rearPlate.position.set(-L.rFerruleMid * 0.84, L.socketY + 0.062 * S, 0);
    animGroup.add(rearPlate);
    badgePlateGeo.dispose();

    const stampMat = makeCanvasDecal('mat_pf_stamp', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.78);
        ctx2d.lineTo(w * 0.5, h * 0.22);
        ctx2d.moveTo(w * 0.28, h * 0.44);
        ctx2d.lineTo(w * 0.28, h * 0.26);
        ctx2d.moveTo(w * 0.72, h * 0.44);
        ctx2d.lineTo(w * 0.72, h * 0.26);
        ctx2d.moveTo(w * 0.28, h * 0.44);
        ctx2d.lineTo(w * 0.72, h * 0.44);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('pitchfork_maker_stamp', badgePlate, stampMat, [0.044 * S, 0.056 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Sculpted Forged Shoulder Yoke & Twin Gusset Braces
    const hy = L.yokeHalfSpan;
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hy, 0.010 * S],
        [-hy * 0.78, -0.026 * S],
        [-hy * 0.24, -0.036 * S],
        [0, -0.042 * S],
        [hy * 0.24, -0.036 * S],
        [hy * 0.78, -0.026 * S],
        [hy, 0.010 * S],
        [hy * 0.94, 0.038 * S],
        [hy * 0.34, 0.032 * S],
        [0, 0.044 * S],
        [-hy * 0.34, 0.032 * S],
        [-hy * 0.94, 0.038 * S]
    ], L.yokeThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const yokeMesh = markNamedPart(makeMesh('pitchfork_yoke_bar', yokeGeo, matIron));
    yokeMesh.position.set(0, L.yokeY, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    for (const sz of [-1, 1]) {
        const gussetGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, L.socketY + 0.042 * S, sz * L.rFerruleMid * 0.72],
            [0, L.socketY + 0.105 * S, sz * hy * 0.44],
            [0, L.yokeY - 0.006 * S, sz * hy * 0.76]
        ], [0.015 * S, 0.013 * S, 0.016 * S], 10, 8, { profile: 'rect', capEnds: true }), 0.12);
        animGroup.add(makeMesh(`pitchfork_shoulder_gusset_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matBrass));
        gussetGeo.dispose();

        for (const sx of [-1, 1]) {
            const yokeRiv = makeMesh(`pitchfork_yoke_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            yokeRiv.position.set(sx * (L.yokeThickX * 0.50), L.yokeY + 0.004 * S, sz * (hy * 0.54));
            animGroup.add(yokeRiv);
        }
    }
    rivetGeo.dispose();

    // 7. Central Yoke Bezel & Hearth-Ember Energy Core (core_pivot)
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeThickX * 1.18, 0.070 * S, 0.070 * S, 0.014 * S, 2, 2.5));
    const bezelMesh = markNamedPart(makeMesh('pitchfork_core_bezel', bezelGeo, matBrass));
    bezelMesh.position.set(0, L.yokeY + 0.004 * S, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.yokeY + 0.004 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('pitchfork_core_gem', gemGeo, matCore, false));
    gemGeo.dispose();

    // 8. Sculpted Curved Forged Tines (3-5 tines) & Forged Base Collars
    const tineCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S],
        [L.rTineBase * 1.48, -0.012 * S],
        [L.rTineBase * 1.56, 0.002 * S],
        [L.rTineBase * 1.32, 0.018 * S],
        [0, 0.018 * S]
    ], 10), 0.12);

    const tineBaseY = L.yokeY + 0.022 * S;
    for (let i = 0; i < tineCount; i++) {
        const u = tineCount > 1 ? (i / (tineCount - 1)) * 2 - 1 : 0;
        const zBase = u * hy * 0.84;
        const zTip = u * L.tineHalfSpan;
        const outerCurveBoost = Math.abs(u) * 0.018 * S;
        const tineHeight = L.tineLen - Math.abs(u) * 0.024 * S;

        const collar = makeMesh(`pitchfork_tine_collar_${i + 1}`, tineCollarGeo, matBrass);
        collar.position.set(0, L.yokeY + 0.034 * S, zBase);
        animGroup.add(collar);

        const tinePts = [
            [0, tineBaseY, zBase],
            [-0.008 * S, tineBaseY + tineHeight * 0.24, zBase + (zTip - zBase) * 0.65],
            [0.004 * S, tineBaseY + tineHeight * 0.56, zTip + Math.sign(u) * outerCurveBoost * 0.4],
            [L.tineScoopX * 0.58, tineBaseY + tineHeight * 0.82, zTip],
            [L.tineScoopX, tineBaseY + tineHeight, zTip * 0.96]
        ];
        const tineGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            tinePts,
            [L.rTineBase, L.rTineBase * 0.88, L.rTineBase * 0.68, L.rTineBase * 0.44, L.rTineTip],
            14, 8, { profile: 'blade_lock', capEnds: true }
        ), 0.15);
        animGroup.add(markNamedPart(makeMesh(`pitchfork_tine_${i + 1}`, tineGeo, matSteel)));
        tineGeo.dispose();
    }
    tineCollarGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [L.tineScoopX, L.tipTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_pitchfork_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_pitchfork_head',
        type: 'box',
        parentNode: animGroup,
        center: [L.tineScoopX * 0.5, L.yokeY + L.tineLen * 0.5, 0],
        halfExtents: [L.yokeThickX * 0.95, L.tineLen * 0.56, L.tineHalfSpan + L.rTineBase],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}