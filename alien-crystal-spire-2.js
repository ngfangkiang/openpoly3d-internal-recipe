// Asset: alien_crystal_spire | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Faceted bioluminescent exoplanet crystal spire with basalt plinth, satellite cluster, rune stele, and resonance halo.

export const meta = {
    id: 'alien_crystal_spire',
    name: 'Alien Crystal Spire',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_formation', 'bioluminescent_glow', 'equippable_sockets'],
    sceneTags: ['alien', 'crystal', 'spire', 'exoplanet', 'biome', 'mineral', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'xenon_cyan', options: ['xenon_cyan', 'nebula_magenta', 'solar_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 5.2, min: 3.8, max: 6.6, step: 0.4 },
        clusterCount: { type: 'integer', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasEnergyRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Xenon Resonance Spire', values: { colorway: 'xenon_cyan', accentColor: '', spireHeight: 5.2, clusterCount: 5, hasEnergyRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Shard Outcrop', values: { colorway: 'xenon_cyan', accentColor: '', spireHeight: 3.8, clusterCount: 3, hasEnergyRings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Exoplanet Obelisk', values: { colorway: 'nebula_magenta', accentColor: '', spireHeight: 6.6, clusterCount: 7, hasEnergyRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Surge', values: { colorway: 'xenon_cyan', accentColor: '#00E5FF', spireHeight: 5.2, clusterCount: 6, hasEnergyRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Twin-Tier Cluster', values: { colorway: 'solar_amber', accentColor: '#FF9E2C', spireHeight: 4.6, clusterCount: 7, hasEnergyRings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_spore_tree', 'alien_basalt_arch', 'alien_crystal_cluster_scatter', 'alien_research_outpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeSmoothBlob, makeTaperedTube, makeStrutBetween, wrapRibbonOnSurface,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, mountPivotAtLocal, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['xenon_cyan', 'nebula_magenta', 'solar_amber'], 'xenon_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 3.8, 6.6, 5.2);
    const clusterCount = clampInt(options.clusterCount, 3, 7, 5);
    const hasEnergyRings = options.hasEnergyRings !== undefined ? Boolean(options.hasEnergyRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, clusterCount, hasEnergyRings, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        xenon_cyan: {
            basalt: '#383C4C', lichen: '#2C636E', collar: '#4A5468', alloy: '#8EA2B8',
            crystalMain: '#1E90B8', crystalSub: '#2A5B9E', glow: '#00E5FF'
        },
        nebula_magenta: {
            basalt: '#3D344A', lichen: '#56346E', collar: '#524466', alloy: '#B098C4',
            crystalMain: '#B82E8A', crystalSub: '#6B2A9E', glow: '#FF3B9A'
        },
        solar_amber: {
            basalt: '#423836', lichen: '#665230', collar: '#5E4E42', alloy: '#C8A05A',
            crystalMain: '#D47B26', crystalSub: '#9E4624', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.xenon_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.88 * S,
        plinthH: 0.44 * S,
        rCollar1: 1.18 * S,
        collar1H: 0.26 * S,
        rCollar2: 0.86 * S,
        collar2H: 0.24 * S,
        spireBaseY: 0.28 * S,
        spireH: spireHeight * S,
        rSpireBase: 0.56 * S,
        rSpireMid: 0.66 * S,
        rSpireShoulder: 0.52 * S,
        spireTiltX: 0.032,
        spireTiltZ: -0.052,
        clusterCount,
        hasEnergyRings
    });

    const matBasalt = makeMat('mat_spire_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.04,
        microKind: 'stone', aoBottom: 0.54, weathering: roleProfile.weatheringPreset
    });
    const matLichen = makeMat('mat_spire_lichen', 'primary_surface', {
        color: pal.lichen, roughness: 0.82, metalness: 0.02,
        microKind: 'stone', aoBottom: 0.62
    });
    const matCollar = makeMat('mat_spire_collar', 'secondary_trim', {
        color: pal.collar, roughness: 0.46, metalness: 0.22,
        microKind: 'panel_lines'
    });
    const matAlloy = makeMat('mat_spire_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystalMain = makeMat('mat_spire_crystal_main', 'primary_surface', {
        color: pal.crystalMain, roughness: 0.14, metalness: 0.18,
        clearcoat: 0.85, clearcoatRoughness: 0.12, aoMode: 'cool', aoBottom: 0.68
    });
    const matCrystalSub = makeMat('mat_spire_crystal_sub', 'secondary_trim', {
        color: pal.crystalSub, roughness: 0.18, metalness: 0.15,
        clearcoat: 0.72, clearcoatRoughness: 0.16, aoMode: 'cool', aoBottom: 0.64
    });
    const matCore = makeMat('mat_spire_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.75, pulseAmpRange: [0.85, 1.25] });

    const matRuneDecal = makeCanvasDecal('mat_spire_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: pal.collar, primaryColor: glowHex, accentColor: pal.alloy
        });
    }, {
        width: 512, height: 512, roughness: 0.32, metalness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.xenon_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spire_basalt) matByName.mat_spire_basalt.color.set(p.basalt);
        if (matByName.mat_spire_lichen) matByName.mat_spire_lichen.color.set(p.lichen);
        if (matByName.mat_spire_collar) matByName.mat_spire_collar.color.set(p.collar);
        if (matByName.mat_spire_alloy) matByName.mat_spire_alloy.color.set(p.alloy);
        if (matByName.mat_spire_crystal_main) matByName.mat_spire_crystal_main.color.set(p.crystalMain);
        if (matByName.mat_spire_crystal_sub) matByName.mat_spire_crystal_sub.color.set(p.crystalSub);
        if (matByName.mat_spire_core_glow) {
            matByName.mat_spire_core_glow.color.set(g);
            setDayEmissive(matByName.mat_spire_core_glow, g, 0.32);
            setNightEmissive(matByName.mat_spire_core_glow, g, 1.55);
        }
        if (matByName.mat_spire_rune_decal) {
            setDayEmissive(matByName.mat_spire_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_spire_rune_decal, g, 0.95);
        }
    });

    // 1. Primary Basalt Plinth & Stepped Alien Collars
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.96, L.plinthH * 0.68],
        [L.rPlinth * 0.84, L.plinthH],
        [0, L.plinthH]
    ], 8)), 0.12);
    const plinthMesh = markNamedPart(makeMesh('spire_basalt_plinth', plinthGeo, matBasalt));
    animGroup.add(plinthMesh);

    const collar1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rCollar1, 0],
        [L.rCollar1 * 0.92, L.collar1H * 0.72],
        [L.rCollar1 * 0.82, L.collar1H],
        [0, L.collar1H]
    ], 6)), 0.12);
    const collar1Mesh = markNamedPart(makeMesh('spire_collar_tier1', collar1Geo, matCollar));
    collar1Mesh.position.y = L.plinthH - 0.04 * S;
    animGroup.add(collar1Mesh);

    const collar2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rCollar2, 0],
        [L.rCollar2 * 0.88, L.collar2H * 0.78],
        [L.rCollar2 * 0.74, L.collar2H],
        [0, L.collar2H]
    ], 6)), 0.14);
    const collar2Mesh = markNamedPart(makeMesh('spire_collar_tier2', collar2Geo, matCollar));
    collar2Mesh.position.y = L.plinthH + L.collar1H - 0.08 * S;
    collar2Mesh.rotation.y = Math.PI / 6;
    animGroup.add(collar2Mesh);

    // 2. Sculpted Basalt Outcrop Boulders & Alien Lichen Pads (strictly clamped inside plinth)
    const boulderSpecs = [
        [0.48, 0.34, 1.05, 0.42, 0.16, 0.25],
        [-0.95, 0.42, 0.82, 0.38, 0.18, -0.4],
        [1.08, 0.38, -0.58, 0.44, 0.17, 0.9],
        [-0.86, 0.40, -0.92, 0.40, 0.16, 1.4],
        [0.12, 0.36, -1.16, 0.36, 0.15, -1.1]
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const [bx, by, bz, rB, yEmbed, ry] = boulderSpecs[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rB * S, {
            wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.12, seed: 31 + i * 17
        })), 0.10);
        const bMesh = makeMesh(`spire_basalt_rock_${i + 1}`, bGeo, matBasalt);
        bMesh.position.set(bx * S, Math.max(0.24 * S, by * S - yEmbed * S), bz * S);
        bMesh.rotation.set((rand() - 0.5) * 0.12, ry, (rand() - 0.5) * 0.12);
        animGroup.add(bMesh);
    }

    const lichenCoords = [
        [-0.62 * S, L.plinthH + 0.06 * S, 1.18 * S, 0.32 * S],
        [1.14 * S, L.plinthH + 0.05 * S, 0.62 * S, 0.28 * S],
        [-1.12 * S, L.plinthH + 0.05 * S, -0.34 * S, 0.30 * S]
    ];
    for (let i = 0; i < lichenCoords.length; i++) {
        const [lx, ly, lz, rL] = lichenCoords[i];
        const lGeo = makeSmoothBlob(rL, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.48, scaleZ: 1.15, seed: 73 + i * 11 });
        const lMesh = makeMesh(`spire_lichen_pad_${i + 1}`, lGeo, matLichen);
        lMesh.position.set(lx, ly, lz);
        animGroup.add(lMesh);
    }

    // 3. Hero Central Faceted Crystal Spire & Localized Core Veins
    const evalSpireRadius = (y) => {
        const t = Math.max(0, Math.min(1, y / L.spireH));
        if (t < 0.24) return L.rSpireBase + (L.rSpireMid - L.rSpireBase) * (t / 0.24);
        if (t < 0.76) return L.rSpireMid + (L.rSpireShoulder - L.rSpireMid) * ((t - 0.24) / 0.52);
        return L.rSpireShoulder * (1 - (t - 0.76) / 0.24);
    };

    const heroCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rSpireBase, 0],
        [L.rSpireMid, L.spireH * 0.24],
        [L.rSpireMid * 0.93, L.spireH * 0.52],
        [L.rSpireShoulder, L.spireH * 0.76],
        [L.rSpireShoulder * 0.38, L.spireH * 0.91],
        [0, L.spireH]
    ], 6)), 0.16);
    const heroSpire = markNamedPart(makeMesh('spire_hero_crystal', heroCrystalGeo, matCrystalMain));
    heroSpire.position.set(0, L.spireBaseY, 0);
    heroSpire.rotation.set(L.spireTiltX, 0.22, L.spireTiltZ);
    animGroup.add(heroSpire);

    for (let v = 0; v < 3; v++) {
        const ang = v * ((Math.PI * 2) / 3) + 0.18;
        const veinPts = [];
        const veinRadii = [];
        const yMin = L.spireH * 0.18;
        const yMax = L.spireH * 0.80;
        for (let k = 0; k <= 6; k++) {
            const u = k / 6;
            const y = yMin + (yMax - yMin) * u;
            const r = evalSpireRadius(y) * 0.92 + 0.022 * S;
            const swirl = ang + Math.sin(u * Math.PI) * 0.14;
            veinPts.push([Math.cos(swirl) * r, y, Math.sin(swirl) * r]);
            veinRadii.push((0.028 + Math.sin(u * Math.PI) * 0.024) * S);
        }
        const veinGeo = makeTaperedTube(veinPts, veinRadii, 10, 5, { profile: 'blade_lock', capEnds: true });
        const veinMesh = makeMesh(`spire_energy_vein_${v + 1}`, veinGeo, matCore, false);
        heroSpire.add(veinMesh);
    }

    // 4. Secondary Satellite Crystal Cluster (clear of front +Z rune stele corridor)
    const shardStartAng = 0.62;
    const shardEndAng = Math.PI * 2 - 0.58;
    for (let i = 0; i < L.clusterCount; i++) {
        const frac = L.clusterCount > 1 ? i / (L.clusterCount - 1) : 0.5;
        const ang = shardStartAng + frac * (shardEndAng - shardStartAng) + (rand() - 0.5) * 0.10;
        const dist = (0.76 + (i % 2) * 0.18) * S;
        const shardH = L.spireH * (0.34 + ((i * 37) % 100) * 0.0024);
        const rShardBase = (0.20 + (i % 3) * 0.045) * S;
        const rShardMid = rShardBase * 1.18;

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rShardBase, 0],
            [rShardMid, shardH * 0.30],
            [rShardBase * 0.88, shardH * 0.74],
            [0, shardH]
        ], 6)), 0.14);
        const shardMat = i % 2 === 0 ? matCrystalSub : matCrystalMain;
        const shardMesh = makeMesh(`spire_satellite_shard_${i + 1}`, shardGeo, shardMat);
        const sx = Math.sin(ang) * dist;
        const sz = Math.cos(ang) * dist;
        shardMesh.position.set(sx, L.plinthH * 0.62, sz);

        const splayTilt = 0.24 + (i % 3) * 0.08;
        shardMesh.rotation.set(Math.cos(ang) * splayTilt, ang + 0.3, -Math.sin(ang) * splayTilt);
        animGroup.add(shardMesh);

        if (i % 2 === 0) {
            const tipGeo = makeFaceted(makeLatheProfile([
                [0, 0],
                [rShardBase * 0.52, 0],
                [0, shardH * 0.22]
            ], 6));
            const tipMesh = makeMesh(`spire_shard_tip_${i + 1}`, tipGeo, matCore, false);
            tipMesh.position.y = shardH * 0.80;
            shardMesh.add(tipMesh);
        }
    }

    // 5. Front Carved Relic Rune Stele (+Z Hero Focal Accent, strictly inside plinth)
    const steleBaseY = L.plinthH - 0.04 * S;
    const steleZ = L.rPlinth * 0.58;
    const steleMesh = markNamedPart(makeMesh('spire_rune_stele', makeRecessedPanel(
        0.74 * S, 1.06 * S, 0.24 * S, 0.09 * S, 0.08 * S, 0.022 * S
    ), matCollar));
    steleMesh.position.set(0.06 * S, steleBaseY + 0.50 * S, steleZ);
    steleMesh.rotation.set(-0.14, 0.06, 0);
    animGroup.add(steleMesh);

    const steleCap = makeMesh('spire_rune_stele_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.82 * S, 0.12 * S, 0.28 * S, 0.03 * S, 2, 2.4)), matAlloy);
    steleCap.position.set(0, 0.55 * S, 0);
    steleMesh.add(steleCap);

    mountSurfaceDecal('spire_rune_tablet_face', steleMesh, matRuneDecal, [0.50 * S, 0.78 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.006 * S, parent: steleMesh
    });

    // 6. Back-3/4 Asymmetric Stabilizer Buttress & Geode Pocket (Back & Top-Down Detail)
    const buttressX = -0.82 * S;
    const buttressZ = -0.96 * S;
    const buttressH = 1.62 * S;
    const buttressMesh = markNamedPart(makeMesh('spire_back_buttress', bakeConvexEdgeHighlight(
        makeRoundedBox(0.42 * S, buttressH, 0.48 * S, 0.05 * S, 2, 2.45, 0.84)
    ), matAlloy));
    buttressMesh.position.set(buttressX, L.plinthH + buttressH * 0.46, buttressZ);
    buttressMesh.rotation.set(0.18, 0.62, -0.14);
    animGroup.add(buttressMesh);

    makeStrutBetween('spire_buttress_strut_hi',
        [buttressX * 0.88, L.plinthH + buttressH * 0.76, buttressZ * 0.88],
        [-0.24 * S, L.spireBaseY + L.spireH * 0.34, -0.32 * S],
        [0.055 * S, 0.045 * S], matAlloy, { parent: animGroup, embed: 0.04 * S }
    );
    makeStrutBetween('spire_buttress_strut_lo',
        [buttressX * 0.92, L.plinthH + buttressH * 0.36, buttressZ * 0.92],
        [-0.36 * S, L.plinthH + L.collar1H + 0.14 * S, -0.44 * S],
        0.048 * S, matAlloy, { parent: animGroup, embed: 0.04 * S }
    );

    for (let g = 0; g < 3; g++) {
        const gH = (0.42 + g * 0.14) * S;
        const gGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.13 * S, gH * 0.45], [0, gH]
        ], 6)), 0.12);
        const gMesh = makeMesh(`spire_back_geode_${g + 1}`, gGeo, g === 1 ? matCore : matCrystalSub, g !== 1);
        gMesh.position.set((0.66 + g * 0.18) * S, L.plinthH + 0.02 * S, (-0.98 + g * 0.14) * S);
        gMesh.rotation.set(-0.28 - g * 0.08, g * 0.9, 0.22 - g * 0.12);
        animGroup.add(gMesh);
    }

    // 7. Optional Alien Energy Resonance Rings, Helical Ribbon & Beacon Core
    if (L.hasEnergyRings) {
        const ribbonGeo = wrapRibbonOnSurface(
            (y) => evalSpireRadius(y) * 0.94,
            L.spireH * 0.16,
            L.spireH * 0.72,
            { turns: 1.5, samples: 38, thickness: 0.042 * S, width: 0.088 * S, embed: 0.012 * S, startDeg: 25, profile: 'strap' }
        );
        const ribbonMesh = markNamedPart(makeMesh('spire_helical_ribbon', ribbonGeo, matAlloy));
        heroSpire.add(ribbonMesh);

        const clampRingY = L.plinthH + L.collar1H + L.collar2H + 0.34 * S;
        const rClamp = L.rSpireMid + 0.28 * S;
        const clampRingPts = [];
        for (let k = 0; k < 18; k++) {
            const a = (k / 18) * Math.PI * 2;
            clampRingPts.push([Math.cos(a) * rClamp, clampRingY, Math.sin(a) * rClamp]);
        }
        const clampRingGeo = makeTaperedTube(clampRingPts, 0.052 * S, 24, 6, { closed: true, profile: 'rect' });
        const clampRingMesh = markNamedPart(makeMesh('spire_lower_clamp_ring', clampRingGeo, matAlloy));
        animGroup.add(clampRingMesh);

        for (let c = 0; c < 3; c++) {
            const ca = c * ((Math.PI * 2) / 3) + Math.PI / 6;
            const px = Math.cos(ca) * rClamp;
            const pz = Math.sin(ca) * rClamp;
            makeStrutBetween(`spire_clamp_leg_${c + 1}`,
                [px, clampRingY - 0.02 * S, pz],
                [Math.cos(ca) * L.rCollar1 * 0.86, L.plinthH + L.collar1H * 0.55, Math.sin(ca) * L.rCollar1 * 0.86],
                0.045 * S, matAlloy, { parent: animGroup, embed: 0.03 * S }
            );
            const nodeGeo = makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 6, hSeg: 5, amp: 0.06 }));
            const nodeMesh = makeMesh(`spire_clamp_emitter_${c + 1}`, nodeGeo, matCore, false);
            nodeMesh.position.set(px * 1.04, clampRingY, pz * 1.04);
            animGroup.add(nodeMesh);
        }

        const beaconY = L.spireBaseY + L.spireH * 0.88;
        const beaconPivot = mountPivotAtLocal('beacon_core_pivot', animGroup, [0, beaconY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.65 }
        });

        const rHalo = L.rSpireShoulder + 0.42 * S;
        const haloPts = [];
        for (let k = 0; k < 18; k++) {
            const a = (k / 18) * Math.PI * 2;
            haloPts.push([Math.cos(a) * rHalo, 0, Math.sin(a) * rHalo]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.044 * S, 24, 6, { closed: true, profile: 'rect' });
        const haloMesh = markNamedPart(makeMesh('spire_resonance_halo', haloGeo, matAlloy));
        haloMesh.userData.allowFloat = true;
        beaconPivot.add(haloMesh);

        for (let f = 0; f < 3; f++) {
            const fa = f * ((Math.PI * 2) / 3);
            const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.36 * S, 0.16 * S, 0.025 * S, 2, 2.5, 0.72));
            const finMesh = makeMesh(`spire_halo_fin_${f + 1}`, finGeo, matCollar);
            finMesh.position.set(Math.cos(fa) * (rHalo + 0.05 * S), 0.04 * S, Math.sin(fa) * (rHalo + 0.05 * S));
            finMesh.rotation.y = -fa;
            finMesh.userData.allowFloat = true;
            beaconPivot.add(finMesh);
        }

        const apexGemGeo = makeFaceted(makeLatheProfile([
            [0, -0.24 * S],
            [0.14 * S, 0],
            [0, 0.28 * S]
        ], 6));
        const apexGem = markNamedPart(makeMesh('spire_apex_beacon_gem', apexGemGeo, matCore, false));
        apexGem.position.set(0, L.spireH * 0.12 + 0.44 * S, 0);
        apexGem.userData.allowFloat = true;
        beaconPivot.add(apexGem);
    }

    // 8. Standard #15 Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.92], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.spireBaseY + L.spireH + (L.hasEnergyRings ? 0.72 * S : 0.08 * S), 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('vfx_emitter', animGroup, [0, L.spireBaseY + L.spireH * 0.56, L.rSpireMid + 0.14 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(plinthMesh, { name: 'col_spire_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(heroSpire, { name: 'col_spire_shaft', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'architecture' });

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