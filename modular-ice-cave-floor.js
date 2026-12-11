// Asset: modular_ice_cave_floor | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m x 2.000m locked floor tile, top-center y = 0)
// Features: recessed sub-ice chasm, voronoi caustics ice sheet, frosted flagstones, mining pitons & crystal clusters

export const meta = {
    id: 'modular_ice_cave_floor',
    name: 'Modular Ice Cave Floor',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_floor', 'walkable_surface'],
    sceneTags: ['ice', 'cave', 'floor', 'modular', 'glacier', 'frozen', 'crystal', 'mining'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_cyan', options: ['glacier_cyan', 'abyssal_frost', 'aurora_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabDepth: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.46, step: 0.02 },
        iceRidgeStyle: { type: 'select', group: 'structure', default: 'bordered', options: ['flat_path', 'bordered', 'cracked_chasm'] },
        hasCrystalClusters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Glacier Bordered Floor', values: { colorway: 'glacier_cyan', accentColor: '', slabDepth: 0.34, iceRidgeStyle: 'bordered', hasCrystalClusters: true, nightMode: false } },
        compact_min: { label: 'Flat Permafrost Path', values: { colorway: 'glacier_cyan', accentColor: '', slabDepth: 0.24, iceRidgeStyle: 'flat_path', hasCrystalClusters: false, nightMode: false } },
        grand_max: { label: 'Deep Abyssal Chasm', values: { colorway: 'abyssal_frost', accentColor: '', slabDepth: 0.46, iceRidgeStyle: 'cracked_chasm', hasCrystalClusters: true, nightMode: false } },
        night_or_state: { label: 'Glowing Crystal Cavern', values: { colorway: 'glacier_cyan', accentColor: '#00E5FF', slabDepth: 0.36, iceRidgeStyle: 'bordered', hasCrystalClusters: true, nightMode: true } },
        alt_silhouette: { label: 'Aurora Rift Floor', values: { colorway: 'aurora_violet', accentColor: '#B366FF', slabDepth: 0.30, iceRidgeStyle: 'cracked_chasm', hasCrystalClusters: false, nightMode: false } }
    },
    relatedAssets: ['modular_ice_cave_wall', 'modular_ice_cave_arch', 'frozen_crystal_lantern', 'frost_mining_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_cyan', 'abyssal_frost', 'aurora_violet'], 'glacier_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabDepth = clamp(options.slabDepth, 0.24, 0.46, 0.34);
    const iceRidgeStyle = pick(options.iceRidgeStyle, ['flat_path', 'bordered', 'cracked_chasm'], 'bordered');
    const hasCrystalClusters = options.hasCrystalClusters !== undefined ? Boolean(options.hasCrystalClusters) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabDepth, iceRidgeStyle, hasCrystalClusters, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_cyan: {
            bedrock: '#3C4858', frostStone: '#6E8299', snow: '#EAF4FC',
            iceSolid: '#8AD4F2', iceSheet: '#5EC2E8', iron: '#3A424D', glow: '#00E5FF'
        },
        abyssal_frost: {
            bedrock: '#293241', frostStone: '#4D6178', snow: '#DCE9F5',
            iceSolid: '#67AEE0', iceSheet: '#3C88C4', iron: '#303842', glow: '#38BDF8'
        },
        aurora_violet: {
            bedrock: '#38344B', frostStone: '#656082', snow: '#EDEAF8',
            iceSolid: '#9CA6F0', iceSheet: '#7C86E0', iron: '#3B3948', glow: '#B366FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileSize: 2.0,
        halfTile: 1.0,
        slabDepth,
        recessD: 0.10,
        coreH: slabDepth - 0.10,
        rimW: 0.28,
        rimH: 0.092,
        innerSpan: 1.44,
        iceSheetSpan: 1.432,
        iceSheetThick: 0.012,
        flagThick: 0.036,
        hasCrystals: hasCrystalClusters ? 1 : 0
    });

    const matBedrock = makeMat('mat_cave_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [-L.slabDepth, 0]
    });
    const matFrostStone = makeMat('mat_frost_stone', 'secondary_trim', {
        color: pal.frostStone, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [-L.slabDepth, 0.06]
    });
    const matSnow = makeMat('mat_packed_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.78, metalness: 0.0, aoMode: 'cool'
    });
    const matIceSolid = makeMat('mat_glacial_ice', 'primary_surface', {
        color: pal.iceSolid, roughness: 0.16, metalness: 0.08,
        clearcoat: 0.75, clearcoatRoughness: 0.12, aoMode: 'cool'
    });
    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 128, wrap: 'repeat', seed: 109,
        colorRamp: ['#D9F6FF', pal.iceSheet, '#2B6E94', '#163B59']
    });
    const matIceSheet = makeMat('mat_ice_sheet', 'glass_clear', {
        color: pal.iceSheet, map: causticsTex,
        roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    registerMaterialEffect(matIceSheet, { scrollUV: [0.012, 0.008] });

    const matIron = makeMat('mat_mining_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_ice_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const frostMarkDecal = makeCanvasDecal('decal_frost_fracture', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(225, 245, 255, 0.78)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.22);
        ctx.lineTo(w * 0.48, h * 0.46);
        ctx.lineTo(w * 0.86, h * 0.30);
        ctx.moveTo(w * 0.48, h * 0.46);
        ctx.lineTo(w * 0.34, h * 0.84);
        ctx.moveTo(w * 0.48, h * 0.46);
        ctx.lineTo(w * 0.72, h * 0.78);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(56, 72, 92, 0.72)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(235, 248, 255, 0.85)';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.5, w * 0.38);
    }, { size: 256, roughness: 0.65, metalness: 0.04, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cave_bedrock) matByName.mat_cave_bedrock.color.set(p.bedrock);
        if (matByName.mat_frost_stone) matByName.mat_frost_stone.color.set(p.frostStone);
        if (matByName.mat_packed_snow) matByName.mat_packed_snow.color.set(p.snow);
        if (matByName.mat_glacial_ice) matByName.mat_glacial_ice.color.set(p.iceSolid);
        if (matByName.mat_ice_sheet) matByName.mat_ice_sheet.color.set(p.iceSheet);
        if (matByName.mat_ice_crystal) {
            matByName.mat_ice_crystal.color.set(g);
            setDayEmissive(matByName.mat_ice_crystal, g, 0.28);
            setNightEmissive(matByName.mat_ice_crystal, g, 1.45);
        }
    });

    // Primary 2.000m x 2.000m flat-mating permafrost bedrock slab (y in [-slabDepth, -recessD])
    const coreGeo = makeRoundedBox(L.tileSize, L.coreH, L.tileSize, 0.008, {
        segments: 1, smoothness: 2.5, flatAxes: ['x', 'z']
    });
    const coreMesh = markNamedPart(makeMesh('floor_bedrock_core', coreGeo, matBedrock));
    coreMesh.position.set(0, -L.recessD - L.coreH * 0.5, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // 4 non-overlapping perimeter curb rims framing the recessed sub-ice chasm
    const rimNSGeo = makeRoundedBox(L.tileSize, L.rimH, L.rimW, 0.008, {
        segments: 1, smoothness: 2.5, flatAxes: ['x', 'z']
    });
    const rimEWGeo = makeRoundedBox(L.rimW, L.rimH, L.innerSpan, 0.008, {
        segments: 1, smoothness: 2.5, flatAxes: ['x', 'z']
    });
    const rimY = -L.recessD + L.rimH * 0.5;
    for (const [tag, zSign] of [['n', -1], ['s', 1]]) {
        const rim = markNamedPart(makeMesh(`floor_rim_${tag}`, rimNSGeo, matBedrock));
        rim.position.set(0, rimY, zSign * (L.halfTile - L.rimW * 0.5));
        animGroup.add(rim);
    }
    for (const [tag, xSign] of [['w', -1], ['e', 1]]) {
        const rim = markNamedPart(makeMesh(`floor_rim_${tag}`, rimEWGeo, matBedrock));
        rim.position.set(xSign * (L.halfTile - L.rimW * 0.5), rimY, 0);
        animGroup.add(rim);
    }
    rimNSGeo.dispose();
    rimEWGeo.dispose();

    // Walkable translucent frozen ice sheet flush at y = 0.000
    const iceSheetGeo = new THREE.BoxGeometry(L.iceSheetSpan, L.iceSheetThick, L.iceSheetSpan);
    const iceSheetMesh = markNamedPart(makeMesh('ice_sheet_surface', iceSheetGeo, matIceSheet, false));
    iceSheetMesh.position.set(0, -L.iceSheetThick * 0.5, 0);
    animGroup.add(iceSheetMesh);
    iceSheetGeo.dispose();

    // Glowing mineral veins & submerged permafrost boulders beneath the ice sheet
    const veinSpecs = [
        { name: 'chasm_vein_1', pos: [-0.18, -L.recessD + 0.008, -0.14], size: [0.68, 0.018, 0.085], rotY: 0.42 },
        { name: 'chasm_vein_2', pos: [0.22, -L.recessD + 0.008, 0.20], size: [0.56, 0.018, 0.075], rotY: -0.55 }
    ];
    for (const vs of veinSpecs) {
        const vGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(vs.size[0], vs.size[1], vs.size[2], 0.005, 1, 2.4)));
        const vein = makeMesh(vs.name, vGeo, matCrystal, false);
        vein.position.set(vs.pos[0], vs.pos[1], vs.pos[2]);
        vein.rotation.y = vs.rotY;
        animGroup.add(vein);
        vGeo.dispose();
    }

    const boulderSpecs = [
        { pos: [-0.42, -L.recessD + 0.014, 0.34], rBoulder: 0.088, sy: 0.48, seed: 11 },
        { pos: [0.38, -L.recessD + 0.016, -0.36], rBoulder: 0.095, sy: 0.45, seed: 23 },
        { pos: [0.06, -L.recessD + 0.012, -0.44], rBoulder: 0.072, sy: 0.50, seed: 37 },
        { pos: [-0.36, -L.recessD + 0.014, -0.26], rBoulder: 0.076, sy: 0.46, seed: 51 },
        { pos: [0.44, -L.recessD + 0.014, 0.16], rBoulder: 0.082, sy: 0.48, seed: 67 }
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const b = boulderSpecs[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.rBoulder, {
            wSeg: 6, hSeg: 5, amp: 0.18, freq: 2.2, scaleX: 1.25, scaleY: b.sy, scaleZ: 1.1, seed: b.seed
        })));
        const bMesh = makeMesh(`sub_ice_boulder_${i + 1}`, bGeo, matFrostStone);
        bMesh.position.set(b.pos[0], b.pos[1], b.pos[2]);
        bMesh.rotation.y = (rand() - 0.5) * Math.PI;
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    // Walkable frosted flagstones & solid glacial stepping slabs (top at y = +0.010, stepped above ice sheet)
    const flagstoneSpecs = [
        { name: 'frost_flagstone_1', pos: [0.0, -0.008, 0.0], size: [0.54, L.flagThick, 0.48], rotY: 0.04, mat: matFrostStone, isHero: true },
        { name: 'frost_flagstone_2', pos: [-0.08, -0.009, -0.78], size: [0.58, L.flagThick, 0.28], rotY: -0.03, mat: matFrostStone },
        { name: 'frost_flagstone_3', pos: [0.10, -0.009, 0.78], size: [0.60, L.flagThick, 0.28], rotY: 0.03, mat: matFrostStone },
        { name: 'frost_flagstone_4', pos: [-0.80, -0.009, 0.04], size: [0.26, L.flagThick, 0.56], rotY: 0.02, mat: matFrostStone },
        { name: 'frost_flagstone_5', pos: [0.80, -0.009, -0.06], size: [0.26, L.flagThick, 0.58], rotY: -0.02, mat: matFrostStone },
        { name: 'frost_flagstone_6', pos: [-0.46, -0.010, -0.44], size: [0.32, L.flagThick, 0.28], rotY: 0.18, mat: matIceSolid },
        { name: 'frost_flagstone_7', pos: [0.46, -0.010, 0.44], size: [0.34, L.flagThick, 0.26], rotY: -0.15, mat: matIceSolid }
    ];
    let heroFlagMesh = null;
    for (const fs of flagstoneSpecs) {
        const fGeo = bakeConvexEdgeHighlight(makeRoundedBox(fs.size[0], fs.size[1], fs.size[2], 0.009, { segments: 1, smoothness: 2.3 }));
        const fMesh = markNamedPart(makeMesh(fs.name, fGeo, fs.mat));
        fMesh.position.set(fs.pos[0], fs.pos[1], fs.pos[2]);
        fMesh.rotation.y = fs.rotY;
        animGroup.add(fMesh);
        if (fs.isHero) heroFlagMesh = fMesh;
        fGeo.dispose();
    }

    if (heroFlagMesh) {
        mountSurfaceDecal('frost_crack_decal', heroFlagMesh, frostMarkDecal, [0.38, 0.34], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // Cave mining iron ice-cleats & survey pitons anchored into perimeter flagstones
    const pitonPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.024, 0.064, 0.005, 1, 2.5));
    const pitonRingGeo = new THREE.TorusGeometry(0.022, 0.006, 6, 10);
    const pitonCoords = [
        [-0.82, 0.012, -0.46, 0.25],
        [0.82, 0.012, 0.46, -0.30],
        [-0.48, 0.012, 0.82, 1.48],
        [0.48, 0.012, -0.82, -1.52]
    ];
    for (let i = 0; i < pitonCoords.length; i++) {
        const [px, py, pz, ry] = pitonCoords[i];
        const plate = makeMesh(`mining_piton_plate_${i + 1}`, pitonPlateGeo, matIron);
        plate.position.set(px, py, pz);
        plate.rotation.y = ry;
        const ring = makeMesh(`mining_piton_ring_${i + 1}`, pitonRingGeo, matIron);
        ring.position.set(px, py + 0.014, pz);
        ring.rotation.set(Math.PI * 0.45, ry, 0);
        animGroup.add(plate, ring);
    }
    pitonPlateGeo.dispose();
    pitonRingGeo.dispose();

    // Sculpted vinyl snowdrifts embedded into opposing rim corners
    const snowBaseSpecs = [
        { pos: [-0.72, 0.004, 0.72], rSnow: 0.20, sx: 1.15, sy: 0.32, sz: 0.95, seed: 41 },
        { pos: [0.72, 0.004, -0.72], rSnow: 0.19, sx: 1.05, sy: 0.30, sz: 1.15, seed: 59 }
    ];
    for (let i = 0; i < snowBaseSpecs.length; i++) {
        const s = snowBaseSpecs[i];
        const sGeo = makeSmoothBlob(s.rSnow, {
            wSeg: 8, hSeg: 6, amp: 0.12, freq: 1.8, scaleX: s.sx, scaleY: s.sy, scaleZ: s.sz, seed: s.seed
        });
        const sMesh = makeMesh(`snow_drift_${i + 1}`, sGeo, matSnow);
        sMesh.position.set(s.pos[0], s.pos[1], s.pos[2]);
        animGroup.add(sMesh);
        sGeo.dispose();
    }

    // Structure Variant 1: Bordered glacial ice ridges flanking the walkway
    if (iceRidgeStyle === 'bordered') {
        const ridgeSpecs = [
            { pos: [-0.80, 0.068, -0.62], size: [0.26, 0.19, 0.42], rx: 0.04, rz: -0.08, ry: 0.08 },
            { pos: [-0.82, 0.048, 0.02], size: [0.22, 0.15, 0.46], rx: -0.03, rz: -0.06, ry: -0.05 },
            { pos: [-0.79, 0.074, 0.60], size: [0.26, 0.20, 0.40], rx: 0.05, rz: -0.09, ry: 0.06 },
            { pos: [0.80, 0.072, -0.58], size: [0.26, 0.20, 0.42], rx: -0.04, rz: 0.08, ry: -0.07 },
            { pos: [0.82, 0.046, 0.06], size: [0.22, 0.14, 0.44], rx: 0.03, rz: 0.05, ry: 0.04 },
            { pos: [0.79, 0.066, 0.62], size: [0.26, 0.18, 0.38], rx: -0.05, rz: 0.08, ry: -0.06 }
        ];
        for (let i = 0; i < ridgeSpecs.length; i++) {
            const rs = ridgeSpecs[i];
            const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(rs.size[0], rs.size[1], rs.size[2], 0.022, 1, 2.2)));
            const rMesh = markNamedPart(makeMesh(`ice_ridge_block_${i + 1}`, rGeo, matIceSolid));
            rMesh.position.set(rs.pos[0], rs.pos[1], rs.pos[2]);
            rMesh.rotation.set(rs.rx, rs.ry, rs.rz);
            animGroup.add(rMesh);
            rGeo.dispose();
        }
        const extraSnow = [
            { pos: [-0.70, 0.012, -0.74], rSnow: 0.17, seed: 83 },
            { pos: [0.70, 0.012, 0.74], rSnow: 0.18, seed: 97 }
        ];
        for (let i = 0; i < extraSnow.length; i++) {
            const sGeo = makeSmoothBlob(extraSnow[i].rSnow, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 1.9, scaleX: 1.1, scaleY: 0.36, scaleZ: 1.0, seed: extraSnow[i].seed });
            const sMesh = makeMesh(`snow_drift_border_${i + 1}`, sGeo, matSnow);
            sMesh.position.set(extraSnow[i].pos[0], extraSnow[i].pos[1], extraSnow[i].pos[2]);
            animGroup.add(sMesh);
            sGeo.dispose();
        }
    }

    // Structure Variant 2: Cracked chasm cantilevered ice ledges + mining iron grate struts
    if (iceRidgeStyle === 'cracked_chasm') {
        const ledgeShape = [[-0.26, -0.18], [0.28, -0.14], [0.20, 0.18], [-0.22, 0.14]];
        const ledgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(ledgeShape, 0.032, 0.006, { axis: 'y', cornerRadius: 0.018 })));
        const ledgeSpecs = [
            { pos: [-0.56, 0.008, -0.12], rotY: 0.14 },
            { pos: [0.56, 0.008, 0.14], rotY: Math.PI + 0.12 },
            { pos: [0.12, 0.008, -0.58], rotY: -Math.PI * 0.5 + 0.08 },
            { pos: [-0.14, 0.008, 0.58], rotY: Math.PI * 0.5 - 0.10 }
        ];
        for (let i = 0; i < ledgeSpecs.length; i++) {
            const lMesh = markNamedPart(makeMesh(`chasm_ice_ledge_${i + 1}`, ledgeGeo, matIceSolid));
            lMesh.position.set(ledgeSpecs[i].pos[0], ledgeSpecs[i].pos[1], ledgeSpecs[i].pos[2]);
            lMesh.rotation.y = ledgeSpecs[i].rotY;
            animGroup.add(lMesh);
        }
        ledgeGeo.dispose();

        makeStrutBetween('chasm_grate_bar_1', [-0.46, 0.016, -0.26], [0.46, 0.016, -0.26], 0.016, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup });
        makeStrutBetween('chasm_grate_bar_2', [-0.46, 0.016, 0.26], [0.46, 0.016, 0.26], 0.016, matIron, { embed: 0.02, radialSeg: 8, parent: animGroup });
    }

    // Optional Faceted Glacial Crystal Clusters (embedded into perimeter rock, strictly inside |x|,|z| <= 0.94)
    if (hasCrystalClusters) {
        const spireSpecs = [
            { name: 'crystal_spire_nw_1', pos: [-0.72, -0.035, -0.70], rCrys: 0.068, hCrys: 0.36, rx: 0.14, rz: -0.16, ry: 0.3 },
            { name: 'crystal_spire_nw_2', pos: [-0.62, -0.035, -0.78], rCrys: 0.052, hCrys: 0.25, rx: 0.22, rz: -0.08, ry: 1.1 },
            { name: 'crystal_spire_nw_3', pos: [-0.80, -0.035, -0.58], rCrys: 0.046, hCrys: 0.21, rx: -0.08, rz: -0.24, ry: 2.0 },
            { name: 'crystal_spire_se_1', pos: [0.70, -0.035, 0.72], rCrys: 0.060, hCrys: 0.30, rx: -0.16, rz: 0.14, ry: 0.6 },
            { name: 'crystal_spire_se_2', pos: [0.78, -0.035, 0.60], rCrys: 0.045, hCrys: 0.20, rx: -0.06, rz: 0.22, ry: 1.7 }
        ];
        for (const sp of spireSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0],
                [sp.rCrys * 0.85, 0],
                [sp.rCrys, sp.hCrys * 0.72],
                [0, sp.hCrys]
            ], 6)));
            const cMesh = markNamedPart(makeMesh(sp.name, cGeo, matCrystal));
            cMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            cMesh.rotation.set(sp.rx, sp.ry, sp.rz);
            animGroup.add(cMesh);
            cGeo.dispose();
        }
    }

    // Standard 2m modular snap sockets + tile center anchor
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Exact 2.000m walkable terrain box collider with top flush at y = 0
    addCollider({
        name: 'col_ice_floor_slab',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.slabDepth * 0.5, 0],
        halfExtents: [L.halfTile, L.slabDepth * 0.5, L.halfTile],
        layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}