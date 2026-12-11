// Asset: lantern_firefly | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center
// Bioluminescent stylized vinyl firefly with articulated wings, elytra shells, 6 legs & skinned lantern abdomen.

export const meta = {
    id: 'lantern_firefly',
    name: 'Lantern Firefly',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'bioluminescent_lantern'],
    sceneTags: ['insect', 'firefly', 'beetle', 'flyer', 'bioluminescent', 'micro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_meadow', options: ['amber_meadow', 'emerald_glade', 'twilight_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.10 },
        wingSpan: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 0.98, step: 0.10 },
        hasElytraShell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Lantern', values: { colorway: 'amber_meadow', accentColor: '', bodyLength: 1.05, wingSpan: 0.78, hasElytraShell: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nymph Spark', values: { colorway: 'emerald_glade', accentColor: '', bodyLength: 0.85, wingSpan: 0.58, hasElytraShell: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Glowbeetle', values: { colorway: 'twilight_violet', accentColor: '', bodyLength: 1.25, wingSpan: 0.98, hasElytraShell: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Midnight Beacon', values: { colorway: 'amber_meadow', accentColor: '#FF9E2C', bodyLength: 1.05, wingSpan: 0.88, hasElytraShell: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gossamer Glider', values: { colorway: 'emerald_glade', accentColor: '#00E5FF', bodyLength: 1.15, wingSpan: 0.78, hasElytraShell: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dewdrop_ladybug', 'amber_stag_beetle', 'moss_lantern_mushroom', 'gossamer_dragonfly'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeCurvedPatch, makeSmoothBlob, makeFaceted,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureTail,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_meadow', 'emerald_glade', 'twilight_violet'], 'amber_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.85, 1.25, 1.05);
    const wingSpan = clamp(options.wingSpan, 0.58, 0.98, 0.78);
    const hasElytraShell = options.hasElytraShell !== undefined ? Boolean(options.hasElytraShell) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, hasElytraShell, nightMode, scale: S });

    const PALETTES = {
        amber_meadow: { chitin: '#2C2A35', pronotum: '#D95D39', belly: '#5C4B42', wing: '#DDF2FF', brass: '#D4A24C', glow: '#FFAE2B' },
        emerald_glade: { chitin: '#1E3630', pronotum: '#3B8C5A', belly: '#4C5E50', wing: '#D8FFF0', brass: '#C9A85C', glow: '#6BFF6B' },
        twilight_violet: { chitin: '#27203D', pronotum: '#7A49A5', belly: '#4C4366', wing: '#EAE0FF', brass: '#D8B064', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        totalLen: bodyLength * S,
        thoraxLen: bodyLength * 0.48 * S,
        thoraxHalfL: bodyLength * 0.24 * S,
        thoraxCenterZ: bodyLength * 0.14 * S,
        chestRx: 0.19 * S,
        chestRy: 0.17 * S,
        headLen: 0.27 * S,
        abdomenLen: bodyLength * 0.54 * S,
        wingSpan: wingSpan * S,
        wingChord: 0.22 * S,
        legLength: 0.26 * S,
        hipHeight: 0.18 * S,
        hasElytraShell
    });

    const matChitin = makeMat('mat_firefly_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.42, metalness: 0.08, microKind: 'scales', aoMode: 'warm'
    });
    const matPronotum = makeMat('mat_firefly_pronotum', 'secondary_trim', {
        color: pal.pronotum, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
    });
    const matBelly = makeMat('mat_firefly_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.72, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_firefly_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.85
    });
    const matWing = makeMat('mat_firefly_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
    });
    const matLanternGlass = makeMat('mat_firefly_lantern_glass', 'glass_clear', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_firefly_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_firefly_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.68);
        ctx.lineTo(cx + r * 0.42, cy);
        ctx.lineTo(cx, cy + r * 0.68);
        ctx.lineTo(cx - r * 0.42, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#2C2A35';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_firefly_chitin) matByName.mat_firefly_chitin.color.set(p.chitin);
        if (matByName.mat_firefly_pronotum) matByName.mat_firefly_pronotum.color.set(p.pronotum);
        if (matByName.mat_firefly_belly) matByName.mat_firefly_belly.color.set(p.belly);
        if (matByName.mat_firefly_brass) matByName.mat_firefly_brass.color.set(p.brass);
        if (matByName.mat_firefly_wing) matByName.mat_firefly_wing.color.set(p.wing);
        if (matByName.mat_firefly_glow) {
            matByName.mat_firefly_glow.color.set(g);
            setDayEmissive(matByName.mat_firefly_glow, g, 0.55);
            setNightEmissive(matByName.mat_firefly_glow, g, 1.75);
        }
        if (matByName.mat_firefly_crest_decal) {
            setDayEmissive(matByName.mat_firefly_crest_decal, g, 0.18);
            setNightEmissive(matByName.mat_firefly_crest_decal, g, 0.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.14, 0, 0], [0, 0, L.thoraxCenterZ], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.thoraxLen, L.chestRx, L.chestRy, 0.84, 0.78, 0.018 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.10, bellyFlat: 0.16
    });
    const thoraxMesh = markNamedPart(makeMesh('firefly_thorax', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(12, 8) }), matChitin));
    bodyOffset.add(thoraxMesh);

    const sFront = torsoSpec.evalAtZ(L.thoraxHalfL * 0.36);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.thoraxHalfL * 0.55);

    const pronotumGeo = makeCurvedPatch(sFront.rx * 2.15, L.thoraxLen * 0.56, 0.018 * S, 1 / (sFront.rx * 1.15), 0.75 / L.thoraxLen, { segX: lodSeg(12, 6), segY: lodSeg(10, 6), oval: 0.92 });
    const pronotumMesh = markNamedPart(makeMesh('firefly_pronotum_shield', pronotumGeo, matPronotum));
    pronotumMesh.rotation.x = -Math.PI * 0.5 + 0.10;
    pronotumMesh.position.set(0, sFront.topY + 0.010 * S, L.thoraxHalfL * 0.34);
    bodyOffset.add(pronotumMesh);
    pronotumGeo.dispose();

    mountSurfaceDecal('firefly_pronotum_crest', pronotumMesh, matCrestDecal, [sFront.rx * 0.82, sFront.rx * 0.82], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: bodyOffset
    });

    const collarRimGeo = makeTaperedTube([
        [-sFront.rx * 0.82, sFront.cy + 0.02 * S, L.thoraxHalfL * 0.64],
        [0, sFront.topY + 0.024 * S, L.thoraxHalfL * 0.74],
        [sFront.rx * 0.82, sFront.cy + 0.02 * S, L.thoraxHalfL * 0.64]
    ], [0.010 * S, 0.015 * S, 0.010 * S], lodSeg(10, 6), 6);
    bodyOffset.add(makeMesh('firefly_pronotum_rim', collarRimGeo, matBrass));
    collarRimGeo.dispose();

    const scutellumGeo = makeRoundedBox(sRear.rx * 0.72, 0.026 * S, L.thoraxLen * 0.28, 0.010 * S, { segments: 2, smoothness: 2.3, taper: 0.55 });
    const scutellumMesh = makeMesh('firefly_scutellum', scutellumGeo, matBrass);
    scutellumMesh.position.set(0, sRear.topY + 0.006 * S, -L.thoraxHalfL * 0.24);
    bodyOffset.add(scutellumMesh);
    scutellumGeo.dispose();

    const sternumGeo = makeCurvedPatch(sMid.rx * 1.38, L.thoraxLen * 0.72, 0.012 * S, 1 / (sMid.rx * 1.15), 0, { segX: 8, segY: 8, oval: 0.82 });
    const sternumMesh = makeMesh('firefly_sternum_plate', sternumGeo, matBelly);
    sternumMesh.rotation.x = Math.PI * 0.5;
    sternumMesh.position.set(0, sMid.botY + 0.004 * S, 0);
    bodyOffset.add(sternumMesh);
    sternumGeo.dispose();

    // Macro asymmetric accent: right-shoulder pollen pearl pouch + brass clasp
    const satchelPt = torsoSpec.evalSurfaceAt(L.thoraxHalfL * 0.14, -76 * Math.PI / 180, -0.008 * S);
    const satchelGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.85, scaleY: 1.0, scaleZ: 1.15, seed: 17 });
    const satchelMesh = makeMesh('firefly_pollen_pearl', satchelGeo, matGlow, false);
    satchelMesh.position.set(satchelPt[0], satchelPt[1], satchelPt[2]);
    bodyOffset.add(satchelMesh);
    satchelGeo.dispose();
    const claspGeo = makeRoundedBox(0.026 * S, 0.056 * S, 0.060 * S, 0.008 * S, { segments: 2, smoothness: 2.2 });
    const claspMesh = makeMesh('firefly_pollen_clasp', claspGeo, matBrass);
    claspMesh.position.set(satchelPt[0] + 0.012 * S, satchelPt[1] + 0.004 * S, satchelPt[2]);
    bodyOffset.add(claspMesh);
    claspGeo.dispose();

    // Head & compound eyes
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyOffset, [0, -0.01 * S, L.thoraxHalfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'arthropod_insect', headLen: L.headLen,
        craniumW: 0.24 * S, craniumH: 0.21 * S, snoutW: 0.14 * S, snoutH: 0.11 * S, snoutDrop: 0.025 * S
    };
    const headMesh = markNamedPart(makeMesh('firefly_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChitin, trim: matPronotum, horn: matBrass
    }, { archetypeRole: 'arthropod_insect', irisColor: glowHex });

    // Articulated curved antennae with subtle left-side kink asymmetry
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antRoot = evalCreatureHeadPoint(headSpec, 0.68, sgn * 34, -0.010 * S);
        const antPivot = markNamedPart(makeBonePivot(`antenna_${side}_pivot`, headPivot, antRoot, {
            role: 'antenna_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-30, 30], z: [-25, 25] }
        }));
        const kinkY = side === 'l' ? 0.022 * S : 0;
        const antPts = [
            [0, 0, -0.010 * S],
            [sgn * 0.055 * S, 0.085 * S, 0.075 * S],
            [sgn * 0.125 * S, 0.135 * S + kinkY, 0.175 * S],
            [sgn * 0.155 * S, 0.105 * S + kinkY * 1.4, 0.255 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.012 * S, 0.009 * S, 0.007 * S, 0.006 * S], lodSeg(10, 6), 6);
        antPivot.add(makeMesh(`firefly_antenna_${side}`, antGeo, matChitin));
        antGeo.dispose();

        const clubGeo = makeSmoothBlob(0.017 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.9, scaleY: 0.9, scaleZ: 1.45, seed: side === 'l' ? 3 : 9 });
        const clubMesh = makeMesh(`firefly_antenna_tip_${side}`, clubGeo, matBrass);
        clubMesh.position.set(antPts[3][0], antPts[3][1], antPts[3][2]);
        antPivot.add(clubMesh);
        clubGeo.dispose();
    }

    // Skinned bioluminescent lantern abdomen
    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matChitin, {
        scale: S, style: 'terrestrial', name: 'firefly_abdomen',
        zAttach: -L.thoraxHalfL * 0.68, length: L.abdomenLen, droopY: -0.075 * S,
        rBase: L.chestRx * 0.84, rMid: L.chestRx * 0.96, rTip: L.chestRx * 0.56,
        boneCount: 3, bonePrefix: 'tail', tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(10, 8)
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'abdomen_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-20, 20] } });
    }

    // Segmented chitin tergites & ventral glowing photophore bands along abdomen
    for (let i = 0; i < 3; i++) {
        const hostBone = tailRes.bones[Math.min(i, tailRes.bones.length - 1)];
        const rBand = (0.165 - i * 0.018) * S;
        const bandGeo = makeCurvedPatch(rBand * 1.95, 0.072 * S, 0.014 * S, 1 / (rBand * 0.95), 0, { segX: 8, segY: 4, oval: 0.45 });
        const bandMesh = makeMesh(`firefly_tergite_${i + 1}`, bandGeo, i === 1 ? matPronotum : matChitin);
        bandMesh.rotation.x = -Math.PI * 0.5;
        bandMesh.position.set(0, rBand * 0.72, -0.06 * S);
        hostBone.add(bandMesh);
        bandGeo.dispose();

        if (i >= 1) {
            const photoGeo = makeRoundedBox(rBand * 1.25, 0.022 * S, 0.068 * S, 0.008 * S, { segments: 2, smoothness: 2.3 });
            const photoMesh = makeMesh(`firefly_photophore_${i}`, photoGeo, matGlow, false);
            photoMesh.position.set(0, -rBand * 0.68, -0.06 * S);
            hostBone.add(photoMesh);
            photoGeo.dispose();
        }
    }

    // Rear bioluminescent lantern bulb + translucent ribbed glass lantern dome + core_pivot
    const lanternLathePts = [
        [0, 0.02 * S],
        [0.095 * S, 0.01 * S],
        [0.135 * S, -0.055 * S],
        [0.125 * S, -0.145 * S],
        [0.075 * S, -0.215 * S],
        [0, -0.240 * S]
    ];
    const lanternGeo = makeLatheProfile(lanternLathePts, lodSeg(14, 8));
    const lanternBulb = markNamedPart(makeMesh('firefly_lantern_bulb', lanternGeo, matGlow, false));
    lanternBulb.rotation.x = -Math.PI * 0.5;
    lanternBulb.position.set(0, -0.012 * S, 0.015 * S);
    tailRes.tipBone.add(lanternBulb);
    lanternGeo.dispose();

    const glassDomePts = [
        [0, 0.025 * S],
        [0.106 * S, 0.012 * S],
        [0.148 * S, -0.055 * S],
        [0.138 * S, -0.150 * S],
        [0.084 * S, -0.226 * S],
        [0, -0.252 * S]
    ];
    const glassDomeGeo = makeLatheProfile(glassDomePts, lodSeg(14, 8));
    const glassDome = makeMesh('firefly_lantern_glass', glassDomeGeo, matLanternGlass, false);
    glassDome.rotation.x = -Math.PI * 0.5;
    glassDome.position.set(0, -0.012 * S, 0.015 * S);
    tailRes.tipBone.add(glassDome);
    glassDomeGeo.dispose();

    const lanternRingGeo = makeLatheProfile([
        [0, 0.024 * S], [0.114 * S, 0.024 * S], [0.118 * S, 0.0], [0.114 * S, -0.024 * S], [0, -0.024 * S]
    ], lodSeg(12, 8));
    const lanternRing = makeMesh('firefly_lantern_collar', lanternRingGeo, matBrass);
    lanternRing.rotation.x = -Math.PI * 0.5;
    lanternRing.position.set(0, -0.010 * S, 0.020 * S);
    tailRes.tipBone.add(lanternRing);
    lanternRingGeo.dispose();

    const corePivot = markNamedPart(makeBonePivot('core_pivot', tailRes.tipBone, [0, -0.012 * S, -0.11 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.01 * S, bobHz: 1.2 }
    }));
    const coreCrystal = makeMesh('firefly_lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)), matGlow, false);
    corePivot.add(coreCrystal);

    // Gossamer hindwings (+X = Left, -X = Right under +Z body_pivot)
    const wingPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wAnchor = torsoSpec.evalSurfaceAt(-L.thoraxHalfL * 0.06, sgn * (62 * Math.PI / 180), -0.015 * S);
        const wingPivot = markNamedPart(makeBonePivot(`wing_${side}_pivot`, bodyOffset, wAnchor, {
            role: 'wing_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 20], y: [-35, 35], z: sgn > 0 ? [-45, 55] : [-55, 45] }
        }));
        wingPivots[side] = wingPivot;

        const wingHost = makeOffsetGroup(wingPivot, `wing_${side}_offset`, {
            rot: [0.10, sgn * -0.18, sgn * 0.26], pos: [0, 0, 0]
        });

        const collarGeo = makeRoundedBox(0.065 * S, 0.036 * S, 0.072 * S, 0.012 * S, { segments: 2, smoothness: 2.3 });
        const collarMesh = makeMesh(`firefly_wing_root_${side}`, collarGeo, matBrass);
        collarMesh.position.set(sgn * 0.018 * S, 0, 0);
        wingHost.add(collarMesh);
        collarGeo.dispose();

        const wingPath = [
            [sgn * 0.01 * S, 0, 0],
            [sgn * L.wingSpan * 0.34, 0.032 * S, -0.02 * S],
            [sgn * L.wingSpan * 0.72, 0.048 * S, -0.08 * S],
            [sgn * L.wingSpan, 0.024 * S, -0.14 * S]
        ];
        const wingGeo = makeLoftSurface(wingPath, [
            { t: 0.0, profile: 'airfoil', thickness: 0.016 * S, chord: L.wingChord * 0.45 },
            { t: 0.35, profile: 'airfoil', thickness: 0.014 * S, chord: L.wingChord * 0.96 },
            { t: 0.75, profile: 'airfoil', thickness: 0.012 * S, chord: L.wingChord * 0.86 },
            { t: 1.0, profile: 'airfoil', thickness: 0.008 * S, chord: L.wingChord * 0.24 }
        ], {
            tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(10, 6),
            normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
        const wingMesh = markNamedPart(makeMesh(`firefly_wing_${side}`, wingGeo, matWing, false));
        wingMesh.receiveShadow = false;
        wingHost.add(wingMesh);
        wingGeo.dispose();

        // Sculpted chitinous leading & mid-span veins
        const leadVeinPts = [
            [sgn * 0.01 * S, 0.004 * S, L.wingChord * 0.16],
            [sgn * L.wingSpan * 0.36, 0.036 * S, L.wingChord * 0.34],
            [sgn * L.wingSpan * 0.76, 0.050 * S, L.wingChord * 0.18],
            [sgn * L.wingSpan * 0.96, 0.026 * S, -0.10 * S]
        ];
        const leadVeinGeo = makeTaperedTube(leadVeinPts, [0.009 * S, 0.007 * S, 0.005 * S, 0.003 * S], lodSeg(10, 6), 5);
        wingHost.add(makeMesh(`firefly_wing_vein_lead_${side}`, leadVeinGeo, matChitin));
        leadVeinGeo.dispose();

        const midVeinPts = [
            [sgn * 0.02 * S, 0.002 * S, 0],
            [sgn * L.wingSpan * 0.42, 0.030 * S, -0.06 * S],
            [sgn * L.wingSpan * 0.78, 0.034 * S, -0.16 * S]
        ];
        const midVeinGeo = makeTaperedTube(midVeinPts, [0.006 * S, 0.005 * S, 0.003 * S], 8, 5);
        wingHost.add(makeMesh(`firefly_wing_vein_mid_${side}`, midVeinGeo, matBrass));
        midVeinGeo.dispose();

        // Optional lifted hard beetle elytra shells (structure knob)
        if (L.hasElytraShell) {
            const elyAnchor = torsoSpec.evalSurfaceAt(L.thoraxHalfL * 0.12, sgn * (48 * Math.PI / 180), -0.010 * S);
            const elyPivot = markNamedPart(makeBonePivot(`elytra_${side}_pivot`, bodyOffset, elyAnchor, {
                role: 'elytra_shell', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-15, 45], y: [-35, 35], z: sgn > 0 ? [-10, 65] : [-65, 10] }
            }));
            const elyHost = makeOffsetGroup(elyPivot, `elytra_${side}_offset`, {
                rot: [0.36, sgn * -0.28, sgn * 0.56], pos: [0, 0, 0]
            });

            const elyLen = L.abdomenLen * 0.86;
            const elyW = L.chestRx * 0.92;
            const elyGeo = makeCurvedPatch(elyW, elyLen, 0.020 * S, 1.35 / elyW, 0.55 / elyLen, { segX: lodSeg(10, 6), segY: lodSeg(10, 6), oval: 0.76 });
            const elyMesh = markNamedPart(makeMesh(`firefly_elytra_${side}`, elyGeo, matChitin));
            elyMesh.rotation.x = -Math.PI * 0.5;
            elyMesh.position.set(sgn * elyW * 0.42, 0.018 * S, -elyLen * 0.46);
            elyHost.add(elyMesh);
            elyGeo.dispose();

            const trimPts = [
                [sgn * 0.02 * S, 0.016 * S, -0.02 * S],
                [sgn * elyW * 0.84, 0.024 * S, -elyLen * 0.48],
                [sgn * elyW * 0.42, 0.008 * S, -elyLen * 0.90]
            ];
            const trimGeo = makeTaperedTube(trimPts, [0.009 * S, 0.008 * S, 0.005 * S], 8, 5);
            elyHost.add(makeMesh(`firefly_elytra_trim_${side}`, trimGeo, matPronotum));
            trimGeo.dispose();

            const hingeGeo = makeRoundedBox(0.042 * S, 0.030 * S, 0.048 * S, 0.009 * S, { segments: 2, smoothness: 2.2 });
            elyHost.add(makeMesh(`firefly_elytra_hinge_${side}`, hingeGeo, matBrass));
            hingeGeo.dispose();
        }
    }

    // 6 Articulated insect legs (leg_l1..3_pivot / leg_r1..3_pivot) tucked in hover pose
    const legZFracs = [0.46, 0.02, -0.44];
    const legYawOffsets = [0.42, 0.0, -0.48];
    for (let idx = 0; idx < 3; idx++) {
        const zFrac = legZFracs[idx];
        const zPos = L.thoraxHalfL * zFrac;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const coxaPt = torsoSpec.evalSurfaceAt(zPos, sgn * (126 * Math.PI / 180), -0.014 * S);
            const legPivot = markNamedPart(makeBonePivot(`leg_${side}${idx + 1}_pivot`, bodyOffset, coxaPt, {
                role: 'insect_leg', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-28, 28] }
            }));
            const legHost = makeOffsetGroup(legPivot, `leg_${side}${idx + 1}_offset`, {
                rot: [0.16 * (idx - 1), sgn * legYawOffsets[idx], sgn * -0.14], pos: [0, 0, 0]
            });

            const coxaGeo = makeRoundedBox(0.038 * S, 0.036 * S, 0.040 * S, 0.012 * S, { segments: 2, smoothness: 2.3 });
            legHost.add(makeMesh(`firefly_coxa_${side}${idx + 1}`, coxaGeo, matBrass));
            coxaGeo.dispose();

            const femurKnee = [sgn * 0.095 * S, -0.055 * S, 0.025 * S * (1 - idx)];
            const tibiaTip = [sgn * 0.072 * S, -0.175 * S, -0.035 * S * idx];
            const tarsusTip = [sgn * 0.048 * S, -0.225 * S, -0.055 * S * idx - 0.02 * S];
            const legGeo = makeTaperedTube([
                [0, 0, 0], femurKnee, tibiaTip, tarsusTip
            ], [0.018 * S, 0.014 * S, 0.010 * S, 0.005 * S], lodSeg(10, 6), 6);
            legHost.add(makeMesh(`firefly_leg_${side}${idx + 1}`, legGeo, matChitin));
            legGeo.dispose();

            const kneeGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.026 * S, 0.008 * S, { segments: 2, smoothness: 2.3 });
            const kneeMesh = makeMesh(`firefly_knee_${side}${idx + 1}`, kneeGeo, matBrass);
            kneeMesh.position.set(femurKnee[0], femurKnee[1], femurKnee[2]);
            legHost.add(kneeMesh);
            kneeGeo.dispose();
        }
    }

    // Standard Sockets & Colliders
    addSocket('head_top', headPivot, [0, 0.13 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('thruster_fx', tailRes.tipBone, [0, -0.012 * S, -0.26 * S], [0, Math.PI, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addAutoCollider(thoraxMesh, { name: 'col_firefly_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, pad: 0.04 * S, layer: 'creature' });
    addCollider({
        name: 'col_wing_l', type: 'box', parentNode: wingPivots.l,
        center: [L.wingSpan * 0.5, 0.04 * S, -0.06 * S], rot: [0.10, -0.18, 0.26],
        halfExtents: [L.wingSpan * 0.5, 0.025 * S, L.wingChord * 0.5], layer: 'creature'
    });
    addCollider({
        name: 'col_wing_r', type: 'box', parentNode: wingPivots.r,
        center: [-L.wingSpan * 0.5, 0.04 * S, -0.06 * S], rot: [0.10, 0.18, -0.26],
        halfExtents: [L.wingSpan * 0.5, 0.025 * S, L.wingChord * 0.5], layer: 'creature'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number((L.wingSpan * 2).toFixed(4)),
            legLength: Number(L.legLength.toFixed(4)),
            hipHeight: Number(L.hipHeight.toFixed(4)),
            stridePhaseCount: 3,
            tailLength: Number(L.abdomenLen.toFixed(4))
        }
    });
}