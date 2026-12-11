// Asset: moose | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_mount) | Rig: quadruped_creature
// License: MIT

export const meta = {
    id: 'moose',
    name: 'Bull Moose',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['moose', 'elk', 'deer', 'forest', 'wildlife', 'mount', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'taiga_bull', options: ['taiga_bull', 'frost_albino', 'autumn_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.54, min: 1.36, max: 1.72, step: 0.06 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.35, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Taiga Bull Moose', values: { colorway: 'taiga_bull', accentColor: '', bodyLength: 1.54, hornOrCrestScale: 1.0, armorTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Forager', values: { colorway: 'autumn_timber', accentColor: '', bodyLength: 1.36, hornOrCrestScale: 0.65, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Forest Warden', values: { colorway: 'taiga_bull', accentColor: '', bodyLength: 1.72, hornOrCrestScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Aurora Spirit Moose', values: { colorway: 'frost_albino', accentColor: '#00E5FF', bodyLength: 1.58, hornOrCrestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Saddled Expedition Bull', values: { colorway: 'autumn_timber', accentColor: '#FF9E2C', bodyLength: 1.60, hornOrCrestScale: 0.90, armorTier: 2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['grizzly_bear', 'timber_wolf', 'pine_forest_tree', 'wooden_camp_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, makeOffsetGroup, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures, evalCreatureHeadPoint,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['taiga_bull', 'frost_albino', 'autumn_timber'], 'taiga_bull');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.36, 1.72, 1.54);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.65, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        taiga_bull: {
            coat: '#4E3424', dorsal: '#332117', belly: '#8C6D53', antler: '#DFCFAF',
            antlerTip: '#FFF6E5', leather: '#6B4226', cloth: '#2E6F40', metal: '#D4A24C', glow: '#FF9E2C'
        },
        frost_albino: {
            coat: '#E6ECEF', dorsal: '#C5D1DB', belly: '#F7FAFC', antler: '#D8E8F2',
            antlerTip: '#FFFFFF', leather: '#525964', cloth: '#2F6FD6', metal: '#B8C4D0', glow: '#00E5FF'
        },
        autumn_timber: {
            coat: '#6E4228', dorsal: '#422616', belly: '#A87E5B', antler: '#D4BC94',
            antlerTip: '#F5E8CE', leather: '#5A3A22', cloth: '#C93B4B', metal: '#D4A24C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.taiga_bull;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.33 * S,
        chestRy: 0.39 * S,
        hipY: 0.94 * S,
        frontZ: bodyLength * 0.32 * S,
        rearZ: -bodyLength * 0.32 * S,
        humpZ: bodyLength * 0.25 * S,
        saddleZ: -0.02 * S,
        headLen: 0.50 * S,
        craniumW: 0.22 * S,
        craniumH: 0.24 * S,
        snoutW: 0.145 * S,
        snoutH: 0.155 * S,
        snoutDrop: 0.052 * S,
        neckH: 0.46 * S,
        neckFwd: 0.38 * S,
        antlerS: hornOrCrestScale * S,
        armorTier,
        rRune: 0.024 * S
    });

    const matCoat = makeMat('mat_moose_coat', 'primary_surface', {
        color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle', weathering: 'subtle'
    });
    const matDorsal = makeMat('mat_moose_dorsal', 'organic_skin', {
        color: pal.dorsal, roughness: 0.72, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matBelly = makeMat('mat_moose_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.68, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matAntler = makeMat('mat_moose_antler', 'stone_mineral', {
        color: pal.antler, roughness: 0.48, metalness: 0.04, microKind: 'horn_bone'
    });
    const matAntlerTip = makeMat('mat_moose_antler_tip', 'wood_natural', {
        color: pal.antlerTip, roughness: 0.38, metalness: 0.05, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_moose_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_moose_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_moose_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_moose_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalBadgeMat = makeCanvasDecal('mat_moose_pack_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3A2416';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.72, h * 0.62);
        ctx.lineTo(w * 0.58, h * 0.62);
        ctx.lineTo(w * 0.68, h * 0.78);
        ctx.lineTo(w * 0.32, h * 0.78);
        ctx.lineTo(w * 0.42, h * 0.62);
        ctx.lineTo(w * 0.28, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('NORTH', w * 0.5, h * 0.90, w * 0.65);
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.taiga_bull;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_moose_coat) matByName.mat_moose_coat.color.set(p.coat);
        if (matByName.mat_moose_dorsal) matByName.mat_moose_dorsal.color.set(p.dorsal);
        if (matByName.mat_moose_belly) matByName.mat_moose_belly.color.set(p.belly);
        if (matByName.mat_moose_antler) matByName.mat_moose_antler.color.set(p.antler);
        if (matByName.mat_moose_antler_tip) matByName.mat_moose_antler_tip.color.set(p.antlerTip);
        if (matByName.mat_moose_leather) matByName.mat_moose_leather.color.set(p.leather);
        if (matByName.mat_moose_cloth) matByName.mat_moose_cloth.color.set(p.cloth);
        if (matByName.mat_moose_metal) matByName.mat_moose_metal.color.set(p.metal);
        if (matByName.mat_moose_glow) {
            matByName.mat_moose_glow.color.set(g);
            setDayEmissive(matByName.mat_moose_glow, g, 0.22);
            setNightEmissive(matByName.mat_moose_glow, g, 1.45);
        }
    });

    // 1. Root Body Pivot & 3-Zone Anatomical Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.86, 0.88, 0.05 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.14,
        bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.06, flankTuck: 0.12, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('moose_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 28, radialSeg: 20 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sHump = torsoSpec.evalAtZ(L.humpZ);

    // Signature Moose Shoulder Hump & Shaggy Dorsal Mane Cape
    const humpGeo = makeSmoothBlob(0.24 * S, { wSeg: 14, hSeg: 10, scaleX: 0.86, scaleY: 0.68, scaleZ: 1.32, amp: 0.04, freq: 3 });
    const humpMesh = markNamedPart(makeMesh('moose_shoulder_hump', humpGeo, matDorsal));
    humpMesh.position.set(0, sHump.topY - 0.04 * S, L.humpZ);
    bodyPivot.add(humpMesh);
    blendSeamNormals(humpMesh, null, torsoMesh, null, 0.06 * S);

    // Shaggy Shoulder-Cape Tufting along hump (strictly forward of rider seat clearance |z - saddleZ| > 0.16*S)
    for (let i = 0; i < 3; i++) {
        const zTuft = L.humpZ + (0.12 - i * 0.09) * S;
        if (Math.abs(zTuft - L.saddleZ) <= 0.16 * S) continue;
        const sT = torsoSpec.evalAtZ(zTuft);
        const tuftGeo = makeCurvedPatch((0.28 - i * 0.03) * S, 0.14 * S, 0.022 * S, 2.2, 0.6, { segX: 6, segY: 3, oval: 0.7 });
        const tuft = makeMesh(`moose_hump_mane_${i + 1}`, tuftGeo, matDorsal);
        tuft.position.set(0, sT.topY + 0.055 * S - i * 0.012 * S, zTuft);
        tuft.rotation.x = -Math.PI * 0.42;
        bodyPivot.add(tuft);
    }

    // Countershaded Ventral Belly Fur Patches (strictly within [-0.85*halfL, +0.85*halfL])
    for (let i = 0; i < 4; i++) {
        const zBelly = (-0.42 + i * 0.28) * L.halfL;
        const sB = torsoSpec.evalAtZ(zBelly);
        const bellyGeo = makeCurvedPatch(sB.rx * 1.05, 0.24 * S, 0.016 * S, 1.8, 0.3, { segX: 6, segY: 3, oval: 0.65 });
        const bellyPatch = makeMesh(`moose_belly_fur_${i + 1}`, bellyGeo, matBelly);
        bellyPatch.position.set(0, sB.botY + 0.008 * S, zBelly);
        bellyPatch.rotation.x = Math.PI * 0.5;
        bodyPivot.add(bellyPatch);
    }

    // Static Scapula & Haunch Musculature Blobs on body_pivot
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const scapGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, scaleX: 0.62, scaleY: 1.15, scaleZ: 0.95, amp: 0.03 });
        const scapMesh = makeMesh(`moose_scapula_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.78), sFront.cy + 0.04 * S, L.frontZ);
        bodyPivot.add(scapMesh);
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.045 * S);

        const haunchGeo = makeSmoothBlob(0.15 * S, { wSeg: 10, hSeg: 8, scaleX: 0.66, scaleY: 1.18, scaleZ: 1.02, amp: 0.03 });
        const haunchMesh = makeMesh(`moose_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.76), sRear.cy + 0.05 * S, L.rearZ);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.045 * S);
    }

    // 2. Neck, Bell (Dewlap), Craniofacial Loft & Broad Palmate Antlers
    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: L.snoutDrop,
        browRidge: 0.024 * S,
        cheekboneFlare: 0.022 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'moose_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.185 * S, rMid: 0.155 * S, rTip: 0.115 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Dorsal Neck Mane Ruff & Ventral Throat Tufts via neck surface evaluators
    for (const uVal of [0.22, 0.52]) {
        const dInfo = neckRes.evalNeckAt(uVal, 0.016 * S);
        const ruffGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 0.65, scaleZ: 1.35, amp: 0.05 });
        const ruff = makeMesh(`moose_neck_ruff_${Math.round(uVal * 10)}`, ruffGeo, matDorsal);
        ruff.position.set(...dInfo.localPos);
        dInfo.bone.add(ruff);
    }

    // Signature Moose Throat "Bell" (Hanging Dewlap under throat at u = 0.58)
    const bellSurface = neckRes.evalNeckSurfaceAt(0.58, Math.PI, -0.012 * S);
    const dewlapPivot = mountPivotAtLocal('dewlap_pivot', bellSurface.bone, bellSurface.localPos, {
        role: 'secondary_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-20, 25], z: [-22, 22] }
    });
    const dewlapGeo = makeTaperedTube(
        [[0, 0.02 * S, 0], [0, -0.08 * S, 0.015 * S], [0, -0.19 * S, -0.01 * S]],
        [0.048 * S, 0.056 * S, 0.022 * S],
        8, 8, { profile: 'ribbon', aspect: 1.55, normalHint: [0, 0, 1] }
    );
    dewlapPivot.add(markNamedPart(makeMesh('moose_throat_bell', dewlapGeo, matDorsal)));

    // Head Pivot & Downward Equine/Cervid Pitch Offset
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headPitchRad = 0.78;
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [headPitchRad, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('moose_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matCoat, primary: matCoat, trim: matDorsal, nostril: matDorsal },
        { faceHost: headOffset, archetypeRole: 'equine_horse', pupilShape: 'horizontal', irisColor: '#3B2314', hasArticulatedJaw: false }
    );

    // Bulbous Roman-Nose Moose Muzzle Bridge Overlay (embedded cleanly into upper snout)
    const muzzleBulbPt = evalCreatureHeadPoint(headSpec, 0.74, 0, -0.018 * S);
    const muzzleBulbGeo = makeSmoothBlob(0.076 * S, { wSeg: 10, hSeg: 8, scaleX: 0.92, scaleY: 0.78, scaleZ: 1.35, amp: 0.03 });
    const muzzleBulb = markNamedPart(makeMesh('moose_muzzle_bulb', muzzleBulbGeo, matBelly));
    muzzleBulb.position.set(muzzleBulbPt[0], muzzleBulbPt[1] - 0.008 * S, muzzleBulbPt[2]);
    headOffset.add(muzzleBulb);

    // Articulated Cervid Ears (counter-pitched by -headPitch * 0.78 so ears stand upright)
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.18, sgn * 56, -0.012 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_perk', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 30], z: [-25, 25] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, {
            rot: [-headPitchRad * 0.78, sgn * 0.28, -sgn * 0.48],
            pos: [0, 0, 0]
        });
        const earPts = [
            [0, 0, 0],
            [sgn * 0.025 * S, 0.075 * S, -0.01 * S],
            [sgn * 0.045 * S, 0.155 * S, -0.018 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.026 * S, 0.042 * S, 0.016 * S], 8, 8, {
            profile: 'd_trim', aspect: 0.55, normalHint: [0, 0, 1]
        });
        earOffset.add(markNamedPart(makeMesh(`moose_ear_${side}`, earGeo, matCoat)));

        const innerEarGeo = makeTaperedTube(
            [[0, 0.02 * S, 0.008 * S], [sgn * 0.032 * S, 0.125 * S, -0.004 * S]],
            [0.014 * S, 0.022 * S], 6, 6, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 0, 1] }
        );
        earOffset.add(makeMesh(`moose_ear_inner_${side}`, innerEarGeo, matBelly));
    }

    // Grand Palmate Moose Antlers (Beam + Broad Scoop + Brow & Crown Tines + Hero Asymmetric Battle Notch)
    const antlerPalmPts2D = [
        [0.00 * L.antlerS, -0.06 * L.antlerS],
        [0.08 * L.antlerS, -0.11 * L.antlerS],
        [0.22 * L.antlerS, -0.09 * L.antlerS],
        [0.32 * L.antlerS, -0.01 * L.antlerS],
        [0.34 * L.antlerS, 0.14 * L.antlerS],
        [0.25 * L.antlerS, 0.24 * L.antlerS],
        [0.11 * L.antlerS, 0.22 * L.antlerS],
        [0.02 * L.antlerS, 0.10 * L.antlerS]
    ];

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const pediclePt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 38, -0.014 * S);
        const antlerRoot = makeOffsetGroup(headOffset, `antler_${side}_group`, {
            rot: [-headPitchRad * 0.82, 0, 0],
            pos: pediclePt
        });

        // Pedicle & Main Beam sweeping outward (+X/-X), upward (+Y), and slightly aft (-Z)
        const beamPts = [
            [0, 0, 0],
            [sgn * 0.085 * L.antlerS, 0.045 * L.antlerS, -0.015 * L.antlerS],
            [sgn * 0.175 * L.antlerS, 0.115 * L.antlerS, -0.045 * L.antlerS]
        ];
        const beamGeo = makeTaperedTube(beamPts, [0.032 * L.antlerS, 0.028 * L.antlerS, 0.036 * L.antlerS], 8, 8);
        antlerRoot.add(markNamedPart(makeMesh(`moose_antler_beam_${side}`, beamGeo, matAntler)));

        // Forward Brow Tine Fork (2 points per side)
        const browTinePts = [
            [sgn * 0.075 * L.antlerS, 0.04 * L.antlerS, -0.01 * L.antlerS],
            [sgn * 0.135 * L.antlerS, 0.085 * L.antlerS, 0.085 * L.antlerS],
            [sgn * 0.155 * L.antlerS, 0.145 * L.antlerS, 0.155 * L.antlerS]
        ];
        const browTineGeo = makeTaperedTube(browTinePts, [0.022 * L.antlerS, 0.016 * L.antlerS, 0.006 * L.antlerS], 7, 7);
        antlerRoot.add(makeMesh(`moose_antler_brow_tine_${side}`, browTineGeo, matAntlerTip));

        // Broad Palmate Dish Scoop
        const palmGeo = makeBeveledExtrude(antlerPalmPts2D, 0.026 * L.antlerS, 0.008 * L.antlerS, {
            axis: 'z', cornerRadius: 0.022 * L.antlerS, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
        });
        const palmMesh = markNamedPart(makeMesh(`moose_antler_palm_${side}`, palmGeo, matAntler));
        palmMesh.position.set(sgn * 0.155 * L.antlerS, 0.105 * L.antlerS, -0.045 * L.antlerS);
        palmMesh.rotation.set(0.32, sgn === 1 ? -0.35 : Math.PI + 0.35, sgn * 0.24);
        antlerRoot.add(palmMesh);

        // 4 Outer Crown Tines radiating from the palmate paddle rim (Right outer tine is battle-chipped shorter for Hero Asymmetry!)
        const tineConfigs = [
            { u: 0.24, v: -0.04, dx: 0.11, dy: 0.10, dz: 0.07 },
            { u: 0.31, v: 0.06, dx: 0.14, dy: 0.13, dz: 0.02 },
            { u: 0.28, v: 0.18, dx: 0.12, dy: 0.15, dz: -0.05 },
            { u: 0.15, v: 0.21, dx: 0.06, dy: 0.14, dz: -0.09 }
        ];
        for (let tIdx = 0; tIdx < tineConfigs.length; tIdx++) {
            const tc = tineConfigs[tIdx];
            const isBrokenTip = side === 'r' && tIdx === 2;
            const lenMul = isBrokenTip ? 0.52 : 1.0;
            const rTip = isBrokenTip ? 0.012 * L.antlerS : 0.006 * L.antlerS;
            const x0 = sgn * (0.155 + tc.u * 0.78) * L.antlerS;
            const y0 = (0.105 + tc.v * 0.82) * L.antlerS;
            const z0 = (-0.045 - tc.u * 0.18) * L.antlerS;
            const tinePts = [
                [x0, y0, z0],
                [x0 + sgn * tc.dx * 0.55 * lenMul * L.antlerS, y0 + tc.dy * 0.52 * lenMul * L.antlerS, z0 + tc.dz * 0.5 * lenMul * L.antlerS],
                [x0 + sgn * tc.dx * lenMul * L.antlerS, y0 + tc.dy * lenMul * L.antlerS, z0 + tc.dz * lenMul * L.antlerS]
            ];
            const tineGeo = makeTaperedTube(tinePts, [0.021 * L.antlerS, 0.015 * L.antlerS, rTip], 6, 7);
            antlerRoot.add(makeMesh(`moose_antler_tine_${side}_${tIdx + 1}`, tineGeo, matAntlerTip));
        }

        // Tier >= 2: Brass Antler Pedicle Cuffs & Glowing Forest Rune Stones
        if (L.armorTier >= 2) {
            const cuffGeo = makeLatheProfile([
                [0, -0.018 * L.antlerS],
                [0.038 * L.antlerS, -0.018 * L.antlerS],
                [0.041 * L.antlerS, 0],
                [0.036 * L.antlerS, 0.018 * L.antlerS],
                [0, 0.018 * L.antlerS]
            ], 12);
            const cuffMesh = makeMesh(`moose_antler_cuff_${side}`, cuffGeo, matMetal);
            cuffMesh.position.set(sgn * 0.055 * L.antlerS, 0.028 * L.antlerS, -0.008 * L.antlerS);
            cuffMesh.rotation.z = -sgn * 0.95;
            antlerRoot.add(cuffMesh);
        }
    }

    // Hero Asymmetric Accent #1: Braided Ranger Feather & Rune Charm hanging under Left Antler Beam
    const charmAnchor = evalCreatureHeadPoint(headSpec, 0.24, 38, -0.014 * S);
    const charmGroup = makeOffsetGroup(headOffset, 'antler_charm_l_offset', {
        rot: [-headPitchRad * 0.82, 0, 0],
        pos: [charmAnchor[0] + 0.11 * L.antlerS, charmAnchor[1] + 0.03 * L.antlerS, charmAnchor[2] - 0.02 * L.antlerS]
    });
    const charmCordGeo = makeRoundedBox(0.014 * S, 0.095 * S, 0.014 * S, 0.005 * S, 1, 2.2);
    const charmCord = makeMesh('moose_antler_charm_cord_l', charmCordGeo, matLeather);
    charmCord.position.set(0, -0.045 * S, 0);
    charmGroup.add(charmCord);
    const charmGemGeo = makeSmoothBlob(L.rRune, { wSeg: 8, hSeg: 6, scaleX: 0.75, scaleY: 1.35, scaleZ: 0.55 });
    const charmGem = makeMesh('moose_antler_charm_gem_l', charmGemGeo, matGlow);
    charmGem.position.set(0, -0.10 * S, 0);
    charmGroup.add(charmGem);

    // Conformed Head Chamfron & Forehead Beacon (Tier >= 3)
    if (L.armorTier >= 3) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.18, tEnd: 0.74, clearance: 0.012 * S, thickness: 0.012 * S, crestHeight: 0.014 * S, spanAngleDeg: 70
        });
        headOffset.add(markNamedPart(makeMesh('moose_head_chamfron', chamfronGeo, matMetal)));

        const browLampPt = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.044 * S);
        const browGemGeo = makeRoundedBox(0.038 * S, 0.046 * S, 0.024 * S, 0.009 * S, 1, 2.4);
        const browGem = makeMesh('moose_brow_beacon', browGemGeo, matGlow);
        browGem.position.set(...browLampPt);
        headOffset.add(browGem);
    }

    // 3. Four Digitigrade Skinned Limbs with +X/-X Sign Law & Cloven Hooves
    const deg = Math.PI / 180;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 38;
        const ankleX = isFront ? -8 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.06 * S) / Math.max(0.6, cosSum);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.115 : 0.125) * S,
                rJoint: 0.074 * S,
                rEnd: 0.056 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            // Light Stocking Leg Greave / Fur Wrap on Lower Leg
            const stockingGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.20, yEndFrac: 0.88,
                clearance: 0.009 * S, flareTop: 0.008 * S, flareBot: 0.012 * S
            });
            leg.lowerAttachFrame.add(makeMesh(`moose_leg_stocking_${prefix}${side}`, stockingGeo, L.armorTier >= 3 ? matMetal : matBelly));

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matBelly, claw: matDorsal, trim: matAntler
            }, { scale: S * 1.06 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);
        }
    }

    // 4. Stubby Cervid Tail (3-Bone Skinned Terrestrial Tail)
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matDorsal, {
        scale: S, style: 'terrestrial', name: 'moose_tail',
        points: [[0, 0, 0], [0, -0.09 * S, -0.10 * S], [0, -0.21 * S, -0.13 * S]],
        radii: [0.052 * S, 0.058 * S, 0.026 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-20, 28], y: [-30, 30] }
        });
    }

    // 5. Modular Ranger Tack, Conformed Saddle, Bedroll & Lantern (armorTier 1..3)
    const stirrupPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(
            `stirrup_${side}_pivot`,
            bodyPivot,
            [sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S],
            { role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] } }
        );
        stirrupPivots[side] = stPivot;
        if (L.armorTier >= 1) {
            const strapMesh = makeMesh(
                `moose_stirrup_strap_${side}`,
                makeRoundedBox(0.018 * S, 0.28 * S, 0.042 * S, 0.006 * S, 1, 2.2),
                matLeather
            );
            strapMesh.position.set(0, -0.14 * S, 0);
            stPivot.add(strapMesh);

            const hoopMesh = makeMesh(
                `moose_stirrup_iron_${side}`,
                makeRoundedBox(0.032 * S, 0.09 * S, 0.095 * S, 0.012 * S, 1, 2.6),
                matMetal
            );
            hoopMesh.position.set(0, -0.31 * S, 0);
            stPivot.add(hoopMesh);
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.076 * S, -0.045 * S, L.headLen * 0.70], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    if (L.armorTier >= 1) {
        // Conformed Blanket & Leather Saddle Pad
        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.25 * S, L.saddleZ + 0.23 * S, {
            thickness: 0.018 * S, clearance: 0.008 * S, spanAngleDeg: 112
        });
        bodyPivot.add(markNamedPart(makeMesh('moose_saddle_blanket', blanketGeo, matCloth)));

        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.19 * S, L.saddleZ + 0.18 * S, {
            thickness: 0.024 * S, clearance: 0.024 * S, spanAngleDeg: 88
        });
        bodyPivot.add(markNamedPart(makeMesh('moose_saddle_leather', saddleGeo, matLeather)));

        // Hero Asymmetric Accent #2: Conformed Expedition Bedroll on Right Rear Flank
        buildSaddleBedroll('moose_bedroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matMetal
        }, {
            scale: S, zCenter: L.saddleZ - 0.25 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (L.armorTier >= 2) {
        // Left Flank Conformed Expedition Satchel + Canvas Badge Decal + Right Rear Trail Lantern
        const bagFrameL = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.18 * S, 1.22, 0.036 * S);
        const bagGroupL = makeOffsetGroup(bodyPivot, 'moose_saddlebag_l_offset', {
            rot: bagFrameL.rotLongitudinal,
            pos: bagFrameL.pos
        });
        const bagMeshL = markNamedPart(makeMesh(
            'moose_saddlebag_l',
            makeRoundedBox(0.11 * S, 0.22 * S, 0.26 * S, 0.028 * S, 2, 2.4),
            matLeather
        ));
        bagGroupL.add(bagMeshL);

        const bagFlapL = makeMesh(
            'moose_saddlebag_flap_l',
            makeRoundedBox(0.122 * S, 0.085 * S, 0.272 * S, 0.022 * S, 2, 2.4),
            matMetal
        );
        bagFlapL.position.set(0.006 * S, 0.075 * S, 0);
        bagGroupL.add(bagFlapL);

        mountSurfaceDecal('moose_pack_badge_decal', bagMeshL, decalBadgeMat, [0.11 * S, 0.11 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Glowing Brass Beacon Lantern on Right Croup
        const lanternFrameR = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.34 * S, -0.95, 0.042 * S);
        const lanternGroup = makeOffsetGroup(bodyPivot, 'moose_croup_lantern_r', {
            rot: [0, 0, 0],
            pos: lanternFrameR.pos
        });
        const lanternCap = makeMesh(
            'moose_lantern_cap_r',
            makeRoundedBox(0.075 * S, 0.028 * S, 0.075 * S, 0.008 * S, 1, 2.3),
            matMetal
        );
        lanternCap.position.set(0, 0.042 * S, 0);
        lanternGroup.add(lanternCap);

        const lanternCore = markNamedPart(makeMesh(
            'moose_lantern_core_r',
            makeRoundedBox(0.056 * S, 0.068 * S, 0.056 * S, 0.014 * S, 1, 2.4),
            matGlow
        ));
        lanternGroup.add(lanternCore);

        const lanternBase = makeMesh(
            'moose_lantern_base_r',
            makeRoundedBox(0.072 * S, 0.024 * S, 0.072 * S, 0.008 * S, 1, 2.3),
            matMetal
        );
        lanternBase.position.set(0, -0.042 * S, 0);
        lanternGroup.add(lanternBase);
    }

    if (L.armorTier >= 3) {
        // Chest Peytral Plate & Croup Barding Plates
        const peytralPt = torsoSpec.evalSurfaceAt(L.halfL * 0.78, 0, 0.016 * S);
        const peytralGeo = makeCurvedPatch(L.chestRx * 1.65, 0.24 * S, 0.018 * S, 2.4, 0.5, { segX: 8, segY: 4, oval: 0.55 });
        const peytralMesh = markNamedPart(makeMesh('moose_chest_peytral', peytralGeo, matMetal));
        peytralMesh.position.set(0, peytralPt[1] - 0.18 * S, L.halfL * 0.84);
        bodyPivot.add(peytralMesh);

        const chestGem = makeMesh('moose_peytral_gem', makeRoundedBox(0.052 * S, 0.068 * S, 0.026 * S, 0.010 * S, 1, 2.4), matGlow);
        chestGem.position.set(0, peytralPt[1] - 0.18 * S, L.halfL * 0.84 + 0.022 * S);
        bodyPivot.add(chestGem);
    }

    // 6. Standard Hardware Sockets & Analytical Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (L.armorTier >= 1 ? 0.046 : 0.024) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.05 * S, sMid.cy, L.saddleZ - 0.18 * S], [0, Math.PI * 0.5, 0], { accepts: ['backpack', 'pickup', 'prop_small'] });
    addSocket('saddlebag_r', bodyPivot, [-(sMid.rx + 0.05 * S), sMid.cy, L.saddleZ - 0.18 * S], [0, -Math.PI * 0.5, 0], { accepts: ['backpack', 'pickup', 'prop_small'] });
    addSocket('head_top', headOffset, [0, 0.14 * S, 0.10 * S], [-headPitchRad, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.07 * S, L.headLen * 0.86], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_moose_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_moose_head', type: 'box', parentNode: headOffset, layer: 'creature' });

    const legLen = Number((L.hipY - 0.08 * S).toFixed(4));
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: legLen,
            frontLegLength: legLen,
            rearLegLength: legLen,
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((legLen * 0.24).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.34 * S).toFixed(4))
        }
    });
}