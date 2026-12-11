// Asset: fire_dragon | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Quadruped winged fire dragon mount with articulated bat-dragon wings, jaw, 3-bone digitigrade legs, and tiered war barding.

export const meta = {
    id: 'fire_dragon',
    name: 'Fire Dragon',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'flying_mount'],
    sceneTags: ['dragon', 'fire_dragon', 'mount', 'fantasy', 'winged', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_ember', options: ['crimson_ember', 'obsidian_magma', 'gold_solar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.64, min: 1.48, max: 1.84, step: 0.06 },
        hornOrCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson War Drake', values: { colorway: 'crimson_ember', accentColor: '', bodyLength: 1.64, hornOrCrestScale: 1.0, armorTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Young Drake', values: { colorway: 'crimson_ember', accentColor: '', bodyLength: 1.48, hornOrCrestScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Solar Dreadnought', values: { colorway: 'gold_solar', accentColor: '', bodyLength: 1.84, hornOrCrestScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Obsidian Magma', values: { colorway: 'obsidian_magma', accentColor: '#FF5500', bodyLength: 1.68, hornOrCrestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Feral Ash Wyrm', values: { colorway: 'obsidian_magma', accentColor: '#FF9E2C', bodyLength: 1.72, hornOrCrestScale: 1.25, armorTier: 0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dragon_rider_knight', 'flame_greatsword', 'volcanic_dragon_nest', 'iron_fire_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeBeveledExtrude, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeBackMountWingChain, makeSkinnedWingMembrane,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_ember', 'obsidian_magma', 'gold_solar'], 'crimson_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.48, 1.84, 1.64);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        crimson_ember: {
            scales: '#A62B24', belly: '#E6BC82', wingMem: '#78201E', horn: '#DDD2BE',
            leather: '#5A3A22', cloth: '#3A4659', armor: '#D4A24C', ember: '#FF7B1C', eye: '#FFB82E'
        },
        obsidian_magma: {
            scales: '#2C2F38', belly: '#5C4A46', wingMem: '#472226', horn: '#8F8A84',
            leather: '#3B2820', cloth: '#542A2A', armor: '#8E99A8', ember: '#FF4500', eye: '#FF6A1A'
        },
        gold_solar: {
            scales: '#C4842D', belly: '#F2DCAA', wingMem: '#8C4E22', horn: '#F0E6CE',
            leather: '#6B4423', cloth: '#8C2732', armor: '#E6B84C', ember: '#FF9E2C', eye: '#FFE066'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_ember;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.31 * S,
        chestRy: 0.34 * S,
        hipY: 0.86 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        wingShoulderZ: bodyLength * 0.25 * S,
        saddleZ: -0.05 * S,
        headLen: 0.50 * S,
        neckH: 0.54 * S,
        neckFwd: 0.40 * S,
        hornS: hornOrCrestScale,
        wingHumerus: 0.52 * S,
        wingRadius: 0.68 * S,
        wingManus: 0.84 * S,
        wingFold: 0.16
    });

    const matScales = makeMat('mat_dragon_scales', 'organic_skin', {
        color: pal.scales, roughness: 0.52, metalness: 0.04, microKind: 'scales'
    });
    const matBelly = makeMat('mat_dragon_belly', 'primary_surface', {
        color: pal.belly, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matWingMem = makeMat('mat_dragon_wing_mem', 'cloth_accent', {
        color: pal.wingMem, roughness: 0.58, metalness: 0.02, microKind: 'leather', side: THREE.DoubleSide
    });
    const matHorn = makeMat('mat_dragon_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.42, metalness: 0.06, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_dragon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_dragon_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matArmor = makeMat('mat_dragon_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_dragon_dark', 'secondary_trim', {
        color: '#252224', roughness: 0.78, metalness: 0.04
    });
    const matGum = makeMat('mat_dragon_gum', 'organic_skin', {
        color: '#5C262B', roughness: 0.58, metalness: 0.02
    });
    const matEmber = makeMat('mat_dragon_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.10,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_dragon_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A1D1A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.armor;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.quadraticCurveTo(w * 0.72, h * 0.46, w * 0.58, h * 0.78);
        ctx.quadraticCurveTo(w * 0.5, h * 0.64, w * 0.42, h * 0.78);
        ctx.quadraticCurveTo(w * 0.28, h * 0.46, w * 0.5, h * 0.16);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_ember;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_dragon_scales) matByName.mat_dragon_scales.color.set(p.scales);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_dragon_wing_mem) matByName.mat_dragon_wing_mem.color.set(p.wingMem);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_dragon_leather) matByName.mat_dragon_leather.color.set(p.leather);
        if (matByName.mat_dragon_cloth) matByName.mat_dragon_cloth.color.set(p.cloth);
        if (matByName.mat_dragon_armor) matByName.mat_dragon_armor.color.set(p.armor);
        if (matByName.mat_dragon_ember) {
            matByName.mat_dragon_ember.color.set(eHex);
            setDayEmissive(matByName.mat_dragon_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_dragon_ember, eHex, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.90, 0.05 * S, {
        dorsalRidge: 0.08,
        sternalKeel: 0.16,
        bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.05, flankTuck: 0.08, haunchFlare: 0.10 }
    });
    const torsoMesh = markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo(), matScales));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Muscular scapula & haunch anchor masses on static body_pivot
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.05, scaleZ: 1.25, amp: 0.04, seed: sgn > 0 ? 11 : 13 });
        const scapMesh = makeMesh(`dragon_scapula_${side}`, scapGeo, matScales);
        scapMesh.position.set(sgn * (sFront.rx * 0.68), sFront.cy + 0.02 * S, L.frontZ - 0.03 * S);
        bodyPivot.add(scapMesh);
        scapGeo.dispose();

        const haunchGeo = makeSmoothBlob(0.155 * S, { wSeg: 10, hSeg: 8, scaleX: 0.74, scaleY: 1.12, scaleZ: 1.28, amp: 0.04, seed: sgn > 0 ? 17 : 19 });
        const haunchMesh = makeMesh(`dragon_haunch_${side}`, haunchGeo, matScales);
        haunchMesh.position.set(sgn * (sRear.rx * 0.68), sRear.cy - 0.01 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunchMesh);
        haunchGeo.dispose();
    }

    // Ventral belly scutes strictly inside [-0.72 * halfL, +0.72 * halfL]
    for (let i = 0; i < 6; i++) {
        const u = i / 5;
        const zScute = (-0.68 + u * 1.36) * L.halfL;
        const sSc = torsoSpec.evalAtZ(zScute);
        const scGeo = makeCurvedPatch(sSc.rx * 1.28, 0.16 * S, 0.016 * S, 1.35 / S, 0.35 / S, { segX: 6, segY: 3, oval: 0.65 });
        const scMesh = makeMesh(`dragon_belly_scute_${i}`, scGeo, matBelly);
        scMesh.position.set(0, sSc.botY + 0.006 * S, zScute);
        scMesh.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scMesh);
        scGeo.dispose();
    }

    // Glowing sternal fire-sac vents on chest keel (localized <= 10% emissive)
    for (let i = 0; i < 2; i++) {
        const zVent = L.halfL * (0.58 + i * 0.14);
        const sV = torsoSpec.evalAtZ(zVent);
        const ventGeo = makeRoundedBox(0.09 * S * (1 - i * 0.18), 0.026 * S, 0.075 * S, 0.009 * S, 1, 2.3);
        const ventMesh = makeMesh(`dragon_chest_ember_${i}`, ventGeo, matEmber);
        ventMesh.position.set(0, sV.botY + 0.024 * S + i * 0.028 * S, zVent);
        ventMesh.rotation.x = -0.32 - i * 0.25;
        bodyPivot.add(ventMesh);
        ventGeo.dispose();
    }

    // Dorsal spine plates strictly outside rider seat clearance (|z - L.saddleZ| > 0.14 * S)
    const dorsalZs = [
        L.halfL * 0.54,
        L.halfL * 0.36,
        L.saddleZ - 0.26 * S,
        L.saddleZ - 0.42 * S,
        L.saddleZ - 0.58 * S
    ];
    for (const [idx, zSp] of dorsalZs.entries()) {
        if (Math.abs(zSp - L.saddleZ) <= 0.16 * S) continue;
        const sSp = torsoSpec.evalAtZ(zSp);
        const spH = (0.115 - idx * 0.010) * S * L.hornS;
        const spPts = [[0, -0.02 * S], [0.045 * S, 0.01 * S], [-0.03 * S, spH], [-0.055 * S, 0.01 * S]];
        const spGeo = makeBeveledExtrude(spPts, 0.026 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 });
        const spMesh = makeMesh(`dragon_dorsal_spine_${idx}`, spGeo, matHorn);
        spMesh.position.set(0, sSp.topY - 0.015 * S, zSp);
        bodyPivot.add(spMesh);
        spGeo.dispose();
    }

    // Neck & Head Assembly
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.22 * S,
        craniumH: 0.21 * S,
        snoutW: 0.13 * S,
        snoutH: 0.115 * S,
        snoutDrop: 0.02 * S,
        browRidge: 0.18,
        orbitIndent: 0.12,
        cheekboneFlare: 0.14
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScales, {
        scale: S,
        name: 'dragon_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.165 * S,
        rMid: 0.132 * S,
        rTip: 0.098 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Dorsal neck spines via evalNeckAt (auto-targets bones[0..1], never tipBone)
    for (const [ni, uN] of [0.22, 0.48, 0.72].entries()) {
        const info = neckRes.evalNeckAt(uN, -0.012 * S);
        const spH = (0.095 - ni * 0.012) * S * L.hornS;
        const spPts = [[0, -0.018 * S], [0.036 * S, 0.01 * S], [-0.028 * S, spH], [-0.042 * S, 0.01 * S]];
        const spGeo = makeBeveledExtrude(spPts, 0.022 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
        const spMesh = makeMesh(`dragon_neck_spine_${ni}`, spGeo, matHorn);
        spMesh.position.set(...info.localPos);
        spMesh.rotation.x = -0.45;
        info.bone.add(spMesh);
        spGeo.dispose();
    }

    // Ventral throat scutes via evalNeckSurfaceAt(u, Math.PI, offset)
    for (const [ti, uT] of [0.20, 0.45, 0.70].entries()) {
        const tInfo = neckRes.evalNeckSurfaceAt(uT, Math.PI, 0.004 * S);
        const tsGeo = makeCurvedPatch(tInfo.radius * 1.38, 0.105 * S, 0.014 * S, 1.8 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.7 });
        const tsMesh = makeMesh(`dragon_throat_scute_${ti}`, tsGeo, matBelly);
        tsMesh.position.set(...tInfo.localPos);
        tsMesh.rotation.x = tInfo.rotX;
        tInfo.bone.add(tsMesh);
        tsGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.18, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('dragon_head', makeCreatureHeadLoft(headSpec), matScales));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matScales, primary: matScales, trim: matBelly, horn: matHorn,
        nostril: matDark, trimDark: matDark, gum: matGum, teeth: matHorn, tongue: matEmber
    }, {
        faceHost: headOffset,
        archetypeRole: 'draconic',
        irisColor: pal.eye,
        pupilShape: 'slit',
        hasArticulatedJaw: true,
        fangPairs: 3,
        jawOpenRatio: 0.08,
        attachCorrectives: true
    });

    // Swept crown horns + cheek spikes + asymmetric left horn band
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootPt = evalCreatureHeadPoint(headSpec, 0.20, sgn * 36, -0.012 * S);
        const hLen = 0.36 * S * L.hornS;
        const hornPts = [
            rootPt,
            [rootPt[0] + sgn * 0.055 * S * L.hornS, rootPt[1] + 0.085 * S * L.hornS, rootPt[2] - hLen * 0.38],
            [rootPt[0] + sgn * 0.095 * S * L.hornS, rootPt[1] + 0.145 * S * L.hornS, rootPt[2] - hLen * 0.78],
            [rootPt[0] + sgn * 0.075 * S * L.hornS, rootPt[1] + 0.205 * S * L.hornS, rootPt[2] - hLen]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.044 * S, 0.032 * S, 0.018 * S, 0.005 * S], 12, 8);
        headOffset.add(markNamedPart(makeMesh(`dragon_horn_${side}`, hornGeo, matHorn)));
        hornGeo.dispose();

        // Asymmetric hero accent #1: forged brass ring on left primary horn
        if (side === 'l') {
            const bandGeo = makeLatheProfile([
                [0.028 * S, -0.020 * S], [0.038 * S, -0.018 * S],
                [0.040 * S, 0.0], [0.038 * S, 0.018 * S], [0.028 * S, 0.020 * S]
            ], 12);
            const bandMesh = makeMesh('dragon_horn_band_l', bandGeo, matArmor);
            bandMesh.position.set(hornPts[1][0], hornPts[1][1], hornPts[1][2]);
            bandMesh.rotation.set(-0.92, 0.25, -0.32);
            headOffset.add(bandMesh);
            bandGeo.dispose();
        }

        const chkPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 84, -0.010 * S);
        const chkPts = [
            chkPt,
            [chkPt[0] + sgn * 0.075 * S * L.hornS, chkPt[1] - 0.010 * S, chkPt[2] - 0.11 * S * L.hornS],
            [chkPt[0] + sgn * 0.115 * S * L.hornS, chkPt[1] + 0.012 * S, chkPt[2] - 0.19 * S * L.hornS]
        ];
        const chkGeo = makeTaperedTube(chkPts, [0.026 * S, 0.016 * S, 0.004 * S], 8, 6);
        headOffset.add(makeMesh(`dragon_cheek_spike_${side}`, chkGeo, matHorn));
        chkGeo.dispose();
    }

    // Brow ember crystal seated cleanly proud of chamfron
    const browPt = evalCreatureHeadPoint(headSpec, 0.34, 0, (armorTier >= 2 ? 0.034 : 0.010) * S);
    const browGeo = makeRoundedBox(0.038 * S, 0.026 * S, 0.064 * S, 0.009 * S, 1, 2.4);
    const browGem = makeMesh('dragon_brow_ember', browGeo, matEmber);
    browGem.position.set(...browPt);
    browGem.rotation.x = 0.22;
    headOffset.add(browGem);
    browGeo.dispose();

    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.26, tEnd: 0.84, clearance: 0.012 * S, thickness: 0.014 * S, spanAngleDeg: 74, crestHeight: 0.012 * S
        });
        headOffset.add(markNamedPart(makeMesh('dragon_chamfron', chamfronGeo, matArmor)));
        chamfronGeo.dispose();
    }

    // Articulated Bat-Dragon Wings (space: 'creature_body', horizontal M-arch)
    const sWing = torsoSpec.evalAtZ(L.wingShoulderZ);
    const sFlank = torsoSpec.evalAtZ(L.rearZ + 0.10 * S);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.76), sWing.topY - 0.055 * S, L.wingShoulderZ],
            flankAnchorInHub: [sgn * (sFlank.rx * 0.86), sFlank.cy + 0.02 * S, L.rearZ + 0.10 * S],
            humerusLength: L.wingHumerus,
            radiusLength: L.wingRadius,
            manusLength: L.wingManus,
            foldAmount: L.wingFold
        });

        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.042 * S, 0.032 * S], matScales, {
            embed: 0.016 * S, radialSeg: 8, parent: chain.shoulderHost
        });
        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.032 * S, 0.024 * S], matScales, {
            embed: 0.014 * S, radialSeg: 8, parent: chain.elbowHost
        });
        makeStrutBetween(`wing_manus_${side}`, [0, 0, 0], chain.manusEndLocal, [0.024 * S, 0.009 * S], matHorn, {
            embed: 0.012 * S, radialSeg: 6, parent: chain.wristHost
        });

        // Wing-thumb claw at wrist apex
        const thumbPts = [[0, 0, 0], [sgn * 0.025 * S, 0.045 * S, 0.065 * S], [sgn * 0.015 * S, 0.032 * S, 0.125 * S]];
        const thumbGeo = makeTaperedTube(thumbPts, [0.020 * S, 0.013 * S, 0.004 * S], 6, 6);
        chain.wristHost.add(makeMesh(`wing_claw_${side}`, thumbGeo, matHorn));
        thumbGeo.dispose();

        // Secondary finger spars (skip isLeadingEdge to avoid duplicate wing_manus)
        for (const [fi, spar] of chain.fingerSparsInWrist.entries()) {
            if (spar.isLeadingEdge) continue;
            makeStrutBetween(`wing_finger_${side}_${fi}`, spar.start, spar.end, [0.015 * S, 0.007 * S], matHorn, {
                embed: 0.010 * S, radialSeg: 6, parent: chain.wristHost
            });
        }

        makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matWingMem, {
            parent: bodyPivot,
            segU: 12,
            segV: 6,
            scallopDepth: 0.22,
            camber: 0.036,
            billow: 0.024,
            curvesInRootBoneSpace: true,
            receiveShadow: false
        });
    }

    // 4 Digitigrade Quadruped Legs with Reptile Talons
    const deg = Math.PI / 180;
    let frontLegLenMetric = L.hipY - 0.06 * S;
    let rearLegLenMetric = L.hipY - 0.06 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 12 : -20;
        const lowerX = isFront ? -16 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLenMetric = totalDrop;
        else rearLegLenMetric = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScales, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.115 : 0.125) * S,
                rJoint: 0.076 * S,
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
                primary: matScales, claw: matHorn, pad: matDark
            }, { scale: S * 1.08 });
            talon.position.set(...leg.footLocalPos);
            talon.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(talon);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.84,
                    clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                leg.lowerAttachFrame.add(makeMesh(`dragon_greave_${prefix}${side}`, greaveGeo, matArmor));
                greaveGeo.dispose();
            }
        }
    }

    // Skinned Draconic Tail + Spade Fin
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScales, {
        scale: S,
        style: 'terrestrial',
        name: 'dragon_tail',
        zAttach: -L.halfL * 0.82,
        points: [
            [0, 0, 0],
            [0, -0.06 * S, -0.42 * S],
            [0, 0.04 * S, -0.92 * S],
            [0, 0.16 * S, -1.36 * S]
        ],
        radii: [0.155 * S, 0.105 * S, 0.062 * S, 0.028 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    // Tail dorsal ridges on proximal bones
    for (const [ti, bIdx] of [0, 1].entries()) {
        const spPts = [[0, -0.015 * S], [0.04 * S, 0.008 * S], [-0.025 * S, (0.085 - ti * 0.018) * S * L.hornS], [-0.045 * S, 0.008 * S]];
        const spGeo = makeBeveledExtrude(spPts, 0.020 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
        const spMesh = makeMesh(`dragon_tail_spine_${ti}`, spGeo, matHorn);
        spMesh.position.set(0, (0.092 - ti * 0.024) * S, -0.18 * S);
        tailRes.bones[bIdx].add(spMesh);
        spGeo.dispose();
    }

    // Tail spade fin mounted at [0, 0, 0] on tailRes.tipBone
    const spadePts = [
        [0, 0.03 * S], [0.11 * S, -0.09 * S], [0.15 * S, -0.22 * S],
        [0, -0.34 * S], [-0.15 * S, -0.22 * S], [-0.11 * S, -0.09 * S]
    ];
    const spadeGeo = makeBeveledExtrude(spadePts, 0.024 * S, 0.006 * S, { axis: 'y', bevelSegments: 2 });
    const spadeMesh = markNamedPart(makeMesh('dragon_tail_spade', spadeGeo, matHorn));
    tailRes.tipBone.add(spadeMesh);
    spadeGeo.dispose();

    const spadeEmberGeo = makeRoundedBox(0.042 * S, 0.032 * S, 0.095 * S, 0.010 * S, 1, 2.3);
    const spadeEmber = makeMesh('dragon_tail_ember', spadeEmberGeo, matEmber);
    spadeEmber.position.set(0, 0, -0.17 * S);
    tailRes.tipBone.add(spadeEmber);
    spadeEmberGeo.dispose();

    if (armorTier >= 3) {
        const tBandGeo = makeLatheProfile([
            [0.098 * S, -0.032 * S], [0.122 * S, -0.028 * S],
            [0.128 * S, 0.0], [0.122 * S, 0.028 * S], [0.098 * S, 0.032 * S]
        ], 12);
        const tBand = makeMesh('dragon_tail_collar', tBandGeo, matArmor);
        tBand.position.set(0, -0.01 * S, -0.14 * S);
        tBand.rotation.x = Math.PI * 0.5;
        tailRes.bones[0].add(tBand);
        tBandGeo.dispose();
    }

    // Tiered Saddle, Asymmetric Bedroll, Satchel, Chest Barding & Stirrups
    if (armorTier >= 1) {
        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.21 * S, L.saddleZ + 0.21 * S, {
            thickness: 0.024 * S, clearance: 0.008 * S, spanAngleDeg: 118
        });
        bodyPivot.add(markNamedPart(makeMesh('dragon_saddle', saddleGeo, matLeather)));
        saddleGeo.dispose();

        // Pommel & cantle leather bolster arches
        for (const [bName, zOff, archH] of [['pommel', 0.18 * S, 0.075 * S], ['cantle', -0.19 * S, 0.095 * S]]) {
            const zB = L.saddleZ + zOff;
            const pL = torsoSpec.evalSurfaceAt(zB, 0.65, 0.018 * S);
            const pC = torsoSpec.evalSurfaceAt(zB, 0, archH);
            const pR = torsoSpec.evalSurfaceAt(zB, -0.65, 0.018 * S);
            const archGeo = makeTaperedTube([pL, pC, pR], [0.024 * S, 0.034 * S, 0.024 * S], 10, 8);
            bodyPivot.add(makeMesh(`dragon_saddle_${bName}`, archGeo, armorTier >= 2 ? matArmor : matLeather));
            archGeo.dispose();
        }

        // Asymmetric hero accent #2: surface-conformed expedition bedroll on right rear flank
        buildSaddleBedroll('dragon_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matArmor }, {
            scale: S, zCenter: L.saddleZ - 0.23 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Asymmetric left saddle pouch conformed to torso surface frame
        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.14 * S, 1.15, 0.022 * S);
        const bagGeo = makeRoundedBox(0.068 * S, 0.145 * S, 0.175 * S, 0.018 * S, 2, 2.3);
        const bagMesh = makeMesh('dragon_saddlebag_l', bagGeo, matLeather);
        bagMesh.position.set(...bagFrame.pos);
        bagMesh.rotation.set(...bagFrame.rotLongitudinal);
        bodyPivot.add(bagMesh);
        bagGeo.dispose();
    }

    if (armorTier >= 2) {
        // Sculpted chest barding plate + mounted dragon crest decal
        const chestFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.72, Math.PI, 0.016 * S);
        const breastGeo = makeCurvedPatch(0.32 * S, 0.24 * S, 0.020 * S, 1.1 / S, 0.6 / S, { segX: 8, segY: 4, oval: 0.75 });
        const breastMesh = markNamedPart(makeMesh('dragon_breastplate', breastGeo, matArmor));
        breastMesh.position.set(chestFrame.pos[0], chestFrame.pos[1] + 0.06 * S, chestFrame.pos[2] + 0.08 * S);
        breastMesh.rotation.x = 0.72;
        bodyPivot.add(breastMesh);
        breastGeo.dispose();

        mountSurfaceDecal('dragon_crest_emblem', breastMesh, matCrestDecal, [0.14 * S, 0.14 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', parent: bodyPivot
        });

        // Wing-root shoulder guards
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const wgGeo = makeCurvedPatch(0.18 * S, 0.14 * S, 0.018 * S, 1.4 / S, 0.8 / S, { segX: 6, segY: 4, oval: 0.7 });
            const wgMesh = makeMesh(`dragon_wing_pauldron_${side}`, wgGeo, matArmor);
            wgMesh.position.set(sgn * (sWing.rx * 0.90), sWing.topY - 0.015 * S, L.wingShoulderZ + 0.04 * S);
            wgMesh.rotation.set(0.25, sgn * 1.25, sgn * -0.35);
            bodyPivot.add(wgMesh);
            wgGeo.dispose();
        }
    }

    // Standard Sockets (rider_seat, stirrups, bridles, head_top, mouth_fx)
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 1 ? 0.036 : 0.014) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [
            sgn * (sMid.rx + 0.025 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S
        ], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (armorTier >= 1) {
            const strapGeo = makeRoundedBox(0.022 * S, 0.28 * S, 0.036 * S, 0.006 * S, 1, 2.4);
            const strapMesh = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
            strapMesh.position.set(0, -0.14 * S, 0);
            stPivot.add(strapMesh);
            strapGeo.dispose();

            const ironGeo = makeRoundedBox(0.034 * S, 0.085 * S, 0.085 * S, 0.012 * S, 1, 2.4);
            const ironMesh = makeMesh(`stirrup_iron_${side}`, ironGeo, matArmor);
            ironMesh.position.set(0, -0.31 * S, 0);
            stPivot.add(ironMesh);
            ironGeo.dispose();
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.075 * S, -0.035 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.05 * S, L.headLen * 0.84];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    // Analytical Physics Colliders (2 total: torso capsule + head sphere)
    addAutoCollider(torsoMesh, { name: 'col_dragon_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.04 * S });
    addAutoCollider(headMesh, { name: 'col_dragon_head', type: 'sphere', parentNode: headPivot, layer: 'creature', pad: 0.02 * S });

    const wingSpanMeters = Number((2 * (sWing.rx * 0.76 + (L.wingHumerus + L.wingRadius + L.wingManus) * (1 - L.wingFold * 0.35))).toFixed(4));

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLenMetric + rearLegLenMetric) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLenMetric.toFixed(4)),
            rearLegLength: Number(rearLegLenMetric.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.34 * S).toFixed(4)),
            wingSpan: wingSpanMeters
        }
    });
}