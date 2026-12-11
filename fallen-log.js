// Asset: fallen_log | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi forest diorama fallen log with flared roots, moss cushions, toadstools, shelf fungi, ferns, and tree-ring cut end.
export const meta = {
    id: 'fallen_log',
    name: 'Fallen Forest Log',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.5, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cover_obstacle', 'nature_diorama', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['nature', 'forest', 'log', 'wood', 'moss', 'mushroom', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'woodland_moss', options: ['woodland_moss', 'autumn_amber', 'twilight_fungi'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        logLength: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 3.0, step: 0.2 },
        hasMushroomsAndFern: { type: 'boolean', group: 'structure', default: true },
        hasBrokenStump: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Woodland Moss Log', values: { season: 'woodland_moss', accentColor: '', logLength: 2.4, hasMushroomsAndFern: true, hasBrokenStump: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Trimmed Camp Log', values: { season: 'woodland_moss', accentColor: '', logLength: 1.8, hasMushroomsAndFern: false, hasBrokenStump: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Ancient Autumn Trunk', values: { season: 'autumn_amber', accentColor: '', logLength: 3.0, hasMushroomsAndFern: true, hasBrokenStump: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Glowing Spore Log', values: { season: 'twilight_fungi', accentColor: '#00E5FF', logLength: 2.2, hasMushroomsAndFern: true, hasBrokenStump: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Fungi Bridge', values: { season: 'autumn_amber', accentColor: '#FF9E2C', logLength: 2.6, hasMushroomsAndFern: true, hasBrokenStump: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['forest_mushroom_cluster', 'mossy_forest_boulder', 'woodland_tree_stump', 'campfire_stone_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        makeGroundFoliageClump, makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['woodland_moss', 'autumn_amber', 'twilight_fungi'], 'woodland_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const logLength = clamp(options.logLength, 1.8, 3.0, 2.4);
    const hasMushroomsAndFern = options.hasMushroomsAndFern !== undefined ? Boolean(options.hasMushroomsAndFern) : true;
    const hasBrokenStump = options.hasBrokenStump !== undefined ? Boolean(options.hasBrokenStump) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ season, accentColor, logLength, hasMushroomsAndFern, hasBrokenStump, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        woodland_moss: { bark: '#734B2D', heart: '#D4A874', soil: '#5B4636', moss: '#56A846', fern: '#3B8C5A', cap: '#D64545', shelf: '#D8B27C', stone: '#7A828E', glow: '#FF9E2C' },
        autumn_amber: { bark: '#693E23', heart: '#DCA96E', soil: '#5A3F2E', moss: '#9E8C38', fern: '#B86B2B', cap: '#E07A2E', shelf: '#C78F52', stone: '#807B74', glow: '#FF9E2C' },
        twilight_fungi: { bark: '#4C3D4A', heart: '#A88C7E', soil: '#3D3744', moss: '#367A6E', fern: '#2B6968', cap: '#7E4FD6', shelf: '#6AA6B8', stone: '#646C7A', glow: '#00E5FF' }
    };
    const pal = PALETTES[season] || PALETTES.woodland_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        logLen: logLength * S,
        halfLen: logLength * 0.5 * S,
        plinthW: (logLength + 0.82) * S,
        plinthH: 0.16 * S,
        plinthD: 1.48 * S,
        rTrunkRoot: 0.33 * S,
        rTrunkMid: 0.26 * S,
        rTrunkTip: 0.22 * S,
        logCenterY: 0.37 * S
    });

    const matSoil = makeMat('mat_log_soil', 'stone_mineral', { color: pal.soil, roughness: 0.91, metalness: 0.01, aoBottom: 0.52 });
    const matStone = makeMat('mat_log_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02 });
    const matBark = makeMat('mat_log_bark', 'wood_natural', { color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset });
    const matHeart = makeMat('mat_log_heartwood', 'wood_natural', { color: pal.heart, roughness: 0.72, metalness: 0.02 });
    const matHollow = makeMat('mat_log_hollow', 'secondary_trim', { color: '#2B1B12', roughness: 0.92, metalness: 0.01 });
    const matMoss = makeMat('mat_log_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.01, aoBottom: 0.58 });
    const matStem = makeMat('mat_log_shroom_stem', 'organic_skin', { color: '#F2E7D3', roughness: 0.58, metalness: 0.02 });
    const matCap = makeMat('mat_log_shroom_cap', 'cloth_accent', { color: pal.cap, roughness: 0.42, metalness: 0.04 });
    const matShelf = makeMat('mat_log_shelf_fungi', 'secondary_trim', { color: pal.shelf, roughness: 0.52, metalness: 0.03 });
    const matAcorn = makeMat('mat_log_acorn_gloss', 'wood_natural', { color: '#8E4E24', roughness: 0.18, metalness: 0.06 });
    const matSporeGlow = makeMat('mat_log_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const texGrass = makeFoliageAlphaTexture('grass_tuft', { baseColor: '#2E6F40', tipColor: pal.moss });
    const matGrass = makeMat('mat_log_grass', 'primary_surface', {
        color: '#FFFFFF', map: texGrass, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.78, metalness: 0.01, aoBottom: 0.48
    });
    const texFern = makeFoliageAlphaTexture('fern_frond', { baseColor: '#265E3B', tipColor: pal.fern });
    const matFern = makeMat('mat_log_fern', 'primary_surface', {
        color: '#FFFFFF', map: texFern, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.74, metalness: 0.01, aoBottom: 0.50
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.woodland_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_log_bark) matByName.mat_log_bark.color.set(p.bark);
        if (matByName.mat_log_heartwood) matByName.mat_log_heartwood.color.set(p.heart);
        if (matByName.mat_log_soil) matByName.mat_log_soil.color.set(p.soil);
        if (matByName.mat_log_moss) matByName.mat_log_moss.color.set(p.moss);
        if (matByName.mat_log_shroom_cap) matByName.mat_log_shroom_cap.color.set(p.cap);
        if (matByName.mat_log_shelf_fungi) matByName.mat_log_shelf_fungi.color.set(p.shelf);
        if (matByName.mat_log_stone) matByName.mat_log_stone.color.set(p.stone);
        if (matByName.mat_log_spore_glow) {
            matByName.mat_log_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_log_spore_glow, g, 0.18);
            setNightEmissive(matByName.mat_log_spore_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('log_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.5, 0.95), matSoil));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const soilMound = makeMesh('log_soil_mound', makeSmoothBlob(0.55 * S, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: (L.logLen * 0.92) / (1.1 * S), scaleY: 0.24, scaleZ: 1.05, seed: 11 }), matMoss);
    soilMound.position.set(-0.04 * S, L.plinthH + 0.01 * S, 0.02 * S);
    animGroup.add(soilMound);

    const trunkPts = [
        [-L.halfLen, L.logCenterY + 0.04 * S, -0.05 * S],
        [-L.halfLen * 0.46, L.logCenterY + 0.01 * S, 0.05 * S],
        [L.halfLen * 0.10, L.logCenterY - 0.01 * S, 0.06 * S],
        [L.halfLen * 0.60, L.logCenterY, -0.02 * S],
        [L.halfLen, L.logCenterY + 0.02 * S, -0.05 * S]
    ];
    const trunkRadii = [L.rTrunkRoot, L.rTrunkMid * 1.06, L.rTrunkMid, L.rTrunkMid * 0.92, L.rTrunkTip];
    const trunkMesh = markNamedPart(makeMesh('log_trunk_main', bakeConvexEdgeHighlight(makeTaperedTube(trunkPts, trunkRadii, 18, 14, { capEnds: true })), matBark));
    animGroup.add(trunkMesh);

    const cutCapGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rTrunkTip * 0.92, -0.022 * S],
        [L.rTrunkTip * 0.95, 0.010 * S], [L.rTrunkTip * 0.89, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const cutCap = markNamedPart(makeMesh('log_end_cut_cap', cutCapGeo, matHeart));
    cutCap.position.set(L.halfLen - 0.004 * S, L.logCenterY + 0.02 * S, -0.05 * S);
    cutCap.rotation.set(0, 0.06, -Math.PI * 0.5);
    animGroup.add(cutCap);

    const ringDecalMat = makeCanvasDecal('mat_log_tree_rings', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.fillStyle = pal.heart;
        ctx2d.fillRect(0, 0, w, h);
        for (let i = 1; i <= 7; i++) {
            const rad = (w * 0.44) * (i / 7);
            ctx2d.beginPath();
            ctx2d.ellipse(cx + (i % 2 === 0 ? 4 : -3), cy + (i % 3 === 0 ? -3 : 2), rad, rad * 0.94, i * 0.2, 0, Math.PI * 2);
            ctx2d.strokeStyle = i % 2 === 0 ? '#9C6B3F' : '#7A4E2A';
            ctx2d.lineWidth = i === 7 ? 14 : 6;
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.34, cy - h * 0.14);
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx - w * 0.22, cy + h * 0.28);
        ctx2d.strokeStyle = '#5A361C';
        ctx2d.lineWidth = 5;
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.02, clipCircle: true });
    mountSurfaceDecal('log_end_rings_decal', cutCap, ringDecalMat, [L.rTrunkTip * 1.62, L.rTrunkTip * 1.62], { face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    const backCapGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rTrunkRoot * 0.88, -0.02 * S], [L.rTrunkRoot * 0.84, 0.02 * S], [0, 0.02 * S]
    ], 14);
    const backCap = makeMesh('log_root_end_cap', backCapGeo, matHeart);
    backCap.position.set(-L.halfLen + 0.004 * S, L.logCenterY + 0.04 * S, -0.05 * S);
    backCap.rotation.set(0, -0.08, Math.PI * 0.5);
    animGroup.add(backCap);

    const knotRimGeo = makeLatheProfile([
        [0, -0.02 * S], [0.115 * S, -0.02 * S], [0.125 * S, 0.028 * S],
        [0.082 * S, 0.042 * S], [0.068 * S, 0.015 * S], [0, 0.015 * S]
    ], 12);
    const knotRim = markNamedPart(makeMesh('log_knot_rim', knotRimGeo, matBark));
    knotRim.position.set(-L.halfLen * 0.18, L.logCenterY + 0.06 * S, L.rTrunkMid * 0.96);
    knotRim.rotation.set(Math.PI * 0.44, 0, 0.08);
    const knotCore = makeMesh('log_knot_cavity', makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleZ: 0.45 }), matHollow);
    knotCore.position.set(-L.halfLen * 0.18, L.logCenterY + 0.06 * S, L.rTrunkMid * 0.98 + 0.018 * S);
    animGroup.add(knotRim, knotCore);

    const barkRibData = [
        { name: 'log_bark_rib_1', pts: [[-L.halfLen * 0.65, L.logCenterY + 0.17 * S, 0.18 * S], [-L.halfLen * 0.15, L.logCenterY + 0.18 * S, 0.20 * S], [L.halfLen * 0.35, L.logCenterY + 0.15 * S, 0.16 * S]], r: [0.042 * S, 0.048 * S, 0.032 * S] },
        { name: 'log_bark_rib_2', pts: [[-L.halfLen * 0.55, L.logCenterY + 0.14 * S, -0.18 * S], [0.02 * S, L.logCenterY + 0.16 * S, -0.16 * S], [L.halfLen * 0.55, L.logCenterY + 0.12 * S, -0.17 * S]], r: [0.040 * S, 0.046 * S, 0.032 * S] },
        { name: 'log_bark_rib_3', pts: [[-L.halfLen * 0.72, L.logCenterY - 0.10 * S, 0.22 * S], [-L.halfLen * 0.22, L.logCenterY - 0.11 * S, 0.24 * S], [L.halfLen * 0.28, L.logCenterY - 0.09 * S, 0.20 * S]], r: [0.036 * S, 0.042 * S, 0.030 * S] }
    ];
    for (const rb of barkRibData) {
        const rib = makeMesh(rb.name, makeTaperedTube(rb.pts, rb.r, 10, 8, { capEnds: true }), matBark);
        animGroup.add(rib);
    }

    const mossPads = [
        [-L.halfLen * 0.42, L.logCenterY + L.rTrunkMid * 0.88, 0.05 * S, 0.24 * S, 1.45, 0.46, 0.92, 21],
        [L.halfLen * 0.06, L.logCenterY + L.rTrunkMid * 0.86, -0.02 * S, 0.22 * S, 1.38, 0.44, 0.96, 22],
        [L.halfLen * 0.52, L.logCenterY + L.rTrunkTip * 0.86, 0.02 * S, 0.19 * S, 1.32, 0.42, 0.88, 23],
        [-L.halfLen * 0.12, L.logCenterY + L.rTrunkMid * 0.55, -0.18 * S, 0.18 * S, 1.28, 0.50, 0.85, 24]
    ];
    for (let i = 0; i < mossPads.length; i++) {
        const [mx, my, mz, rM, sx, sy, sz, sd] = mossPads[i];
        const pad = makeMesh(`log_moss_pad_${i + 1}`, makeSmoothBlob(rM, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: sd }), matMoss);
        pad.position.set(mx, my, mz);
        pad.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.18, (rand() - 0.5) * 0.10);
        animGroup.add(pad);
    }

    const maxPx = L.plinthW * 0.5 - 0.18 * S;
    const maxPz = L.plinthD * 0.5 - 0.18 * S;
    const pebbles = [
        [clamp(L.halfLen * 0.58, -maxPx, maxPx, 0.6 * S), 0.42 * S, 0.11 * S, 1.35, 0.68, 1.05, 31],
        [clamp(-L.halfLen * 0.34, -maxPx, maxPx, -0.4 * S), 0.45 * S, 0.095 * S, 1.25, 0.62, 1.12, 32],
        [clamp(L.halfLen * 0.18, -maxPx, maxPx, 0.2 * S), -0.44 * S, 0.115 * S, 1.40, 0.66, 0.98, 33],
        [clamp(-L.halfLen * 0.66, -maxPx, maxPx, -0.7 * S), -0.38 * S, 0.088 * S, 1.22, 0.72, 1.08, 34]
    ];
    for (let i = 0; i < pebbles.length; i++) {
        const [px, pz, rP, sx, sy, sz, sd] = pebbles[i];
        const stone = makeMesh(`log_pebble_${i + 1}`, makeSmoothBlob(rP, { wSeg: 8, hSeg: 6, amp: 0.09, scaleX: sx, scaleY: sy, scaleZ: sz, seed: sd }), matStone);
        stone.position.set(px, L.plinthH + rP * sy * 0.42, clamp(pz, -maxPz, maxPz, 0));
        stone.rotation.y = rand() * Math.PI * 2;
        animGroup.add(stone);
    }

    const grassClumpSpots = [
        [clamp(-L.halfLen * 0.52, -maxPx, maxPx, -0.5 * S), clamp(0.42 * S, -maxPz, maxPz, 0.38 * S), 0.36 * S],
        [clamp(L.halfLen * 0.44, -maxPx, maxPx, 0.5 * S), clamp(-0.42 * S, -maxPz, maxPz, -0.38 * S), 0.34 * S]
    ];
    for (let i = 0; i < grassClumpSpots.length; i++) {
        const [gx, gz, gh] = grassClumpSpots[i];
        const clump = makeGroundFoliageClump(`log_grass_clump_${i + 1}`, matGrass, { blades: 5, width: 0.24 * S, height: gh, tiltDeg: 24 });
        clump.position.set(gx, L.plinthH - 0.02 * S, gz);
        clump.rotation.y = rand() * Math.PI * 2;
        animGroup.add(clump);
    }

    if (hasBrokenStump) {
        const rootSpecs = [
            [[-L.halfLen + 0.16 * S, L.logCenterY + 0.02 * S, -0.02 * S], [-L.halfLen - 0.12 * S, L.plinthH + 0.14 * S, 0.24 * S], [-L.halfLen - 0.24 * S, L.plinthH - 0.03 * S, 0.38 * S]],
            [[-L.halfLen + 0.14 * S, L.logCenterY + 0.04 * S, -0.06 * S], [-L.halfLen - 0.14 * S, L.plinthH + 0.16 * S, -0.26 * S], [-L.halfLen - 0.25 * S, L.plinthH - 0.03 * S, -0.40 * S]],
            [[-L.halfLen + 0.12 * S, L.logCenterY + 0.18 * S, -0.05 * S], [-L.halfLen - 0.10 * S, L.logCenterY + 0.34 * S, -0.08 * S], [-L.halfLen - 0.20 * S, L.logCenterY + 0.42 * S, -0.04 * S]],
            [[-L.halfLen + 0.18 * S, L.logCenterY - 0.08 * S, 0.06 * S], [-L.halfLen - 0.08 * S, L.plinthH + 0.06 * S, 0.08 * S], [-L.halfLen - 0.22 * S, L.plinthH - 0.03 * S, 0.06 * S]]
        ];
        for (let i = 0; i < rootSpecs.length; i++) {
            const rootMesh = makeMesh(`log_flared_root_${i + 1}`, makeTaperedTube(rootSpecs[i], [0.115 * S, 0.075 * S, 0.036 * S], 10, 8, { capEnds: true }), matBark);
            animGroup.add(rootMesh);
        }

        const stubPts = [
            [L.halfLen * 0.24, L.logCenterY + 0.08 * S, -0.08 * S],
            [L.halfLen * 0.38, L.logCenterY + 0.34 * S, -0.22 * S],
            [L.halfLen * 0.48, L.logCenterY + 0.54 * S, -0.32 * S]
        ];
        const branchStub = markNamedPart(makeMesh('log_broken_branch_stub', makeTaperedTube(stubPts, [0.13 * S, 0.105 * S, 0.085 * S], 10, 10, { capEnds: true }), matBark));
        animGroup.add(branchStub);

        const stubCapGeo = makeLatheProfile([[0, -0.015 * S], [0.078 * S, -0.015 * S], [0.074 * S, 0.014 * S], [0, 0.014 * S]], 10);
        const stubCap = makeMesh('log_branch_stub_cap', stubCapGeo, matHeart);
        stubCap.position.set(L.halfLen * 0.48, L.logCenterY + 0.54 * S, -0.32 * S);
        stubCap.rotation.set(-0.46, 0, -0.44);
        animGroup.add(stubCap);

        const acornGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0.016 * S], [0.044 * S, 0.050 * S],
            [0.038 * S, 0.078 * S], [0, 0.084 * S]
        ], 10);
        const acornCapGeo = makeLatheProfile([
            [0, 0.058 * S], [0.048 * S, 0.062 * S], [0.042 * S, 0.088 * S], [0.012 * S, 0.105 * S], [0, 0.105 * S]
        ], 10);
        for (const [ai, ax, az, rz] of [[1, -L.halfLen * 0.02, 0.34 * S, 0.42], [2, L.halfLen * 0.10, 0.38 * S, -0.35]]) {
            const nut = makeMesh(`log_acorn_nut_${ai}`, acornGeo, matAcorn);
            nut.position.set(clamp(ax, -maxPx, maxPx, 0), L.plinthH + 0.025 * S, clamp(az, -maxPz, maxPz, 0.32 * S));
            nut.rotation.set(0.3, ai * 1.1, rz);
            const cap = makeMesh(`log_acorn_cap_${ai}`, acornCapGeo, matBark);
            cap.position.copy(nut.position);
            cap.rotation.copy(nut.rotation);
            animGroup.add(nut, cap);
        }
        acornGeo.dispose();
        acornCapGeo.dispose();
    }

    if (hasMushroomsAndFern) {
        const capProfile = (rCap, hCap) => makeLatheProfile([
            [0, -0.015 * S], [rCap * 0.94, -0.010 * S], [rCap, 0.020 * S],
            [rCap * 0.86, hCap * 0.62], [rCap * 0.46, hCap * 0.94], [0, hCap]
        ], 14);
        const shrooms = [
            { x: L.halfLen * 0.32, y: L.logCenterY + L.rTrunkMid * 0.72, z: 0.12 * S, h: 0.24 * S, rCap: 0.145 * S, tiltZ: -0.18, tiltX: 0.12 },
            { x: L.halfLen * 0.46, y: L.logCenterY + L.rTrunkTip * 0.68, z: 0.18 * S, h: 0.16 * S, rCap: 0.105 * S, tiltZ: -0.28, tiltX: 0.18 },
            { x: -L.halfLen * 0.48, y: L.plinthH - 0.01 * S, z: 0.36 * S, h: 0.22 * S, rCap: 0.130 * S, tiltZ: 0.14, tiltX: 0.10 },
            { x: -L.halfLen * 0.34, y: L.plinthH - 0.01 * S, z: 0.42 * S, h: 0.14 * S, rCap: 0.092 * S, tiltZ: 0.22, tiltX: 0.15 }
        ];
        const spotGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.55 });
        for (let i = 0; i < shrooms.length; i++) {
            const sh = shrooms[i];
            const sx = clamp(sh.x, -maxPx, maxPx, 0);
            const sz = clamp(sh.z, -maxPz, maxPz, 0);
            const stemPts = [
                [sx, sh.y - 0.02 * S, sz],
                [sx + Math.sin(sh.tiltZ) * sh.h * 0.45, sh.y + sh.h * 0.52, sz + Math.sin(sh.tiltX) * sh.h * 0.45],
                [sx + Math.sin(sh.tiltZ) * sh.h, sh.y + sh.h, sz + Math.sin(sh.tiltX) * sh.h]
            ];
            const stem = makeMesh(`log_shroom_stem_${i + 1}`, makeTaperedTube(stemPts, [sh.rCap * 0.30, sh.rCap * 0.22, sh.rCap * 0.18], 8, 8, { capEnds: true }), matStem);
            const cap = markNamedPart(makeMesh(`log_shroom_cap_${i + 1}`, capProfile(sh.rCap, sh.rCap * 0.72), matCap));
            cap.position.set(stemPts[2][0], stemPts[2][1] - 0.01 * S, stemPts[2][2]);
            cap.rotation.set(sh.tiltX, i * 0.8, -sh.tiltZ);
            const spot = makeMesh(`log_shroom_glow_spot_${i + 1}`, spotGeo, matSporeGlow, false);
            spot.position.set(cap.position.x + Math.sin(i + 0.5) * sh.rCap * 0.32, cap.position.y + sh.rCap * 0.56, cap.position.z + Math.cos(i + 0.5) * sh.rCap * 0.28);
            animGroup.add(stem, cap, spot);
        }
        spotGeo.dispose();

        const shelfPositions = [
            [-L.halfLen * 0.32, L.logCenterY + 0.05 * S, -L.rTrunkMid * 0.88, 0.15 * S],
            [-L.halfLen * 0.16, L.logCenterY - 0.02 * S, -L.rTrunkMid * 0.90, 0.12 * S],
            [L.halfLen * 0.14, L.logCenterY + 0.04 * S, -L.rTrunkMid * 0.86, 0.135 * S]
        ];
        for (let i = 0; i < shelfPositions.length; i++) {
            const [fx, fy, fz, rF] = shelfPositions[i];
            const shelf = makeMesh(`log_shelf_fungus_${i + 1}`, makeSmoothBlob(rF, { wSeg: 10, hSeg: 6, amp: 0.08, scaleX: 1.25, scaleY: 0.28, scaleZ: 1.15, seed: 41 + i }), matShelf);
            shelf.position.set(fx, fy, fz);
            shelf.rotation.set(0.08, (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.12);
            animGroup.add(shelf);
        }

        const fernSpots = [
            [clamp(L.halfLen * 0.68, -maxPx, maxPx, 0.7 * S), clamp(0.30 * S, -maxPz, maxPz, 0.30 * S), 0.44 * S],
            [clamp(-L.halfLen * 0.70, -maxPx, maxPx, -0.7 * S), clamp(-0.34 * S, -maxPz, maxPz, -0.34 * S), 0.48 * S]
        ];
        for (let i = 0; i < fernSpots.length; i++) {
            const [fx, fz, fh] = fernSpots[i];
            const fern = markNamedPart(makeGroundFoliageClump(`log_fern_clump_${i + 1}`, matFern, { blades: 6, width: 0.34 * S, height: fh, tiltDeg: 38 }));
            fern.position.set(fx, L.plinthH - 0.02 * S, fz);
            fern.rotation.y = rand() * Math.PI * 2;
            animGroup.add(fern);
        }
    }

    addSocket('top_stack', animGroup, [0, L.logCenterY + L.rTrunkMid + 0.04 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.44], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('custom_hollow_perch', animGroup, [-L.halfLen * 0.18, L.logCenterY + 0.06 * S, L.rTrunkMid + 0.06 * S], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });

    addAutoCollider(trunkMesh, { name: 'col_fallen_log_trunk', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(plinth, { name: 'col_fallen_log_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}