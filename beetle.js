// Asset: beetle | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Emerald Rhinoceros Beetle — vinyl_chibi hexapod arthropod with articulated elytra, hindwings, and modular horn/mandible variants.
export const meta = {
    id: 'beetle',
    name: 'Emerald Rhinoceros Beetle',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['creature', 'insect', 'wing_open'],
    sceneTags: ['insect', 'beetle', 'rhinoceros_beetle', 'micro', 'vinyl_chibi', 'nature'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_scarab', options: ['emerald_scarab', 'crimson_kabuto', 'obsidian_atlas'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.38, max: 0.52, step: 0.02 },
        hornStyle: { type: 'select', group: 'structure', default: 'rhinoceros', options: ['rhinoceros', 'stag', 'smooth'] },
        elytraOpen: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Rhinoceros', values: { colorway: 'emerald_scarab', accentColor: '', bodyLength: 0.44, hornStyle: 'rhinoceros', elytraOpen: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Scarab', values: { colorway: 'emerald_scarab', accentColor: '', bodyLength: 0.38, hornStyle: 'smooth', elytraOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Kabuto', values: { colorway: 'crimson_kabuto', accentColor: '#FF9E2C', bodyLength: 0.52, hornStyle: 'rhinoceros', elytraOpen: 0.35, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Flight', values: { colorway: 'obsidian_atlas', accentColor: '#00E5FF', bodyLength: 0.46, hornStyle: 'rhinoceros', elytraOpen: 0.65, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Stag', values: { colorway: 'crimson_kabuto', accentColor: '', bodyLength: 0.44, hornStyle: 'stag', elytraOpen: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['forest_mantis', 'glowing_firefly', 'mossy_tree_stump', 'dewdrop_mushroom'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeLoftSurface,
        buildMechanicalLeg, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_scarab', 'crimson_kabuto', 'obsidian_atlas'], 'emerald_scarab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.38, 0.52, 0.44);
    const hornStyle = pick(options.hornStyle, ['rhinoceros', 'stag', 'smooth'], 'rhinoceros');
    const elytraOpen = clamp(options.elytraOpen, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornStyle, elytraOpen, nightMode, scale: S });

    const PALETTES = {
        emerald_scarab: {
            carapace: '#1E8A63', pronotum: '#156A4E', dark: '#242A2F', belly: '#6E5A44',
            horn: '#2A2320', brass: '#D9A84E', wing: '#E8B85C', glow: '#38F2B0'
        },
        crimson_kabuto: {
            carapace: '#8E2430', pronotum: '#6B1823', dark: '#262124', belly: '#755645',
            horn: '#2E1E1D', brass: '#E2B456', wing: '#F2A950', glow: '#FF9E2C'
        },
        obsidian_atlas: {
            carapace: '#29406E', pronotum: '#1C2B4D', dark: '#1D212B', belly: '#565C6B',
            horn: '#1B1F2A', brass: '#C89B54', wing: '#7ACCE8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_scarab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const torsoLenVal = bodyLength * S;
    const halfLVal = torsoLenVal * 0.5;
    const L = strictLayout({
        S,
        torsoLen: torsoLenVal,
        halfL: halfLVal,
        chestRx: 0.128 * S,
        chestRy: 0.088 * S,
        hipY: 0.142 * S,
        headLen: 0.128 * S,
        craniumW: 0.132 * S,
        craniumH: 0.092 * S,
        scutellumZ: halfLVal * 0.16,
        elytraLen: halfLVal * 1.16,
        frontZ: halfLVal * 0.46,
        midZ: -halfLVal * 0.02,
        rearZ: -halfLVal * 0.50
    });

    const matCarapace = makeMat('mat_beetle_carapace', 'primary_surface', {
        color: pal.carapace, roughness: 0.22, metalness: 0.36, hdrMetalness: 0.68,
        clearcoat: 0.85, clearcoatRoughness: 0.14, microKind: 'scales', aoMode: 'cool'
    });
    const matPronotum = makeMat('mat_beetle_pronotum', 'primary_surface', {
        color: pal.pronotum, roughness: 0.28, metalness: 0.32, hdrMetalness: 0.62,
        clearcoat: 0.65, clearcoatRoughness: 0.18, microKind: 'scales', aoMode: 'cool'
    });
    const matChitinDark = makeMat('mat_beetle_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.56, metalness: 0.12, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_beetle_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matHorn = makeMat('mat_beetle_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.34, metalness: 0.16, microKind: 'horn_bone'
    });
    const matBrass = makeMat('mat_beetle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matEye = makeMat('mat_beetle_eye', 'glass_clear', {
        color: '#151820', roughness: 0.08, metalness: 0.18
    });
    const matCatchlight = makeMat('mat_beetle_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matWing = makeMat('mat_beetle_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.16, metalness: 0.10,
        transparent: true, opacity: 0.60, depthWrite: false, side: THREE.DoubleSide
    });
    const matGlow = makeMat('mat_beetle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_beetle_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.42;
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.62);
        ctx.lineTo(cx + rad * 0.44, cy);
        ctx.lineTo(cx, cy + rad * 0.62);
        ctx.lineTo(cx - rad * 0.44, cy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.025;
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_scarab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beetle_carapace) matByName.mat_beetle_carapace.color.set(p.carapace);
        if (matByName.mat_beetle_pronotum) matByName.mat_beetle_pronotum.color.set(p.pronotum);
        if (matByName.mat_beetle_dark) matByName.mat_beetle_dark.color.set(p.dark);
        if (matByName.mat_beetle_belly) matByName.mat_beetle_belly.color.set(p.belly);
        if (matByName.mat_beetle_horn) matByName.mat_beetle_horn.color.set(p.horn);
        if (matByName.mat_beetle_brass) matByName.mat_beetle_brass.color.set(p.brass);
        if (matByName.mat_beetle_wing) matByName.mat_beetle_wing.color.set(p.wing);
        if (matByName.mat_beetle_glow) {
            matByName.mat_beetle_glow.color.set(g);
            setDayEmissive(matByName.mat_beetle_glow, g, 0.18);
            setNightEmissive(matByName.mat_beetle_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-25, 25], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 0.90, 0.016 * S, {
        dorsalRidge: 0.008 * S, sternalKeel: 0, bellyFlat: 0.16
    });
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.72);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.76);

    const abdomenMesh = markNamedPart(makeMesh('beetle_abdomen', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 14 }), matChitinDark));
    bodyPivot.add(abdomenMesh);

    const sterniteGeo = makeCurvedPatch(sMid.rx * 1.42, L.torsoLen * 0.16, 0.009 * S, 1 / (sMid.rx * 1.04), 0, { segX: 6, segY: 3, oval: 0.55 });
    for (let i = 0; i < 4; i++) {
        const zSt = -L.halfL * 0.62 + i * (L.torsoLen * 0.21);
        const sSt = torsoSpec.evalAtZ(zSt);
        const plate = makeMesh(`beetle_sternite_${i + 1}`, sterniteGeo, matBelly);
        plate.rotation.x = Math.PI * 0.5;
        plate.position.set(0, sSt.botY + 0.002 * S, zSt);
        plate.scale.set(sSt.rx / sMid.rx, 1, 1);
        bodyPivot.add(plate);
    }
    sterniteGeo.dispose();

    const pygidiumGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.92 });
    const pygidium = makeMesh('beetle_pygidium', pygidiumGeo, matPronotum);
    pygidium.position.set(0, sRear.cy - 0.012 * S, -L.halfL * 0.92);
    bodyPivot.add(pygidium);
    pygidiumGeo.dispose();

    const dorsalVentGeo = makeRoundedBox(0.052 * S, 0.012 * S, 0.020 * S, 0.004 * S, 2, 2.2);
    for (let i = 0; i < 3; i++) {
        const zV = -L.halfL * 0.14 - i * (L.halfL * 0.24);
        const sV = torsoSpec.evalAtZ(zV);
        const vent = makeMesh(`beetle_tergite_vent_${i + 1}`, dorsalVentGeo, matGlow, false);
        vent.position.set(0, sV.topY - 0.002 * S, zV);
        bodyPivot.add(vent);
    }
    dorsalVentGeo.dispose();

    const pronotumPath = [
        [0, sFront.cy + 0.010 * S, L.scutellumZ - 0.012 * S],
        [0, sFront.cy + 0.028 * S, L.halfL * 0.48],
        [0, sFront.cy + 0.014 * S, L.halfL * 0.80],
        [0, sFront.cy - 0.010 * S, L.halfL * 0.94]
    ];
    const pronotumGeo = makeLoftSurface(pronotumPath, [
        { t: 0.0, profile: 'd_trim', scaleX: L.chestRy * 0.96, scaleY: L.chestRx * 1.06 },
        { t: 0.42, profile: 'd_trim', scaleX: L.chestRy * 1.12, scaleY: L.chestRx * 1.08 },
        { t: 0.82, profile: 'd_trim', scaleX: L.chestRy * 0.84, scaleY: L.chestRx * 0.86 },
        { t: 1.0, profile: 'd_trim', scaleX: L.chestRy * 0.48, scaleY: L.chestRx * 0.56 }
    ], { tubularSeg: 12, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true });
    const pronotumMesh = markNamedPart(makeMesh('beetle_pronotum', pronotumGeo, matPronotum));
    bodyPivot.add(pronotumMesh);
    pronotumGeo.dispose();

    mountSurfaceDecal('beetle_pronotum_crest', pronotumMesh, matCrestDecal, [0.072 * S, 0.072 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.012 * S], conformToSurface: 'auto'
    });

    const collarPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = -Math.PI * 0.46 + (i / 10) * Math.PI * 0.92;
        collarPts.push([Math.sin(a) * L.chestRx * 1.05, sFront.cy + 0.016 * S + Math.cos(a) * L.chestRy * 0.98, L.scutellumZ - 0.006 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.011 * S, 14, 8, { profile: 'd_trim' });
    bodyPivot.add(makeMesh('beetle_pronotum_trim', collarGeo, matBrass));
    collarGeo.dispose();

    const asymStudGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.25 });
    const asymStud = makeMesh('beetle_shoulder_emblem_l', asymStudGeo, matBrass);
    asymStud.position.set(L.chestRx * 0.82, sFront.cy + 0.046 * S, L.halfL * 0.52);
    asymStud.rotation.set(0.18, 0.35, -0.58);
    bodyPivot.add(asymStud);
    asymStudGeo.dispose();

    const scutellumGeo = makeBeveledExtrude(
        [[-0.028 * S, 0.016 * S], [0.028 * S, 0.016 * S], [0, -0.036 * S]],
        0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S }
    );
    const scutellum = makeMesh('beetle_scutellum', scutellumGeo, matBrass);
    scutellum.position.set(0, sMid.topY + 0.014 * S, L.scutellumZ - 0.018 * S);
    bodyPivot.add(scutellum);
    scutellumGeo.dispose();

    const elytraOpenRad = elytraOpen * 0.92;
    const elytraFlareY = elytraOpen * 0.56;
    const elytraLiftZ = elytraOpen * 0.42;

    const wingShapePts = [
        [0, 0],
        [0.018 * S, -0.055 * S],
        [0.046 * S, -0.155 * S],
        [0.068 * S, -0.255 * S],
        [0.052 * S, -0.295 * S],
        [0.016 * S, -0.245 * S],
        [-0.006 * S, -0.115 * S]
    ];
    const wingGeoBase = makeBeveledExtrude(wingShapePts, 0.004 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.012 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const elytraPivot = markNamedPart(mountPivotAtLocal(`elytra_${side}_pivot`, bodyPivot, [sgn * 0.012 * S, sMid.topY + 0.010 * S, L.scutellumZ - 0.012 * S], {
            role: 'wing_case', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-65, 5], y: side === 'l' ? [-5, 45] : [-45, 5], z: side === 'l' ? [-5, 35] : [-35, 5] }
        }));
        const elytraOff = makeOffsetGroup(elytraPivot, `elytra_${side}_offset`, {
            rot: [-elytraOpenRad, sgn * elytraFlareY, sgn * elytraLiftZ],
            pos: [0, 0, 0]
        });

        const ePath = [
            [sgn * 0.042 * S, -0.014 * S, -0.006 * S],
            [sgn * (L.chestRx * 0.56), -0.004 * S, -L.elytraLen * 0.36],
            [sgn * (L.chestRx * 0.52), -0.022 * S, -L.elytraLen * 0.74],
            [sgn * 0.022 * S, -0.072 * S, -L.elytraLen * 1.02]
        ];
        const eGeo = makeLoftSurface(ePath, [
            { t: 0.0, profile: 'd_trim', scaleX: 0.032 * S, scaleY: L.chestRx * 0.52 },
            { t: 0.36, profile: 'd_trim', scaleX: 0.046 * S, scaleY: L.chestRx * 0.62 },
            { t: 0.74, profile: 'd_trim', scaleX: 0.038 * S, scaleY: L.chestRx * 0.54 },
            { t: 1.0, profile: 'd_trim', scaleX: 0.016 * S, scaleY: L.chestRx * 0.24 }
        ], { tubularSeg: 12, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true });
        const eMesh = markNamedPart(makeMesh(`beetle_elytron_${side}`, eGeo, matCarapace));
        elytraOff.add(eMesh);
        eGeo.dispose();

        const rimPts = [
            [sgn * (L.chestRx * 0.96), -0.022 * S, -0.012 * S],
            [sgn * (L.chestRx * 1.06), -0.018 * S, -L.elytraLen * 0.42],
            [sgn * (L.chestRx * 0.88), -0.036 * S, -L.elytraLen * 0.78],
            [sgn * 0.024 * S, -0.074 * S, -L.elytraLen * 1.00]
        ];
        const rimGeo = makeTaperedTube(rimPts, [0.008 * S, 0.009 * S, 0.007 * S, 0.005 * S], 12, 6);
        elytraOff.add(makeMesh(`beetle_elytron_rim_${side}`, rimGeo, matBrass));
        rimGeo.dispose();

        const gemGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 0.95, scaleY: 0.48, scaleZ: 1.45 });
        const gem = makeMesh(`beetle_elytron_glow_${side}`, gemGeo, matGlow, false);
        gem.position.set(sgn * (L.chestRx * 0.46), 0.024 * S, -L.elytraLen * 0.52);
        gem.rotation.set(-0.22, 0, -sgn * 0.32);
        elytraOff.add(gem);
        gemGeo.dispose();

        const wingPivot = mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, [sgn * 0.024 * S, sMid.topY + 0.002 * S, L.scutellumZ - 0.024 * S], {
            role: 'hindwing_fold', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-30, 15], y: side === 'l' ? [-10, 85] : [-85, 10], z: side === 'l' ? [-10, 35] : [-35, 10] }
        });
        const wingYaw = sgn * (0.08 + elytraOpen * 1.18);
        const wingRoll = sgn * (elytraOpen * 0.24);
        const wingScaleZ = 0.68 + elytraOpen * 0.36;
        const wingOff = makeOffsetGroup(wingPivot, `wing_${side}_offset`, {
            rot: [-elytraOpen * 0.14, wingYaw, wingRoll],
            pos: [0, 0, 0]
        });
        const wingMesh = makeMesh(`beetle_hindwing_${side}`, wingGeoBase, matWing, false);
        wingMesh.scale.set(sgn, 1, wingScaleZ);
        wingMesh.userData.aoOccluder = false;
        wingOff.add(wingMesh);

        const veinGeo = makeTaperedTube([[0, 0.003 * S, 0], [sgn * 0.038 * S, 0.004 * S, -0.14 * S * wingScaleZ], [sgn * 0.056 * S, 0.002 * S, -0.26 * S * wingScaleZ]], [0.004 * S, 0.003 * S, 0.0015 * S], 8, 5);
        wingOff.add(makeMesh(`beetle_wing_vein_${side}`, veinGeo, matChitinDark, false));
        veinGeo.dispose();
    }
    wingGeoBase.dispose();

    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, sFront.cy - 0.008 * S, L.halfL * 0.86], {
        role: 'head_look', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 24], y: [-35, 35], z: [-18, 18] }
    }));
    const headGeo = makeCreatureHeadLoft({
        headProfile: 'arthropod_insect', headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: L.craniumW * 0.64, snoutH: L.craniumH * 0.56, snoutDrop: 0.012 * S
    });
    const headMesh = markNamedPart(makeMesh('beetle_head', headGeo, matPronotum));
    headPivot.add(headMesh);
    headGeo.dispose();

    const rEye = 0.023 * S;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.88, 1.02, 0.82);
    const clBigGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(rEye * 0.13, 6, 6);
    const browGeo = makeRoundedBox(0.026 * S, 0.010 * S, 0.036 * S, 0.004 * S, 2, 2.2);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`beetle_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`beetle_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-sgn * rEye * 0.22, rEye * 0.28, rEye * 0.64);
        const clB = makeMesh(`beetle_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(sgn * rEye * 0.18, -rEye * 0.18, rEye * 0.66);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 50, elevationDeg: 4, normalOffset: -rEye * 0.22 });

        const brow = makeMesh(`beetle_brow_${side}`, browGeo, matChitinDark);
        snapToSurface(brow, headMesh, { parent: headPivot, azimuthDeg: sgn * 48, elevationDeg: 24, normalOffset: 0.002 * S });
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose(); browGeo.dispose();

    const lamellaGeo = makeRoundedBox(0.024 * S, 0.006 * S, 0.010 * S, 0.0025 * S, 2, 2.1);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPivot = mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [sgn * 0.044 * S, -0.008 * S, L.headLen * 0.56], {
            role: 'antenna_sway', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-30, 30], z: [-20, 20] }
        });
        const asymPitch = side === 'l' ? -0.14 : 0.04;
        const antOff = makeOffsetGroup(antPivot, `antenna_${side}_offset`, { rot: [asymPitch, 0, 0], pos: [0, 0, 0] });
        const scapePts = [
            [0, 0, 0],
            [sgn * 0.032 * S, 0.010 * S, 0.026 * S],
            [sgn * 0.056 * S, 0.014 * S, 0.048 * S]
        ];
        const scapeGeo = makeTaperedTube(scapePts, [0.006 * S, 0.0045 * S, 0.004 * S], 8, 6);
        antOff.add(makeMesh(`beetle_antenna_scape_${side}`, scapeGeo, matChitinDark));
        scapeGeo.dispose();

        for (let k = 0; k < 3; k++) {
            const fan = makeMesh(`beetle_antenna_fan_${side}_${k + 1}`, lamellaGeo, matBrass);
            fan.position.set(sgn * (0.064 * S + k * 0.005 * S), 0.014 * S + (k - 1) * 0.007 * S, 0.054 * S + k * 0.006 * S);
            fan.rotation.set(0.15 * (k - 1), sgn * (0.45 + k * 0.14), sgn * 0.18 * (k - 1));
            antOff.add(fan);
        }
    }
    lamellaGeo.dispose();

    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.022 * S, L.headLen * 0.52], {
        role: 'jaw_chomp', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 28] }
    }));
    const palpGeo = makeTaperedTube([[0, 0, 0], [0, -0.008 * S, 0.028 * S], [0, -0.002 * S, 0.042 * S]], [0.008 * S, 0.006 * S, 0.004 * S], 8, 6);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const palp = makeMesh(`beetle_palp_${side}`, palpGeo, matChitinDark);
        palp.position.set(sgn * 0.020 * S, 0, 0.006 * S);
        palp.rotation.y = -sgn * 0.22;
        jawPivot.add(palp);
    }
    palpGeo.dispose();

    if (hornStyle === 'rhinoceros') {
        const hornPts = [
            [0, 0.012 * S, L.headLen * 0.42],
            [0, 0.018 * S, L.headLen * 0.96],
            [0, 0.056 * S, L.headLen * 1.48],
            [0, 0.128 * S, L.headLen * 1.78],
            [0, 0.172 * S, L.headLen * 1.66]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.028 * S, 0.022 * S, 0.017 * S, 0.013 * S, 0.009 * S], 14, 10, { profile: 'd_trim' });
        headPivot.add(markNamedPart(makeMesh('beetle_rhino_horn', hornGeo, matHorn)));
        hornGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prongPts = [
                [0, 0.162 * S, L.headLen * 1.68],
                [sgn * 0.022 * S, 0.184 * S, L.headLen * 1.64],
                [sgn * 0.036 * S, 0.198 * S, L.headLen * 1.56]
            ];
            const prongGeo = makeTaperedTube(prongPts, [0.010 * S, 0.007 * S, 0.003 * S], 8, 6);
            headPivot.add(makeMesh(`beetle_horn_prong_${side}`, prongGeo, matHorn));
            prongGeo.dispose();
        }

        const pHornPts = [
            [0, sFront.cy + L.chestRy * 0.88, L.halfL * 0.56],
            [0, sFront.cy + L.chestRy * 1.18, L.halfL * 0.92],
            [0, sFront.cy + L.chestRy * 1.06, L.halfL * 1.24]
        ];
        const pHornGeo = makeTaperedTube(pHornPts, [0.024 * S, 0.016 * S, 0.007 * S], 10, 8);
        bodyPivot.add(makeMesh('beetle_pronotum_horn', pHornGeo, matHorn));
        pHornGeo.dispose();
    } else if (hornStyle === 'stag') {
        const toothGeo = makeBeveledExtrude([[0, -0.007 * S], [0, 0.007 * S], [0.022 * S, 0]], 0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.002 * S });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mandPts = [
                [sgn * 0.032 * S, 0.004 * S, L.headLen * 0.54],
                [sgn * 0.088 * S, 0.018 * S, L.headLen * 1.14],
                [sgn * 0.096 * S, 0.034 * S, L.headLen * 1.68],
                [sgn * 0.044 * S, 0.042 * S, L.headLen * 2.02]
            ];
            const mandGeo = makeTaperedTube(mandPts, [0.020 * S, 0.015 * S, 0.012 * S, 0.006 * S], 14, 8, { profile: 'd_trim' });
            headPivot.add(markNamedPart(makeMesh(`beetle_stag_mandible_${side}`, mandGeo, matHorn)));
            mandGeo.dispose();

            for (let t = 0; t < 2; t++) {
                const tooth = makeMesh(`beetle_stag_tooth_${side}_${t + 1}`, toothGeo, matHorn);
                tooth.position.set(sgn * (0.082 * S - t * 0.012 * S), 0.022 * S + t * 0.012 * S, L.headLen * (1.28 + t * 0.36));
                tooth.rotation.y = sgn > 0 ? Math.PI : 0;
                headPivot.add(tooth);
            }
        }
        toothGeo.dispose();
    } else {
        const crestGeo = makeBeveledExtrude(
            [[-0.036 * S, 0], [0.036 * S, 0], [0.024 * S, 0.028 * S], [-0.024 * S, 0.028 * S]],
            0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S }
        );
        const crest = makeMesh('beetle_scarab_crest', crestGeo, matBrass);
        crest.position.set(0, 0.022 * S, L.headLen * 0.52);
        crest.rotation.x = 0.25;
        headPivot.add(crest);
        crestGeo.dispose();
    }

    const rCoxa = 0.021 * S;
    const rKnee = 0.016 * S;
    const coxaBallGeo = makeSmoothBlob(rCoxa, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.05 });
    const kneeCapGeo = makeSmoothBlob(rKnee, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });
    const tarsusPadGeo = makeRoundedBox(0.028 * S, 0.016 * S, 0.036 * S, 0.006 * S, 2, 2.2);
    const clawGeo = makeTaperedTube([[0, 0, 0], [0, -0.004 * S, 0.016 * S], [0, -0.010 * S, 0.024 * S]], [0.005 * S, 0.0035 * S, 0.0015 * S], 6, 5);
    const spurGeo = makeTaperedTube([[0, 0, 0], [0, -0.006 * S, 0.014 * S]], [0.005 * S, 0.0018 * S], 4, 5);

    const legSpecs = [
        { idx: 1, z: L.frontZ, yawBase: 36, kneeOut: 0.088 * S, footOut: 0.145 * S, kneeZ: 0.068 * S, footZ: 0.118 * S },
        { idx: 2, z: L.midZ, yawBase: 4, kneeOut: 0.098 * S, footOut: 0.158 * S, kneeZ: -0.006 * S, footZ: -0.010 * S },
        { idx: 3, z: L.rearZ, yawBase: -34, kneeOut: 0.092 * S, footOut: 0.152 * S, kneeZ: -0.074 * S, footZ: -0.128 * S }
    ];

    let frontLegLen = 0.16 * S;
    let rearLegLen = 0.16 * S;

    for (const cfg of legSpecs) {
        const sLeg = torsoSpec.evalAtZ(cfg.z);
        const coxaY = sLeg.cy - sLeg.ry * 0.34;
        const kneeY = sLeg.cy + 0.028 * S;
        const footY = -L.hipY + 0.010 * S;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prefix = `leg_${side}${cfg.idx}`;
            const leg = buildMechanicalLeg(prefix, bodyPivot, {
                coxaPos: [sgn * sLeg.rx * 0.72, coxaY, cfg.z],
                kneePos: [sgn * (sLeg.rx + cfg.kneeOut), kneeY, cfg.z + cfg.kneeZ],
                footPos: [sgn * (sLeg.rx + cfg.footOut), footY, cfg.z + cfg.footZ],
                yawDeg: sgn * cfg.yawBase,
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaLimitsDeg: { y: [-24, 24] },
                femurLimitsDeg: { z: [-32, 32] },
                kneeLimitsDeg: { z: [-45, 45] }
            });

            if (cfg.idx === 1 && side === 'l') frontLegLen = leg.legLength;
            if (cfg.idx === 3 && side === 'l') rearLegLen = leg.legLength;

            leg.femurHost.add(makeMesh(`${prefix}_coxa_ball`, coxaBallGeo, matChitinDark));
            makeStrutBetween(`${prefix}_femur`, [0, 0, 0], leg.femurEndLocal, [0.017 * S, 0.014 * S], matPronotum, {
                embed: 0.010 * S, radialSeg: 8, parent: leg.femurHost
            });

            leg.kneePivot.add(makeMesh(`${prefix}_knee_cap`, kneeCapGeo, matBrass));
            makeStrutBetween(`${prefix}_tibia`, [0, 0, 0], leg.footEndLocal, [0.013 * S, 0.009 * S], matChitinDark, {
                embed: 0.008 * S, radialSeg: 8, parent: leg.kneePivot
            });

            const spur = makeMesh(`${prefix}_spur`, spurGeo, matHorn);
            spur.position.set(leg.footEndLocal[0] * 0.52, leg.footEndLocal[1] * 0.52, leg.footEndLocal[2] * 0.52);
            spur.rotation.y = sgn * 0.85;
            leg.kneePivot.add(spur);

            const footPad = makeMesh(`${prefix}_tarsus`, tarsusPadGeo, matChitinDark);
            footPad.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);
            leg.kneePivot.add(footPad);

            for (const cSgn of [-1, 1]) {
                const claw = makeMesh(`${prefix}_claw_${cSgn > 0 ? 'a' : 'b'}`, clawGeo, matHorn);
                claw.position.set(leg.footEndLocal[0] + cSgn * 0.008 * S, leg.footEndLocal[1] - 0.002 * S, leg.footEndLocal[2] + 0.012 * S);
                claw.rotation.y = cSgn * 0.28;
                leg.kneePivot.add(claw);
            }
        }
    }
    coxaBallGeo.dispose(); kneeCapGeo.dispose(); tarsusPadGeo.dispose(); clawGeo.dispose(); spurGeo.dispose();

    addSocket('head_top', headPivot, [0, L.craniumH * 0.54, L.headLen * 0.16], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.006 * S, 0.042 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.048 * S, L.scutellumZ - 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(abdomenMesh, { name: 'col_beetle_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.02 * S });
    addAutoCollider(headMesh, { name: 'col_beetle_head', type: 'sphere', parentNode: headPivot, layer: 'creature', pad: 0.015 * S });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            stridePhaseCount: 2
        }
    });
}