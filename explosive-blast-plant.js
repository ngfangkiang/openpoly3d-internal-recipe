// Asset: explosive_blast_plant | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Blueprint: Pressurized volcanic blast-pod flora on basalt diorama plinth with calyx rosette, glowing core vent, and optional satellite buds.
export const meta = {
    id: 'explosive_blast_plant',
    name: 'Explosive Blast Plant',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_hazard', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['plant', 'flora', 'explosive', 'blast', 'volcanic', 'hazard', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'magma_crimson', options: ['magma_crimson', 'plasma_cyan', 'venom_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        petalCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasVolatileSporePods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magma Blast Pod', values: { colorway: 'magma_crimson', accentColor: '', podScale: 1.0, petalCount: 6, hasVolatileSporePods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dormant Sprout', values: { colorway: 'magma_crimson', accentColor: '', podScale: 0.8, petalCount: 4, hasVolatileSporePods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Overcharged Cluster', values: { colorway: 'venom_amber', accentColor: '', podScale: 1.25, petalCount: 8, hasVolatileSporePods: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Plasma Detonation', values: { colorway: 'plasma_cyan', accentColor: '#00E5FF', podScale: 1.1, petalCount: 6, hasVolatileSporePods: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Solo Crown Bloom', values: { colorway: 'venom_amber', accentColor: '#FF9E2C', podScale: 1.15, petalCount: 8, hasVolatileSporePods: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['volcanic_magma_vent', 'charred_obsidian_boulder', 'glowing_ember_mushroom', 'blast_shockwave_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['magma_crimson', 'plasma_cyan', 'venom_amber'], 'magma_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podScale = clamp(options.podScale, 0.8, 1.25, 1.0);
    const petalCount = clampInt(options.petalCount, 4, 8, 6);
    const hasVolatileSporePods = options.hasVolatileSporePods !== undefined ? Boolean(options.hasVolatileSporePods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, podScale, petalCount, hasVolatileSporePods, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        magma_crimson: { petal: '#2E634D', pod: '#A82E3A', stalk: '#5E3F2C', basalt: '#454B54', soil: '#312C32', thorn: '#EAD8BC', glow: '#FF7B24' },
        plasma_cyan: { petal: '#2A4E6E', pod: '#4B3A78', stalk: '#474354', basalt: '#3F4756', soil: '#292C38', thorn: '#DCE8F2', glow: '#00E5FF' },
        venom_amber: { petal: '#3F6B35', pod: '#9C541E', stalk: '#5A452A', basalt: '#4A4944', soil: '#332F28', thorn: '#F0DFB8', glow: '#FFB82E' }
    };
    const pal = PALETTES[colorway] || PALETTES.magma_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        podScale,
        petalCount,
        hasVolatileSporePods,
        rPlinth: 0.72 * S,
        plinthH: 0.16 * S,
        rStalk: 0.14 * S,
        stalkH: 0.34 * S * (0.88 + 0.12 * podScale),
        rPod: 0.33 * S * podScale,
        podH: 0.56 * S * podScale,
        podCenterY: (0.16 + 0.34 * (0.88 + 0.12 * podScale) + 0.22 * podScale) * S,
        rVent: 0.13 * S * podScale,
        ventH: 0.14 * S * podScale,
        petalLen: 0.52 * S * (0.9 + 0.1 * podScale),
        rBud: 0.11 * S * podScale
    });

    const matBasalt = makeMat('mat_plant_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.89, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_plant_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.02, microKind: 'stone', aoBottom: 0.52
    });
    const matStalk = makeMat('mat_plant_stalk', 'wood_natural', {
        color: pal.stalk, roughness: 0.76, metalness: 0.03, microKind: 'bark'
    });
    const matPetal = makeMat('mat_plant_petal', 'primary_surface', {
        color: pal.petal, roughness: 0.48, metalness: 0.04, aoMode: 'warm'
    });
    const matPod = makeMat('mat_plant_pod', 'secondary_trim', {
        color: pal.pod, roughness: 0.36, metalness: 0.08, clearcoat: 0.24, clearcoatRoughness: 0.32
    });
    const matThorn = makeMat('mat_plant_thorn', 'organic_skin', {
        color: pal.thorn, roughness: 0.46, metalness: 0.04, microKind: 'horn_bone'
    });
    const matCollar = makeMat('mat_plant_collar', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matCore = makeMat('mat_plant_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.35, pulseAmpRange: [0.85, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.magma_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plant_petal) matByName.mat_plant_petal.color.set(p.petal);
        if (matByName.mat_plant_pod) matByName.mat_plant_pod.color.set(p.pod);
        if (matByName.mat_plant_stalk) matByName.mat_plant_stalk.color.set(p.stalk);
        if (matByName.mat_plant_basalt) matByName.mat_plant_basalt.color.set(p.basalt);
        if (matByName.mat_plant_soil) matByName.mat_plant_soil.color.set(p.soil);
        if (matByName.mat_plant_thorn) matByName.mat_plant_thorn.color.set(p.thorn);
        if (matByName.mat_plant_core) {
            matByName.mat_plant_core.color.set(g);
            setDayEmissive(matByName.mat_plant_core, g, 0.38);
            setNightEmissive(matByName.mat_plant_core, g, 1.65);
        }
    });

    // 1. Stepped Volcanic Diorama Plinth & Ash Mound (base bottom cleanly at y = 0)
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.32],
        [L.rPlinth * 0.95, L.plinthH * 0.85],
        [L.rPlinth * 0.86, L.plinthH],
        [0, L.plinthH]
    ];
    const plinth = markNamedPart(makeMesh('blast_plant_plinth', makeLatheProfile(plinthProfile, lodSeg(16, 12)), matBasalt));
    animGroup.add(plinth);

    const moundProfile = [
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.76, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.68, L.plinthH + 0.05 * S],
        [L.rPlinth * 0.42, L.plinthH + 0.11 * S],
        [0, L.plinthH + 0.12 * S]
    ];
    const soilMound = markNamedPart(makeMesh('blast_plant_mound', makeLatheProfile(moundProfile, lodSeg(14, 10)), matSoil));
    animGroup.add(soilMound);

    const fissureGeo = makeRoundedBox(0.18 * S, 0.028 * S, 0.042 * S, 0.01 * S, 1, 2.4);
    for (let f = 0; f < 3; f++) {
        const ang = (f / 3) * Math.PI * 2 + 0.45;
        const dist = L.rPlinth * 0.46;
        const fissure = makeMesh(`magma_fissure_${f}`, fissureGeo, matCore, false);
        fissure.position.set(Math.cos(ang) * dist, L.plinthH + 0.045 * S, Math.sin(ang) * dist);
        fissure.rotation.set(0, -ang + 0.35, 0.08);
        animGroup.add(fissure);
    }
    fissureGeo.dispose();

    // 2. Gnarled Vinyl Stalk & 1.6x Flared Root Buttresses
    const stalkBaseY = L.plinthH + 0.06 * S;
    const stalkTopY = L.podCenterY - L.podH * 0.36;
    const stalkProfile = [
        [0, stalkBaseY],
        [L.rStalk * 1.55, stalkBaseY],
        [L.rStalk * 1.18, stalkBaseY + (stalkTopY - stalkBaseY) * 0.35],
        [L.rStalk * 0.94, stalkBaseY + (stalkTopY - stalkBaseY) * 0.72],
        [L.rStalk * 1.28, stalkTopY + 0.04 * S],
        [0, stalkTopY + 0.04 * S]
    ];
    const stalkMesh = markNamedPart(makeMesh('blast_plant_stalk', makeLatheProfile(stalkProfile, lodSeg(14, 10)), matStalk));
    animGroup.add(stalkMesh);

    const rootCount = 5;
    for (let r = 0; r < rootCount; r++) {
        const ang = (r / rootCount) * Math.PI * 2 + (rand() - 0.5) * 0.22;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const reach = L.rPlinth * (0.58 + (r % 2) * 0.08);
        const pts = [
            [ca * L.rStalk * 0.55, stalkBaseY + 0.14 * S, sa * L.rStalk * 0.55],
            [ca * reach * 0.58, stalkBaseY + 0.08 * S, sa * reach * 0.58],
            [ca * reach, L.plinthH - 0.015 * S, sa * reach]
        ];
        const rootGeo = makeTaperedTube(pts, [L.rStalk * 0.44, L.rStalk * 0.32, L.rStalk * 0.14], lodSeg(10, 7), lodSeg(7, 6));
        const rootMesh = makeMesh(`root_buttress_${r}`, rootGeo, matStalk);
        animGroup.add(rootMesh);
    }

    // 3. Core Pivot & Pressurized Blast Pod (Primary Hero Silhouette)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.podCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 0, bobAmpMeters: 0.012 * S, bobHz: 1.35 }
    });

    const podProfile = [
        [0, -L.podH * 0.50],
        [L.rPod * 0.46, -L.podH * 0.48],
        [L.rPod * 0.88, -L.podH * 0.26],
        [L.rPod * 1.02, -L.podH * 0.02],
        [L.rPod * 0.94, L.podH * 0.24],
        [L.rPod * 0.62, L.podH * 0.44],
        [L.rPod * 0.34, L.podH * 0.50],
        [0, L.podH * 0.50]
    ];
    const podMesh = markNamedPart(makeMesh('blast_pod_body', makeLatheProfile(podProfile, lodSeg(18, 12)), matPod));
    corePivot.add(podMesh);

    // Armored Equatorial Collar & Pressure Vent Nozzle
    const ventBaseY = L.podH * 0.44;
    const collarProfile = [
        [0, ventBaseY - 0.03 * S],
        [L.rVent * 1.42, ventBaseY - 0.03 * S],
        [L.rVent * 1.48, ventBaseY + 0.03 * S],
        [L.rVent * 1.18, ventBaseY + L.ventH * 0.55],
        [L.rVent * 1.32, ventBaseY + L.ventH],
        [L.rVent * 0.92, ventBaseY + L.ventH],
        [L.rVent * 0.82, ventBaseY + 0.02 * S],
        [0, ventBaseY + 0.02 * S]
    ];
    const ventCollar = markNamedPart(makeMesh('blast_vent_nozzle', bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, lodSeg(14, 10))), matCollar));
    corePivot.add(ventCollar);

    const ventCoreProfile = [
        [0, ventBaseY + 0.01 * S],
        [L.rVent * 0.78, ventBaseY + 0.01 * S],
        [L.rVent * 0.72, ventBaseY + L.ventH * 0.82],
        [L.rVent * 0.44, ventBaseY + L.ventH * 1.05],
        [0, ventBaseY + L.ventH * 1.12]
    ];
    const ventCore = markNamedPart(makeMesh('blast_vent_core', makeLatheProfile(ventCoreProfile, lodSeg(12, 8)), matCore, false));
    corePivot.add(ventCore);

    // Asymmetric Glowing Fuse Tendril & Spark Tip (Hero Asymmetry)
    const fusePts = [
        [0.02 * S, ventBaseY + L.ventH * 0.85, 0.01 * S],
        [0.10 * S * podScale, ventBaseY + L.ventH + 0.14 * S * podScale, 0.06 * S],
        [0.20 * S * podScale, ventBaseY + L.ventH + 0.19 * S * podScale, 0.03 * S],
        [0.26 * S * podScale, ventBaseY + L.ventH + 0.12 * S * podScale, -0.02 * S]
    ];
    const fuseMesh = markNamedPart(makeMesh('blast_fuse_tendril', makeTaperedTube(fusePts, [0.032 * S, 0.024 * S, 0.018 * S, 0.012 * S], lodSeg(10, 7), lodSeg(6, 6)), matStalk));
    corePivot.add(fuseMesh);

    const sparkGeo = makeSmoothBlob(0.056 * S * podScale, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0 });
    const sparkTip = markNamedPart(makeMesh('blast_fuse_spark', sparkGeo, matCore, false));
    sparkTip.position.set(0.26 * S * podScale, ventBaseY + L.ventH + 0.12 * S * podScale, -0.02 * S);
    corePivot.add(sparkTip);

    // Raised Pod Ribs, Glowing Pressure Blisters & Fleshy Calyx Petals (Driven by petalCount)
    const blisterGeo = makeSmoothBlob(0.052 * S * podScale, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.9 });
    const thornGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.008 * S], [0.014 * S, 0.055 * S], [0, 0.095 * S]], lodSeg(7, 6));

    for (let i = 0; i < L.petalCount; i++) {
        const ang = (i / L.petalCount) * Math.PI * 2 + 0.26;
        const ca = Math.cos(ang), sa = Math.sin(ang);

        // Pod armor rib hugging pod exterior
        const ribPts = [
            [ca * L.rPod * 0.44, -L.podH * 0.44, sa * L.rPod * 0.44],
            [ca * L.rPod * 0.94, -L.podH * 0.16, sa * L.rPod * 0.94],
            [ca * L.rPod * 0.96, L.podH * 0.16, sa * L.rPod * 0.96],
            [ca * L.rVent * 1.15, ventBaseY + 0.02 * S, sa * L.rVent * 1.15]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.026 * S, 0.036 * S, 0.032 * S, 0.022 * S], lodSeg(10, 7), lodSeg(6, 6));
        const ribMesh = makeMesh(`pod_armor_rib_${i}`, ribGeo, matPetal);
        corePivot.add(ribMesh);

        // Glowing pressure blister nestled between ribs
        const midAng = ang + Math.PI / L.petalCount;
        const bDist = L.rPod * 0.93;
        const blister = makeMesh(`pod_pressure_blister_${i}`, blisterGeo, matCore, false);
        blister.position.set(Math.cos(midAng) * bDist, (i % 2 === 0 ? 0.04 : -0.05) * S * podScale, Math.sin(midAng) * bDist);
        blister.rotation.set(0, -midAng, 0);
        corePivot.add(blister);

        // Thick sculpted vinyl calyx petal flaring outward around pod base
        const pLen = L.petalLen * (i % 2 === 0 ? 1.0 : 0.88);
        const petalPts = [
            [ca * L.rStalk * 0.72, stalkTopY - 0.02 * S, sa * L.rStalk * 0.72],
            [ca * (L.rPod * 0.95 + pLen * 0.25), stalkTopY + 0.06 * S, sa * (L.rPod * 0.95 + pLen * 0.25)],
            [ca * (L.rPod * 0.95 + pLen * 0.68), stalkTopY + 0.01 * S, sa * (L.rPod * 0.95 + pLen * 0.68)],
            [ca * (L.rPod * 0.95 + pLen), stalkTopY - 0.10 * S, sa * (L.rPod * 0.95 + pLen)]
        ];
        const petalGeo = makeTaperedTube(
            petalPts,
            [0.065 * S, 0.095 * S, 0.072 * S, 0.018 * S],
            lodSeg(10, 8),
            lodSeg(7, 6),
            { profile: 'ribbon', aspect: 0.38, normalHint: [0, 1, 0] }
        );
        const petalMesh = makeMesh(`calyx_petal_${i}`, petalGeo, matPetal);
        animGroup.add(petalMesh);

        // Pale bone/horn thorn stud on outer petal spine
        const thorn = makeMesh(`petal_thorn_${i}`, thornGeo, matThorn);
        const tDist = L.rPod * 0.95 + pLen * 0.56;
        thorn.position.set(ca * tDist, stalkTopY + 0.03 * S, sa * tDist);
        thorn.rotation.set(sa * 0.42, 0, -ca * 0.42);
        animGroup.add(thorn);
    }
    blisterGeo.dispose();
    thornGeo.dispose();

    // 4. Grounded Basalt Collar Shards (Clamped strictly inside plinth footprint)
    const rockSpecs = [
        { ang: -2.35, dist: L.rPlinth * 0.56, r: 0.14 * S, sy: 1.15 },
        { ang: 2.15, dist: L.rPlinth * 0.52, r: 0.12 * S, sy: 0.95 },
        { ang: -0.75, dist: L.rPlinth * 0.54, r: 0.11 * S, sy: 0.85 }
    ];
    for (let k = 0; k < rockSpecs.length; k++) {
        const rs = rockSpecs[k];
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rs.r, { wSeg: 7, hSeg: 5, amp: 0.18, scaleX: 1.15, scaleY: rs.sy, scaleZ: 1.0, seed: 19 + k })));
        const rock = makeMesh(`basalt_shard_${k}`, rGeo, matBasalt);
        rock.position.set(Math.cos(rs.ang) * rs.dist, L.plinthH + rs.r * rs.sy * 0.42, Math.sin(rs.ang) * rs.dist);
        rock.rotation.set((rand() - 0.5) * 0.14, rs.ang + 0.5, (rand() - 0.5) * 0.14);
        animGroup.add(rock);
    }

    // 5. Optional Volatile Spore Pods & Volcanic Hazard Cairn (Structure Knob)
    if (L.hasVolatileSporePods) {
        const budConfigs = [
            { ang: 0.92, reach: L.rPlinth * 0.52, h: 0.42 * S, r: L.rBud * 1.12 },
            { ang: -1.95, reach: L.rPlinth * 0.48, h: 0.36 * S, r: L.rBud * 0.95 },
            { ang: 2.95, reach: L.rPlinth * 0.46, h: 0.32 * S, r: L.rBud * 0.86 }
        ];
        const budGlowGeo = makeSmoothBlob(0.036 * S * podScale, { wSeg: 8, hSeg: 6, amp: 0.08 });
        for (let b = 0; b < budConfigs.length; b++) {
            const cfg = budConfigs[b];
            const ca = Math.cos(cfg.ang), sa = Math.sin(cfg.ang);
            const stemPts = [
                [ca * L.rStalk * 0.65, stalkBaseY + 0.08 * S, sa * L.rStalk * 0.65],
                [ca * cfg.reach * 0.72, stalkBaseY + cfg.h * 0.62, sa * cfg.reach * 0.72],
                [ca * cfg.reach, stalkBaseY + cfg.h, sa * cfg.reach]
            ];
            const stemMesh = makeMesh(`spore_bud_stem_${b}`, makeTaperedTube(stemPts, [0.034 * S, 0.026 * S, 0.022 * S], lodSeg(8, 6), lodSeg(6, 6)), matStalk);
            animGroup.add(stemMesh);

            const budGeo = makeSmoothBlob(cfg.r, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 0.92, scaleY: 1.24, scaleZ: 0.92, seed: 41 + b });
            const budMesh = markNamedPart(makeMesh(`volatile_spore_pod_${b}`, budGeo, matPod));
            budMesh.position.set(ca * cfg.reach, stalkBaseY + cfg.h + cfg.r * 0.65, sa * cfg.reach);
            budMesh.rotation.set(sa * 0.25, 0, -ca * 0.25);
            animGroup.add(budMesh);

            const budTip = makeMesh(`spore_pod_glow_${b}`, budGlowGeo, matCore, false);
            budTip.position.set(ca * (cfg.reach + cfg.r * 0.18), stalkBaseY + cfg.h + cfg.r * 1.48, sa * (cfg.reach + cfg.r * 0.18));
            animGroup.add(budTip);
        }
        budGlowGeo.dispose();

        // Asymmetric Carved Hazard Cairn Stone with 512px Warning Rune Decal
        const cairnW = 0.24 * S, cairnH = 0.28 * S, cairnD = 0.12 * S;
        const cairnStone = markNamedPart(makeMesh('hazard_cairn_stone', bakeConvexEdgeHighlight(makeRoundedBox(cairnW, cairnH, cairnD, 0.03 * S, 2, 2.4, 0.86)), matBasalt));
        cairnStone.position.set(-0.34 * S, L.plinthH + cairnH * 0.44, 0.34 * S);
        cairnStone.rotation.set(-0.08, -0.46, 0.05);
        animGroup.add(cairnStone);

        const runeDecalMat = makeCanvasDecal('mat_blast_hazard_rune', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
            ctx2d.fillStyle = '#262A30';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = w * 0.045;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            for (let p = 0; p < 8; p++) {
                const a = (p / 8) * Math.PI * 2 - Math.PI * 0.5;
                const rad = p % 2 === 0 ? r * 0.62 : r * 0.26;
                const px = cx + Math.cos(a) * rad;
                const py = cy + Math.sin(a) * rad;
                if (p === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
            }
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('!', cx, cy + w * 0.01, w * 0.4);
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.1, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

        mountSurfaceDecal('hazard_cairn_rune', cairnStone, runeDecalMat, [cairnW * 0.68, cairnW * 0.68], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    addSocket('vfx_emitter', corePivot, [0, ventBaseY + L.ventH * 0.9, 0], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.92], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_blast_plant_main', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(plinth, { name: 'col_blast_plant_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}