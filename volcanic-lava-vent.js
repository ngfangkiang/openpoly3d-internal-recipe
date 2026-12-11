// Asset: volcanic_lava_vent | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi volcanic basalt vent with recessed magma crater, columnar buttresses, lava veins, and optional sulfur/fumarole cluster.
// Static diorama with optional zeroed crater VFX spinner pivot and live style/night emissive updates.

export const meta = {
    id: 'volcanic_lava_vent',
    name: 'Volcanic Lava Vent',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_hazard', 'emissive_core', 'vfx_emitter', 'equippable_sockets'],
    sceneTags: ['volcanic', 'lava', 'vent', 'magma', 'basalt', 'geothermal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'sulfur_fumarole', 'ash_ember'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ventHeight: { type: 'number', group: 'proportion', default: 1.45, min: 1.05, max: 1.95, step: 0.15 },
        hasSulfurSpireAndCrust: { type: 'boolean', group: 'structure', default: true },
        eruptionStage: { type: 'select', group: 'structure', default: 'active', options: ['dormant', 'active', 'surging'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Active Obsidian Vent',
            values: { colorway: 'obsidian_magma', accentColor: '', ventHeight: 1.45, hasSulfurSpireAndCrust: true, eruptionStage: 'active', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dormant Ash Cone',
            values: { colorway: 'ash_ember', accentColor: '', ventHeight: 1.05, hasSulfurSpireAndCrust: false, eruptionStage: 'dormant', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Surging Caldera Spire',
            values: { colorway: 'obsidian_magma', accentColor: '', ventHeight: 1.95, hasSulfurSpireAndCrust: true, eruptionStage: 'surging', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Nighttime Magma Glow',
            values: { colorway: 'sulfur_fumarole', accentColor: '#FF6B1A', ventHeight: 1.5, hasSulfurSpireAndCrust: true, eruptionStage: 'active', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Surging Chimney',
            values: { colorway: 'sulfur_fumarole', accentColor: '#FF9E2C', ventHeight: 1.65, hasSulfurSpireAndCrust: false, eruptionStage: 'surging', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['obsidian_basalt_pillar', 'magma_fissure_bridge', 'sulfur_crystal_cluster', 'volcanic_ash_cairn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        makeTaperedTube, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeShockwaveRingGeo, makeErodedVortexGeo, makeVfxAlphaGradient,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'sulfur_fumarole', 'ash_ember'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ventHeight = clamp(options.ventHeight, 1.05, 1.95, 1.45);
    const hasSulfurSpireAndCrust = options.hasSulfurSpireAndCrust !== undefined ? Boolean(options.hasSulfurSpireAndCrust) : true;
    const eruptionStage = pick(options.eruptionStage, ['dormant', 'active', 'surging'], 'active');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, ventHeight, hasSulfurSpireAndCrust, eruptionStage, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_magma: { basalt: '#2E323A', crust: '#494E58', obsidian: '#1E222B', sulfur: '#D8B23A', magma: '#FF5511', glow: '#FF9E2C' },
        sulfur_fumarole: { basalt: '#3C3935', crust: '#5C5446', obsidian: '#282522', sulfur: '#E6C84C', magma: '#FF741F', glow: '#FFB830' },
        ash_ember: { basalt: '#4B505A', crust: '#6A707C', obsidian: '#2F343D', sulfur: '#C98A3A', magma: '#E83B28', glow: '#FF6B2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH: 0.24 * S,
        rPlinth: 1.26 * S,
        apronH: 0.14 * S,
        rApron: 1.06 * S,
        ventH: ventHeight * S,
        rConeBase: 0.92 * S,
        rConeMid: 0.68 * S,
        rRimOuter: 0.48 * S,
        rCraterInner: 0.31 * S,
        craterFloorY: (ventHeight - 0.34) * S,
        craterRimY: ventHeight * S,
        magmaY: (ventHeight - 0.24) * S,
        rSideBase: 0.32 * S,
        sideH: 0.68 * S
    });

    const matBasalt = makeMat('mat_vent_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.9, metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'stone',
        weathering: 'subtle', aoMode: 'cool', aoBottom: 0.56, aoTop: 1.0
    });
    const matCrust = makeMat('mat_vent_crust', 'primary_surface', {
        color: pal.crust, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle', aoMode: 'warm', aoBottom: 0.62, aoTop: 1.0
    });
    const matObsidian = makeMat('mat_vent_obsidian', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.22, metalness: 0.14,
        clearcoat: 0.35, clearcoatRoughness: 0.18, hdrClearcoat: 0.65,
        aoMode: 'cool', aoBottom: 0.68, aoTop: 1.0
    });
    const matSulfur = makeMat('mat_vent_sulfur', 'secondary_trim', {
        color: pal.sulfur, roughness: 0.36, metalness: 0.08,
        aoMode: 'warm', aoBottom: 0.7, aoTop: 1.0
    });
    const dayMagmaInt = eruptionStage === 'dormant' ? 0.28 : (eruptionStage === 'surging' ? 0.72 : 0.52);
    const nightMagmaInt = eruptionStage === 'dormant' ? 0.85 : (eruptionStage === 'surging' ? 1.65 : 1.38);
    const matMagma = makeMat('mat_vent_magma', 'emissive_core', {
        color: pal.magma, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? nightMagmaInt : dayMagmaInt,
        dayEmissive: glowHex, dayEmissiveIntensity: dayMagmaInt,
        nightEmissive: glowHex, nightEmissiveIntensity: nightMagmaInt,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.18] });

    const heatTex = makeVfxAlphaGradient('fresnel_ring', {
        size: 128, steps: 4, colorRamp: [glowHex, pal.magma, '#FFCC55']
    });
    const matHeatVfx = makeMat('mat_vent_heat_vfx', 'emissive_core', {
        color: glowHex, map: heatTex, alphaTest: 0.35,
        roughness: 0.2, metalness: 0.0, side: THREE.DoubleSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    registerMaterialEffect(matHeatVfx, { scrollUV: [0, 0.35], pulseHz: 1.1, pulseAmpRange: [0.8, 1.2] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const g = rHex(applied.accentColor, p.glow);
        const stage = applied.eruptionStage || eruptionStage;
        const dInt = stage === 'dormant' ? 0.28 : (stage === 'surging' ? 0.72 : 0.52);
        const nInt = stage === 'dormant' ? 0.85 : (stage === 'surging' ? 1.65 : 1.38);
        if (matByName.mat_vent_basalt) matByName.mat_vent_basalt.color.set(p.basalt);
        if (matByName.mat_vent_crust) matByName.mat_vent_crust.color.set(p.crust);
        if (matByName.mat_vent_obsidian) matByName.mat_vent_obsidian.color.set(p.obsidian);
        if (matByName.mat_vent_sulfur) matByName.mat_vent_sulfur.color.set(p.sulfur);
        if (matByName.mat_vent_magma) {
            matByName.mat_vent_magma.color.set(p.magma);
            setDayEmissive(matByName.mat_vent_magma, g, dInt);
            setNightEmissive(matByName.mat_vent_magma, g, nInt);
        }
        if (matByName.mat_vent_heat_vfx) {
            matByName.mat_vent_heat_vfx.color.set(g);
            setDayEmissive(matByName.mat_vent_heat_vfx, g, 0.55);
            setNightEmissive(matByName.mat_vent_heat_vfx, g, 1.25);
        }
    });

    // 1. Sculpted Volcanic Plinth & Stepped Ash Apron
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.32],
        [L.rPlinth * 0.94, L.plinthH * 0.82],
        [L.rPlinth * 0.86, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(plinthProfile, lodSeg(14, 10), [1.05, 1.0, 0.96])));
    const basePlinth = markNamedPart(makeMesh('vent_base_plinth', plinthGeo, matBasalt));
    animGroup.add(basePlinth);

    const apronProfile = [
        [0, L.plinthH - 0.04 * S],
        [L.rApron, L.plinthH - 0.02 * S],
        [L.rApron * 0.92, L.plinthH + L.apronH * 0.65],
        [L.rApron * 0.8, L.plinthH + L.apronH],
        [0, L.plinthH + L.apronH]
    ];
    const apronGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(apronProfile, lodSeg(12, 8), [0.98, 1.0, 1.04])));
    const ashApron = markNamedPart(makeMesh('vent_ash_apron', apronGeo, matCrust));
    animGroup.add(ashApron);

    // 2. Main Hollow-Rimmed Volcanic Chimney Cone
    const coneProfile = [
        [0, L.plinthH * 0.55],
        [L.rConeBase, L.plinthH * 0.65],
        [L.rConeBase * 0.9, L.plinthH + L.ventH * 0.24],
        [L.rConeMid, L.plinthH + L.ventH * 0.56],
        [L.rRimOuter * 1.08, L.craterRimY - 0.14 * S],
        [L.rRimOuter, L.craterRimY - 0.03 * S],
        [L.rRimOuter * 0.84, L.craterRimY],
        [L.rCraterInner * 1.08, L.craterRimY - 0.04 * S],
        [L.rCraterInner, L.craterFloorY + 0.06 * S],
        [L.rCraterInner * 0.72, L.craterFloorY],
        [0, L.craterFloorY]
    ];
    const coneGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(coneProfile, lodSeg(16, 10), [1.03, 1.0, 0.97])));
    const mainCone = markNamedPart(makeMesh('vent_main_cone', coneGeo, matBasalt));
    animGroup.add(mainCone);

    // 3. Chunky Crater Lip Collar Rocks (360-degree silhouette break)
    const lipRocks = [
        { ang: 0.35, rMul: 0.92, rx: 0.18, ry: 0.13, rz: 0.15, yOff: 0.02 },
        { ang: 1.55, rMul: 0.95, rx: 0.21, ry: 0.16, rz: 0.17, yOff: 0.04 },
        { ang: 2.75, rMul: 0.90, rx: 0.19, ry: 0.14, rz: 0.16, yOff: 0.01 },
        { ang: 4.05, rMul: 0.94, rx: 0.22, ry: 0.17, rz: 0.18, yOff: 0.05 },
        { ang: 5.25, rMul: 0.91, rx: 0.17, ry: 0.12, rz: 0.15, yOff: 0.01 }
    ];
    for (let i = 0; i < lipRocks.length; i++) {
        const lr = lipRocks[i];
        const lGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.16 * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: lr.rx / 0.16, scaleY: lr.ry / 0.16, scaleZ: lr.rz / 0.16, seed: 101 + i * 17
        })));
        const lMesh = makeMesh(`vent_crater_lip_rock_${i + 1}`, lGeo, i % 2 === 0 ? matCrust : matBasalt);
        const rad = L.rRimOuter * lr.rMul;
        lMesh.position.set(Math.cos(lr.ang) * rad, L.craterRimY - 0.04 * S + lr.yOff * S, Math.sin(lr.ang) * rad);
        lMesh.rotation.set((rand() - 0.5) * 0.14, lr.ang, (rand() - 0.5) * 0.14);
        animGroup.add(lMesh);
    }

    // 4. Columnar Basalt Buttresses (7 asymmetric hexagonal pillars around front, flanks & back)
    const colSpecs = [
        { ang: 0.52, dist: 0.68, hMul: 0.62, rCol: 0.21, tilt: 0.14 },
        { ang: 1.38, dist: 0.72, hMul: 0.74, rCol: 0.23, tilt: 0.12 },
        { ang: 2.28, dist: 0.66, hMul: 0.54, rCol: 0.20, tilt: 0.16 },
        { ang: 3.12, dist: 0.70, hMul: 0.80, rCol: 0.24, tilt: 0.10 },
        { ang: 3.95, dist: 0.74, hMul: 0.48, rCol: 0.19, tilt: 0.17 },
        { ang: 4.88, dist: 0.69, hMul: 0.68, rCol: 0.22, tilt: 0.13 },
        { ang: 5.72, dist: 0.73, hMul: 0.56, rCol: 0.18, tilt: 0.15 }
    ];
    for (let i = 0; i < colSpecs.length; i++) {
        const cs = colSpecs[i];
        const colH = L.ventH * cs.hMul;
        const rBot = cs.rCol * S;
        const rTop = rBot * 0.76;
        const cProf = [
            [0, 0],
            [rBot, 0],
            [rBot * 0.94, colH * 0.55],
            [rTop, colH * 0.92],
            [rTop * 0.78, colH],
            [0, colH]
        ];
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cProf, 6)));
        const colMesh = makeMesh(`vent_basalt_col_${i + 1}`, cGeo, i % 3 === 0 ? matCrust : matBasalt);
        const cx = Math.cos(cs.ang) * (cs.dist * S);
        const cz = Math.sin(cs.ang) * (cs.dist * S);
        colMesh.position.set(cx, L.plinthH * 0.48, cz);
        colMesh.rotation.set(-Math.sin(cs.ang) * cs.tilt, cs.ang * 0.5, Math.cos(cs.ang) * cs.tilt);
        animGroup.add(colMesh);
    }

    // 5. Recessed Molten Magma Pool & Cooled Crust Rafts
    const poolProfile = [
        [0, L.craterFloorY - 0.02 * S],
        [L.rCraterInner * 1.02, L.craterFloorY],
        [L.rCraterInner * 0.98, L.magmaY],
        [L.rCraterInner * 0.55, L.magmaY + 0.045 * S],
        [0, L.magmaY + 0.06 * S]
    ];
    const poolGeo = makeLatheProfile(poolProfile, lodSeg(16, 10));
    const magmaPool = markNamedPart(makeMesh('vent_magma_pool', poolGeo, matMagma, false));
    animGroup.add(magmaPool);

    const raftGeo1 = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.36, scaleZ: 0.92, seed: 31 })));
    const raft1 = makeMesh('vent_crust_raft_1', raftGeo1, matObsidian);
    raft1.position.set(-0.08 * S, L.magmaY + 0.042 * S, 0.06 * S);
    raft1.rotation.y = 0.6;
    const raftGeo2 = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.1, scaleY: 0.34, scaleZ: 1.2, seed: 47 })));
    const raft2 = makeMesh('vent_crust_raft_2', raftGeo2, matBasalt);
    raft2.position.set(0.10 * S, L.magmaY + 0.038 * S, -0.07 * S);
    raft2.rotation.y = -0.4;
    animGroup.add(raft1, raft2);

    // 6. Glowing Lava Fissure Veins (3 organic spillways hugging the cone flanks)
    const veinAngles = [0.95, 2.95, 4.75];
    for (let v = 0; v < veinAngles.length; v++) {
        const va = veinAngles[v];
        const ca = Math.cos(va), sa = Math.sin(va);
        const sw = (v % 2 === 0 ? 1 : -1) * 0.08 * S;
        const pts = [
            [ca * L.rCraterInner * 0.85, L.magmaY + 0.02 * S, sa * L.rCraterInner * 0.85],
            [ca * L.rRimOuter * 0.94, L.craterRimY - 0.05 * S, sa * L.rRimOuter * 0.94],
            [ca * L.rConeMid * 0.98 - sa * sw, L.plinthH + L.ventH * 0.52, sa * L.rConeMid * 0.98 + ca * sw],
            [ca * L.rConeBase * 0.92 + sa * sw * 0.6, L.plinthH + L.apronH * 0.85, sa * L.rConeBase * 0.92 - ca * sw * 0.6],
            [ca * L.rApron * 0.92, L.plinthH + 0.03 * S, sa * L.rApron * 0.92]
        ];
        const vRadii = [0.042 * S, 0.036 * S, 0.032 * S, 0.038 * S, 0.024 * S];
        const veinGeo = makeTaperedTube(pts, vRadii, lodSeg(14, 10), 6, { profile: 'd_trim', aspect: 0.72, capEnds: true });
        const veinMesh = makeMesh(`vent_lava_vein_${v + 1}`, veinGeo, matMagma, false);
        animGroup.add(veinMesh);
    }

    // 7. Glossy Obsidian Glass Shards (back & flank silhouettes for roughness contrast)
    const shardSpecs = [
        { ang: 1.95, dist: 0.84, h: 0.56, w: 0.16, d: 0.12, tilt: 0.34 },
        { ang: 3.55, dist: 0.86, h: 0.62, w: 0.18, d: 0.13, tilt: 0.30 },
        { ang: 4.35, dist: 0.88, h: 0.44, w: 0.15, d: 0.11, tilt: 0.38 },
        { ang: 5.95, dist: 0.85, h: 0.50, w: 0.16, d: 0.11, tilt: 0.32 }
    ];
    for (let i = 0; i < shardSpecs.length; i++) {
        const sh = shardSpecs[i];
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(sh.w * S, sh.h * S, sh.d * S, 0.025 * S, 1, 2.2, 0.45)));
        const shard = makeMesh(`vent_obsidian_shard_${i + 1}`, sGeo, matObsidian);
        shard.position.set(Math.cos(sh.ang) * sh.dist * S, L.plinthH + sh.h * S * 0.36, Math.sin(sh.ang) * sh.dist * S);
        shard.rotation.set(Math.sin(sh.ang) * sh.tilt, -sh.ang, -Math.cos(sh.ang) * sh.tilt);
        animGroup.add(shard);
    }

    // 8. Structure Knob: Asymmetric Side Fumarole, Sulfur Crystal Cluster & Porous Pumice Boulder
    if (hasSulfurSpireAndCrust) {
        const fx = 0.76 * S, fz = 0.28 * S;
        const sideProf = [
            [0, 0],
            [L.rSideBase, 0],
            [L.rSideBase * 0.74, L.sideH * 0.55],
            [L.rSideBase * 0.54, L.sideH * 0.94],
            [L.rSideBase * 0.42, L.sideH],
            [L.rSideBase * 0.26, L.sideH - 0.14 * S],
            [0, L.sideH - 0.16 * S]
        ];
        const sideConeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(sideProf, 10)));
        const sideFumarole = markNamedPart(makeMesh('vent_side_fumarole', sideConeGeo, matCrust));
        sideFumarole.position.set(fx, L.plinthH * 0.55, fz);
        sideFumarole.rotation.set(0.06, 0.4, -0.1);
        animGroup.add(sideFumarole);

        const sideCoreGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 73 });
        const sideCore = makeMesh('vent_side_magma_core', sideCoreGeo, matMagma, false);
        sideCore.position.set(fx + 0.05 * S, L.plinthH * 0.55 + L.sideH - 0.11 * S, fz + 0.03 * S);
        animGroup.add(sideCore);

        const crystalSpecs = [
            { x: -0.78, z: 0.42, h: 0.48, r: 0.11, rx: 0.22, rz: 0.28 },
            { x: -0.66, z: 0.58, h: 0.36, r: 0.09, rx: 0.34, rz: 0.16 },
            { x: -0.88, z: 0.24, h: 0.32, r: 0.085, rx: 0.14, rz: 0.36 },
            { x: -0.72, z: 0.32, h: 0.26, r: 0.075, rx: -0.18, rz: 0.24 }
        ];
        for (let c = 0; c < crystalSpecs.length; c++) {
            const cr = crystalSpecs[c];
            const ch = cr.h * S, rC = cr.r * S;
            const crProf = [
                [0, 0],
                [rC * 0.86, 0],
                [rC, ch * 0.68],
                [rC * 0.62, ch * 0.88],
                [0, ch]
            ];
            const crGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crProf, 6)));
            const crystal = makeMesh(`vent_sulfur_crystal_${c + 1}`, crGeo, matSulfur);
            crystal.position.set(cr.x * S, L.plinthH * 0.68, cr.z * S);
            crystal.rotation.set(cr.rx, c * 0.8, cr.rz);
            animGroup.add(crystal);
        }

        const pumiceGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0.16 * S, 0], r: 0.26 * S },
            { op: 'add', pos: [0.16 * S, 0.11 * S, 0.08 * S], r: 0.19 * S },
            { op: 'add', pos: [-0.14 * S, 0.12 * S, -0.09 * S], r: 0.18 * S },
            { op: 'sub', pos: [0.06 * S, 0.24 * S, 0.14 * S], r: 0.11 * S },
            { op: 'sub', pos: [-0.12 * S, 0.22 * S, 0.06 * S], r: 0.09 * S }
        ], { resolution: 14, blend: 0.06 * S, noiseAmp: 0.025 * S, seed: 89 })));
        const pumiceBoulder = markNamedPart(makeMesh('vent_pumice_boulder', pumiceGeo, matCrust));
        pumiceBoulder.position.set(-0.66 * S, L.plinthH * 0.62, -0.62 * S);
        pumiceBoulder.rotation.y = 0.7;
        animGroup.add(pumiceBoulder);
    }

    // 9. Eruption Stage Dynamics & Zeroed VFX Spinner Pivot
    if (eruptionStage === 'dormant') {
        const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.05, seed: 121 })));
        const dormantCap = markNamedPart(makeMesh('vent_dormant_cap', capGeo, matObsidian));
        dormantCap.position.set(0.02 * S, L.magmaY + 0.04 * S, -0.02 * S);
        animGroup.add(dormantCap);
    } else {
        const bubble1Geo = makeSmoothBlob(0.12 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.0, seed: 141 });
        const bubble1 = markNamedPart(makeMesh('vent_magma_bubble_1', bubble1Geo, matMagma, false));
        bubble1.position.set(0.04 * S, L.magmaY + 0.06 * S, 0.04 * S);
        animGroup.add(bubble1);

        const beaconCorePivot = mountPivotAtLocal('beacon_core_pivot', animGroup, [0, L.craterRimY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: eruptionStage === 'surging' ? 22 : 12, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.8 }
        });

        const ringGeo = makeShockwaveRingGeo(L.rCraterInner * 0.72, L.rRimOuter * 1.04, 0.14 * S, {
            radialSeg: lodSeg(20, 12), ringSeg: 2, waveCount: 5, waveAmp: 0.03 * S
        });
        const heatRing = markNamedPart(makeMesh('vent_heat_ring', ringGeo, matHeatVfx, false));
        heatRing.position.set(0, 0.14 * S, 0);
        heatRing.receiveShadow = false;
        heatRing.userData.allowFloat = true;
        beaconCorePivot.add(heatRing);

        const emberCount = eruptionStage === 'surging' ? 5 : 3;
        for (let e = 0; e < emberCount; e++) {
            const eAng = (e / emberCount) * Math.PI * 2 + 0.4;
            const eRad = (0.12 + (e % 2) * 0.11) * S;
            const eY = (0.24 + e * 0.12) * S;
            const eGeo = makeSmoothBlob((0.042 + (e % 2) * 0.014) * S, { wSeg: 7, hSeg: 5, amp: 0.16, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9, seed: 200 + e * 13 });
            const ember = makeMesh(`vent_ember_${e + 1}`, eGeo, matMagma, false);
            ember.position.set(Math.cos(eAng) * eRad, eY, Math.sin(eAng) * eRad);
            ember.userData.allowFloat = true;
            beaconCorePivot.add(ember);
        }

        if (eruptionStage === 'surging') {
            const vortexGeo = makeErodedVortexGeo(L.rCraterInner * 0.62, L.rRimOuter * 0.95, 0.56 * S, {
                radialSeg: lodSeg(16, 10), heightSeg: 6, twistTurns: 0.65, waistPinch: 0.2
            });
            const heatVortex = markNamedPart(makeMesh('vent_heat_vortex', vortexGeo, matHeatVfx, false));
            heatVortex.position.set(0, 0.06 * S, 0);
            heatVortex.receiveShadow = false;
            heatVortex.userData.allowFloat = true;
            beaconCorePivot.add(heatVortex);

            for (const [ti, sx, sz] of [[1, 1, 0.45], [2, -0.85, -0.6]]) {
                const arcPts = [
                    [sx * 0.06 * S, L.magmaY + 0.02 * S, sz * 0.06 * S],
                    [sx * 0.15 * S, L.craterRimY + 0.24 * S, sz * 0.14 * S],
                    [sx * 0.28 * S, L.craterRimY + 0.34 * S, sz * 0.24 * S],
                    [sx * 0.36 * S, L.craterRimY + 0.16 * S, sz * 0.30 * S]
                ];
                const arcGeo = makeTaperedTube(arcPts, [0.065 * S, 0.052 * S, 0.036 * S, 0.018 * S], lodSeg(12, 8), 6, { capEnds: true });
                const tongue = makeMesh(`vent_lava_geyser_${ti}`, arcGeo, matMagma, false);
                animGroup.add(tongue);
            }
        }
    }

    addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.craterRimY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, L.craterRimY + 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status', 'vfx_thruster'] });

    addAutoCollider(basePlinth, { name: 'col_vent_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(mainCone, { name: 'col_vent_cone', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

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