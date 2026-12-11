// Asset: rts_mineral_node | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Sculpted basalt outcrop with faceted mineral crystal spires, glowing fissure veins, and optional RTS survey beacon rig.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'rts_mineral_node',
    name: 'RTS Mineral Node',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resource_node', 'harvestable', 'night_emissive', 'equippable_sockets'],
    sceneTags: ['rts', 'mineral', 'crystal', 'resource_node', 'sci_fi', 'rock', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cerulean_quartz', options: ['cerulean_quartz', 'amber_gold', 'vespene_emerald', 'crimson_ignis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clusterRichness: { type: 'select', group: 'structure', default: 'rich', options: ['depleted', 'standard', 'rich'] },
        hasSurveyRig: { type: 'boolean', group: 'structure', default: true },
        crystalHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.1, max: 2.2, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rich Cerulean Vein', values: { colorway: 'cerulean_quartz', accentColor: '', clusterRichness: 'rich', hasSurveyRig: true, crystalHeight: 1.65, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Depleted Outcrop', values: { colorway: 'cerulean_quartz', accentColor: '', clusterRichness: 'depleted', hasSurveyRig: false, crystalHeight: 1.1, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'High-Yield Gold Spire', values: { colorway: 'amber_gold', accentColor: '', clusterRichness: 'rich', hasSurveyRig: true, crystalHeight: 2.2, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Night Bioluminescent Node', values: { colorway: 'vespene_emerald', accentColor: '#00E5FF', clusterRichness: 'standard', hasSurveyRig: true, crystalHeight: 1.65, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Crimson Cluster', values: { colorway: 'crimson_ignis', accentColor: '#FF9E2C', clusterRichness: 'rich', hasSurveyRig: false, crystalHeight: 1.95, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_command_hub', 'rts_harvester_drone', 'rts_vespene_geyser', 'rts_defense_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeStrutBetween, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cerulean_quartz', 'amber_gold', 'vespene_emerald', 'crimson_ignis'], 'cerulean_quartz');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clusterRichness = pick(options.clusterRichness, ['depleted', 'standard', 'rich'], 'rich');
    const hasSurveyRig = options.hasSurveyRig !== undefined ? Boolean(options.hasSurveyRig) : true;
    const crystalHeight = clamp(options.crystalHeight, 1.1, 2.2, 1.65);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, clusterRichness, hasSurveyRig, crystalHeight, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cerulean_quartz: { crystal: '#28A8F0', crystalDark: '#1666A8', core: '#00E5FF', rock: '#4C5360', soil: '#676E7A', steel: '#3B4350', brass: '#D4A24C', moss: '#4C8454' },
        amber_gold: { crystal: '#F0A828', crystalDark: '#B86A14', core: '#FFD048', rock: '#58504A', soil: '#766A5E', steel: '#3E424A', brass: '#D8AE52', moss: '#728246' },
        vespene_emerald: { crystal: '#26C87A', crystalDark: '#147A4E', core: '#40FFB0', rock: '#455054', soil: '#5E6B6D', steel: '#384448', brass: '#C8A44E', moss: '#3E8A58' },
        crimson_ignis: { crystal: '#E83B52', crystalDark: '#961C34', core: '#FF6A48', rock: '#4E464C', soil: '#6A5E62', steel: '#3C3A42', brass: '#D49E48', moss: '#686A48' }
    };
    const pal = PALETTES[colorway] || PALETTES.cerulean_quartz;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        rPlinth: 1.48 * S,
        plinthH: 0.24 * S,
        rOutcrop: 1.16 * S,
        outcropH: 0.42 * S,
        heroH: crystalHeight * S,
        rHero: 0.31 * S,
        beaconH: 0.94 * S,
        beaconW: 0.34 * S,
        beaconD: 0.28 * S,
        smooth: Math.min(2.55, Math.max(2.25, roleProfile.smoothness || 2.4)),
        hasSurveyRig: hasSurveyRig ? 1 : 0,
        spireCount: clusterRichness === 'depleted' ? 3 : clusterRichness === 'standard' ? 5 : 7,
        shardCount: clusterRichness === 'depleted' ? 4 : clusterRichness === 'standard' ? 6 : 8
    });

    const matBedrock = makeMat('mat_node_bedrock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matPlinth = makeMat('mat_node_plinth', 'secondary_trim', {
        color: pal.soil, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matCrystal = makeMat('mat_node_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10,
        emissive: pal.crystalDark, emissiveIntensity: nightMode ? 0.42 : 0.10,
        dayEmissive: pal.crystalDark, dayEmissiveIntensity: 0.10,
        nightEmissive: pal.crystal, nightEmissiveIntensity: 0.42
    });
    const matCrystalDeep = makeMat('mat_node_crystal_deep', 'secondary_trim', {
        color: pal.crystalDark, roughness: 0.18, metalness: 0.22, hdrClearcoat: 0.75,
        emissive: pal.crystalDark, emissiveIntensity: nightMode ? 0.30 : 0.06,
        dayEmissive: pal.crystalDark, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.crystalDark, nightEmissiveIntensity: 0.30
    });
    const matEnergyCore = makeMat('mat_node_energy_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matEnergyCore, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    const matSteel = makeMat('mat_node_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_node_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMoss = makeMat('mat_node_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });

    const telemetryDecalMat = makeCanvasDecal('mat_node_telemetry_ui', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#16202C', primaryColor: coreHex, accentColor: pal.brass });
        ctx2d.fillStyle = 'rgba(14, 22, 32, 0.78)';
        ctx2d.fillRect(w * 0.12, h * 0.16, w * 0.76, h * 0.68);
        ctx2d.strokeStyle = coreHex;
        ctx2d.lineWidth = Math.max(4, w * 0.015);
        ctx2d.strokeRect(w * 0.12, h * 0.16, w * 0.76, h * 0.68);
        ctx2d.fillStyle = coreHex;
        ctx2d.font = `bold ${Math.round(h * 0.13)}px monospace`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MINERAL NODE', w * 0.5, h * 0.36, w * 0.68);
        ctx2d.fillStyle = '#E8F2FA';
        ctx2d.font = `bold ${Math.round(h * 0.11)}px monospace`;
        ctx2d.fillText('YIELD 98.4%', w * 0.5, h * 0.56, w * 0.68);
        const barW = w * 0.56;
        const barX = w * 0.22;
        ctx2d.fillStyle = '#263445';
        ctx2d.fillRect(barX, h * 0.66, barW, h * 0.09);
        ctx2d.fillStyle = pal.brass;
        ctx2d.fillRect(barX, h * 0.66, barW * 0.82, h * 0.09);
    }, {
        width: 512, height: 512, roughness: 0.24, metalness: 0.12,
        transparent: false, dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cerulean_quartz;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_node_bedrock) matByName.mat_node_bedrock.color.set(p.rock);
        if (matByName.mat_node_plinth) matByName.mat_node_plinth.color.set(p.soil);
        if (matByName.mat_node_crystal) {
            matByName.mat_node_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_node_crystal, p.crystalDark, 0.10);
            setNightEmissive(matByName.mat_node_crystal, p.crystal, 0.42);
        }
        if (matByName.mat_node_crystal_deep) {
            matByName.mat_node_crystal_deep.color.set(p.crystalDark);
            setDayEmissive(matByName.mat_node_crystal_deep, p.crystalDark, 0.06);
            setNightEmissive(matByName.mat_node_crystal_deep, p.crystalDark, 0.30);
        }
        if (matByName.mat_node_energy_core) {
            matByName.mat_node_energy_core.color.set(cHex);
            setDayEmissive(matByName.mat_node_energy_core, cHex, 0.38);
            setNightEmissive(matByName.mat_node_energy_core, cHex, 1.55);
        }
        if (matByName.mat_node_telemetry_ui) {
            setDayEmissive(matByName.mat_node_telemetry_ui, cHex, 0.18);
            setNightEmissive(matByName.mat_node_telemetry_ui, cHex, 0.95);
        }
    });

    const bedrockGroup = makeGroup('mineral_bedrock_group');
    animGroup.add(bedrockGroup);

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.98, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.92, L.plinthH * 0.85],
        [L.rPlinth * 0.82, L.plinthH],
        [0, L.plinthH]
    ], 10)));
    const plinthMesh = markNamedPart(makeMesh('mineral_plinth_base', plinthGeo, matPlinth));
    plinthMesh.position.set(0, 0, 0);
    bedrockGroup.add(plinthMesh);

    const shelfGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rOutcrop * 0.96, 0],
        [L.rOutcrop * 0.92, L.outcropH * 0.48],
        [L.rOutcrop * 0.78, L.outcropH * 0.88],
        [L.rOutcrop * 0.62, L.outcropH],
        [0, L.outcropH]
    ], 8)));
    const shelfMesh = markNamedPart(makeMesh('mineral_bedrock_shelf', shelfGeo, matBedrock));
    shelfMesh.position.set(0, L.plinthH - 0.03 * S, 0);
    shelfMesh.rotation.y = 0.24;
    bedrockGroup.add(shelfMesh);

    const outcropBlobGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.26 * S, 0], rx: 0.72 * S, ry: 0.34 * S, rz: 0.68 * S },
        { op: 'add', pos: [-0.46 * S, 0.22 * S, 0.28 * S], rx: 0.42 * S, ry: 0.28 * S, rz: 0.38 * S },
        { op: 'add', pos: [0.42 * S, 0.20 * S, -0.34 * S], rx: 0.40 * S, ry: 0.26 * S, rz: 0.42 * S },
        { op: 'add', pos: [-0.18 * S, 0.24 * S, -0.44 * S], rx: 0.36 * S, ry: 0.28 * S, rz: 0.34 * S },
        { op: 'sub', pos: [0.05 * S, 0.56 * S, 0.04 * S], r: 0.22 * S }
    ], { resolution: 20, blend: 0.16 * S, noiseAmp: 0.025 * S, noiseFreq: 3.2, seed: 41 })));
    const outcropMesh = markNamedPart(makeMesh('mineral_bedrock_outcrop', outcropBlobGeo, matBedrock));
    outcropMesh.position.set(0, L.plinthH + 0.02 * S, 0);
    bedrockGroup.add(outcropMesh);

    const boulderSpecs = [
        { name: 'boulder_flank_l', x: -0.78 * S, z: 0.42 * S, r: 0.34 * S, sx: 1.18, sy: 0.78, sz: 0.96, ry: 0.4 },
        { name: 'boulder_flank_r', x: 0.74 * S, z: 0.50 * S, r: 0.30 * S, sx: 1.05, sy: 0.72, sz: 1.12, ry: -0.6 },
        { name: 'boulder_rear', x: -0.18 * S, z: -0.82 * S, r: 0.36 * S, sx: 1.24, sy: 0.84, sz: 0.92, ry: 1.1 }
    ];
    for (const b of boulderSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: Math.round(b.x * 100 + 70)
        })));
        const bm = makeMesh(b.name, bGeo, matBedrock);
        bm.position.set(b.x, L.plinthH + b.r * b.sy * 0.48, b.z);
        bm.rotation.set((rand() - 0.5) * 0.08, b.ry, (rand() - 0.5) * 0.08);
        bedrockGroup.add(bm);
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthH + L.outcropH * 0.58, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });

    const buildCrystalGeo = (rBot, rMid, hTotal, segs) => bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [rBot, 0],
        [rMid, hTotal * 0.68],
        [rMid * 0.62, hTotal * 0.88],
        [0, hTotal]
    ], segs)));

    const heroCrystalGeo = buildCrystalGeo(L.rHero * 0.86, L.rHero, L.heroH, 6);
    const heroCrystal = markNamedPart(makeMesh('mineral_hero_spire', heroCrystalGeo, matCrystal));
    heroCrystal.position.set(-0.04 * S, -0.08 * S, -0.02 * S);
    heroCrystal.rotation.set(0.06, 0.32, -0.09);
    corePivot.add(heroCrystal);

    const spireSpecs = [
        { ang: 0.35, dist: 0.36, hMul: 0.72, rMul: 0.68, tilt: 0.28, segs: 6, deep: false },
        { ang: 1.48, dist: 0.42, hMul: 0.64, rMul: 0.60, tilt: 0.34, segs: 5, deep: true },
        { ang: 2.52, dist: 0.38, hMul: 0.78, rMul: 0.66, tilt: 0.24, segs: 6, deep: false },
        { ang: 3.68, dist: 0.44, hMul: 0.58, rMul: 0.56, tilt: 0.38, segs: 5, deep: true },
        { ang: 4.76, dist: 0.40, hMul: 0.68, rMul: 0.62, tilt: 0.30, segs: 6, deep: false },
        { ang: 5.58, dist: 0.46, hMul: 0.52, rMul: 0.52, tilt: 0.42, segs: 5, deep: true },
        { ang: 0.92, dist: 0.58, hMul: 0.46, rMul: 0.48, tilt: 0.46, segs: 5, deep: false }
    ];
    for (let i = 0; i < L.spireCount; i++) {
        const sp = spireSpecs[i];
        const sGeo = buildCrystalGeo(L.rHero * sp.rMul * 0.82, L.rHero * sp.rMul, L.heroH * sp.hMul, sp.segs);
        const sm = markNamedPart(makeMesh(`mineral_spire_${i + 1}`, sGeo, sp.deep ? matCrystalDeep : matCrystal));
        const sx = Math.cos(sp.ang) * sp.dist * S;
        const sz = Math.sin(sp.ang) * sp.dist * S;
        sm.position.set(sx, -0.10 * S, sz);
        sm.rotation.set(Math.sin(sp.ang) * sp.tilt, sp.ang * 0.7, -Math.cos(sp.ang) * sp.tilt);
        corePivot.add(sm);
    }

    const shardGeo = buildCrystalGeo(0.085 * S, 0.105 * S, 0.42 * S, 5);
    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2 + 0.48;
        const dist = (0.66 + (i % 2) * 0.14) * S;
        const shard = makeMesh(`mineral_shard_${i + 1}`, shardGeo, i % 3 === 0 ? matEnergyCore : matCrystal);
        shard.position.set(Math.cos(ang) * dist, -0.18 * S, Math.sin(ang) * dist);
        shard.rotation.set(Math.sin(ang) * 0.52, ang, -Math.cos(ang) * 0.52);
        const sc = 0.75 + (i % 3) * 0.16;
        shard.scale.set(sc, sc, sc);
        corePivot.add(shard);
    }
    shardGeo.dispose();

    const veinSpecs = [
        [[-0.44 * S, -0.02 * S, 0.30 * S], [-0.12 * S, 0.08 * S, 0.14 * S], [0.24 * S, 0.04 * S, 0.34 * S]],
        [[0.36 * S, -0.04 * S, -0.26 * S], [0.06 * S, 0.07 * S, -0.10 * S], [-0.32 * S, -0.02 * S, -0.36 * S]]
    ];
    for (const [vi, pts] of veinSpecs.entries()) {
        const vGeo = makeTaperedTube(pts, [0.024 * S, 0.042 * S, 0.022 * S], 10, 6);
        const vm = makeMesh(`mineral_fissure_vein_${vi + 1}`, vGeo, matEnergyCore, false);
        corePivot.add(vm);
    }

    const nuggetGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 6, hSeg: 5, amp: 0.18, scaleX: 1.2, scaleY: 0.75, scaleZ: 0.95, seed: 88 })));
    const nuggetCoords = [
        [-0.96 * S, 0.62 * S, 0.4],
        [0.24 * S, 1.02 * S, 1.3],
        [-0.86 * S, -0.68 * S, 2.2]
    ];
    for (const [ni, [nx, nz, ry]] of nuggetCoords.entries()) {
        const nug = makeMesh(`mineral_ore_nugget_${ni + 1}`, nuggetGeo, ni === 1 ? matCrystal : matCrystalDeep);
        nug.position.set(nx, L.plinthH + 0.04 * S, nz);
        nug.rotation.set(0.12, ry, -0.08);
        bedrockGroup.add(nug);
    }
    nuggetGeo.dispose();

    const mossGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.3, scaleY: 0.42, scaleZ: 1.05, seed: 19 });
    for (const [mi, mx, mz] of [[1, -0.94 * S, 0.04 * S], [2, 0.56 * S, -0.88 * S]]) {
        const moss = makeMesh(`mineral_moss_tuft_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, L.plinthH + 0.02 * S, mz);
        moss.rotation.y = mi * 1.1;
        bedrockGroup.add(moss);
    }
    mossGeo.dispose();

    if (hasSurveyRig) {
        const rigGroup = makeGroup('rts_survey_rig_group');
        animGroup.add(rigGroup);

        const bx = 0.84 * S;
        const bz = 0.56 * S;
        const baseY = L.plinthH - 0.02 * S;

        const footPad = markNamedPart(makeMesh('survey_beacon_foot', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.42 * S, 0.04 * S, 2, L.smooth, 0.90)), matSteel));
        footPad.position.set(bx, baseY + 0.08 * S, bz);
        footPad.rotation.y = -0.45;
        rigGroup.add(footPad);

        const mastBody = markNamedPart(makeMesh('survey_beacon_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.beaconW, L.beaconH * 0.72, L.beaconD, 0.04 * S, 2, L.smooth, 0.92)), matSteel));
        mastBody.position.set(bx, baseY + 0.14 * S + L.beaconH * 0.36, bz);
        mastBody.rotation.y = -0.45;
        rigGroup.add(mastBody);

        const screenRecess = makeMesh('survey_telemetry_panel', makeRecessedPanel(L.beaconW * 0.74, L.beaconH * 0.34, 0.08 * S, 0.028 * S, 0.045 * S, 0.012 * S), matBrass);
        const fSin = Math.sin(-0.45);
        const fCos = Math.cos(-0.45);
        const panelY = baseY + 0.14 * S + L.beaconH * 0.44;
        screenRecess.position.set(bx + fSin * (L.beaconD * 0.5 + 0.015 * S), panelY, bz + fCos * (L.beaconD * 0.5 + 0.015 * S));
        screenRecess.rotation.y = -0.45;
        rigGroup.add(screenRecess);

        mountSurfaceDecal('survey_telemetry_screen', screenRecess, telemetryDecalMat, [L.beaconW * 0.58, L.beaconH * 0.25], {
            face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: rigGroup
        });

        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.14 * S, 0.06 * S], [0.11 * S, 0.11 * S], [0, 0.11 * S]
        ], 10));
        const collarMesh = makeMesh('survey_beacon_collar', collarGeo, matBrass);
        const topY = baseY + 0.14 * S + L.beaconH * 0.70;
        collarMesh.position.set(bx, topY, bz);
        rigGroup.add(collarMesh);

        const beaconLensGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.105 * S, 0.10 * S], [0.075 * S, 0.18 * S], [0, 0.20 * S]
        ], 10);
        const beaconLens = markNamedPart(makeMesh('survey_beacon_lens', beaconLensGeo, matEnergyCore, false));
        beaconLens.position.set(bx, topY + 0.09 * S, bz);
        rigGroup.add(beaconLens);

        const capGeo = makeRoundedBox(0.16 * S, 0.045 * S, 0.16 * S, 0.015 * S, 1, 2.5);
        const capMesh = makeMesh('survey_beacon_cap', capGeo, matSteel);
        capMesh.position.set(bx, topY + 0.29 * S, bz);
        capMesh.rotation.y = -0.45;
        rigGroup.add(capMesh);

        makeStrutBetween('survey_antenna_rod', [bx - fCos * 0.12 * S, topY + 0.02 * S, bz + fSin * 0.12 * S], [bx - fCos * 0.14 * S, topY + 0.48 * S, bz + fSin * 0.14 * S], [0.018 * S, 0.010 * S], matBrass, { parent: rigGroup, embed: 0.03 * S });

        makeStrutBetween('survey_clamp_arm_1', [bx, baseY + 0.24 * S, bz], [0.24 * S, L.plinthH + L.outcropH * 0.72, 0.20 * S], [0.048 * S, 0.036 * S], matSteel, { parent: rigGroup, embed: 0.04 * S });
        makeStrutBetween('survey_clamp_arm_2', [-0.88 * S, baseY + 0.06 * S, -0.34 * S], [-0.30 * S, L.plinthH + L.outcropH * 0.70, -0.18 * S], [0.052 * S, 0.038 * S], matSteel, { parent: rigGroup, embed: 0.04 * S });

        const anchorBracket = markNamedPart(makeMesh('survey_anchor_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.20 * S, 0.28 * S, 0.03 * S, 2, L.smooth)), matSteel));
        anchorBracket.position.set(-0.90 * S, baseY + 0.10 * S, -0.36 * S);
        anchorBracket.rotation.y = 0.65;
        rigGroup.add(anchorBracket);

        const rBolt = 0.032 * S;
        const boltGeo = makeLatheProfile([[0, 0], [rBolt, 0], [rBolt, 0.035 * S], [0, 0.035 * S]], 6);
        for (const [bi, px, py, pz] of [
            [1, bx + 0.12 * S, baseY + 0.16 * S, bz + 0.12 * S],
            [2, bx - 0.12 * S, baseY + 0.16 * S, bz - 0.12 * S],
            [3, -0.90 * S, baseY + 0.20 * S, -0.36 * S]
        ]) {
            const bolt = makeMesh(`survey_bolt_${bi}`, boltGeo, matBrass);
            bolt.position.set(px, py, pz);
            rigGroup.add(bolt);
        }
        boltGeo.dispose();

        addAutoCollider(rigGroup, { name: 'col_survey_rig', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH * 0.5, L.rPlinth + 0.12 * S], [0, 0, 0], { accepts: ['tool', 'prop_small'] });
    addSocket('roof_mount', corePivot, [0, L.heroH + 0.10 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', corePivot, [0, L.heroH * 0.45, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider(bedrockGroup, { name: 'col_mineral_bedrock', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(corePivot, { name: 'col_mineral_crystals', type: 'capsule', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}