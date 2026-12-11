// Asset: crystal_dragon | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Faceted crystal-armored winged dragon mount with 3-bone digitigrade legs, bat-dragon skinned wings, and articulated jaw.

export const meta = {
    id: 'crystal_dragon',
    name: 'Crystal Dragon',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'winged_mount'],
    sceneTags: ['dragon', 'crystal', 'mount', 'fantasy', 'winged', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sapphire_quartz', options: ['sapphire_quartz', 'amethyst_geode', 'emerald_prism'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.62, min: 1.44, max: 1.84, step: 0.06 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.45, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sapphire Crystal Dragon',
            values: { colorway: 'sapphire_quartz', accentColor: '', bodyLength: 1.62, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Hatchling Drake',
            values: { colorway: 'sapphire_quartz', accentColor: '', bodyLength: 1.44, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Sovereign Geode Wyrm',
            values: { colorway: 'amethyst_geode', accentColor: '', bodyLength: 1.84, hornOrCrestScale: 1.4, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Luminescent Prism Drake',
            values: { colorway: 'emerald_prism', accentColor: '#00E5FF', bodyLength: 1.66, hornOrCrestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Saddled Amethyst Rider',
            values: { colorway: 'amethyst_geode', accentColor: '#FF9E2C', bodyLength: 1.72, hornOrCrestScale: 1.3, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['crystal_dragon_rider', 'prism_lance', 'crystal_roost_pedestal', 'arcane_saddle_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeBackMountWingChain, makeSkinnedWingMembrane,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof, blendSeamNormals,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sapphire_quartz', 'amethyst_geode', 'emerald_prism'], 'sapphire_quartz');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.44, 1.84, 1.62);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.7, 1.45, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        sapphire_quartz: {
            scale: '#24528A', belly: '#B8D4E8', crystal: '#6AD8FF', core: '#00E5FF',
            membrane: '#4BA4D6', leather: '#4D3326', metal: '#C8D4E2', horn: '#505B6C'
        },
        amethyst_geode: {
            scale: '#4E2C6E', belly: '#D6C0E4', crystal: '#C27AFF', core: '#FF3B9A',
            membrane: '#8E52B8', leather: '#4A2B26', metal: '#D4A24C', horn: '#5B4F66'
        },
        emerald_prism: {
            scale: '#1F5C4A', belly: '#BFE4D0', crystal: '#5EF2B8', core: '#00FFCC',
            membrane: '#3A9C7E', leather: '#523A24', metal: '#D4A24C', horn: '#485A54'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sapphire_quartz;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.31 * S,
        chestRy: 0.34 * S,
        hipY: 0.90 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        wingZ: bodyLength * 0.16 * S,
        saddleZ: -0.08 * S,
        headLen: 0.46 * S,
        neckH: 0.54 * S,
        neckFwd: 0.34 * S,
        hornScale: hornOrCrestScale,
        wingHumerus: 0.54 * S,
        wingRadius: 0.72 * S,
        wingManus: 0.66 * S
    });

    const matScale = makeMat('mat_dragon_scale', 'primary_surface', {
        color: pal.scale, roughness: 0.44, metalness: 0.08, microKind: 'scales', weathering: 'subtle'
    });
    const matBelly = makeMat('mat_dragon_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.58, metalness: 0.03, microKind: 'hide_wrinkle'
    });
    const matCrystal = makeMat('mat_dragon_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.22, hdrMetalness: 0.44,
        clearcoat: 0.65, clearcoatRoughness: 0.10, surfaceFinish: 'glossy'
    });
    const matCore = makeMat('mat_dragon_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matMembrane = makeMat('mat_dragon_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.36, metalness: 0.06,
        side: THREE.DoubleSide, transparent: true, opacity: 0.86, depthWrite: true
    });
    const matLeather = makeMat('mat_dragon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_dragon_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHorn = makeMat('mat_dragon_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.86, metalness: 0.02, microKind: 'horn_bone'
    });

    const decalCrestMat = makeCanvasDecal('decal_crystal_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.fillStyle = '#182436';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.66);
        ctx.lineTo(cx + r * 0.38, cy);
        ctx.lineTo(cx, cy + r * 0.66);
        ctx.lineTo(cx - r * 0.38, cy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.025;
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sapphire_quartz;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_dragon_scale) matByName.mat_dragon_scale.color.set(p.scale);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_dragon_crystal) matByName.mat_dragon_crystal.color.set(p.crystal);
        if (matByName.mat_dragon_membrane) matByName.mat_dragon_membrane.color.set(p.membrane);
        if (matByName.mat_dragon_leather) matByName.mat_dragon_leather.color.set(p.leather);
        if (matByName.mat_dragon_metal) matByName.mat_dragon_metal.color.set(p.metal);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_dragon_core) {
            matByName.mat_dragon_core.color.set(cHex);
            setDayEmissive(matByName.mat_dragon_core, cHex, 0.28);
            setNightEmissive(matByName.mat_dragon_core, cHex, 1.45);
        }
    });

    const makeCrystalShardGeo = (radius, height, segs = 6) => {
        const raw = makeLatheProfile([
            [0, 0],
            [radius * 0.82, height * 0.06],
            [radius, height * 0.28],
            [radius * 0.74, height * 0.74],
            [0, height]
        ], segs);
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.18, 0.55);
    };

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.90, 0.05 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.16,
        bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.12, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 }), matScale));
    bodyPivot.add(torsoMesh);

    for (let i = 0; i < 6; i++) {
        const u = i / 5;
        const z = -L.halfL * 0.64 + u * (L.halfL * 1.38);
        const sl = torsoSpec.evalAtZ(z);
        const scuteGeo = makeCurvedPatch(sl.rx * 1.12, 0.16 * S, 0.018 * S, 1.8 / S, 0.35 / S, { segX: 6, segY: 3, oval: 0.65 });
        const scute = makeMesh(`belly_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(0, sl.botY + 0.008 * S, z);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    const sChest = torsoSpec.evalAtZ(L.halfL * 0.72);
    const chestPrismGeo = makeCrystalShardGeo(0.062 * S, 0.15 * S, 6);
    const chestPrism = makeMesh('chest_core_prism', chestPrismGeo, matCore);
    chestPrism.position.set(0, sChest.cy - 0.05 * S, L.halfL * 0.74);
    chestPrism.rotation.x = Math.PI * 0.42;
    bodyPivot.add(chestPrism);
    chestPrismGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.72, scaleY: 1.05, scaleZ: 1.12, seed: 11 });
        const shMesh = makeMesh(`scapula_muscle_${side}`, shGeo, matScale);
        shMesh.position.set(sgn * (sFront.rx * 0.78), sFront.cy + 0.02 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(shMesh);
        blendSeamNormals(shMesh, null, torsoMesh, null, 0.06 * S);

        const hqGeo = makeSmoothBlob(0.155 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.74, scaleY: 1.10, scaleZ: 1.18, seed: 23 });
        const hqMesh = makeMesh(`haunch_muscle_${side}`, hqGeo, matScale);
        hqMesh.position.set(sgn * (sRear.rx * 0.78), sRear.cy + 0.02 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(hqMesh);
        blendSeamNormals(hqMesh, null, torsoMesh, null, 0.06 * S);
    }

    const dorsalSpireZs = [L.halfL * 0.62, L.halfL * 0.42, -L.halfL * 0.44, -L.halfL * 0.62, -L.halfL * 0.76];
    dorsalSpireZs.forEach((zPos, idx) => {
        if (Math.abs(zPos - L.saddleZ) <= 0.16 * S) return;
        const sl = torsoSpec.evalAtZ(zPos);
        const hSpire = (idx === 0 || idx === 2 ? 0.18 : 0.13) * S * L.hornScale;
        const rSpire = (idx === 0 || idx === 2 ? 0.044 : 0.034) * S;
        const spireGeo = makeCrystalShardGeo(rSpire, hSpire, 6);
        const spire = makeMesh(`dorsal_crystal_${idx}`, spireGeo, idx === 0 ? matCore : matCrystal);
        spire.position.set(0, sl.topY - 0.025 * S, zPos);
        spire.rotation.x = -0.34 - (idx * 0.05);
        spire.rotation.z = (rand() - 0.5) * 0.06;
        bodyPivot.add(spire);
        spireGeo.dispose();

        if (armorTier >= 2 || idx === 0 || idx === 2) {
            for (const sgn of [-1, 1]) {
                const subGeo = makeCrystalShardGeo(rSpire * 0.68, hSpire * 0.68, 5);
                const sub = makeMesh(`dorsal_crystal_side_${idx}_${sgn > 0 ? 'l' : 'r'}`, subGeo, matCrystal);
                sub.position.set(sgn * 0.036 * S, sl.topY - 0.032 * S, zPos - 0.015 * S);
                sub.rotation.set(-0.42, 0, -sgn * 0.46);
                bodyPivot.add(sub);
                subGeo.dispose();
            }
        }
    });

    const asymShFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.04 * S, 1.08, -0.012 * S);
    for (let k = 0; k < 3; k++) {
        const rCluster = (0.038 - k * 0.007) * S;
        const hCluster = (0.145 - k * 0.028) * S * L.hornScale;
        const clGeo = makeCrystalShardGeo(rCluster, hCluster, 6);
        const clMesh = makeMesh(`asym_shoulder_crystal_l_${k}`, clGeo, k === 0 ? matCore : matCrystal);
        clMesh.position.set(
            asymShFrame.pos[0] + (k === 1 ? 0.015 * S : 0),
            asymShFrame.pos[1] + (k - 1) * 0.024 * S,
            asymShFrame.pos[2] + (k - 1) * 0.032 * S
        );
        clMesh.rotation.set(-0.35 + k * 0.14, 0.22, -0.92 - k * 0.12);
        bodyPivot.add(clMesh);
        clGeo.dispose();
    }

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.24 * S,
        craniumH: 0.22 * S,
        snoutW: 0.14 * S,
        snoutH: 0.115 * S,
        snoutDrop: 0.02 * S,
        browRidge: 0.12,
        orbitIndent: 0.08,
        cheekboneFlare: 0.10
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScale, {
        scale: S, name: 'dragon_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.175 * S, rMid: 0.135 * S, rTip: 0.105 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (let i = 0; i < 3; i++) {
        const u = 0.24 + i * 0.26;
        const dInfo = neckRes.evalNeckAt(u, -0.016 * S);
        const nSpireGeo = makeCrystalShardGeo(0.032 * S, (0.135 - i * 0.016) * S * L.hornScale, 6);
        const nSpire = makeMesh(`neck_crystal_${i}`, nSpireGeo, matCrystal);
        nSpire.position.set(...dInfo.localPos);
        nSpire.rotation.x = -0.62;
        dInfo.bone.add(nSpire);
        nSpireGeo.dispose();

        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.004 * S);
        const tPlateGeo = makeRoundedBox(vInfo.radius * 1.35, 0.032 * S, 0.085 * S, 0.010 * S, 1, 2.3);
        const tPlate = makeMesh(`neck_throat_scute_${i}`, tPlateGeo, matBelly);
        tPlate.position.set(...vInfo.localPos);
        tPlate.rotation.x = vInfo.rotX;
        vInfo.bone.add(tPlate);
        tPlateGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('dragon_head', makeCreatureHeadLoft(headSpec), matScale));
    headOffset.add(headMesh);

    const facial = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matScale, primary: matScale, trim: matHorn, horn: matHorn, teeth: matHorn
    }, {
        faceHost: headOffset, archetypeRole: 'draconic', irisColor: coreHex,
        pupilShape: 'slit', hasArticulatedJaw: true, fangPairs: 2, attachCorrectives: true
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hRoot = evalCreatureHeadPoint(headSpec, 0.24, sgn * 44, -0.016 * S);
        const hLen = 0.34 * S * L.hornScale;
        const hornPts = [
            hRoot,
            [hRoot[0] + sgn * 0.055 * S, hRoot[1] + 0.08 * S * L.hornScale, hRoot[2] - 0.14 * S * L.hornScale],
            [hRoot[0] + sgn * 0.095 * S, hRoot[1] + 0.16 * S * L.hornScale, hRoot[2] - hLen * 0.88],
            [hRoot[0] + sgn * 0.11 * S, hRoot[1] + 0.19 * S * L.hornScale, hRoot[2] - hLen]
        ];
        const hornRaw = makeTaperedTube(hornPts, [0.036 * S, 0.028 * S, 0.017 * S, 0.004 * S], 10, 6);
        const hornGeo = bakeConvexEdgeHighlight(makeFaceted(hornRaw), 0.18, 0.55);
        headOffset.add(markNamedPart(makeMesh(`dragon_horn_${side}`, hornGeo, matCrystal)));
        hornGeo.dispose();

        const ckPt = evalCreatureHeadPoint(headSpec, 0.28, sgn * 86, -0.014 * S);
        const ckGeo = makeCrystalShardGeo(0.024 * S, 0.12 * S * L.hornScale, 5);
        const ckMesh = makeMesh(`dragon_cheek_fin_${side}`, ckGeo, matCrystal);
        ckMesh.position.set(...ckPt);
        ckMesh.rotation.set(-1.12, sgn * 0.35, -sgn * 0.85);
        headOffset.add(ckMesh);
        ckGeo.dispose();
    }

    if (armorTier >= 2) {
        const chamGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.22, tEnd: 0.82, clearance: 0.012 * S, thickness: 0.012 * S, spanAngleDeg: 70
        });
        headOffset.add(markNamedPart(makeMesh('dragon_chamfron', chamGeo, matMetal)));
        chamGeo.dispose();
    }

    const browPt = evalCreatureHeadPoint(headSpec, 0.36, 0, (armorTier >= 2 ? 0.030 : 0.006) * S);
    const browGeo = makeCrystalShardGeo(0.026 * S, 0.075 * S * L.hornScale, 6);
    const browPrism = makeMesh('dragon_brow_prism', browGeo, matCore);
    browPrism.position.set(...browPt);
    browPrism.rotation.x = 0.92;
    headOffset.add(browPrism);
    browGeo.dispose();

    const sWing = torsoSpec.evalAtZ(L.wingZ);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.72), sWing.topY - 0.05 * S, L.wingZ],
            flankAnchorInHub: [sgn * (sRear.rx * 0.78), sRear.cy + 0.04 * S, L.rearZ + 0.10 * S],
            humerusLength: L.wingHumerus,
            radiusLength: L.wingRadius,
            manusLength: L.wingManus,
            foldAmount: 0.14
        });

        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.046 * S, 0.036 * S], matScale, {
            embed: 0.02 * S, radialSeg: 8, parent: chain.shoulderHost
        });
        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.034 * S, 0.024 * S], matScale, {
            embed: 0.018 * S, radialSeg: 8, parent: chain.elbowHost
        });
        makeStrutBetween(`wing_manus_${side}`, [0, 0, 0], chain.manusEndLocal, [0.024 * S, 0.012 * S], matScale, {
            embed: 0.015 * S, radialSeg: 7, parent: chain.wristHost
        });

        const thumbGeo = makeCrystalShardGeo(0.022 * S, 0.13 * S * L.hornScale, 5);
        const thumbClaw = makeMesh(`wing_thumb_crystal_${side}`, thumbGeo, matCrystal);
        thumbClaw.position.set(0, 0.01 * S, 0.01 * S);
        thumbClaw.rotation.set(0.55, 0, -sgn * 0.32);
        chain.wristHost.add(thumbClaw);
        thumbGeo.dispose();

        chain.fingerSparsInWrist.forEach((spar, fIdx) => {
            if (spar.isLeadingEdge) return;
            makeStrutBetween(`wing_finger_${side}_${fIdx}`, spar.start, spar.end, [0.014 * S, 0.006 * S], matHorn, {
                embed: 0.012 * S, radialSeg: 6, parent: chain.wristHost
            });
        });

        makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            scallopDepth: 0.22, camber: 0.036, billow: 0.024,
            curvesInRootBoneSpace: true, parent: bodyPivot, receiveShadow: false
        });
    }

    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.06 * S;
    let rearLegLen = L.hipY - 0.06 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScale, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.115 : 0.128) * S,
                rJoint: (isFront ? 0.076 : 0.084) * S,
                rEnd: 0.058 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.74), originY, zPos],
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

            const talon = makeSculptedPawOrHoof(`talon_${prefix}${side}`, 'reptile_talon', {
                primary: matScale, claw: matHorn, pad: matBelly
            }, { scale: S * 1.05 });
            talon.position.set(...leg.footLocalPos);
            talon.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(talon);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.80,
                    clearance: 0.012 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, radialSeg: 10
                });
                const greave = makeMesh(`leg_greave_${prefix}${side}`, greaveGeo, matMetal);
                leg.lowerAttachFrame.add(greave);
                greaveGeo.dispose();
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScale, {
        scale: S, style: 'terrestrial', name: 'dragon_tail',
        length: 1.08 * S, droopY: -0.08 * S,
        rBase: 0.14 * S, rMid: 0.085 * S, rTip: 0.032 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-38, 38] } });
    }
    for (let ti = 0; ti < 2; ti++) {
        const tSpireGeo = makeCrystalShardGeo((0.034 - ti * 0.008) * S, (0.12 - ti * 0.025) * S * L.hornScale, 5);
        const tSpire = makeMesh(`tail_crystal_spike_${ti}`, tSpireGeo, matCrystal);
        tSpire.position.set(0, (0.075 - ti * 0.02) * S, -0.06 * S);
        tSpire.rotation.x = -0.58;
        tailRes.bones[ti].add(tSpire);
        tSpireGeo.dispose();
    }
    const tailTipMainGeo = makeCrystalShardGeo(0.052 * S, 0.22 * S * L.hornScale, 6);
    const tailTipMain = makeMesh('tail_crystal_spade', tailTipMainGeo, matCore);
    tailTipMain.rotation.x = -Math.PI * 0.5;
    tailRes.tipBone.add(tailTipMain);
    tailTipMainGeo.dispose();
    for (const sgn of [-1, 1]) {
        const tFlankGeo = makeCrystalShardGeo(0.032 * S, 0.15 * S * L.hornScale, 5);
        const tFlank = makeMesh(`tail_crystal_flank_${sgn > 0 ? 'l' : 'r'}`, tFlankGeo, matCrystal);
        tFlank.position.set(sgn * 0.028 * S, 0, 0.02 * S);
        tFlank.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.45);
        tailRes.tipBone.add(tFlank);
        tFlankGeo.dispose();
    }

    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    if (armorTier >= 1) {
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.19 * S, {
            thickness: 0.024 * S, clearance: 0.008 * S, spanAngleDeg: 112
        });
        bodyPivot.add(markNamedPart(makeMesh('dragon_saddle_pad', saddlePadGeo, matLeather)));
        saddlePadGeo.dispose();

        const pommelGeo = makeRoundedBox(0.18 * S, 0.085 * S, 0.055 * S, 0.018 * S, 2, 2.3);
        const pommel = makeMesh('saddle_pommel', pommelGeo, matMetal);
        const pomPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.16 * S, 0, 0.038 * S);
        pommel.position.set(...pomPt);
        pommel.rotation.x = 0.22;
        bodyPivot.add(pommel);
        pommelGeo.dispose();

        const cantleGeo = makeRoundedBox(0.22 * S, 0.105 * S, 0.055 * S, 0.020 * S, 2, 2.3);
        const cantle = makeMesh('saddle_cantle', cantleGeo, matMetal);
        const canPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.17 * S, 0, 0.044 * S);
        cantle.position.set(...canPt);
        cantle.rotation.x = -0.26;
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        buildSaddleBedroll('dragon_bedroll_r', torsoSpec, { cloth: matBelly, strap: matLeather, buckle: matMetal }, {
            scale: S, zCenter: L.saddleZ - 0.24 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const satFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.16 * S, 1.32, 0.030 * S);
        const satGeo = makeRoundedBox(0.08 * S, 0.16 * S, 0.18 * S, 0.022 * S, 2, 2.3);
        const satchel = markNamedPart(makeMesh('dragon_satchel_l', satGeo, matLeather));
        satchel.position.set(...satFrame.pos);
        satchel.rotation.set(...satFrame.rotLongitudinal);
        bodyPivot.add(satchel);
        satGeo.dispose();
        mountSurfaceDecal('satchel_crest_decal', satchel, decalCrestMat, [0.10 * S, 0.10 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045
        });

        if (armorTier >= 3) {
            const chestBardingGeo = makeCurvedPatch(sFront.rx * 1.65, 0.22 * S, 0.020 * S, 1.9 / S, 0.4 / S, { segX: 8, segY: 4, oval: 0.55 });
            const chestBarding = makeMesh('dragon_chest_barding', chestBardingGeo, matMetal);
            chestBarding.position.set(0, sFront.cy - 0.02 * S, L.halfL * 0.80);
            bodyPivot.add(chestBarding);
            chestBardingGeo.dispose();
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.036 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strapGeo = makeRoundedBox(0.022 * S, 0.30 * S, 0.034 * S, 0.006 * S, 1, 2.4);
        const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
        strap.position.set(0, -0.15 * S, 0);
        stPivot.add(strap);
        strapGeo.dispose();

        const ironGeo = makeRoundedBox(0.028 * S, 0.08 * S, 0.095 * S, 0.010 * S, 1, 2.5);
        const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, matMetal);
        iron.position.set(0, -0.32 * S, 0);
        stPivot.add(iron);
        ironGeo.dispose();

        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.075 * S, -0.035 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', (facial && facial.jawHost) || headOffset, [0, -0.02 * S, L.headLen * 0.80], [0, 0, 0], { accepts: ['vfx_breath'] });
    if (armorTier >= 1) {
        addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.06 * S, sMid.cy + 0.02 * S, L.saddleZ - 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(torsoMesh, { name: 'col_dragon_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_dragon_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });
    addAutoCollider(tailRes.mesh, { name: 'col_dragon_tail', type: 'capsule', parentNode: tailRes.bones[1], layer: 'creature', axis: 'z' });

    const wingSpanVal = (sWing.rx * 0.72 + L.wingHumerus + L.wingRadius + L.wingManus) * 2;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((rearLegLen * 0.22).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.34 * S).toFixed(4)),
            wingSpan: Number(wingSpanVal.toFixed(4))
        }
    });
}