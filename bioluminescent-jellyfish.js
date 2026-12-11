// Asset: bioluminescent_jellyfish | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (aquatic_flyer) | Vinyl Chibi Bioluminescent Deep-Sea Jellyfish
// Hierarchy: body_pivot -> head_pivot, fin_l/r_pivot, tail_pivot -> tail_1..3_bone

export const meta = {
    id: 'bioluminescent_jellyfish',
    name: 'Bioluminescent Jellyfish',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_glow', 'floating_companion'],
    sceneTags: ['aquatic', 'jellyfish', 'bioluminescent', 'underwater', 'abyssal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_cyan', options: ['abyssal_cyan', 'moon_orchid', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellRadius: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.52, step: 0.03 },
        tentacleLength: { type: 'number', group: 'proportion', default: 0.95, min: 0.68, max: 1.28, step: 0.10 },
        hasCrownFrills: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Moon Jelly',
            values: { colorway: 'abyssal_cyan', accentColor: '', bellRadius: 0.42, tentacleLength: 0.95, hasCrownFrills: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Juvenile Reef Polyp',
            values: { colorway: 'solar_amber', accentColor: '', bellRadius: 0.34, tentacleLength: 0.68, hasCrownFrills: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Abyssal Sovereign',
            values: { colorway: 'moon_orchid', accentColor: '', bellRadius: 0.52, tentacleLength: 1.28, hasCrownFrills: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Midnight Bioluminescence',
            values: { colorway: 'abyssal_cyan', accentColor: '#00E5FF', bellRadius: 0.44, tentacleLength: 1.00, hasCrownFrills: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Bell Drifter',
            values: { colorway: 'moon_orchid', accentColor: '#FF9E2C', bellRadius: 0.46, tentacleLength: 0.85, hasCrownFrills: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_abyssal_leviathan', 'bioluminescent_coral_reef', 'deep_sea_nautilus', 'abyssal_angler_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeSkinnedTube, buildStylizedEye,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_cyan', 'moon_orchid', 'solar_amber'], 'abyssal_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellRadius = clamp(options.bellRadius, 0.34, 0.52, 0.42);
    const tentacleLength = clamp(options.tentacleLength, 0.68, 1.28, 0.95);
    const hasCrownFrills = options.hasCrownFrills !== undefined ? Boolean(options.hasCrownFrills) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bellRadius, tentacleLength, hasCrownFrills, nightMode, scale: S });

    const PALETTES = {
        abyssal_cyan: {
            dome: '#287699',
            core: '#1D4F6E',
            frill: '#58B4D1',
            tentacle: '#2A6382',
            pearl: '#C8E9F5',
            coral: '#4A5668',
            glow: '#00E5FF',
            blush: '#FF8A80'
        },
        moon_orchid: {
            dome: '#633B94',
            core: '#3F2366',
            frill: '#A873D4',
            tentacle: '#52307D',
            pearl: '#E6D4F7',
            coral: '#524963',
            glow: '#FF3B6B',
            blush: '#FF9EAB'
        },
        solar_amber: {
            dome: '#B54E35',
            core: '#7A2F22',
            frill: '#E89B48',
            tentacle: '#94432E',
            pearl: '#F7E1C1',
            coral: '#63534A',
            glow: '#FF9E2C',
            blush: '#FFB48A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBell: bellRadius * S,
        bellH: bellRadius * 1.18 * S,
        rCore: bellRadius * 0.74 * S,
        coreH: bellRadius * 0.84 * S,
        rCollar: bellRadius * 0.92 * S,
        tentacleLen: tentacleLength * S,
        bellCenterY: tentacleLength * 0.24 * S,
        rEye: 0.044 * S,
        hasCrownFrills
    });

    const matDome = makeMat('mat_jelly_dome', 'glass_clear', {
        color: pal.dome,
        roughness: 0.14,
        metalness: 0.12,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
        side: THREE.FrontSide,
        transparentLayer: 'outer',
        clearcoat: 0.78,
        clearcoatRoughness: 0.12,
        hdrClearcoat: 0.92
    });
    const matCore = makeMat('mat_jelly_core', 'organic_skin', {
        color: pal.core,
        roughness: 0.44,
        metalness: 0.04,
        aoAxis: 'y',
        microKind: 'hide_wrinkle'
    });
    const matFrill = makeMat('mat_jelly_frill', 'cloth_accent', {
        color: pal.frill,
        roughness: 0.54,
        metalness: 0.02,
        aoAxis: 'y',
        microKind: 'cloth_fold'
    });
    const matTentacle = makeMat('mat_jelly_tentacle', 'secondary_trim', {
        color: pal.tentacle,
        roughness: 0.46,
        metalness: 0.04,
        aoAxis: 'y'
    });
    const matPearl = makeMat('mat_jelly_pearl', 'metal_hardware', {
        color: pal.pearl,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.80
    });
    const matCoral = makeMat('mat_jelly_coral', 'stone_mineral', {
        color: pal.coral,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matBlush = makeMat('mat_jelly_blush', 'organic_skin', {
        color: pal.blush,
        roughness: 0.42,
        metalness: 0.02
    });
    const matGlow = makeMat('mat_jelly_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.65, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jelly_dome) matByName.mat_jelly_dome.color.set(p.dome);
        if (matByName.mat_jelly_core) matByName.mat_jelly_core.color.set(p.core);
        if (matByName.mat_jelly_frill) matByName.mat_jelly_frill.color.set(p.frill);
        if (matByName.mat_jelly_tentacle) matByName.mat_jelly_tentacle.color.set(p.tentacle);
        if (matByName.mat_jelly_pearl) matByName.mat_jelly_pearl.color.set(p.pearl);
        if (matByName.mat_jelly_coral) matByName.mat_jelly_coral.color.set(p.coral);
        if (matByName.mat_jelly_blush) matByName.mat_jelly_blush.color.set(p.blush);
        if (matByName.mat_jelly_glow) {
            matByName.mat_jelly_glow.color.set(g);
            setDayEmissive(matByName.mat_jelly_glow, g, 0.45);
            setNightEmissive(matByName.mat_jelly_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.bellCenterY, 0], {
        role: 'creature_root',
        kind: 'skinned_bone',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-45, 45], z: [-22, 22] },
        idleMotion: { bobAmpMeters: 0.045 * S, bobHz: 0.45 }
    }));

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.02 * S, 0], {
        role: 'bell_pulse',
        kind: 'skinned_bone',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-25, 25], z: [-16, 16] }
    }));

    const innerDomePairs = [
        [0, -L.coreH * 0.14],
        [L.rCore * 0.46, -L.coreH * 0.14],
        [L.rCore * 0.86, -L.coreH * 0.04],
        [L.rCore * 1.00, L.coreH * 0.16],
        [L.rCore * 0.90, L.coreH * 0.44],
        [L.rCore * 0.66, L.coreH * 0.68],
        [L.rCore * 0.34, L.coreH * 0.84],
        [0, L.coreH * 0.90]
    ];
    const innerDomeGeo = makeLatheProfile(innerDomePairs, lodSeg(22, 14), null, 45);
    const innerDomeMesh = markNamedPart(makeMesh('jelly_inner_dome', innerDomeGeo, matCore));
    headPivot.add(innerDomeMesh);
    innerDomeGeo.dispose();

    const outerBellPairs = [
        [0, -L.bellH * 0.06],
        [L.rBell * 0.56, -L.bellH * 0.05],
        [L.rBell * 0.90, -L.bellH * 0.10],
        [L.rBell * 1.02, -L.bellH * 0.02],
        [L.rBell * 0.98, L.bellH * 0.22],
        [L.rBell * 0.84, L.bellH * 0.50],
        [L.rBell * 0.58, L.bellH * 0.74],
        [L.rBell * 0.26, L.bellH * 0.88],
        [0, L.bellH * 0.93]
    ];
    const outerBellGeo = makeLatheProfile(outerBellPairs, lodSeg(26, 16), null, 50);
    const outerBellMesh = markNamedPart(makeMesh('jelly_outer_bell', outerBellGeo, matDome, false));
    headPivot.add(outerBellMesh);
    outerBellGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(L.rCollar, 0.036 * S, lodSeg(8, 6), lodSeg(24, 14));
    collarGeo.rotateX(Math.PI * 0.5);
    const collarMesh = markNamedPart(makeMesh('jelly_margin_collar', collarGeo, matFrill));
    collarMesh.position.set(0, -L.bellH * 0.08, 0);
    bodyPivot.add(collarMesh);
    collarGeo.dispose();

    const manubriumPairs = [
        [0, -L.bellH * 0.38],
        [L.rCore * 0.24, -L.bellH * 0.34],
        [L.rCore * 0.36, -L.bellH * 0.20],
        [L.rCore * 0.44, -L.bellH * 0.04],
        [L.rCore * 0.32, L.bellH * 0.10],
        [0, L.bellH * 0.12]
    ];
    const manubriumGeo = makeLatheProfile(manubriumPairs, lodSeg(14, 10), null, 40);
    const manubriumMesh = markNamedPart(makeMesh('jelly_manubrium', manubriumGeo, matFrill));
    bodyPivot.add(manubriumMesh);
    manubriumGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rMidG = L.rCore * 0.52;
        const gPts = [
            [Math.cos(a - 0.36) * rMidG * 0.58, L.coreH * 0.42, Math.sin(a - 0.36) * rMidG * 0.58],
            [Math.cos(a - 0.20) * rMidG * 0.96, L.coreH * 0.56, Math.sin(a - 0.20) * rMidG * 0.96],
            [Math.cos(a) * rMidG * 1.06, L.coreH * 0.62, Math.sin(a) * rMidG * 1.06],
            [Math.cos(a + 0.20) * rMidG * 0.96, L.coreH * 0.56, Math.sin(a + 0.20) * rMidG * 0.96],
            [Math.cos(a + 0.36) * rMidG * 0.58, L.coreH * 0.42, Math.sin(a + 0.36) * rMidG * 0.58]
        ];
        const gonadGeo = makeTaperedTube(gPts, [0.016 * S, 0.026 * S, 0.030 * S, 0.026 * S, 0.016 * S], lodSeg(10, 6), lodSeg(6, 5));
        headPivot.add(makeMesh(`jelly_gonad_${i}`, gonadGeo, matFrill, false));
        gonadGeo.dispose();
    }

    const starGeo = makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0));
    starGeo.scale(1.25, 0.48, 1.25);
    const apicalStar = markNamedPart(makeMesh('jelly_apical_star', starGeo, matGlow, false));
    apicalStar.position.set(0, L.bellH * 0.91, 0);
    headPivot.add(apicalStar);
    starGeo.dispose();

    const eyeY = L.bellH * 0.14;
    const eyeRingR = L.rBell * 0.97;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const az = sgn * 0.28;
        const eye = buildStylizedEye(`jelly_eye_${side}`, {
            radius: L.rEye,
            irisColor: glowHex,
            scleraColor: '#0B1926',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            depthScale: 0.72,
            showLash: true
        });
        eye.group.position.set(Math.sin(az) * eyeRingR, eyeY, Math.cos(az) * eyeRingR - 0.010 * S);
        eye.group.rotation.set(-0.08, az, 0);
        headPivot.add(eye.group);

        const blushGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.35, scaleY: 0.65, scaleZ: 0.52, seed: sgn > 0 ? 11 : 17 });
        const blush = makeMesh(`jelly_blush_${side}`, blushGeo, matBlush, false);
        const bAz = sgn * 0.44;
        blush.position.set(Math.sin(bAz) * (eyeRingR - 0.004 * S), eyeY - 0.044 * S, Math.cos(bAz) * (eyeRingR - 0.004 * S));
        blush.rotation.y = bAz;
        headPivot.add(blush);
        blushGeo.dispose();
    }

    const asymAz = 0.72;
    const asymBaseR = L.rBell * 0.85;
    const asymBasePos = [Math.sin(asymAz) * asymBaseR, L.bellH * 0.46, Math.cos(asymAz) * asymBaseR];
    const coralBaseGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15, seed: 31 });
    const coralBase = markNamedPart(makeMesh('jelly_asym_coral_base', coralBaseGeo, matCoral));
    coralBase.position.set(asymBasePos[0], asymBasePos[1], asymBasePos[2]);
    coralBase.rotation.set(0.28, asymAz, -0.42);
    headPivot.add(coralBase);
    coralBaseGeo.dispose();

    const polypOffsets = [
        [0.022 * S, 0.036 * S, 0.014 * S, 0.024 * S],
        [-0.020 * S, 0.028 * S, 0.022 * S, 0.019 * S],
        [0.004 * S, 0.046 * S, -0.018 * S, 0.021 * S]
    ];
    for (let i = 0; i < polypOffsets.length; i++) {
        const [ox, oy, oz, rPolyp] = polypOffsets[i];
        const pGeo = makeFaceted(new THREE.OctahedronGeometry(rPolyp, 0));
        const pMesh = makeMesh(`jelly_asym_polyp_${i}`, pGeo, i === 0 ? matGlow : matPearl, false);
        pMesh.position.set(asymBasePos[0] + ox, asymBasePos[1] + oy, asymBasePos[2] + oz);
        pMesh.rotation.set(rand() * 0.5, rand() * 0.8, rand() * 0.5);
        headPivot.add(pMesh);
        pGeo.dispose();
    }

    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const rNode = L.rCollar + 0.026 * S;
        const nodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
        const nodeMesh = makeMesh(`jelly_rim_node_${i}`, nodeGeo, i % 2 === 0 ? matGlow : matPearl, false);
        nodeMesh.position.set(Math.sin(a) * rNode, -L.bellH * 0.08, Math.cos(a) * rNode);
        nodeMesh.rotation.y = a;
        bodyPivot.add(nodeMesh);
        nodeGeo.dispose();
    }

    if (L.hasCrownFrills) {
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const sx = Math.sin(a);
            const sz = Math.cos(a);
            const ribPts = [
                [sx * L.rBell * 0.14, L.bellH * 0.88, sz * L.rBell * 0.14],
                [sx * L.rBell * 0.56, L.bellH * 0.74, sz * L.rBell * 0.56],
                [sx * L.rBell * 0.84, L.bellH * 0.50, sz * L.rBell * 0.84],
                [sx * L.rBell * 0.98, L.bellH * 0.22, sz * L.rBell * 0.98],
                [sx * L.rBell * 1.01, -L.bellH * 0.04, sz * L.rBell * 1.01]
            ];
            const ribGeo = makeTaperedTube(ribPts, [0.008 * S, 0.013 * S, 0.015 * S, 0.014 * S, 0.010 * S], lodSeg(10, 6), lodSeg(6, 5), {
                profile: 'd_trim',
                normalHint: [sx, 0.35, sz]
            });
            headPivot.add(makeMesh(`jelly_crown_rib_${i}`, ribGeo, i % 2 === 0 ? matFrill : matPearl, false));
            ribGeo.dispose();

            const lappetGeo = makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.28, scaleY: 0.62, scaleZ: 0.88, seed: 40 + i });
            const lappet = makeMesh(`jelly_lappet_${i}`, lappetGeo, matFrill);
            lappet.position.set(sx * (L.rCollar + 0.022 * S), -L.bellH * 0.11, sz * (L.rCollar + 0.022 * S));
            lappet.rotation.set(0.18, a, 0);
            bodyPivot.add(lappet);
            lappetGeo.dispose();

            const pearlGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
            const pearl = makeMesh(`jelly_crown_pearl_${i}`, pearlGeo, matGlow, false);
            pearl.position.set(sx * L.rBell * 0.62, L.bellH * 0.72, sz * L.rBell * 0.62);
            headPivot.add(pearl);
            pearlGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, [sgn * L.rCore * 0.56, -L.bellH * 0.14, 0.02 * S], {
            role: 'oral_fin',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-32, 32] }
        }));
        const finPts = [
            [-sgn * 0.03 * S, 0.03 * S, 0],
            [sgn * 0.14 * S, -0.06 * S, -0.03 * S],
            [sgn * 0.25 * S, -0.22 * S, -0.08 * S],
            [sgn * 0.19 * S, -0.40 * S, -0.04 * S],
            [sgn * 0.08 * S, -0.52 * S, 0.02 * S]
        ];
        const finGeo = makeTaperedTube(finPts, [0.022 * S, 0.042 * S, 0.048 * S, 0.030 * S, 0.010 * S], lodSeg(12, 8), lodSeg(6, 5), {
            profile: 'ribbon',
            aspect: 2.35,
            normalHint: [0, 0, 1]
        });
        finPivot.add(makeMesh(`jelly_oral_fin_${side}`, finGeo, matFrill));
        finGeo.dispose();

        const veinGeo = makeTaperedTube(finPts.slice(0, 4), [0.008 * S, 0.011 * S, 0.010 * S, 0.006 * S], lodSeg(10, 6), lodSeg(5, 4));
        finPivot.add(makeMesh(`jelly_fin_vein_${side}`, veinGeo, matGlow, false));
        veinGeo.dispose();
    }

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, -L.bellH * 0.14, 0], {
        role: 'oral_arm_root',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-28, 28], z: [-28, 28] }
    }));

    const coreArmPts = [
        [0, 0.04 * S, 0],
        [0.028 * S, -L.tentacleLen * 0.26, 0.022 * S],
        [-0.034 * S, -L.tentacleLen * 0.56, -0.024 * S],
        [0.024 * S, -L.tentacleLen * 0.82, 0.018 * S],
        [-0.010 * S, -L.tentacleLen * 1.02, -0.012 * S]
    ];
    const coreArmRes = makeSkinnedTube('jelly_central_oral_arm', coreArmPts, [0.046 * S, 0.056 * S, 0.044 * S, 0.028 * S, 0.009 * S], matFrill, {
        boneCount: 3,
        bonePrefix: 'tail',
        parent: tailPivot,
        tubularSeg: lodSeg(16, 10),
        radialSeg: lodSeg(8, 6),
        profile: 'ribbon',
        aspect: 2.1,
        normalHint: [0, 0, 1]
    });
    for (const b of coreArmRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-30, 30] } });
    }

    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.45;
        const rOff = L.rCore * 0.22;
        const armLen = L.tentacleLen * (0.76 + (i % 2) * 0.14);
        const sx = Math.sin(a);
        const sz = Math.cos(a);
        const rPts = [
            [sx * rOff, 0.03 * S, sz * rOff],
            [sx * (rOff + 0.05 * S), -armLen * 0.32, sz * (rOff + 0.05 * S)],
            [sx * (rOff - 0.02 * S), -armLen * 0.66, sz * (rOff - 0.02 * S)],
            [sx * (rOff + 0.04 * S), -armLen, sz * (rOff + 0.04 * S)]
        ];
        const rGeo = makeTaperedTube(rPts, [0.028 * S, 0.036 * S, 0.024 * S, 0.008 * S], lodSeg(12, 8), lodSeg(6, 5), {
            profile: 'ribbon',
            aspect: 2.2,
            normalHint: [sz, 0, -sx]
        });
        tailPivot.add(makeMesh(`jelly_oral_ribbon_${i}`, rGeo, matFrill));
        rGeo.dispose();
    }

    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + 0.16;
        const isPrimary = i % 2 === 0;
        const tLen = L.tentacleLen * (isPrimary ? 0.94 : 0.66);
        const sx = Math.sin(a);
        const sz = Math.cos(a);
        const rStart = L.rCollar * 0.92;
        const jitterA = (rand() - 0.5) * 0.04 * S;
        const jitterB = (rand() - 0.5) * 0.05 * S;
        const tPts = [
            [sx * rStart, -L.bellH * 0.05, sz * rStart],
            [sx * (rStart + 0.03 * S) + jitterA, -L.bellH * 0.10 - tLen * 0.30, sz * (rStart + 0.03 * S) + jitterB],
            [sx * (rStart - 0.05 * S) - jitterB, -L.bellH * 0.10 - tLen * 0.66, sz * (rStart - 0.05 * S) + jitterA],
            [sx * (rStart - 0.02 * S) + jitterA, -L.bellH * 0.10 - tLen, sz * (rStart - 0.02 * S) - jitterB]
        ];
        const rBaseT = (isPrimary ? 0.017 : 0.012) * S;
        const tGeo = makeTaperedTube(tPts, [rBaseT, rBaseT * 0.85, rBaseT * 0.62, rBaseT * 0.34], lodSeg(12, 8), lodSeg(6, 5));
        bodyPivot.add(makeMesh(`jelly_tentacle_${i}`, tGeo, matTentacle));
        tGeo.dispose();

        if (isPrimary) {
            const tipPos = tPts[tPts.length - 1];
            const tipGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
            const tipMesh = makeMesh(`jelly_tentacle_tip_${i / 2}`, tipGeo, matGlow, false);
            tipMesh.position.set(tipPos[0], tipPos[1], tipPos[2]);
            bodyPivot.add(tipMesh);
            tipGeo.dispose();
        }
    }

    addSocket('head_top', headPivot, [0, L.bellH * 0.93, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', bodyPivot, [0, -L.bellH * 0.36, 0.04 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(headPivot, { name: 'col_jelly_bell', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(tailPivot, { name: 'col_jelly_tentacles', type: 'capsule', axis: 'y', parentNode: tailPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tentacleLen.toFixed(4)) }
    });
}