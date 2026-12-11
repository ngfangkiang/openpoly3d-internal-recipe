// Asset: curved_karambit_knife | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'curved_karambit_knife',
    name: 'Curved Karambit Knife',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core'],
    sceneTags: ['weapon', 'dagger', 'karambit', 'knife', 'assassin', 'ranger', 'curved_blade', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        bladeCurve: { type: 'number', group: 'proportion', default: 1.0, min: 0.70, max: 1.30, step: 0.05 },
        hasSpineTeeth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Nusantara Claw Hero', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.28, bladeCurve: 1.0, hasSpineTeeth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stealth Pocket Claw', values: { rarity: 'rare', accentColor: '', bladeLength: 0.22, bladeCurve: 0.75, hasSpineTeeth: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Tiger Fang', values: { rarity: 'legendary', accentColor: '', bladeLength: 0.36, bladeCurve: 1.25, hasSpineTeeth: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Phantom Nightclaw', values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.30, bladeCurve: 1.10, hasSpineTeeth: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crescent Reaper', values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.26, bladeCurve: 1.30, hasSpineTeeth: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['shadow_assassin_dagger', 'ornate_kris_blade', 'tactical_throwing_kunai', 'leather_belt_sheath'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.22, 0.36, 0.28);
    const bladeCurve = clamp(options.bladeCurve, 0.70, 1.30, 1.0);
    const hasSpineTeeth = options.hasSpineTeeth !== undefined ? Boolean(options.hasSpineTeeth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, bladeCurve, hasSpineTeeth, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#B8C6D4', guard: '#7D8998', tang: '#2B313B', grip: '#4A3628', wrap: '#2F6FD6', glow: '#2F81F7' },
        epic: { blade: '#9BA8BC', guard: '#5D4C7A', tang: '#232632', grip: '#352A3D', wrap: '#8E5CE6', glow: '#A371F7' },
        legendary: { blade: '#D4DEE8', guard: '#D4A24C', tang: '#2A2F38', grip: '#5A3A22', wrap: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tangThickX: 0.024 * S,
        scaleThickX: 0.014 * S,
        bolsterThickX: 0.052 * S,
        bladeThickX: 0.022 * S,
        bladeLen: bladeLength * S,
        curve: bladeCurve,
        ringCenterU: -0.016 * S,
        ringCenterV: -0.156 * S,
        rRingOuter: 0.044 * S,
        rRingInner: 0.022 * S,
        bolsterY: 0.100 * S,
        rRivet: 0.0085 * S,
        rBolt: 0.014 * S,
        hasSpineTeeth
    });

    const matBlade = makeMat('mat_kr_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_kr_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matTang = makeMat('mat_kr_tang', 'metal_hardware', { color: pal.tang, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_kr_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matWrap = makeMat('mat_kr_wrap', 'cloth_accent', { color: pal.wrap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_kr_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kr_blade) matByName.mat_kr_blade.color.set(p.blade);
        if (matByName.mat_kr_guard) matByName.mat_kr_guard.color.set(p.guard);
        if (matByName.mat_kr_tang) matByName.mat_kr_tang.color.set(p.tang);
        if (matByName.mat_kr_grip) matByName.mat_kr_grip.color.set(p.grip);
        if (matByName.mat_kr_wrap) matByName.mat_kr_wrap.color.set(p.wrap);
        if (matByName.mat_kr_gem) {
            matByName.mat_kr_gem.color.set(g);
            setDayEmissive(matByName.mat_kr_gem, g, 0.35);
            setNightEmissive(matByName.mat_kr_gem, g, 1.45);
        }
    });

    const tangPts = [
        [-0.032 * S, -0.126 * S], [0.016 * S, -0.118 * S],
        [0.028 * S, -0.060 * S], [0.024 * S, 0.000 * S],
        [0.030 * S, 0.056 * S], [0.026 * S, 0.108 * S],
        [-0.026 * S, 0.110 * S], [-0.034 * S, 0.050 * S],
        [-0.030 * S, -0.012 * S], [-0.036 * S, -0.072 * S]
    ];
    const tangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tangPts, L.tangThickX, 0.004 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.12);
    animGroup.add(markNamedPart(makeMesh('karambit_tang_core', tangGeo, matTang)));
    tangGeo.dispose();

    const ringOuterPts = [];
    const ringHolePts = [];
    const ringSegs = 16;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        ringOuterPts.push([L.ringCenterU + Math.cos(a) * L.rRingOuter, L.ringCenterV + Math.sin(a) * L.rRingOuter]);
        const b = ((ringSegs - 1 - i) / ringSegs) * Math.PI * 2;
        ringHolePts.push([L.ringCenterU + Math.cos(b) * L.rRingInner, L.ringCenterV + Math.sin(b) * L.rRingInner]);
    }
    const ringGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ringOuterPts, L.tangThickX + 0.012 * S, 0.005 * S, {
        axis: 'x', bevelSegments: 2, holes: [ringHolePts]
    }), 0.15);
    animGroup.add(markNamedPart(makeMesh('karambit_finger_ring', ringGeo, matGuard)));
    ringGeo.dispose();

    const beakPts = [
        [L.ringCenterU - L.rRingOuter * 0.72, L.ringCenterV + 0.014 * S],
        [L.ringCenterU - L.rRingOuter - 0.022 * S, L.ringCenterV - 0.008 * S],
        [L.ringCenterU - L.rRingOuter * 0.68, L.ringCenterV - 0.024 * S],
        [L.ringCenterU - L.rRingOuter * 0.35, L.ringCenterV - 0.005 * S]
    ];
    const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beakPts, L.tangThickX * 0.88, 0.004 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.14);
    animGroup.add(markNamedPart(makeMesh('karambit_pommel_beak', beakGeo, matTang)));
    beakGeo.dispose();

    const scalePts = [
        [-0.024 * S, -0.106 * S], [0.014 * S, -0.098 * S],
        [0.026 * S, -0.068 * S], [0.016 * S, -0.042 * S],
        [0.025 * S, -0.010 * S], [0.016 * S, 0.020 * S],
        [0.026 * S, 0.054 * S], [0.018 * S, 0.088 * S],
        [-0.022 * S, 0.090 * S], [-0.028 * S, 0.038 * S],
        [-0.024 * S, -0.020 * S], [-0.028 * S, -0.072 * S]
    ];
    const scaleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scalePts, L.scaleThickX, 0.0045 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    }), 0.08);
    const scaleOffsetX = L.tangThickX * 0.5 + L.scaleThickX * 0.42;
    for (const sx of [-1, 1]) {
        const sc = markNamedPart(makeMesh(`karambit_grip_scale_${sx > 0 ? 'l' : 'r'}`, scaleGeo, matGrip));
        sc.position.set(sx * scaleOffsetX, 0, 0);
        animGroup.add(sc);
    }
    scaleGeo.dispose();

    const wrapYs = [-0.056 * S, -0.006 * S, 0.042 * S];
    const wrapRx = scaleOffsetX + L.scaleThickX * 0.5 + 0.005 * S;
    const wrapRz = 0.033 * S;
    for (let wi = 0; wi < wrapYs.length; wi++) {
        const wy = wrapYs[wi];
        const wPts = [];
        for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            wPts.push([Math.cos(ang) * wrapRx, wy + Math.sin(ang) * 0.004 * S, Math.sin(ang) * wrapRz]);
        }
        const wGeo = makeTaperedTube(wPts, 0.0075 * S, 18, 6, { profile: 'strap', aspect: 0.48, closed: true });
        animGroup.add(markNamedPart(makeMesh(`karambit_grip_wrap_${wi + 1}`, wGeo, matWrap)));
        wGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetPos = [[-0.006 * S, -0.080 * S], [-0.004 * S, -0.030 * S], [-0.004 * S, 0.018 * S], [-0.005 * S, 0.068 * S]];
    const rivetX = scaleOffsetX + L.scaleThickX * 0.48;
    for (let ri = 0; ri < rivetPos.length; ri++) {
        const [ru, rv] = rivetPos[ri];
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`karambit_rivet_${ri + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matGuard);
            riv.position.set(sx * rivetX, rv, ru);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const bolsterPts = [
        [-0.042 * S, 0.080 * S], [0.036 * S, 0.076 * S],
        [0.062 * S, 0.098 * S], [0.056 * S, 0.122 * S],
        [0.030 * S, 0.132 * S], [-0.036 * S, 0.136 * S],
        [-0.048 * S, 0.112 * S]
    ];
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bolsterPts, L.bolsterThickX, 0.007 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.15);
    const bolsterMesh = markNamedPart(makeMesh('karambit_bolster_guard', bolsterGeo, matGuard));
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.044 * S, 0.056 * S, 0.004 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const chk = makeMesh(`karambit_bolster_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTang);
        chk.position.set(sx * (L.bolsterThickX * 0.5 + 0.004 * S), 0.106 * S, -0.004 * S);
        animGroup.add(chk);
    }
    cheekGeo.dispose();

    const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.010 * S, 6)));
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const bolt = makeMesh(`karambit_pivot_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBlade);
        bolt.position.set(sx * (L.bolsterThickX * 0.5 + 0.011 * S), 0.106 * S, -0.016 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const jimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterThickX * 0.72, 0.008 * S, 0.012 * S, 0.0025 * S, 2, 2.3));
    for (let ji = 0; ji < 3; ji++) {
        const jm = makeMesh(`karambit_thumb_jimp_${ji + 1}`, jimpGeo, matTang);
        jm.position.set(0, 0.094 * S + ji * 0.013 * S, -0.043 * S - ji * 0.002 * S);
        animGroup.add(jm);
    }
    jimpGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_kr_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.tang;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.52, h * 0.50, w * 0.24, Math.PI * 0.25, Math.PI * 1.65);
        ctx2d.arc(w * 0.58, h * 0.46, w * 0.16, Math.PI * 1.65, Math.PI * 0.25, true);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.35 });
    mountSurfaceDecal('karambit_bolster_emblem', bolsterMesh, emblemMat, [0.036 * S, 0.036 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0.012 * S, 0.002 * S], parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.106 * S, 0.022 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    gemGeo.scale(1.85, 0.85, 0.85);
    corePivot.add(makeMesh('karambit_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bY = L.bolsterY;
    const bL = L.bladeLen;
    const c = L.curve;
    const tipU = (0.095 + 0.090 * c) * S;
    const tipV = bY + bL * 0.84;

    const bladePts = [
        [-0.028 * S, bY],
        [0.024 * S, bY],
        [(0.028 + 0.016 * c) * S, bY + bL * 0.24],
        [(0.042 + 0.042 * c) * S, bY + bL * 0.50],
        [(0.068 + 0.070 * c) * S, bY + bL * 0.72],
        [tipU, tipV],
        [(0.068 + 0.062 * c) * S, bY + bL * 0.99],
        [(0.022 + 0.030 * c) * S, bY + bL * 0.93],
        [(-0.018 + 0.008 * c) * S, bY + bL * 0.68],
        [-0.034 * S, bY + bL * 0.36]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.006 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 3
    }), 0.16);
    animGroup.add(markNamedPart(makeMesh('karambit_claw_blade', bladeGeo, matBlade)));
    bladeGeo.dispose();

    const spineCurvePts = [
        [0, bY + 0.012 * S, -0.026 * S],
        [0, bY + bL * 0.36, -0.031 * S],
        [0, bY + bL * 0.68, (-0.014 + 0.008 * c) * S],
        [0, bY + bL * 0.92, (0.024 + 0.030 * c) * S],
        [0, bY + bL * 0.97, (0.066 + 0.060 * c) * S]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spineCurvePts, [0.014 * S, 0.015 * S, 0.013 * S, 0.010 * S, 0.006 * S], 20, 8, {
        profile: 'd_trim', aspect: 1.05
    }), 0.14);
    animGroup.add(markNamedPart(makeMesh('karambit_blade_spine_rib', spineGeo, matTang)));
    spineGeo.dispose();

    const fullerPts = [
        [0, bY + bL * 0.14, 0.004 * S],
        [0, bY + bL * 0.42, (0.006 + 0.018 * c) * S],
        [0, bY + bL * 0.70, (0.028 + 0.042 * c) * S],
        [0, bY + bL * 0.86, (0.064 + 0.062 * c) * S]
    ];
    const fullerGeo = makeTaperedTube(fullerPts, [0.006 * S, 0.007 * S, 0.006 * S, 0.0035 * S], 16, 6, { profile: 'round' });
    for (const sx of [-1, 1]) {
        const fl = makeMesh(`karambit_blade_fuller_${sx > 0 ? 'l' : 'r'}`, fullerGeo, matTang);
        fl.position.set(sx * (L.bladeThickX * 0.5 + 0.003 * S), 0, 0);
        animGroup.add(fl);
    }
    fullerGeo.dispose();

    if (roleProfile.enableEnergyCore || nightMode) {
        const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
        runeGeo.scale(1.9, 1.15, 0.65);
        const runeCoords = [
            [bY + bL * 0.28, (0.004 + 0.012 * c) * S],
            [bY + bL * 0.54, (0.016 + 0.030 * c) * S],
            [bY + bL * 0.78, (0.046 + 0.052 * c) * S]
        ];
        for (let i = 0; i < runeCoords.length; i++) {
            const [rv, ru] = runeCoords[i];
            const rn = makeMesh(`karambit_blade_rune_${i + 1}`, runeGeo, matGem, false);
            rn.position.set(0, rv, ru);
            animGroup.add(rn);
        }
        runeGeo.dispose();
    }

    if (L.hasSpineTeeth) {
        const toothAnchors = [
            { v: bY + bL * 0.28, u: -0.032 * S, rotX: -0.25 },
            { v: bY + bL * 0.48, u: (-0.028 + 0.004 * c) * S, rotX: -0.05 },
            { v: bY + bL * 0.68, u: (-0.014 + 0.010 * c) * S, rotX: 0.35 },
            { v: bY + bL * 0.85, u: (0.008 + 0.022 * c) * S, rotX: 0.75 }
        ];
        const toothGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.016 * S, -0.010 * S], [0.008 * S, -0.012 * S],
            [0.010 * S, 0.012 * S], [-0.018 * S, 0.016 * S]
        ], L.bladeThickX * 0.78, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.16);
        for (let ti = 0; ti < toothAnchors.length; ti++) {
            const t = toothAnchors[ti];
            const tooth = markNamedPart(makeMesh(`karambit_spine_tooth_${ti + 1}`, toothGeo, matGuard));
            tooth.position.set(0, t.v, t.u);
            tooth.rotation.x = t.rotX;
            animGroup.add(tooth);
        }
        toothGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.028 * S, 0.072 * S], [0.076 * S, 0.088 * S],
            [0.068 * S, 0.114 * S], [0.034 * S, 0.108 * S]
        ], L.bolsterThickX * 0.68, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        animGroup.add(markNamedPart(makeMesh('karambit_guard_fin', finGeo, matTang)));
        finGeo.dispose();
    }

    const lanyardRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);
    const lanyardRing = makeMesh('karambit_lanyard_ring', lanyardRingGeo, matGuard);
    lanyardRing.position.set(0, L.ringCenterV - L.rRingOuter - 0.006 * S, L.ringCenterU);
    animGroup.add(lanyardRing);
    lanyardRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.ringCenterV - L.rRingOuter - 0.010 * S, L.ringCenterU], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const tassel = makeSkinnedTube('karambit_tassel', [
        [0, 0, 0], [0.006 * S, -0.056 * S, -0.010 * S], [0.012 * S, -0.115 * S, -0.018 * S]
    ], [0.012 * S, 0.018 * S, 0.006 * S], matWrap, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    tassel.mesh.receiveShadow = false;
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipV, tipU], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_karambit_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}