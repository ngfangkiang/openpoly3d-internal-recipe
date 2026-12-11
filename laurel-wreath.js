// Asset: laurel_wreath | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Greco-Roman Imperial Laurel Wreath with host-clearance elliptical branches, 2-tier sculpted foliage, rear medallion clasp & skinned silk ribbons.
export const meta = {
    id: 'laurel_wreath',
    name: 'Imperial Laurel Wreath',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y', hairOcclusion: 'none' },
    affordances: ['equippable_head', 'ceremonial_crown', 'sway_ribbons'],
    sceneTags: ['laurel', 'wreath', 'crown', 'hat', 'wearable', 'greco_roman', 'olympic'],
    region: ['mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olympic_gold', options: ['olympic_gold', 'emerald_bay', 'marble_ivory'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.05, min: 0.95, max: 1.25, step: 0.05 },
        leafPairs: { type: 'number', group: 'structure', default: 10, min: 6, max: 12, step: 2 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olympic Gold', values: { colorway: 'olympic_gold', fitClearance: 1.05, leafPairs: 10, hasRibbon: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Simple Bay', values: { colorway: 'emerald_bay', fitClearance: 0.95, leafPairs: 6, hasRibbon: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Grand', values: { colorway: 'olympic_gold', fitClearance: 1.2, leafPairs: 12, hasRibbon: true, openAmount: 0.5, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Oracle Glow', values: { colorway: 'marble_ivory', fitClearance: 1.05, leafPairs: 10, hasRibbon: true, openAmount: 0.75, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Coronet', values: { colorway: 'emerald_bay', fitClearance: 1.15, leafPairs: 8, hasRibbon: false, openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_wings', 'marble_ionic_column', 'olympic_bronze_torch', 'roman_centurion_helm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFeatherGeo, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olympic_gold', 'emerald_bay', 'marble_ivory'], 'olympic_gold');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.25, 1.05);
    const leafPairs = clampInt(options.leafPairs, 6, 12, 10);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, leafPairs, hasRibbon, openAmount, nightMode, scale: S });

    const PALETTES = {
        olympic_gold: { leaf: '#D8A842', leafTip: '#F0C96A', stem: '#7A5428', hardware: '#D4A24C', ribbon: '#B83242', berry: '#FF9E2C', leafRough: 0.28, leafMetal: 0.56 },
        emerald_bay: { leaf: '#3B7D48', leafTip: '#56A846', stem: '#6E4726', hardware: '#D4A24C', ribbon: '#C93B4B', berry: '#E8B84B', leafRough: 0.50, leafMetal: 0.06 },
        marble_ivory: { leaf: '#EDE5D6', leafTip: '#FFF6E5', stem: '#8C7A65', hardware: '#D4A24C', ribbon: '#2F6FD6', berry: '#00E5FF', leafRough: 0.46, leafMetal: 0.08 }
    };
    const pal = PALETTES[colorway] || PALETTES.olympic_gold;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        rx: Math.max(0.165, (clr.innerRx || 0.165) + 0.012) * S,
        rz: Math.max(0.175, (clr.innerRz || 0.175) + 0.012) * S,
        rearY: 0.016 * S,
        frontY: 0.064 * S,
        rBranch: 0.0085 * S,
        rBerry: 0.0095 * S,
        rMedallion: 0.026 * S,
        rRing: 0.013 * S,
        rAglet: 0.0065 * S,
        leafLen: 0.064 * S,
        leafW: 0.028 * S,
        leafThick: 0.0055 * S,
        ribbonLen: 0.22 * S,
        openRad: openAmount * 0.22,
        leafPairs,
        hasRibbon
    });

    const matLeaf = makeMat('mat_laurel_leaf', 'primary_surface', {
        color: pal.leaf, roughness: pal.leafRough, metalness: pal.leafMetal, hdrMetalness: pal.leafMetal > 0.3 ? 0.88 : 0.12
    });
    const matLeafTip = makeMat('mat_laurel_leaf_tip', 'secondary_trim', {
        color: pal.leafTip, roughness: pal.leafRough + 0.06, metalness: pal.leafMetal * 0.85
    });
    const matStem = makeMat('mat_branch_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.76, metalness: 0.04, microKind: 'bark'
    });
    const matHardware = makeMat('mat_hardware_gold', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRibbon = makeMat('mat_ribbon_cloth', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBerry = makeMat('mat_berry_gem', 'emissive_core', {
        color: pal.berry, roughness: 0.12, metalness: 0.12,
        emissive: pal.berry, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: pal.berry, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.berry, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_wreath_medallion_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: '#6E4726',
            primaryColor: pal.hardware,
            accentColor: '#FFF6E5',
            transparentBg: true
        });
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.32, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olympic_gold;
        if (matByName.mat_laurel_leaf) {
            matByName.mat_laurel_leaf.color.set(p.leaf);
            setBasePbr(matByName.mat_laurel_leaf, { roughness: p.leafRough, metalness: p.leafMetal, hdrMetalness: p.leafMetal > 0.3 ? 0.88 : 0.12 });
        }
        if (matByName.mat_laurel_leaf_tip) {
            matByName.mat_laurel_leaf_tip.color.set(p.leafTip);
            setBasePbr(matByName.mat_laurel_leaf_tip, { roughness: p.leafRough + 0.06, metalness: p.leafMetal * 0.85 });
        }
        if (matByName.mat_branch_stem) matByName.mat_branch_stem.color.set(p.stem);
        if (matByName.mat_hardware_gold) matByName.mat_hardware_gold.color.set(p.hardware);
        if (matByName.mat_ribbon_cloth) matByName.mat_ribbon_cloth.color.set(p.ribbon);
        if (matByName.mat_berry_gem) {
            matByName.mat_berry_gem.color.set(p.berry);
            setDayEmissive(matByName.mat_berry_gem, p.berry, 0.12);
            setNightEmissive(matByName.mat_berry_gem, p.berry, 1.35);
        }
    });

    const evalBranchLocal = (sgn, t) => {
        const ang = Math.PI - t * (Math.PI - 0.16);
        const smoothT = t * t * (3 - 2 * t);
        return [
            sgn * L.rx * Math.sin(ang),
            (L.frontY - L.rearY) * smoothT,
            L.rz + L.rz * Math.cos(ang)
        ];
    };

    const evalBranchTangent = (sgn, t) => {
        const dt = 0.01;
        const p0 = evalBranchLocal(sgn, Math.max(0, t - dt));
        const p1 = evalBranchLocal(sgn, Math.min(1, t + dt));
        const dx = p1[0] - p0[0];
        const dy = p1[1] - p0[1];
        const dz = p1[2] - p0[2];
        const len = Math.hypot(dx, dy, dz) || 1;
        return [dx / len, dy / len, dz / len];
    };

    const rearClaspPos = [0, L.rearY, -L.rz];

    const claspBase = markNamedPart(makeMesh('rear_clasp_body', makeRoundedBox(0.056 * S, 0.036 * S, 0.028 * S, 0.008 * S, 2, 2.4), matHardware));
    claspBase.position.set(rearClaspPos[0], rearClaspPos[1], rearClaspPos[2]);
    animGroup.add(claspBase);

    const medallionGeo = makeLatheProfile([
        [0, 0],
        [L.rMedallion * 0.92, 0],
        [L.rMedallion, 0.004 * S],
        [L.rMedallion * 0.94, 0.011 * S],
        [L.rMedallion * 0.78, 0.013 * S],
        [0, 0.013 * S]
    ], 16);
    const rearMedallion = markNamedPart(makeMesh('rear_clasp_medallion', medallionGeo, matHardware));
    rearMedallion.rotation.x = -Math.PI * 0.5;
    rearMedallion.position.set(0, L.rearY, -L.rz - 0.010 * S);
    animGroup.add(rearMedallion);

    mountSurfaceDecal('rear_medallion_emblem', rearMedallion, matCrestDecal, [L.rMedallion * 1.65, L.rMedallion * 1.65], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.rearY + 0.018 * S, -L.rz - 0.006 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const claspGem = makeMesh('rear_clasp_gem', makeSmoothBlob(0.0105 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.75, seed: 11 }), matBerry, false);
    corePivot.add(claspGem);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const branchPivot = markNamedPart(mountPivotAtLocal(`branch_${side}_pivot`, animGroup, rearClaspPos, {
            role: 'wreath_branch', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: side === 'l' ? [-8, 18] : [-18, 8] }
        }));
        const branchHost = makeOffsetGroup(branchPivot, `branch_${side}_offset`, { rot: [0, sgn * L.openRad, 0] });

        const stemPts = [];
        const stemRadii = [];
        const segCount = 16;
        for (let k = 0; k <= segCount; k++) {
            const t = k / segCount;
            stemPts.push(evalBranchLocal(sgn, t));
            stemRadii.push(L.rBranch * (1.15 - 0.55 * t));
        }
        const stemMesh = markNamedPart(makeMesh(`wreath_stem_${side}`, makeTaperedTube(stemPts, stemRadii, 18, 8, { capEnds: true }), matStem));
        branchHost.add(stemMesh);

        const collarGeo = makeLatheProfile([
            [0, -0.008 * S], [L.rRing, -0.008 * S], [L.rRing * 1.12, 0], [L.rRing, 0.008 * S], [0, 0.008 * S]
        ], 12);
        const collarMesh = makeMesh(`branch_collar_${side}`, collarGeo, matHardware);
        const pCollar = evalBranchLocal(sgn, 0.05);
        collarMesh.position.set(pCollar[0], pCollar[1], pCollar[2]);
        collarMesh.rotation.z = sgn * Math.PI * 0.45;
        branchHost.add(collarMesh);

        for (let i = 0; i < L.leafPairs; i++) {
            const t = 0.08 + (i / Math.max(1, L.leafPairs - 1)) * 0.86;
            const pos = evalBranchLocal(sgn, t);
            const tan = evalBranchTangent(sgn, t);
            const yaw = Math.atan2(tan[0], tan[2]);
            const pitch = -Math.atan2(tan[1], Math.hypot(tan[0], tan[2]));
            const sizeMul = 0.86 + 0.24 * Math.sin(t * Math.PI);

            const outerGeo = makeFeatherGeo(L.leafLen * sizeMul, L.leafW * sizeMul, L.leafThick, {
                segL: 5, ringPts: 6, droop: 0.006 * S, curveX: sgn * 0.004 * S, side, asymmetry: 0.06, tipSharpness: 0.85, style: 'avian_organic'
            });
            const outerLeaf = makeMesh(`leaf_outer_${side}_${i + 1}`, outerGeo, matLeaf);
            outerLeaf.position.set(pos[0] - tan[0] * 0.007 * S, pos[1] - tan[1] * 0.007 * S, pos[2] - tan[2] * 0.007 * S);
            outerLeaf.rotation.order = 'YXZ';
            outerLeaf.rotation.set(pitch - 0.14 + (rand() - 0.5) * 0.06, yaw + sgn * 0.34 + (rand() - 0.5) * 0.06, sgn * 0.42);
            branchHost.add(outerLeaf);

            const innerGeo = makeFeatherGeo(L.leafLen * 0.86 * sizeMul, L.leafW * 0.88 * sizeMul, L.leafThick, {
                segL: 5, ringPts: 6, droop: 0.004 * S, curveX: -sgn * 0.003 * S, side: side === 'l' ? 'r' : 'l', asymmetry: 0.05, tipSharpness: 0.88, style: 'avian_organic'
            });
            const innerLeaf = makeMesh(`leaf_inner_${side}_${i + 1}`, innerGeo, matLeafTip);
            innerLeaf.position.set(pos[0] - tan[0] * 0.005 * S, pos[1] + 0.004 * S, pos[2] - tan[2] * 0.005 * S);
            innerLeaf.rotation.order = 'YXZ';
            innerLeaf.rotation.set(pitch - 0.34 + (rand() - 0.5) * 0.06, yaw - sgn * 0.22 + (rand() - 0.5) * 0.06, -sgn * 0.36);
            branchHost.add(innerLeaf);

            if (i % 2 === 1) {
                const berryMesh = makeMesh(`laurel_berry_${side}_${i + 1}`, makeSmoothBlob(L.rBerry, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 20 + i * 7 + (sgn > 0 ? 1 : 2) }), matBerry);
                berryMesh.position.set(pos[0] + sgn * 0.009 * S, pos[1] + 0.011 * S, pos[2] + 0.005 * S);
                branchHost.add(berryMesh);
            }
        }

        const tipPos = evalBranchLocal(sgn, 0.99);
        const tipTan = evalBranchTangent(sgn, 0.99);
        const tipYaw = Math.atan2(tipTan[0], tipTan[2]);
        const tipPitch = -Math.atan2(tipTan[1], Math.hypot(tipTan[0], tipTan[2]));
        const tipLeafGeo = makeFeatherGeo(L.leafLen * 0.92, L.leafW * 0.82, L.leafThick, {
            segL: 5, ringPts: 6, droop: 0.003 * S, curveX: -sgn * 0.006 * S, side, asymmetry: 0.04, tipSharpness: 0.9, style: 'avian_organic'
        });
        const tipLeaf = markNamedPart(makeMesh(`leaf_crown_tip_${side}`, tipLeafGeo, matLeafTip));
        tipLeaf.position.set(tipPos[0] - tipTan[0] * 0.008 * S, tipPos[1] - tipTan[1] * 0.008 * S, tipPos[2] - tipTan[2] * 0.008 * S);
        tipLeaf.rotation.order = 'YXZ';
        tipLeaf.rotation.set(tipPitch - 0.18, tipYaw - sgn * 0.12, sgn * 0.18);
        branchHost.add(tipLeaf);

        if (side === 'l') {
            const asymPos = evalBranchLocal(1, 0.78);
            const sprigGeo = makeSmoothBlob(L.rBerry * 0.92, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 91 });
            const asymBerryA = makeMesh('temple_sprig_berry_a', sprigGeo, matBerry);
            asymBerryA.position.set(asymPos[0] + 0.016 * S, asymPos[1] + 0.016 * S, asymPos[2] + 0.008 * S);
            const asymBerryB = makeMesh('temple_sprig_berry_b', makeSmoothBlob(L.rBerry * 0.78, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 93 }), matHardware);
            asymBerryB.position.set(asymPos[0] + 0.011 * S, asymPos[1] + 0.024 * S, asymPos[2] + 0.002 * S);
            branchHost.add(asymBerryA, asymBerryB);
        }
    }

    if (L.hasRibbon) {
        const agletGeo = makeLatheProfile([
            [0, 0],
            [L.rAglet * 1.15, 0],
            [L.rAglet * 1.3, -0.012 * S],
            [L.rAglet * 0.55, -0.028 * S],
            [0, -0.032 * S]
        ], 10);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ribPivot = markNamedPart(mountPivotAtLocal(`ribbon_${side}_pivot`, animGroup, [sgn * 0.016 * S, L.rearY - 0.006 * S, -L.rz - 0.008 * S], {
                role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-15, 55], z: [-25, 25] }
            }));
            const ribHost = makeOffsetGroup(ribPivot, `ribbon_${side}_offset`, { rot: [openAmount * 0.28, 0, sgn * (0.08 + openAmount * 0.14)] });
            const ribPts = [
                [0, 0.006 * S, 0],
                [sgn * 0.018 * S, -L.ribbonLen * 0.34, -0.016 * S],
                [sgn * 0.034 * S, -L.ribbonLen * 0.68, -0.008 * S],
                [sgn * 0.026 * S, -L.ribbonLen, -0.022 * S]
            ];
            const ribRig = makeSkinnedTube(`silk_ribbon_${side}`, ribPts, [0.015 * S, 0.017 * S, 0.019 * S, 0.016 * S], matRibbon, {
                boneCount: 3, bonePrefix: `ribbon_${side}`, parent: ribHost, pinRoot: true,
                profile: 'ribbon', aspect: 0.22, normalHint: [0, 0, -1], tubularSeg: 16, radialSeg: 8
            });
            const agletMesh = makeMesh(`ribbon_aglet_${side}`, agletGeo, matHardware);
            agletMesh.position.set(ribRig.tipLocalPos[0], ribRig.tipLocalPos[1] + 0.006 * S, ribRig.tipLocalPos[2]);
            ribRig.tipBone.add(agletMesh);
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'hat', hairOcclusion: 'none' });
    addSocket('vfx_halo', animGroup, [0, L.frontY + 0.05 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_laurel_wreath', type: 'box', layer: 'equipment', pad: 0.008 * S });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}