// Asset: basilisk | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Crowned quadruped reptilian basilisk with articulated draconic jaw, dorsal crest & venom glands
// Rig: quadruped_creature | Unified Skinned Skeleton | 4-View Studio Polish

export const meta = {
    id: 'basilisk',
    name: 'Venomfang Basilisk',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hostile_creature', 'rideable_mount', 'equippable_sockets'],
    sceneTags: ['basilisk', 'reptile', 'monster', 'fantasy', 'quadruped', 'venom'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_venom', options: ['emerald_venom', 'obsidian_gaze', 'desert_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.34, max: 1.80, step: 0.06 },
        crestTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        crestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Basilisk',
            values: { colorway: 'emerald_venom', accentColor: '', bodyLength: 1.56, crestTier: 2, crestScale: 1.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Juvenile Hatchling',
            values: { colorway: 'desert_sandstone', accentColor: '', bodyLength: 1.34, crestTier: 0, crestScale: 0.75, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Alpha Venom-Lord',
            values: { colorway: 'emerald_venom', accentColor: '#76FF03', bodyLength: 1.80, crestTier: 3, crestScale: 1.30, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Petrifying Gaze',
            values: { colorway: 'obsidian_gaze', accentColor: '#00E5FF', bodyLength: 1.60, crestTier: 2, crestScale: 1.08, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Dune Stalker',
            values: { colorway: 'desert_sandstone', accentColor: '#FF9E2C', bodyLength: 1.68, crestTier: 1, crestScale: 1.15, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['cockatrice', 'komodo_drake', 'swamp_hydra', 'petrified_statue'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeCurvedPatch, makeTaperedTube, makeSmoothBlob, makeRoundedBox, makeFaceted,
        blendSeamNormals, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_venom', 'obsidian_gaze', 'desert_sandstone'], 'emerald_venom');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.34, 1.80, 1.56);
    const crestTier = clampInt(options.crestTier, 0, 3, 2);
    const crestScale = clamp(options.crestScale, 0.75, 1.35, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestTier, crestScale, nightMode, scale: S });

    const PALETTES = {
        emerald_venom: {
            scales: '#2D6A4F',
            osteoderm: '#1B4332',
            belly: '#C9C298',
            horn: '#D8C7A0',
            dark: '#1F2924',
            gum: '#6E2B36',
            venom: '#76FF03',
            crystal: '#64DFDF'
        },
        obsidian_gaze: {
            scales: '#2B303A',
            osteoderm: '#1B1F27',
            belly: '#7A828E',
            horn: '#C6BFA8',
            dark: '#14171D',
            gum: '#592338',
            venom: '#00E5FF',
            crystal: '#8FD3F4'
        },
        desert_sandstone: {
            scales: '#A66E38',
            osteoderm: '#6E4220',
            belly: '#E5CFA0',
            horn: '#DFD2B8',
            dark: '#3D2716',
            gum: '#782F30',
            venom: '#FF9E2C',
            crystal: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_venom;
    const venomHex = resolveHex(accentColor, pal.venom);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.30 * S,
        chestRy: 0.27 * S,
        hipY: 0.62 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.02 * S,
        headLen: 0.46 * S,
        neckH: 0.34 * S,
        neckFwd: 0.34 * S,
        tailLen: bodyLength * 0.92 * S,
        crestK: crestScale * S,
        crestTier
    });

    const matScales = makeMat('mat_basilisk_scales', 'organic_skin', {
        color: pal.scales, roughness: 0.48, metalness: 0.04, microKind: 'scales', weathering: 'subtle'
    });
    const matOsteoderm = makeMat('mat_basilisk_osteoderm', 'primary_surface', {
        color: pal.osteoderm, roughness: 0.38, metalness: 0.14, microKind: 'scales', weathering: 'subtle'
    });
    const matBelly = makeMat('mat_basilisk_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.72, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matHorn = makeMat('mat_basilisk_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.84, metalness: 0.03, microKind: 'horn_bone'
    });
    const matDark = makeMat('mat_basilisk_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.78, metalness: 0.02
    });
    const matGum = makeMat('mat_basilisk_gum', 'organic_skin', {
        color: pal.gum, roughness: 0.42, metalness: 0.02
    });
    const matVenom = makeMat('mat_basilisk_venom', 'emissive_core', {
        color: venomHex, roughness: 0.12, metalness: 0.10,
        emissive: venomHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.28,
        nightEmissive: venomHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matCrystal = makeMat('mat_basilisk_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18
    });

    const decalScar = makeCanvasDecal('mat_basilisk_scar', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8D5C4';
        ctx.lineCap = 'round';
        for (let i = 0; i < 3; i++) {
            const off = (i - 1) * 34;
            ctx.lineWidth = 10 - i * 1.5;
            ctx.beginPath();
            ctx.moveTo(w * 0.18, h * 0.28 + off);
            ctx.quadraticCurveTo(w * 0.50, h * 0.42 + off, w * 0.82, h * 0.68 + off);
            ctx.stroke();
            ctx.strokeStyle = '#6E2B36';
            ctx.lineWidth = 4;
            ctx.stroke();
            ctx.strokeStyle = '#E8D5C4';
        }
    }, { size: 256, roughness: 0.68, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_venom;
        const v = rHex(applied.accentColor, p.venom);
        if (matByName.mat_basilisk_scales) matByName.mat_basilisk_scales.color.set(p.scales);
        if (matByName.mat_basilisk_osteoderm) matByName.mat_basilisk_osteoderm.color.set(p.osteoderm);
        if (matByName.mat_basilisk_belly) matByName.mat_basilisk_belly.color.set(p.belly);
        if (matByName.mat_basilisk_horn) matByName.mat_basilisk_horn.color.set(p.horn);
        if (matByName.mat_basilisk_dark) matByName.mat_basilisk_dark.color.set(p.dark);
        if (matByName.mat_basilisk_crystal) matByName.mat_basilisk_crystal.color.set(p.crystal);
        if (matByName.mat_basilisk_venom) {
            matByName.mat_basilisk_venom.color.set(v);
            setDayEmissive(matByName.mat_basilisk_venom, v, 0.28);
            setNightEmissive(matByName.mat_basilisk_venom, v, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-35, 35], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.90, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.14,
        sternalKeel: 0.16,
        bellyFlat: 0.24,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.10, flankTuck: 0.14, haunchFlare: 0.18 }
    });
    const torsoMesh = markNamedPart(makeMesh('basilisk_torso', torsoSpec.makeTorsoGeo(), matScales));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.72, scaleY: 0.95, scaleZ: 1.25, seed: side === 'l' ? 11 : 12 });
        const scapMesh = makeMesh(`basilisk_scapula_${side}`, scapGeo, matScales);
        scapMesh.position.set(sgn * (sFront.rx * 0.74), sFront.cy + 0.02 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(scapMesh);
        scapMesh.updateMatrixWorld(true);
        torsoMesh.updateMatrixWorld(true);
        blendSeamNormals(scapMesh, scapMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.05 * S);

        const haunchGeo = makeSmoothBlob(0.15 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.74, scaleY: 0.96, scaleZ: 1.28, seed: side === 'l' ? 21 : 22 });
        const haunchMesh = makeMesh(`basilisk_haunch_${side}`, haunchGeo, matScales);
        haunchMesh.position.set(sgn * (sRear.rx * 0.72), sRear.cy + 0.01 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunchMesh);
        haunchMesh.updateMatrixWorld(true);
        blendSeamNormals(haunchMesh, haunchMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.05 * S);
    }

    const scuteCount = 6;
    for (let i = 0; i < scuteCount; i++) {
        const frac = i / (scuteCount - 1);
        const zPos = (-0.70 + frac * 1.40) * L.halfL;
        const sl = torsoSpec.evalAtZ(zPos);
        const scuteW = sl.rx * 1.15;
        const scuteL = (L.len * 0.74) / scuteCount * 0.94;
        const scuteGeo = makeCurvedPatch(scuteW, scuteL, 0.016 * S, 1.4 / Math.max(0.2, sl.rx), 0.35, { segX: 6, segY: 3, oval: 0.35 });
        const scuteMesh = makeMesh(`basilisk_belly_scute_${i}`, scuteGeo, matBelly);
        scuteMesh.position.set(0, sl.botY + 0.014 * S, zPos);
        scuteMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(scuteMesh);
    }

    mountSurfaceDecal('basilisk_flank_scar', torsoMesh, decalScar, [0.24 * S, 0.18 * S], {
        face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.06 * S, 0.02 * S], parent: bodyPivot
    });

    if (L.crestTier >= 1) {
        const spineZs = [-0.66, -0.50, -0.34, 0.24, 0.40, 0.56, 0.70];
        for (let i = 0; i < spineZs.length; i++) {
            const zVal = spineZs[i] * L.halfL;
            if (Math.abs(zVal - L.saddleZ) <= 0.145 * S) continue;
            const pt = torsoSpec.evalSurfaceAt(zVal, 0, -0.012 * S);
            const hSpike = (0.095 + (i % 2 === 0 ? 0.032 : 0.012)) * L.crestK;
            const rSpikeBase = 0.026 * L.crestK;
            const spikeGeo = makeTaperedTube(
                [[0, 0, 0], [0, hSpike * 0.55, -hSpike * 0.22], [0, hSpike, -hSpike * 0.58]],
                [rSpikeBase, rSpikeBase * 0.58, 0.004 * S],
                6, 6, { profile: 'd_trim', normalHint: [0, 0, 1] }
            );
            const spike = makeMesh(`basilisk_dorsal_spine_${i}`, spikeGeo, i % 2 === 0 ? matHorn : matOsteoderm);
            spike.position.set(pt[0], pt[1], pt[2]);
            spike.rotation.z = (rand() - 0.5) * 0.07;
            bodyPivot.add(spike);
        }
    }

    if (L.crestTier >= 2) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const plateZs = [-0.54, -0.26, 0.24, 0.50];
            for (let i = 0; i < plateZs.length; i++) {
                const zVal = plateZs[i] * L.halfL;
                const frame = torsoSpec.evalSurfaceFrameAt(zVal, sgn * 0.62, -0.010 * S);
                const plateGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.125 * S, 0.008 * S, 1, 2.3);
                const plate = makeMesh(`basilisk_flank_osteoderm_${side}_${i}`, plateGeo, matOsteoderm);
                plate.position.set(...frame.pos);
                plate.rotation.set(frame.rotLongitudinal[0], frame.rotLongitudinal[1], frame.rotLongitudinal[2] + sgn * 0.42);
                bodyPivot.add(plate);
            }
        }

        const cFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.04 * S, 0.52, -0.012 * S);
        for (let c = 0; c < 3; c++) {
            const cLen = (0.085 - c * 0.018) * L.crestK;
            const cRad = (0.022 - c * 0.004) * S;
            const rawShard = makeRoundedBox(cRad * 2, cLen, cRad * 1.8, cRad * 0.42, 1, 2.2, 0.32);
            const shardGeo = makeFaceted(rawShard);
            const shard = makeMesh(`basilisk_shoulder_crystal_${c}`, shardGeo, matCrystal);
            shard.position.set(cFrame.pos[0] + (c - 1) * 0.018 * S, cFrame.pos[1] + 0.02 * S, cFrame.pos[2] + (c - 1) * 0.024 * S);
            shard.rotation.set(-0.28 + c * 0.16, 0.22 * c, -0.42 - c * 0.14);
            bodyPivot.add(shard);
        }
    }

    if (L.crestTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            for (const [idx, zFrac] of [-0.42, 0.32, 0.58].entries()) {
                const vFrame = torsoSpec.evalSurfaceFrameAt(zFrac * L.halfL, sgn * 0.36, -0.006 * S);
                const rVenom = 0.024 * S;
                const sacGeo = makeSmoothBlob(rVenom, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.9, scaleY: 0.72, scaleZ: 1.35, seed: 40 + idx });
                const sac = makeMesh(`basilisk_venom_gland_${side}_${idx}`, sacGeo, matVenom);
                sac.position.set(...vFrame.pos);
                bodyPivot.add(sac);
            }
        }
    }

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.23 * S,
        craniumH: 0.19 * S,
        snoutW: 0.145 * S,
        snoutH: 0.115 * S,
        snoutDrop: 0.024 * S,
        browRidge: 0.18,
        orbitIndent: 0.14,
        cheekboneFlare: 0.16
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScales, {
        scale: S,
        name: 'basilisk_neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.165 * S,
        rMid: 0.135 * S,
        rTip: 0.105 * S,
        aspect: 1.08,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    for (let i = 0; i < 4; i++) {
        const u = 0.18 + i * 0.21;
        const throat = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.008 * S);
        const plateGeo = makeRoundedBox(0.115 * S, 0.022 * S, 0.072 * S, 0.008 * S, 1, 2.3);
        const plate = makeMesh(`basilisk_throat_scute_${i}`, plateGeo, matBelly);
        plate.position.set(...throat.localPos);
        plate.rotation.set(throat.rotX, 0, 0);
        throat.bone.add(plate);

        if (L.crestTier >= 1) {
            const dorsal = neckRes.evalNeckAt(u, -0.010 * S);
            const hNeckSpine = (0.078 + i * 0.012) * L.crestK;
            const nSpineGeo = makeTaperedTube(
                [[0, 0, 0], [0, hNeckSpine * 0.55, -hNeckSpine * 0.25], [0, hNeckSpine, -hNeckSpine * 0.62]],
                [0.020 * L.crestK, 0.011 * L.crestK, 0.003 * S],
                6, 6, { profile: 'd_trim', normalHint: [0, 0, 1] }
            );
            const nSpine = makeMesh(`basilisk_neck_spine_${i}`, nSpineGeo, i % 2 === 0 ? matHorn : matOsteoderm);
            nSpine.position.set(...dorsal.localPos);
            dorsal.bone.add(nSpine);
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 32], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_rest_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('basilisk_head', makeCreatureHeadLoft(headSpec), matScales));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matScales, primary: matScales, trim: matBelly, horn: matHorn, trimDark: matDark, gum: matGum, teeth: matHorn },
        {
            faceHost: headOffset,
            archetypeRole: 'draconic',
            irisColor: venomHex,
            pupilShape: 'slit',
            browFierceness: 0.86,
            hasArticulatedJaw: true,
            jawOpenRatio: nightMode ? 0.26 : 0.10,
            fangPairs: 2,
            attachCorrectives: true
        }
    );

    const crownConfigs = [
        { name: 'crown_center', u: 0.34, theta: 0, len: 0.165, sweepX: 0, sweepZ: -0.11, rBase: 0.026, mat: matHorn },
        { name: 'crown_l', u: 0.30, theta: 34, len: 0.145, sweepX: 0.055, sweepZ: -0.105, rBase: 0.022, mat: matHorn },
        { name: 'crown_r', u: 0.30, theta: -34, len: 0.105, sweepX: -0.042, sweepZ: -0.078, rBase: 0.022, mat: matHorn }
    ];
    for (const cfg of crownConfigs) {
        const anchor = evalCreatureHeadPoint(headSpec, cfg.u, cfg.theta, -0.012 * S);
        const hLen = cfg.len * L.crestK;
        const tipRadius = cfg.name === 'crown_r' ? 0.010 * S : 0.004 * S;
        const hornGeo = makeTaperedTube(
            [[0, 0, 0], [cfg.sweepX * 0.45 * L.crestK, hLen * 0.56, cfg.sweepZ * 0.42 * L.crestK], [cfg.sweepX * L.crestK, hLen, cfg.sweepZ * L.crestK]],
            [cfg.rBase * L.crestK, cfg.rBase * 0.62 * L.crestK, tipRadius],
            6, 6
        );
        const horn = markNamedPart(makeMesh(`basilisk_${cfg.name}`, hornGeo, cfg.mat));
        horn.position.set(...anchor);
        headOffset.add(horn);
    }

    if (L.crestTier >= 1) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cheekPt = evalCreatureHeadPoint(headSpec, 0.26, sgn * 72, -0.010 * S);
            const frillLen = 0.135 * L.crestK;
            const frillGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * frillLen * 0.58, frillLen * 0.18, -frillLen * 0.44], [sgn * frillLen * 0.92, frillLen * 0.32, -frillLen * 0.95]],
                [0.021 * L.crestK, 0.012 * L.crestK, 0.004 * S],
                6, 6
            );
            const frill = makeMesh(`basilisk_cheek_horn_${side}`, frillGeo, matOsteoderm);
            frill.position.set(...cheekPt);
            headOffset.add(frill);
        }
    }

    if (L.crestTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.24, tEnd: 0.82, clearance: 0.012 * S, thickness: 0.014 * S, spanAngleDeg: 70, crestHeight: 0.016 * S
        });
        headOffset.add(markNamedPart(makeMesh('basilisk_brow_plate', chamfronGeo, matOsteoderm)));
    }

    if (L.crestTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const upperPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 50, -0.010 * S);
            const grandLen = 0.17 * L.crestK;
            const grandGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * grandLen * 0.42, grandLen * 0.55, -grandLen * 0.48], [sgn * grandLen * 0.68, grandLen * 0.92, -grandLen * 0.95]],
                [0.019 * L.crestK, 0.011 * L.crestK, 0.003 * S],
                6, 6
            );
            const grandHorn = makeMesh(`basilisk_alpha_horn_${side}`, grandGeo, matHorn);
            grandHorn.position.set(...upperPt);
            headOffset.add(grandHorn);
        }
    }

    const browOffset = L.crestTier >= 2 ? 0.048 * S : 0.016 * S;
    const browPt = evalCreatureHeadPoint(headSpec, 0.46, 0, browOffset);
    const browGemGeo = makeFaceted(makeRoundedBox(0.038 * S, 0.026 * S, 0.052 * S, 0.010 * S, 1, 2.3));
    const browGem = makeMesh('basilisk_brow_gem', browGemGeo, matVenom);
    browGem.position.set(browPt[0], browPt[1], browPt[2]);
    headOffset.add(browGem);

    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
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
        const totalDrop = (L.hipY + originY - 0.052 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScales, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.105 : 0.115) * S,
                rJoint: 0.072 * S,
                rEnd: 0.056 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.78), originY, zPos],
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

            const paw = makeSculptedPawOrHoof(`talon_${prefix}${side}`, 'reptile_talon', {
                primary: matScales, claw: matHorn, pad: matBelly
            }, { scale: S * 1.05 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (L.crestTier >= 2) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.82,
                    clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
                });
                const cuff = makeMesh(`basilisk_leg_guard_${prefix}${side}`, cuffGeo, matOsteoderm);
                leg.lowerAttachFrame.add(cuff);
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScales, {
        scale: S,
        style: 'terrestrial',
        name: 'basilisk_tail',
        zAttach: -L.halfL * 0.80,
        length: L.tailLen,
        droopY: -0.14 * S,
        rBase: 0.135 * S,
        rMid: 0.078 * S,
        rTip: 0.022 * S,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 26], y: [-38, 38] } });
    }

    if (L.crestTier >= 1) {
        const spadeGeo = makeFaceted(makeRoundedBox(0.028 * S, 0.095 * L.crestK, 0.18 * L.crestK, 0.008 * S, 1, 2.2, 0.35));
        const spade = markNamedPart(makeMesh('basilisk_tail_spade', spadeGeo, matOsteoderm));
        spade.position.set(0, 0.018 * S, -0.05 * S);
        tailRes.tipBone.add(spade);
    }

    if (L.crestTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const barbGeo = makeTaperedTube(
                [[0, 0, 0], [sgn * 0.048 * L.crestK, 0.022 * L.crestK, -0.055 * L.crestK], [sgn * 0.075 * L.crestK, 0.036 * L.crestK, -0.115 * L.crestK]],
                [0.016 * S, 0.009 * S, 0.003 * S],
                5, 6
            );
            const barb = makeMesh(`basilisk_tail_barb_${side}`, barbGeo, matHorn);
            barb.position.set(0, 0.012 * S, 0);
            tailRes.tipBone.add(barb);
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.024 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, evalCreatureHeadPoint(headSpec, 0.42, 0, 0.05 * S), [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = faceRes && faceRes.jawHost ? faceRes.jawHost : headOffset;
    const mouthPos = faceRes && faceRes.jawMouthAnchorLocal ? faceRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_basilisk_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_basilisk_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}