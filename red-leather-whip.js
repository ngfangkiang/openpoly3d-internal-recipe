// Asset: red_leather_whip | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi Crimson Leather Whip with braided bolster, core_pivot ruby, skinned S-coil lash, brass barb collars, and pommel tassel.

export const meta = {
    id: 'red_leather_whip',
    name: 'Red Leather Whip',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'flexible_lash', 'energy_core'],
    sceneTags: ['weapon', 'whip', 'red_leather', 'crimson', 'ranger', 'hunter', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lashLength: { type: 'number', group: 'proportion', default: 0.95, min: 0.72, max: 1.20, step: 0.08 },
        coilSpread: { type: 'number', group: 'proportion', default: 0.38, min: 0.26, max: 0.52, step: 0.04 },
        hasBarbsAndTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Hunter Whip',
            values: { rarity: 'epic', accentColor: '', lashLength: 0.95, coilSpread: 0.38, hasBarbsAndTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Rider Crop Whip',
            values: { rarity: 'rare', accentColor: '', lashLength: 0.72, coilSpread: 0.26, hasBarbsAndTassel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Sovereign Bullwhip',
            values: { rarity: 'legendary', accentColor: '', lashLength: 1.20, coilSpread: 0.52, hasBarbsAndTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Ember Lash (Night)',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', lashLength: 1.03, coilSpread: 0.42, hasBarbsAndTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Coiled Lash',
            values: { rarity: 'rare', accentColor: '#FF9E2C', lashLength: 0.87, coilSpread: 0.48, hasBarbsAndTassel: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['crimson_hunter_hat', 'leather_whip_holster', 'brass_rose_buckler', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted,
        makeTaperedTube, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lashLength = clamp(options.lashLength, 0.72, 1.20, 0.95);
    const coilSpread = clamp(options.coilSpread, 0.26, 0.52, 0.38);
    const hasBarbsAndTassel = options.hasBarbsAndTassel !== undefined ? Boolean(options.hasBarbsAndTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, lashLength, coilSpread, hasBarbsAndTassel, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { leather: '#9E1F2C', trim: '#56151E', brass: '#9AA4B2', core: '#303640', silk: '#D93848', glow: '#FF6B4A' },
        epic: { leather: '#B42030', trim: '#5C1420', brass: '#C99646', core: '#2C313A', silk: '#E63946', glow: '#FF3B6B' },
        legendary: { leather: '#C41E32', trim: '#4E101A', brass: '#E0AF52', core: '#262A34', silk: '#FF4757', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.027 * S,
        guardW: 0.19 * S,
        guardH: 0.064 * S,
        guardThickX: 0.068 * S,
        lashLen: lashLength * S,
        coilSpread: coilSpread * S,
        rLashBase: 0.030 * S,
        rLashMid: 0.019 * S,
        rLashTip: 0.009 * S,
        rKnot: 0.036 * S
    });

    const matLeather = makeMat('mat_whip_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matTrim = makeMat('mat_whip_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_whip_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_whip_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matSilk = makeMat('mat_whip_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_whip_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_whip_leather) matByName.mat_whip_leather.color.set(p.leather);
        if (matByName.mat_whip_trim) matByName.mat_whip_trim.color.set(p.trim);
        if (matByName.mat_whip_brass) matByName.mat_whip_brass.color.set(p.brass);
        if (matByName.mat_whip_silk) matByName.mat_whip_silk.color.set(p.silk);
        if (matByName.mat_whip_gem) {
            matByName.mat_whip_gem.color.set(g);
            setDayEmissive(matByName.mat_whip_gem, g, 0.32);
            setNightEmissive(matByName.mat_whip_gem, g, 1.45);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'whip_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.024 * S, 0.004 * S], [0.036 * S, 0.018 * S],
        [0.034 * S, 0.034 * S], [0.026 * S, 0.044 * S], [0, 0.046 * S]
    ], 14), 0.12);
    const pommelCap = markNamedPart(makeMesh('whip_pommel_cap', pommelCapGeo, matBrass));
    pommelCap.position.set(0, gripRes.pommelBottomY - 0.036 * S, 0);
    animGroup.add(pommelCap);
    pommelCapGeo.dispose();

    const pommelRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = markNamedPart(makeMesh('whip_pommel_ring', pommelRingGeo, matBrass));
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.046 * S, 0);
    animGroup.add(pommelRing);
    pommelRingGeo.dispose();

    const collarY = gripRes.topY + 0.020 * S;
    const hw = L.guardW * 0.5;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.016 * S], [-hw * 0.68, -0.022 * S], [0, -0.034 * S],
        [hw * 0.68, -0.022 * S], [hw, 0.016 * S], [hw * 0.82, 0.042 * S],
        [hw * 0.36, 0.028 * S], [0, 0.044 * S], [-hw * 0.36, 0.028 * S], [-hw * 0.82, 0.042 * S]
    ], L.guardThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('whip_bolster_guard', bolsterGeo, matBrass));
    bolsterMesh.position.set(0, collarY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.90, 0.072 * S, 0.088 * S, 0.012 * S, 2, 2.5));
    const housingMesh = markNamedPart(makeMesh('whip_bolster_housing', housingGeo, matCore));
    housingMesh.position.set(0, collarY + 0.034 * S, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`whip_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.guardThickX * 0.48), collarY + 0.008 * S, sz * (hw * 0.62));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const crestMat = makeCanvasDecal('mat_whip_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.leather;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.80, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.20, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28 });
    mountSurfaceDecal('whip_crest_decal_l', housingMesh, crestMat, [0.052 * S, 0.052 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('whip_crest_decal_r', housingMesh, crestMat, [0.052 * S, 0.052 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, collarY + 0.012 * S, 0.048 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    corePivot.add(makeMesh('whip_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const keeperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.036 * S, 0.004 * S], [0.042 * S, 0.020 * S],
        [0.034 * S, 0.044 * S], [0.030 * S, 0.058 * S], [0, 0.062 * S]
    ], 14), 0.12);
    const keeperMesh = markNamedPart(makeMesh('whip_keeper_collar', keeperGeo, matBrass));
    keeperMesh.position.set(0, collarY + 0.058 * S, 0);
    animGroup.add(keeperMesh);
    keeperGeo.dispose();

    const yokeY = collarY + 0.118 * S;
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.046 * S, 0.038 * S, 0.005 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`whip_swivel_yoke_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matCore);
        cheek.position.set(sx * 0.024 * S, yokeY, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.064 * S, 8);
    pinGeo.rotateZ(Math.PI * 0.5);
    const swivelPin = makeMesh('whip_swivel_pin', pinGeo, matBrass);
    swivelPin.position.set(0, yokeY + 0.008 * S, 0);
    animGroup.add(swivelPin);
    pinGeo.dispose();

    const knotGeo = new THREE.TorusGeometry(L.rKnot * 0.82, 0.011 * S, 8, 16);
    knotGeo.rotateX(Math.PI * 0.5);
    const knotOffsets = [
        [0, gripRes.pommelBottomY + 0.018 * S, 0, 0.92],
        [0, collarY - 0.026 * S, 0, 1.00],
        [0, yokeY + 0.022 * S, 0, 0.95]
    ];
    for (const [idx, [kx, ky, kz, ks]] of knotOffsets.entries()) {
        const knotMesh = markNamedPart(makeMesh(`whip_turks_knot_${idx + 1}`, knotGeo, matTrim));
        knotMesh.position.set(kx, ky, kz);
        knotMesh.scale.set(ks, ks, ks);
        animGroup.add(knotMesh);
    }
    knotGeo.dispose();

    const whipPivot = markNamedPart(makeBonePivot('whip_lash_pivot', animGroup, [0, yokeY + 0.012 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-55, 55], y: [-45, 45], z: [-55, 55] }
    }));

    const H = L.lashLen;
    const W = L.coilSpread;
    const lashPoints = [
        [0, -0.014 * S, 0],
        [0.012 * S, H * 0.14, W * 0.14],
        [0.032 * S, H * 0.30, W * 0.44],
        [0.010 * S, H * 0.48, W * 0.56],
        [-0.026 * S, H * 0.64, W * 0.22],
        [-0.034 * S, H * 0.78, -W * 0.20],
        [-0.008 * S, H * 0.90, -W * 0.06],
        [0.016 * S, H * 1.00, W * 0.20]
    ];
    const lashRadii = [
        L.rLashBase,
        L.rLashBase * 0.94,
        L.rLashBase * 0.84,
        L.rLashMid * 1.06,
        L.rLashMid * 0.88,
        L.rLashMid * 0.70,
        L.rLashTip * 1.25,
        L.rLashTip
    ];

    const lashRes = makeSkinnedTube('whip_lash_thong', lashPoints, lashRadii, matLeather, {
        boneCount: 6, bonePrefix: 'whip_lash', parent: whipPivot,
        tubularSeg: 42, radialSeg: 10, profile: 'round'
    });
    markNamedPart(lashRes.mesh);

    for (const [bIdx, b] of lashRes.bones.entries()) {
        registerJoint(b, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-40 - bIdx * 4, 40 + bIdx * 4], y: [-35, 35], z: [-40 - bIdx * 4, 40 + bIdx * 4] }
        });
    }

    if (hasBarbsAndTassel) {
        const upVec = new THREE.Vector3(0, 1, 0);
        const thornGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
        thornGeo.scale(0.55, 1.45, 0.55);

        for (let bi = 1; bi <= 4; bi++) {
            const bone = lashRes.bones[bi];
            const nextBone = lashRes.bones[bi + 1];
            if (!bone || !nextBone) continue;
            const dir = nextBone.position.clone().normalize();
            const q = new THREE.Quaternion().setFromUnitVectors(upVec, dir);
            const tFrac = bi / 5;
            const rRing = (L.rLashBase * (1 - tFrac) + L.rLashTip * tFrac) * 1.18;

            const bandGrp = new THREE.Group();
            bandGrp.name = `whip_barb_band_${bi}`;
            bandGrp.quaternion.copy(q);

            const ringGeo = new THREE.TorusGeometry(rRing, 0.0065 * S, 6, 12);
            ringGeo.rotateX(Math.PI * 0.5);
            bandGrp.add(makeMesh(`whip_barb_collar_${bi}`, ringGeo, matBrass));
            ringGeo.dispose();

            for (const sgn of [-1, 1]) {
                const spk = makeMesh(`whip_barb_thorn_${bi}_${sgn > 0 ? 'a' : 'b'}`, thornGeo, matBrass);
                spk.position.set(0, 0, sgn * (rRing + 0.010 * S));
                spk.rotation.x = sgn * 1.15;
                bandGrp.add(spk);
            }
            bone.add(bandGrp);
        }
        thornGeo.dispose();
    }

    const tipDir = new THREE.Vector3(...lashRes.tipTangent).normalize();
    const tipQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tipDir);
    const tipGrp = new THREE.Group();
    tipGrp.name = 'whip_cracker_assembly';
    tipGrp.position.set(...lashRes.tipLocalPos);
    tipGrp.quaternion.copy(tipQuat);

    const fallGeo = makeTaperedTube(
        [[0, -0.008 * S, 0], [0, 0.032 * S, 0.008 * S], [0, 0.068 * S, 0.018 * S]],
        [L.rLashTip * 1.05, L.rLashTip * 0.72, L.rLashTip * 0.42],
        10, 8, { profile: 'round' }
    );
    tipGrp.add(markNamedPart(makeMesh('whip_lash_fall', fallGeo, matTrim)));
    fallGeo.dispose();

    const crackerKnotGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const crackerKnot = markNamedPart(makeMesh('whip_cracker_knot', crackerKnotGeo, matBrass));
    crackerKnot.position.set(0, 0.068 * S, 0.018 * S);
    tipGrp.add(crackerKnot);
    crackerKnotGeo.dispose();

    const fringeAngles = [-0.28, 0, 0.28];
    for (const [fi, ang] of fringeAngles.entries()) {
        const strandGeo = makeTaperedTube(
            [[0, 0, 0], [Math.sin(ang) * 0.022 * S, 0.044 * S, 0.012 * S], [Math.sin(ang) * 0.040 * S, 0.088 * S, 0.024 * S]],
            [0.006 * S, 0.005 * S, 0.002 * S],
            8, 6, { profile: 'ribbon', aspect: 0.35 }
        );
        const strand = makeMesh(`whip_cracker_fringe_${fi + 1}`, strandGeo, fi === 1 ? matGem : matSilk);
        strand.position.set(0, 0.068 * S, 0.018 * S);
        tipGrp.add(strand);
        strandGeo.dispose();
    }
    lashRes.tipBone.add(tipGrp);

    if (hasBarbsAndTassel) {
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.056 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('whip_pommel_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.142 * S, -0.016 * S]
        ], [0.015 * S, 0.022 * S, 0.007 * S], matSilk, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', lashRes.tipBone, [
        lashRes.tipLocalPos[0] + tipDir.x * 0.08 * S,
        lashRes.tipLocalPos[1] + tipDir.y * 0.08 * S,
        lashRes.tipLocalPos[2] + tipDir.z * 0.08 * S
    ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_whip_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}