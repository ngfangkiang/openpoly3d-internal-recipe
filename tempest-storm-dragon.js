// Asset: tempest_storm_dragon | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Blueprint: Quadruped winged storm-dragon mount with bat-dragon membrane wings, articulated jaw,
// conformed saddle/barding tiers, asymmetric expedition bedroll & satchel, and localized lightning cores.

export const meta = {
    id: 'tempest_storm_dragon',
    name: 'Tempest Storm Dragon',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'winged_flyer'],
    sceneTags: ['dragon', 'mount', 'storm', 'tempest', 'lightning', 'fantasy', 'winged', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'storm_cobalt', options: ['storm_cobalt', 'thunder_obsidian', 'gale_alabaster'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.68, min: 1.48, max: 1.88, step: 0.08 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Storm Cobalt Drake', values: { colorway: 'storm_cobalt', accentColor: '', bodyLength: 1.68, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Young Drake', values: { colorway: 'storm_cobalt', accentColor: '', bodyLength: 1.48, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tempest War-Wyrm', values: { colorway: 'gale_alabaster', accentColor: '#FF9E2C', bodyLength: 1.88, hornOrCrestScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Lightning Sovereign', values: { colorway: 'thunder_obsidian', accentColor: '#00E5FF', bodyLength: 1.72, hornOrCrestScale: 1.1, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gale Scout Mount', values: { colorway: 'gale_alabaster', accentColor: '#00E5FF', bodyLength: 1.60, hornOrCrestScale: 1.25, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['storm_dragon_rider', 'tempest_lightning_lance', 'sky_eyrie_roost', 'storm_rune_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeBackMountWingChain, makeSkinnedWingMembrane,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeDiamondBlade, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['storm_cobalt', 'thunder_obsidian', 'gale_alabaster'], 'storm_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.48, 1.88, 1.68);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        storm_cobalt: {
            scale: '#2B466B', belly: '#C4D2DF', membrane: '#1E304A', horn: '#D8CEBC',
            dark: '#1D2430', leather: '#4B3324', armor: '#C9A45C', steel: '#8C9BA8',
            cloth: '#8F2D3A', emissive: '#00E5FF'
        },
        thunder_obsidian: {
            scale: '#262B36', belly: '#6E7A8C', membrane: '#1A1E28', horn: '#C8C2B8',
            dark: '#141820', leather: '#352620', armor: '#9AA6B6', steel: '#5A6472',
            cloth: '#3B5B8C', emissive: '#00E5FF'
        },
        gale_alabaster: {
            scale: '#DCE5EE', belly: '#F2F6FA', membrane: '#6A89A8', horn: '#C9A978',
            dark: '#2A3340', leather: '#63422A', armor: '#D4A24C', steel: '#A8B7C6',
            cloth: '#2F6FD6', emissive: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.storm_cobalt;
    const emissiveHex = resolveHex(accentColor, pal.emissive);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.36 * S,
        hipY: 0.86 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.32 * S,
        wingShoulderZ: bodyLength * 0.25 * S,
        saddleZ: 0.0 * S,
        saddleHalfLen: 0.20 * S,
        headLen: 0.52 * S,
        neckH: 0.54 * S,
        neckFwd: 0.42 * S,
        hornScale: hornOrCrestScale,
        wingHumerus: 0.58 * S,
        wingRadius: 0.70 * S,
        wingManus: 0.64 * S
    });

    const matScale = makeMat('mat_dragon_scale', 'organic_skin', {
        color: pal.scale, roughness: 0.48, metalness: 0.06, microKind: 'scales', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_dragon_belly', 'primary_surface', {
        color: pal.belly, roughness: 0.54, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matMembrane = makeMat('mat_dragon_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.64, metalness: 0.02, microKind: 'leather', side: THREE.DoubleSide
    });
    const matHorn = makeMat('mat_dragon_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.62, metalness: 0.04, microKind: 'horn_bone'
    });
    const matDark = makeMat('mat_dragon_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.82, metalness: 0.04
    });
    const matLeather = makeMat('mat_dragon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.04, microKind: 'leather'
    });
    const matArmor = makeMat('mat_dragon_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_dragon_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matCloth = makeMat('mat_dragon_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmissive = makeMat('mat_dragon_storm_core', 'emissive_core', {
        color: emissiveHex, roughness: 0.12, metalness: 0.10,
        emissive: emissiveHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: emissiveHex, dayEmissiveIntensity: 0.32,
        nightEmissive: emissiveHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_tempest_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#1D293B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.armor;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = emissiveHex;
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.06, cy - rad * 0.68);
        ctx.lineTo(cx - w * 0.18, cy + h * 0.04);
        ctx.lineTo(cx + w * 0.02, cy + h * 0.04);
        ctx.lineTo(cx - w * 0.08, cy + rad * 0.68);
        ctx.lineTo(cx + w * 0.19, cy - h * 0.06);
        ctx.lineTo(cx - w * 0.01, cy - h * 0.06);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.storm_cobalt;
        const eHex = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_dragon_scale) matByName.mat_dragon_scale.color.set(p.scale);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_dragon_membrane) matByName.mat_dragon_membrane.color.set(p.membrane);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_dragon_leather) matByName.mat_dragon_leather.color.set(p.leather);
        if (matByName.mat_dragon_armor) matByName.mat_dragon_armor.color.set(p.armor);
        if (matByName.mat_dragon_steel) matByName.mat_dragon_steel.color.set(p.steel);
        if (matByName.mat_dragon_cloth) matByName.mat_dragon_cloth.color.set(p.cloth);
        if (matByName.mat_dragon_storm_core) {
            matByName.mat_dragon_storm_core.color.set(eHex);
            setDayEmissive(matByName.mat_dragon_storm_core, eHex, 0.32);
            setNightEmissive(matByName.mat_dragon_storm_core, eHex, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.88, 0.06 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.16,
        bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.10, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matScale));
    bodyPivot.add(torsoMesh);

    const scuteCount = 6;
    for (let i = 0; i < scuteCount; i++) {
        const u = i / (scuteCount - 1);
        const z = -L.halfL * 0.66 + u * (L.halfL * 1.32);
        const s = torsoSpec.evalAtZ(z);
        const w = s.rx * 1.18;
        const h = (L.len * 0.13);
        const scuteGeo = makeCurvedPatch(w, h, 0.016 * S, 1.35 / S, 0.28 / S, { segX: 6, segY: 3, oval: 0.38 });
        const scute = makeMesh(`dragon_belly_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(0, s.botY + 0.010 * S, z);
        scute.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(scute);
    }

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    for (const [tag, zAnchor, sSlice, rxM, ryM, rzM] of [
        ['scapula', L.frontZ, sFront, 0.14 * S, 0.16 * S, 0.18 * S],
        ['haunch', L.rearZ, sRear, 0.15 * S, 0.18 * S, 0.21 * S]
    ]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: rxM, scaleY: ryM, scaleZ: rzM });
            const mMesh = makeMesh(`dragon_${tag}_${side}`, mGeo, matScale);
            mMesh.position.set(sgn * (sSlice.rx * 0.66), sSlice.cy - sSlice.ry * 0.10, zAnchor);
            bodyPivot.add(mMesh);
            mMesh.updateMatrixWorld(true);
            torsoMesh.updateMatrixWorld(true);
            blendSeamNormals(mMesh, mMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.08 * S);
        }
    }

    for (const [idx, zFrac] of [-0.36, -0.52, -0.68].entries()) {
        const zSp = zFrac * L.halfL;
        const sSp = torsoSpec.evalAtZ(zSp);
        const spH = (0.11 - idx * 0.014) * S * L.hornScale;
        const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(spH, 0.036 * S, 0.044 * S, 0.022 * S, 0.72)), 0.16);
        const spMesh = makeMesh(`dragon_dorsal_spine_${idx}`, spGeo, matHorn);
        spMesh.position.set(0, sSp.topY - 0.014 * S, zSp);
        spMesh.rotation.set(-0.34, 0, 0);
        bodyPivot.add(spMesh);
    }

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.24 * S,
        craniumH: 0.22 * S,
        snoutW: 0.135 * S,
        snoutH: 0.125 * S,
        snoutDrop: 0.025 * S,
        browRidge: 0.16,
        orbitIndent: 0.12,
        cheekboneFlare: 0.14
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScale, {
        scale: S, name: 'dragon_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.18 * S, rMid: 0.142 * S, rTip: 0.102 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (const [idx, u] of [0.22, 0.44, 0.66, 0.82].entries()) {
        const info = neckRes.evalNeckAt(u, -0.014 * S);
        const spH = (0.105 - idx * 0.010) * S * L.hornScale;
        const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(spH, 0.032 * S, 0.040 * S, 0.020 * S, 0.74)), 0.15);
        const sp = makeMesh(`dragon_neck_spine_${idx}`, spGeo, matHorn);
        sp.position.set(...info.localPos);
        sp.rotation.set(-0.48, 0, 0);
        info.bone.add(sp);
    }

    for (const [idx, u] of [0.22, 0.48, 0.72].entries()) {
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.008 * S);
        const plateGeo = makeCurvedPatch(info.radius * 1.45, 0.105 * S, 0.014 * S, 1.8 / S, 0.2 / S, { segX: 6, segY: 3, oval: 0.35 });
        const plate = makeMesh(`dragon_throat_scute_${idx}`, plateGeo, matBelly);
        plate.position.set(...info.localPos);
        plate.rotation.set(info.rotX, 0, 0);
        info.bone.add(plate);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-32, 36], y: [-50, 50], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('dragon_head', makeCreatureHeadLoft(headSpec), matScale));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matScale, primary: matScale, trim: matBelly, horn: matHorn, trimDark: matDark, teeth: matHorn
    }, {
        faceHost: headOffset, archetypeRole: 'draconic', irisColor: emissiveHex,
        pupilShape: 'slit', browFierceness: 0.72, hasArticulatedJaw: true, fangPairs: 3
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const lenMul = side === 'r' ? 0.88 : 1.0;
        const hRoot = evalCreatureHeadPoint(headSpec, 0.16, sgn * 34, -0.014 * S);
        const hLen = 0.40 * S * L.hornScale * lenMul;
        const hornPts = [
            hRoot,
            [hRoot[0] + sgn * 0.08 * S, hRoot[1] + 0.09 * S * L.hornScale, hRoot[2] - hLen * 0.36],
            [hRoot[0] + sgn * 0.14 * S, hRoot[1] + 0.16 * S * L.hornScale, hRoot[2] - hLen * 0.74],
            [hRoot[0] + sgn * 0.11 * S, hRoot[1] + 0.22 * S * L.hornScale, hRoot[2] - hLen]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.036 * S, 0.027 * S, 0.018 * S, 0.005 * S], 12, 8);
        headOffset.add(markNamedPart(makeMesh(`dragon_horn_main_${side}`, hornGeo, matHorn)));

        if (side === 'l') {
            const bandGeo = makeTaperedTube([hornPts[1], [
                (hornPts[1][0] + hornPts[2][0]) * 0.5,
                (hornPts[1][1] + hornPts[2][1]) * 0.5,
                (hornPts[1][2] + hornPts[2][2]) * 0.5
            ]], [0.032 * S, 0.030 * S], 6, 8);
            headOffset.add(makeMesh('dragon_horn_storm_band_l', bandGeo, matArmor));
            const shardGeo = makeFaceted(makeSmoothBlob(0.020 * S, { wSeg: 6, hSeg: 5, scaleX: 0.7, scaleY: 1.5, scaleZ: 0.7 }));
            const shard = makeMesh('dragon_horn_crystal_l', shardGeo, matEmissive);
            shard.position.set(hornPts[1][0] + 0.024 * S, hornPts[1][1] + 0.014 * S, hornPts[1][2]);
            headOffset.add(shard);
        }

        const cRoot = evalCreatureHeadPoint(headSpec, 0.15, sgn * 72, -0.012 * S);
        const cPts = [
            cRoot,
            [cRoot[0] + sgn * 0.07 * S, cRoot[1] - 0.01 * S, cRoot[2] - 0.09 * S * L.hornScale],
            [cRoot[0] + sgn * 0.10 * S, cRoot[1] + 0.02 * S, cRoot[2] - 0.17 * S * L.hornScale]
        ];
        headOffset.add(makeMesh(`dragon_horn_cheek_${side}`, makeTaperedTube(cPts, [0.022 * S, 0.015 * S, 0.004 * S], 8, 6), matHorn));
    }

    const browPt = evalCreatureHeadPoint(headSpec, 0.36, 0, (armorTier >= 2 ? 0.034 : 0.012) * S);
    const browGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(0.058 * S, 0.022 * S, 0.028 * S, 0.018 * S, 0.5)), 0.18);
    const browGem = makeMesh('dragon_brow_storm_gem', browGeo, matEmissive);
    browGem.position.set(...browPt);
    browGem.rotation.set(Math.PI * 0.38, 0, 0);
    headOffset.add(browGem);

    if (armorTier >= 2) {
        headOffset.add(markNamedPart(makeMesh('dragon_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.22, tEnd: 0.78, clearance: 0.012 * S, thickness: 0.012 * S, spanAngleDeg: 74, crestHeight: 0.014 * S
        }), matArmor)));
    }

    const deg = Math.PI / 180;
    const legDropMetrics = { f: L.hipY - 0.06 * S, r: L.hipY - 0.06 * S };
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        legDropMetrics[prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScale, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.118 : 0.128) * S,
                rJoint: 0.078 * S,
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
                primary: matScale, claw: matHorn, pad: matDark
            }, { scale: S * 1.12 });
            talon.position.set(...leg.footLocalPos);
            talon.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(talon);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.78,
                    clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
                });
                leg.lowerAttachFrame.add(makeMesh(`dragon_greave_${prefix}${side}`, greaveGeo, matSteel));
            }
        }
    }

    const sWing = torsoSpec.evalAtZ(L.wingShoulderZ);
    let computedWingSpan = 0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapulaPos = [sgn * (sWing.rx * 0.78), sWing.cy + sWing.ry * 0.52, L.wingShoulderZ];
        const flankAnchorInHub = [sgn * (sMid.rx * 0.88), sMid.cy + sMid.ry * 0.04, L.saddleZ - 0.24 * S];
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S * 1.12,
            scapulaPos,
            flankAnchorInHub,
            humerusLength: L.wingHumerus,
            radiusLength: L.wingRadius,
            manusLength: L.wingManus,
            foldAmount: 0.16
        });

        const tipPos = chain.jointPositionsInHub[3];
        computedWingSpan = Math.max(computedWingSpan, Math.abs(tipPos[0]) * 2);

        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.052 * S, 0.042 * S], matScale, {
            embed: 0.018 * S, radialSeg: 8, parent: chain.shoulderHost
        });
        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.040 * S, 0.030 * S], matScale, {
            embed: 0.016 * S, radialSeg: 8, parent: chain.elbowHost
        });
        makeStrutBetween(`wing_manus_${side}`, [0, 0, 0], chain.manusEndLocal, [0.028 * S, 0.012 * S], matScale, {
            embed: 0.014 * S, radialSeg: 7, parent: chain.wristHost
        });

        const thumbClawPts = [
            [0, 0, 0],
            [sgn * 0.025 * S, 0.065 * S, 0.048 * S],
            [sgn * 0.018 * S, 0.115 * S, 0.095 * S]
        ];
        chain.wristHost.add(makeMesh(`wing_thumb_claw_${side}`, makeTaperedTube(thumbClawPts, [0.024 * S, 0.016 * S, 0.004 * S], 7, 6), matHorn));

        for (const [fIdx, spar] of chain.fingerSparsInWrist.entries()) {
            if (spar.isLeadingEdge) continue;
            makeStrutBetween(`wing_finger_${side}_${fIdx}`, spar.start, spar.end, [0.017 * S, 0.007 * S], matDark, {
                embedA: 0.012 * S, embedB: 0.006 * S, radialSeg: 6, parent: chain.wristHost
            });
        }

        const memRes = makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            parent: bodyPivot, scallopDepth: 0.22, camber: 0.036, billow: 0.024,
            curvesInRootBoneSpace: true, segU: 14, segV: 8, shadow: true, receiveShadow: false
        });
        if (memRes && memRes.mesh) markNamedPart(memRes.mesh);

        if (armorTier >= 2) {
            const pGeo = makeCurvedPatch(0.18 * S, 0.14 * S, 0.016 * S, 1.9 / S, 1.1 / S, { segX: 6, segY: 4, oval: 0.4 });
            const pMesh = makeMesh(`wing_pauldron_${side}`, pGeo, matArmor);
            pMesh.position.set(sgn * 0.04 * S, 0.045 * S, 0.01 * S);
            pMesh.rotation.set(-0.35, sgn * 0.45, -sgn * 0.25);
            chain.shoulderHost.add(pMesh);

            const studGeo = makeFaceted(makeSmoothBlob(0.022 * S, { wSeg: 6, hSeg: 5 }));
            const stud = makeMesh(`wing_storm_stud_${side}`, studGeo, matEmissive);
            stud.position.set(sgn * 0.055 * S, 0.068 * S, 0.018 * S);
            chain.shoulderHost.add(stud);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScale, {
        scale: S, style: 'terrestrial', name: 'dragon_tail',
        length: 1.48 * S, droopY: -0.14 * S,
        rBase: 0.145 * S, rMid: 0.088 * S, rTip: 0.032 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 32], y: [-40, 40] } });
    }

    const spadeGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(0.32 * S, 0.055 * S, 0.135 * S, 0.028 * S, 0.65)), 0.18);
    const spadeMesh = markNamedPart(makeMesh('dragon_tail_spade', spadeGeo, matSteel));
    spadeMesh.position.set(0, 0, -0.02 * S);
    spadeMesh.rotation.set(-Math.PI * 0.5, 0, 0);
    tailRes.tipBone.add(spadeMesh);

    const tailCoreGeo = makeFaceted(makeSmoothBlob(0.036 * S, { wSeg: 6, hSeg: 5, scaleX: 0.8, scaleY: 0.7, scaleZ: 1.8 }));
    const tailCore = makeMesh('dragon_tail_storm_core', tailCoreGeo, matEmissive);
    tailCore.position.set(0, 0.010 * S, -0.11 * S);
    tailRes.tipBone.add(tailCore);

    if (armorTier >= 3 && tailRes.bones[1]) {
        const cuffGeo = makeTaperedTube([[0, 0, 0.04 * S], [0, 0, -0.04 * S]], [0.095 * S, 0.090 * S], 6, 10);
        tailRes.bones[1].add(makeMesh('dragon_tail_storm_cuff', cuffGeo, matArmor));
    }

    if (armorTier >= 1) {
        const saddlePad = markNamedPart(makeMesh('dragon_saddle_pad', makeConformedSaddlePad(torsoSpec, L.saddleZ - L.saddleHalfLen, L.saddleZ + L.saddleHalfLen, {
            thickness: 0.024 * S, clearance: 0.010 * S
        }), matLeather));
        bodyPivot.add(saddlePad);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - L.saddleHalfLen + 0.02 * S, 0, 0.042 * S);
        const cantleGeo = makeRoundedBox(0.28 * S, 0.10 * S, 0.065 * S, 0.022 * S, 2, 2.3);
        const cantle = makeMesh('dragon_saddle_cantle', cantleGeo, matArmor);
        cantle.position.set(cantlePt[0], cantlePt[1], cantlePt[2]);
        cantle.rotation.set(-0.22, 0, 0);
        bodyPivot.add(cantle);

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + L.saddleHalfLen - 0.02 * S, 0, 0.038 * S);
        const pommelGeo = makeRoundedBox(0.24 * S, 0.085 * S, 0.058 * S, 0.020 * S, 2, 2.3);
        const pommel = makeMesh('dragon_saddle_pommel', pommelGeo, matArmor);
        pommel.position.set(pommelPt[0], pommelPt[1], pommelPt[2]);
        pommel.rotation.set(0.24, 0, 0);
        bodyPivot.add(pommel);

        buildSaddleBedroll('dragon_storm_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matArmor }, {
            scale: S, zCenter: L.saddleZ - 0.24 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        const satFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.16 * S, Math.PI * 0.54, 0.026 * S);
        const satchelGeo = makeRoundedBox(0.095 * S, 0.18 * S, 0.22 * S, 0.022 * S, 2, 2.2);
        const satchel = markNamedPart(makeMesh('dragon_storm_satchel_l', satchelGeo, matLeather));
        satchel.position.set(...satFrame.pos);
        satchel.rotation.set(0, 0.12, -0.18);
        bodyPivot.add(satchel);
        mountSurfaceDecal('dragon_satchel_crest', satchel, decalCrest, [0.11 * S, 0.11 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: satchel
        });
    }

    if (armorTier >= 2) {
        const sChest = torsoSpec.evalAtZ(L.halfL * 0.72);
        const chestPlateGeo = makeCurvedPatch(sChest.rx * 1.38, sChest.ry * 1.15, 0.020 * S, 1.35 / S, 0.85 / S, { segX: 8, segY: 6, oval: 0.32 });
        const chestPlate = markNamedPart(makeMesh('dragon_chest_barding', chestPlateGeo, matSteel));
        chestPlate.position.set(0, sChest.cy - 0.02 * S, L.halfL * 0.88);
        chestPlate.rotation.set(0.22, 0, 0);
        bodyPivot.add(chestPlate);

        const chestCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeDiamondBlade(0.11 * S, 0.042 * S, 0.056 * S, 0.026 * S, 0.5)), 0.20);
        const chestCore = makeMesh('dragon_chest_storm_core', chestCoreGeo, matEmissive);
        chestCore.position.set(0, sChest.cy - 0.02 * S, L.halfL * 0.91);
        chestCore.rotation.set(0.22, 0, 0);
        bodyPivot.add(chestCore);
    }

    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pBase = torsoSpec.evalSurfaceAt(L.saddleZ - 0.24 * S, sgn * 0.42, -0.010 * S);
            const pTip = [pBase[0] + sgn * 0.14 * S, pBase[1] + 0.24 * S, pBase[2] - 0.12 * S];
            makeStrutBetween(`dragon_thunder_pylon_${side}`, pBase, pTip, [0.026 * S, 0.014 * S], matArmor, {
                embedA: 0.018 * S, embedB: 0.008 * S, radialSeg: 8, parent: bodyPivot
            });
            const orbGeo = makeFaceted(makeSmoothBlob(0.030 * S, { wSeg: 7, hSeg: 6 }));
            const orb = makeMesh(`dragon_pylon_orb_${side}`, orbGeo, matEmissive);
            orb.position.set(...pTip);
            bodyPivot.add(orb);
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.036 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.026 * S, 0.28 * S, 0.042 * S, 0.008 * S, 1, 2.4), matLeather);
        strap.position.set(0, -0.14 * S, 0);
        stPivot.add(strap);
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.036 * S, 0.095 * S, 0.088 * S, 0.012 * S, 1, 2.6), matArmor);
        iron.position.set(0, -0.31 * S, 0);
        stPivot.add(iron);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.085 * S, -0.035 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', (faceRes && faceRes.jawHost) || headOffset, [0, -0.03 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.04 * S, sMid.cy + 0.02 * S, L.saddleZ - 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(torsoMesh, { name: 'col_dragon_torso', type: 'capsule', parentNode: bodyPivot, axis: 'z', layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_dragon_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(animGroup, { name: 'col_dragon_bounds', type: 'box', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            frontLegLength: Number(legDropMetrics.f.toFixed(4)),
            rearLegLength: Number(legDropMetrics.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.35 * S).toFixed(4)),
            wingSpan: Number(computedWingSpan.toFixed(4))
        }
    });
}