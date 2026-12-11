// Asset: arcane_astral_stag | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2B quadruped_mount) | Rig: quadruped_creature | Hybrid Skinned
// Hero: Noble astral stag mount with constellation antlers, star-filament web, moon-phase barding & celestial scroll tack

export const meta = {
    id: 'arcane_astral_stag',
    name: 'Arcane Astral Stag with Constellation Antlers',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'stag', 'deer', 'astral', 'arcane', 'constellation', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_nebula', options: ['midnight_nebula', 'celestial_ivory', 'eclipse_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.44, min: 1.28, max: 1.62, step: 0.06 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.35, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Midnight Astral Stag', values: { colorway: 'midnight_nebula', accentColor: '', bodyLength: 1.44, hornOrCrestScale: 1.05, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Astral Hart', values: { colorway: 'midnight_nebula', accentColor: '', bodyLength: 1.28, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sovereign Astrolabe Stag', values: { colorway: 'celestial_ivory', accentColor: '', bodyLength: 1.62, hornOrCrestScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Eclipse Starweaver', values: { colorway: 'eclipse_obsidian', accentColor: '#00E5FF', bodyLength: 1.46, hornOrCrestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ivory Stargazer Courser', values: { colorway: 'celestial_ivory', accentColor: '#FF9E2C', bodyLength: 1.50, hornOrCrestScale: 1.25, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['astral_archmage_rider', 'constellation_staff', 'celestial_observatory_shrine', 'star_map_saddle_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeTaperedTube, makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeFaceted, makeCurvedPatch,
        blendSeamNormals, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_nebula', 'celestial_ivory', 'eclipse_obsidian'], 'midnight_nebula');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.28, 1.62, 1.44);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.75, 1.35, 1.05);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        midnight_nebula: {
            coat: '#263459', belly: '#5C729E', mane: '#D6E2F5', antler: '#E8DFCA',
            leather: '#483024', cloth: '#3B2866', gold: '#DFB15B', hoof: '#1F2430', star: '#4FE6FF'
        },
        celestial_ivory: {
            coat: '#E6E2D8', belly: '#F7F3EA', mane: '#C7B89C', antler: '#F2E5C6',
            leather: '#6A4428', cloth: '#2B4C8C', gold: '#E6BC5A', hoof: '#3A3532', star: '#FFB240'
        },
        eclipse_obsidian: {
            coat: '#212432', belly: '#434A63', mane: '#7C88B0', antler: '#C2CCE0',
            leather: '#312328', cloth: '#521F4A', gold: '#C5D0E0', hoof: '#161820', star: '#FF4F9A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_nebula;
    const starHex = resolveHex(accentColor, pal.star);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.275 * S,
        chestRy: 0.32 * S,
        hipY: 0.96 * S,
        frontZ: bodyLength * 0.32 * S,
        rearZ: -bodyLength * 0.32 * S,
        saddleZ: 0.01 * S,
        headLen: 0.44 * S,
        neckH: 0.58 * S,
        neckFwd: 0.34 * S,
        headPitch: 0.80,
        antlerScale: hornOrCrestScale * S,
        stirrupDrop: 0.35 * S
    });

    const matCoat = makeMat('mat_stag_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.52, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_stag_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.58, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matMane = makeMat('mat_stag_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matAntler = makeMat('mat_stag_antler', 'stone_mineral', {
        color: pal.antler, roughness: 0.34, metalness: 0.14, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_stag_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_stag_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
    });
    const matGold = makeMat('mat_stag_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHoof = makeMat('mat_stag_hoof', 'secondary_trim', {
        color: pal.hoof, roughness: 0.36, metalness: 0.12, microKind: 'horn_bone'
    });
    const matStar = makeMat('mat_stag_star', 'emissive_core', {
        color: starHex, roughness: 0.12, metalness: 0.10,
        emissive: starHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: starHex, dayEmissiveIntensity: 0.35,
        nightEmissive: starHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matChartDecal = makeCanvasDecal('mat_stag_star_chart', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = pal.cloth;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = starHex;
        ctx.lineWidth = w * 0.025;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rInner = i % 2 === 0 ? r * 0.18 : r * 0.28;
            const rOuter = i % 2 === 0 ? r * 0.82 : r * 0.56;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rInner, cy + Math.sin(ang) * rInner);
            ctx.lineTo(cx + Math.cos(ang) * rOuter, cy + Math.sin(ang) * rOuter);
            ctx.stroke();
        }
        ctx.fillStyle = starHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.gold;
        ctx.font = `bold ${Math.round(w * 0.11)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ASTRAL', cx, cy + r * 0.54, w * 0.52);
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.25,
        dayEmissive: starHex, dayEmissiveIntensity: 0.12,
        nightEmissive: starHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_nebula;
        const st = rHex(applied.accentColor, p.star);
        if (matByName.mat_stag_coat) matByName.mat_stag_coat.color.set(p.coat);
        if (matByName.mat_stag_belly) matByName.mat_stag_belly.color.set(p.belly);
        if (matByName.mat_stag_mane) matByName.mat_stag_mane.color.set(p.mane);
        if (matByName.mat_stag_antler) matByName.mat_stag_antler.color.set(p.antler);
        if (matByName.mat_stag_leather) matByName.mat_stag_leather.color.set(p.leather);
        if (matByName.mat_stag_cloth) matByName.mat_stag_cloth.color.set(p.cloth);
        if (matByName.mat_stag_gold) matByName.mat_stag_gold.color.set(p.gold);
        if (matByName.mat_stag_hoof) matByName.mat_stag_hoof.color.set(p.hoof);
        if (matByName.mat_stag_star) {
            matByName.mat_stag_star.color.set(st);
            setDayEmissive(matByName.mat_stag_star, st, 0.35);
            setNightEmissive(matByName.mat_stag_star, st, 1.45);
        }
        if (matByName.mat_stag_star_chart) {
            setDayEmissive(matByName.mat_stag_star_chart, st, 0.12);
            setNightEmissive(matByName.mat_stag_star_chart, st, 0.65);
        }
    });

    // ---- 1. Root & 3-Zone Anatomical Stag Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.92, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.035,
        sternalKeel: 0.14,
        bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.05, flankTuck: 0.12, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('stag_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral countershaded belly patch
    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.15, L.len * 0.56, 0.016 * S, 1.45, 0.18, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('stag_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.014 * S, 0.02 * S);
    bodyPivot.add(bellyPatch);

    // Static scapula & haunch muscle pads blended seamlessly onto torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, scaleX: 0.62, scaleY: 1.15, scaleZ: 1.05, seed: sgn > 0 ? 11 : 12 });
        const scapMesh = makeMesh(`stag_scapula_${side}`, scapGeo, matCoat);
        scapMesh.position.set(sgn * (sFront.rx * 0.68), sFront.cy + 0.02 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(scapMesh);
        blendSeamNormals(scapMesh, null, torsoMesh, null, 0.05 * S);

        const haunchGeo = makeSmoothBlob(0.128 * S, { wSeg: 10, hSeg: 8, scaleX: 0.68, scaleY: 1.18, scaleZ: 1.12, seed: sgn > 0 ? 21 : 22 });
        const haunchMesh = makeMesh(`stag_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.68), sRear.cy + 0.01 * S, L.rearZ - 0.01 * S);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.055 * S);
    }

    // Subtle glowing star-freckle spots on upper haunches
    const spotCoords = [
        [-L.halfL * 0.52, 0.68], [-L.halfL * 0.64, 0.85], [-L.halfL * 0.42, 0.98]
    ];
    for (const [idx, [zSpot, angSpot]] of spotCoords.entries()) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const frame = torsoSpec.evalSurfaceFrameAt(zSpot, sgn * angSpot, -0.002 * S);
            const spotGeo = makeSmoothBlob(0.016 * S, { wSeg: 6, hSeg: 5, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: 30 + idx });
            const spot = makeMesh(`stag_star_spot_${side}_${idx}`, spotGeo, matStar, false);
            spot.position.set(...frame.pos);
            spot.rotation.set(...frame.rotLongitudinal);
            bodyPivot.add(spot);
        }
    }

    // Sculpted chest mane ruff tufts
    for (let i = -1; i <= 1; i++) {
        const ruffPts = [
            [i * 0.055 * S, sFront.cy + 0.05 * S, L.halfL * 0.80],
            [i * 0.072 * S, sFront.cy - 0.05 * S, L.halfL * 0.94],
            [i * 0.040 * S, sFront.cy - 0.16 * S, L.halfL * 0.90]
        ];
        const ruffGeo = makeTaperedTube(ruffPts, [0.044 * S, 0.036 * S, 0.012 * S], 8, 6, { profile: 'ribbon', aspect: 0.55, normalHint: [0, 0, 1] });
        bodyPivot.add(makeMesh(`stag_chest_ruff_${i + 1}`, ruffGeo, matMane));
    }

    // ---- 2. Skinned Neck, Mane, Craniofacial & Constellation Antlers ----
    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.195 * S,
        craniumH: 0.215 * S,
        snoutW: 0.095 * S,
        snoutH: 0.105 * S,
        snoutDrop: 0.036 * S,
        browRidge: 0.016 * S,
        orbitIndent: 0.014 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'stag_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.155 * S,
        rMid: 0.118 * S,
        rTip: 0.086 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Dorsal neck mane tufts via evalNeckAt (strictly u < 1.0)
    for (const [idx, u] of [0.22, 0.42, 0.62, 0.78].entries()) {
        const info = neckRes.evalNeckAt(u, 0.006 * S);
        const lockLen = (0.11 - idx * 0.012) * S;
        const lockGeo = makeTaperedTube(
            [[0, -0.01 * S, 0], [0, lockLen * 0.45, -lockLen * 0.55], [0, lockLen * 0.12, -lockLen * 1.1]],
            [0.036 * S, 0.028 * S, 0.008 * S], 7, 6, { profile: 'ribbon', aspect: 0.5, normalHint: [1, 0, 0] }
        );
        const lock = makeMesh(`stag_neck_mane_${idx}`, lockGeo, matMane);
        lock.position.set(...info.localPos);
        info.bone.add(lock);
    }

    // Ventral throat mane ruff via evalNeckSurfaceAt(u, Math.PI)
    for (const [idx, u] of [0.24, 0.46].entries()) {
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.004 * S);
        const tuftGeo = makeTaperedTube(
            [[0, 0.01 * S, -0.01 * S], [0, -0.04 * S, 0.055 * S], [0, -0.10 * S, 0.03 * S]],
            [0.048 * S, 0.038 * S, 0.012 * S], 7, 6, { profile: 'ribbon', aspect: 0.55, normalHint: [0, 0, 1] }
        );
        const tuft = makeMesh(`stag_throat_ruff_${idx}`, tuftGeo, matMane);
        tuft.position.set(...info.localPos);
        tuft.rotation.x = info.rotX;
        info.bone.add(tuft);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-45, 45], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });

    const headMesh = markNamedPart(makeMesh('stag_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, primary: matBelly, trim: matMane, horn: matAntler
    }, {
        faceHost: headOffset,
        archetypeRole: 'equine_horse',
        irisColor: starHex,
        pupilShape: 'horizontal',
        hasArticulatedJaw: false
    });

    // Alert counter-pitched stag ears
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.22, sgn * 64, -0.012 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_swivel', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-25, 25] }
        }));
        const earOffset = makeBoneOffset(earPivot, `ear_${side}_offset`, [-L.headPitch * 0.78, sgn * 0.28, sgn * 0.36], [0, 0, 0], { isPreview: false });
        const earPts = [[0, -0.012 * S, 0], [0, 0.085 * S, 0.012 * S], [0, 0.165 * S, 0.004 * S]];
        earOffset.add(makeMesh(`stag_ear_outer_${side}`, makeTaperedTube(earPts, [0.024 * S, 0.036 * S, 0.006 * S], 8, 6, { profile: 'ribbon', aspect: 0.42, normalHint: [0, 0, 1] }), matCoat));
        const earInner = makeMesh(`stag_ear_inner_${side}`, makeTaperedTube(earPts, [0.016 * S, 0.024 * S, 0.004 * S], 7, 5, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] }), matBelly);
        earInner.position.set(0, 0, 0.006 * S);
        earOffset.add(earInner);
    }

    // Conformed moon-phase chamfron (armorTier >= 2)
    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.24, tEnd: 0.86, clearance: 0.012 * S, thickness: 0.012 * S, spanAngleDeg: 72, crestHeight: 0.014 * S
        });
        headOffset.add(markNamedPart(makeMesh('stag_chamfron', chamfronGeo, matGold)));
    }

    // Brow star crystal (clear of chamfron crest when armorTier >= 2)
    const browOffset = armorTier >= 2 ? 0.044 * S : 0.010 * S;
    const browPos = evalCreatureHeadPoint(headSpec, 0.38, 0, browOffset);
    const browGemGeo = makeFaceted(makeSmoothBlob(0.022 * S, { wSeg: 6, hSeg: 5, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.65, seed: 41 }));
    const browGem = makeMesh('stag_brow_gem', browGemGeo, matStar);
    browGem.position.set(...browPos);
    browGem.rotation.x = -0.35;
    headOffset.add(browGem);

    // ---- HERO FEATURE: Constellation Antlers + Star Nodes + Filament Web ----
    const antlerAnchorCenter = evalCreatureHeadPoint(headSpec, 0.28, 0, -0.012 * S);
    const antlerRack = new THREE.Group();
    antlerRack.name = 'stag_antler_rack';
    antlerRack.position.set(0, antlerAnchorCenter[1], antlerAnchorCenter[2]);
    antlerRack.rotation.x = -L.headPitch * 0.90;
    headOffset.add(antlerRack);

    const aS = L.antlerScale;
    const pedicleGeo = makeLatheProfile([[0, 0], [0.028 * S, 0.004 * S], [0.032 * S, 0.018 * S], [0.022 * S, 0.030 * S], [0, 0.032 * S]], 10);
    const starCrystalGeo = makeFaceted(makeSmoothBlob(0.022 * aS, { wSeg: 6, hSeg: 5, scaleX: 0.95, scaleY: 1.25, scaleZ: 0.95, seed: 55 }));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootX = sgn * 0.056 * S;
        const pedicle = makeMesh(`antler_pedicle_${side}`, pedicleGeo, matGold);
        pedicle.position.set(rootX, -0.012 * S, 0.006 * S);
        pedicle.rotation.z = -sgn * 0.24;
        antlerRack.add(pedicle);

        const beamPts = [
            [rootX, -0.008 * S, 0.006 * S],
            [rootX + sgn * 0.095 * aS, 0.14 * aS, -0.035 * aS],
            [rootX + sgn * 0.24 * aS, 0.29 * aS, -0.085 * aS],
            [rootX + sgn * 0.34 * aS, 0.48 * aS, -0.095 * aS],
            [rootX + sgn * 0.30 * aS, 0.67 * aS, -0.035 * aS]
        ];
        const beamMesh = markNamedPart(makeMesh(
            `stag_antler_beam_${side}`,
            makeTaperedTube(beamPts, [0.022 * S, 0.019 * S, 0.016 * S, 0.013 * S, 0.006 * S], 14, 7),
            matAntler
        ));
        antlerRack.add(beamMesh);

        // 4 graceful tines per antler
        const tineDefs = [
            { tag: 'brow', pts: [beamPts[1], [rootX + sgn * 0.13 * aS, 0.24 * aS, 0.10 * aS], [rootX + sgn * 0.11 * aS, 0.34 * aS, 0.15 * aS]] },
            { tag: 'bez', pts: [beamPts[2], [rootX + sgn * 0.34 * aS, 0.36 * aS, 0.04 * aS], [rootX + sgn * 0.40 * aS, 0.49 * aS, 0.08 * aS]] },
            { tag: 'trez', pts: [beamPts[3], [rootX + sgn * 0.46 * aS, 0.56 * aS, -0.14 * aS], [rootX + sgn * 0.49 * aS, 0.68 * aS, -0.10 * aS]] },
            { tag: 'crown', pts: [beamPts[3], [rootX + sgn * 0.24 * aS, 0.58 * aS, -0.16 * aS], [rootX + sgn * 0.19 * aS, 0.70 * aS, -0.13 * aS]] }
        ];
        const starNodes = [beamPts[4]];
        for (const td of tineDefs) {
            const tineGeo = makeTaperedTube(td.pts, [0.014 * S, 0.010 * S, 0.0045 * S], 8, 6);
            antlerRack.add(makeMesh(`stag_antler_${td.tag}_${side}`, tineGeo, matAntler));
            starNodes.push(td.pts[2]);
        }

        // Star crystals at antler tine tips
        for (const [sIdx, sPos] of starNodes.entries()) {
            const starMesh = makeMesh(`antler_star_${side}_${sIdx}`, starCrystalGeo, matStar, false);
            starMesh.position.set(...sPos);
            starMesh.scale.setScalar(sIdx === 0 ? 1.15 : 0.85);
            antlerRack.add(starMesh);
        }

        // Constellation filament lines linking star nodes (armorTier >= 1)
        if (armorTier >= 1) {
            const edges = [[0, 3], [0, 4], [1, 2], [2, 3], [2, 0]];
            for (const [eIdx, [iA, iB]] of edges.entries()) {
                makeStrutBetween(
                    `constellation_line_${side}_${eIdx}`,
                    starNodes[iA], starNodes[iB],
                    0.0042 * S, matStar,
                    { embed: 0.006 * S, radialSeg: 5, shadow: false, parent: antlerRack }
                );
            }
        }

        // Hero Asymmetric Accent #1: Left antler crescent-lantern charm vs Right antler brass collar
        if (side === 'l') {
            const hangAnchor = tineDefs[1].pts[1];
            const hangEnd = [hangAnchor[0], hangAnchor[1] - 0.11 * aS, hangAnchor[2]];
            makeStrutBetween('antler_pendant_chain_l', hangAnchor, hangEnd, 0.0045 * S, matGold, { embed: 0.006 * S, radialSeg: 5, parent: antlerRack });
            const orbGeo = makeFaceted(makeSmoothBlob(0.026 * aS, { wSeg: 8, hSeg: 6, seed: 71 }));
            const orb = makeMesh('antler_pendant_orb_l', orbGeo, matStar, false);
            orb.position.set(...hangEnd);
            antlerRack.add(orb);
            const ringGeo = makeTaperedTube(
                Array.from({ length: 13 }, (_, k) => {
                    const ang = (k / 12) * Math.PI * 2;
                    return [Math.cos(ang) * 0.036 * aS, Math.sin(ang) * 0.036 * aS, 0];
                }),
                0.005 * S, 12, 5, { closed: true }
            );
            const ring = makeMesh('antler_pendant_ring_l', ringGeo, matGold);
            ring.position.set(...hangEnd);
            antlerRack.add(ring);
        } else {
            const cuffPos = beamPts[2];
            const cuffGeo = makeLatheProfile([[0, -0.014 * S], [0.026 * S, -0.012 * S], [0.028 * S, 0], [0.026 * S, 0.012 * S], [0, 0.014 * S]], 10);
            const cuff = makeMesh('antler_gold_cuff_r', cuffGeo, matGold);
            cuff.position.set(...cuffPos);
            cuff.rotation.z = 0.62;
            antlerRack.add(cuff);
        }
    }

    // Celestial Astrolabe Energy Core (core_pivot) hovering cleanly between antlers when armorTier >= 2
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', antlerRack, [0, 0.44 * aS, -0.04 * aS], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.7 }
    }));
    if (armorTier >= 2) {
        const coreGem = makeMesh('astrolabe_core_star', makeFaceted(makeSmoothBlob(0.038 * aS, { wSeg: 6, hSeg: 5, scaleY: 1.3, seed: 82 })), matStar, false);
        coreGem.userData.allowFloat = true;
        corePivot.add(coreGem);

        const outerCirclePts = Array.from({ length: 17 }, (_, k) => {
            const ang = (k / 16) * Math.PI * 2;
            return [Math.cos(ang) * 0.115 * aS, Math.sin(ang) * 0.115 * aS, 0];
        });
        const outerRing = makeMesh('astrolabe_ring_outer', makeTaperedTube(outerCirclePts, 0.0065 * S, 16, 6, { closed: true }), matGold);
        outerRing.userData.allowFloat = true;
        corePivot.add(outerRing);

        if (armorTier >= 3) {
            const innerCirclePts = Array.from({ length: 15 }, (_, k) => {
                const ang = (k / 14) * Math.PI * 2;
                return [Math.cos(ang) * 0.082 * aS, 0, Math.sin(ang) * 0.082 * aS];
            });
            const innerRing = makeMesh('astrolabe_ring_inner', makeTaperedTube(innerCirclePts, 0.0055 * S, 14, 5, { closed: true }), matGold);
            innerRing.rotation.x = 0.55;
            innerRing.userData.allowFloat = true;
            corePivot.add(innerRing);
        }
    }

    // ---- 3. Four Digitigrade Stag Legs (+X Rotation Sign Law) ----
    const deg = Math.PI / 180;
    let frontLegTotal = 0;
    let rearLegTotal = 0;
    let hockHeightEst = 0;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -19;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -8 : -21;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.35 + Math.cos(a3) * 0.23;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.056 * S) / Math.max(0.6, cosSum);

        if (isFront) frontLegTotal = totalDrop;
        else {
            rearLegTotal = totalDrop;
            hockHeightEst = totalDrop * 0.23 * Math.cos(a3) + 0.056 * S;
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.35,
                tarsusLen: totalDrop * 0.23,
                rTop: (isFront ? 0.098 : 0.108) * S,
                rJoint: 0.062 * S,
                rEnd: 0.044 * S,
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', {
                primary: matCoat, claw: matHoof
            }, { scale: S * 0.90 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            // Graceful fetlock fur tuft above hoof
            const fetlockGeo = makeTaperedTube(
                [[0, -totalDrop * 0.12, -0.025 * S], [0, -totalDrop * 0.18, -0.058 * S], [0, -totalDrop * 0.21, -0.042 * S]],
                [0.026 * S, 0.020 * S, 0.007 * S], 6, 5, { profile: 'ribbon', aspect: 0.5, normalHint: [0, 0, 1] }
            );
            leg.ankleAttachFrame.add(makeMesh(`fetlock_tuft_${prefix}${side}`, fetlockGeo, matMane));

            // Conformed gold shin greaves at armorTier >= 3
            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.78,
                    clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.008 * S, radialSeg: 10
                });
                leg.lowerAttachFrame.add(makeMesh(`stag_greave_${prefix}${side}`, greaveGeo, matGold));
            }
        }
    }

    // ---- 4. Plumed Skinned Stag Tail ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matMane, {
        scale: S,
        style: 'terrestrial',
        name: 'stag_tail',
        points: [[0, 0, 0], [0, -0.06 * S, -0.14 * S], [0, -0.22 * S, -0.22 * S]],
        radii: [0.046 * S, 0.068 * S, 0.022 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }

    // ---- 5. Celestial Saddle Tack, Asymmetric Scroll Bedroll & Barding ----
    if (armorTier >= 1) {
        // Velvet astral saddle blanket
        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.26 * S, L.saddleZ + 0.24 * S, {
            thickness: 0.015 * S, clearance: 0.008 * S, spanAngleDeg: 112
        });
        bodyPivot.add(markNamedPart(makeMesh('stag_saddle_blanket', blanketGeo, matCloth)));

        // Sculpted leather saddle seat
        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.18 * S, {
            thickness: 0.022 * S, clearance: 0.022 * S, spanAngleDeg: 74
        });
        bodyPivot.add(markNamedPart(makeMesh('stag_saddle_seat', saddleGeo, matLeather)));

        // Pommel & cantle gold arches (strictly outside |z - L.saddleZ| <= 0.14 * S)
        for (const [archTag, zArch, lift] of [['pommel', L.saddleZ + 0.175 * S, 0.072 * S], ['cantle', L.saddleZ - 0.195 * S, 0.088 * S]]) {
            const pL = torsoSpec.evalSurfaceAt(zArch, 0.58, 0.024 * S);
            const pC = torsoSpec.evalSurfaceAt(zArch, 0, lift);
            const pR = torsoSpec.evalSurfaceAt(zArch, -0.58, 0.024 * S);
            const archGeo = makeTaperedTube([pL, pC, pR], [0.014 * S, 0.022 * S, 0.014 * S], 10, 7);
            bodyPivot.add(makeMesh(`stag_saddle_${archTag}`, archGeo, matGold));
        }

        // Hero Asymmetric Accent #2: Rolled astral star-map scroll bedroll on right flank
        buildSaddleBedroll('stag_astral_scroll_r', torsoSpec, {
            cloth: matCloth, strap: matLeather, buckle: matGold
        }, {
            scale: S, zCenter: L.saddleZ - 0.23 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Left flank gilded star-chart medallion + circular decal
        const medFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.04 * S, 1.05, 0.014 * S);
        const medBaseGeo = makeLatheProfile([[0, -0.012 * S], [0.082 * S, -0.010 * S], [0.082 * S, 0.010 * S], [0.074 * S, 0.014 * S], [0, 0.014 * S]], 16);
        const medBase = makeMesh('stag_flank_medallion_l', medBaseGeo, matGold);
        medBase.position.set(...medFrame.pos);
        medBase.rotation.set(medFrame.rotLongitudinal[0], medFrame.rotLongitudinal[1], medFrame.rotLongitudinal[2] - Math.PI * 0.5);
        bodyPivot.add(medBase);
        mountSurfaceDecal('stag_chart_decal_l', medBase, matChartDecal, [0.135 * S, 0.135 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: false
        });
    }

    if (armorTier >= 2) {
        // Astral pectoral chest crest & harness straps
        const chestShieldGeo = makeCurvedPatch(0.22 * S, 0.20 * S, 0.018 * S, 1.65, 0.65, { segX: 6, segY: 4, oval: 0.9 });
        const chestShield = markNamedPart(makeMesh('stag_chest_plate', chestShieldGeo, matGold));
        chestShield.position.set(0, sFront.cy - 0.02 * S, L.halfL * 0.88);
        chestShield.rotation.x = 0.28;
        bodyPivot.add(chestShield);

        const chestGem = makeMesh('stag_chest_star_gem', makeFaceted(makeSmoothBlob(0.032 * S, { wSeg: 6, hSeg: 5, scaleZ: 0.55, seed: 91 })), matStar, false);
        chestGem.position.set(0, sFront.cy - 0.01 * S, L.halfL * 0.905);
        bodyPivot.add(chestGem);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pChest = [sgn * 0.08 * S, sFront.cy - 0.02 * S, L.halfL * 0.84];
            const pFlank = torsoSpec.evalSurfaceAt(L.saddleZ + 0.16 * S, sgn * 1.15, 0.014 * S);
            makeStrutBetween(`stag_chest_strap_${side}`, pChest, pFlank, 0.014 * S, matLeather, { embed: 0.014 * S, radialSeg: 6, parent: bodyPivot });
        }
    }

    if (armorTier >= 3) {
        // Royal celestial croup barding plate
        const croupGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.74, L.saddleZ - 0.29 * S, {
            thickness: 0.016 * S, clearance: 0.014 * S, spanAngleDeg: 94
        });
        bodyPivot.add(markNamedPart(makeMesh('stag_croup_barding', croupGeo, matGold)));

        // Twin rear saddle pouches
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.34 * S, sgn * 1.12, 0.028 * S);
            const pouch = makeMesh(`stag_pouch_${side}`, makeRoundedBox(0.065 * S, 0.12 * S, 0.14 * S, 0.016 * S, 2, 2.3), matLeather);
            pouch.position.set(...pFrame.pos);
            pouch.rotation.set(...pFrame.rotLongitudinal);
            bodyPivot.add(pouch);
        }
    }

    // ---- 6. Mandatory Mount Sockets, Swinging Stirrups & Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, armorTier >= 1 ? 0.048 * S : 0.016 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = markNamedPart(mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        }));
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.018 * S, L.stirrupDrop * 0.78, 0.032 * S, 0.006 * S, 1, 2.4), matLeather);
        strap.position.set(0, -L.stirrupDrop * 0.39, 0);
        stPivot.add(strap);

        const ironPts = [
            [0, -L.stirrupDrop * 0.76, -0.035 * S],
            [0, -L.stirrupDrop * 0.96, -0.046 * S],
            [0, -L.stirrupDrop, 0],
            [0, -L.stirrupDrop * 0.96, 0.046 * S],
            [0, -L.stirrupDrop * 0.76, 0.035 * S]
        ];
        stPivot.add(makeMesh(`stirrup_iron_${side}`, makeTaperedTube(ironPts, 0.0085 * S, 10, 6), matGold));

        addSocket(`stirrup_${side}`, stPivot, [0, -L.stirrupDrop, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.062 * S, -0.036 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['reins_anchor'] });
        const bagPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.34 * S, sgn * 1.15, 0.05 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagPt, [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.05 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_stag_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(antlerRack, { name: 'col_stag_antlers', type: 'box', parentNode: headOffset, layer: 'creature', pad: 0.03 * S });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegTotal + rearLegTotal) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegTotal.toFixed(4)),
            rearLegLength: Number(rearLegTotal.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number(hockHeightEst.toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(L.stirrupDrop.toFixed(4))
        }
    });
}