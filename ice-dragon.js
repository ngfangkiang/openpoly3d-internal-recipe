// Asset: ice_dragon | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Winged quadruped frost dragon mount with articulated bat-dragon wings, draconic jaw, glacial crystal crest & tiered barding.
export const meta = {
    id: 'ice_dragon',
    name: 'Ice Dragon',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'flying_wings'],
    sceneTags: ['dragon', 'ice', 'frost', 'mount', 'fantasy', 'quadruped', 'winged'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_sapphire', options: ['glacier_sapphire', 'aurora_frost', 'obsidian_blizzard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.82, min: 1.58, max: 2.08, step: 0.05 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.45, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier War-Drake', values: { colorway: 'glacier_sapphire', accentColor: '', bodyLength: 1.82, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Frost Hatchling', values: { colorway: 'glacier_sapphire', accentColor: '', bodyLength: 1.58, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Glacier Sovereign', values: { colorway: 'aurora_frost', accentColor: '', bodyLength: 2.08, hornOrCrestScale: 1.35, armorTier: 3, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Abyssal Frost Wyrm', values: { colorway: 'obsidian_blizzard', accentColor: '#00E5FF', bodyLength: 1.86, hornOrCrestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Aurora Scout Drake', values: { colorway: 'aurora_frost', accentColor: '#7DF9FF', bodyLength: 1.72, hornOrCrestScale: 1.25, armorTier: 1, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['frost_dragon_rider', 'glacier_crystal_lance', 'arctic_dragon_roost', 'frost_breath_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeBackMountWingChain, makeSkinnedWingMembrane,
        makeCurvedPatch, makeSmoothBlob, makeTaperedTube, makeBeveledExtrude, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_sapphire', 'aurora_frost', 'obsidian_blizzard'], 'glacier_sapphire');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.58, 2.08, 1.82);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.65, 1.45, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        glacier_sapphire: {
            scale: '#3B6EA5', belly: '#D8EAF6', membrane: '#5889B8',
            horn: '#B9D2E6', ice: '#8FD3F4', leather: '#3D4858', fur: '#EEF5FB',
            armor: '#B8C8D8', core: '#00E5FF'
        },
        aurora_frost: {
            scale: '#7FAAC8', belly: '#F2F8FC', membrane: '#93C4DE',
            horn: '#D4E4F0', ice: '#B2ECFF', leather: '#4D5C6E', fur: '#F7FBFF',
            armor: '#D4A24C', core: '#7DF9FF'
        },
        obsidian_blizzard: {
            scale: '#2B3A4E', belly: '#8AA4BC', membrane: '#385270',
            horn: '#7A90A6', ice: '#5EC8F2', leather: '#28303C', fur: '#C8D8E6',
            armor: '#7D8FA3', core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_sapphire;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.36 * S,
        hipY: 0.96 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: -0.04 * S,
        wingShoulderZ: bodyLength * 0.21 * S,
        wingHumerusLen: 0.56 * S,
        wingRadiusLen: 0.68 * S,
        wingManusLen: 0.72 * S,
        wingFold: 0.16,
        headLen: 0.52 * S,
        neckH: 0.62 * S,
        neckFwd: 0.44 * S,
        hornScale: hornOrCrestScale,
        tailLen: 1.38 * S
    });

    const matScale = makeMat('mat_dragon_scale', 'primary_surface', {
        color: pal.scale, roughness: 0.44, metalness: 0.06, microKind: 'scales', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_dragon_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.54, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'cool'
    });
    const matMembrane = makeMat('mat_dragon_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.48, metalness: 0.04, side: THREE.DoubleSide, aoMode: 'cool'
    });
    const matHorn = makeMat('mat_dragon_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.64, metalness: 0.04, microKind: 'horn_bone', aoMode: 'cool'
    });
    const matIce = makeMat('mat_dragon_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.14, metalness: 0.16, hdrClearcoat: 0.85,
        emissive: pal.ice, emissiveIntensity: nightMode ? 0.28 : 0.06,
        dayEmissive: pal.ice, dayEmissiveIntensity: 0.06, nightEmissive: pal.ice, nightEmissiveIntensity: 0.28
    });
    const matLeather = makeMat('mat_dragon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matFur = makeMat('mat_dragon_fur', 'cloth_accent', {
        color: pal.fur, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matArmor = makeMat('mat_dragon_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCore = makeMat('mat_dragon_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25, nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_sapphire;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_dragon_scale) matByName.mat_dragon_scale.color.set(p.scale);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_dragon_membrane) matByName.mat_dragon_membrane.color.set(p.membrane);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_dragon_ice) {
            matByName.mat_dragon_ice.color.set(p.ice);
            setDayEmissive(matByName.mat_dragon_ice, p.ice, 0.06);
            setNightEmissive(matByName.mat_dragon_ice, p.ice, 0.28);
        }
        if (matByName.mat_dragon_leather) matByName.mat_dragon_leather.color.set(p.leather);
        if (matByName.mat_dragon_fur) matByName.mat_dragon_fur.color.set(p.fur);
        if (matByName.mat_dragon_armor) matByName.mat_dragon_armor.color.set(p.armor);
        if (matByName.mat_dragon_core) {
            matByName.mat_dragon_core.color.set(c);
            setDayEmissive(matByName.mat_dragon_core, c, 0.25);
            setNightEmissive(matByName.mat_dragon_core, c, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.90, 0.055 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.16,
        bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.18, ribFluting: 0.08, flankTuck: 0.14, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo(), matScale));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral belly scutes strictly inside [-0.76 * halfL, +0.72 * halfL]
    for (let i = 0; i < 5; i++) {
        const zScute = L.halfL * (0.62 - i * 0.32);
        const sl = torsoSpec.evalAtZ(zScute);
        const scuteGeo = makeCurvedPatch(sl.rx * 1.18, 0.22 * S, 0.018 * S, 1.45 / Math.max(0.22, sl.rx), 0.18, { segX: 6, segY: 3, oval: 0.25 });
        const scute = makeMesh(`dragon_belly_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(0, sl.botY + 0.014 * S, zScute);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    // Glacial dorsal crystal shard helper
    const makeIceShardGeo = (h, w, d) => {
        const pts = [[0, h], [w * 0.5, h * 0.32], [w * 0.36, 0], [-w * 0.36, 0], [-w * 0.5, h * 0.32]];
        return bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(pts, d, 0.004 * S, { axis: 'x', bevelSegments: 1 })), 0.14);
    };

    // Dorsal ice-crystal spines outside rider seat clearance (exclude |z - saddleZ| <= 0.22 * S)
    const torsoSpineZs = [L.halfL * 0.58, L.halfL * 0.38, -L.halfL * 0.42, -L.halfL * 0.62, -L.halfL * 0.78];
    for (const [idx, zPos] of torsoSpineZs.entries()) {
        const sl = torsoSpec.evalAtZ(zPos);
        const hShard = (idx < 2 ? 0.15 : 0.13 - (idx - 2) * 0.018) * S * L.hornScale;
        const shardGeo = makeIceShardGeo(hShard, 0.068 * S, 0.036 * S);
        const shard = makeMesh(`dragon_dorsal_ice_${idx}`, shardGeo, matIce);
        shard.position.set(0, sl.topY - 0.018 * S, zPos);
        shard.rotation.x = -0.34;
        bodyPivot.add(shard);
        shardGeo.dispose();
    }

    // Asymmetric hero accent #1: glacial crystal cluster on left shoulder
    const sLeftShoulder = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.06 * S, 0.92, -0.014 * S);
    for (let k = 0; k < 3; k++) {
        const shGeo = makeIceShardGeo((0.11 - k * 0.022) * S * L.hornScale, 0.044 * S, 0.028 * S);
        const sh = makeMesh(`dragon_shoulder_crystal_l_${k}`, shGeo, k === 0 ? matCore : matIce);
        sh.position.set(sLeftShoulder.pos[0] + (k - 1) * 0.016 * S, sLeftShoulder.pos[1] + k * 0.018 * S, sLeftShoulder.pos[2] - k * 0.036 * S);
        sh.rotation.set(-0.28 + k * 0.08, 0.25, -0.78 - k * 0.14);
        bodyPivot.add(sh);
        shGeo.dispose();
    }

    // Neck & Draconic Head
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.24 * S,
        craniumH: 0.22 * S,
        snoutW: 0.145 * S,
        snoutH: 0.125 * S,
        snoutDrop: 0.018 * S,
        browRidge: 0.20,
        orbitIndent: 0.16,
        cheekboneFlare: 0.18
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScale, {
        scale: S, name: 'dragon_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.185 * S, rMid: 0.142 * S, rTip: 0.106 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });
    for (const [idx, uNeck] of [0.22, 0.46, 0.70].entries()) {
        const dorsal = neckRes.evalNeckAt(uNeck, -0.014 * S);
        const crestGeo = makeIceShardGeo((0.145 - idx * 0.015) * S * L.hornScale, 0.064 * S, 0.032 * S);
        const crest = makeMesh(`dragon_neck_ice_${idx}`, crestGeo, matIce);
        crest.position.set(...dorsal.localPos);
        crest.rotation.x = -0.58;
        dorsal.bone.add(crest);
        crestGeo.dispose();

        const throat = neckRes.evalNeckSurfaceAt(uNeck, Math.PI, 0.004 * S);
        const plateGeo = makeRoundedBox(throat.radius * 1.25, 0.075 * S, 0.032 * S, 0.010 * S, 1, 2.2);
        const plate = makeMesh(`dragon_throat_scute_${idx}`, plateGeo, matBelly);
        plate.position.set(...throat.localPos);
        plate.rotation.x = throat.rotX;
        throat.bone.add(plate);
        plateGeo.dispose();
    }

    // Localized glowing frost-breath throat core gem
    const throatCoreInfo = neckRes.evalNeckSurfaceAt(0.40, Math.PI, 0.016 * S);
    const throatCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.55 })), 0.12);
    const throatCore = makeMesh('dragon_throat_core', throatCoreGeo, matCore);
    throatCore.position.set(...throatCoreInfo.localPos);
    throatCore.rotation.x = throatCoreInfo.rotX;
    throatCoreInfo.bone.add(throatCore);
    throatCoreGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('dragon_head', makeCreatureHeadLoft(headSpec), matScale));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matScale, trim: matBelly, horn: matHorn, teeth: matHorn },
        {
            faceHost: headOffset, archetypeRole: 'draconic',
            irisColor: coreHex, pupilShape: 'slit',
            hasArticulatedJaw: true, fangPairs: 2, browFierceness: 0.85, attachCorrectives: true
        }
    );

    // Swept glacial dragon horns (right horn has battle-chipped tip with ice crystal regrowth)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hRoot = evalCreatureHeadPoint(headSpec, 0.22, sgn * 36, -0.016 * S);
        const hLen = (side === 'l' ? 0.34 : 0.27) * S * L.hornScale;
        const hornPts = [
            hRoot,
            [hRoot[0] + sgn * 0.055 * S * L.hornScale, hRoot[1] + 0.09 * S * L.hornScale, hRoot[2] - hLen * 0.42],
            [hRoot[0] + sgn * 0.115 * S * L.hornScale, hRoot[1] + 0.165 * S * L.hornScale, hRoot[2] - hLen * 0.82],
            [hRoot[0] + sgn * 0.14 * S * L.hornScale, hRoot[1] + 0.195 * S * L.hornScale, hRoot[2] - hLen]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.036 * S, 0.026 * S, 0.016 * S, side === 'l' ? 0.005 * S : 0.013 * S], 10, 7);
        headOffset.add(markNamedPart(makeMesh(`dragon_horn_${side}`, hornGeo, matHorn)));
        hornGeo.dispose();

        if (side === 'r') {
            const tipPt = hornPts[3];
            const iceTipGeo = makeIceShardGeo(0.085 * S * L.hornScale, 0.030 * S, 0.024 * S);
            const iceTip = makeMesh('dragon_horn_ice_regrowth_r', iceTipGeo, matIce);
            iceTip.position.set(tipPt[0], tipPt[1] - 0.008 * S, tipPt[2] + 0.008 * S);
            iceTip.rotation.set(-1.12, -0.25, 0.35);
            headOffset.add(iceTip);
            iceTipGeo.dispose();
        }

        const cheekRoot = evalCreatureHeadPoint(headSpec, 0.26, sgn * 76, -0.012 * S);
        const cheekPts = [
            cheekRoot,
            [cheekRoot[0] + sgn * 0.052 * S * L.hornScale, cheekRoot[1] - 0.018 * S, cheekRoot[2] - 0.09 * S * L.hornScale],
            [cheekRoot[0] + sgn * 0.082 * S * L.hornScale, cheekRoot[1] - 0.010 * S, cheekRoot[2] - 0.16 * S * L.hornScale]
        ];
        const cheekGeo = makeTaperedTube(cheekPts, [0.020 * S, 0.013 * S, 0.004 * S], 8, 6);
        headOffset.add(makeMesh(`dragon_cheek_horn_${side}`, cheekGeo, matHorn));
        cheekGeo.dispose();
    }

    // Forehead crystal crown gem (clears chamfron when armorTier >= 2)
    const browPt = evalCreatureHeadPoint(headSpec, 0.34, 0, (armorTier >= 2 ? 0.032 : 0.010) * S);
    const browGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, scaleX: 0.78, scaleY: 0.78, scaleZ: 1.45 })), 0.15);
    const browGem = makeMesh('dragon_brow_crystal', browGemGeo, matCore);
    browGem.position.set(...browPt);
    headOffset.add(browGem);
    browGemGeo.dispose();

    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.22, tEnd: 0.86, clearance: 0.012 * S, thickness: 0.012 * S, spanAngleDeg: 74, crestHeight: 0.006 * S
        });
        headOffset.add(markNamedPart(makeMesh('dragon_chamfron', chamfronGeo, matArmor)));
        chamfronGeo.dispose();
    }

    // Articulated Bat-Dragon Wings (space: 'creature_body', +X = Left, -X = Right)
    let wingSpanEst = 0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sWing = torsoSpec.evalAtZ(L.wingShoulderZ);
        const scapulaPos = [sgn * (sWing.rx * 0.82), sWing.topY - 0.045 * S, L.wingShoulderZ];
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos,
            flankAnchorInHub: [sgn * (sRear.rx * 0.78), sRear.cy + 0.02 * S, L.rearZ + 0.08 * S],
            humerusLength: L.wingHumerusLen,
            radiusLength: L.wingRadiusLen,
            manusLength: L.wingManusLen,
            foldAmount: L.wingFold
        });

        registerJoint(chain.shoulderPivot, { role: 'wing_shoulder', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-35, 35], y: [-50, 50], z: [-55, 65] } });
        registerJoint(chain.elbowPivot, { role: 'wing_elbow', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-65, 65], z: [-45, 45] } });
        registerJoint(chain.wristPivot, { role: 'wing_wrist', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-55, 55], z: [-35, 35] } });

        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.056 * S, 0.044 * S], matScale, { embed: 0.02 * S, radialSeg: 8, parent: chain.shoulderHost });
        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.042 * S, 0.030 * S], matScale, { embed: 0.02 * S, radialSeg: 8, parent: chain.elbowHost });
        makeStrutBetween(`wing_manus_${side}`, [0, 0, 0], chain.manusEndLocal, [0.028 * S, 0.012 * S], matHorn, { embed: 0.015 * S, radialSeg: 7, parent: chain.wristHost });

        // Leading-edge wing thumb claw at wrist apex
        const thumbClawGeo = makeTaperedTube([[0, 0, 0], [sgn * 0.02 * S, 0.065 * S, 0.065 * S], [sgn * 0.03 * S, 0.095 * S, 0.125 * S]], [0.024 * S, 0.015 * S, 0.004 * S], 6, 6);
        chain.wristHost.add(makeMesh(`wing_thumb_claw_${side}`, thumbClawGeo, matHorn));
        thumbClawGeo.dispose();

        // Secondary finger spars (skip isLeadingEdge to avoid duplicating wing_manus)
        for (const [fIdx, spar] of chain.fingerSparsInWrist.entries()) {
            if (spar.isLeadingEdge) continue;
            makeStrutBetween(`wing_finger_${side}_${fIdx}`, spar.start, spar.end, [0.020 * S, 0.008 * S], matHorn, { embed: 0.01 * S, radialSeg: 6, parent: chain.wristHost });
        }

        const memRes = makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            scallopDepth: 0.22, camber: 0.036, billow: 0.024,
            curvesInRootBoneSpace: true, segU: 10, segV: 6,
            parent: bodyPivot, receiveShadow: false
        });
        if (memRes && memRes.mesh) markNamedPart(memRes.mesh);

        if (armorTier >= 2) {
            const pauldronGeo = makeCurvedPatch(0.20 * S, 0.16 * S, 0.020 * S, 2.2, 1.4, { segX: 6, segY: 4, oval: 0.3 });
            const pauldron = makeMesh(`wing_root_armor_${side}`, pauldronGeo, matArmor);
            pauldron.position.set(sgn * 0.08 * S, 0.042 * S, 0.01 * S);
            pauldron.rotation.set(0.18, sgn * -0.25, sgn * 0.25);
            chain.shoulderHost.add(pauldron);
            pauldronGeo.dispose();
        }

        const tip = chain.jointPositionsInHub[3];
        wingSpanEst = Math.max(wingSpanEst, Math.abs(tip[0]) * 2);
    }

    // Quadruped Digitigrade Legs (+X Rotation Sign Law) + Haunch Muscles + Tier-3 Greaves
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    let hockHeight = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.065 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else {
            rearLegLen = totalDrop;
            hockHeight = totalDrop * 0.22 * Math.cos(a3) + 0.065 * S;
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            // Static scapula / haunch muscle mass blended into torso
            const haunchGeo = makeSmoothBlob(0.155 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.15, scaleZ: 1.22 });
            const haunch = makeMesh(`dragon_haunch_${prefix}${side}`, haunchGeo, matScale);
            haunch.position.set(sgn * (sLeg.rx * 0.72), originY + 0.055 * S, zPos);
            bodyPivot.add(haunch);
            blendSeamNormals(haunch, null, torsoMesh, null, 0.14 * S);
            haunchGeo.dispose();

            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScale, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.125 : 0.135) * S,
                rJoint: 0.082 * S,
                rEnd: 0.064 * S,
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'reptile_talon', { primary: matScale, claw: matHorn, pad: matBelly }, { scale: S * 1.15 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.82,
                    clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.008 * S
                });
                const greave = makeMesh(`dragon_greave_${prefix}${side}`, greaveGeo, matArmor);
                leg.lowerAttachFrame.add(greave);
                greaveGeo.dispose();
            }
        }
    }

    // Skinned Dragon Tail + Glacial Crystal Tail Spade
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScale, {
        scale: S, style: 'terrestrial', name: 'dragon_tail',
        length: L.tailLen, droopY: -0.10 * S,
        rBase: 0.145 * S, rMid: 0.082 * S, rTip: 0.028 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const [tIdx, b] of tailRes.bones.entries()) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-38, 38] } });
        if (tIdx < 2) {
            const tShardGeo = makeIceShardGeo((0.11 - tIdx * 0.02) * S * L.hornScale, 0.052 * S, 0.028 * S);
            const tShard = makeMesh(`dragon_tail_ice_${tIdx}`, tShardGeo, matIce);
            tShard.position.set(0, (0.075 - tIdx * 0.018) * S, -0.14 * S);
            tShard.rotation.x = -0.45;
            b.add(tShard);
            tShardGeo.dispose();
        }
    }
    const spadePts = [[0, 0], [0.095 * S, -0.12 * S], [0.055 * S, -0.26 * S], [0, -0.34 * S], [-0.055 * S, -0.26 * S], [-0.095 * S, -0.12 * S]];
    const tailSpadeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(spadePts, 0.036 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 })), 0.16);
    const tailSpade = markNamedPart(makeMesh('dragon_tail_ice_spade', tailSpadeGeo, matIce));
    tailSpade.position.set(0, 0, 0);
    tailRes.tipBone.add(tailSpade);
    tailSpadeGeo.dispose();

    // Chest Frost-Plate & Saddle Tack (armorTier 1..3)
    if (armorTier >= 2) {
        const chestFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.72, Math.PI, -0.010 * S);
        const breastGeo = makeCurvedPatch(L.chestRx * 1.35, 0.28 * S, 0.022 * S, 1.8, 1.2, { segX: 6, segY: 4, oval: 0.25 });
        const breastPlate = markNamedPart(makeMesh('dragon_breastplate', breastGeo, matArmor));
        breastPlate.position.set(0, sFront.cy - 0.08 * S, L.halfL * 0.76);
        breastPlate.rotation.x = 0.52;
        bodyPivot.add(breastPlate);
        breastGeo.dispose();

        const chestCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.040 * S, { wSeg: 8, hSeg: 6, scaleX: 0.9, scaleY: 1.2, scaleZ: 0.5 })), 0.14);
        const chestCore = makeMesh('dragon_breastplate_gem', chestCoreGeo, matCore);
        chestCore.position.set(0, sFront.cy - 0.09 * S, L.halfL * 0.79);
        chestCore.rotation.x = 0.52;
        bodyPivot.add(chestCore);
        chestCoreGeo.dispose();
        void chestFrame;
    }

    if (armorTier >= 1) {
        const saddlePadGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.21 * S, L.saddleZ + 0.19 * S, { thickness: 0.024 * S, clearance: 0.008 * S });
        bodyPivot.add(markNamedPart(makeMesh('dragon_saddle_pad', saddlePadGeo, matLeather)));
        saddlePadGeo.dispose();

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.17 * S, 0, 0.036 * S);
        const pommelGeo = makeRoundedBox(0.24 * S, 0.095 * S, 0.07 * S, 0.022 * S, 2, 2.3);
        const pommel = makeMesh('dragon_saddle_pommel', pommelGeo, armorTier >= 2 ? matArmor : matLeather);
        pommel.position.set(0, pommelPt[1], pommelPt[2]);
        pommel.rotation.x = -0.22;
        bodyPivot.add(pommel);
        pommelGeo.dispose();

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.19 * S, 0, 0.042 * S);
        const cantleGeo = makeRoundedBox(0.28 * S, 0.11 * S, 0.075 * S, 0.024 * S, 2, 2.3);
        const cantle = makeMesh('dragon_saddle_cantle', cantleGeo, matFur);
        cantle.position.set(0, cantlePt[1], cantlePt[2]);
        cantle.rotation.x = 0.26;
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        // Asymmetric hero accent #2: expedition arctic fur bedroll on right flank
        buildSaddleBedroll('dragon_bedroll_r', torsoSpec, { cloth: matFur, strap: matLeather, buckle: matArmor }, {
            scale: S, zCenter: L.saddleZ - 0.24 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (armorTier >= 3) {
        const croupArmorGeo = makeConformedSaddlePad(torsoSpec, L.rearZ - 0.14 * S, L.rearZ + 0.14 * S, { thickness: 0.018 * S, clearance: 0.010 * S, spanAngleDeg: 110 });
        bodyPivot.add(markNamedPart(makeMesh('dragon_croup_barding', croupArmorGeo, matArmor)));
        croupArmorGeo.dispose();
    }

    // Standard Mount Sockets (rider_seat, stirrup_l/r, bridle_l/r, head_top, mouth_fx)
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.036 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.04 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (armorTier >= 1) {
            const strapGeo = makeRoundedBox(0.022 * S, 0.30 * S, 0.038 * S, 0.006 * S, 1, 2.2);
            const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
            strap.position.set(0, -0.15 * S, 0);
            stPivot.add(strap);
            strapGeo.dispose();

            const ironGeo = makeRoundedBox(0.034 * S, 0.095 * S, 0.095 * S, 0.012 * S, 1, 2.5);
            const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, matArmor);
            iron.position.set(0, -0.32 * S, 0);
            stPivot.add(iron);
            ironGeo.dispose();
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.08 * S, -0.04 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    if (faceRes && faceRes.jawPivot) {
        addSocket('mouth_fx', faceRes.jawPivot, faceRes.jawMouthAnchorLocal || [0, 0.01 * S, L.headLen * 0.62], [0, 0, 0], { accepts: ['vfx_breath'] });
    } else {
        addSocket('mouth_fx', headOffset, [0, -0.04 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });
    }

    addAutoCollider(bodyPivot, { name: 'col_dragon_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_dragon_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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
            hockHeight: Number(hockHeight.toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.34 * S).toFixed(4)),
            wingSpan: Number(wingSpanEst.toFixed(4))
        }
    });
}