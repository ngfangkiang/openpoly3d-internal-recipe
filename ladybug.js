// Asset: ladybug | Pack: insects_micro | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'ladybug',
    name: 'Vinyl Chibi Ladybug',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ground', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['multiped_walk', 'elytra_open', 'wing_flutter'],
    sceneTags: ['insect', 'ladybug', 'beetle', 'micro', 'bug', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_crimson', options: ['classic_crimson', 'golden_sunburst', 'berry_rose', 'jade_jewel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.64, min: 0.56, max: 0.76, step: 0.05 },
        elytraOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasDewdropAccessory: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Seven-Spot', values: { colorway: 'classic_crimson', accentColor: '', bodyLength: 0.64, elytraOpen: 0.0, hasDewdropAccessory: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tiny Garden Beetle', values: { colorway: 'berry_rose', accentColor: '', bodyLength: 0.56, elytraOpen: 0.0, hasDewdropAccessory: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Sunburst', values: { colorway: 'golden_sunburst', accentColor: '', bodyLength: 0.76, elytraOpen: 0.5, hasDewdropAccessory: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Firefly Dew Flight', values: { colorway: 'jade_jewel', accentColor: '#00E5FF', bodyLength: 0.66, elytraOpen: 1.0, hasDewdropAccessory: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Takeoff Spread', values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', bodyLength: 0.68, elytraOpen: 1.0, hasDewdropAccessory: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['honeybee_worker', 'stag_beetle_knight', 'leaf_clover_perch', 'firefly_lantern_bug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeCurvedPatch,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildMechanicalLeg,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_crimson', 'golden_sunburst', 'berry_rose', 'jade_jewel'], 'classic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.56, 0.76, 0.64);
    const elytraOpen = clamp(options.elytraOpen, 0.0, 1.0, 0.0);
    const hasDewdropAccessory = options.hasDewdropAccessory !== undefined ? Boolean(options.hasDewdropAccessory) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, elytraOpen, hasDewdropAccessory, nightMode, scale: S });

    const PALETTES = {
        classic_crimson: { shell: '#D92B3A', chitin: '#252830', cream: '#FFF6E5', leaf: '#4FA846', wing: '#E8D5B7', glow: '#FF9E2C' },
        golden_sunburst: { shell: '#E69A28', chitin: '#2B2523', cream: '#FFF7E6', leaf: '#52A84B', wing: '#F2E2B8', glow: '#00E5FF' },
        berry_rose: { shell: '#D94B7A', chitin: '#2A2333', cream: '#FFF3F0', leaf: '#48A36D', wing: '#F0D5E4', glow: '#FF9E2C' },
        jade_jewel: { shell: '#2E9E72', chitin: '#1E2A2B', cream: '#F0FFF6', leaf: '#62B84A', wing: '#C8F0E0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        bodyRx: 0.22 * S,
        bodyRy: 0.14 * S,
        hipY: 0.145 * S,
        headLen: 0.18 * S,
        headW: 0.185 * S,
        headH: 0.145 * S,
        headY: -0.012 * S,
        headZ: bodyLength * 0.5 * S + 0.018 * S,
        pronotumZ: bodyLength * 0.36 * S,
        elytraHingeY: 0.132 * S,
        elytraHingeZ: bodyLength * 0.28 * S,
        elytraLen: bodyLength * 0.80 * S,
        elytraHalfW: 0.245 * S,
        elytraRise: 0.148 * S,
        legFrontZ: bodyLength * 0.24 * S,
        legMidZ: 0.01 * S,
        legRearZ: -bodyLength * 0.23 * S,
        rCoxa: 0.024 * S,
        rFemur: 0.019 * S,
        rTibia: 0.015 * S,
        rFoot: 0.022 * S,
        rSpot: 0.036 * S,
        rAnt: 0.008 * S,
        rDew: 0.032 * S
    });

    const matShell = makeMat('mat_ladybug_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.16, metalness: 0.05, clearcoat: 0.9, clearcoatRoughness: 0.10,
        aoMode: 'warm', surfaceFinish: 'glossy'
    });
    const matChitin = makeMat('mat_ladybug_chitin', 'organic_skin', {
        color: pal.chitin, roughness: 0.38, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.24,
        microKind: 'leather', aoMode: 'cool'
    });
    const matSpot = makeMat('mat_ladybug_spot', 'secondary_trim', {
        color: '#1A1C22', roughness: 0.14, metalness: 0.06, clearcoat: 0.85, clearcoatRoughness: 0.12
    });
    const matCream = makeMat('mat_ladybug_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_ladybug_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_ladybug_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matWing = makeMat('mat_ladybug_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.14, metalness: 0.12,
        transparent: true, opacity: 0.58, depthWrite: false, side: THREE.DoubleSide
    });
    const matDew = makeMat('mat_ladybug_dew', 'glass_clear', {
        color: '#C8F4FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_ladybug_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ladybug_shell) matByName.mat_ladybug_shell.color.set(p.shell);
        if (matByName.mat_ladybug_chitin) matByName.mat_ladybug_chitin.color.set(p.chitin);
        if (matByName.mat_ladybug_cream) matByName.mat_ladybug_cream.color.set(p.cream);
        if (matByName.mat_ladybug_leaf) matByName.mat_ladybug_leaf.color.set(p.leaf);
        if (matByName.mat_ladybug_wing) matByName.mat_ladybug_wing.color.set(p.wing);
        if (matByName.mat_ladybug_glow) {
            matByName.mat_ladybug_glow.color.set(g);
            setDayEmissive(matByName.mat_ladybug_glow, g, 0.35);
            setNightEmissive(matByName.mat_ladybug_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.bodyRx, L.bodyRy, 0.96, 0.86, 0.014 * S, { bellyFlat: 0.24 });
    const torsoMesh = markNamedPart(makeMesh('ladybug_abdomen', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matChitin));
    bodyPivot.add(torsoMesh);

    for (let i = 0; i < 4; i++) {
        const zSeg = L.halfL * (0.28 - i * 0.28);
        const sl = torsoSpec.evalAtZ(zSeg);
        const ribGeo = makeRoundedBox(sl.rx * 1.56, 0.022 * S, 0.055 * S, 0.010 * S, { smoothness: 2.3 });
        const rib = makeMesh(`abdomen_tergite_${i + 1}`, ribGeo, matSpot);
        rib.position.set(0, sl.topY - 0.008 * S, zSeg);
        bodyPivot.add(rib);
        ribGeo.dispose();

        const sternGeo = makeRoundedBox(sl.rx * 1.38, 0.018 * S, 0.048 * S, 0.008 * S, { smoothness: 2.3 });
        const stern = makeMesh(`abdomen_sternite_${i + 1}`, sternGeo, matChitin);
        stern.position.set(0, sl.botY + 0.004 * S, zSeg);
        bodyPivot.add(stern);
        sternGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let k = 0; k < 2; k++) {
            const zSp = -0.02 * S - k * 0.11 * S;
            const pt = torsoSpec.evalSurfaceAt(zSp, sgn * (102 * Math.PI / 180), 0.002 * S);
            const pipGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
            const pip = makeMesh(`spiracle_glow_${tag}_${k + 1}`, pipGeo, matGlow, false);
            pip.position.set(pt[0], pt[1], pt[2]);
            bodyPivot.add(pip);
            pipGeo.dispose();
        }
    }

    const pronotumGeo = makeRoundedBox(L.bodyRx * 1.66, L.bodyRy * 1.28, 0.165 * S, 0.055 * S, { smoothness: 2.4, taper: 0.86, taperAnchor: 'bottom' });
    const pronotumMesh = markNamedPart(makeMesh('ladybug_pronotum', pronotumGeo, matChitin));
    pronotumMesh.position.set(0, 0.036 * S, L.pronotumZ);
    pronotumMesh.rotation.x = 0.18;
    bodyPivot.add(pronotumMesh);
    pronotumGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const patchGeo = makeRoundedBox(0.058 * S, 0.052 * S, 0.068 * S, 0.020 * S, { smoothness: 2.5 });
        const patch = makeMesh(`pronotum_patch_${tag}`, patchGeo, matCream);
        patch.position.set(sgn * (L.bodyRx * 0.56), 0.064 * S, L.pronotumZ + 0.026 * S);
        patch.rotation.set(0.18, sgn * 0.34, -sgn * 0.28);
        bodyPivot.add(patch);
        patchGeo.dispose();
    }

    const scutGeo = makeBeveledExtrude([[0, 0.032 * S], [0.034 * S, -0.026 * S], [-0.034 * S, -0.026 * S]], 0.024 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.008 * S });
    const scutMesh = makeMesh('ladybug_scutellum', scutGeo, matSpot);
    scutMesh.position.set(0, L.elytraHingeY + 0.012 * S, L.elytraHingeZ - 0.014 * S);
    bodyPivot.add(scutMesh);
    scutGeo.dispose();

    const buildElytronShellGeo = (sgn) => {
        const halfArc = (u) => Math.sin(u * Math.PI);
        const shellProfile = [
            [0.004 * S, 0.006 * S],
            [0.065 * S, 0.024 * S],
            [0.145 * S, 0.016 * S],
            [0.215 * S, -0.042 * S],
            [0.238 * S, -0.112 * S],
            [0.220 * S, -0.128 * S],
            [0.192 * S, -0.066 * S],
            [0.130 * S, -0.010 * S],
            [0.058 * S, 0.002 * S],
            [0.004 * S, -0.014 * S]
        ].map(([px, py]) => [sgn * px, py]);

        const path = [];
        const stations = [];
        const steps = 9;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const zLoc = -u * L.elytraLen;
            const archY = Math.sin(Math.pow(u, 0.78) * Math.PI) * 0.068 * S - u * 0.048 * S;
            const sW = 0.34 + 0.66 * Math.pow(halfArc(0.14 + u * 0.78), 0.62);
            const sH = 0.36 + 0.64 * Math.pow(halfArc(0.10 + u * 0.82), 0.58);
            path.push([0, archY, zLoc]);
            stations.push({ t: u, profile: shellProfile, scaleX: sW, scaleY: sH });
        }
        return makeLoftSurface(path, stations, {
            tubularSeg: 18, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
    };

    const spotCoords = [
        { u: 0.19, xFrac: 0.14, rMul: 0.72 },
        { u: 0.36, xFrac: 0.58, rMul: 1.05 },
        { u: 0.64, xFrac: 0.38, rMul: 1.00 },
        { u: 0.78, xFrac: 0.68, rMul: 0.82 }
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const elytraPivot = markNamedPart(mountPivotAtLocal(`elytra_${side}_pivot`, bodyPivot, [sgn * 0.018 * S, L.elytraHingeY, L.elytraHingeZ], {
            role: 'wing_cover_hinge', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-65, 5], y: sgn > 0 ? [0, 55] : [-55, 0], z: sgn > 0 ? [0, 40] : [-40, 0] }
        }));
        const openPitch = -elytraOpen * 0.72;
        const openYaw = sgn * elytraOpen * 0.58;
        const openRoll = sgn * elytraOpen * 0.38;
        const elytraOff = makeOffsetGroup(elytraPivot, `elytra_${side}_offset`, { rot: [openPitch, openYaw, openRoll] });

        const shellGeo = buildElytronShellGeo(sgn);
        const shellMesh = markNamedPart(makeMesh(`ladybug_elytron_${side}`, shellGeo, matShell));
        elytraOff.add(shellMesh);
        shellGeo.dispose();

        const rimPts = [];
        for (let i = 0; i <= 8; i++) {
            const u = i / 8;
            const sW = 0.34 + 0.66 * Math.pow(Math.sin((0.14 + u * 0.78) * Math.PI), 0.62);
            const sH = 0.36 + 0.64 * Math.pow(Math.sin((0.10 + u * 0.82) * Math.PI), 0.58);
            const archY = Math.sin(Math.pow(u, 0.78) * Math.PI) * 0.068 * S - u * 0.048 * S;
            rimPts.push([sgn * (0.228 * S * sW), archY - 0.118 * S * sH, -u * L.elytraLen]);
        }
        const rimGeo = makeTaperedTube(rimPts, [0.008 * S, 0.011 * S, 0.008 * S], 14, 6);
        elytraOff.add(makeMesh(`elytron_rim_${side}`, rimGeo, matSpot));
        rimGeo.dispose();

        for (let i = 0; i < spotCoords.length; i++) {
            const sc = spotCoords[i];
            const u = sc.u;
            const sW = 0.34 + 0.66 * Math.pow(Math.sin((0.14 + u * 0.78) * Math.PI), 0.62);
            const sH = 0.36 + 0.64 * Math.pow(Math.sin((0.10 + u * 0.82) * Math.PI), 0.58);
            const archY = Math.sin(Math.pow(u, 0.78) * Math.PI) * 0.068 * S - u * 0.048 * S;
            const px = sgn * (0.21 * S * sc.xFrac * sW);
            const dropFrac = sc.xFrac * sc.xFrac;
            const py = archY + (0.022 - 0.068 * dropFrac) * S * sH;
            const pz = -u * L.elytraLen;
            const rSp = L.rSpot * sc.rMul;
            const spotGeo = new THREE.SphereGeometry(rSp, 12, 8);
            spotGeo.scale(1.0, 0.42, 1.05);
            const spotMesh = makeMesh(`elytron_spot_${side}_${i + 1}`, spotGeo, matSpot);
            spotMesh.position.set(px, py, pz);
            spotMesh.rotation.set(-0.18 + u * 0.45, 0, -sgn * (sc.xFrac * 0.62));
            elytraOff.add(spotMesh);
            spotGeo.dispose();
        }

        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, [sgn * 0.032 * S, L.elytraHingeY - 0.026 * S, L.elytraHingeZ - 0.028 * S], {
            role: 'wing_flap', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: sgn > 0 ? [-15, 75] : [-75, 15], z: sgn > 0 ? [-30, 45] : [-45, 30] }
        }));
        const wingOpen = Math.max(0.0, elytraOpen);
        const wingYaw = sgn * (0.08 + wingOpen * 1.18);
        const wingLift = sgn * (wingOpen * 0.24);
        const wingScaleZ = 0.56 + wingOpen * 0.44;
        const wingOff = makeOffsetGroup(wingPivot, `wing_${side}_offset`, {
            rot: [-0.05 - wingOpen * 0.14, wingYaw, wingLift],
            pos: [0, 0, -0.01 * S]
        });

        const wingBladeGeo = makeBeveledExtrude([
            [0, 0],
            [sgn * 0.055 * S, -0.04 * S * wingScaleZ],
            [sgn * 0.105 * S, -0.18 * S * wingScaleZ],
            [sgn * 0.082 * S, -0.34 * S * wingScaleZ],
            [sgn * 0.018 * S, -0.38 * S * wingScaleZ],
            [0, -0.24 * S * wingScaleZ]
        ], 0.005 * S, 0.0015 * S, { axis: 'y', cornerRadius: 0.024 * S });
        const wingMesh = markNamedPart(makeMesh(`ladybug_hindwing_${side}`, wingBladeGeo, matWing, false));
        wingMesh.receiveShadow = false;
        wingOff.add(wingMesh);
        wingBladeGeo.dispose();

        const veinGeo = makeTaperedTube([
            [0, 0.002 * S, 0],
            [sgn * 0.068 * S, 0.003 * S, -0.14 * S * wingScaleZ],
            [sgn * 0.062 * S, 0.002 * S, -0.31 * S * wingScaleZ]
        ], [0.006 * S, 0.0045 * S, 0.0025 * S], 10, 5);
        wingOff.add(makeMesh(`wing_costal_vein_${side}`, veinGeo, matChitin, false));
        veinGeo.dispose();

        const veinSubGeo = makeTaperedTube([
            [sgn * 0.042 * S, 0.002 * S, -0.09 * S * wingScaleZ],
            [sgn * 0.022 * S, 0.001 * S, -0.28 * S * wingScaleZ]
        ], [0.004 * S, 0.002 * S], 6, 5);
        wingOff.add(makeMesh(`wing_radial_vein_${side}`, veinSubGeo, matChitin, false));
        veinSubGeo.dispose();
    }

    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, L.headY, L.headZ], {
        role: 'head_look', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.72,
        snoutH: L.headH * 0.62,
        snoutDrop: 0.018 * S
    };
    const headMesh = markNamedPart(makeMesh('ladybug_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChitin, trim: matCream, nostril: matSpot
    }, {
        archetypeRole: 'arthropod_insect',
        irisColor: glowHex,
        eyeRadius: 0.036 * S,
        hasArticulatedJaw: false
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [sgn * 0.046 * S, 0.042 * S, 0.095 * S], {
            role: 'antenna_sway', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-30, 30], y: [-25, 25], z: [-25, 25] }
        }));
        const asymLift = side === 'l' ? 0.14 : -0.04;
        const antOff = makeOffsetGroup(antPivot, `antenna_${side}_offset`, { rot: [-0.22 - asymLift, sgn * 0.24, sgn * 0.12] });
        const antGeo = makeTaperedTube([
            [0, 0, -0.012 * S],
            [sgn * 0.026 * S, 0.048 * S, 0.042 * S],
            [sgn * 0.058 * S, 0.072 * S, 0.088 * S],
            [sgn * 0.078 * S, 0.056 * S, 0.118 * S]
        ], [L.rAnt * 1.15, L.rAnt * 0.85, L.rAnt * 0.95, L.rAnt * 1.35], 10, 6);
        antOff.add(makeMesh(`ladybug_antenna_${side}`, antGeo, matChitin));
        antGeo.dispose();

        const clubGeo = new THREE.SphereGeometry(L.rAnt * 1.75, 10, 8);
        clubGeo.scale(1.0, 0.85, 1.25);
        const club = makeMesh(`antenna_club_${side}`, clubGeo, matGlow, false);
        club.position.set(sgn * 0.082 * S, 0.052 * S, 0.124 * S);
        antOff.add(club);
        clubGeo.dispose();
    }

    const legRows = [
        { idx: 1, z: L.legFrontZ, yaw: 34, reachX: 0.27 * S, kneeLift: 0.032 * S, zSpread: 0.065 * S },
        { idx: 2, z: L.legMidZ, yaw: 4, reachX: 0.30 * S, kneeLift: 0.036 * S, zSpread: 0.0 },
        { idx: 3, z: L.legRearZ, yaw: -32, reachX: 0.28 * S, kneeLift: 0.034 * S, zSpread: -0.075 * S }
    ];

    let frontLegLen = 0;
    let rearLegLen = 0;
    let sumLegLen = 0;

    for (const row of legRows) {
        const sl = torsoSpec.evalAtZ(row.z);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prefix = `leg_${side}${row.idx}`;
            const coxaX = sgn * (sl.rx * 0.72);
            const coxaY = sl.botY + 0.036 * S;
            const kneeX = sgn * (sl.rx * 0.72 + row.reachX * 0.56);
            const kneeY = coxaY + row.kneeLift;
            const footX = sgn * (sl.rx * 0.72 + row.reachX);
            const footY = -L.hipY + L.rFoot * 0.52;

            const leg = buildMechanicalLeg(prefix, bodyPivot, {
                coxaPos: [coxaX, coxaY, row.z],
                kneePos: [kneeX, kneeY, row.z + row.zSpread * 0.55],
                footPos: [footX, footY, row.z + row.zSpread],
                yawDeg: sgn * row.yaw,
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaLimitsDeg: { y: [-24, 24] },
                femurLimitsDeg: { x: [-35, 35], z: [-28, 28] },
                kneeLimitsDeg: { x: [-40, 45], z: [-35, 35] }
            });

            const coxaGeo = new THREE.SphereGeometry(L.rCoxa, 10, 8);
            leg.coxaPivot.add(makeMesh(`${prefix}_coxa_ball`, coxaGeo, matChitin));
            coxaGeo.dispose();

            makeStrutBetween(`${prefix}_femur`, [0, 0, 0], leg.femurEndLocal, [L.rFemur * 1.15, L.rFemur * 0.92], matChitin, { embed: 0.010 * S, radialSeg: 8, parent: leg.femurHost });

            const kneeGeo = new THREE.SphereGeometry(L.rFemur * 1.12, 10, 8);
            leg.kneePivot.add(makeMesh(`${prefix}_knee_ball`, kneeGeo, matSpot));
            kneeGeo.dispose();

            makeStrutBetween(`${prefix}_tibia`, [0, 0, 0], leg.footEndLocal, [L.rTibia * 1.05, L.rTibia * 0.78], matChitin, { embed: 0.010 * S, radialSeg: 8, parent: leg.kneePivot });

            const footGeo = makeRoundedBox(L.rFoot * 1.85, L.rFoot * 1.04, L.rFoot * 2.15, L.rFoot * 0.42, { smoothness: 2.4 });
            const footMesh = makeMesh(`${prefix}_tarsus_pad`, footGeo, matSpot);
            footMesh.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);
            leg.kneePivot.add(footMesh);
            footGeo.dispose();

            if (side === 'l') {
                sumLegLen += leg.legLength;
                if (row.idx === 1) frontLegLen = leg.legLength;
                if (row.idx === 3) rearLegLen = leg.legLength;
            }
        }
    }

    if (hasDewdropAccessory) {
        const accHost = bodyPivot;
        const leafBase = [-0.095 * S, 0.132 * S, L.pronotumZ + 0.015 * S];
        const stemGeo = makeTaperedTube([
            [leafBase[0], leafBase[1] - 0.018 * S, leafBase[2]],
            [leafBase[0] - 0.018 * S, leafBase[1] + 0.022 * S, leafBase[2] + 0.012 * S],
            [leafBase[0] - 0.036 * S, leafBase[1] + 0.044 * S, leafBase[2] + 0.020 * S]
        ], [0.008 * S, 0.006 * S, 0.005 * S], 8, 6);
        accHost.add(makeMesh('clover_stem', stemGeo, matLeaf));
        stemGeo.dispose();

        const cloverAngles = [-0.65, 0.35, 1.45];
        for (let i = 0; i < 3; i++) {
            const lfGeo = makeBeveledExtrude([
                [0, 0],
                [0.022 * S, 0.018 * S],
                [0.018 * S, 0.044 * S],
                [0, 0.036 * S],
                [-0.018 * S, 0.044 * S],
                [-0.022 * S, 0.018 * S]
            ], 0.009 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.007 * S });
            const lf = makeMesh(`clover_leaf_${i + 1}`, lfGeo, matLeaf);
            lf.position.set(leafBase[0] - 0.036 * S, leafBase[1] + 0.042 * S, leafBase[2] + 0.020 * S);
            lf.rotation.set(0.22 + (rand() - 0.5) * 0.10, cloverAngles[i], -0.18 + (rand() - 0.5) * 0.10);
            accHost.add(lf);
            lfGeo.dispose();
        }

        const dewProfile = [
            [0, 0],
            [L.rDew * 0.85, L.rDew * 0.18],
            [L.rDew, L.rDew * 0.58],
            [L.rDew * 0.72, L.rDew * 1.05],
            [L.rDew * 0.28, L.rDew * 1.48],
            [0, L.rDew * 1.72]
        ];
        const dewGeo = makeLatheProfile(dewProfile, 14);
        const dewMesh = markNamedPart(makeMesh('morning_dewdrop', dewGeo, matDew, false));
        dewMesh.position.set(leafBase[0] - 0.028 * S, leafBase[1] + 0.044 * S, leafBase[2] + 0.026 * S);
        dewMesh.rotation.set(0.14, 0, 0.16);
        accHost.add(dewMesh);
        dewGeo.dispose();

        const dewCoreGeo = new THREE.SphereGeometry(L.rDew * 0.42, 10, 8);
        const dewCore = makeMesh('morning_dewdrop_core', dewCoreGeo, matGlow, false);
        dewCore.position.set(leafBase[0] - 0.031 * S, leafBase[1] + 0.064 * S, leafBase[2] + 0.029 * S);
        accHost.add(dewCore);
        dewCoreGeo.dispose();

        const charmGeo = makeLatheProfile([
            [0, -0.010 * S], [0.024 * S, -0.010 * S], [0.026 * S, 0], [0.024 * S, 0.010 * S], [0, 0.010 * S]
        ], 12);
        const charm = makeMesh('explorer_brass_charm', charmGeo, matBrass);
        charm.position.set(0.115 * S, 0.108 * S, L.pronotumZ + 0.022 * S);
        charm.rotation.set(0.32, 0.28, -0.52);
        accHost.add(charm);
        charmGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.headH * 0.52, 0.03 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.02 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, L.elytraHingeY + 0.072 * S, -0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(torsoMesh, { name: 'col_ladybug_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_ladybug_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    const avgLegLen = sumLegLen / 3;
    const axleSpan = L.legFrontZ - L.legRearZ;

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: ({ alignShiftY }) => ({
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number((L.hipY + alignShiftY).toFixed(4)),
            axleSpan: Number(axleSpan.toFixed(4)),
            stridePhaseCount: 3
        })
    });
}