// Asset: fallen_mossy_log | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi fallen mossy forest log diorama with flared roots, bark ridges, moss cushions, vines, shelf fungi, toadstools, and fern clumps.

export const meta = {
    id: 'fallen_mossy_log',
    name: 'Fallen Mossy Log',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'forest_cover', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['log', 'moss', 'forest', 'nature', 'mushrooms', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'emerald_forest', options: ['emerald_forest', 'autumn_amber', 'misty_swamp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        logLength: { type: 'number', group: 'proportion', default: 2.35, min: 1.75, max: 2.95, step: 0.2 },
        mossCoverage: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overgrown'] },
        hasMushroomsAndHollow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Mossy Log',
            values: { season: 'emerald_forest', accentColor: '', logLength: 2.35, mossCoverage: 'lush', hasMushroomsAndHollow: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Forest Timber',
            values: { season: 'emerald_forest', accentColor: '', logLength: 1.75, mossCoverage: 'sparse', hasMushroomsAndHollow: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Ancient Autumn Giant',
            values: { season: 'autumn_amber', accentColor: '', logLength: 2.95, mossCoverage: 'overgrown', hasMushroomsAndHollow: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Bioluminescent Hollow',
            values: { season: 'misty_swamp', accentColor: '#00E5FF', logLength: 2.35, mossCoverage: 'overgrown', hasMushroomsAndHollow: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Autumn Toadstool Log',
            values: { season: 'autumn_amber', accentColor: '#FF9E2C', logLength: 2.55, mossCoverage: 'sparse', hasMushroomsAndHollow: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mossy_forest_boulder', 'glowing_mushroom_cluster', 'ancient_oak_stump', 'wooden_footbridge_plank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['emerald_forest', 'autumn_amber', 'misty_swamp'], 'emerald_forest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const logLength = clamp(options.logLength, 1.75, 2.95, 2.35);
    const mossCoverage = pick(options.mossCoverage, ['sparse', 'lush', 'overgrown'], 'lush');
    const hasMushroomsAndHollow = options.hasMushroomsAndHollow !== undefined ? Boolean(options.hasMushroomsAndHollow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ season, accentColor, logLength, mossCoverage, hasMushroomsAndHollow, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        emerald_forest: {
            bark: '#6E4726', heartwood: '#B98752', hollow: '#362113',
            moss: '#48933C', mossHi: '#6EC24E', soil: '#5A4331', rock: '#7A828E',
            fernBase: '#2F6E38', fernTip: '#76C252',
            mushCap: '#C9443A', mushStem: '#F4E8D1', glow: '#7CFFB2'
        },
        autumn_amber: {
            bark: '#633D22', heartwood: '#C28A4E', hollow: '#311D11',
            moss: '#6B8A35', mossHi: '#A8B844', soil: '#5E422C', rock: '#7D7A74',
            fernBase: '#6C5D2A', fernTip: '#C98A32',
            mushCap: '#D46A28', mushStem: '#F7ECD8', glow: '#FF9E2C'
        },
        misty_swamp: {
            bark: '#4D3D30', heartwood: '#8E7358', hollow: '#241C17',
            moss: '#2E6E52', mossHi: '#4EA87E', soil: '#3D3B35', rock: '#606B70',
            fernBase: '#1F5446', fernTip: '#4AA88C',
            mushCap: '#6D4BA8', mushStem: '#E6E4EC', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.emerald_forest;
    const glowHex = resolveHex(accentColor, pal.glow);

    const lenS = logLength * S;
    const L = strictLayout({
        S,
        logLen: lenS,
        halfLen: lenS * 0.5,
        baseW: lenS + 0.56 * S,
        baseH: 0.14 * S,
        baseD: 1.38 * S,
        rLogBase: 0.34 * S,
        rLogMid: 0.27 * S,
        rLogTip: 0.23 * S,
        logY: 0.14 * S + 0.24 * S,
        rBranchBase: 0.11 * S,
        rBranchTip: 0.075 * S,
        mossCount: mossCoverage === 'overgrown' ? 9 : (mossCoverage === 'lush' ? 6 : 3),
        vineCount: mossCoverage === 'overgrown' ? 4 : (mossCoverage === 'lush' ? 2 : 0),
        fernCount: mossCoverage === 'overgrown' ? 5 : (mossCoverage === 'lush' ? 3 : 2)
    });

    const matBark = makeMat('mat_log_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02,
        microKind: 'bark', weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.04
    });
    const matHeartwood = makeMat('mat_log_heartwood', 'wood_natural', {
        color: pal.heartwood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matHollow = makeMat('mat_log_hollow', 'wood_natural', {
        color: pal.hollow, roughness: 0.92, metalness: 0.0, aoBottom: 0.45, aoTop: 0.75
    });
    const matMoss = makeMat('mat_moss_carpet', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoMode: 'warm', aoBottom: 0.64, aoTop: 1.06
    });
    const matMossHi = makeMat('mat_moss_bright', 'secondary_trim', {
        color: pal.mossHi, roughness: 0.78, metalness: 0.02, aoMode: 'warm', aoBottom: 0.70, aoTop: 1.08
    });
    const matSoil = makeMat('mat_soil_bed', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matRock = makeMat('mat_forest_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.03, microKind: 'stone'
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 42, baseColor: pal.fernBase, tipColor: pal.fernTip
    });
    const matFern = makeMat('mat_fern_frond', 'cloth_accent', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.64, metalness: 0.02, aoBottom: 0.50, aoTop: 1.05
    });
    const matMushCap = makeMat('mat_mushroom_cap', 'secondary_trim', {
        color: pal.mushCap, roughness: 0.34, metalness: 0.05, clearcoat: 0.25, clearcoatRoughness: 0.28
    });
    const matMushStem = makeMat('mat_mushroom_stem', 'organic_skin', {
        color: pal.mushStem, roughness: 0.48, metalness: 0.02
    });
    const matGlow = makeMat('mat_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const ringDecalMat = makeCanvasDecal('mat_wood_rings_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.48;
        ctx2d.fillStyle = pal.heartwood;
        ctx2d.fillRect(0, 0, w, h);
        for (let r = rMax; r > 6; r -= 14) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
            ctx2d.strokeStyle = r % 28 === 0 ? '#7D512C' : '#9A693D';
            ctx2d.lineWidth = r > rMax * 0.8 ? 4 : 2.5;
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#5B371B';
        ctx2d.lineWidth = 3;
        for (let a = 0; a < 5; a++) {
            const ang = a * 1.25 + 0.3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * 8, cy + Math.sin(ang) * 8);
            ctx2d.lineTo(cx + Math.cos(ang) * rMax * 0.86, cy + Math.sin(ang) * rMax * 0.86);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.76, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.emerald_forest;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_log_bark) matByName.mat_log_bark.color.set(p.bark);
        if (matByName.mat_log_heartwood) matByName.mat_log_heartwood.color.set(p.heartwood);
        if (matByName.mat_log_hollow) matByName.mat_log_hollow.color.set(p.hollow);
        if (matByName.mat_moss_carpet) matByName.mat_moss_carpet.color.set(p.moss);
        if (matByName.mat_moss_bright) matByName.mat_moss_bright.color.set(p.mossHi);
        if (matByName.mat_soil_bed) matByName.mat_soil_bed.color.set(p.soil);
        if (matByName.mat_forest_rock) matByName.mat_forest_rock.color.set(p.rock);
        if (matByName.mat_mushroom_cap) matByName.mat_mushroom_cap.color.set(p.mushCap);
        if (matByName.mat_mushroom_stem) matByName.mat_mushroom_stem.color.set(p.mushStem);
        if (matByName.mat_spore_glow) {
            matByName.mat_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_spore_glow, g, 0.14);
            setNightEmissive(matByName.mat_spore_glow, g, 1.55);
        }
    });

    // Helper: evaluate centerline & radius along trunk u in [0, 1] (-X root end to +X cut/hollow end)
    const evalTrunk = (u) => {
        const x = -L.halfLen + u * L.logLen;
        const y = L.logY + Math.sin(u * Math.PI) * 0.055 * S - u * 0.03 * S;
        const z = Math.sin(u * Math.PI * 1.15 - 0.35) * 0.08 * S;
        const r = u < 0.25
            ? L.rLogBase + (L.rLogMid - L.rLogBase) * (u / 0.25)
            : L.rLogMid + (L.rLogTip - L.rLogMid) * ((u - 0.25) / 0.75);
        return { x, y, z, r };
    };

    // 1. Grounded Miniature Diorama Earth Plinth
    const plinthMesh = markNamedPart(makeMesh(
        'soil_mound_base',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.065 * S, 2, 2.45, 0.92),
        matSoil
    ));
    plinthMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinthMesh);

    const soilRimGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.8, scaleY: 0.36, scaleZ: 1.15, seed: 11 });
    for (const [mi, mx, mz] of [
        [1, -L.halfLen * 0.55, 0.22 * S],
        [2, L.halfLen * 0.42, -0.20 * S]
    ]) {
        const mound = makeMesh(`soil_berm_${mi}`, soilRimGeo, matSoil);
        mound.position.set(mx, L.baseH + 0.01 * S, mz);
        mound.rotation.y = (rand() - 0.5) * 0.3;
        animGroup.add(mound);
    }
    soilRimGeo.dispose();

    // 2. Main Sculpted Fallen Log Trunk
    const trunkPts = [];
    const trunkRadii = [];
    const trunkSamples = 8;
    for (let i = 0; i <= trunkSamples; i++) {
        const u = i / trunkSamples;
        const pt = evalTrunk(u);
        trunkPts.push([pt.x, pt.y, pt.z]);
        trunkRadii.push(pt.r);
    }
    const trunkGeo = makeTaperedTube(trunkPts, trunkRadii, 18, 14, { capEnds: true, normalHint: [0, 1, 0] });
    const trunkMesh = markNamedPart(makeMesh('fallen_log_trunk', trunkGeo, matBark));
    animGroup.add(trunkMesh);

    // 3. Sculpted Bark Ridges (front, top, and back flanks for 4-view richness)
    const ridgeConfigs = [
        { ang: 0.45, u0: 0.08, u1: 0.88, r: 0.036 * S },
        { ang: -0.62, u0: 0.12, u1: 0.92, r: 0.032 * S },
        { ang: 2.35, u0: 0.06, u1: 0.86, r: 0.035 * S },
        { ang: -2.20, u0: 0.15, u1: 0.90, r: 0.030 * S }
    ];
    for (let ri = 0; ri < ridgeConfigs.length; ri++) {
        const rc = ridgeConfigs[ri];
        const rPts = [];
        const rRads = [];
        for (let k = 0; k <= 5; k++) {
            const frac = k / 5;
            const u = rc.u0 + (rc.u1 - rc.u0) * frac;
            const pt = evalTrunk(u);
            const twist = rc.ang + Math.sin(frac * Math.PI) * 0.22;
            const dist = pt.r - 0.012 * S;
            rPts.push([pt.x, pt.y + Math.sin(twist) * dist, pt.z + Math.cos(twist) * dist]);
            rRads.push(rc.r * (0.55 + Math.sin(frac * Math.PI) * 0.55));
        }
        const ridgeMesh = makeMesh(`bark_ridge_${ri + 1}`, makeTaperedTube(rPts, rRads, 10, 6, { capEnds: true }), matBark);
        animGroup.add(ridgeMesh);
    }

    // 4. Flared Uprooted Root Buttresses on -X End (Hero Asymmetry)
    const rootOrigin = evalTrunk(0.04);
    const rootDefs = [
        { dy: -0.02, dz: 0.34, lenX: 0.42, midY: 0.12, r0: 0.115, r1: 0.042 },
        { dy: 0.06, dz: -0.30, lenX: 0.38, midY: 0.18, r0: 0.105, r1: 0.038 },
        { dy: 0.18, dz: 0.08, lenX: 0.30, midY: 0.28, r0: 0.095, r1: 0.035 },
        { dy: -0.08, dz: -0.10, lenX: 0.44, midY: 0.04, r0: 0.100, r1: 0.040 }
    ];
    for (let i = 0; i < rootDefs.length; i++) {
        const rd = rootDefs[i];
        const p0 = [rootOrigin.x + 0.10 * S, rootOrigin.y + rd.dy * S, rootOrigin.z + rd.dz * 0.35 * S];
        const p1 = [rootOrigin.x - rd.lenX * 0.48 * S, Math.max(L.baseH + 0.06 * S, rootOrigin.y + rd.midY * S), rootOrigin.z + rd.dz * 0.78 * S];
        const p2 = [
            Math.max(-L.baseW * 0.46, rootOrigin.x - rd.lenX * S),
            i === 2 ? rootOrigin.y + 0.24 * S : L.baseH - 0.02 * S,
            Math.max(-L.baseD * 0.44, Math.min(L.baseD * 0.44, rootOrigin.z + rd.dz * 1.15 * S))
        ];
        const rootMesh = markNamedPart(makeMesh(
            `root_buttress_${i + 1}`,
            makeTaperedTube([p0, p1, p2], [rd.r0 * S, (rd.r0 + rd.r1) * 0.52 * S, rd.r1 * S], 10, 8, { capEnds: true }),
            matBark
        ));
        animGroup.add(rootMesh);
    }

    // 5. Cut End (+X): Either Hollowed Log Entrance or Sawn Heartwood Cap + Tree Rings Decal
    const tipPt = evalTrunk(1.0);
    if (hasMushroomsAndHollow) {
        const rimProfile = [
            [0, -0.06 * S], [L.rLogTip * 0.98, -0.06 * S],
            [L.rLogTip * 1.03, 0.02 * S], [L.rLogTip * 0.94, 0.06 * S],
            [L.rLogTip * 0.68, 0.05 * S], [L.rLogTip * 0.64, -0.04 * S],
            [0, -0.04 * S]
        ];
        const hollowRim = markNamedPart(makeMesh('log_hollow_rim', makeLatheProfile(rimProfile, 14), matBark));
        hollowRim.position.set(tipPt.x - 0.02 * S, tipPt.y, tipPt.z);
        hollowRim.rotation.z = -Math.PI * 0.5;
        animGroup.add(hollowRim);

        const coreProfile = [
            [0, -0.04 * S], [L.rLogTip * 0.66, -0.04 * S],
            [L.rLogTip * 0.65, 0.015 * S], [0, 0.015 * S]
        ];
        const hollowCore = makeMesh('log_hollow_cavity', makeLatheProfile(coreProfile, 12), matHollow);
        hollowCore.position.set(tipPt.x - 0.01 * S, tipPt.y, tipPt.z);
        hollowCore.rotation.z = -Math.PI * 0.5;
        animGroup.add(hollowCore);
    } else {
        const capProfile = [
            [0, -0.03 * S], [L.rLogTip * 0.90, -0.03 * S],
            [L.rLogTip * 0.90, 0.025 * S], [0, 0.025 * S]
        ];
        const endCap = markNamedPart(makeMesh('log_cut_heartwood', makeLatheProfile(capProfile, 14), matHeartwood));
        endCap.position.set(tipPt.x - 0.005 * S, tipPt.y, tipPt.z);
        endCap.rotation.z = -Math.PI * 0.5;
        animGroup.add(endCap);

        const dSize = L.rLogTip * 1.56;
        mountSurfaceDecal('log_end_growth_rings', endCap, ringDecalMat, [dSize, dSize], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
        });
    }

    // 6. Broken Asymmetric Side Branch Stub (Upper-Rear Silhouette Accent + Growth-Ring Decal)
    const brAnchor = evalTrunk(0.36);
    const brEnd = [brAnchor.x - 0.16 * S, brAnchor.y + brAnchor.r + 0.34 * S, brAnchor.z - 0.22 * S];
    const brMid = [brAnchor.x - 0.08 * S, brAnchor.y + brAnchor.r + 0.16 * S, brAnchor.z - 0.10 * S];
    const branchStub = markNamedPart(makeMesh(
        'broken_branch_stub',
        makeTaperedTube(
            [[brAnchor.x, brAnchor.y + 0.04 * S, brAnchor.z], brMid, brEnd],
            [L.rBranchBase * 1.25, L.rBranchBase * 0.92, L.rBranchTip],
            10, 10, { capEnds: true }
        ),
        matBark
    ));
    animGroup.add(branchStub);

    const brCapProfile = [[0, -0.015 * S], [L.rBranchTip * 0.92, -0.015 * S], [L.rBranchTip * 0.92, 0.015 * S], [0, 0.015 * S]];
    const brCap = makeMesh('branch_stub_heartwood', makeLatheProfile(brCapProfile, 10), matHeartwood);
    brCap.position.set(brEnd[0], brEnd[1], brEnd[2]);
    brCap.rotation.set(-0.46, 0, 0.38);
    animGroup.add(brCap);

    if (hasMushroomsAndHollow) {
        const brDecalD = L.rBranchTip * 1.50;
        mountSurfaceDecal('branch_growth_rings', brCap, ringDecalMat, [brDecalD, brDecalD], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
        });
    }

    // 7. Layered Vinyl Moss Cushions (scales with mossCoverage)
    const mossSlots = [
        { u: 0.24, ang: 1.52, r: 0.18, sx: 1.45, sy: 0.56, sz: 1.05, hi: false },
        { u: 0.54, ang: 1.42, r: 0.20, sx: 1.55, sy: 0.52, sz: 1.12, hi: false },
        { u: 0.78, ang: 1.68, r: 0.17, sx: 1.35, sy: 0.54, sz: 1.00, hi: true },
        { u: 0.38, ang: 1.12, r: 0.15, sx: 1.30, sy: 0.48, sz: 0.95, hi: true },
        { u: 0.66, ang: 2.02, r: 0.16, sx: 1.35, sy: 0.50, sz: 0.98, hi: false },
        { u: 0.15, ang: 1.85, r: 0.14, sx: 1.25, sy: 0.52, sz: 0.92, hi: true },
        { u: 0.46, ang: 2.28, r: 0.15, sx: 1.38, sy: 0.46, sz: 0.90, hi: false },
        { u: 0.86, ang: 1.20, r: 0.14, sx: 1.20, sy: 0.48, sz: 0.92, hi: true },
        { u: 0.30, ang: 0.85, r: 0.13, sx: 1.25, sy: 0.46, sz: 0.88, hi: false }
    ];
    for (let mi = 0; mi < L.mossCount; mi++) {
        const ms = mossSlots[mi];
        const pt = evalTrunk(ms.u);
        const embedDist = pt.r - 0.035 * S;
        const geo = makeSmoothBlob(ms.r * S, {
            wSeg: 10, hSeg: 8, amp: 0.13,
            scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: 20 + mi * 7
        });
        const mossMesh = makeMesh(`moss_cushion_${mi + 1}`, geo, ms.hi ? matMossHi : matMoss);
        mossMesh.position.set(pt.x, pt.y + Math.sin(ms.ang) * embedDist, pt.z + Math.cos(ms.ang) * embedDist);
        mossMesh.rotation.set((rand() - 0.5) * 0.16, (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.14);
        animGroup.add(mossMesh);
    }

    // 8. Creeping Moss Vines draping from trunk to earth plinth
    const vineSlots = [
        { u: 0.48, side: 1 },
        { u: 0.72, side: -1 },
        { u: 0.28, side: 1 },
        { u: 0.62, side: -1 }
    ];
    for (let vi = 0; vi < L.vineCount; vi++) {
        const vs = vineSlots[vi];
        const pt = evalTrunk(vs.u);
        const sgn = vs.side;
        const vPts = [
            [pt.x, pt.y + pt.r * 0.92, pt.z + sgn * 0.04 * S],
            [pt.x + 0.04 * S, pt.y + pt.r * 0.45, pt.z + sgn * (pt.r + 0.015 * S)],
            [pt.x + 0.07 * S, pt.y - pt.r * 0.22, pt.z + sgn * (pt.r + 0.025 * S)],
            [pt.x + 0.10 * S, L.baseH - 0.01 * S, pt.z + sgn * (pt.r + 0.12 * S)]
        ];
        const vineMesh = makeMesh(
            `moss_vine_${vi + 1}`,
            makeTaperedTube(vPts, [0.024 * S, 0.022 * S, 0.018 * S, 0.012 * S], 10, 6, { capEnds: true }),
            vi % 2 === 0 ? matMossHi : matMoss
        );
        animGroup.add(vineMesh);
    }

    // 9. Chiseled Forest Rocks Nestled on Earth Plinth (clamped inside plinth)
    const rockDefs = [
        { x: -L.halfLen * 0.34, z: 0.40 * S, r: 0.16 * S, sx: 1.25, sy: 0.78, sz: 1.05 },
        { x: L.halfLen * 0.52, z: 0.38 * S, r: 0.13 * S, sx: 1.15, sy: 0.74, sz: 0.96 },
        { x: -L.halfLen * 0.12, z: -0.42 * S, r: 0.15 * S, sx: 1.30, sy: 0.80, sz: 1.00 },
        { x: L.halfLen * 0.22, z: -0.40 * S, r: 0.11 * S, sx: 1.10, sy: 0.72, sz: 0.92 }
    ];
    for (let ri = 0; ri < rockDefs.length; ri++) {
        const rd = rockDefs[ri];
        const rawGeo = makeSmoothBlob(rd.r, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: rd.sx, scaleY: rd.sy, scaleZ: rd.sz, seed: 60 + ri * 9 });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawGeo), 0.14);
        const rockMesh = makeMesh(`forest_rock_${ri + 1}`, rockGeo, matRock);
        const cx = Math.max(-L.baseW * 0.42, Math.min(L.baseW * 0.42, rd.x));
        const cz = Math.max(-L.baseD * 0.40, Math.min(L.baseD * 0.40, rd.z));
        rockMesh.position.set(cx, L.baseH + rd.r * rd.sy * 0.42, cz);
        rockMesh.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI * 2, (rand() - 0.5) * 0.2);
        animGroup.add(rockMesh);
    }

    // 10. Shelf Bracket Fungi & Toadstool Mushroom Cluster (when hasMushroomsAndHollow)
    if (hasMushroomsAndHollow) {
        const shelfDefs = [
            { u: 0.62, side: 1, dy: 0.04, rCap: 0.13 * S },
            { u: 0.68, side: 1, dy: -0.05, rCap: 0.095 * S },
            { u: 0.42, side: -1, dy: 0.06, rCap: 0.12 * S },
            { u: 0.78, side: -1, dy: -0.02, rCap: 0.09 * S }
        ];
        for (let si = 0; si < shelfDefs.length; si++) {
            const sd = shelfDefs[si];
            const pt = evalTrunk(sd.u);
            const capGeo = makeSmoothBlob(sd.rCap, {
                wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.25, scaleY: 0.30, scaleZ: 1.10, seed: 90 + si
            });
            const capMesh = makeMesh(`shelf_mushroom_${si + 1}`, capGeo, matMushCap);
            const szPos = pt.z + sd.side * (pt.r + sd.rCap * 0.42);
            capMesh.position.set(pt.x, pt.y + sd.dy * S, szPos);
            capMesh.rotation.set(sd.side * 0.12, (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.14);
            animGroup.add(capMesh);

            const gillGeo = makeLatheProfile([
                [0, -0.012 * S], [sd.rCap * 0.78, -0.012 * S], [sd.rCap * 0.72, 0.008 * S], [0, 0.008 * S]
            ], 10);
            const gillMesh = makeMesh(`shelf_gill_glow_${si + 1}`, gillGeo, matGlow, false);
            gillMesh.position.set(pt.x, pt.y + sd.dy * S - sd.rCap * 0.22, szPos);
            animGroup.add(gillMesh);
        }

        const toadDefs = [
            { x: -L.halfLen * 0.68, y: L.baseH, z: 0.34 * S, h: 0.24 * S, rCap: 0.115 * S, tiltX: 0.12, tiltZ: -0.10 },
            { x: -L.halfLen * 0.56, y: L.baseH, z: 0.44 * S, h: 0.16 * S, rCap: 0.080 * S, tiltX: 0.18, tiltZ: 0.14 },
            { x: evalTrunk(0.32).x, y: evalTrunk(0.32).y + evalTrunk(0.32).r - 0.02 * S, z: evalTrunk(0.32).z + 0.04 * S, h: 0.18 * S, rCap: 0.095 * S, tiltX: -0.08, tiltZ: 0.12 },
            { x: L.halfLen * 0.72, y: L.baseH, z: -0.34 * S, h: 0.20 * S, rCap: 0.092 * S, tiltX: -0.14, tiltZ: -0.08 }
        ];
        const capLatheBase = [
            [0, 0], [0.95, 0], [1.0, 0.18], [0.86, 0.44], [0.52, 0.64], [0, 0.72]
        ];
        for (let ti = 0; ti < toadDefs.length; ti++) {
            const td = toadDefs[ti];
            const stemPts = [
                [td.x, td.y - 0.02 * S, td.z],
                [td.x + td.tiltZ * td.h * 0.35, td.y + td.h * 0.52, td.z + td.tiltX * td.h * 0.35],
                [td.x + td.tiltZ * td.h * 0.55, td.y + td.h, td.z + td.tiltX * td.h * 0.55]
            ];
            const rStem = td.rCap * 0.28;
            const stemMesh = makeMesh(
                `toadstool_stem_${ti + 1}`,
                makeTaperedTube(stemPts, [rStem * 1.25, rStem * 0.88, rStem * 0.78], 8, 8, { capEnds: true }),
                matMushStem
            );
            animGroup.add(stemMesh);

            const capPts = capLatheBase.map(([rx, ry]) => [rx * td.rCap, ry * td.rCap]);
            const capMesh = markNamedPart(makeMesh(`toadstool_cap_${ti + 1}`, makeLatheProfile(capPts, 12), matMushCap));
            capMesh.position.set(stemPts[2][0], stemPts[2][1] - 0.015 * S, stemPts[2][2]);
            capMesh.rotation.set(td.tiltX * 0.8, 0, -td.tiltZ * 0.8);
            animGroup.add(capMesh);

            const gillMesh = makeMesh(
                `toadstool_gill_${ti + 1}`,
                makeLatheProfile([[0, -0.008 * S], [td.rCap * 0.84, -0.008 * S], [td.rCap * 0.80, 0.010 * S], [0, 0.010 * S]], 10),
                matGlow, false
            );
            gillMesh.position.set(stemPts[2][0], stemPts[2][1] - 0.018 * S, stemPts[2][2]);
            gillMesh.rotation.set(td.tiltX * 0.8, 0, -td.tiltZ * 0.8);
            animGroup.add(gillMesh);
        }
    }

    // 11. Grounded Understory Fern Clumps (clamped inside plinth)
    const fernSlots = [
        { x: -L.halfLen * 0.05, z: 0.44 * S, w: 0.38 * S, h: 0.34 * S },
        { x: L.halfLen * 0.40, z: -0.42 * S, w: 0.36 * S, h: 0.32 * S },
        { x: -L.halfLen * 0.72, z: -0.36 * S, w: 0.34 * S, h: 0.30 * S },
        { x: L.halfLen * 0.78, z: 0.36 * S, w: 0.32 * S, h: 0.28 * S },
        { x: -L.halfLen * 0.46, z: -0.44 * S, w: 0.35 * S, h: 0.30 * S }
    ];
    for (let fi = 0; fi < L.fernCount; fi++) {
        const fs = fernSlots[fi];
        const fern = makeGroundFoliageClump(`fern_clump_${fi + 1}`, matFern, {
            blades: 6, width: fs.w, height: fs.h, tiltDeg: 34, shadow: true
        });
        fern.position.set(
            Math.max(-L.baseW * 0.44, Math.min(L.baseW * 0.44, fs.x)),
            L.baseH - 0.015 * S,
            Math.max(-L.baseD * 0.42, Math.min(L.baseD * 0.42, fs.z))
        );
        fern.rotation.y = fi * 1.15 + 0.3;
        animGroup.add(fern);
    }

    // 12. Fallen Twigs on Forest Floor
    const twigDefs = [
        { pA: [-0.28 * S, L.baseH + 0.012 * S, 0.50 * S], pB: [0.18 * S, L.baseH + 0.018 * S, 0.44 * S] },
        { pA: [0.32 * S, L.baseH + 0.012 * S, -0.48 * S], pB: [0.68 * S, L.baseH + 0.016 * S, -0.42 * S] }
    ];
    for (let tw = 0; tw < twigDefs.length; tw++) {
        const td = twigDefs[tw];
        const twigMesh = makeMesh(
            `forest_twig_${tw + 1}`,
            makeTaperedTube([td.pA, td.pB], [0.022 * S, 0.012 * S], 6, 6, { capEnds: true }),
            matBark
        );
        animGroup.add(twigMesh);
    }

    // 13. Standard Sockets & Analytical Colliders
    const midPt = evalTrunk(0.5);
    addSocket('front_entry', animGroup, [0, L.baseH, L.baseD * 0.42], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [midPt.x, midPt.y + midPt.r + 0.04 * S, midPt.z], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(trunkMesh, { name: 'col_log_trunk', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(plinthMesh, { name: 'col_soil_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}