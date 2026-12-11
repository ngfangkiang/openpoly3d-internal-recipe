// Asset: carved_bone_hair_comb | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Heirloom carved bone hair comb with riveted brass spine, scrimshaw engraving, optional silk tassel charm & display stand.

export const meta = {
    id: 'carved_bone_hair_comb',
    name: 'Carved Bone Hair Comb',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'heirloom_artifact', 'cosmetic_relic'],
    sceneTags: ['comb', 'bone', 'hair_comb', 'carved', 'heirloom', 'relic', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        boneFinish: { type: 'select', group: 'style', default: 'aged_ivory', options: ['aged_ivory', 'bleach_bone', 'amber_fossil'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        toothCount: { type: 'number', group: 'proportion', default: 9, min: 7, max: 13, step: 2 },
        hasTasselAndCharm: { type: 'boolean', group: 'structure', default: true },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Ivory Heirloom', values: { boneFinish: 'aged_ivory', accentColor: '', toothCount: 9, hasTasselAndCharm: true, hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Bone Comb', values: { boneFinish: 'bleach_bone', accentColor: '', toothCount: 7, hasTasselAndCharm: false, hasDisplayStand: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Amber Comb', values: { boneFinish: 'amber_fossil', accentColor: '', toothCount: 13, hasTasselAndCharm: true, hasDisplayStand: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Moonlit Rune Comb', values: { boneFinish: 'aged_ivory', accentColor: '#00E5FF', toothCount: 9, hasTasselAndCharm: true, hasDisplayStand: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Relic Comb', values: { boneFinish: 'amber_fossil', accentColor: '#FF3B6B', toothCount: 11, hasTasselAndCharm: false, hasDisplayStand: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carved_bone_hairpin', 'ivory_scrimshaw_mirror', 'velvet_jewelry_casket', 'antique_brass_brooch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, mountPivotAtLocal, registerJoint, makeSkinnedTube,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const boneFinish = pick(options.boneFinish, ['aged_ivory', 'bleach_bone', 'amber_fossil'], 'aged_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawTeeth = clampInt(options.toothCount, 7, 13, 9);
    const toothCount = rawTeeth % 2 === 0 ? Math.min(13, rawTeeth + 1) : rawTeeth;
    const hasTasselAndCharm = options.hasTasselAndCharm !== undefined ? Boolean(options.hasTasselAndCharm) : true;
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ boneFinish, accentColor, toothCount, hasTasselAndCharm, hasDisplayStand, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: boneFinish === 'amber_fossil' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        aged_ivory: { bone: '#EFE3C8', boneDeep: '#D3BE96', brass: '#D4A24C', gem: '#3B8C5A', silk: '#B53342', wood: '#6A4125' },
        bleach_bone: { bone: '#F4F0E6', boneDeep: '#D9D1C1', brass: '#B8C4D0', gem: '#2F6FD6', silk: '#2E5B88', wood: '#573B2B' },
        amber_fossil: { bone: '#E0B97E', boneDeep: '#B8844A', brass: '#E2B24E', gem: '#FF9E2C', silk: '#8C2D46', wood: '#4D2B18' }
    };
    const pal = PALETTES[boneFinish] || PALETTES.aged_ivory;
    const gemHex = resolveHex(accentColor, pal.gem);

    const standPlinthH = hasDisplayStand ? 0.044 * S : 0;
    const toothTipY = hasDisplayStand ? standPlinthH + 0.026 * S : 0;
    const toothLen = 0.145 * S;
    const spineBaseY = toothTipY + toothLen;
    const spineMidH = 0.095 * S;
    const spinePeakH = 0.128 * S;
    const combHalfW = (0.165 + (toothCount - 7) * 0.008) * S;

    const L = strictLayout({
        S,
        toothCount,
        standPlinthH,
        standW: combHalfW * 2.18,
        standD: 0.135 * S,
        toothTipY,
        toothLen,
        spineBaseY,
        spineMidH,
        spinePeakH,
        combHalfW,
        spineThick: 0.032 * S,
        combCenterY: spineBaseY + spineMidH * 0.35,
        rToothTop: 0.0095 * S,
        rToothTip: 0.0038 * S,
        rCheekTop: 0.0155 * S,
        rCheekTip: 0.0068 * S,
        rGem: 0.024 * S,
        rSideGem: 0.011 * S,
        rRiv: 0.0062 * S,
        rRing: 0.015 * S,
        rBead: 0.013 * S,
        rTasselTop: 0.009 * S,
        rTasselBot: 0.020 * S
    });

    const matBone = makeMat('mat_bone_primary', 'primary_surface', {
        color: pal.bone, roughness: 0.54, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matBoneDeep = makeMat('mat_bone_carved', 'secondary_trim', {
        color: pal.boneDeep, roughness: 0.68, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_gem_core', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matSilk = makeMat('mat_tassel_silk', 'cloth_accent', {
        color: pal.silk, roughness: 0.84, metalness: 0.0,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        microKind: 'wood', aoMode: 'warm'
    });

    const matScrimshaw = makeCanvasDecal('mat_scrimshaw_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3E24';
        ctx.fillStyle = '#5A3E24';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.72);
        ctx.quadraticCurveTo(w * 0.50, h * 0.14, w * 0.92, h * 0.72);
        ctx.stroke();

        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.80);
        ctx.quadraticCurveTo(w * 0.50, h * 0.30, w * 0.86, h * 0.80);
        ctx.stroke();

        for (const sgn of [-1, 1]) {
            const cx = w * (0.50 + sgn * 0.26);
            const cy = h * 0.62;
            ctx.lineWidth = 4.5;
            ctx.beginPath();
            ctx.arc(cx, cy, h * 0.15, 0, Math.PI * 1.65);
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(cx + sgn * w * 0.09, cy + h * 0.08, h * 0.09, 0, Math.PI * 1.5);
            ctx.stroke();

            for (let k = 0; k < 3; k++) {
                ctx.beginPath();
                ctx.arc(w * (0.50 + sgn * (0.14 + k * 0.055)), h * (0.48 + k * 0.06), 4.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }, { width: 512, height: 256, roughness: 0.64, metalness: 0.04, transparent: true, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.boneFinish] || PALETTES.aged_ivory;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_bone_primary) matByName.mat_bone_primary.color.set(p.bone);
        if (matByName.mat_bone_carved) matByName.mat_bone_carved.color.set(p.boneDeep);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_tassel_silk) matByName.mat_tassel_silk.color.set(p.silk);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_gem_core) {
            matByName.mat_gem_core.color.set(g);
            setDayEmissive(matByName.mat_gem_core, g, 0.18);
            setNightEmissive(matByName.mat_gem_core, g, 1.35);
        }
    });

    const combGroup = makeGroup('comb_assembly');
    animGroup.add(combGroup);

    const evalSpineTopY = (x) => {
        const u = Math.min(1, Math.abs(x) / L.combHalfW);
        const arch = Math.cos(u * Math.PI * 0.5);
        const crestPeak = Math.pow(Math.max(0, 1 - u * 2.1), 2) * (L.spinePeakH - L.spineMidH);
        return L.spineBaseY + 0.042 * S + (L.spineMidH - 0.042 * S) * Math.pow(arch, 0.85) + crestPeak;
    };

    const evalSpineBotY = (x) => {
        const u = Math.min(1, Math.abs(x) / L.combHalfW);
        return L.spineBaseY + 0.012 * S * Math.cos(u * Math.PI * 0.5);
    };

    const spinePts = [];
    const segArch = 16;
    for (let i = 0; i <= segArch; i++) {
        const x = -L.combHalfW + (i / segArch) * (L.combHalfW * 2);
        spinePts.push([x, evalSpineTopY(x)]);
    }
    spinePts.push([L.combHalfW + 0.010 * S, L.spineBaseY + 0.022 * S]);
    spinePts.push([L.combHalfW, L.spineBaseY - 0.002 * S]);
    for (let i = segArch; i >= 0; i--) {
        const x = -L.combHalfW + (i / segArch) * (L.combHalfW * 2);
        spinePts.push([x, evalSpineBotY(x)]);
    }
    spinePts.push([-L.combHalfW, L.spineBaseY - 0.002 * S]);
    spinePts.push([-L.combHalfW - 0.010 * S, L.spineBaseY + 0.022 * S]);

    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, L.spineThick, 0.006 * S, {
        axis: 'z',
        cornerRadius: 0.005 * S,
        cornerSegments: 2,
        bevelSegments: 2,
        smoothBevel: true
    }));
    const spineMesh = markNamedPart(makeMesh('comb_bone_spine', spineGeo, matBone));
    combGroup.add(spineMesh);
    spineGeo.dispose();

    const crownPts = [];
    const crownRadii = [];
    for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const x = -L.combHalfW * 0.96 + t * (L.combHalfW * 1.92);
        const bell = Math.sin(t * Math.PI);
        crownPts.push([x, evalSpineTopY(x) + 0.003 * S, 0]);
        crownRadii.push((0.0085 + 0.0065 * bell) * S);
    }
    const crownGeo = bakeConvexEdgeHighlight(makeTaperedTube(crownPts, crownRadii, lodSeg(18, 12), lodSeg(8, 6), {
        profile: 'd_trim',
        normalHint: [0, 1, 0],
        capEnds: true
    }));
    combGroup.add(markNamedPart(makeMesh('comb_crown_ridge', crownGeo, matBoneDeep)));
    crownGeo.dispose();

    const reliefPts = [];
    for (let i = 0; i <= 12; i++) {
        const x = -L.combHalfW * 0.78 + (i / 12) * (L.combHalfW * 1.56);
        reliefPts.push([x, evalSpineTopY(x) - 0.018 * S]);
    }
    for (let i = 12; i >= 0; i--) {
        const x = -L.combHalfW * 0.78 + (i / 12) * (L.combHalfW * 1.56);
        reliefPts.push([x, evalSpineBotY(x) + 0.016 * S]);
    }
    const reliefGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(reliefPts, 0.010 * S, 0.003 * S, {
        axis: 'z',
        cornerRadius: 0.004 * S,
        bevelSegments: 2,
        smoothBevel: true
    }));
    for (const [sideTag, sgn] of [['front', 1], ['back', -1]]) {
        const reliefMesh = makeMesh(`comb_carved_relief_${sideTag}`, reliefGeo, matBoneDeep);
        reliefMesh.position.z = sgn * (L.spineThick * 0.5 + 0.004 * S);
        combGroup.add(reliefMesh);

        mountSurfaceDecal(`comb_scrimshaw_${sideTag}`, reliefMesh, matScrimshaw, [L.combHalfW * 1.38, L.spineMidH * 0.64], {
            face: sgn > 0 ? '+z' : '-z',
            surfaceOffset: 0.0045 * S,
            conformToSurface: 'auto',
            parent: combGroup
        });
    }
    reliefGeo.dispose();

    const strapPts = [];
    const strapRadii = [];
    for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const x = -L.combHalfW * 0.90 + t * (L.combHalfW * 1.80);
        const y = evalSpineBotY(x) + 0.014 * S;
        strapPts.push([x, y, 0]);
        strapRadii.push((0.0068 + 0.0022 * Math.sin(t * Math.PI)) * S);
    }
    const strapGeo = bakeConvexEdgeHighlight(makeTaperedTube(strapPts, strapRadii, lodSeg(16, 10), 6, {
        profile: 'strap',
        normalHint: [0, 0, 1],
        capEnds: true
    }));
    const rivetGeo = new THREE.SphereGeometry(L.rRiv, 8, 6);
    for (const [sideTag, sgn] of [['front', 1], ['back', -1]]) {
        const strap = makeMesh(`comb_brass_strap_${sideTag}`, strapGeo, matBrass);
        strap.position.z = sgn * (L.spineThick * 0.5 + 0.0075 * S);
        combGroup.add(strap);

        for (let rIdx = 0; rIdx < 5; rIdx++) {
            const u = -0.80 + rIdx * 0.40;
            const rx = u * L.combHalfW;
            const ry = evalSpineBotY(rx) + 0.014 * S;
            const riv = makeMesh(`comb_rivet_${sideTag}_${rIdx + 1}`, rivetGeo, matBrass);
            riv.position.set(rx, ry, sgn * (L.spineThick * 0.5 + 0.0125 * S));
            riv.scale.set(1, 1, 0.65);
            combGroup.add(riv);
        }
    }
    strapGeo.dispose();
    rivetGeo.dispose();

    const voluteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.spineThick * 0.52],
        [0.018 * S, -L.spineThick * 0.52],
        [0.022 * S, -L.spineThick * 0.25],
        [0.022 * S, L.spineThick * 0.25],
        [0.018 * S, L.spineThick * 0.52],
        [0, L.spineThick * 0.52]
    ], lodSeg(12, 8)));
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const vol = makeMesh(`comb_scroll_finial_${sideTag}`, voluteGeo, matBone);
        vol.rotation.x = Math.PI * 0.5;
        vol.position.set(sgn * (L.combHalfW + 0.006 * S), L.spineBaseY + 0.028 * S, 0);
        combGroup.add(vol);
    }
    voluteGeo.dispose();

    const coreCenterY = evalSpineTopY(0) - 0.044 * S;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    });

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.spineThick * 0.56],
        [L.rGem * 1.18, -L.spineThick * 0.56],
        [L.rGem * 1.30, -L.spineThick * 0.42],
        [L.rGem * 1.30, L.spineThick * 0.42],
        [L.rGem * 1.18, L.spineThick * 0.56],
        [0, L.spineThick * 0.56]
    ], lodSeg(14, 10)));
    const bezelMesh = markNamedPart(makeMesh('comb_center_bezel', bezelGeo, matBrass));
    bezelMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(bezelMesh);
    bezelGeo.dispose();

    const gemGeo = makeLatheProfile([
        [0, 0],
        [L.rGem * 0.96, 0.002 * S],
        [L.rGem * 0.88, 0.010 * S],
        [L.rGem * 0.46, 0.016 * S],
        [0, 0.018 * S]
    ], lodSeg(12, 8));
    for (const [sideTag, sgn] of [['front', 1], ['back', -1]]) {
        const gem = markNamedPart(makeMesh(`comb_center_gem_${sideTag}`, gemGeo, matGem));
        gem.rotation.x = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        gem.position.z = sgn * (L.spineThick * 0.50);
        corePivot.add(gem);
    }
    gemGeo.dispose();

    const toothSpanW = L.combHalfW * 1.72;
    const toothStep = toothSpanW / (L.toothCount - 1);
    for (let i = 0; i < L.toothCount; i++) {
        const isCheek = i === 0 || i === L.toothCount - 1;
        const tx = -toothSpanW * 0.5 + i * toothStep;
        const topY = evalSpineBotY(tx) + 0.016 * S;
        const botY = L.toothTipY;
        const rTop = isCheek ? L.rCheekTop : L.rToothTop;
        const rTip = isCheek ? L.rCheekTip : L.rToothTip;
        const cheekFlare = isCheek ? (i === 0 ? -0.008 * S : 0.008 * S) : (rand() - 0.5) * 0.0022 * S;

        const tinePts = [
            [tx, topY, 0],
            [tx + cheekFlare * 0.35, topY - (topY - botY) * 0.45, 0],
            [tx + cheekFlare * 0.78, botY + 0.012 * S, 0],
            [tx + cheekFlare * 0.82, botY, 0]
        ];
        const tineGeo = makeTaperedTube(tinePts, [rTop, rTop * 0.78, rTip * 1.25, rTip], lodSeg(8, 6), lodSeg(8, 6), {
            profile: 'd_trim',
            aspect: isCheek ? 0.82 : 0.92,
            normalHint: [0, 0, 1],
            capEnds: true
        });
        const tineMesh = makeMesh(`comb_bone_tooth_${i + 1}`, tineGeo, isCheek ? matBone : matBoneDeep);
        if (isCheek) markNamedPart(tineMesh);
        combGroup.add(tineMesh);
        tineGeo.dispose();
    }

    if (hasTasselAndCharm) {
        const sideGemGeo = new THREE.OctahedronGeometry(L.rSideGem, 0);
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const gx = sgn * L.combHalfW * 0.44;
            const gy = evalSpineTopY(gx) - 0.022 * S;
            for (const [fTag, fSgn] of [['f', 1], ['b', -1]]) {
                const sGem = makeMesh(`comb_crest_gem_${sideTag}_${fTag}`, sideGemGeo, matGem);
                sGem.position.set(gx, gy, fSgn * (L.spineThick * 0.5 + 0.007 * S));
                sGem.scale.set(1.0, 1.15, 0.55);
                combGroup.add(sGem);
            }
        }
        sideGemGeo.dispose();

        const eyeletX = L.combHalfW + 0.022 * S;
        const eyeletY = L.spineBaseY + 0.026 * S;
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0038 * S, 6, lodSeg(14, 10));
        const bailRing = markNamedPart(makeMesh('comb_charm_bail_ring', ringGeo, matBrass));
        bailRing.position.set(eyeletX, eyeletY, 0);
        combGroup.add(bailRing);
        ringGeo.dispose();

        const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, [eyeletX + 0.010 * S, eyeletY - L.rRing * 0.78, 0], {
            role: 'cloth_chain',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] }
        });

        const cordGeo = makeTaperedTube([[0, 0.006 * S, 0], [0.004 * S, -0.026 * S, 0]], [0.0035 * S, 0.0035 * S], 6, 6, { capEnds: true });
        tasselPivot.add(makeMesh('comb_charm_cord', cordGeo, matSilk));
        cordGeo.dispose();

        const beadGeo = makeLatheProfile([
            [0, -L.rBead], [L.rBead * 0.78, -L.rBead * 0.65], [L.rBead, 0],
            [L.rBead * 0.78, L.rBead * 0.65], [0, L.rBead]
        ], lodSeg(12, 8));
        const beadMesh = markNamedPart(makeMesh('comb_charm_bead', beadGeo, matGem));
        beadMesh.position.set(0.004 * S, -0.036 * S, 0);
        tasselPivot.add(beadMesh);
        beadGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rTasselTop * 0.85, 0], [L.rTasselTop * 1.25, -0.016 * S],
            [L.rTasselTop * 0.95, -0.018 * S], [0, -0.014 * S]
        ], lodSeg(10, 8)));
        const capMesh = makeMesh('comb_tassel_cap', capGeo, matBrass);
        capMesh.position.set(0.004 * S, -0.048 * S, 0);
        tasselPivot.add(capMesh);
        capGeo.dispose();

        const tasselPts = [
            [0.004 * S, -0.056 * S, 0],
            [0.007 * S, -0.088 * S, 0.003 * S],
            [0.010 * S, -0.118 * S, -0.002 * S],
            [0.012 * S, -0.142 * S, 0]
        ];
        const tasselRig = makeSkinnedTube('comb_silk_tassel', tasselPts, [L.rTasselTop, L.rTasselBot * 0.72, L.rTasselBot, L.rTasselBot * 0.86], matSilk, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            pinRoot: true,
            ignoreGroundAlign: true,
            tubularSeg: lodSeg(12, 8),
            radialSeg: lodSeg(10, 8)
        });
        for (const bone of tasselRig.bones) {
            registerJoint(bone, {
                role: 'cloth_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-22, 22], z: [-22, 22] }
            });
        }
    }

    const standGroup = makeGroup('comb_display_stand');
    if (hasDisplayStand) {
        animGroup.add(standGroup);

        const baseFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standPlinthH * 0.48, L.standD, 0.008 * S, 2, 2.3));
        const baseFoot = markNamedPart(makeMesh('stand_wood_foot', baseFootGeo, matWood));
        baseFoot.position.y = L.standPlinthH * 0.24;
        standGroup.add(baseFoot);
        baseFootGeo.dispose();

        const upperDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.90, L.standPlinthH * 0.56, L.standD * 0.84, 0.007 * S, 2, 2.3));
        const upperDeck = makeMesh('stand_wood_deck', upperDeckGeo, matWood);
        upperDeck.position.y = L.standPlinthH * 0.72;
        standGroup.add(upperDeck);
        upperDeckGeo.dispose();

        const cushionGeo = makeRoundedBox(L.standW * 0.76, 0.014 * S, L.standD * 0.62, 0.006 * S, 2, 2.4);
        const cushion = markNamedPart(makeMesh('stand_velvet_cushion', cushionGeo, matSilk));
        cushion.position.y = L.standPlinthH + 0.003 * S;
        standGroup.add(cushion);
        cushionGeo.dispose();

        const postX = L.combHalfW * 0.98;
        const postTopY = L.spineBaseY + 0.012 * S;
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const hornPts = [
                [sgn * (postX + 0.016 * S), L.standPlinthH - 0.010 * S, 0],
                [sgn * (postX + 0.022 * S), L.standPlinthH + (postTopY - L.standPlinthH) * 0.45, 0],
                [sgn * (postX + 0.008 * S), postTopY - 0.016 * S, 0],
                [sgn * (postX - 0.004 * S), postTopY, 0]
            ];
            const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.015 * S, 0.013 * S, 0.012 * S, 0.010 * S], lodSeg(12, 8), 8, {
                profile: 'd_trim',
                normalHint: [0, 0, 1],
                capEnds: true
            }));
            standGroup.add(makeMesh(`stand_cradle_post_${sideTag}`, hornGeo, matWood));
            hornGeo.dispose();

            const collarGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.3);
            const collar = makeMesh(`stand_cradle_saddle_${sideTag}`, collarGeo, matBrass);
            collar.position.set(sgn * postX, postTopY - 0.004 * S, 0);
            standGroup.add(collar);
            collarGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.combCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(combGroup, { name: 'col_comb_body', type: 'box', parentNode: animGroup, layer: 'pickup' });
    if (hasDisplayStand) {
        addAutoCollider(standGroup, { name: 'col_comb_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}