// Asset: modular_ice_floor_slab | Pack: platformer | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked top-center ice floor slab)
export const meta = {
    id: 'modular_ice_floor_slab',
    name: 'Modular Ice Floor Slab',
    pack: 'platformer',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_surface', 'slippery_ice', 'tiling_floor'],
    sceneTags: ['ice', 'floor', 'slab', 'frozen', 'modular', 'arctic', 'platformer', 'glacier'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_cyan', options: ['glacial_cyan', 'aurora_frost', 'permafrost_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.36, min: 0.24, max: 0.52, step: 0.04 },
        borderStyle: { type: 'select', group: 'structure', default: 'carved_stone', options: ['carved_stone', 'frozen_iron', 'raw_glacier'] },
        hasFrostClusters: { type: 'boolean', group: 'structure', default: true },
        hasIcicleFringe: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Glacial Carved Slab',
            values: { colorway: 'glacial_cyan', accentColor: '', slabThickness: 0.36, borderStyle: 'carved_stone', hasFrostClusters: true, hasIcicleFringe: true, nightMode: false }
        },
        compact_min: {
            label: 'Slim Bare Permafrost',
            values: { colorway: 'permafrost_slate', accentColor: '', slabThickness: 0.24, borderStyle: 'carved_stone', hasFrostClusters: false, hasIcicleFringe: false, nightMode: false }
        },
        grand_max: {
            label: 'Deep Raw Glacier',
            values: { colorway: 'glacial_cyan', accentColor: '', slabThickness: 0.52, borderStyle: 'raw_glacier', hasFrostClusters: true, hasIcicleFringe: true, nightMode: false }
        },
        night_or_state: {
            label: 'Aurora Cryo Night',
            values: { colorway: 'aurora_frost', accentColor: '#00E5FF', slabThickness: 0.36, borderStyle: 'raw_glacier', hasFrostClusters: true, hasIcicleFringe: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ironbound Frost Deck',
            values: { colorway: 'permafrost_slate', accentColor: '#FF9E2C', slabThickness: 0.40, borderStyle: 'frozen_iron', hasFrostClusters: false, hasIcicleFringe: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_ice_bridge_span', 'modular_ice_corner_pillar', 'modular_ice_step_ramp', 'frozen_crystal_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeVfxAlphaGradient,
        makeCanvasDecal, mountSurfaceDecal, registerMaterialEffect,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_cyan', 'aurora_frost', 'permafrost_slate'], 'glacial_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.24, 0.52, 0.36);
    const borderStyle = pick(options.borderStyle, ['carved_stone', 'frozen_iron', 'raw_glacier'], 'carved_stone');
    const hasFrostClusters = options.hasFrostClusters !== undefined ? Boolean(options.hasFrostClusters) : true;
    const hasIcicleFringe = options.hasIcicleFringe !== undefined ? Boolean(options.hasIcicleFringe) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, borderStyle, hasFrostClusters, hasIcicleFringe, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        glacial_cyan: {
            bedrock: '#4D5C6E',
            trim: '#6D8096',
            deepIce: '#256A8A',
            topIce: '#9CE3F8',
            crystal: '#B9F0FF',
            snow: '#EEF5FB',
            iron: '#3A434E',
            brass: '#C99E4E',
            glow: '#00E5FF'
        },
        aurora_frost: {
            bedrock: '#444F68',
            trim: '#637191',
            deepIce: '#2E568C',
            topIce: '#A7D8FF',
            crystal: '#C8E6FF',
            snow: '#EDF3FC',
            iron: '#363E4F',
            brass: '#B898C8',
            glow: '#4DF3D6'
        },
        permafrost_slate: {
            bedrock: '#485059',
            trim: '#65707C',
            deepIce: '#34586B',
            topIce: '#8FC4D9',
            crystal: '#AEDAE8',
            snow: '#E6EFF5',
            iron: '#353C45',
            brass: '#D4A24C',
            glow: '#5CD6FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabH: slabThickness,
        topIceH: 0.032,
        recessFrameH: Math.min(0.11, slabThickness * 0.34),
        bedrockH: Math.max(0.10, slabThickness - 0.032 - Math.min(0.11, slabThickness * 0.34)),
        innerSpan: 1.66,
        borderInset: 0.992,
        curbW: 0.145,
        curbH: 0.036,
        smoothness: roleProfile.smoothness || 2.4
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256,
        wrap: 'repeat',
        steps: 5,
        seed: 713,
        colorRamp: [pal.deepIce, pal.topIce, '#FFFFFF']
    });

    const matBedrock = makeMat('mat_ice_bedrock', 'stone_mineral', {
        color: pal.bedrock,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [-L.slabH, 0]
    });
    const matTrim = makeMat('mat_ice_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [-L.slabH, 0]
    });
    const matDeepIce = makeMat('mat_ice_deep', 'primary_surface', {
        color: pal.deepIce,
        roughness: 0.36,
        metalness: 0.08,
        aoYRange: [-L.slabH, 0]
    });
    const matSnow = makeMat('mat_ice_snow', 'primary_surface', {
        color: pal.snow,
        roughness: 0.86,
        metalness: 0.0
    });
    const matIron = makeMat('mat_ice_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_ice_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matIceSurface = makeMat('mat_ice_surface', 'glass_clear', {
        color: pal.topIce,
        map: causticsTex,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
        side: THREE.FrontSide,
        renderOrder: 4
    });
    registerMaterialEffect(matIceSurface, { scrollUV: [0.014, 0.009] });

    const matCrystal = makeMat('mat_ice_crystal', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.84,
        depthWrite: false,
        side: THREE.FrontSide,
        renderOrder: 5
    });
    const matCryoGlow = makeMat('mat_cryo_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matFrostDecal = makeCanvasDecal('mat_frost_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(235, 248, 255, 0.72)';
        ctx.lineCap = 'round';
        const cracks = [
            [[0.18, 0.22], [0.36, 0.34], [0.46, 0.52], [0.64, 0.62], [0.80, 0.76]],
            [[0.36, 0.34], [0.54, 0.28], [0.74, 0.20]],
            [[0.46, 0.52], [0.30, 0.68], [0.22, 0.82]],
            [[0.64, 0.62], [0.78, 0.48], [0.86, 0.36]]
        ];
        for (const poly of cracks) {
            ctx.lineWidth = 5;
            ctx.beginPath();
            poly.forEach((pt, idx) => {
                if (idx === 0) ctx.moveTo(pt[0] * w, pt[1] * h);
                else ctx.lineTo(pt[0] * w, pt[1] * h);
            });
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(180, 232, 255, 0.45)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.24, h * 0.5 + Math.sin(a) * h * 0.24);
            ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.33, h * 0.5 + Math.sin(a) * h * 0.33);
            ctx.stroke();
        }
    }, {
        width: 512,
        height: 512,
        roughness: 0.22,
        metalness: 0.05,
        transparent: true,
        renderOrder: 6
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ice_bedrock) matByName.mat_ice_bedrock.color.set(p.bedrock);
        if (matByName.mat_ice_trim) matByName.mat_ice_trim.color.set(p.trim);
        if (matByName.mat_ice_deep) matByName.mat_ice_deep.color.set(p.deepIce);
        if (matByName.mat_ice_snow) matByName.mat_ice_snow.color.set(p.snow);
        if (matByName.mat_ice_iron) matByName.mat_ice_iron.color.set(p.iron);
        if (matByName.mat_ice_brass) matByName.mat_ice_brass.color.set(p.brass);
        if (matByName.mat_ice_surface) matByName.mat_ice_surface.color.set(p.topIce);
        if (matByName.mat_ice_crystal) matByName.mat_ice_crystal.color.set(p.crystal);
        if (matByName.mat_cryo_glow) {
            matByName.mat_cryo_glow.color.set(g);
            setDayEmissive(matByName.mat_cryo_glow, g, 0.24);
            setNightEmissive(matByName.mat_cryo_glow, g, 1.45);
        }
    });

    const bedrockGeo = makeRoundedBox(L.tileW, L.bedrockH, L.tileD, 0.012, {
        segments: 1,
        smoothness: L.smoothness,
        flatAxes: ['x', 'z']
    });
    const bedrockMesh = markNamedPart(makeMesh('slab_bedrock_core', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, -L.slabH + L.bedrockH * 0.5, 0);
    animGroup.add(bedrockMesh);

    const frameTopY = -L.topIceH;
    const frameCenterY = frameTopY - L.recessFrameH * 0.5;
    const subFrameGeo = makeRecessedPanel(L.tileW, L.recessFrameH, L.tileD, 0.16, L.recessFrameH * 0.72, 0.008, {
        upAxis: '+y'
    });
    const subFrameMesh = markNamedPart(makeMesh('slab_subice_frame', subFrameGeo, matTrim));
    subFrameMesh.position.set(0, frameCenterY, 0);
    animGroup.add(subFrameMesh);

    const subBedH = 0.026;
    const subBedGeo = makeRoundedBox(L.innerSpan - 0.02, subBedH, L.innerSpan - 0.02, 0.008, 1, 2.4);
    const subBedMesh = markNamedPart(makeMesh('slab_subice_bed', subBedGeo, matDeepIce));
    subBedMesh.position.set(0, frameTopY - L.recessFrameH * 0.72 + subBedH * 0.5 + 0.006, 0);
    animGroup.add(subBedMesh);

    const strataH = Math.min(0.044, L.bedrockH * 0.28);
    const strataY = -L.slabH + L.bedrockH * 0.52;
    const strataXGeo = makeRoundedBox(1.88, strataH, 0.016, 0.005, 1, 2.5);
    const strataZGeo = makeRoundedBox(0.016, strataH, 1.88, 0.005, 1, 2.5);
    const strataSides = [
        ['n', strataXGeo, 0, strataY, -0.986],
        ['s', strataXGeo, 0, strataY, 0.986],
        ['w', strataZGeo, -0.986, strataY, 0],
        ['e', strataZGeo, 0.986, strataY, 0]
    ];
    for (const [tag, geo, sx, sy, sz] of strataSides) {
        const band = makeMesh(`strata_band_${tag}`, geo, matTrim);
        band.position.set(sx, sy, sz);
        animGroup.add(band);
    }
    strataXGeo.dispose();
    strataZGeo.dispose();

    const footH = Math.min(0.048, L.bedrockH * 0.34);
    const footGeo = makeRoundedBox(0.28, footH, 0.28, 0.012, 1, 2.4);
    const footSigns = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    for (let i = 0; i < footSigns.length; i++) {
        const [sx, sz] = footSigns[i];
        const foot = makeMesh(`under_footing_${i + 1}`, footGeo, matTrim);
        foot.position.set(sx * 0.78, -L.slabH + footH * 0.5 + 0.006, sz * 0.78);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const shardBaseY = frameTopY - L.recessFrameH * 0.42;
    const shardSpecs = [
        [-0.46, -0.42, 0.28, 0.022, 0.16, 0.35],
        [0.44, -0.38, 0.24, 0.020, 0.18, -0.48],
        [-0.36, 0.46, 0.30, 0.022, 0.15, 0.72],
        [0.48, 0.42, 0.26, 0.020, 0.16, -0.25],
        [-0.08, -0.54, 0.22, 0.018, 0.14, 0.15],
        [0.14, 0.56, 0.24, 0.018, 0.14, -0.62]
    ];
    for (let i = 0; i < shardSpecs.length; i++) {
        const [px, pz, sw, sh, sd, ry] = shardSpecs[i];
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(sw, sh, sd, 0.006, 1, 2.2)));
        const shard = makeMesh(`subice_shard_${i + 1}`, sGeo, matCrystal, false);
        shard.position.set(px, shardBaseY + (i % 2) * 0.008, pz);
        shard.rotation.y = ry;
        animGroup.add(shard);
    }

    const cryoY = frameTopY - L.recessFrameH * 0.36;
    const cryoHubPts = [
        [0, 0.16], [0.11, 0.11], [0.16, 0], [0.11, -0.11],
        [0, -0.16], [-0.11, -0.11], [-0.16, 0], [-0.11, 0.11]
    ];
    const cryoHubGeo = makeBeveledExtrude(cryoHubPts, 0.018, 0.005, { axis: 'y', cornerRadius: 0.012 });
    const cryoHub = markNamedPart(makeMesh('cryo_core_hub', cryoHubGeo, matCryoGlow, false));
    cryoHub.position.set(0, cryoY, 0);
    animGroup.add(cryoHub);

    const veinGeo = makeRoundedBox(0.036, 0.014, 0.38, 0.004, 1, 2.5);
    const veinDirs = [
        [0, -0.44, 0],
        [0, 0.44, 0],
        [-0.44, 0, Math.PI * 0.5],
        [0.44, 0, Math.PI * 0.5]
    ];
    for (let i = 0; i < veinDirs.length; i++) {
        const [vx, vz, ry] = veinDirs[i];
        const vein = makeMesh(`cryo_vein_${i + 1}`, veinGeo, matCryoGlow, false);
        vein.position.set(vx, cryoY - 0.004, vz);
        vein.rotation.y = ry;
        animGroup.add(vein);
    }
    veinGeo.dispose();

    const topDeckGeo = makeRoundedBox(L.tileW, L.topIceH, L.tileD, 0.006, {
        segments: 1,
        smoothness: 2.6,
        flatAxes: ['x', 'z']
    });
    const topDeckMesh = markNamedPart(makeMesh('slab_ice_top_deck', topDeckGeo, matIceSurface, false));
    topDeckMesh.position.set(0, -L.topIceH * 0.5, 0);
    animGroup.add(topDeckMesh);

    const frostDecal = mountSurfaceDecal('slab_frost_decal', topDeckMesh, matFrostDecal, [1.52, 1.52], {
        face: '+y',
        surfaceOffset: 0.0045,
        conformToSurface: false
    });
    if (frostDecal) markNamedPart(frostDecal);

    if (borderStyle === 'carved_stone') {
        const curbLen = 1.44;
        const curbPos = L.borderInset - L.curbW * 0.5;
        const curbY = -L.curbH * 0.5 - 0.004;
        const curbHGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbLen, L.curbH, L.curbW, 0.010, 1, 2.5));
        const curbVGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, curbLen, 0.010, 1, 2.5));
        const curbs = [
            ['n', curbHGeo, 0, curbY, -curbPos],
            ['s', curbHGeo, 0, curbY, curbPos],
            ['w', curbVGeo, -curbPos, curbY, 0],
            ['e', curbVGeo, curbPos, curbY, 0]
        ];
        for (const [tag, geo, cx, cy, cz] of curbs) {
            const curb = markNamedPart(makeMesh(`border_curb_${tag}`, geo, matTrim));
            curb.position.set(cx, cy, cz);
            animGroup.add(curb);
        }
        curbHGeo.dispose();
        curbVGeo.dispose();

        const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.curbH + 0.010, 0.24, 0.014, 1, 2.4));
        for (let i = 0; i < footSigns.length; i++) {
            const [sx, sz] = footSigns[i];
            const med = makeMesh(`corner_medallion_${i + 1}`, medGeo, matTrim);
            med.position.set(sx * (L.borderInset - 0.125), -L.curbH * 0.5 - 0.002, sz * (L.borderInset - 0.125));
            animGroup.add(med);
        }
        medGeo.dispose();
    } else if (borderStyle === 'frozen_iron') {
        const railLen = 1.46;
        const railPos = L.borderInset - 0.065;
        const railY = -0.016;
        const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, 0.024, 0.11, 0.008, 1, 2.6));
        const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.024, railLen, 0.008, 1, 2.6));
        const rails = [
            ['n', railHGeo, 0, railY, -railPos],
            ['s', railHGeo, 0, railY, railPos],
            ['w', railVGeo, -railPos, railY, 0],
            ['e', railVGeo, railPos, railY, 0]
        ];
        for (const [tag, geo, rx, ry, rz] of rails) {
            const rail = markNamedPart(makeMesh(`iron_bumper_${tag}`, geo, matIron));
            rail.position.set(rx, ry, rz);
            animGroup.add(rail);
        }
        railHGeo.dispose();
        railVGeo.dispose();

        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.030, 0.24, 0.010, 1, 2.6));
        const ringGeo = new THREE.TorusGeometry(0.042, 0.010, 6, 12);
        const rivetGeo = new THREE.CylinderGeometry(0.014, 0.016, 0.014, 8);
        for (let i = 0; i < footSigns.length; i++) {
            const [sx, sz] = footSigns[i];
            const cx = sx * (L.borderInset - 0.125);
            const cz = sz * (L.borderInset - 0.125);
            const plate = markNamedPart(makeMesh(`iron_corner_plate_${i + 1}`, plateGeo, matIron));
            plate.position.set(cx, -0.014, cz);
            animGroup.add(plate);

            const ring = makeMesh(`iron_tie_ring_${i + 1}`, ringGeo, matBrass);
            ring.position.set(cx - sx * 0.04, 0.004, cz - sz * 0.04);
            ring.rotation.x = Math.PI * 0.5;
            animGroup.add(ring);

            const rivet = makeMesh(`iron_corner_rivet_${i + 1}`, rivetGeo, matBrass);
            rivet.position.set(cx + sx * 0.06, 0.002, cz + sz * 0.06);
            animGroup.add(rivet);
        }
        plateGeo.dispose();
        ringGeo.dispose();
        rivetGeo.dispose();
    } else {
        const shelfGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.56, 0.038, 0.20, 0.012, 1, 2.1)));
        const shelfSpecs = [
            [-0.58, -0.84, 0.08],
            [0.62, -0.85, -0.10],
            [-0.60, 0.85, -0.06],
            [0.56, 0.84, 0.09]
        ];
        for (let i = 0; i < shelfSpecs.length; i++) {
            const [gx, gz, ry] = shelfSpecs[i];
            const shelf = markNamedPart(makeMesh(`glacier_shelf_${i + 1}`, shelfGeo, matCrystal, false));
            shelf.position.set(gx, -0.008, gz);
            shelf.rotation.y = ry;
            animGroup.add(shelf);
        }
        shelfGeo.dispose();

        const driftCoords = [
            [-0.78, -0.78, 0.19, 0.045, 0.16],
            [0.80, 0.76, 0.17, 0.042, 0.18],
            [-0.82, 0.78, 0.15, 0.036, 0.15],
            [0.78, -0.80, 0.16, 0.038, 0.15]
        ];
        for (let i = 0; i < driftCoords.length; i++) {
            const [dx, dz, rx, ry, rz] = driftCoords[i];
            const dGeo = makeSmoothBlob(1.0, {
                wSeg: 10,
                hSeg: 7,
                amp: 0.12,
                freq: 2.2,
                scaleX: rx,
                scaleY: ry,
                scaleZ: rz,
                seed: 210 + i * 17
            });
            const drift = makeMesh(`glacier_snowdrift_${i + 1}`, dGeo, matSnow);
            drift.position.set(dx, -0.010, dz);
            animGroup.add(drift);
        }
    }

    if (hasFrostClusters) {
        const clusterAnchors = [
            { x: -0.78, z: -0.76, scale: 1.0, yaw: 0.45 },
            { x: 0.79, z: 0.75, scale: 0.86, yaw: -2.40 },
            { x: -0.80, z: 0.74, scale: 0.72, yaw: 1.85 }
        ];
        const shardOffsets = [
            { dx: 0.0, dz: 0.0, r: 0.048, h: 0.18, tiltX: 0.10, tiltZ: -0.14 },
            { dx: 0.055, dz: 0.032, r: 0.036, h: 0.13, tiltX: 0.24, tiltZ: -0.26 },
            { dx: -0.048, dz: 0.042, r: 0.032, h: 0.11, tiltX: -0.22, tiltZ: 0.20 }
        ];
        for (let c = 0; c < clusterAnchors.length; c++) {
            const anc = clusterAnchors[c];
            const baseGeo = makeSmoothBlob(1.0, {
                wSeg: 10,
                hSeg: 6,
                amp: 0.10,
                freq: 2.1,
                scaleX: 0.13 * anc.scale,
                scaleY: 0.032 * anc.scale,
                scaleZ: 0.12 * anc.scale,
                seed: 410 + c * 29
            });
            const snowBase = makeMesh(`frost_cluster_snow_${c + 1}`, baseGeo, matSnow);
            snowBase.position.set(anc.x, -0.004, anc.z);
            animGroup.add(snowBase);

            for (let s = 0; s < shardOffsets.length; s++) {
                const sh = shardOffsets[s];
                const h = sh.h * anc.scale;
                const rBot = sh.r * anc.scale;
                const rMid = rBot * 0.76;
                const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                    [0, 0],
                    [rBot, 0.004],
                    [rMid, h * 0.68],
                    [0, h]
                ], 6)));
                const crystal = markNamedPart(makeMesh(`frost_crystal_${c + 1}_${s + 1}`, cGeo, matCrystal, false));
                const cosY = Math.cos(anc.yaw);
                const sinY = Math.sin(anc.yaw);
                const ox = sh.dx * anc.scale;
                const oz = sh.dz * anc.scale;
                crystal.position.set(
                    anc.x + ox * cosY - oz * sinY,
                    -0.012,
                    anc.z + ox * sinY + oz * cosY
                );
                crystal.rotation.set(sh.tiltX + (rand() - 0.5) * 0.05, anc.yaw + s * 1.1, sh.tiltZ + (rand() - 0.5) * 0.05);
                animGroup.add(crystal);
            }
        }
    }

    if (hasIcicleFringe) {
        const icicleY = -L.slabH + 0.055;
        const icicleSpots = [
            [-0.64, 0.962, 0.14], [-0.22, 0.962, 0.11], [0.34, 0.962, 0.15], [0.72, 0.962, 0.10],
            [-0.56, -0.962, 0.12], [0.18, -0.962, 0.14], [0.66, -0.962, 0.11],
            [-0.962, -0.46, 0.13], [-0.962, 0.36, 0.11],
            [0.962, -0.32, 0.14], [0.962, 0.48, 0.12]
        ];
        for (let i = 0; i < icicleSpots.length; i++) {
            const [ix, iz, iLen] = icicleSpots[i];
            const rTop = 0.024 + (i % 3) * 0.004;
            const iGeo = makeFaceted(makeLatheProfile([
                [0, -iLen],
                [rTop * 0.46, -iLen * 0.38],
                [rTop, 0],
                [0, 0.014]
            ], 6));
            const icicle = makeMesh(`edge_icicle_${i + 1}`, iGeo, matCrystal, false);
            icicle.position.set(ix, icicleY, iz);
            icicle.rotation.y = (i * 0.95) % (Math.PI * 2);
            animGroup.add(icicle);
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_floor'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_floor'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_ice_slab_main',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.slabH * 0.5, 0],
        halfExtents: [1.0, L.slabH * 0.5, 1.0],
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