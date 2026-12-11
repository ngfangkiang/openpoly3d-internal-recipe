// Asset: moss_covered_boulder | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi forest boulder with implicit-blob rock massing, plush moss cushions, quartz seams, and optional glowing mushrooms & ferns.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'moss_covered_boulder',
    name: 'Moss Covered Boulder',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_cover', 'biome_scatter', 'night_bioluminescence'],
    sceneTags: ['boulder', 'rock', 'moss', 'forest', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_granite', options: ['emerald_granite', 'autumn_slate', 'deep_forest_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boulderWidth: { type: 'number', group: 'proportion', default: 1.65, min: 1.25, max: 2.15, step: 0.15 },
        mossCoverage: { type: 'select', group: 'structure', default: 'lush', options: ['light', 'lush', 'overgrown'] },
        hasMushroomsAndFerns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Forest Boulder',
            values: { colorway: 'emerald_granite', accentColor: '', boulderWidth: 1.65, mossCoverage: 'lush', hasMushroomsAndFerns: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Trail Rock',
            values: { colorway: 'emerald_granite', accentColor: '', boulderWidth: 1.25, mossCoverage: 'light', hasMushroomsAndFerns: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Ancient Overgrown Monolith',
            values: { colorway: 'deep_forest_basalt', accentColor: '', boulderWidth: 2.15, mossCoverage: 'overgrown', hasMushroomsAndFerns: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Bioluminescent Grove Rock',
            values: { colorway: 'deep_forest_basalt', accentColor: '#00E5FF', boulderWidth: 1.75, mossCoverage: 'lush', hasMushroomsAndFerns: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Autumn Slate Outcrop',
            values: { colorway: 'autumn_slate', accentColor: '#FF9E2C', boulderWidth: 1.95, mossCoverage: 'overgrown', hasMushroomsAndFerns: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['forest_pine_tree', 'glowing_mushroom_cluster', 'wooden_trail_signpost', 'ancient_stone_cairn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeImplicitBlob, makeSmoothBlob, makeTaperedTube,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeFoliageAlphaTexture, makeGroundFoliageClump, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_granite', 'autumn_slate', 'deep_forest_basalt'], 'emerald_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boulderWidth = clamp(options.boulderWidth, 1.25, 2.15, 1.65);
    const mossCoverage = pick(options.mossCoverage, ['light', 'lush', 'overgrown'], 'lush');
    const hasMushroomsAndFerns = options.hasMushroomsAndFerns !== undefined ? Boolean(options.hasMushroomsAndFerns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, boulderWidth, mossCoverage, hasMushroomsAndFerns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_granite: {
            stone: '#7A828E', darkStone: '#535B66', soil: '#5E4633', bark: '#6E4726',
            moss: '#4D9B42', mossBright: '#78C257', fernBase: '#2E6F40', fernTip: '#6BC253',
            quartz: '#CFE2F0', glow: '#76FF9B', stem: '#F2E8D5', lichen: '#B9D68A'
        },
        autumn_slate: {
            stone: '#6B727D', darkStone: '#484E57', soil: '#563D2B', bark: '#633C20',
            moss: '#7B8F3B', mossBright: '#B8A842', fernBase: '#5C6F2E', fernTip: '#C98A36',
            quartz: '#E8D8C3', glow: '#FF9E2C', stem: '#F5E6CC', lichen: '#D9C078'
        },
        deep_forest_basalt: {
            stone: '#525A66', darkStone: '#363C45', soil: '#46372C', bark: '#4F3420',
            moss: '#2E7D4B', mossBright: '#47B36B', fernBase: '#1F5938', fernTip: '#4AC47E',
            quartz: '#A8D8EE', glow: '#00E5FF', stem: '#E5ECF2', lichen: '#7CC7A4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wRatio = boulderWidth / 1.65;
    const L = strictLayout({
        S,
        wRatio,
        plinthR: 1.08 * wRatio * S,
        plinthH: 0.16 * S,
        heroW: boulderWidth * S,
        heroH: 1.18 * (0.85 + 0.15 * wRatio) * S,
        heroD: 1.38 * wRatio * S,
        heroCenterY: 0.56 * (0.85 + 0.15 * wRatio) * S,
        heroTopY: 1.12 * (0.85 + 0.15 * wRatio) * S,
        mossLevel: mossCoverage === 'overgrown' ? 2 : mossCoverage === 'lush' ? 1 : 0
    });

    const matStone = makeMat('mat_boulder_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_boulder_dark_stone', 'secondary_trim', {
        color: pal.darkStone, roughness: 0.74, metalness: 0.04, microKind: 'stone'
    });
    const matSoil = makeMat('mat_boulder_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.01, aoMode: 'warm', aoBottom: 0.55
    });
    const matMoss = makeMat('mat_boulder_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.85, metalness: 0.02, aoMode: 'warm', aoBottom: 0.62
    });
    const matMossBright = makeMat('mat_boulder_moss_bright', 'cloth_accent', {
        color: pal.mossBright, roughness: 0.76, metalness: 0.02, aoMode: 'warm', aoBottom: 0.68
    });
    const matBark = makeMat('mat_boulder_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matQuartz = makeMat('mat_boulder_quartz', 'glass_clear', {
        color: pal.quartz, roughness: 0.14, metalness: 0.18, hdrMetalness: 0.36
    });
    const matMushroomStem = makeMat('mat_boulder_shroom_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
    });
    const matMushroomCap = makeMat('mat_boulder_shroom_cap', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 41, baseColor: pal.fernBase, tipColor: pal.fernTip
    });
    const matFern = makeMat('mat_boulder_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        depthWrite: true, roughness: 0.66, metalness: 0.02, aoMode: 'warm', aoBottom: 0.48
    });

    const matLichenDecal = makeCanvasDecal('mat_boulder_lichen_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.fillStyle = pal.lichen;
        for (let i = 0; i < 18; i++) {
            const ang = (i / 18) * Math.PI * 2;
            const r = w * (0.24 + (i % 3) * 0.055);
            const rx = cx + Math.cos(ang) * r;
            const ry = cy + Math.sin(ang) * r;
            ctx2d.globalAlpha = 0.72 - (i % 3) * 0.14;
            ctx2d.beginPath();
            ctx2d.arc(rx, ry, w * (0.065 + (i % 2) * 0.025), 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.globalAlpha = 0.85;
        ctx2d.strokeStyle = pal.mossBright;
        ctx2d.lineWidth = w * 0.028;
        ctx2d.beginPath();
        for (let t = 0; t <= 40; t++) {
            const frac = t / 40;
            const a = frac * Math.PI * 3.2;
            const rad = frac * w * 0.24;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (t === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.globalAlpha = 1.0;
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.78, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boulder_stone) matByName.mat_boulder_stone.color.set(p.stone);
        if (matByName.mat_boulder_dark_stone) matByName.mat_boulder_dark_stone.color.set(p.darkStone);
        if (matByName.mat_boulder_soil) matByName.mat_boulder_soil.color.set(p.soil);
        if (matByName.mat_boulder_moss) matByName.mat_boulder_moss.color.set(p.moss);
        if (matByName.mat_boulder_moss_bright) matByName.mat_boulder_moss_bright.color.set(p.mossBright);
        if (matByName.mat_boulder_bark) matByName.mat_boulder_bark.color.set(p.bark);
        if (matByName.mat_boulder_quartz) matByName.mat_boulder_quartz.color.set(p.quartz);
        if (matByName.mat_boulder_shroom_stem) matByName.mat_boulder_shroom_stem.color.set(p.stem);
        if (matByName.mat_boulder_shroom_cap) {
            matByName.mat_boulder_shroom_cap.color.set(g);
            setDayEmissive(matByName.mat_boulder_shroom_cap, g, 0.14);
            setNightEmissive(matByName.mat_boulder_shroom_cap, g, 1.45);
        }
    });

    // 1. Grounded Earth Mound Plinth
    const earthGeo = makeSmoothBlob(L.plinthR, {
        wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.4,
        scaleX: 1.06, scaleY: 0.15, scaleZ: 0.94, seed: 11
    });
    const earthBed = markNamedPart(makeMesh('boulder_earth_bed', earthGeo, matSoil));
    earthBed.position.set(0, L.plinthH * 0.56, 0);
    animGroup.add(earthBed);

    // 2. Primary Hero Boulder Core (Implicit Blob with sculpted erosion pocket)
    const rx = L.heroW * 0.44;
    const ry = L.heroH * 0.44;
    const rz = L.heroD * 0.42;
    const heroRawGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.04 * S, 0], rx: rx * 0.96, ry: ry * 0.98, rz: rz * 0.95 },
        { op: 'add', pos: [-rx * 0.36, -ry * 0.16, rz * 0.22], rx: rx * 0.62, ry: ry * 0.66, rz: rz * 0.64 },
        { op: 'add', pos: [rx * 0.34, 0.06 * S, -rz * 0.18], rx: rx * 0.64, ry: ry * 0.78, rz: rz * 0.62 },
        { op: 'add', pos: [-rx * 0.10, ry * 0.38, -rz * 0.08], rx: rx * 0.58, ry: ry * 0.52, rz: rz * 0.56 },
        { op: 'add', pos: [0.06 * S, -ry * 0.28, -rz * 0.34], rx: rx * 0.72, ry: ry * 0.56, rz: rz * 0.58 },
        { op: 'sub', pos: [-rx * 0.42, 0.02 * S, rz * 0.56], r: 0.26 * S, k: 0.08 * S }
    ], { resolution: 22, blend: 0.16 * S, noiseAmp: 0.032 * S, noiseFreq: 2.3, creaseAO: 0.28, seed: 19 });
    const heroGeo = bakeConvexEdgeHighlight(makeFaceted(heroRawGeo), 0.16, 0.28);
    const heroCore = markNamedPart(makeMesh('boulder_hero_core', heroGeo, matStone));
    heroCore.position.set(0, L.heroCenterY, 0);
    animGroup.add(heroCore);

    // 3. Asymmetric Secondary Rock Flanks & Front Step Stone (4-view polish)
    const shoulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.46 * L.wRatio * S, {
        wSeg: 10, hSeg: 8, amp: 0.11, freq: 2.1, scaleX: 1.05, scaleY: 0.84, scaleZ: 0.96, seed: 23
    })), 0.14, 0.3);
    const shoulderL = markNamedPart(makeMesh('boulder_shoulder_l', shoulderGeo, matDarkStone));
    shoulderL.position.set(rx * 0.86, 0.36 * S, 0.14 * S);
    shoulderL.rotation.set(0.05, 0.32, -0.08);
    animGroup.add(shoulderL);

    const rearButtressGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.52 * L.wRatio * S, {
        wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.0, scaleX: 1.12, scaleY: 0.92, scaleZ: 0.92, seed: 29
    })), 0.14, 0.3);
    const rearButtress = markNamedPart(makeMesh('boulder_rear_buttress', rearButtressGeo, matStone));
    rearButtress.position.set(-rx * 0.62, 0.42 * S, -rz * 0.72);
    rearButtress.rotation.set(-0.06, -0.45, 0.05);
    animGroup.add(rearButtress);

    const stepRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.32 * L.wRatio * S, {
        wSeg: 9, hSeg: 7, amp: 0.09, freq: 2.4, scaleX: 1.24, scaleY: 0.48, scaleZ: 0.94, seed: 37
    })), 0.14, 0.3);
    const stepRock = markNamedPart(makeMesh('boulder_front_step', stepRockGeo, matDarkStone));
    stepRock.position.set(-rx * 0.64, 0.16 * S, rz * 0.88);
    stepRock.rotation.y = 0.28;
    animGroup.add(stepRock);

    // 4. Quartz Mineral Seams (High-gloss contrast for PBR roughness ladder)
    const quartzSpecs = [
        { name: 'quartz_seam_pocket', pos: [-rx * 0.36, L.heroCenterY - 0.04 * S, rz * 0.44], rot: [0.35, -0.48, 0.22], sx: 0.11, sy: 0.20, sz: 0.10 },
        { name: 'quartz_seam_side', pos: [rx * 0.62, 0.56 * S, -rz * 0.34], rot: [-0.28, 0.72, -0.42], sx: 0.09, sy: 0.17, sz: 0.09 },
        { name: 'quartz_seam_rear', pos: [-rx * 0.24, 0.44 * S, -rz * 0.78], rot: [-0.45, 0.18, 0.30], sx: 0.10, sy: 0.16, sz: 0.09 }
    ];
    for (const q of quartzSpecs) {
        const qGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(1.0 * S, {
            wSeg: 6, hSeg: 5, amp: 0.12, scaleX: q.sx, scaleY: q.sy, scaleZ: q.sz, seed: 53
        })), 0.22, 0.24);
        const qMesh = makeMesh(q.name, qGeo, matQuartz);
        qMesh.position.set(q.pos[0], q.pos[1], q.pos[2]);
        qMesh.rotation.set(q.rot[0], q.rot[1], q.rot[2]);
        animGroup.add(qMesh);
    }

    // 5. Plush Vinyl-Chibi Moss Cushions (Always present base + lush/overgrown layers)
    const crownMossGeo = makeSmoothBlob(0.56 * L.wRatio * S, {
        wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.3, scaleX: 1.18, scaleY: 0.34, scaleZ: 1.04, seed: 61
    });
    const crownMoss = markNamedPart(makeMesh('moss_crown_cap', crownMossGeo, matMoss));
    crownMoss.position.set(-0.04 * S, L.heroTopY - 0.09 * S, -0.04 * S);
    crownMoss.rotation.set(0.06, 0.22, -0.08);
    animGroup.add(crownMoss);

    const shoulderMossGeo = makeSmoothBlob(0.36 * L.wRatio * S, {
        wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.5, scaleX: 1.15, scaleY: 0.36, scaleZ: 1.02, seed: 67
    });
    const shoulderMoss = markNamedPart(makeMesh('moss_shoulder_pad', shoulderMossGeo, matMossBright));
    shoulderMoss.position.set(rx * 0.84, 0.62 * S, 0.12 * S);
    shoulderMoss.rotation.set(0.10, -0.35, -0.22);
    animGroup.add(shoulderMoss);

    const rearMossGeo = makeSmoothBlob(0.40 * L.wRatio * S, {
        wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.4, scaleX: 1.12, scaleY: 0.38, scaleZ: 0.96, seed: 71
    });
    const rearMoss = makeMesh('moss_rear_cap', rearMossGeo, matMoss);
    rearMoss.position.set(-rx * 0.56, 0.74 * S, -rz * 0.66);
    rearMoss.rotation.set(-0.18, 0.25, 0.14);
    animGroup.add(rearMoss);

    // Basal moss tufts bridging boulder-to-earth contact seam
    const basalTufts = [
        { name: 'moss_base_tuft_fl', pos: [rx * 0.42, 0.17 * S, rz * 0.72], r: 0.20, mat: matMossBright },
        { name: 'moss_base_tuft_br', pos: [rx * 0.52, 0.18 * S, -rz * 0.66], r: 0.22, mat: matMoss }
    ];
    for (const bt of basalTufts) {
        const bGeo = makeSmoothBlob(bt.r * L.wRatio * S, {
            wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.12, seed: 73
        });
        const bMesh = makeMesh(bt.name, bGeo, bt.mat);
        bMesh.position.set(bt.pos[0], bt.pos[1], bt.pos[2]);
        animGroup.add(bMesh);
    }

    // Lush & Overgrown Structural Moss Layers (adds/removes meshes via mossCoverage)
    if (L.mossLevel >= 1) {
        const sidePads = [
            { name: 'moss_crest_highlight', pos: [0.14 * S, L.heroTopY - 0.04 * S, 0.08 * S], r: 0.34, sy: 0.32, mat: matMossBright, rot: [0.12, 0.4, -0.15] },
            { name: 'moss_flank_pad_r', pos: [-rx * 0.74, 0.62 * S, 0.18 * S], r: 0.28, sy: 0.44, mat: matMoss, rot: [0.16, -0.2, 0.42] },
            { name: 'moss_back_cushion', pos: [0.18 * S, 0.54 * S, -rz * 0.78], r: 0.30, sy: 0.42, mat: matMossBright, rot: [-0.36, 0.12, -0.1] }
        ];
        for (const sp of sidePads) {
            const spGeo = makeSmoothBlob(sp.r * L.wRatio * S, {
                wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.15, scaleY: sp.sy, scaleZ: 1.05, seed: 79
            });
            const spMesh = makeMesh(sp.name, spGeo, sp.mat);
            spMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            spMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
            animGroup.add(spMesh);
        }

        // Draping Moss Curtains hugging outer boulder contours
        const drapes = [
            {
                name: 'moss_drape_front',
                pts: [[0.18 * S, L.heroTopY - 0.10 * S, rz * 0.38], [0.24 * S, L.heroCenterY + 0.16 * S, rz * 0.76], [0.20 * S, 0.34 * S, rz * 0.84]],
                radii: [0.13 * S, 0.10 * S, 0.045 * S],
                mat: matMossBright
            },
            {
                name: 'moss_drape_left',
                pts: [[-rx * 0.38, L.heroTopY - 0.12 * S, 0.10 * S], [-rx * 0.78, L.heroCenterY + 0.10 * S, 0.22 * S], [-rx * 0.82, 0.32 * S, 0.26 * S]],
                radii: [0.12 * S, 0.095 * S, 0.04 * S],
                mat: matMoss
            },
            {
                name: 'moss_drape_back',
                pts: [[0.06 * S, L.heroTopY - 0.14 * S, -rz * 0.42], [0.12 * S, L.heroCenterY + 0.08 * S, -rz * 0.80], [0.08 * S, 0.30 * S, -rz * 0.84]],
                radii: [0.12 * S, 0.09 * S, 0.04 * S],
                mat: matMoss
            }
        ];
        for (const dr of drapes) {
            const drGeo = makeTaperedTube(dr.pts, dr.radii, 12, 8, { profile: 'ribbon', aspect: 0.45, capEnds: true });
            animGroup.add(makeMesh(dr.name, drGeo, dr.mat));
        }
    }

    if (L.mossLevel >= 2) {
        const crownPlushGeo = makeSmoothBlob(0.42 * L.wRatio * S, {
            wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.22, scaleY: 0.38, scaleZ: 1.08, seed: 83
        });
        const crownPlush = markNamedPart(makeMesh('moss_overgrown_crown', crownPlushGeo, matMossBright));
        crownPlush.position.set(-0.12 * S, L.heroTopY + 0.01 * S, -0.10 * S);
        animGroup.add(crownPlush);

        const vines = [
            {
                name: 'moss_vine_front_l',
                pts: [[rx * 0.45, 0.78 * S, rz * 0.42], [rx * 0.72, 0.46 * S, rz * 0.56], [rx * 0.64, 0.16 * S, rz * 0.70]],
                radii: [0.055 * S, 0.042 * S, 0.022 * S]
            },
            {
                name: 'moss_vine_rear_l',
                pts: [[rx * 0.32, 0.84 * S, -rz * 0.48], [rx * 0.56, 0.48 * S, -rz * 0.68], [rx * 0.48, 0.18 * S, -rz * 0.76]],
                radii: [0.052 * S, 0.038 * S, 0.020 * S]
            },
            {
                name: 'moss_vine_step',
                pts: [[-rx * 0.46, 0.52 * S, rz * 0.62], [-rx * 0.58, 0.30 * S, rz * 0.80], [-rx * 0.68, 0.16 * S, rz * 0.94]],
                radii: [0.048 * S, 0.036 * S, 0.020 * S]
            }
        ];
        for (const v of vines) {
            const vGeo = makeTaperedTube(v.pts, v.radii, 12, 7, { profile: 'round', capEnds: true });
            animGroup.add(makeMesh(v.name, vGeo, matMossBright));
        }
    }

    // 6. Grounded Perimeter Pebbles (Varied sizes + micro-tilts)
    const pebbleSpecs = [
        [0.14, rx * 0.94, 0.10, rz * 0.46, matStone],
        [0.12, -rx * 0.96, 0.09, 0.06, matDarkStone],
        [0.15, 0.24, 0.11, rz * 0.96, matStone],
        [0.13, 0.42, 0.10, -rz * 0.92, matDarkStone],
        [0.11, -rx * 0.36, 0.09, -rz * 0.98, matStone]
    ];
    for (let i = 0; i < pebbleSpecs.length; i++) {
        const [rPeb, px, py, pz, pMat] = pebbleSpecs[i];
        const pebGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rPeb * S, {
            wSeg: 7, hSeg: 6, amp: 0.12, scaleX: 1.18, scaleY: 0.68, scaleZ: 0.95, seed: 91 + i * 7
        })), 0.12, 0.32);
        const peb = makeMesh(`boulder_pebble_${i + 1}`, pebGeo, pMat);
        peb.position.set(px, py * S, pz);
        peb.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
        animGroup.add(peb);
    }

    // 7. 512px Stylized Lichen & Trail-Mark Decal on Front Face
    mountSurfaceDecal('boulder_lichen_mark', heroCore, matLichenDecal, [0.36 * S, 0.36 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S,
        conformToSurface: 'auto', offsetUV: [-0.06 * S, 0.04 * S], parent: animGroup
    });

    // 8. Hero Asymmetry: Fallen Mossy Root, Glowing Mushroom Cluster & Fern Clumps
    if (hasMushroomsAndFerns) {
        const branchPts = [
            [rx * 0.92, 0.12 * S, rz * 0.72],
            [rx * 0.74, 0.38 * S, rz * 0.44],
            [rx * 0.54, 0.64 * S, rz * 0.16],
            [rx * 0.36, 0.80 * S, -0.02 * S]
        ];
        const branchGeo = makeTaperedTube(branchPts, [0.085 * S, 0.068 * S, 0.052 * S, 0.032 * S], 12, 8, { capEnds: true });
        const fallenBranch = markNamedPart(makeMesh('boulder_fallen_branch', branchGeo, matBark));
        animGroup.add(fallenBranch);

        const twigPts = [
            [rx * 0.64, 0.50 * S, rz * 0.30],
            [rx * 0.78, 0.64 * S, rz * 0.36],
            [rx * 0.86, 0.72 * S, rz * 0.32]
        ];
        const twigGeo = makeTaperedTube(twigPts, [0.036 * S, 0.024 * S, 0.014 * S], 8, 6, { capEnds: true });
        animGroup.add(makeMesh('boulder_branch_twig', twigGeo, matBark));

        // 4 Stylized Forest Mushrooms in dedicated non-overlapping front-right pocket
        const shroomSpecs = [
            { name: 'shroom_1', x: -rx * 0.24, y: 0.12 * S, z: rz * 0.84, h: 0.22 * S, rCap: 0.11 * S, tiltX: 0.12, tiltZ: 0.14 },
            { name: 'shroom_2', x: -rx * 0.06, y: 0.11 * S, z: rz * 0.92, h: 0.16 * S, rCap: 0.085 * S, tiltX: 0.18, tiltZ: -0.10 },
            { name: 'shroom_3', x: -rx * 0.36, y: 0.26 * S, z: rz * 0.76, h: 0.14 * S, rCap: 0.072 * S, tiltX: 0.22, tiltZ: 0.20 },
            { name: 'shroom_4', x: rx * 0.68, y: 0.14 * S, z: rz * 0.68, h: 0.18 * S, rCap: 0.090 * S, tiltX: 0.14, tiltZ: -0.18 }
        ];
        for (const sh of shroomSpecs) {
            const rStem = sh.rCap * 0.26;
            const stemGeo = makeTaperedTube([
                [0, -0.02 * S, 0],
                [sh.tiltZ * 0.06 * S, sh.h * 0.52, sh.tiltX * 0.06 * S],
                [sh.tiltZ * 0.10 * S, sh.h, sh.tiltX * 0.10 * S]
            ], [rStem * 1.25, rStem * 0.92, rStem * 0.82], 8, 7, { capEnds: true });
            const stemMesh = makeMesh(`${sh.name}_stem`, stemGeo, matMushroomStem);
            stemMesh.position.set(sh.x, sh.y, sh.z);
            animGroup.add(stemMesh);

            const capProfile = [
                [0, 0],
                [sh.rCap * 0.78, 0.008 * S],
                [sh.rCap, sh.rCap * 0.22],
                [sh.rCap * 0.82, sh.rCap * 0.54],
                [sh.rCap * 0.42, sh.rCap * 0.74],
                [0, sh.rCap * 0.80]
            ];
            const capGeo = makeLatheProfile(capProfile, 14);
            const capMesh = markNamedPart(makeMesh(`${sh.name}_cap`, capGeo, matMushroomCap));
            capMesh.position.set(
                sh.x + sh.tiltZ * 0.10 * S,
                sh.y + sh.h - 0.015 * S,
                sh.z + sh.tiltX * 0.10 * S
            );
            capMesh.rotation.set(sh.tiltX, 0, -sh.tiltZ);
            animGroup.add(capMesh);
        }

        // 3 Grounded Understory Fern Clumps around perimeter
        const fernPlacements = [
            { name: 'boulder_fern_fl', pos: [rx * 0.86, 0.11 * S, rz * 0.34], w: 0.28 * S, h: 0.34 * S, ry: 0.4 },
            { name: 'boulder_fern_r', pos: [-rx * 0.90, 0.11 * S, -0.18 * S], w: 0.26 * S, h: 0.30 * S, ry: 2.1 },
            { name: 'boulder_fern_back', pos: [rx * 0.18, 0.11 * S, -rz * 0.92], w: 0.30 * S, h: 0.32 * S, ry: 3.6 }
        ];
        for (const fp of fernPlacements) {
            const fernClump = markNamedPart(makeGroundFoliageClump(fp.name, matFern, {
                blades: 7, width: fp.w, height: fp.h, tiltDeg: 38
            }));
            fernClump.position.set(fp.pos[0], fp.pos[1], fp.pos[2]);
            fernClump.rotation.y = fp.ry;
            animGroup.add(fernClump);
        }
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0.04 * S, L.plinthR + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [-0.04 * S, L.heroTopY + 0.04 * S, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider([heroCore, shoulderL, rearButtress], {
        name: 'col_boulder_main', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    addAutoCollider(earthBed, {
        name: 'col_boulder_base', type: 'box', parentNode: animGroup, layer: 'terrain'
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