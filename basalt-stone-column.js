// Asset: basalt_stone_column | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted Giant's Causeway hexagonal basalt column cluster with fractured drums, porous lava scree, and optional magma fissures.
// Rig: static_diorama | Archetype: nature_structure | Align: bottom-only

export const meta = {
    id: 'basalt_stone_column',
    name: 'Basalt Stone Column',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_formation', 'stepped_hex_pillars', 'night_magma_veins', 'equippable_sockets'],
    sceneTags: ['basalt', 'column', 'stone', 'volcanic', 'lava', 'hexagonal', 'rock', 'formation', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ember', options: ['obsidian_ember', 'mossy_coastal', 'ash_sulfur'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        columnHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.2, max: 4.2, step: 0.25 },
        clusterDensity: { type: 'select', group: 'structure', default: 'tiered', options: ['solitary', 'tiered', 'grand_spire'] },
        hasMagmaCracks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Ember Pillar',
            values: { colorway: 'obsidian_ember', accentColor: '', columnHeight: 3.2, clusterDensity: 'tiered', hasMagmaCracks: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Coastal Basalt Stack',
            values: { colorway: 'mossy_coastal', accentColor: '', columnHeight: 2.2, clusterDensity: 'solitary', hasMagmaCracks: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Volcanic Organ',
            values: { colorway: 'obsidian_ember', accentColor: '#FF5E1A', columnHeight: 4.2, clusterDensity: 'grand_spire', hasMagmaCracks: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Glowing Magma Spire',
            values: { colorway: 'obsidian_ember', accentColor: '#FF6A1A', columnHeight: 3.45, clusterDensity: 'tiered', hasMagmaCracks: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sulfur Crag Cluster',
            values: { colorway: 'ash_sulfur', accentColor: '#FFD13B', columnHeight: 2.95, clusterDensity: 'grand_spire', hasMagmaCracks: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['volcanic_lava_vent', 'obsidian_crystal_cluster', 'ancient_basalt_archway', 'charred_magma_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeRoundedBox, makeSmoothBlob,
        makeImplicitBlob, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ember', 'mossy_coastal', 'ash_sulfur'], 'obsidian_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const columnHeight = clamp(options.columnHeight, 2.2, 4.2, 3.2);
    const clusterDensity = pick(options.clusterDensity, ['solitary', 'tiered', 'grand_spire'], 'tiered');
    const hasMagmaCracks = options.hasMagmaCracks !== undefined ? Boolean(options.hasMagmaCracks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, columnHeight, clusterDensity, hasMagmaCracks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_ember: {
            basalt: '#3A3F4A',
            cap: '#535B68',
            earth: '#2A2D35',
            crust: '#23262E',
            crystal: '#1C222D',
            glow: '#FF6A1A',
            motifBg: '#323742'
        },
        mossy_coastal: {
            basalt: '#4B545F',
            cap: '#67727E',
            earth: '#3F453E',
            crust: '#4C8B44',
            crystal: '#2E5B52',
            glow: '#3EE6B0',
            motifBg: '#414A54'
        },
        ash_sulfur: {
            basalt: '#4B4742',
            cap: '#6B655B',
            earth: '#393632',
            crust: '#B8A63E',
            crystal: '#3B3626',
            glow: '#FFD13B',
            motifBg: '#433F3A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ember;
    const glowHex = resolveHex(accentColor, pal.glow);

    const densityScale = clusterDensity === 'solitary' ? 0.84 : clusterDensity === 'grand_spire' ? 1.16 : 1.0;
    const L = strictLayout({
        S,
        plinthRadius: 1.18 * densityScale * S,
        plinthH: 0.24 * S,
        rHero: 0.44 * S,
        heroH: columnHeight * S,
        heroTopY: 0.24 * S + columnHeight * S,
        rOuterCol: 0.31 * S,
        bevelHex: 0.032 * S,
        cornerHex: 0.048 * S,
        stepInset: 0.016 * S,
        hasMagmaCracks,
        densityTier: clusterDensity === 'solitary' ? 1 : clusterDensity === 'grand_spire' ? 3 : 2
    });

    const makeHexPoints = (radius, rotRad = 0, wobble = 0) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = rotRad + (i * Math.PI) / 3;
            const rr = radius * (1 + (wobble > 0 ? (rand() - 0.5) * wobble : 0));
            pts.push([Math.cos(ang) * rr, Math.sin(ang) * rr]);
        }
        return pts;
    };

    const makeHexPrismGeo = (radius, height, bevel, cornerR, rotRad = 0, wobble = 0.04) => {
        const geo = makeBeveledExtrude(makeHexPoints(radius, rotRad, wobble), height, bevel, {
            axis: 'y',
            cornerRadius: cornerR,
            cornerSegments: 2,
            bevelSegments: 2,
            smoothBevel: true,
            bevelHighlight: 0.1
        });
        return bakeConvexEdgeHighlight(geo, 0.12, 0.32);
    };

    const matBasalt = makeMat('mat_basalt_primary', 'stone_mineral', {
        color: pal.basalt,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoBottom: 0.56,
        aoTop: 1.02
    });
    const matCap = makeMat('mat_basalt_cap', 'stone_mineral', {
        color: pal.cap,
        roughness: 0.82,
        metalness: 0.04,
        microKind: 'stone',
        weathering: 'subtle',
        aoBottom: 0.65,
        aoTop: 1.04
    });
    const matEarth = makeMat('mat_basalt_earth', 'primary_surface', {
        color: pal.earth,
        roughness: 0.92,
        metalness: 0.02,
        microKind: 'stone',
        aoBottom: 0.48,
        aoTop: 0.98
    });
    const matCrust = makeMat('mat_basalt_crust', 'cloth_accent', {
        color: pal.crust,
        roughness: 0.78,
        metalness: 0.03,
        microKind: colorway === 'mossy_coastal' ? 'cloth' : 'stone',
        aoBottom: 0.62,
        aoTop: 1.05
    });
    const matObsidian = makeMat('mat_obsidian_shard', 'secondary_trim', {
        color: pal.crystal,
        roughness: 0.14,
        metalness: 0.24,
        hdrMetalness: 0.52,
        clearcoat: 0.55,
        clearcoatRoughness: 0.12
    });
    const matMagma = makeMat('mat_magma_vein', 'emissive_core', {
        color: glowHex,
        roughness: 0.18,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.34,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.55, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ember;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_basalt_primary) matByName.mat_basalt_primary.color.set(p.basalt);
        if (matByName.mat_basalt_cap) matByName.mat_basalt_cap.color.set(p.cap);
        if (matByName.mat_basalt_earth) matByName.mat_basalt_earth.color.set(p.earth);
        if (matByName.mat_basalt_crust) matByName.mat_basalt_crust.color.set(p.crust);
        if (matByName.mat_obsidian_shard) matByName.mat_obsidian_shard.color.set(p.crystal);
        if (matByName.mat_magma_vein) {
            matByName.mat_magma_vein.color.set(g);
            setDayEmissive(matByName.mat_magma_vein, g, 0.34);
            setNightEmissive(matByName.mat_magma_vein, g, 1.55);
        }
    });

    // 1. Grounded Volcanic Mound & Stepped Hex Plinth
    const moundGeo = makeFaceted(makeSmoothBlob(L.plinthRadius, {
        wSeg: 14, hSeg: 9, amp: 0.06, freq: 2.2, scaleX: 1.04, scaleY: 0.21, scaleZ: 0.98, seed: 19
    }));
    const moundMesh = markNamedPart(makeMesh('basalt_earth_mound', bakeConvexEdgeHighlight(moundGeo, 0.08), matEarth));
    moundMesh.position.set(0, L.plinthH * 0.52, 0);
    animGroup.add(moundMesh);

    const baseSlabGeo = makeHexPrismGeo(L.plinthRadius * 0.84, L.plinthH * 0.88, 0.028 * S, 0.055 * S, Math.PI / 6, 0.03);
    const baseSlab = markNamedPart(makeMesh('basalt_base_plinth', baseSlabGeo, matBasalt));
    baseSlab.position.set(0, L.plinthH * 0.56, 0);
    animGroup.add(baseSlab);

    const plinthTopY = L.plinthH * 0.86;

    // 2. Hero Central Basalt Column (3 Fractured Stacked Hexagonal Drums + Tilted Crown)
    const drum1H = L.heroH * 0.42;
    const drum2H = L.heroH * 0.34;
    const drum3H = L.heroH * 0.24;
    const drumOverlap = 0.025 * S;

    const heroDrum1Geo = makeHexPrismGeo(L.rHero, drum1H, L.bevelHex, L.cornerHex, 0.04, 0.04);
    const heroDrum1 = markNamedPart(makeMesh('hero_column_base_drum', heroDrum1Geo, matBasalt));
    heroDrum1.position.set(0, plinthTopY - 0.04 * S + drum1H * 0.5, 0);
    heroDrum1.rotation.set(0.015, 0.02, -0.012);
    animGroup.add(heroDrum1);

    const seam1Y = plinthTopY - 0.04 * S + drum1H - drumOverlap;
    const heroDrum2Geo = makeHexPrismGeo(L.rHero - L.stepInset, drum2H, L.bevelHex * 0.94, L.cornerHex * 0.94, 0.09, 0.05);
    const heroDrum2 = markNamedPart(makeMesh('hero_column_mid_drum', heroDrum2Geo, matBasalt));
    heroDrum2.position.set(-0.012 * S, seam1Y + drum2H * 0.5, 0.008 * S);
    heroDrum2.rotation.set(-0.022, 0.05, 0.026);
    animGroup.add(heroDrum2);

    const seam2Y = seam1Y + drum2H - drumOverlap;
    const heroDrum3Geo = makeHexPrismGeo(L.rHero - L.stepInset * 2.1, drum3H, L.bevelHex * 0.88, L.cornerHex * 0.88, -0.04, 0.06);
    const heroDrum3 = markNamedPart(makeMesh('hero_column_upper_drum', heroDrum3Geo, matCap));
    heroDrum3.position.set(0.01 * S, seam2Y + drum3H * 0.5, -0.01 * S);
    heroDrum3.rotation.set(0.028, -0.03, -0.024);
    animGroup.add(heroDrum3);

    const heroApexY = seam2Y + drum3H;
    const crownCapGeo = makeHexPrismGeo(L.rHero * 0.72, 0.16 * S, 0.024 * S, 0.038 * S, 0.12, 0.07);
    const crownCap = markNamedPart(makeMesh('hero_column_crown_cap', crownCapGeo, matCap));
    crownCap.position.set(-0.045 * S, heroApexY + 0.055 * S, -0.03 * S);
    crownCap.rotation.set(0.14, 0.18, -0.11);
    animGroup.add(crownCap);

    // 3. Honeycomb-Clustered Stepped Basalt Organ Columns (Asymmetric Spiral Silhouette)
    const innerRingSpecs = [
        { id: 'col_n_tall', ang: -Math.PI * 0.58, dist: 1.54, hFrac: 0.74, rFrac: 0.96, tiltX: -0.04, tiltZ: 0.035, hasCap: true },
        { id: 'col_nw_buttress', ang: -Math.PI * 0.92, dist: 1.56, hFrac: 0.62, rFrac: 0.92, tiltX: -0.03, tiltZ: 0.045, hasCap: true },
        { id: 'col_ne_spire', ang: -Math.PI * 0.22, dist: 1.52, hFrac: 0.52, rFrac: 0.88, tiltX: 0.03, tiltZ: -0.04, hasCap: true },
        { id: 'col_sw_step', ang: Math.PI * 0.78, dist: 1.54, hFrac: 0.41, rFrac: 0.90, tiltX: 0.04, tiltZ: 0.03, hasCap: false },
        { id: 'col_se_step', ang: Math.PI * 0.16, dist: 1.56, hFrac: 0.30, rFrac: 0.86, tiltX: 0.035, tiltZ: -0.035, hasCap: true },
        { id: 'col_s_front_step', ang: Math.PI * 0.48, dist: 1.58, hFrac: 0.21, rFrac: 0.84, tiltX: 0.025, tiltZ: 0.015, hasCap: false }
    ];

    const outerRingSpecs = [
        { id: 'col_outer_nw', ang: -Math.PI * 0.74, dist: 2.38, hFrac: 0.44, rFrac: 0.82, tiltX: -0.05, tiltZ: 0.06, hasCap: true },
        { id: 'col_outer_ne', ang: -Math.PI * 0.36, dist: 2.34, hFrac: 0.34, rFrac: 0.78, tiltX: -0.035, tiltZ: -0.055, hasCap: false },
        { id: 'col_outer_w', ang: Math.PI * 0.96, dist: 2.36, hFrac: 0.27, rFrac: 0.80, tiltX: 0.02, tiltZ: 0.06, hasCap: true },
        { id: 'col_outer_e', ang: Math.PI * 0.04, dist: 2.32, hFrac: 0.19, rFrac: 0.76, tiltX: 0.04, tiltZ: -0.05, hasCap: false }
    ];

    const activeColumns = clusterDensity === 'solitary'
        ? [innerRingSpecs[0], innerRingSpecs[3], innerRingSpecs[4]]
        : clusterDensity === 'tiered'
            ? innerRingSpecs
            : [...innerRingSpecs, ...outerRingSpecs];

    let ledgeMountPos = [0.56 * S, plinthTopY + L.heroH * 0.30, 0.28 * S];

    for (let i = 0; i < activeColumns.length; i++) {
        const spec = activeColumns[i];
        const rCol = L.rOuterCol * spec.rFrac;
        const colH = Math.max(0.46 * S, L.heroH * spec.hFrac);
        const cx = Math.cos(spec.ang) * (L.rHero * spec.dist);
        const cz = Math.sin(spec.ang) * (L.rHero * spec.dist);
        const colGeo = makeHexPrismGeo(rCol, colH, L.bevelHex * 0.86, L.cornerHex * 0.86, spec.ang * 0.5, 0.05);
        const colMat = i % 3 === 1 ? matCap : matBasalt;
        const colMesh = markNamedPart(makeMesh(spec.id, colGeo, colMat));
        colMesh.position.set(cx, plinthTopY - 0.05 * S + colH * 0.5, cz);
        colMesh.rotation.set(spec.tiltX, (rand() - 0.5) * 0.12, spec.tiltZ);
        animGroup.add(colMesh);

        if (spec.id === 'col_se_step') {
            ledgeMountPos = [cx, plinthTopY - 0.05 * S + colH + 0.04 * S, cz];
        }

        if (spec.hasCap) {
            const capH = 0.11 * S;
            const capGeo = makeHexPrismGeo(rCol - L.stepInset * 1.1, capH, 0.02 * S, 0.032 * S, spec.ang * 0.5 + 0.08, 0.06);
            const capMesh = makeMesh(`${spec.id}_cap`, capGeo, matCap);
            capMesh.position.set(cx, plinthTopY - 0.05 * S + colH + capH * 0.36, cz);
            capMesh.rotation.set(spec.tiltX * 1.4, (rand() - 0.5) * 0.18, spec.tiltZ * 1.4);
            animGroup.add(capMesh);
        }
    }

    // 4. Porous Volcanic Scree Boulders (makeImplicitBlob + makeFaceted) & Fallen Hex Fragments
    const boulderSpecs = [
        { name: 'volcanic_scree_front_l', pos: [0.68 * S * densityScale, plinthTopY + 0.09 * S, 0.64 * S * densityScale], r: 0.22 * S, rot: [0.12, 0.4, -0.08] },
        { name: 'volcanic_scree_front_r', pos: [-0.74 * S * densityScale, plinthTopY + 0.11 * S, 0.54 * S * densityScale], r: 0.25 * S, rot: [-0.08, -0.6, 0.14] },
        { name: 'volcanic_scree_back', pos: [0.22 * S * densityScale, plinthTopY + 0.13 * S, -0.82 * S * densityScale], r: 0.26 * S, rot: [0.1, 1.1, -0.06] }
    ];
    for (let bi = 0; bi < boulderSpecs.length; bi++) {
        const bs = boulderSpecs[bi];
        const rawRock = makeImplicitBlob([
            { op: 'add', pos: [0, 0, 0], r: bs.r },
            { op: 'add', pos: [bs.r * 0.55, -bs.r * 0.18, bs.r * 0.25], r: bs.r * 0.72 },
            { op: 'add', pos: [-bs.r * 0.48, -bs.r * 0.12, -bs.r * 0.22], r: bs.r * 0.66 },
            { op: 'sub', pos: [bs.r * 0.22, bs.r * 0.38, bs.r * 0.34], r: bs.r * 0.42 }
        ], { resolution: 14, blend: 0.06 * S, noiseAmp: 0.025 * S, seed: 41 + bi * 13 });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock), 0.11);
        const rockMesh = makeMesh(bs.name, rockGeo, bi === 1 ? matCap : matBasalt);
        rockMesh.position.set(bs.pos[0], bs.pos[1], bs.pos[2]);
        rockMesh.rotation.set(bs.rot[0], bs.rot[1], bs.rot[2]);
        animGroup.add(rockMesh);
    }

    const fallenGeo = makeHexPrismGeo(0.20 * S, 0.34 * S, 0.022 * S, 0.032 * S, 0.2, 0.05);
    const fallen1 = makeMesh('fallen_hex_drum_1', fallenGeo, matCap);
    fallen1.position.set(-0.34 * S * densityScale, plinthTopY + 0.11 * S, 0.78 * S * densityScale);
    fallen1.rotation.set(Math.PI * 0.46, 0.52, 0.22);
    const fallen2 = makeMesh('fallen_hex_drum_2', fallenGeo, matBasalt);
    fallen2.position.set(0.76 * S * densityScale, plinthTopY + 0.10 * S, -0.34 * S * densityScale);
    fallen2.rotation.set(Math.PI * 0.44, -0.84, -0.18);
    animGroup.add(fallen1, fallen2);
    fallenGeo.dispose();

    // 5. Mineral / Moss Ledge Cushions (Vinyl-Chibi Organic Contrast)
    const crustGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 7, amp: 0.1, scaleX: 1.35, scaleY: 0.46, scaleZ: 1.15, seed: 73 });
    const crustSpots = [
        [0.14 * S, seam1Y + 0.02 * S, 0.32 * S, 0.95],
        [-0.22 * S, seam2Y + 0.01 * S, 0.26 * S, 0.82],
        [0.44 * S, plinthTopY + 0.07 * S, 0.48 * S, 1.18]
    ];
    for (let ci = 0; ci < crustSpots.length; ci++) {
        const [cx, cy, cz, sc] = crustSpots[ci];
        const crust = makeMesh(`basalt_ledge_crust_${ci + 1}`, crustGeo, matCrust);
        crust.position.set(cx, cy, cz);
        crust.scale.set(sc, sc * 0.85, sc);
        crust.rotation.y = ci * 1.15;
        animGroup.add(crust);
    }
    crustGeo.dispose();

    // 6. Optional Magma Fissure Veins, Glossy Obsidian Crystal Shards & Volcanic Rune Stele
    if (hasMagmaCracks) {
        // Horizontal glowing magma seams hugging the hero drum fractures
        const seamHeights = [
            { name: 'magma_seam_lower', y: seam1Y, r: L.rHero * 0.96, arcStart: -0.6, arcEnd: 3.4 },
            { name: 'magma_seam_upper', y: seam2Y, r: (L.rHero - L.stepInset) * 0.95, arcStart: 0.2, arcEnd: 4.1 }
        ];
        for (const sm of seamHeights) {
            const seamPts = [];
            const steps = 10;
            for (let k = 0; k <= steps; k++) {
                const t = k / steps;
                const a = sm.arcStart + (sm.arcEnd - sm.arcStart) * t;
                const jitterY = Math.sin(t * Math.PI * 3) * 0.018 * S;
                seamPts.push([Math.cos(a) * sm.r, sm.y + jitterY, Math.sin(a) * sm.r]);
            }
            const seamGeo = makeTaperedTube(seamPts, [0.012 * S, 0.026 * S, 0.024 * S, 0.012 * S], 18, 6);
            animGroup.add(makeMesh(sm.name, seamGeo, matMagma, false));
        }

        // Vertical molten fissure vein snaking down front-right cleft
        const cleftPts = [
            [0.24 * S, seam2Y + 0.04 * S, 0.33 * S],
            [0.31 * S, seam1Y + drum2H * 0.45, 0.36 * S],
            [0.28 * S, seam1Y - 0.08 * S, 0.38 * S],
            [0.36 * S, plinthTopY + 0.28 * S, 0.44 * S],
            [0.42 * S, plinthTopY + 0.04 * S, 0.56 * S]
        ];
        const cleftGeo = makeTaperedTube(cleftPts, [0.010 * S, 0.022 * S, 0.028 * S, 0.024 * S, 0.014 * S], 16, 6);
        animGroup.add(makeMesh('magma_vertical_fissure', cleftGeo, matMagma, false));

        // Glossy obsidian crystal shards (watertight 6-sided lathe prisms via makeFaceted)
        const makeShardGeo = (rBase, hShard) => {
            const raw = makeLatheProfile([
                [0, 0],
                [rBase * 0.85, 0.01 * S],
                [rBase, hShard * 0.24],
                [rBase * 0.88, hShard * 0.72],
                [0, hShard]
            ], 6);
            return bakeConvexEdgeHighlight(makeFaceted(raw), 0.14);
        };

        const shardSpecs = [
            { name: 'obsidian_shard_hero_1', pos: [0.34 * S, plinthTopY + 0.06 * S, 0.46 * S], r: 0.085 * S, h: 0.56 * S, rot: [0.28, 0.4, -0.32], glow: false },
            { name: 'obsidian_shard_hero_2', pos: [0.44 * S, plinthTopY + 0.04 * S, 0.36 * S], r: 0.062 * S, h: 0.38 * S, rot: [0.16, -0.5, -0.48], glow: true },
            { name: 'obsidian_shard_mid_l', pos: [-0.36 * S, seam1Y + 0.08 * S, 0.24 * S], r: 0.070 * S, h: 0.44 * S, rot: [0.22, 0.9, 0.42], glow: false },
            { name: 'obsidian_shard_back_r', pos: [-0.32 * S, plinthTopY + 0.18 * S, -0.54 * S], r: 0.075 * S, h: 0.48 * S, rot: [-0.34, 0.3, 0.28], glow: false }
        ];
        for (const sh of shardSpecs) {
            const sGeo = makeShardGeo(sh.r, sh.h);
            const sMesh = makeMesh(sh.name, sGeo, sh.glow ? matMagma : matObsidian, !sh.glow);
            sMesh.position.set(sh.pos[0], sh.pos[1], sh.pos[2]);
            sMesh.rotation.set(sh.rot[0], sh.rot[1], sh.rot[2]);
            animGroup.add(sMesh);
        }

        // Carved volcanic glyph slab mounted proud of front base drum with 512px decal
        const glyphSlab = markNamedPart(makeMesh(
            'basalt_rune_stele_slab',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.52 * S, 0.09 * S, 0.022 * S, 2, 2.45)),
            matCap
        ));
        mountOnBounds(glyphSlab, heroDrum1, '+z', 0.015 * S, [0, -0.02 * S, 0], animGroup);

        const volcanicGlyphMat = makeCanvasDecal('mat_volcanic_glyph_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 14;
            ctx2d.lineJoin = 'round';
            ctx2d.lineCap = 'round';
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.beginPath();
            for (let i = 0; i < 6; i++) {
                const a = -Math.PI / 2 + (i * Math.PI) / 3;
                const px = cx + Math.cos(a) * w * 0.34;
                const py = cy + Math.sin(a) * h * 0.30;
                if (i === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.closePath();
            ctx2d.stroke();

            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy - h * 0.24);
            ctx2d.lineTo(cx, cy + h * 0.24);
            ctx2d.moveTo(cx - w * 0.16, cy - h * 0.06);
            ctx2d.lineTo(cx, cy - h * 0.16);
            ctx2d.lineTo(cx + w * 0.16, cy - h * 0.06);
            ctx2d.moveTo(cx - w * 0.14, cy + h * 0.09);
            ctx2d.lineTo(cx, cy + h * 0.19);
            ctx2d.lineTo(cx + w * 0.14, cy + h * 0.09);
            ctx2d.stroke();

            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, 22, 0, Math.PI * 2);
            ctx2d.fill();
        }, {
            width: 512,
            height: 512,
            roughness: 0.22,
            metalness: 0.08,
            transparent: true,
            emissive: glowHex,
            emissiveIntensity: nightMode ? 1.35 : 0.28,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.35,
            nightUseAccent: true
        });
        mountSurfaceDecal('basalt_rune_glyph', glyphSlab, volcanicGlyphMat, [0.28 * S, 0.38 * S], {
            face: '+z',
            surfaceOffset: 0.005 * S,
            parent: animGroup
        });
    }

    // 7. Standard Static Diorama Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthRadius * 0.86], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [-0.04 * S, heroApexY + 0.14 * S, -0.03 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('ledge_mount_1', animGroup, ledgeMountPos, [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider([heroDrum1, heroDrum2, heroDrum3, crownCap], {
        name: 'col_basalt_hero_pillar',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
    });
    addAutoCollider([moundMesh, baseSlab], {
        name: 'col_basalt_base_plinth',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
    });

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