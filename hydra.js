// Asset: hydra | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Multi-headed serpentine kaiju hydra with hybrid-skinned necks, digitigrade talons, and modular crests.
export const meta = {
    id: 'hydra',
    name: 'Mythic Hydra',
    pack: 'mecha_kaiju',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'boss_creature'],
    sceneTags: ['hydra', 'dragon', 'kaiju', 'monster', 'mythology', 'quadruped', 'boss'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marsh_emerald', options: ['marsh_emerald', 'obsidian_abyss', 'volcanic_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.75, min: 1.50, max: 2.05, step: 0.05 },
        headCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 5, step: 2 },
        crestTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marsh Hydra', values: { colorway: 'marsh_emerald', accentColor: '', bodyLength: 1.75, headCount: 3, crestTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Hydra', values: { colorway: 'marsh_emerald', accentColor: '', bodyLength: 1.50, headCount: 3, crestTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Five-Head Hydra', values: { colorway: 'volcanic_crimson', accentColor: '#FF9E2C', bodyLength: 2.05, headCount: 5, crestTier: 3, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Venom-Glow Hydra', values: { colorway: 'obsidian_abyss', accentColor: '#00E5FF', bodyLength: 1.80, headCount: 3, crestTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Abyssal Five-Head Hydra', values: { colorway: 'obsidian_abyss', accentColor: '#FF3B6B', bodyLength: 1.85, headCount: 5, crestTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['obsidian_kaiju_behemoth', 'ancient_hydra_shrine', 'dragon_slayer_spear', 'venom_breath_vortex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedLimbCuff,
        makeSkinnedLimb, makeSkinnedTube, makeSculptedPawOrHoof,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeRoundedBox,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marsh_emerald', 'obsidian_abyss', 'volcanic_crimson'], 'marsh_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.50, 2.05, 1.75);
    const headCount = clampInt(options.headCount, 3, 5, 3) >= 4 ? 5 : 3;
    const crestTier = clampInt(options.crestTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, headCount, crestTier, nightMode, scale: S });

    const PALETTES = {
        marsh_emerald: {
            scales: '#2A5C45', belly: '#C7B98B', horn: '#DDD2B4',
            frill: '#3D8C6A', armor: '#9C7A3C', glow: '#4DF2A6', iris: '#FFB300'
        },
        obsidian_abyss: {
            scales: '#262B38', belly: '#6E778C', horn: '#B8C2D1',
            frill: '#463A73', armor: '#6E7685', glow: '#00E5FF', iris: '#00E5FF'
        },
        volcanic_crimson: {
            scales: '#6E2326', belly: '#C48A5A', horn: '#E0C8A4',
            frill: '#A8322D', armor: '#B57F38', glow: '#FF9E2C', iris: '#FFE066'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.marsh_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.36 * S,
        chestRy: 0.38 * S,
        hipY: 0.90 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        saddleZ: -0.02 * S,
        headLen: 0.44 * S,
        neckH: 0.78 * S,
        neckFwd: 0.44 * S,
        tailLen: 1.32 * S,
        headCount,
        crestTier
    });

    const matScales = makeMat('mat_hydra_scales', 'organic_skin', {
        color: pal.scales, roughness: 0.48, metalness: 0.04, microKind: 'scales', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_hydra_belly', 'secondary_trim', {
        color: pal.belly, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matHorn = makeMat('mat_hydra_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.82, metalness: 0.02, microKind: 'horn_bone'
    });
    const matFrill = makeMat('mat_hydra_frill', 'cloth_accent', {
        color: pal.frill, roughness: 0.44, metalness: 0.04
    });
    const matArmor = makeMat('mat_hydra_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_hydra_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marsh_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hydra_scales) matByName.mat_hydra_scales.color.set(p.scales);
        if (matByName.mat_hydra_belly) matByName.mat_hydra_belly.color.set(p.belly);
        if (matByName.mat_hydra_horn) matByName.mat_hydra_horn.color.set(p.horn);
        if (matByName.mat_hydra_frill) matByName.mat_hydra_frill.color.set(p.frill);
        if (matByName.mat_hydra_armor) matByName.mat_hydra_armor.color.set(p.armor);
        if (matByName.mat_hydra_glow) {
            matByName.mat_hydra_glow.color.set(g);
            setDayEmissive(matByName.mat_hydra_glow, g, 0.25);
            setNightEmissive(matByName.mat_hydra_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.92, 0.05 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.14, bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.18, ribFluting: 0.06, flankTuck: 0.10, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('hydra_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matScales));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, scaleX: 0.85, scaleY: 1.05, scaleZ: 1.18, amp: 0.05, seed: side === 'l' ? 11 : 23 });
        const shMesh = makeMesh(`hydra_scapula_${side}`, shGeo, matScales);
        shMesh.position.set(sgn * (sFront.rx * 0.72), sFront.cy - 0.02 * S, L.frontZ + 0.03 * S);
        bodyPivot.add(shMesh);
        shGeo.dispose();

        const haGeo = makeSmoothBlob(0.19 * S, { wSeg: 10, hSeg: 8, scaleX: 0.82, scaleY: 1.08, scaleZ: 1.24, amp: 0.05, seed: side === 'l' ? 37 : 49 });
        const haMesh = makeMesh(`hydra_haunch_${side}`, haGeo, matScales);
        haMesh.position.set(sgn * (sRear.rx * 0.70), sRear.cy - 0.03 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haMesh);
        haGeo.dispose();
    }

    for (let i = 0; i < 6; i++) {
        const zScute = -L.halfL * 0.68 + (i / 5) * (L.halfL * 1.36);
        const sl = torsoSpec.evalAtZ(zScute);
        const fr = torsoSpec.evalSurfaceFrameAt(zScute, Math.PI, 0.004 * S);
        const scGeo = makeCurvedPatch(sl.rx * 1.24, L.len * 0.14, 0.018 * S, 1.35 / Math.max(0.25, sl.rx), 0.25, { segX: 6, segY: 3, oval: 0.65 });
        const scMesh = makeMesh(`hydra_belly_scute_${i}`, scGeo, matBelly);
        scMesh.position.set(...fr.pos);
        scMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(scMesh);
        scGeo.dispose();
    }

    const addHornPair = (host, headSpecLocal, prefix, scaleMul) => {
        const hS = S * scaleMul;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const p0 = evalCreatureHeadPoint(headSpecLocal, 0.24, sgn * 44, -0.012 * hS);
            const pts = [
                [p0[0], p0[1], p0[2]],
                [p0[0] + sgn * 0.055 * hS, p0[1] + 0.075 * hS, p0[2] - 0.11 * hS],
                [p0[0] + sgn * 0.088 * hS, p0[1] + 0.155 * hS, p0[2] - 0.23 * hS],
                [p0[0] + sgn * 0.072 * hS, p0[1] + 0.205 * hS, p0[2] - 0.30 * hS]
            ];
            const hGeo = makeTaperedTube(pts, [0.028 * hS, 0.021 * hS, 0.012 * hS, 0.003 * hS], 8, 7, { capEnds: true });
            host.add(makeMesh(`${prefix}_horn_${side}`, hGeo, matHorn));
            hGeo.dispose();

            if (crestTier >= 2) {
                const f0 = evalCreatureHeadPoint(headSpecLocal, 0.32, sgn * 84, -0.008 * hS);
                const frillPts = [
                    [f0[0], f0[1], f0[2]],
                    [f0[0] + sgn * 0.085 * hS, f0[1] + 0.028 * hS, f0[2] - 0.095 * hS],
                    [f0[0] + sgn * 0.125 * hS, f0[1] - 0.010 * hS, f0[2] - 0.175 * hS]
                ];
                const fGeo = makeTaperedTube(frillPts, [0.026 * hS, 0.034 * hS, 0.008 * hS], 6, 6, { profile: 'ribbon', aspect: 1.8, normalHint: [0, 1, 0], capEnds: true });
                host.add(makeMesh(`${prefix}_frill_${side}`, fGeo, matFrill));
                fGeo.dispose();
            }
        }
    };

    const addHeadCluster = (tag, headHost, headPivotNode, headScale, hasJaw) => {
        const hLen = L.headLen * headScale;
        const hSpec = {
            headProfile: 'draconic',
            headLen: hLen,
            craniumW: 0.24 * S * headScale,
            craniumH: 0.21 * S * headScale,
            snoutW: 0.145 * S * headScale,
            snoutH: 0.125 * S * headScale,
            snoutDrop: 0.028 * S * headScale,
            browRidge: 0.14,
            orbitIndent: 0.14,
            cheekboneFlare: 0.14
        };
        const hMesh = markNamedPart(makeMesh(`hydra_head_${tag}`, makeCreatureHeadLoft(hSpec), matScales));
        headHost.add(hMesh);
        const faceRes = buildCreatureFacialFeatures(hSpec, hMesh, headPivotNode, {
            skin: matScales, primary: matScales, trim: matBelly, horn: matHorn, teeth: matHorn, trimDark: matFrill
        }, {
            faceHost: headHost,
            archetypeRole: 'draconic',
            irisColor: pal.iris,
            pupilShape: 'slit',
            browFierceness: 0.72,
            jawOpenRatio: hasJaw ? 0.26 : 0.18,
            hasArticulatedJaw: hasJaw,
            fangPairs: 2
        });

        if (crestTier >= 1) {
            addHornPair(headHost, hSpec, `hydra_${tag}`, headScale);
        }
        if (crestTier >= 3) {
            const chamGeo = makeConformedHeadArmor(hSpec, { tStart: 0.18, tEnd: 0.76, clearance: 0.012 * S * headScale, thickness: 0.014 * S * headScale, spanAngleDeg: 70, crestHeight: 0.018 * S * headScale });
            headHost.add(makeMesh(`hydra_chamfron_${tag}`, chamGeo, matArmor));
            chamGeo.dispose();
        }

        const gemGeo = makeSmoothBlob(0.022 * S * headScale, { wSeg: 8, hSeg: 6, scaleX: 0.78, scaleY: 0.65, scaleZ: 1.35 });
        const gemPt = evalCreatureHeadPoint(hSpec, 0.36, 0, (crestTier >= 3 ? 0.036 : 0.010) * S * headScale);
        const gemMesh = makeMesh(`hydra_brow_core_${tag}`, gemGeo, matGlow);
        gemMesh.position.set(...gemPt);
        headHost.add(gemMesh);
        gemGeo.dispose();

        return { headSpec: hSpec, faceRes };
    };

    const centerHeadSpecRef = { craniumW: 0.24 * S, craniumH: 0.21 * S };
    const neckC = buildCreatureNeck(torsoSpec, bodyPivot, matScales, {
        scale: S, name: 'hydra_neck_c', pivotName: 'neck_pivot', bonePrefix: 'neck',
        zNeck: L.halfL * 0.80, neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.185 * S, rMid: 0.135 * S, rTip: 0.102 * S,
        craniumW: centerHeadSpecRef.craniumW, craniumH: centerHeadSpecRef.craniumH, boneCount: 3
    });

    const headPivotC = markNamedPart(makeBonePivot('head_pivot', neckC.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffsetC = makeBoneOffset(headPivotC, 'head_c_offset', [0.22, 0, 0], [0, 0, 0], { isPreview: false });
    const centerHeadRes = addHeadCluster('c', headOffsetC, headPivotC, 1.0, true);

    if (crestTier >= 1) {
        for (let i = 0; i < 4; i++) {
            const u = 0.22 + i * 0.19;
            const info = neckC.evalNeckAt(u, 0.004 * S);
            const spH = (0.11 - i * 0.012) * S;
            const spGeo = makeLatheProfile([[0, 0], [0.028 * S, 0.01 * S], [0.018 * S, spH * 0.55], [0, spH]], 6, [0.55, 1, 1.25]);
            const spMesh = makeMesh(`hydra_neck_c_spine_${i}`, spGeo, matHorn);
            spMesh.position.set(...info.localPos);
            spMesh.rotation.set(-0.55 + (rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.05);
            info.bone.add(spMesh);
            spGeo.dispose();
        }
    }
    if (crestTier >= 2) {
        for (let i = 0; i < 4; i++) {
            const u = 0.20 + i * 0.18;
            const vInfo = neckC.evalNeckSurfaceAt(u, Math.PI, 0.005 * S);
            const plateGeo = makeRoundedBox(vInfo.radius * 1.35, 0.085 * S, 0.022 * S, 0.008 * S, 1, 2.3);
            const plateMesh = makeMesh(`hydra_throat_scute_${i}`, plateGeo, matBelly);
            plateMesh.position.set(...vInfo.localPos);
            plateMesh.rotation.set(vInfo.rotX, 0, 0);
            vInfo.bone.add(plateMesh);
            plateGeo.dispose();
        }
        const colInfo = neckC.evalNeckAt(0.14, 0);
        const colGeo = new THREE.TorusGeometry(colInfo.radius * 1.12, 0.028 * S, 8, 16);
        const colMesh = makeMesh('hydra_bronze_collar', colGeo, matArmor);
        colMesh.position.set(colInfo.localPos[0], colInfo.localPos[1] - colInfo.radius * 0.95, colInfo.localPos[2]);
        colMesh.rotation.set(Math.PI * 0.36, 0, 0);
        colInfo.bone.add(colMesh);
        colGeo.dispose();
    }

    const sideHeadHosts = {};
    const sideConfigs = [
        { tag: 'l1', sgn: 1, zFrac: 0.72, angRad: 0.54, tipX: 0.44 * S, tipY: L.neckH * 0.84, tipZ: L.neckFwd * 1.04, yaw: 0.34, pitch: 0.24, hScale: 0.88, bCount: 3 },
        { tag: 'r1', sgn: -1, zFrac: 0.72, angRad: -0.54, tipX: -0.44 * S, tipY: L.neckH * 0.84, tipZ: L.neckFwd * 1.04, yaw: -0.34, pitch: 0.24, hScale: 0.88, bCount: 3 }
    ];
    if (headCount >= 5) {
        sideConfigs.push(
            { tag: 'l2', sgn: 1, zFrac: 0.58, angRad: 0.94, tipX: 0.80 * S, tipY: L.neckH * 0.62, tipZ: L.neckFwd * 0.90, yaw: 0.62, pitch: 0.28, hScale: 0.78, bCount: 2 },
            { tag: 'r2', sgn: -1, zFrac: 0.58, angRad: -0.94, tipX: -0.80 * S, tipY: L.neckH * 0.62, tipZ: L.neckFwd * 0.90, yaw: -0.62, pitch: 0.28, hScale: 0.78, bCount: 2 }
        );
    }

    for (const cfg of sideConfigs) {
        const rootPt = torsoSpec.evalSurfaceAt(L.halfL * cfg.zFrac, cfg.angRad, -0.045 * S);
        const sNeckPivot = markNamedPart(makeBonePivot(`neck_${cfg.tag}_pivot`, bodyPivot, rootPt, {
            role: 'neck_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 30], y: [-35, 35], z: [-22, 22] }
        }));
        const curvePts = [
            [0, 0, 0],
            [cfg.tipX * 0.42, cfg.tipY * 0.36, cfg.tipZ * 0.44],
            [cfg.tipX * 0.84, cfg.tipY * 0.78, cfg.tipZ * 0.74],
            [cfg.tipX, cfg.tipY, cfg.tipZ]
        ];
        const rBaseSide = 0.145 * S * cfg.hScale;
        const rTipSide = 0.088 * S * cfg.hScale;
        const sNeckRig = makeSkinnedTube(`hydra_neck_${cfg.tag}`, curvePts, [rBaseSide, rBaseSide * 0.84, rBaseSide * 0.68, rTipSide], matScales, {
            boneCount: cfg.bCount, bonePrefix: `neck_${cfg.tag}`, parent: sNeckPivot, pinRoot: true, tubularSeg: 14, radialSeg: 10
        });
        for (let bi = 1; bi < sNeckRig.bones.length; bi++) {
            registerJoint(sNeckRig.bones[bi], {
                role: 'neck_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-22, 26], y: [-28, 28], z: [-18, 18] }
            });
        }
        const sHeadPivot = markNamedPart(makeBonePivot(`head_${cfg.tag}_pivot`, sNeckRig.tipBone, [0, 0, 0], {
            role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-28, 32], y: [-40, 40], z: [-20, 20] }
        }));
        const sHeadOffset = makeBoneOffset(sHeadPivot, `head_${cfg.tag}_offset`, [cfg.pitch, cfg.yaw, -cfg.sgn * 0.08], [0, 0, 0], { isPreview: false });
        addHeadCluster(cfg.tag, sHeadOffset, sHeadPivot, cfg.hScale, false);
        sideHeadHosts[cfg.tag] = { offset: sHeadOffset, hLen: L.headLen * cfg.hScale };
    }

    if (crestTier >= 1) {
        const spineZs = [-0.66, -0.48, -0.32, 0.24, 0.42, 0.56];
        for (let i = 0; i < spineZs.length; i++) {
            const zSp = L.halfL * spineZs[i];
            if (Math.abs(zSp - L.saddleZ) <= 0.16 * S) continue;
            const topPt = torsoSpec.evalSurfaceAt(zSp, 0, -0.015 * S);
            const spH = (0.14 + (i % 2) * 0.035) * S;
            const spGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.015 * S], [0.022 * S, spH * 0.55], [0, spH]], 6, [0.52, 1, 1.35]);
            const spMesh = makeMesh(`hydra_dorsal_spine_${i}`, spGeo, matHorn);
            spMesh.position.set(...topPt);
            spMesh.rotation.set(-0.34 + (rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.06);
            bodyPivot.add(spMesh);
            spGeo.dispose();

            if (crestTier >= 3 && i % 2 === 0) {
                for (const side of ['l', 'r']) {
                    const sgn = side === 'l' ? 1 : -1;
                    const sacPt = torsoSpec.evalSurfaceAt(zSp, sgn * 0.42, -0.008 * S);
                    const sacGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, scaleX: 0.75, scaleY: 0.85, scaleZ: 1.45 });
                    const sacMesh = makeMesh(`hydra_venom_sac_${i}_${side}`, sacGeo, matGlow);
                    sacMesh.position.set(...sacPt);
                    bodyPivot.add(sacMesh);
                    sacGeo.dispose();
                }
            }
        }
    }

    const shacklePt = torsoSpec.evalSurfaceAt(L.frontZ + 0.06 * S, 0.98, -0.012 * S);
    const shackleGeo = makeRoundedBox(0.065 * S, 0.11 * S, 0.085 * S, 0.014 * S, 1, 2.4);
    const shackleMesh = makeMesh('hydra_broken_shackle_l', shackleGeo, matArmor);
    shackleMesh.position.set(...shacklePt);
    shackleMesh.rotation.set(0.18, 0.25, -0.42);
    bodyPivot.add(shackleMesh);
    shackleGeo.dispose();

    for (let li = 0; li < 3; li++) {
        const linkGeo = new THREE.TorusGeometry(0.032 * S, 0.010 * S, 6, 12);
        const linkMesh = makeMesh(`hydra_shackle_chain_${li}`, linkGeo, matArmor);
        linkMesh.position.set(shacklePt[0] + (0.045 + li * 0.012) * S, shacklePt[1] - (0.075 + li * 0.048) * S, shacklePt[2] - li * 0.014 * S);
        linkMesh.rotation.set(0.12, li % 2 === 0 ? 0.3 : 1.75, -0.18);
        bodyPivot.add(linkMesh);
        linkGeo.dispose();
    }

    const trophyPt = torsoSpec.evalSurfaceAt(L.frontZ - 0.04 * S, -0.88, -0.014 * S);
    const trophyGeo = makeLatheProfile([[0, 0], [0.034 * S, 0.01 * S], [0.022 * S, 0.10 * S], [0, 0.17 * S]], 6, [0.85, 1, 1.1]);
    const trophyMesh = makeMesh('hydra_scar_spur_r', trophyGeo, matHorn);
    trophyMesh.position.set(...trophyPt);
    trophyMesh.rotation.set(-0.32, 0.12, 1.18);
    bodyPivot.add(trophyMesh);
    trophyGeo.dispose();

    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? 2 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.068 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScales, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: 0.125 * S,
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'reptile_talon', {
                primary: matScales, claw: matHorn, pad: matBelly
            }, { scale: S * 1.15 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (crestTier >= 2) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.74,
                    clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                const cuffMesh = makeMesh(`hydra_greave_${prefix}${side}`, cuffGeo, matArmor);
                leg.lowerAttachFrame.add(cuffMesh);
                cuffGeo.dispose();
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScales, {
        scale: S, style: 'terrestrial', name: 'hydra_tail',
        length: L.tailLen, droopY: -0.20 * S,
        rBase: 0.165 * S, rMid: 0.105 * S, rTip: 0.032 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    for (let bi = 0; bi < tailRes.bones.length; bi++) {
        const tb = tailRes.bones[bi];
        registerJoint(tb, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-22, 26], y: [-38, 38] }
        });
        if (crestTier >= 1) {
            const tSpGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.01 * S], [0.015 * S, 0.06 * S], [0, 0.105 * S]], 6, [0.5, 1, 1.3]);
            const tSp = makeMesh(`hydra_tail_spine_${bi}`, tSpGeo, matHorn);
            tSp.position.set(0, (0.095 - bi * 0.022) * S, -0.06 * S);
            tSp.rotation.set(-0.48, 0, 0);
            tb.add(tSp);
            tSpGeo.dispose();
        }
    }

    if (crestTier >= 3) {
        const clubGeo = makeSmoothBlob(0.072 * S, { wSeg: 10, hSeg: 8, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.55, amp: 0.08, seed: 91 });
        const clubMesh = makeMesh('hydra_tail_club', clubGeo, matHorn);
        clubMesh.position.set(0, 0, -0.05 * S);
        tailRes.tipBone.add(clubMesh);
        clubGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const thGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.01 * S], [0, 0.12 * S]], 6);
            const thMesh = makeMesh(`hydra_tail_spike_${side}`, thGeo, matHorn);
            thMesh.position.set(sgn * 0.048 * S, 0.01 * S, -0.04 * S);
            thMesh.rotation.set(-0.35, 0, -sgn * 1.15);
            tailRes.tipBone.add(thMesh);
            thGeo.dispose();
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.026 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffsetC, [0, 0.15 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const jawMount = (centerHeadRes.faceRes && centerHeadRes.faceRes.jawHost) ? centerHeadRes.faceRes.jawHost : headOffsetC;
    addSocket('mouth_fx', jawMount, [0, 0.01 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    if (sideHeadHosts.l1) {
        addSocket('mouth_fx_l', sideHeadHosts.l1.offset, [0, -0.04 * S, sideHeadHosts.l1.hLen * 0.82], [0, 0, 0], { accepts: ['vfx_breath'] });
    }
    if (sideHeadHosts.r1) {
        addSocket('mouth_fx_r', sideHeadHosts.r1.offset, [0, -0.04 * S, sideHeadHosts.r1.hLen * 0.82], [0, 0, 0], { accepts: ['vfx_breath'] });
    }

    addAutoCollider(torsoMesh, { name: 'col_hydra_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffsetC, { name: 'col_hydra_head_c', type: 'box', parentNode: headPivotC, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.068 * S).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((rearLegLen * 0.22).toFixed(4))
        }
    });
}