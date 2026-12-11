// Asset: woolly_mammoth_tundra_carrier | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2B quadruped_mount) | Rig: quadruped_creature | Vinyl Chibi Diorama
// Features: Sloping woolly torso, 4-bone skinned trunk, sweeping tusks, digitigrade legs, tiered tundra carrier howdah

export const meta = {
    id: 'woolly_mammoth_tundra_carrier',
    name: 'Woolly Mammoth Tundra Carrier',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'cargo_carrier'],
    sceneTags: ['mount', 'mammoth', 'arctic', 'tundra', 'carrier', 'quadruped', 'woolly'],
    region: ['arctic_tundra'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tundra_russet', options: ['tundra_russet', 'glacier_silver', 'amber_nomad'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.78, min: 1.56, max: 1.98, step: 0.06 },
        tuskScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.3, step: 0.1 },
        carrierTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tundra Caravan Carrier', values: { colorway: 'tundra_russet', accentColor: '', bodyLength: 1.78, tuskScale: 1.0, carrierTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Tundra Calf', values: { colorway: 'tundra_russet', accentColor: '', bodyLength: 1.56, tuskScale: 0.75, carrierTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Arctic Howdah', values: { colorway: 'amber_nomad', accentColor: '#FF9E2C', bodyLength: 1.98, tuskScale: 1.25, carrierTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Aurora Night Watch', values: { colorway: 'glacier_silver', accentColor: '#00E5FF', bodyLength: 1.80, tuskScale: 1.05, carrierTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Scout Saddle Mammoth', values: { colorway: 'glacier_silver', accentColor: '#FF9E2C', bodyLength: 1.86, tuskScale: 1.15, carrierTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_expedition_rider', 'nordic_supply_sled', 'tundra_camp_tent', 'frost_forged_spear'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tundra_russet', 'glacier_silver', 'amber_nomad'], 'tundra_russet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.56, 1.98, 1.78);
    const tuskScale = clamp(options.tuskScale, 0.7, 1.3, 1.0);
    const carrierTier = clampInt(options.carrierTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tuskScale, carrierTier, nightMode, scale: S });

    const PALETTES = {
        tundra_russet: {
            coat: '#6E4630', coatDark: '#472B1C', belly: '#A88264', ivory: '#EFE5CE',
            blanket: '#B83C46', canopy: '#DFD4BC', wood: '#8B5E38', leather: '#4D3220',
            brass: '#D4A24C', iron: '#3E454E', glow: '#FF9E2C', eye: '#3B2818'
        },
        glacier_silver: {
            coat: '#6E7886', coatDark: '#424A56', belly: '#B8C2CE', ivory: '#F2EFE6',
            blanket: '#2B5EA8', canopy: '#E4ECF4', wood: '#6F5844', leather: '#3B3430',
            brass: '#BFC9D6', iron: '#2F3640', glow: '#00E5FF', eye: '#2C4A6E'
        },
        amber_nomad: {
            coat: '#7E5434', coatDark: '#4E321D', belly: '#C7A078', ivory: '#F5E9CE',
            blanket: '#C86D2D', canopy: '#E8DAC0', wood: '#7D4F2A', leather: '#52341F',
            brass: '#E2B14B', iron: '#3B4048', glow: '#FF9E2C', eye: '#4A3118'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tundra_russet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.45 * S,
        chestRy: 0.50 * S,
        hipY: 1.06 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.12 * S,
        deckFrontZ: -0.06 * S,
        deckRearZ: -bodyLength * 0.36 * S,
        headLen: 0.56 * S,
        craniumW: 0.38 * S,
        craniumH: 0.44 * S,
        neckH: 0.24 * S,
        neckFwd: 0.24 * S,
        tuskScale,
        carrierTier
    });

    const matCoat = makeMat('mat_mammoth_coat', 'organic_skin', { color: pal.coat, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matCoatDark = makeMat('mat_mammoth_coat_dark', 'organic_skin', { color: pal.coatDark, roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold' });
    const matBelly = makeMat('mat_mammoth_belly', 'organic_skin', { color: pal.belly, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matIvory = makeMat('mat_mammoth_ivory', 'secondary_trim', { color: pal.ivory, roughness: 0.36, metalness: 0.04, microKind: 'horn_bone' });
    const matBlanket = makeMat('mat_carrier_blanket', 'cloth_accent', { color: pal.blanket, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matCanopy = makeMat('mat_carrier_canopy', 'cloth_accent', { color: pal.canopy, roughness: 0.78, metalness: 0.02, microKind: 'cloth' });
    const matWood = makeMat('mat_carrier_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matLeather = makeMat('mat_carrier_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_carrier_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_carrier_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.82 });
    const matGlow = makeMat('mat_carrier_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_tundra_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.blanket;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.strokeStyle = pal.ivory;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.56, w * 0.22, Math.PI * 0.15, Math.PI * 0.85, true);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.68, h * 0.54);
        ctx.lineTo(w * 0.5, h * 0.46);
        ctx.lineTo(w * 0.32, h * 0.54);
        ctx.closePath();
        ctx.fillStyle = pal.brass;
        ctx.fill();
        ctx.fillStyle = pal.ivory;
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NORTH', w * 0.5, h * 0.76, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tundra_russet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mammoth_coat) matByName.mat_mammoth_coat.color.set(p.coat);
        if (matByName.mat_mammoth_coat_dark) matByName.mat_mammoth_coat_dark.color.set(p.coatDark);
        if (matByName.mat_mammoth_belly) matByName.mat_mammoth_belly.color.set(p.belly);
        if (matByName.mat_carrier_blanket) matByName.mat_carrier_blanket.color.set(p.blanket);
        if (matByName.mat_carrier_canopy) matByName.mat_carrier_canopy.color.set(p.canopy);
        if (matByName.mat_carrier_brass) matByName.mat_carrier_brass.color.set(p.brass);
        if (matByName.mat_carrier_glow) {
            matByName.mat_carrier_glow.color.set(g);
            setDayEmissive(matByName.mat_carrier_glow, g, 0.22);
            setNightEmissive(matByName.mat_carrier_glow, g, 1.45);
        }
    });

    // 1. Primary Skeleton Root & Sloping Woolly Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.92, 0.82, 0.11 * S, {
        proportionMode: 'chibi_steed', dorsalRidge: 0.08, sternalKeel: 0.10, bellyFlat: 0.14,
        muscleProfile: { pectoralBulge: 0.10, ribFluting: 0.03, flankTuck: 0.06, haunchFlare: 0.08 }
    });
    const torsoMesh = markNamedPart(makeMesh('mammoth_torso', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(18, 12), radialSeg: lodSeg(16, 12) }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Woolly shoulder hump & ventral countershading patches (strictly within [-halfL*0.80, +halfL*0.80])
    const humpGeo = makeSmoothBlob(0.32 * S, { wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 6), amp: 0.06, freq: 2.2, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.15, seed: 11 });
    const humpMesh = markNamedPart(makeMesh('mammoth_shoulder_hump', humpGeo, matCoatDark));
    humpMesh.position.set(0, sFront.topY - 0.14 * S, L.frontZ + 0.06 * S);
    bodyPivot.add(humpMesh);
    blendSeamNormals(humpMesh, null, torsoMesh, null, 0.08 * S);

    const bellyPatchGeo = makeCurvedPatch(L.chestRx * 1.15, L.len * 0.56, 0.035 * S, 1.35 / S, 0.25 / S, { segX: 6, segY: 4, oval: 0.85 });
    const bellyPatch = makeMesh('mammoth_belly_fleece', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.035 * S, 0.02 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    // Shaggy lower flank wool skirts + muscular scapula/haunch masses
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const skirtGeo = makeCurvedPatch(L.len * 0.64, 0.28 * S, 0.042 * S, 0.35 / S, 0.55 / S, { segX: 6, segY: 3, oval: 0.45 });
        const skirt = makeMesh(`mammoth_wool_skirt_${side}`, skirtGeo, matCoatDark);
        const sf = torsoSpec.evalSurfaceFrameAt(0.0 * S, sgn * 1.98, 0.005 * S);
        skirt.position.set(sf.pos[0], sf.pos[1] - 0.03 * S, sf.pos[2]);
        skirt.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.14);
        bodyPivot.add(skirt);

        const scapGeo = makeSmoothBlob(0.21 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.05, freq: 2.0, scaleX: 0.72, scaleY: 1.18, scaleZ: 1.05, seed: side === 'l' ? 21 : 22 });
        const scap = makeMesh(`mammoth_scapula_${side}`, scapGeo, matCoat);
        scap.position.set(sgn * (sFront.rx * 0.76), sFront.cy - 0.04 * S, L.frontZ);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.07 * S);

        const haunchGeo = makeSmoothBlob(0.19 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.05, freq: 2.0, scaleX: 0.74, scaleY: 1.12, scaleZ: 1.08, seed: side === 'l' ? 31 : 32 });
        const haunch = makeMesh(`mammoth_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.74), sRear.cy - 0.02 * S, L.rearZ);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.07 * S);
    }

    // 2. Massive Woolly Neck, High-Domed Cranium, Ears, Articulated Trunk & Sweeping Tusks
    const headSpec = {
        headProfile: 'default', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.22 * S, snoutH: 0.22 * S, snoutDrop: 0.06 * S, browRidge: 0.045 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'mammoth_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.30 * S, rMid: 0.26 * S, rTip: 0.22 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 26], y: [-35, 35], z: [-16, 16] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.22, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('mammoth_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matCoat, trim: matCoatDark, horn: matIvory }, {
        faceHost: headOffset, archetypeRole: 'default', irisColor: pal.eye, pupilShape: 'round',
        hasArticulatedJaw: false, skipNose: true
    });

    // Iconic woolly mammoth high-domed crown tuft
    const crownPt = evalCreatureHeadPoint(headSpec, 0.24, 0, 0.015 * S);
    const crownDomeGeo = makeSmoothBlob(0.18 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.08, freq: 2.5, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.0, seed: 44 });
    const crownDome = markNamedPart(makeMesh('mammoth_crown_tuft', crownDomeGeo, matCoatDark));
    crownDome.position.set(crownPt[0], crownPt[1] - 0.02 * S, crownPt[2]);
    headOffset.add(crownDome);

    // Compact furry tundra ears
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.30, sgn * 84, -0.02 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: [-18, 18] }
        }));
        const earGeo = makeRoundedBox(0.045 * S, 0.22 * S, 0.16 * S, 0.020 * S, 2, 2.3, 0.85);
        const earMesh = makeMesh(`mammoth_ear_${side}`, earGeo, matCoatDark);
        earMesh.position.set(sgn * 0.045 * S, -0.04 * S, -0.03 * S);
        earMesh.rotation.set(0.12, -sgn * 0.42, sgn * 0.24);
        earPivot.add(earMesh);
    }

    // 4-Bone Skinned Prehensile Trunk
    const trunkAnchor = [0, -0.05 * S, L.headLen * 0.68];
    const trunkPivot = markNamedPart(makeBonePivot('trunk_pivot', headOffset, trunkAnchor, {
        role: 'trunk_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-45, 35], y: [-35, 35], z: [-20, 20] }
    }));
    const trunkPts = [
        [0, 0.02 * S, -0.04 * S],
        [0, -0.18 * S, 0.14 * S],
        [0, -0.44 * S, 0.22 * S],
        [0, -0.68 * S, 0.20 * S],
        [0, -0.78 * S, 0.32 * S]
    ];
    const trunkRadii = [0.105 * S, 0.088 * S, 0.068 * S, 0.052 * S, 0.038 * S];
    const trunkRig = makeSkinnedTube('mammoth_trunk', trunkPts, trunkRadii, matCoat, {
        boneCount: 4, bonePrefix: 'trunk', parent: trunkPivot,
        tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(10, 8), normalHint: [0, 0, 1]
    });
    for (const b of trunkRig.bones) {
        registerJoint(b, { role: 'trunk_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-35, 45], y: [-30, 30] } });
    }
    const trunkTipGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.2, seed: 55 });
    const trunkTip = makeMesh('mammoth_trunk_tip', trunkTipGeo, matCoatDark);
    trunkRig.tipBone.add(trunkTip);

    // Sweeping Curved Mammoth Tusks (+ asymmetric right-tusk brass repair band)
    const tuskSocketLathe = makeLatheProfile([
        [0, -0.02 * S], [0.062 * S, -0.02 * S], [0.070 * S, 0.015 * S], [0.058 * S, 0.05 * S], [0, 0.05 * S]
    ], lodSeg(12, 8));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ts = L.tuskScale;
        const rShort = side === 'r' ? 0.94 : 1.0;
        const baseX = sgn * 0.115 * S;
        const baseY = -0.105 * S;
        const baseZ = L.headLen * 0.56;
        const tuskPts = [
            [baseX, baseY, baseZ - 0.04 * S],
            [baseX + sgn * 0.14 * S * ts, baseY - 0.14 * S * ts, baseZ + 0.24 * S * ts],
            [baseX + sgn * 0.28 * S * ts, baseY - 0.18 * S * ts, baseZ + 0.54 * S * ts * rShort],
            [baseX + sgn * 0.30 * S * ts, baseY + 0.04 * S * ts, baseZ + 0.74 * S * ts * rShort],
            [baseX + sgn * 0.18 * S * ts, baseY + 0.32 * S * ts * rShort, baseZ + 0.78 * S * ts * rShort]
        ];
        const tuskRadii = [0.054 * S, 0.050 * S, 0.042 * S, 0.028 * S, 0.008 * S];
        const tuskMesh = markNamedPart(makeMesh(`mammoth_tusk_${side}`, makeTaperedTube(tuskPts, tuskRadii, lodSeg(16, 10), lodSeg(10, 8)), matIvory));
        headOffset.add(tuskMesh);

        const collar = makeMesh(`mammoth_tusk_collar_${side}`, tuskSocketLathe, matLeather);
        collar.position.set(baseX, baseY, baseZ);
        collar.rotation.set(Math.PI * 0.45, sgn * 0.32, 0);
        headOffset.add(collar);

        if (side === 'r' || carrierTier >= 3) {
            const bandGeo = makeLatheProfile([
                [0, -0.022 * S], [0.048 * S, -0.022 * S], [0.052 * S, 0], [0.048 * S, 0.022 * S], [0, 0.022 * S]
            ], lodSeg(10, 8));
            const band = makeMesh(`mammoth_tusk_band_${side}`, bandGeo, matBrass);
            band.position.set(tuskPts[2][0], tuskPts[2][1], tuskPts[2][2]);
            band.rotation.set(Math.PI * 0.32, sgn * 0.22, 0);
            headOffset.add(band);
        }
    }

    // Head Chamfron & Runic Forehead Gem (Tier >= 2)
    if (carrierTier >= 2) {
        const chamfron = markNamedPart(makeMesh('mammoth_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.24, tEnd: 0.74, clearance: 0.014 * S, thickness: 0.018 * S, spanAngleDeg: 70
        }), matBrass));
        headOffset.add(chamfron);
        const browPt = evalCreatureHeadPoint(headSpec, 0.44, 0, 0.042 * S);
        const browBezel = makeMesh('mammoth_brow_bezel', makeRoundedBox(0.072 * S, 0.072 * S, 0.032 * S, 0.012 * S, 1, 2.4), matIron);
        browBezel.position.set(...browPt);
        browBezel.rotation.x = 0.26;
        headOffset.add(browBezel);
        const browGem = makeMesh('mammoth_brow_gem', makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.7 }), matGlow);
        browGem.position.set(browPt[0], browPt[1] + 0.004 * S, browPt[2] + 0.014 * S);
        headOffset.add(browGem);
    }

    // 3. Four Pillar-Like Quadruped Legs (+X Sign Law, Zero Inverted Knees/Hocks)
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.06 * S;
    let rearLegLen = L.hipY - 0.06 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 8 : -16;
        const lowerX = isFront ? -10 : 34;
        const ankleX = isFront ? 2 : -18;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.44 + Math.cos(a2) * 0.34 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.24;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop; else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.44, lowerLen: totalDrop * 0.34, tarsusLen: totalDrop * 0.22,
                rTop: 0.155 * S, rJoint: 0.122 * S, rEnd: 0.112 * S, chubbyFlare: 0.22,
                profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.70), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const foot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'equine_hoof', { primary: matCoatDark, claw: matIvory }, { scale: S * 1.45 });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);

            // 3 chunky mammoth ivory toenails per foot
            for (const toeAng of [-0.42, 0, 0.42]) {
                const nail = makeMesh(`toenail_${prefix}${side}_${Math.round((toeAng + 1) * 10)}`, makeRoundedBox(0.036 * S, 0.034 * S, 0.032 * S, 0.012 * S, 1, 2.4), matIvory);
                nail.position.set(Math.sin(toeAng) * 0.095 * S, 0.018 * S, Math.cos(toeAng) * 0.105 * S);
                nail.rotation.y = toeAng;
                foot.add(nail);
            }

            if (carrierTier >= 3) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.84,
                    clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.016 * S
                });
                leg.lowerAttachFrame.add(makeMesh(`leg_wrap_${prefix}${side}`, cuffGeo, matLeather));
            }
        }
    }

    // 4. Woolly Tufted Tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'mammoth_tail', zAttach: -L.halfL * 0.80,
        points: [[0, 0, 0], [0, -0.18 * S, -0.14 * S], [0, -0.40 * S, -0.17 * S]],
        radii: [0.056 * S, 0.040 * S, 0.026 * S], boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 26], y: [-30, 30] } });
    }
    const tailTuft = makeMesh('mammoth_tail_tuft', makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9, seed: 66 }), matCoatDark);
    tailTuft.position.set(0, -0.04 * S, 0);
    tailRes.tipBone.add(tailTuft);

    // 5. Tiered Tundra Carrier Rig (Tier 1: Saddle + Bedroll | Tier 2: Cargo Rack + Panniers + Lantern | Tier 3: Howdah Canopy + Banner)
    if (carrierTier >= 1) {
        const saddlePad = markNamedPart(makeMesh('carrier_saddle_pad', makeConformedSaddlePad(torsoSpec, L.deckRearZ, L.saddleZ + 0.28 * S, {
            thickness: 0.028 * S, clearance: 0.012 * S, spanAngleDeg: 118
        }), matBlanket));
        bodyPivot.add(saddlePad);

        // Belly cinch girth strap
        const girthPts = [];
        const girthSegs = 18;
        for (let i = 0; i < girthSegs; i++) {
            const ang = (i / girthSegs) * Math.PI * 2;
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ, ang, 0.018 * S));
        }
        bodyPivot.add(makeMesh('carrier_girth_strap', makeTaperedTube(girthPts, 0.022 * S, lodSeg(20, 14), 6, { closed: true, profile: 'strap', aspect: 2.2 }), matLeather));

        // Low rear cantle cushion (safely aft of riderSeatZ - 0.14 * S)
        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.19 * S, 0, 0.036 * S);
        const cantle = makeMesh('carrier_saddle_cantle', makeRoundedBox(0.36 * S, 0.095 * S, 0.10 * S, 0.032 * S, 2, 2.4), matLeather);
        cantle.position.set(...cantlePt);
        cantle.rotation.x = -0.18;
        bodyPivot.add(cantle);

        // Hero asymmetric rolled flank bedroll (right flank)
        buildSaddleBedroll('carrier_bedroll_r', torsoSpec, { cloth: matCanopy, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.28 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (carrierTier >= 2) {
        // Rear timber carrier cargo platform (strictly aft of rider seat clearance zone)
        const deckCenterZ = (L.deckFrontZ + L.deckRearZ) * 0.5;
        const deckD = Math.abs(L.deckFrontZ - L.deckRearZ);
        const deckW = 0.68 * S;
        const deckBasePt = torsoSpec.evalSurfaceAt(deckCenterZ, 0, 0.048 * S);
        const deckY = deckBasePt[1] + 0.035 * S;

        const deckMesh = markNamedPart(makeMesh('carrier_cargo_deck', makeRoundedBox(deckW, 0.055 * S, deckD, 0.014 * S, 2, 2.3), matWood));
        deckMesh.position.set(0, deckY, deckCenterZ);
        bodyPivot.add(deckMesh);

        // Timber mounting cradles anchoring deck into torso
        for (const zOff of [-deckD * 0.34, deckD * 0.34]) {
            for (const sgn of [-1, 1]) {
                const flankPt = torsoSpec.evalSurfaceAt(deckCenterZ + zOff, sgn * 0.72, -0.025 * S);
                makeStrutBetween(`deck_brace_${sgn > 0 ? 'l' : 'r'}_${zOff > 0 ? 'f' : 'r'}`, flankPt, [sgn * deckW * 0.42, deckY, deckCenterZ + zOff], 0.024 * S, matWood, { parent: bodyPivot, embed: 0.02 * S });
            }
        }

        // Rear timber cargo chest + circular Tundra clan crest decal (visible from back_34 & top_down)
        const chestMesh = markNamedPart(makeMesh('carrier_supply_chest', makeRoundedBox(deckW * 0.78, 0.24 * S, deckD * 0.62, 0.022 * S, 2, 2.35), matWood));
        chestMesh.position.set(0, deckY + 0.14 * S, deckCenterZ - 0.04 * S);
        bodyPivot.add(chestMesh);

        const chestTrim = makeMesh('carrier_chest_strap', makeRoundedBox(deckW * 0.80, 0.045 * S, deckD * 0.64, 0.010 * S, 1, 2.4), matIron);
        chestTrim.position.set(0, deckY + 0.18 * S, deckCenterZ - 0.04 * S);
        bodyPivot.add(chestTrim);

        mountSurfaceDecal('carrier_clan_emblem', chestMesh, decalCrest, [0.18 * S, 0.18 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: bodyPivot
        });

        // Side flank wooden panniers / supply satchels
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pf = torsoSpec.evalSurfaceFrameAt(deckCenterZ + (side === 'l' ? 0.04 * S : -0.02 * S), sgn * 1.18, 0.055 * S);
            const pannier = markNamedPart(makeMesh(`carrier_pannier_${side}`, makeRoundedBox(0.14 * S, 0.24 * S, 0.30 * S, 0.022 * S, 2, 2.4), matLeather));
            pannier.position.set(...pf.pos);
            pannier.rotation.set(0, 0, -sgn * 0.28 + (rand() - 0.5) * 0.04);
            bodyPivot.add(pannier);
            const clasp = makeMesh(`carrier_pannier_clasp_${side}`, makeRoundedBox(0.032 * S, 0.055 * S, 0.055 * S, 0.008 * S, 1, 2.4), matBrass);
            clasp.position.set(sgn * 0.068 * S, 0.03 * S, 0);
            pannier.add(clasp);
        }

        // Asymmetric hanging brass expedition lantern on left rear carrier arm
        const lanternPostTop = [deckW * 0.52, deckY + 0.34 * S, L.deckRearZ + 0.05 * S];
        makeStrutBetween('lantern_arm_l', [deckW * 0.42, deckY + 0.01 * S, L.deckRearZ + 0.05 * S], lanternPostTop, 0.020 * S, matIron, { parent: bodyPivot, embed: 0.02 * S });
        const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', bodyPivot, [lanternPostTop[0] + 0.05 * S, lanternPostTop[1] - 0.02 * S, lanternPostTop[2]], {
            role: 'lantern_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-28, 28], z: [-24, 24] }
        }));
        const lanternCap = makeMesh('lantern_cap', makeLatheProfile([[0, 0], [0.055 * S, -0.02 * S], [0.042 * S, -0.05 * S], [0, -0.05 * S]], 10), matBrass);
        lanternPivot.add(lanternCap);
        const lanternCore = makeMesh('lantern_core', makeRoundedBox(0.062 * S, 0.095 * S, 0.062 * S, 0.018 * S, 1, 2.5), matGlow);
        lanternCore.position.set(0, -0.095 * S, 0);
        lanternPivot.add(lanternCore);
        const lanternBase = makeMesh('lantern_base', makeRoundedBox(0.072 * S, 0.022 * S, 0.072 * S, 0.008 * S, 1, 2.4), matBrass);
        lanternBase.position.set(0, -0.148 * S, 0);
        lanternPivot.add(lanternBase);

        // Tier 3: Full Arctic Howdah Canopy Arch + Asymmetric Clan Banner Mast
        if (carrierTier >= 3) {
            const roofH = 0.58 * S;
            const postX = deckW * 0.44;
            for (const [zTag, zP] of [['f', L.deckFrontZ - 0.04 * S], ['r', L.deckRearZ + 0.05 * S]]) {
                for (const sgn of [-1, 1]) {
                    makeStrutBetween(`howdah_post_${sgn > 0 ? 'l' : 'r'}_${zTag}`, [sgn * postX, deckY, zP], [sgn * postX, deckY + roofH, zP], 0.026 * S, matWood, { parent: bodyPivot, embed: 0.02 * S });
                }
                const archPts = [
                    [-postX, deckY + roofH - 0.02 * S, zP],
                    [-postX * 0.55, deckY + roofH + 0.14 * S, zP],
                    [0, deckY + roofH + 0.18 * S, zP],
                    [postX * 0.55, deckY + roofH + 0.14 * S, zP],
                    [postX, deckY + roofH - 0.02 * S, zP]
                ];
                bodyPivot.add(makeMesh(`howdah_arch_${zTag}`, makeTaperedTube(archPts, 0.022 * S, 12, 8), matWood));
            }
            const canopyGeo = makeSubdividedSheet(deckW * 1.12, deckD * 1.04, 0.020 * S, {
                segX: 10, segY: 6, wrapCurvX: 1.55 / S, pleatAmp: 0.010 * S, pleatCount: 4, centered: true
            });
            const canopy = markNamedPart(makeMesh('howdah_canopy', canopyGeo, matCanopy));
            canopy.position.set(0, deckY + roofH + 0.19 * S, deckCenterZ);
            canopy.rotation.x = Math.PI * 0.5;
            bodyPivot.add(canopy);

            // Asymmetric rear-right clan banner mast
            const mastX = -postX - 0.04 * S;
            const mastZ = L.deckRearZ + 0.04 * S;
            makeStrutBetween('howdah_banner_mast', [mastX, deckY, mastZ], [mastX, deckY + roofH + 0.52 * S, mastZ], 0.018 * S, matIron, { parent: bodyPivot, embed: 0.02 * S });
            const flagGeo = makeSubdividedSheet(0.28 * S, 0.18 * S, 0.010 * S, { segX: 6, segY: 3, bottomWidthRatio: 0.72, pleatAmp: 0.014 * S, pleatCount: 2, centered: false });
            const flagMesh = makeMesh('howdah_banner_flag', flagGeo, matBlanket);
            flagMesh.position.set(mastX, deckY + roofH + 0.46 * S, mastZ - 0.01 * S);
            flagMesh.rotation.y = Math.PI * 0.5;
            bodyPivot.add(flagMesh);
        }
    }

    // 6. Mandatory Mount Sockets, Swinging Stirrups & Analytical Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, carrierTier >= 1 ? 0.042 * S : 0.018 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = markNamedPart(mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.03 * S), sMid.cy + 0.08 * S, L.saddleZ + 0.06 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        }));
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.024 * S, 0.36 * S, 0.034 * S, 0.008 * S, 1, 2.4), matLeather);
        strap.position.set(0, -0.18 * S, 0);
        stPivot.add(strap);
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.036 * S, 0.095 * S, 0.095 * S, 0.012 * S, 1, 2.5), matBrass);
        iron.position.set(0, -0.36 * S, 0);
        stPivot.add(iron);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.38 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.14 * S, -0.06 * S, L.headLen * 0.52], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, torsoSpec.evalSurfaceAt(L.saddleZ - 0.24 * S, sgn * 1.15, 0.06 * S), [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [crownPt[0], crownPt[1] + 0.15 * S, crownPt[2]], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', trunkRig.tipBone, [0, -0.04 * S, 0.04 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_mammoth_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_mammoth_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.38 * S).toFixed(4))
        }
    });
}