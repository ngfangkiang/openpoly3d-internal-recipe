// Asset: meteor_rock | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted cratered meteorite boulder on a scorched impact plinth with molten/cosmic fissures, iron-nickel ore nodules, and optional crystal cluster & ejecta ring.

export const meta = {
    id: 'meteor_rock',
    name: 'Meteor Rock',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_scatter', 'impact_crater', 'night_glow', 'equippable_sockets'],
    sceneTags: ['meteor', 'rock', 'meteorite', 'crater', 'space', 'alien', 'boulder', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'cobalt_nebula', 'emerald_xeno'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        meteorRadius: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.90, step: 0.06 },
        hasCrystalCluster: { type: 'boolean', group: 'structure', default: true },
        hasImpactCraterRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Magma Meteor',
            values: { colorway: 'obsidian_magma', accentColor: '', meteorRadius: 0.72, hasCrystalCluster: true, hasImpactCraterRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Meteorite',
            values: { colorway: 'obsidian_magma', accentColor: '', meteorRadius: 0.56, hasCrystalCluster: false, hasImpactCraterRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Colossal Nebula Meteor',
            values: { colorway: 'cobalt_nebula', accentColor: '', meteorRadius: 0.90, hasCrystalCluster: true, hasImpactCraterRing: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Glowing Xeno Crater',
            values: { colorway: 'emerald_xeno', accentColor: '#00E5FF', meteorRadius: 0.78, hasCrystalCluster: true, hasImpactCraterRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crystalline Spire Meteor',
            values: { colorway: 'cobalt_nebula', accentColor: '#FF3B6B', meteorRadius: 0.84, hasCrystalCluster: true, hasImpactCraterRing: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['alien_crystal_cluster', 'volcanic_magma_vent', 'crater_impact_debris', 'exoplanet_fungus_spire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'cobalt_nebula', 'emerald_xeno'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const meteorRadius = clamp(options.meteorRadius, 0.56, 0.90, 0.72);
    const hasCrystalCluster = options.hasCrystalCluster !== undefined ? Boolean(options.hasCrystalCluster) : true;
    const hasImpactCraterRing = options.hasImpactCraterRing !== undefined ? Boolean(options.hasImpactCraterRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, meteorRadius, hasCrystalCluster, hasImpactCraterRing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: { crust: '#3A3D46', regolith: '#5C5452', slag: '#4D444A', iron: '#8D99A6', crystal: '#FF7B29', glow: '#FF9E2C' },
        cobalt_nebula: { crust: '#333C52', regolith: '#4F5468', slag: '#424A66', iron: '#9EB0C7', crystal: '#57B8FF', glow: '#00E5FF' },
        emerald_xeno: { crust: '#2F403D', regolith: '#4B5752', slag: '#3C4D4A', iron: '#8EA8A0', crystal: '#3CE69A', glow: '#2EF2A5' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const glowHex = resolveHex(accentColor, pal.glow);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        rMeteor: meteorRadius * S,
        rPlinth: (meteorRadius * 1.62 + 0.16) * S,
        plinthH: 0.28 * S,
        coreCenterY: meteorRadius * S * 0.90 + 0.06 * S,
        rCraterRing: (meteorRadius * 1.24 + 0.10) * S,
        rVein: 0.032 * S,
        rOre: 0.088 * S,
        rCrystal: 0.072 * S,
        rDebris: 0.14 * S
    });

    const matCrust = makeMat('mat_meteor_crust', 'stone_mineral', {
        color: pal.crust, roughness: 0.90, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.56
    });
    const matRegolith = makeMat('mat_meteor_regolith', 'primary_surface', {
        color: pal.regolith, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle', aoBottom: 0.52
    });
    const matSlag = makeMat('mat_meteor_slag', 'secondary_trim', {
        color: pal.slag, roughness: 0.72, metalness: 0.10,
        microKind: 'stone', aoBottom: 0.58
    });
    const matIron = makeMat('mat_meteor_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matCrystal = makeMat('mat_meteor_crystal', 'glass_clear', {
        color: crystalHex, roughness: 0.12, metalness: 0.20,
        clearcoat: 0.65, clearcoatRoughness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matVein = makeMat('mat_meteor_vein', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerMaterialEffect(matVein, { pulseHz: 0.48, pulseAmpRange: [0.78, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const g = rHex(applied.accentColor, p.glow);
        const c = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_meteor_crust) matByName.mat_meteor_crust.color.set(p.crust);
        if (matByName.mat_meteor_regolith) matByName.mat_meteor_regolith.color.set(p.regolith);
        if (matByName.mat_meteor_slag) matByName.mat_meteor_slag.color.set(p.slag);
        if (matByName.mat_meteor_iron) matByName.mat_meteor_iron.color.set(p.iron);
        if (matByName.mat_meteor_crystal) {
            matByName.mat_meteor_crystal.color.set(c);
            setDayEmissive(matByName.mat_meteor_crystal, g, 0.24);
            setNightEmissive(matByName.mat_meteor_crystal, g, 1.15);
        }
        if (matByName.mat_meteor_vein) {
            matByName.mat_meteor_vein.color.set(g);
            setDayEmissive(matByName.mat_meteor_vein, g, 0.42);
            setNightEmissive(matByName.mat_meteor_vein, g, 1.60);
        }
    });

    // 1. Grounded scorched impact crater plinth (watertight lathe, flat on y = 0)
    const plinthPairs = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth * 1.00, L.plinthH * 0.36],
        [L.rPlinth * 0.96, L.plinthH * 0.84],
        [L.rPlinth * 0.84, L.plinthH * 1.06],
        [L.rPlinth * 0.68, L.plinthH * 0.90],
        [L.rPlinth * 0.44, L.plinthH * 0.60],
        [0, L.plinthH * 0.56]
    ];
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(plinthPairs, lodSeg(18, 12))), 0.12, 0.35);
    const plinthMesh = markNamedPart(makeMesh('meteor_impact_plinth', plinthGeo, matRegolith));
    animGroup.add(plinthMesh);

    // Inner fused impact basin collar
    const basinCollarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH * 0.50],
        [L.rMeteor * 0.96, L.plinthH * 0.52],
        [L.rMeteor * 1.06, L.plinthH * 0.82],
        [L.rMeteor * 0.86, L.plinthH * 1.02],
        [L.rMeteor * 0.58, L.plinthH * 0.72],
        [0, L.plinthH * 0.64]
    ], lodSeg(14, 10))), 0.12, 0.38);
    const basinCollar = markNamedPart(makeMesh('meteor_slag_basin', basinCollarGeo, matSlag));
    animGroup.add(basinCollar);

    // 2. Primary hero cratered meteor core (porous implicit blob with subtractive craters)
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: L.rMeteor * 0.86 },
        { op: 'add', pos: [-0.16 * L.rMeteor, 0.34 * L.rMeteor, -0.08 * L.rMeteor], r: L.rMeteor * 0.58 },
        { op: 'add', pos: [0.30 * L.rMeteor, -0.12 * L.rMeteor, 0.24 * L.rMeteor], r: L.rMeteor * 0.52 },
        { op: 'add', pos: [-0.30 * L.rMeteor, -0.08 * L.rMeteor, -0.26 * L.rMeteor], r: L.rMeteor * 0.50 },
        { op: 'sub', pos: [-0.36 * L.rMeteor, 0.20 * L.rMeteor, 0.64 * L.rMeteor], r: L.rMeteor * 0.35 },
        { op: 'sub', pos: [0.46 * L.rMeteor, 0.50 * L.rMeteor, 0.16 * L.rMeteor], r: L.rMeteor * 0.30 },
        { op: 'sub', pos: [0.16 * L.rMeteor, 0.18 * L.rMeteor, -0.68 * L.rMeteor], r: L.rMeteor * 0.36 },
        { op: 'sub', pos: [0.54 * L.rMeteor, -0.10 * L.rMeteor, 0.46 * L.rMeteor], r: L.rMeteor * 0.24 }
    ], { resolution: lodSeg(24, 16), blend: 0.14, noiseAmp: 0.028 * S, noiseFreq: 3.4, creaseAO: 0.45, seed: 101 })), 0.16, 0.35);
    const coreBoulder = markNamedPart(makeMesh('meteor_core_boulder', coreGeo, matCrust));
    coreBoulder.position.set(0, L.coreCenterY, 0);
    coreBoulder.rotation.set(0.08, 0.14, -0.12);
    animGroup.add(coreBoulder);

    // 3. Asymmetric fractured shoulder lobes (front_34 & back_34 massing)
    const lobeSpecs = [
        ['meteor_shoulder_l', [-0.62 * L.rMeteor, L.plinthH * 0.72 + 0.22 * L.rMeteor, -0.34 * L.rMeteor], 0.38 * L.rMeteor, [1.18, 0.92, 1.05], [0.16, 0.42, 0.24], 201],
        ['meteor_shoulder_r', [0.64 * L.rMeteor, L.plinthH * 0.68 + 0.18 * L.rMeteor, 0.30 * L.rMeteor], 0.32 * L.rMeteor, [1.12, 0.84, 1.20], [-0.14, -0.36, -0.20], 202],
        ['meteor_rear_buttress', [0.24 * L.rMeteor, L.plinthH * 0.70 + 0.20 * L.rMeteor, -0.62 * L.rMeteor], 0.34 * L.rMeteor, [1.22, 0.88, 0.96], [-0.22, 0.68, 0.12], 203]
    ];
    for (const [name, pos, rad, scl, rot, bSeed] of lobeSpecs) {
        const g = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rad, {
            wSeg: lodSeg(9, 7), hSeg: lodSeg(7, 5), amp: 0.16, freq: 2.4,
            scaleX: scl[0], scaleY: scl[1], scaleZ: scl[2], seed: bSeed
        })), 0.14, 0.36);
        const m = markNamedPart(makeMesh(name, g, matSlag));
        m.position.set(pos[0], pos[1], pos[2]);
        m.rotation.set(rot[0], rot[1], rot[2]);
        animGroup.add(m);
    }

    // 4. Sculpted glowing molten/cosmic fissure veins snaking over crevices (localized <= 10% surface)
    const veinSpecs = [
        ['meteor_fissure_front', [
            [-0.12 * L.rMeteor, L.plinthH * 0.78, 0.74 * L.rMeteor],
            [0.08 * L.rMeteor, L.coreCenterY - 0.12 * L.rMeteor, 0.76 * L.rMeteor],
            [0.24 * L.rMeteor, L.coreCenterY + 0.26 * L.rMeteor, 0.56 * L.rMeteor],
            [0.12 * L.rMeteor, L.coreCenterY + 0.58 * L.rMeteor, 0.28 * L.rMeteor]
        ], [L.rVein * 1.15, L.rVein * 0.95, L.rVein * 0.80, L.rVein * 0.45]],
        ['meteor_fissure_side_l', [
            [-0.78 * L.rMeteor, L.plinthH * 0.82, 0.22 * L.rMeteor],
            [-0.74 * L.rMeteor, L.coreCenterY + 0.04 * L.rMeteor, 0.10 * L.rMeteor],
            [-0.58 * L.rMeteor, L.coreCenterY + 0.44 * L.rMeteor, -0.06 * L.rMeteor],
            [-0.26 * L.rMeteor, L.coreCenterY + 0.74 * L.rMeteor, -0.10 * L.rMeteor]
        ], [L.rVein * 1.05, L.rVein * 0.88, L.rVein * 0.72, L.rVein * 0.42]],
        ['meteor_fissure_rear', [
            [0.28 * L.rMeteor, L.plinthH * 0.80, -0.72 * L.rMeteor],
            [0.06 * L.rMeteor, L.coreCenterY + 0.08 * L.rMeteor, -0.76 * L.rMeteor],
            [-0.18 * L.rMeteor, L.coreCenterY + 0.42 * L.rMeteor, -0.58 * L.rMeteor]
        ], [L.rVein * 1.0, L.rVein * 0.82, L.rVein * 0.48]],
        ['meteor_fissure_base_pool', [
            [-0.52 * L.rMeteor, L.plinthH * 0.74, 0.62 * L.rMeteor],
            [0.02 * L.rMeteor, L.plinthH * 0.78, 0.82 * L.rMeteor],
            [0.54 * L.rMeteor, L.plinthH * 0.74, 0.58 * L.rMeteor]
        ], [L.rVein * 0.65, L.rVein * 1.10, L.rVein * 0.60]]
    ];
    for (const [vName, pts, rads] of veinSpecs) {
        const vGeo = makeTaperedTube(pts, rads, lodSeg(12, 8), lodSeg(7, 5), { profile: 'round', capEnds: true });
        const vMesh = makeMesh(vName, vGeo, matVein, false);
        animGroup.add(vMesh);
    }

    // 5. Metallic iron-nickel meteorite ore nodules embedded across all views
    const orePlacements = [
        ['meteor_ore_1', [0.32 * L.rMeteor, L.coreCenterY + 0.14 * L.rMeteor, 0.66 * L.rMeteor], 1.15, 301],
        ['meteor_ore_2', [-0.46 * L.rMeteor, L.coreCenterY - 0.16 * L.rMeteor, 0.52 * L.rMeteor], 0.92, 302],
        ['meteor_ore_3', [0.66 * L.rMeteor, L.coreCenterY + 0.06 * L.rMeteor, -0.18 * L.rMeteor], 1.08, 303],
        ['meteor_ore_4', [-0.34 * L.rMeteor, L.coreCenterY + 0.56 * L.rMeteor, 0.34 * L.rMeteor], 0.85, 304],
        ['meteor_ore_5', [-0.14 * L.rMeteor, L.coreCenterY + 0.24 * L.rMeteor, -0.68 * L.rMeteor], 1.05, 305]
    ];
    for (const [oName, oPos, oMult, oSeed] of orePlacements) {
        const oGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rOre * oMult, {
            wSeg: 7, hSeg: 6, amp: 0.18, freq: 2.8, scaleX: 1.18, scaleY: 0.86, scaleZ: 1.05, seed: oSeed
        })), 0.16, 0.34);
        const oMesh = makeMesh(oName, oGeo, matIron);
        oMesh.position.set(oPos[0], oPos[1], oPos[2]);
        oMesh.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.5);
        animGroup.add(oMesh);
    }

    // 6. Scorched soil/regolith mounds embedded around the impact basin perimeter
    const moundAngles = [0.42, 1.98, 3.55, 5.12];
    for (let i = 0; i < moundAngles.length; i++) {
        const a = moundAngles[i];
        const dist = L.rPlinth * 0.74;
        const mGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.16 * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.12, seed: 400 + i
        })), 0.10, 0.38);
        const mMesh = makeMesh(`meteor_scorch_mound_${i + 1}`, mGeo, matRegolith);
        mMesh.position.set(Math.cos(a) * dist, L.plinthH * 0.90, Math.sin(a) * dist);
        mMesh.rotation.y = a + (rand() - 0.5) * 0.4;
        animGroup.add(mMesh);
    }

    // 7. Structure Knob 1: Asymmetric Alien Crystal Cluster bursting from meteor shoulders
    if (hasCrystalCluster) {
        const crystalSpecs = [
            // Hero upper-right crystal fan
            ['meteor_crystal_hero_1', [0.34 * L.rMeteor, L.coreCenterY + 0.44 * L.rMeteor, 0.12 * L.rMeteor], L.rCrystal * 1.18, 0.56 * L.rMeteor, [0.16, 0.22, -0.44]],
            ['meteor_crystal_hero_2', [0.46 * L.rMeteor, L.coreCenterY + 0.30 * L.rMeteor, 0.26 * L.rMeteor], L.rCrystal * 0.90, 0.42 * L.rMeteor, [0.34, 0.48, -0.62]],
            ['meteor_crystal_hero_3', [0.26 * L.rMeteor, L.coreCenterY + 0.54 * L.rMeteor, -0.06 * L.rMeteor], L.rCrystal * 0.82, 0.38 * L.rMeteor, [-0.18, -0.25, -0.28]],
            ['meteor_crystal_hero_4', [0.52 * L.rMeteor, L.coreCenterY + 0.18 * L.rMeteor, 0.04 * L.rMeteor], L.rCrystal * 0.72, 0.30 * L.rMeteor, [0.06, 0.80, -0.82]],
            // Rear-left secondary crystal cluster for 360-degree silhouette polish
            ['meteor_crystal_rear_1', [-0.50 * L.rMeteor, L.coreCenterY + 0.22 * L.rMeteor, -0.36 * L.rMeteor], L.rCrystal * 0.94, 0.40 * L.rMeteor, [-0.46, 0.32, 0.54]],
            ['meteor_crystal_rear_2', [-0.38 * L.rMeteor, L.coreCenterY + 0.34 * L.rMeteor, -0.48 * L.rMeteor], L.rCrystal * 0.70, 0.28 * L.rMeteor, [-0.62, -0.18, 0.36]]
        ];
        for (const [cName, cPos, cRad, cLen, cRot] of crystalSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0],
                [cRad * 0.92, 0.02 * S],
                [cRad * 1.04, cLen * 0.68],
                [cRad * 0.52, cLen * 0.88],
                [0, cLen]
            ], 6)), 0.18, 0.34);
            const cMesh = markNamedPart(makeMesh(cName, cGeo, matCrystal));
            cMesh.position.set(cPos[0], cPos[1], cPos[2]);
            cMesh.rotation.set(cRot[0], cRot[1], cRot[2]);
            animGroup.add(cMesh);
        }
    }

    // 8. Structure Knob 2: Ejected Impact Crater Rim Boulders & Radial Blast Shards (clamped inside plinth)
    if (hasImpactCraterRing) {
        const ringRocks = [
            { ang: 0.18, rScale: 1.05, radRatio: 0.80, yMult: 0.96 },
            { ang: 1.08, rScale: 0.82, radRatio: 0.82, yMult: 0.94 },
            { ang: 2.24, rScale: 1.16, radRatio: 0.78, yMult: 0.98 },
            { ang: 3.12, rScale: 0.88, radRatio: 0.81, yMult: 0.95 },
            { ang: 4.18, rScale: 1.10, radRatio: 0.79, yMult: 0.96 },
            { ang: 5.42, rScale: 0.94, radRatio: 0.80, yMult: 0.94 }
        ];
        for (let i = 0; i < ringRocks.length; i++) {
            const rr = ringRocks[i];
            const rockRad = L.rDebris * rr.rScale;
            const maxRingDist = Math.max(L.rMeteor * 0.95, L.rPlinth * rr.radRatio - rockRad * 0.55);
            const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rockRad, {
                wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.6,
                scaleX: 1.24, scaleY: 0.78, scaleZ: 1.08, seed: 500 + i
            })), 0.14, 0.35);
            const rMesh = markNamedPart(makeMesh(`meteor_rim_boulder_${i + 1}`, rGeo, i % 2 === 0 ? matCrust : matSlag));
            rMesh.position.set(Math.cos(rr.ang) * maxRingDist, L.plinthH * rr.yMult + rockRad * 0.24, Math.sin(rr.ang) * maxRingDist);
            rMesh.rotation.set((rand() - 0.5) * 0.14, rr.ang + 0.5, (rand() - 0.5) * 0.14);
            animGroup.add(rMesh);
        }

        const shardAngles = [0.68, 2.74, 4.78];
        for (let i = 0; i < shardAngles.length; i++) {
            const sa = shardAngles[i];
            const dist = L.rPlinth * 0.76;
            const sGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, 0.26 * S, 0.025 * S, 1, 2.4, 0.72), 0.12, 0.36);
            const sMesh = makeMesh(`meteor_ejecta_shard_${i + 1}`, sGeo, matCrust);
            sMesh.position.set(Math.cos(sa) * dist, L.plinthH * 0.98, Math.sin(sa) * dist);
            sMesh.rotation.set(0.24, -sa + Math.PI * 0.5, (rand() - 0.5) * 0.10);
            animGroup.add(sMesh);
        }
    }

    // 9. Standard sockets & analytical colliders
    addSocket('tile_center', animGroup, [0, L.plinthH * 0.56, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [-0.10 * L.rMeteor, L.coreCenterY + L.rMeteor * 0.92, -0.04 * L.rMeteor], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'vfx_impact'] });
    addSocket('front_entry', animGroup, [0, L.plinthH * 0.45, L.rPlinth * 0.96], [0, 0, 0], { accepts: ['vfx_impact', 'pickup'] });

    addAutoCollider(coreBoulder, { name: 'col_meteor_core', type: 'sphere', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(plinthMesh, { name: 'col_meteor_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}