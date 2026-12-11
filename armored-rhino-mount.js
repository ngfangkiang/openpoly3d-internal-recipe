// Asset: armored_rhino_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'armored_rhino_mount',
    name: 'Armored Rhino Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'rhino', 'armored', 'fantasy', 'quadruped', 'war_beast'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironhide_steel', options: ['ironhide_steel', 'savanna_bronze', 'obsidian_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.68, min: 1.48, max: 1.88, step: 0.05 },
        hornScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.45, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ironhide War Rhino',
            values: { colorway: 'ironhide_steel', accentColor: '', bodyLength: 1.68, hornScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Savanna Bull',
            values: { colorway: 'savanna_bronze', accentColor: '', bodyLength: 1.48, hornScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Siege Juggernaut',
            values: { colorway: 'obsidian_siege', accentColor: '#FF9E2C', bodyLength: 1.88, hornScale: 1.40, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Runic Night Charger',
            values: { colorway: 'obsidian_siege', accentColor: '#00E5FF', bodyLength: 1.72, hornScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Expedition Pack Rhino',
            values: { colorway: 'savanna_bronze', accentColor: '#C93B4B', bodyLength: 1.62, hornScale: 1.25, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['warlord_rider_knight', 'siege_lance_weapon', 'savanna_war_tent', 'armored_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeCurvedPatch, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironhide_steel', 'savanna_bronze', 'obsidian_siege'], 'ironhide_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.48, 1.88, 1.68);
    const hornScale = clamp(options.hornScale, 0.7, 1.45, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        ironhide_steel: {
            hide: '#69717B', belly: '#959BA3', horn: '#DDD1B8', leather: '#5A3A22',
            cloth: '#B83644', armor: '#9AA7B6', brass: '#D4A24C', iris: '#D88C34', gem: '#FF9E2C'
        },
        savanna_bronze: {
            hide: '#7B7369', belly: '#A89F91', horn: '#E6DBC2', leather: '#6B4423',
            cloth: '#3B7A57', armor: '#B5844A', brass: '#E4B858', iris: '#C87628', gem: '#FF9E2C'
        },
        obsidian_siege: {
            hide: '#3E434D', belly: '#626875', horn: '#C9C0AE', leather: '#3B2820',
            cloth: '#8A2B3E', armor: '#4B5461', brass: '#C89B4B', iris: '#E06830', gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ironhide_steel;
    const clothHex = resolveHex(accentColor, pal.cloth);
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.42 * S,
        chestRy: 0.44 * S,
        hipY: 0.84 * S,
        frontZ: bodyLength * 0.29 * S,
        rearZ: -bodyLength * 0.29 * S,
        saddleZ: -0.02 * S,
        headLen: 0.56 * S,
        neckH: 0.24 * S,
        neckFwd: 0.32 * S,
        rEye: 0.032 * S,
        hornMainLen: 0.38 * hornScale * S,
        hornRearLen: 0.17 * hornScale * S,
        headPitch: 0.34,
        rRivet: 0.014 * S
    });

    const matHide = makeMat('mat_rhino_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_rhino_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.68, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matHorn = makeMat('mat_rhino_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.48, metalness: 0.04, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_rhino_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matCloth = makeMat('mat_rhino_cloth', 'cloth_accent', {
        color: clothHex, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matArmor = makeMat('mat_rhino_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_rhino_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCore = makeMat('mat_rhino_core', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_rhino_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.45;
        ctx.fillStyle = '#2A303B';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.045;
        ctx.strokeStyle = pal.brass;
        ctx.stroke();
        ctx.fillStyle = clothHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.80, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F3E5C0';
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.20, cy + h * 0.16);
        ctx.lineTo(cx - w * 0.12, cy - h * 0.10);
        ctx.lineTo(cx + w * 0.04, cy - h * 0.24);
        ctx.lineTo(cx + w * 0.12, cy - h * 0.04);
        ctx.lineTo(cx + w * 0.24, cy - h * 0.18);
        ctx.lineTo(cx + w * 0.18, cy + h * 0.16);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.28, alphaTest: 0.3 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironhide_steel;
        const cHex = rHex(applied.accentColor, p.cloth);
        const gHex = rHex(applied.accentColor, p.gem);
        if (matByName.mat_rhino_hide) matByName.mat_rhino_hide.color.set(p.hide);
        if (matByName.mat_rhino_belly) matByName.mat_rhino_belly.color.set(p.belly);
        if (matByName.mat_rhino_horn) matByName.mat_rhino_horn.color.set(p.horn);
        if (matByName.mat_rhino_leather) matByName.mat_rhino_leather.color.set(p.leather);
        if (matByName.mat_rhino_cloth) matByName.mat_rhino_cloth.color.set(cHex);
        if (matByName.mat_rhino_armor) matByName.mat_rhino_armor.color.set(p.armor);
        if (matByName.mat_rhino_brass) matByName.mat_rhino_brass.color.set(p.brass);
        if (matByName.mat_rhino_core) {
            matByName.mat_rhino_core.color.set(gHex);
            setDayEmissive(matByName.mat_rhino_core, gHex, 0.22);
            setNightEmissive(matByName.mat_rhino_core, gHex, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-30, 30], z: [-12, 12] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.96, 0.94, 0.06 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.10,
        bellyFlat: 0.16,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.04, flankTuck: 0.05, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('rhino_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 26, radialSeg: 22 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const humpGeo = makeSmoothBlob(0.24 * S, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.25, seed: 17 });
    const humpMesh = makeMesh('rhino_shoulder_hump', humpGeo, matHide);
    humpMesh.position.set(0, sFront.topY - 0.07 * S, L.frontZ + 0.08 * S);
    bodyPivot.add(humpMesh);
    blendSeamNormals(humpMesh, null, torsoMesh, null, 0.08 * S);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.38, L.len * 0.62, 0.024 * S, 1.35, 0.22, { segX: 6, segY: 3, oval: 0.85 });
    const bellyMesh = makeMesh('rhino_belly_patch', bellyGeo, matBelly);
    bellyMesh.position.set(0, sMid.botY + 0.02 * S, L.saddleZ);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyMesh);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.21 * S, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 0.72, scaleY: 1.08, scaleZ: 1.12, seed: 31 });
        const scap = makeMesh(`rhino_scapula_${side}`, scapGeo, matHide);
        scap.position.set(sgn * (sFront.rx * 0.74), sFront.cy + 0.02 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.07 * S);

        const haunchGeo = makeSmoothBlob(0.22 * S, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 0.76, scaleY: 1.06, scaleZ: 1.18, seed: 47 });
        const haunch = makeMesh(`rhino_haunch_${side}`, haunchGeo, matHide);
        haunch.position.set(sgn * (sRear.rx * 0.72), sRear.cy + 0.01 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.07 * S);

        for (const [fIdx, zFold] of [[0, L.frontZ - 0.14 * S], [1, L.rearZ + 0.15 * S]]) {
            const pts = [];
            for (let k = 0; k <= 5; k++) {
                const ang = sgn * (0.34 + k * 0.22) * Math.PI * 0.5;
                pts.push(torsoSpec.evalSurfaceAt(zFold, ang, 0.008 * S));
            }
            const foldGeo = makeTaperedTube(pts, [0.016 * S, 0.026 * S, 0.028 * S, 0.024 * S, 0.018 * S, 0.012 * S], 10, 7);
            bodyPivot.add(makeMesh(`rhino_dermal_fold_${fIdx}_${side}`, foldGeo, matHide));
        }
    }

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.30 * S,
        craniumH: 0.29 * S,
        snoutW: 0.20 * S,
        snoutH: 0.18 * S,
        snoutDrop: 0.04 * S,
        browRidge: 0.05 * S,
        cheekboneFlare: 0.06 * S
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S,
        name: 'rhino_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.25 * S,
        rMid: 0.22 * S,
        rTip: 0.17 * S,
        aspect: 1.08,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3,
        limitsDeg: { x: [-20, 25], y: [-28, 28], z: [-14, 14] }
    });

    for (let i = 0; i < 2; i++) {
        const u = 0.28 + i * 0.34;
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.008 * S);
        const dewlapGeo = makeRoundedBox(0.22 * S, 0.055 * S, 0.08 * S, 0.02 * S, 2, 2.4);
        const dewlap = makeMesh(`rhino_neck_fold_${i}`, dewlapGeo, armorTier >= 2 ? matArmor : matBelly);
        dewlap.position.set(...info.localPos);
        dewlap.rotation.x = info.rotX;
        info.bone.add(dewlap);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 30], y: [-35, 35], z: [-16, 16] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('rhino_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHide, trim: matLeather, horn: matHorn
    }, {
        faceHost: headOffset,
        archetypeRole: 'equine_horse',
        irisColor: pal.iris,
        pupilShape: 'horizontal',
        hasArticulatedJaw: false,
        eyeRadius: L.rEye
    });

    const mainHornBase = evalCreatureHeadPoint(headSpec, 0.84, 0, -0.016 * S);
    const mainHornBossGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0.005 * S], [0.068 * S, 0.032 * S], [0.054 * S, 0.048 * S], [0, 0.052 * S]
    ], 12);
    const mainHornBoss = makeMesh('rhino_horn_main_boss', mainHornBossGeo, matHide);
    mainHornBoss.position.set(...mainHornBase);
    mainHornBoss.rotation.x = 0.14;
    headOffset.add(mainHornBoss);

    const mainHornPts = [
        [mainHornBase[0], mainHornBase[1] + 0.01 * S, mainHornBase[2]],
        [mainHornBase[0], mainHornBase[1] + L.hornMainLen * 0.34, mainHornBase[2] + 0.045 * S],
        [mainHornBase[0], mainHornBase[1] + L.hornMainLen * 0.72, mainHornBase[2] + 0.025 * S],
        [mainHornBase[0], mainHornBase[1] + L.hornMainLen, mainHornBase[2] - 0.045 * S]
    ];
    const mainHornMesh = markNamedPart(makeMesh('rhino_horn_main', makeTaperedTube(
        mainHornPts,
        [0.058 * S, 0.044 * S, 0.026 * S, 0.008 * S],
        14, 10, { capEnds: true }
    ), matHorn));
    headOffset.add(mainHornMesh);

    const rearHornBase = evalCreatureHeadPoint(headSpec, 0.56, 0, -0.014 * S);
    const rearHornPts = [
        [rearHornBase[0], rearHornBase[1], rearHornBase[2]],
        [rearHornBase[0], rearHornBase[1] + L.hornRearLen * 0.55, rearHornBase[2] + 0.01 * S],
        [rearHornBase[0], rearHornBase[1] + L.hornRearLen, rearHornBase[2] - 0.025 * S]
    ];
    headOffset.add(makeMesh('rhino_horn_rear', makeTaperedTube(
        rearHornPts,
        [0.038 * S, 0.024 * S, 0.008 * S],
        10, 8, { capEnds: true }
    ), matHorn));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPos = evalCreatureHeadPoint(headSpec, 0.16, sgn * 50, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earPos, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-22, 22] }
        });
        const earOff = makeOffsetGroup(earPivot, `ear_${side}_offset`, {
            rot: [-L.headPitch * 0.76, sgn * 0.24, -sgn * 0.34]
        });
        const earGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0.01 * S], [0.042 * S, 0.065 * S], [0.034 * S, 0.125 * S], [0.012 * S, 0.16 * S], [0, 0.168 * S]
        ], 10, [0.95, 1.0, 0.58]);
        earOff.add(makeMesh(`rhino_ear_${side}`, earGeo, matHide));
    }

    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.76, spanAngleDeg: 74, thickness: 0.018 * S, clearance: 0.013 * S, crestHeight: 0.016 * S
        });
        headOffset.add(markNamedPart(makeMesh('rhino_chamfron', chamfronGeo, matArmor)));

        const hornBandGeo = makeLatheProfile([
            [0, 0], [0.064 * S, 0], [0.068 * S, 0.022 * S], [0.062 * S, 0.056 * S], [0.056 * S, 0.066 * S], [0, 0.066 * S]
        ], 12);
        const hornBand = makeMesh('rhino_horn_sheath_band', hornBandGeo, matBrass);
        hornBand.position.set(mainHornBase[0], mainHornBase[1] + 0.042 * S, mainHornBase[2] + 0.014 * S);
        hornBand.rotation.x = 0.14;
        headOffset.add(hornBand);

        const browGemPos = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.054 * S);
        const browBezel = makeMesh('rhino_brow_bezel', makeRoundedBox(0.056 * S, 0.056 * S, 0.024 * S, 0.012 * S, 2, 2.3), matBrass);
        browBezel.position.set(...browGemPos);
        browBezel.rotation.x = -0.35;
        headOffset.add(browBezel);

        const browGem = makeMesh('rhino_brow_gem', makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleZ: 0.7 }), matCore);
        browGem.position.set(browGemPos[0], browGemPos[1] + 0.008 * S, browGemPos[2] + 0.010 * S);
        headOffset.add(browGem);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cheekPos = evalCreatureHeadPoint(headSpec, 0.44, sgn * 84, 0.014 * S);
            const cheekPlate = makeMesh(`rhino_cheek_guard_${side}`, makeCurvedPatch(0.11 * S, 0.095 * S, 0.014 * S, 1.4, 0.6, { segX: 6, segY: 4 }), matArmor);
            cheekPlate.position.set(...cheekPos);
            cheekPlate.rotation.y = sgn * Math.PI * 0.48;
            headOffset.add(cheekPlate);
        }

        const browSpikePos = evalCreatureHeadPoint(headSpec, 0.24, 34, 0.032 * S);
        const browSpikeGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.016 * S, 0.055 * S], [0.005 * S, 0.105 * S], [0, 0.11 * S]], 8);
        const browSpike = makeMesh('rhino_asym_brow_crest_l', browSpikeGeo, matBrass);
        browSpike.position.set(...browSpikePos);
        browSpike.rotation.set(-0.35, 0, -0.45);
        headOffset.add(browSpike);
    }

    const deg = Math.PI / 180;
    const legLengths = { f: 0, r: 0 };
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 36;
        const ankleX = isFront ? -4 : -18;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.24;
        const totalDrop = (L.hipY + originY - 0.065 * S) / Math.max(0.6, cosSum);
        legLengths[prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.145 * S,
                rJoint: 0.105 * S,
                rEnd: 0.088 * S,
                chubbyFlare: 0.20,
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

            const foot = makeSculptedPawOrHoof(`foot_${prefix}${side}`, 'dino_three_toe', {
                primary: matHide, claw: matHorn, pad: matBelly
            }, { scale: S * 1.18 });
            foot.position.set(...leg.footLocalPos);
            foot.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(foot);

            if (armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.84,
                    clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, radialSeg: 12
                });
                leg.lowerAttachFrame.add(makeMesh(`rhino_greave_${prefix}${side}`, greaveGeo, matArmor));

                const kneeBossGeo = makeLatheProfile([
                    [0, 0], [0.056 * S, 0.004 * S], [0.052 * S, 0.022 * S], [0.026 * S, 0.036 * S], [0, 0.038 * S]
                ], 10);
                const kneeBoss = makeMesh(`rhino_knee_boss_${prefix}${side}`, kneeBossGeo, matBrass);
                kneeBoss.position.set(0, -0.02 * S, 0.105 * S);
                kneeBoss.rotation.x = Math.PI * 0.5;
                leg.lowerAttachFrame.add(kneeBoss);
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S,
        style: 'terrestrial',
        name: 'rhino_tail',
        zAttach: -L.halfL * 0.82,
        length: 0.44 * S,
        droopY: 0.34 * S,
        rBase: 0.044 * S,
        rMid: 0.028 * S,
        rTip: 0.018 * S,
        boneCount: 3,
        bonePrefix: 'tail',
        limitsDeg: { x: [-22, 28], y: [-35, 35] }
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 28], y: [-35, 35] } });
    }
    const tailTuftGeo = makeLatheProfile([
        [0, 0], [0.028 * S, -0.03 * S], [0.036 * S, -0.09 * S], [0.018 * S, -0.15 * S], [0, -0.17 * S]
    ], 10);
    tailRes.tipBone.add(makeMesh('rhino_tail_tuft', tailTuftGeo, matLeather));

    if (armorTier >= 1) {
        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.28 * S, L.saddleZ + 0.24 * S, {
            segZ: 10, segA: 14, spanAngleDeg: 116, thickness: 0.024 * S, clearance: 0.010 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('rhino_caparison_pad', blanketGeo, matCloth)));

        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.18 * S, {
            segZ: 8, segA: 12, spanAngleDeg: 80, thickness: 0.022 * S, clearance: 0.036 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('rhino_saddle_seat', saddleGeo, matLeather)));

        const pommelZ = L.saddleZ + 0.18 * S;
        const cantleZ = L.saddleZ - 0.20 * S;
        const pommelPts = [];
        const cantlePts = [];
        for (let k = -3; k <= 3; k++) {
            const ang = k * 0.19;
            pommelPts.push(torsoSpec.evalSurfaceAt(pommelZ, ang, 0.068 * S));
            cantlePts.push(torsoSpec.evalSurfaceAt(cantleZ, ang, 0.088 * S));
        }
        bodyPivot.add(makeMesh('rhino_saddle_pommel', makeTaperedTube(pommelPts, [0.022 * S, 0.034 * S, 0.042 * S, 0.046 * S, 0.042 * S, 0.034 * S, 0.022 * S], 12, 8), matLeather));
        bodyPivot.add(makeMesh('rhino_saddle_cantle', makeTaperedTube(cantlePts, [0.026 * S, 0.040 * S, 0.052 * S, 0.058 * S, 0.052 * S, 0.040 * S, 0.026 * S], 12, 8), matLeather));

        const girthPts = [];
        for (let k = 0; k <= 16; k++) {
            const ang = (k / 16) * Math.PI * 2;
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.08 * S, ang, 0.018 * S));
        }
        bodyPivot.add(makeMesh('rhino_girth_strap', makeTaperedTube(girthPts, 0.018 * S, 20, 6, { profile: 'strap', aspect: 2.2, closed: true }), matLeather));

        buildSaddleBedroll('rhino_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, placement: 'flank_longitudinal', side: 'r', zCenter: L.saddleZ - 0.28 * S, parent: bodyPivot
        });

        const satchelFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.26 * S, Math.PI * 0.44, 0.034 * S);
        const satchelGrp = makeGroup('rhino_satchel_l_grp');
        satchelGrp.position.set(...satchelFrame.pos);
        satchelGrp.rotation.set(...satchelFrame.rotLongitudinal);
        const bagBody = makeMesh('rhino_satchel_l', makeRoundedBox(0.11 * S, 0.19 * S, 0.24 * S, 0.026 * S, 2, 2.3), matLeather);
        satchelGrp.add(bagBody);
        const bagFlap = makeMesh('rhino_satchel_flap_l', makeRoundedBox(0.125 * S, 0.08 * S, 0.25 * S, 0.020 * S, 2, 2.4), matLeather);
        bagFlap.position.set(0.012 * S, 0.065 * S, 0);
        satchelGrp.add(bagFlap);
        const bagClasp = makeMesh('rhino_satchel_clasp_l', makeRoundedBox(0.028 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.3), matBrass);
        bagClasp.position.set(0.068 * S, 0.015 * S, 0);
        satchelGrp.add(bagClasp);
        bodyPivot.add(satchelGrp);
    }

    if (armorTier >= 2) {
        const chestBardingGeo = makeConformedSaddlePad(torsoSpec, L.frontZ - 0.10 * S, L.frontZ + 0.22 * S, {
            segZ: 8, segA: 14, spanAngleDeg: 124, thickness: 0.022 * S, clearance: 0.018 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('rhino_front_barding', chestBardingGeo, matArmor)));

        const croupBardingGeo = makeConformedSaddlePad(torsoSpec, L.rearZ - 0.20 * S, L.rearZ + 0.08 * S, {
            segZ: 8, segA: 14, spanAngleDeg: 118, thickness: 0.020 * S, clearance: 0.018 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('rhino_rear_barding', croupBardingGeo, matArmor)));

        const peytralPos = torsoSpec.evalSurfaceAt(L.halfL * 0.84, Math.PI * 0.72, 0.024 * S);
        const peytral = markNamedPart(makeMesh('rhino_chest_peytral', makeCurvedPatch(0.46 * S, 0.30 * S, 0.026 * S, 1.4, 0.5, { segX: 8, segY: 5 }), matArmor));
        peytral.position.set(0, sFront.cy - 0.10 * S, L.halfL * 0.88);
        peytral.rotation.x = 0.22;
        bodyPivot.add(peytral);

        const chestCoreBezel = makeMesh('rhino_chest_core_bezel', makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.064 * S, 0.024 * S], [0.046 * S, 0.032 * S], [0, 0.032 * S]
        ], 12), matBrass);
        chestCoreBezel.position.set(0, sFront.cy - 0.09 * S, L.halfL * 0.88 + 0.026 * S);
        chestCoreBezel.rotation.x = Math.PI * 0.5 + 0.22;
        bodyPivot.add(chestCoreBezel);

        const chestCore = makeMesh('rhino_chest_core_gem', makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleZ: 0.65 }), matCore);
        chestCore.position.set(0, sFront.cy - 0.09 * S, L.halfL * 0.88 + 0.048 * S);
        bodyPivot.add(chestCore);

        const rivetGeo = makeSmoothBlob(L.rRivet, { wSeg: 6, hSeg: 5, amp: 0.0 });
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.04 * S, sgn * Math.PI * 0.44, 0.032 * S);
            const pauldron = markNamedPart(makeMesh(`rhino_pauldron_${side}`, makeCurvedPatch(0.32 * S, 0.28 * S, 0.022 * S, 1.35, 0.75, { segX: 7, segY: 5, oval: 0.9 }), matArmor));
            pauldron.position.set(...shFrame.pos);
            pauldron.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.14);
            bodyPivot.add(pauldron);

            mountSurfaceDecal(`rhino_crest_${side}`, pauldron, matCrestDecal, [0.16 * S, 0.16 * S], {
                face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto'
            });

            for (const [rIdx, zR] of [[0, L.frontZ - 0.04 * S], [1, L.frontZ + 0.14 * S], [2, L.rearZ - 0.10 * S]]) {
                const rv = makeMesh(`rhino_rivet_${rIdx}_${side}`, rivetGeo, matBrass);
                const rPos = torsoSpec.evalSurfaceAt(zR, sgn * Math.PI * 0.34, 0.040 * S);
                rv.position.set(...rPos);
                bodyPivot.add(rv);
            }
        }
        rivetGeo.dispose();

        const tailGuardPos = torsoSpec.evalSurfaceAt(-L.halfL * 0.80, 0, 0.034 * S);
        const tailGuard = makeMesh('rhino_tail_guard', makeCurvedPatch(0.24 * S, 0.18 * S, 0.018 * S, 1.5, 0.6, { segX: 6, segY: 4 }), matBrass);
        tailGuard.position.set(...tailGuardPos);
        tailGuard.rotation.set(-0.62, Math.PI, 0);
        bodyPivot.add(tailGuard);
    }

    if (armorTier >= 3) {
        const prowBase = makeMesh('rhino_siege_prow', makeRoundedBox(0.36 * S, 0.16 * S, 0.14 * S, 0.028 * S, 2, 2.2, 0.82), matArmor);
        prowBase.position.set(0, sFront.cy - 0.16 * S, L.halfL * 0.96);
        prowBase.rotation.x = 0.26;
        bodyPivot.add(prowBase);

        const spikeGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.018 * S, 0.06 * S], [0.005 * S, 0.12 * S], [0, 0.13 * S]], 8);
        for (const sx of [-0.11 * S, 0, 0.11 * S]) {
            const sp = makeMesh(`rhino_prow_spike_${sx >= 0 ? (sx === 0 ? 'c' : 'l') : 'r'}`, spikeGeo, matBrass);
            sp.position.set(sx, sFront.cy - 0.18 * S, L.halfL * 0.96 + 0.06 * S);
            sp.rotation.x = Math.PI * 0.5 + 0.18;
            bodyPivot.add(sp);
        }
        spikeGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const postBase = torsoSpec.evalSurfaceAt(L.saddleZ - 0.28 * S, sgn * 0.42, 0.022 * S);
            const postGeo = makeLatheProfile([
                [0, 0], [0.026 * S, 0], [0.022 * S, 0.06 * S], [0.016 * S, 0.54 * S], [0.032 * S, 0.58 * S], [0.008 * S, 0.66 * S], [0, 0.67 * S]
            ], 8);
            const post = makeMesh(`rhino_banner_post_${side}`, postGeo, matBrass);
            post.position.set(...postBase);
            post.rotation.set(-0.18, 0, -sgn * 0.16);
            bodyPivot.add(post);

            const pennantGeo = makeSubdividedSheet(0.18 * S, 0.34 * S, 0.008 * S, {
                segX: 5, segY: 7, topWidthRatio: 1.0, bottomWidthRatio: 0.42, curveZ: -0.05 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
            });
            const pennant = makeMesh(`rhino_banner_cloth_${side}`, pennantGeo, matCloth);
            pennant.position.set(postBase[0] + sgn * 0.08 * S, postBase[1] + 0.48 * S, postBase[2] - 0.10 * S);
            pennant.rotation.y = Math.PI + sgn * (0.14 + (rand() - 0.5) * 0.06);
            bodyPivot.add(pennant);
        }

        const lanternAnchor = torsoSpec.evalSurfaceAt(L.saddleZ - 0.34 * S, -0.58, 0.06 * S);
        const lanternCage = makeMesh('rhino_siege_lantern_cage', makeRoundedBox(0.095 * S, 0.13 * S, 0.095 * S, 0.02 * S, 2, 2.3), matBrass);
        lanternCage.position.set(lanternAnchor[0] - 0.04 * S, lanternAnchor[1] + 0.04 * S, lanternAnchor[2]);
        bodyPivot.add(lanternCage);
        const lanternCore = makeMesh('rhino_siege_lantern_core', makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleY: 1.25 }), matCore);
        lanternCore.position.set(lanternAnchor[0] - 0.04 * S, lanternAnchor[1] + 0.04 * S, lanternAnchor[2]);
        bodyPivot.add(lanternCore);
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 1 ? 0.052 : 0.024) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.032 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.06 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.022 * S, 0.30 * S, 0.048 * S, 0.008 * S, 1, 2.5), matLeather);
        strap.position.set(0, -0.15 * S, 0);
        stPivot.add(strap);
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.042 * S, 0.095 * S, 0.11 * S, 0.016 * S, 2, 2.4), armorTier >= 2 ? matBrass : matArmor);
        iron.position.set(0, -0.32 * S, 0);
        stPivot.add(iron);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });

        addSocket(`bridle_${side}`, headOffset, [sgn * 0.11 * S, -0.04 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
        const sbPos = torsoSpec.evalSurfaceAt(L.saddleZ - 0.26 * S, sgn * Math.PI * 0.44, 0.06 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, sbPos, [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.16 * S, 0.06 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.06 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_rhino_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_rhino_head', type: 'box', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legLengths.f + legLengths.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legLengths.f.toFixed(4)),
            rearLegLength: Number(legLengths.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2 + 0.06 * S).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.34 * S).toFixed(4))
        }
    });
}