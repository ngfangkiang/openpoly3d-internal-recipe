// Asset: armored_wyvern_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Articulated armored bipedal wyvern mount with 3-stage Z-fold bat-dragon wings,
// digitigrade clawed legs, draconic jaw, progressive barding, and rider harness.

export const meta = {
    id: 'armored_wyvern_mount',
    name: 'Articulated Armored Wyvern Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'flying_creature', 'equippable_sockets'],
    sceneTags: ['wyvern', 'dragon', 'mount', 'armored', 'fantasy', 'winged', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_gold', options: ['obsidian_gold', 'crimson_iron', 'emerald_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.54, min: 1.36, max: 1.72, step: 0.06 },
        wingSpan: { type: 'number', group: 'proportion', default: 2.80, min: 2.20, max: 3.40, step: 0.20 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian War Wyvern', values: { colorway: 'obsidian_gold', accentColor: '', bodyLength: 1.54, wingSpan: 2.80, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Scout Wyvern', values: { colorway: 'emerald_bronze', accentColor: '', bodyLength: 1.36, wingSpan: 2.20, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Dreadwing', values: { colorway: 'crimson_iron', accentColor: '', bodyLength: 1.72, wingSpan: 3.40, armorTier: 3, nightMode: false, scale: 1.16 } },
        night_or_state: { label: 'Runefire Nightwing', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', bodyLength: 1.56, wingSpan: 2.90, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Saddled Sky Courser', values: { colorway: 'crimson_iron', accentColor: '#FF9E2C', bodyLength: 1.48, wingSpan: 2.60, armorTier: 1, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['dragon_rider_knight', 'wyvern_roost_tower', 'dragonfire_lance', 'armored_saddle_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        makeTaperedTube, makeCurvedPatch, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        blendSeamNormals, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_gold', 'crimson_iron', 'emerald_bronze'], 'obsidian_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.36, 1.72, 1.54);
    const wingSpan = clamp(options.wingSpan, 2.20, 3.40, 2.80);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, armorTier, nightMode, scale: S });

    const PALETTES = {
        obsidian_gold: {
            scales: '#2D323E', belly: '#6E7685', membrane: '#522634',
            leather: '#5A3A22', cloth: '#9E2E3B', armor: '#D4A24C', armorDark: '#3A414A',
            horn: '#D8C7A8', glow: '#FF9E2C'
        },
        crimson_iron: {
            scales: '#7D2428', belly: '#C99575', membrane: '#4A1A1E',
            leather: '#4A2D1A', cloth: '#2D3B54', armor: '#A6B3C2', armorDark: '#343A44',
            horn: '#E3D4B8', glow: '#FF3B6B'
        },
        emerald_bronze: {
            scales: '#265C4B', belly: '#9EB896', membrane: '#1F3F38',
            leather: '#5E3E26', cloth: '#B84A32', armor: '#C48A47', armorDark: '#38423D',
            horn: '#DDD0B3', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chestRxBase = 0.29 * S;
    const halfSpanTarget = wingSpan * 0.5 * S;
    const armSpan = Math.max(0.75 * S, halfSpanTarget - chestRxBase * 0.80);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: chestRxBase,
        chestRy: 0.33 * S,
        hipY: 0.96 * S,
        rearZ: -bodyLength * 0.22 * S,
        wingShoulderZ: bodyLength * 0.24 * S,
        saddleZ: -0.02 * S,
        headLen: 0.50 * S,
        neckH: 0.52 * S,
        neckFwd: 0.36 * S,
        tailLen: 1.18 * S,
        humerusLen: armSpan * 0.32,
        radiusLen: armSpan * 0.36,
        manusLen: armSpan * 0.32,
        wingSpanWorld: wingSpan * S,
        stirrupDrop: 0.36 * S
    });

    const matScales = makeMat('mat_wyvern_scales', 'organic_skin', {
        color: pal.scales, roughness: 0.46, metalness: 0.06, microKind: 'scales'
    });
    const matBelly = makeMat('mat_wyvern_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.54, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matMembrane = makeMat('mat_wyvern_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.62, metalness: 0.02, side: THREE.DoubleSide, microKind: 'leather'
    });
    const matLeather = makeMat('mat_wyvern_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_wyvern_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matArmor = makeMat('mat_wyvern_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matArmorDark = makeMat('mat_wyvern_armor_dark', 'metal_hardware', {
        color: pal.armorDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matHorn = makeMat('mat_wyvern_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone'
    });
    const matGlow = makeMat('mat_wyvern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_wyvern_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.armorDark, primaryColor: pal.armor, accentColor: glowHex, transparentBg: false
        });
    }, { size: 256, roughness: 0.34, metalness: 0.45, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wyvern_scales) matByName.mat_wyvern_scales.color.set(p.scales);
        if (matByName.mat_wyvern_belly) matByName.mat_wyvern_belly.color.set(p.belly);
        if (matByName.mat_wyvern_membrane) matByName.mat_wyvern_membrane.color.set(p.membrane);
        if (matByName.mat_wyvern_leather) matByName.mat_wyvern_leather.color.set(p.leather);
        if (matByName.mat_wyvern_cloth) matByName.mat_wyvern_cloth.color.set(p.cloth);
        if (matByName.mat_wyvern_armor) matByName.mat_wyvern_armor.color.set(p.armor);
        if (matByName.mat_wyvern_armor_dark) matByName.mat_wyvern_armor_dark.color.set(p.armorDark);
        if (matByName.mat_wyvern_horn) matByName.mat_wyvern_horn.color.set(p.horn);
        if (matByName.mat_wyvern_glow) {
            matByName.mat_wyvern_glow.color.set(g);
            setDayEmissive(matByName.mat_wyvern_glow, g, 0.28);
            setNightEmissive(matByName.mat_wyvern_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.72, 0.05 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.12,
        sternalKeel: 0.18,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.10, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('wyvern_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 }), matScales));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.wingShoulderZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral countershaded belly scutes along torso
    const scuteZs = [-0.56, -0.34, -0.12, 0.10, 0.32, 0.54];
    for (let i = 0; i < scuteZs.length; i++) {
        const z = scuteZs[i] * L.halfL;
        const sl = torsoSpec.evalAtZ(z);
        const scGeo = makeCurvedPatch(sl.rx * 1.18, L.len * 0.12, 0.012 * S, 1 / Math.max(0.14 * S, sl.rx * 1.05), 0, { segX: 6, segY: 3, oval: 0.72 });
        const sc = makeMesh(`wyvern_belly_scute_${i}`, scGeo, matBelly);
        sc.rotation.x = Math.PI * 0.5;
        sc.position.set(0, sl.botY + 0.004 * S, z);
        bodyPivot.add(sc);
        scGeo.dispose();
    }

    // Muscular rear haunch masses blended into torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.85, scaleY: 1.12, scaleZ: 1.24, seed: sgn > 0 ? 11 : 17 });
        const haunch = makeMesh(`wyvern_haunch_${side}`, hGeo, matScales);
        haunch.position.set(sgn * (sRear.rx * 0.66), sRear.cy - 0.04 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunch);
        bodyPivot.updateMatrixWorld(true);
        blendSeamNormals(haunch, haunch.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.06 * S);
        hGeo.dispose();
    }

    // Dorsal osteoderm spines strictly outside rider seat clearance (|z - L.saddleZ| > 0.18 * S)
    const dorsalSpineZs = [L.saddleZ + 0.24 * S, L.saddleZ + 0.40 * S, L.saddleZ - 0.24 * S, L.saddleZ - 0.40 * S, L.saddleZ - 0.54 * S];
    for (let i = 0; i < dorsalSpineZs.length; i++) {
        const z = dorsalSpineZs[i];
        if (Math.abs(z) > L.halfL * 0.80) continue;
        const pt = torsoSpec.evalSurfaceAt(z, 0, -0.012 * S);
        const hSp = (i < 2 ? 0.095 : 0.075) * S;
        const spGeo = makeTaperedTube([[0, 0, 0], [0, hSp * 0.6, -0.02 * S], [0, hSp, -0.055 * S]], [0.022 * S, 0.015 * S, 0.004 * S], 6, 6);
        const sp = makeMesh(`wyvern_dorsal_spine_${i}`, spGeo, matHorn);
        sp.position.set(pt[0], pt[1], pt[2]);
        bodyPivot.add(sp);
        spGeo.dispose();
    }

    // Neck + dorsal crest + ventral throat scutes
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.24 * S,
        craniumH: 0.22 * S,
        snoutW: 0.145 * S,
        snoutH: 0.135 * S,
        snoutDrop: 0.025 * S,
        browRidge: 0.032 * S,
        cheekboneFlare: 0.024 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScales, {
        scale: S,
        name: 'wyvern_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.50,
        rMid: 0.135 * S,
        rTip: 0.105 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });
    markNamedPart(neckRes.neckPivot);

    for (let i = 0; i < 3; i++) {
        const u = 0.22 + i * 0.23;
        const dInfo = neckRes.evalNeckAt(u, -0.008 * S);
        const spLen = (0.095 - i * 0.012) * S;
        const spGeo = makeTaperedTube([[0, 0, 0], [0, spLen * 0.55, -0.022 * S], [0, spLen, -0.055 * S]], [0.020 * S, 0.013 * S, 0.004 * S], 6, 6);
        const sp = makeMesh(`wyvern_neck_spine_${i}`, spGeo, matHorn);
        sp.position.set(dInfo.localPos[0], dInfo.localPos[1], dInfo.localPos[2]);
        dInfo.bone.add(sp);
        spGeo.dispose();

        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.004 * S);
        const plateMat = armorTier >= 2 ? matArmor : matBelly;
        const pW = vInfo.radius * (armorTier >= 2 ? 1.55 : 1.25);
        const pGeo = makeCurvedPatch(pW, 0.095 * S, 0.010 * S, 1 / Math.max(0.09 * S, vInfo.radius * 1.1), 0, { segX: 6, segY: 3, oval: 0.6 });
        const plate = makeMesh(`wyvern_throat_plate_${i}`, pGeo, plateMat);
        plate.position.set(vInfo.localPos[0], vInfo.localPos[1], vInfo.localPos[2]);
        plate.rotation.x = vInfo.rotX;
        vInfo.bone.add(plate);
        pGeo.dispose();
    }

    // Head, draconic facial features, horns (with right-horn battle ring asymmetry), and chamfron
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-20, 20] }
    }));
    const headMesh = markNamedPart(makeMesh('wyvern_head', makeCreatureHeadLoft(headSpec), matScales));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matScales, trim: matHorn, horn: matHorn, trimDark: matArmorDark },
        { archetypeRole: 'draconic', irisColor: glowHex, pupilShape: 'slit', hasArticulatedJaw: true, fangPairs: 3 }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hRoot = evalCreatureHeadPoint(headSpec, 0.16, sgn * 42, -0.016 * S);
        const hornPts = [
            [0, 0, 0],
            [sgn * 0.055 * S, 0.085 * S, -0.11 * S],
            [sgn * 0.095 * S, 0.145 * S, -0.26 * S],
            [sgn * 0.085 * S, 0.175 * S, -0.38 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.036 * S, 0.026 * S, 0.016 * S, 0.005 * S], 10, 7);
        const hornMesh = makeMesh(`wyvern_horn_${side}`, hornGeo, matHorn);
        hornMesh.position.set(hRoot[0], hRoot[1], hRoot[2]);
        headPivot.add(hornMesh);
        hornGeo.dispose();

        // Hero Asymmetry: forged brass battle-band around the right horn
        if (side === 'r') {
            const bandGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12);
            const band = makeMesh('wyvern_horn_band_r', bandGeo, matArmor);
            band.position.set(hRoot[0] + sgn * 0.068 * S, hRoot[1] + 0.105 * S, hRoot[2] - 0.165 * S);
            band.rotation.set(0.55, sgn * 0.28, 0);
            headPivot.add(band);
            bandGeo.dispose();
        }

        // Cheek frill spike
        const cRoot = evalCreatureHeadPoint(headSpec, 0.24, sgn * 96, -0.012 * S);
        const ckGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.045 * S, -0.015 * S, -0.09 * S], [sgn * 0.065 * S, -0.02 * S, -0.16 * S]], [0.022 * S, 0.014 * S, 0.004 * S], 6, 6);
        const ck = makeMesh(`wyvern_cheek_horn_${side}`, ckGeo, matHorn);
        ck.position.set(cRoot[0], cRoot[1], cRoot[2]);
        headPivot.add(ck);
        ckGeo.dispose();
    }

    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.88, clearance: 0.012 * S, thickness: 0.012 * S, spanAngleDeg: 72, crestHeight: 0.020 * S
        });
        headPivot.add(markNamedPart(makeMesh('wyvern_chamfron', chamfronGeo, matArmor)));
        chamfronGeo.dispose();
    }
    const browPt = evalCreatureHeadPoint(headSpec, 0.34, 0, armorTier >= 2 ? 0.052 * S : 0.012 * S);
    const browGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
    const browGem = makeMesh('wyvern_brow_gem', browGemGeo, matGlow, false);
    browGem.position.set(browPt[0], browPt[1], browPt[2]);
    browGem.scale.set(0.85, 0.72, 1.35);
    headPivot.add(browGem);
    browGemGeo.dispose();

    // 3-Stage Z-Fold Bat-Dragon Wings (creature_body space: +X = L, -X = R)
    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapPt = torsoSpec.evalSurfaceAt(L.wingShoulderZ, sgn * (62 * Math.PI / 180), -0.016 * S);
        const flankPt = torsoSpec.evalSurfaceAt(L.rearZ + 0.06 * S, sgn * (98 * Math.PI / 180), -0.016 * S);
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: scapPt,
            flankAnchorInHub: flankPt,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: 0.16
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        const humGeo = makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [0.062 * S, 0.044 * S], 8, 7);
        chain.shoulderHost.add(makeMesh(`wyvern_wing_humerus_${side}`, humGeo, matScales));
        humGeo.dispose();

        const radGeo = makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [0.044 * S, 0.032 * S], 8, 7);
        chain.elbowHost.add(makeMesh(`wyvern_wing_radius_${side}`, radGeo, matScales));
        radGeo.dispose();

        const manGeo = makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [0.030 * S, 0.010 * S], 8, 6);
        chain.wristHost.add(makeMesh(`wyvern_wing_manus_${side}`, manGeo, matScales));
        manGeo.dispose();

        // Sculpted wing-thumb claw hook at wrist
        const clawGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.025 * S, 0.065 * S, 0.055 * S], [sgn * 0.030 * S, 0.095 * S, 0.115 * S]], [0.020 * S, 0.014 * S, 0.004 * S], 7, 6);
        chain.wristHost.add(makeMesh(`wyvern_wing_claw_${side}`, clawGeo, matHorn));
        clawGeo.dispose();

        // Trailing bat-dragon finger spars (skip leading edge spar to avoid duplicate manus)
        for (let fi = 0; fi < chain.fingerSparsInWrist.length; fi++) {
            const spar = chain.fingerSparsInWrist[fi];
            if (spar.isLeadingEdge) continue;
            const fGeo = makeTaperedTube([spar.start, spar.end], [0.018 * S, 0.006 * S], 7, 5);
            chain.wristHost.add(makeMesh(`wyvern_wing_finger_${side}_${fi}`, fGeo, matHorn));
            fGeo.dispose();
        }

        // Skinned bat-dragon membrane (dimensionless scallopDepth, receiveShadow: false)
        makeSkinnedWingMembrane(`wyvern_wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            weightMode: 'span',
            parent: bodyPivot,
            segU: 16,
            segV: 8,
            scallopDepth: 0.22,
            camber: 0.036,
            billow: 0.024,
            curvesInRootBoneSpace: true,
            receiveShadow: false
        });

        // Wing shoulder pauldron & elbow/wrist armor
        if (armorTier >= 2) {
            const pGeo = makeCurvedPatch(0.24 * S, 0.18 * S, 0.014 * S, 2.8 / S, 1.4 / S, { segX: 7, segY: 4, oval: 0.55 });
            const pauldron = makeMesh(`wyvern_wing_pauldron_${side}`, pGeo, matArmor);
            pauldron.position.set(chain.humerusEndLocal[0] * 0.35, chain.humerusEndLocal[1] * 0.35 + 0.048 * S, chain.humerusEndLocal[2] * 0.35);
            pauldron.rotation.set(-Math.PI * 0.42, 0, sgn * -0.28);
            chain.shoulderHost.add(pauldron);
            pGeo.dispose();
        }
        if (armorTier >= 3) {
            const vamGeo = makeTaperedTube([[0, 0, 0], [chain.radiusEndLocal[0] * 0.58, chain.radiusEndLocal[1] * 0.58, chain.radiusEndLocal[2] * 0.58]], [0.052 * S, 0.044 * S], 6, 7);
            chain.elbowHost.add(makeMesh(`wyvern_wing_vambrace_${side}`, vamGeo, matArmorDark));
            vamGeo.dispose();
            const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
            const stud = makeMesh(`wyvern_wing_rune_${side}`, studGeo, matGlow, false);
            stud.position.set(chain.radiusEndLocal[0] * 0.28, chain.radiusEndLocal[1] * 0.28 + 0.042 * S, chain.radiusEndLocal[2] * 0.28 + 0.015 * S);
            chain.elbowHost.add(stud);
            studGeo.dispose();
        }

        // Analytical OBB wing collider
        addCollider({
            name: `col_wyvern_wing_${side}`,
            type: 'box',
            parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5, chain.radiusEndLocal[2] * 0.5 - 0.14 * S],
            halfExtents: [L.radiusLen * 0.55, 0.07 * S, 0.26 * S],
            layer: 'creature'
        });
    }

    // 2 Digitigrade Rear Hind Legs (Rear Leg +X Sign Law: -20 / +42 / -22 deg)
    const deg = Math.PI / 180;
    const restX = -20;
    const lowerX = 42;
    const ankleX = -22;
    const a1 = restX * deg;
    const a2 = (restX + lowerX) * deg;
    const a3 = (restX + lowerX + ankleX) * deg;
    const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
    const legOriginY = sRear.cy - sRear.ry * 0.20;
    const totalLegDrop = (L.hipY + legOriginY - 0.065 * S) / Math.max(0.6, cosSum);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_r${side}`, matScales, {
            digitigrade: true,
            upperLen: totalLegDrop * 0.42,
            lowerLen: totalLegDrop * 0.36,
            tarsusLen: totalLegDrop * 0.22,
            rTop: 0.135 * S,
            rJoint: 0.088 * S,
            rEnd: 0.066 * S,
            chubbyFlare: 0.20,
            profile: 'anatomical_leg',
            isLeg: true,
            origin: [sgn * (sRear.rx * 0.78), legOriginY, L.rearZ],
            restAngleXDeg: restX,
            lowerBendXDeg: lowerX,
            ankleBendXDeg: ankleX,
            upperBoneName: `leg_r${side}_pivot`,
            lowerBoneName: `shin_r${side}_pivot`,
            ankleBoneName: `ankle_r${side}_pivot`,
            parent: bodyPivot
        });
        markNamedPart(leg.upperBone);
        markNamedPart(leg.lowerBone);
        markNamedPart(leg.ankleBone);
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

        const talon = makeSculptedPawOrHoof(`talon_r${side}`, 'reptile_talon', {
            primary: matScales, claw: matHorn, pad: matBelly
        }, { scale: S * 1.15 });
        talon.position.set(...leg.footLocalPos);
        talon.rotation.set(...leg.footWorldFlatRot);
        leg.ankleBone.add(talon);

        if (armorTier >= 2) {
            const greaveGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84,
                clearance: 0.012 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, radialSeg: 10
            });
            leg.lowerAttachFrame.add(makeMesh(`wyvern_greave_r${side}`, greaveGeo, matArmor));
            greaveGeo.dispose();
        }
    }

    // Articulated Tail + Barbed Spade Tip
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScales, {
        scale: S,
        style: 'terrestrial',
        name: 'wyvern_tail',
        zAttach: -L.halfL * 0.80,
        length: L.tailLen,
        droopY: -0.14 * S,
        rBase: 0.12 * S,
        rMid: 0.068 * S,
        rTip: 0.028 * S,
        boneCount: 3,
        bonePrefix: 'tail',
        tubularSeg: 14,
        radialSeg: 8
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-38, 38] } });
    }
    const spadePts = [
        [0, 0.03 * S], [0.11 * S, -0.06 * S], [0.065 * S, -0.15 * S], [0, -0.28 * S],
        [-0.065 * S, -0.15 * S], [-0.11 * S, -0.06 * S]
    ];
    const spadeGeo = makeBeveledExtrude(spadePts, 0.018 * S, 0.005 * S, { axis: 'y', bevelSegments: 2 });
    const spade = makeMesh('wyvern_tail_spade', spadeGeo, armorTier >= 3 ? matArmor : matHorn);
    spade.position.set(0, 0, 0.02 * S);
    tailRes.tipBone.add(spade);
    spadeGeo.dispose();

    // Progressive Saddle, Barding, Asymmetric Bedroll & Satchel, Chest Breastplate + Heraldic Crest
    if (armorTier >= 1) {
        const padGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.21 * S, L.saddleZ + 0.19 * S, {
            thickness: 0.022 * S, clearance: 0.008 * S, spanAngleDeg: 112
        });
        bodyPivot.add(markNamedPart(makeMesh('wyvern_saddle_pad', padGeo, matLeather)));
        padGeo.dispose();

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.17 * S, 0, 0.032 * S);
        const cantleGeo = makeRoundedBox(0.26 * S, 0.13 * S, 0.055 * S, 0.018 * S, 2, 2.4);
        const cantle = makeMesh('wyvern_saddle_cantle', cantleGeo, matLeather);
        cantle.position.set(0, cantlePt[1] + 0.045 * S, cantlePt[2]);
        cantle.rotation.x = -0.24;
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.16 * S, 0, 0.032 * S);
        const pommelGeo = makeRoundedBox(0.22 * S, 0.10 * S, 0.052 * S, 0.016 * S, 2, 2.4);
        const pommel = makeMesh('wyvern_saddle_pommel', pommelGeo, matArmor);
        pommel.position.set(0, pommelPt[1] + 0.035 * S, pommelPt[2]);
        pommel.rotation.x = 0.20;
        bodyPivot.add(pommel);
        pommelGeo.dispose();

        // Hero Asymmetry: right-flank conformed bedroll + left-flank expedition satchel
        buildSaddleBedroll('wyvern_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matArmor }, {
            scale: S, zCenter: L.saddleZ - 0.26 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.22 * S, 96 * deg, 0.026 * S);
        const bagGeo = makeRoundedBox(0.085 * S, 0.16 * S, 0.19 * S, 0.020 * S, 2, 2.4);
        const bag = makeMesh('wyvern_saddlebag_l_mesh', bagGeo, matLeather);
        bag.position.set(...bagFrame.pos);
        bag.rotation.set(0, 0.12, -0.18);
        bodyPivot.add(bag);
        bagGeo.dispose();
        const claspGeo = makeRoundedBox(0.024 * S, 0.038 * S, 0.055 * S, 0.006 * S, 1, 2.4);
        const clasp = makeMesh('wyvern_saddlebag_clasp_l', claspGeo, matArmor);
        clasp.position.set(bagFrame.pos[0] + 0.042 * S, bagFrame.pos[1] + 0.01 * S, bagFrame.pos[2]);
        bodyPivot.add(clasp);
        claspGeo.dispose();
    }

    if (armorTier >= 2) {
        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.72, Math.PI, 0.014 * S);
        const peytralGeo = makeRoundedBox(sFront.rx * 1.15, 0.22 * S, 0.042 * S, 0.014 * S, 2, 2.3);
        const peytral = markNamedPart(makeMesh('wyvern_chest_peytral', peytralGeo, matArmor));
        peytral.position.set(0, chestPt[1] + 0.10 * S, L.halfL * 0.84);
        peytral.rotation.x = 0.42;
        bodyPivot.add(peytral);
        peytralGeo.dispose();
        mountSurfaceDecal('wyvern_crest_decal', peytral, decalCrest, [0.15 * S, 0.15 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const skFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ, sgn * (78 * deg), 0.018 * S);
            const skGeo = makeCurvedPatch(0.28 * S, 0.16 * S, 0.012 * S, 2.2 / S, 0, { segX: 6, segY: 3, oval: 0.45 });
            const skirt = makeMesh(`wyvern_flank_armor_${side}`, skGeo, matArmorDark);
            skirt.position.set(...skFrame.pos);
            skirt.rotation.set(0, sgn * Math.PI * 0.5, 0);
            bodyPivot.add(skirt);
            skGeo.dispose();
        }
    }

    if (armorTier >= 3) {
        const croupGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.72, L.saddleZ - 0.24 * S, {
            thickness: 0.016 * S, clearance: 0.012 * S, spanAngleDeg: 105
        });
        bodyPivot.add(makeMesh('wyvern_croup_barding', croupGeo, matArmor));
        croupGeo.dispose();
    }

    // Swinging Stirrups & Mandatory Mount Sockets
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.032 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = markNamedPart(mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.025 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.06 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        }));
        const strapGeo = makeRoundedBox(0.024 * S, L.stirrupDrop * 0.85, 0.042 * S, 0.008 * S, 1, 2.4);
        const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
        strap.position.set(0, -L.stirrupDrop * 0.44, 0);
        stPivot.add(strap);
        strapGeo.dispose();
        const ironGeo = makeRoundedBox(0.030 * S, 0.08 * S, 0.085 * S, 0.010 * S, 1, 2.6);
        const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, matArmor);
        iron.position.set(0, -L.stirrupDrop * 0.92, 0);
        stPivot.add(iron);
        ironGeo.dispose();
        addSocket(`stirrup_${side}`, stPivot, [0, -L.stirrupDrop, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headPivot, [sgn * 0.075 * S, -0.025 * S, L.headLen * 0.62], [0, 0, 0], { accepts: ['reins_anchor'] });
    }
    addSocket('head_top', headPivot, [0, 0.14 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.08 * S, sMid.cy + 0.04 * S, L.saddleZ - 0.22 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(torsoMesh, { name: 'col_wyvern_torso', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });

    const legLenMetric = Number((L.hipY - 0.065 * S).toFixed(4));
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: legLenMetric,
            frontLegLength: legLenMetric,
            rearLegLength: legLenMetric,
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.wingShoulderZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(L.stirrupDrop.toFixed(4)),
            wingSpan: Number(L.wingSpanWorld.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4))
        }
    });
}