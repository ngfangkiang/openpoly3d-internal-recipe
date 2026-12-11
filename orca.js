// Asset: orca | Pack: underwater | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Apex Cetacean (Orca) with Horizontal Caudal Flukes & Asymmetric Explorer Harness
// Rig: aquatic_flyer (center / locked) · +Z Forward · 4-View Polished

export const meta = {
    id: 'orca',
    name: 'Orca',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'apex_cetacean', 'arctic_mount'],
    sceneTags: ['aquatic', 'orca', 'whale', 'cetacean', 'underwater', 'arctic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_orca', options: ['classic_orca', 'arctic_frost', 'deep_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.42, min: 1.18, max: 1.68, step: 0.10 },
        finSpan: { type: 'number', group: 'proportion', default: 0.50, min: 0.36, max: 0.64, step: 0.04 },
        hasExplorerHarness: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Orca Explorer', values: { colorway: 'classic_orca', accentColor: '', bodyLength: 1.42, finSpan: 0.50, hasExplorerHarness: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Arctic Calf', values: { colorway: 'arctic_frost', accentColor: '', bodyLength: 1.18, finSpan: 0.36, hasExplorerHarness: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sovereign Bull Orca', values: { colorway: 'deep_obsidian', accentColor: '', bodyLength: 1.68, finSpan: 0.64, hasExplorerHarness: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Abyssal Sonar Dive', values: { colorway: 'classic_orca', accentColor: '#00E5FF', bodyLength: 1.44, finSpan: 0.52, hasExplorerHarness: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Pod Hunter', values: { colorway: 'classic_orca', accentColor: '#FF9E2C', bodyLength: 1.50, finSpan: 0.56, hasExplorerHarness: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_narwhal', 'abyssal_manta_ray', 'coral_reef_arch', 'deep_sea_explorer_diver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeFaceted,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeConformedSaddlePad, buildCreatureFin, buildCreatureTail,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_orca', 'arctic_frost', 'deep_obsidian'], 'classic_orca');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.18, 1.68, 1.42);
    const finSpan = clamp(options.finSpan, 0.36, 0.64, 0.50);
    const hasExplorerHarness = options.hasExplorerHarness !== undefined ? Boolean(options.hasExplorerHarness) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, hasExplorerHarness, nightMode, scale: S });

    const PALETTES = {
        classic_orca: { body: '#1A1F28', white: '#F4F7FA', saddle: '#8693A4', harness: '#4E3828', brass: '#D4A24C', iris: '#1E88E5', glow: '#00E5FF' },
        arctic_frost: { body: '#27384C', white: '#F0F6FC', saddle: '#A7BDD1', harness: '#3A4A5C', brass: '#C8B078', iris: '#29B6F6', glow: '#40E8FF' },
        deep_obsidian: { body: '#14161D', white: '#E6ECF2', saddle: '#687488', harness: '#5A2E2E', brass: '#DDA848', iris: '#FF9E2C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_orca;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.27 * S,
        chestRy: 0.29 * S,
        headLen: 0.50 * S,
        finSpan: finSpan * S,
        dorsalH: (0.34 + (finSpan - 0.36) * 0.65) * S,
        tailLen: 0.72 * S,
        flukeSpan: (0.34 + (finSpan - 0.36) * 0.42) * S,
        hasExplorerHarness
    });

    const matBody = makeMat('mat_orca_body', 'organic_skin', {
        color: pal.body, roughness: 0.30, metalness: 0.06, clearcoat: 0.32, clearcoatRoughness: 0.26, microKind: 'hide_wrinkle'
    });
    const matWhite = makeMat('mat_orca_white', 'organic_skin', {
        color: pal.white, roughness: 0.38, metalness: 0.02, clearcoat: 0.20, clearcoatRoughness: 0.32
    });
    const matSaddle = makeMat('mat_orca_saddle', 'secondary_trim', {
        color: pal.saddle, roughness: 0.48, metalness: 0.02
    });
    const matHarness = makeMat('mat_orca_harness', 'cloth_accent', {
        color: pal.harness, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_orca_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBarnacle = makeMat('mat_orca_barnacle', 'stone_mineral', {
        color: '#DCD8CE', roughness: 0.88, metalness: 0.02
    });
    const matGum = makeMat('mat_orca_gum', 'organic_skin', {
        color: '#8C3E4A', roughness: 0.42, metalness: 0.02
    });
    const matTeeth = makeMat('mat_orca_teeth', 'secondary_trim', {
        color: '#F5EFE2', roughness: 0.24, metalness: 0.04
    });
    const matGlow = makeMat('mat_orca_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const compassDecal = makeCanvasDecal('mat_orca_compass_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.45;
        ctx.fillStyle = '#182433';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F4F7FA';
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
            ctx.lineTo(cx + Math.cos(a + 0.32) * rad * 0.18, cy + Math.sin(a + 0.32) * rad * 0.18);
            ctx.lineTo(cx + Math.cos(a - 0.32) * rad * 0.18, cy + Math.sin(a - 0.32) * rad * 0.18);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.10, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_orca;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_orca_body) matByName.mat_orca_body.color.set(p.body);
        if (matByName.mat_orca_white) matByName.mat_orca_white.color.set(p.white);
        if (matByName.mat_orca_saddle) matByName.mat_orca_saddle.color.set(p.saddle);
        if (matByName.mat_orca_harness) matByName.mat_orca_harness.color.set(p.harness);
        if (matByName.mat_orca_brass) matByName.mat_orca_brass.color.set(p.brass);
        if (matByName.mat_orca_glow) {
            matByName.mat_orca_glow.color.set(g);
            setDayEmissive(matByName.mat_orca_glow, g, 0.32);
            setNightEmissive(matByName.mat_orca_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-32, 32], z: [-22, 22] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.82, 0.58, 0.025 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.06, bellyFlat: 0.14
    });
    const torsoMesh = markNamedPart(makeMesh('orca_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 24, radialSeg: 18 }), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.45);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.42);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.len * 0.72, 0.012 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.88, segX: 14, segY: 14 });
    const bellyMesh = markNamedPart(makeMesh('orca_belly_main', bellyGeo, matWhite));
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const swoopPts = [
            torsoSpec.evalSurfaceAt(-L.halfL * 0.08, sgn * (142 * Math.PI / 180), 0.005 * S),
            torsoSpec.evalSurfaceAt(-L.halfL * 0.34, sgn * (118 * Math.PI / 180), 0.006 * S),
            torsoSpec.evalSurfaceAt(-L.halfL * 0.58, sgn * (96 * Math.PI / 180), 0.005 * S)
        ];
        const swoopGeo = makeTaperedTube(swoopPts, [0.048 * S, 0.068 * S, 0.026 * S], 10, 8, {
            profile: 'd_trim', aspect: 0.35, normalHint: [sgn, 0.25, 0]
        });
        bodyPivot.add(markNamedPart(makeMesh(`orca_flank_swoop_${side}`, swoopGeo, matWhite)));
        swoopGeo.dispose();
    }

    const saddleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.44, -L.halfL * 0.04, {
        segZ: 10, segA: 14, spanAngleDeg: 112, thickness: 0.008 * S, clearance: 0.003 * S
    });
    bodyPivot.add(markNamedPart(makeMesh('orca_saddle_patch', saddleGeo, matSaddle)));
    saddleGeo.dispose();

    const dorsalKeelPts = [
        [0, torsoSpec.evalAtZ(-L.halfL * 0.32).topY - 0.008 * S, -L.halfL * 0.32],
        [0, sRear.topY - 0.004 * S, -L.halfL * 0.52],
        [0, torsoSpec.evalAtZ(-L.halfL * 0.78).topY - 0.006 * S, -L.halfL * 0.78]
    ];
    const dorsalKeelGeo = makeTaperedTube(dorsalKeelPts, [0.028 * S, 0.036 * S, 0.022 * S], 8, 6, {
        profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0]
    });
    bodyPivot.add(makeMesh('orca_dorsal_keel', dorsalKeelGeo, matBody));
    dorsalKeelGeo.dispose();

    const ventralKeelPts = [
        [0, torsoSpec.evalAtZ(-L.halfL * 0.36).botY + 0.008 * S, -L.halfL * 0.36],
        [0, sRear.botY + 0.006 * S, -L.halfL * 0.58],
        [0, torsoSpec.evalAtZ(-L.halfL * 0.78).botY + 0.006 * S, -L.halfL * 0.78]
    ];
    const ventralKeelGeo = makeTaperedTube(ventralKeelPts, [0.024 * S, 0.028 * S, 0.018 * S], 8, 6, {
        profile: 'd_trim', aspect: 1.15, normalHint: [0, -1, 0]
    });
    bodyPivot.add(makeMesh('orca_ventral_keel', ventralKeelGeo, matBody));
    ventralKeelGeo.dispose();

    const blowZ = L.halfL * 0.56;
    const blowY = torsoSpec.evalAtZ(blowZ).topY;
    const blowRimGeo = makeTaperedTube([
        [-0.036 * S, blowY - 0.004 * S, blowZ + 0.010 * S],
        [0, blowY + 0.009 * S, blowZ - 0.014 * S],
        [0.036 * S, blowY - 0.004 * S, blowZ + 0.010 * S]
    ], [0.009 * S, 0.014 * S, 0.009 * S], 8, 6);
    bodyPivot.add(makeMesh('orca_blowhole_rim', blowRimGeo, matBody));
    blowRimGeo.dispose();

    const blowPitGeo = makeRoundedBox(0.052 * S, 0.012 * S, 0.024 * S, 0.005 * S, 4);
    const blowPit = makeMesh('orca_blowhole_pit', blowPitGeo, matSaddle);
    blowPit.position.set(0, blowY - 0.003 * S, blowZ - 0.002 * S);
    bodyPivot.add(blowPit);
    blowPitGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.012 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-28, 28], z: [-14, 14] }
    }));
    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: 0.34 * S,
        craniumH: 0.30 * S,
        snoutW: 0.25 * S,
        snoutH: 0.19 * S,
        snoutDrop: 0.02 * S,
        browRidge: 0.022 * S
    };
    const headMesh = markNamedPart(makeMesh('orca_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const melonGeo = makeSmoothBlob(0.14 * S, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.45, seed: 17 });
    const melon = makeMesh('orca_melon_brow', melonGeo, matBody);
    melon.position.set(0, 0.065 * S, L.headLen * 0.30);
    headPivot.add(melon);
    melonGeo.dispose();

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody, trim: matWhite, gum: matGum, teeth: matTeeth
    }, {
        archetypeRole: 'abyssal_predator',
        irisColor: pal.iris,
        pupilShape: 'round',
        fangPairs: 5,
        jawOpenRatio: 0.16
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const epPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 72, 0.005 * S);
        const epGeo = makeCurvedPatch(0.155 * S, 0.072 * S, 0.009 * S, 1 / (0.19 * S), 0.35, { oval: 0.92, segX: 10, segY: 8 });
        const ep = markNamedPart(makeMesh(`orca_eye_patch_${side}`, epGeo, matWhite));
        ep.position.set(epPt[0], epPt[1] + 0.015 * S, epPt[2] - 0.015 * S);
        ep.rotation.set(0.08, sgn * (Math.PI * 0.5 - 0.24), sgn * -0.14);
        headPivot.add(ep);
        epGeo.dispose();
    }

    const jawHost = face?.jawHost || face?.jawPivot || headPivot;
    const chinGeo = makeCurvedPatch(0.19 * S, 0.26 * S, 0.010 * S, 1 / (0.14 * S), 0.2, { oval: 0.90, segX: 10, segY: 10 });
    const chinPatch = markNamedPart(makeMesh('orca_chin_patch', chinGeo, matWhite));
    chinPatch.rotation.x = Math.PI * 0.5;
    chinPatch.position.set(0, -0.068 * S, L.headLen * 0.32);
    jawHost.add(chinPatch);
    chinGeo.dispose();

    buildCreatureFin('orca_dorsal_fin', torsoSpec, matBody, {
        scale: S, placement: 'dorsal', zStart: 0.22 * S, zEnd: -0.22 * S,
        finSpan: L.dorsalH, sweepBack: 0.16 * S, thickness: 0.048 * S, embed: 0.03 * S,
        rayCount: 0, parent: bodyPivot
    });

    const dorsalBaseGeo = makeLoftSurface([
        [0, sMid.topY - 0.02 * S, 0.22 * S],
        [0, sMid.topY + 0.035 * S, 0.0],
        [0, sMid.topY - 0.02 * S, -0.22 * S]
    ], [
        { t: 0, profile: 'circle', scaleX: 0.025 * S, scaleY: 0.025 * S },
        { t: 0.5, profile: 'circle', scaleX: 0.056 * S, scaleY: 0.045 * S },
        { t: 1, profile: 'circle', scaleX: 0.022 * S, scaleY: 0.022 * S }
    ], { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    bodyPivot.add(makeMesh('orca_dorsal_base', dorsalBaseGeo, matBody));
    dorsalBaseGeo.dispose();

    const scarGeo = makeRoundedBox(0.012 * S, 0.052 * S, 0.030 * S, 0.004 * S, 3);
    const scar = makeMesh('orca_dorsal_scar', scarGeo, matSaddle);
    scar.position.set(0.018 * S, sMid.topY + L.dorsalH * 0.52, -0.08 * S);
    scar.rotation.set(0.28, 0.12, -0.08);
    bodyPivot.add(scar);
    scarGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.36, sgn * (114 * Math.PI / 180), -0.025 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-26, 26] }
        }));
        buildCreatureFin(`orca_pectoral_${side}`, null, matBody, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.15 * S, zEnd: -0.15 * S,
            finSpan: L.finSpan, sweepBack: 0.16 * S, thickness: 0.038 * S, embed: 0.028 * S,
            rayCount: 0, parent: finPivot
        });
        const shGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.45, seed: sgn > 0 ? 31 : 37 });
        const sh = makeMesh(`orca_pec_shoulder_${side}`, shGeo, matBody);
        sh.position.set(sgn * 0.03 * S, 0.005 * S, 0);
        finPivot.add(sh);
        shGeo.dispose();

        const underGeo = makeCurvedPatch(L.finSpan * 0.54, 0.15 * S, 0.008 * S, 0.25, 0.15, { oval: 0.90, segX: 8, segY: 6 });
        const under = makeMesh(`orca_pec_under_${side}`, underGeo, matWhite);
        under.rotation.set(Math.PI * 0.5, 0, sgn * -0.18);
        under.position.set(sgn * L.finSpan * 0.38, -0.020 * S, -0.05 * S);
        finPivot.add(under);
        underGeo.dispose();
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'orca_tail',
        length: L.tailLen, rMid: 0.088 * S, rTip: 0.042 * S,
        boneCount: 3, bonePrefix: 'tail',
        limitsDeg: { x: [-28, 28], y: [-18, 18] }
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 28], y: [-18, 18] } });
    }

    const flukeKeelGeo = makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.10, scaleY: 0.76, scaleZ: 1.85, seed: 43 });
    const flukeKeel = makeMesh('orca_fluke_keel', flukeKeelGeo, matBody);
    flukeKeel.position.set(0, 0, -0.02 * S);
    tailRes.tipBone.add(flukeKeel);
    flukeKeelGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flukePath = [
            [0, 0, 0.030 * S],
            [sgn * L.flukeSpan * 0.36, 0.004 * S, -0.045 * S],
            [sgn * L.flukeSpan * 0.74, 0.002 * S, -0.150 * S],
            [sgn * L.flukeSpan, -0.006 * S, -0.265 * S]
        ];
        const flukeStations = [
            { t: 0.0, profile: 'airfoil', thickness: 0.046 * S, chord: 0.19 * S },
            { t: 0.36, profile: 'airfoil', thickness: 0.036 * S, chord: 0.22 * S },
            { t: 0.74, profile: 'airfoil', thickness: 0.022 * S, chord: 0.15 * S },
            { t: 1.0, profile: 'airfoil', thickness: 0.008 * S, chord: 0.042 * S }
        ];
        const flukeGeo = makeLoftSurface(flukePath, flukeStations, {
            tubularSeg: 10, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
        tailRes.tipBone.add(markNamedPart(makeMesh(`orca_fluke_${side}`, flukeGeo, matBody)));
        flukeGeo.dispose();

        const fUnderGeo = makeCurvedPatch(L.flukeSpan * 0.56, 0.11 * S, 0.006 * S, 0.15, 0.10, { oval: 0.88, segX: 8, segY: 6 });
        const fUnder = makeMesh(`orca_fluke_under_${side}`, fUnderGeo, matWhite);
        fUnder.rotation.set(Math.PI * 0.5, 0, sgn * -0.30);
        fUnder.position.set(sgn * L.flukeSpan * 0.44, -0.017 * S, -0.095 * S);
        tailRes.tipBone.add(fUnder);
        fUnderGeo.dispose();
    }

    const barnaclePositions = [
        torsoSpec.evalSurfaceAt(L.halfL * 0.22, -(104 * Math.PI / 180), -0.004 * S),
        torsoSpec.evalSurfaceAt(L.halfL * 0.15, -(112 * Math.PI / 180), -0.004 * S)
    ];
    for (const [idx, pt] of barnaclePositions.entries()) {
        const rBarnacle = (0.020 - idx * 0.004) * S;
        const bGeo = makeLatheProfile([
            [0, 0], [rBarnacle * 1.15, 0], [rBarnacle * 0.92, rBarnacle * 0.65], [rBarnacle * 0.58, rBarnacle * 0.92], [0, rBarnacle * 0.72]
        ], 8);
        const barn = makeMesh(`orca_barnacle_${idx + 1}`, bGeo, matBarnacle);
        barn.position.set(pt[0], pt[1], pt[2]);
        barn.rotation.set((rand() - 0.5) * 0.18, 0, Math.PI * 0.55);
        bodyPivot.add(barn);
        bGeo.dispose();
    }

    const bioZList = [0.30 * L.halfL, -0.14 * L.halfL, -0.44 * L.halfL];
    for (const [idx, zPos] of bioZList.entries()) {
        const sgn = idx % 2 === 0 ? 1 : -1;
        const pt = torsoSpec.evalSurfaceAt(zPos, sgn * (48 * Math.PI / 180), 0.002 * S);
        const fleckGeo = makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0));
        const fleck = makeMesh(`orca_bio_fleck_${idx + 1}`, fleckGeo, matGlow, false);
        fleck.position.set(pt[0], pt[1], pt[2]);
        fleck.scale.set(0.75, 0.65, 1.45);
        bodyPivot.add(fleck);
        fleckGeo.dispose();
    }

    if (L.hasExplorerHarness) {
        const strapTopGeo = makeConformedSaddlePad(torsoSpec, L.halfL * 0.16, L.halfL * 0.42, {
            segZ: 8, segA: 16, spanAngleDeg: 196, thickness: 0.016 * S, clearance: 0.005 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('orca_harness_top', strapTopGeo, matHarness)));
        strapTopGeo.dispose();

        const bellyStrapPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = (88 + (i / 10) * 184) * Math.PI / 180;
            bellyStrapPts.push(torsoSpec.evalSurfaceAt(L.halfL * 0.29, ang, 0.006 * S));
        }
        const bellyStrapGeo = makeTaperedTube(bellyStrapPts, 0.026 * S, 12, 8, {
            profile: 'strap', aspect: 0.36, normalHint: [0, 0, 1]
        });
        bodyPivot.add(makeMesh('orca_harness_cinch', bellyStrapGeo, matHarness));
        bellyStrapGeo.dispose();

        const plateY = torsoSpec.evalAtZ(L.halfL * 0.29).topY + 0.016 * S;
        const plateGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.068 * S, 0.014 * S], [0.058 * S, 0.020 * S], [0, 0.020 * S]
        ], 14);
        const dorsalPlate = markNamedPart(makeMesh('orca_dorsal_plate', plateGeo, matBrass));
        dorsalPlate.position.set(0, plateY - 0.006 * S, L.halfL * 0.29);
        bodyPivot.add(dorsalPlate);
        plateGeo.dispose();

        mountSurfaceDecal('orca_compass_badge', dorsalPlate, compassDecal, [0.104 * S, 0.104 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });

        const dRingGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 16);
        const dRing = makeMesh('orca_dorsal_ring', dRingGeo, matBrass);
        dRing.position.set(0, plateY + 0.008 * S, L.halfL * 0.20);
        dRing.rotation.x = Math.PI * 0.36;
        bodyPivot.add(dRing);
        dRingGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bPt = torsoSpec.evalSurfaceAt(L.halfL * 0.29, sgn * (78 * Math.PI / 180), 0.014 * S);
            const buckleGeo = makeRoundedBox(0.018 * S, 0.056 * S, 0.068 * S, 0.005 * S, 4);
            const buckle = makeMesh(`orca_buckle_${side}`, buckleGeo, matBrass);
            buckle.position.set(bPt[0], bPt[1], bPt[2]);
            buckle.rotation.z = sgn * -0.18;
            bodyPivot.add(buckle);
            buckleGeo.dispose();
        }

        // Macro Asymmetric Focal Accent #1 (Right Flank -X): Acoustic Sonar Beacon Pod
        const podPt = torsoSpec.evalSurfaceAt(L.halfL * 0.29, -(62 * Math.PI / 180), 0.028 * S);
        const podPivot = markNamedPart(mountPivotAtLocal('sonar_pod_pivot', bodyPivot, podPt, {
            role: 'sensor_turret', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-25, 25] }
        }));
        const rPod = 0.044 * S;
        const podBodyGeo = makeLatheProfile([
            [0, -0.095 * S], [rPod * 0.72, -0.095 * S], [rPod, -0.065 * S], [rPod, 0.065 * S], [rPod * 0.85, 0.095 * S], [0, 0.095 * S]
        ], 12);
        const podBody = makeMesh('orca_sonar_pod', podBodyGeo, matBrass);
        podBody.rotation.x = Math.PI * 0.5;
        podPivot.add(podBody);
        podBodyGeo.dispose();

        const lensGeo = makeSmoothBlob(rPod * 0.76, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.58, seed: 51 });
        const lens = makeMesh('orca_sonar_lens', lensGeo, matGlow, false);
        lens.position.set(0, 0, 0.088 * S);
        podPivot.add(lens);
        lensGeo.dispose();

        const antGeo = makeTaperedTube([[0, rPod * 0.8, -0.03 * S], [-0.025 * S, rPod * 2.1, -0.08 * S]], [0.008 * S, 0.004 * S], 6, 6);
        podPivot.add(makeMesh('orca_sonar_antenna', antGeo, matBrass));
        antGeo.dispose();

        // Macro Asymmetric Focal Accent #2 (Left Shoulder +X): Thermal Buoyancy Marker Vial
        const vialPt = torsoSpec.evalSurfaceAt(L.halfL * 0.30, 56 * Math.PI / 180, 0.022 * S);
        const rVial = 0.026 * S;
        const vialGeo = makeLatheProfile([
            [0, -0.058 * S], [rVial, -0.052 * S], [rVial, 0.052 * S], [0, 0.058 * S]
        ], 10);
        const vial = makeMesh('orca_marker_vial', vialGeo, matGlow, false);
        vial.position.set(vialPt[0], vialPt[1], vialPt[2]);
        vial.rotation.set(Math.PI * 0.5, 0.14, 0);
        bodyPivot.add(vial);
        vialGeo.dispose();

        for (const zCap of [-0.052 * S, 0.052 * S]) {
            const capGeo = makeLatheProfile([
                [0, -0.012 * S], [rVial * 1.24, -0.012 * S], [rVial * 1.24, 0.012 * S], [0, 0.012 * S]
            ], 10);
            const cap = makeMesh(`orca_marker_cap_${zCap > 0 ? 'f' : 'r'}`, capGeo, matBrass);
            cap.position.set(vialPt[0] + (zCap > 0 ? -0.007 * S : 0.007 * S), vialPt[1], vialPt[2] + zCap);
            cap.rotation.set(Math.PI * 0.5, 0.14, 0);
            bodyPivot.add(cap);
            capGeo.dispose();
        }
    }

    addSocket('head_top', headPivot, [0, 0.17 * S, 0.10 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.75], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_mount', bodyPivot, [0, sFront.topY + 0.024 * S, L.halfL * 0.28], [0, 0, 0], { accepts: ['character_rider', 'backpack'] });

    addAutoCollider(animGroup, { name: 'col_orca_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addAutoCollider(tailRes.tailPivot, { name: 'col_orca_tail', type: 'box', parentNode: tailRes.tailPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}