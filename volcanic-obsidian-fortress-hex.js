// Asset: volcanic_obsidian_fortress_hex | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Pointy-Top +Z 1.732m Volcanic Obsidian Fortress Hex Tile (static_diorama) with stepped basalt terraces,
// recessed gatehouse obsidian keep, asymmetric magma-brazier spire, war banner, flanking bastions & optional magma moat.

export const meta = {
    id: 'volcanic_obsidian_fortress_hex',
    name: 'Volcanic Obsidian Fortress Hex Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'settlement_citadel', 'volcanic_frontier'],
    sceneTags: ['hex', 'tile', 'strategy', 'volcanic', 'obsidian', 'fortress', 'citadel', 'lava', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'ashen_brimstone', 'abyssal_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        spireCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasMagmaMoat: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Magma Citadel',
            values: { colorway: 'obsidian_magma', accentColor: '', elevationLevel: 2, spireCount: 4, hasMagmaMoat: true, nightMode: false }
        },
        compact_min: {
            label: 'Lowland Basalt Outpost',
            values: { colorway: 'obsidian_magma', accentColor: '', elevationLevel: 1, spireCount: 2, hasMagmaMoat: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Brimstone Stronghold',
            values: { colorway: 'ashen_brimstone', accentColor: '', elevationLevel: 4, spireCount: 6, hasMagmaMoat: true, nightMode: false }
        },
        night_or_state: {
            label: 'Abyssal Night Eruption',
            values: { colorway: 'abyssal_amethyst', accentColor: '#FF3B6B', elevationLevel: 3, spireCount: 5, hasMagmaMoat: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Dry Ashen Bastion Ridge',
            values: { colorway: 'ashen_brimstone', accentColor: '#FF9E2C', elevationLevel: 3, spireCount: 4, hasMagmaMoat: false, nightMode: false }
        }
    },
    relatedAssets: ['volcanic_lava_river_hex', 'dwarven_basalt_forge_hex', 'obsidian_siege_tower', 'volcanic_ember_sentinel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'ashen_brimstone', 'abyssal_amethyst'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const spireCount = clampInt(options.spireCount, 2, 6, 4);
    const hasMagmaMoat = options.hasMagmaMoat !== undefined ? Boolean(options.hasMagmaMoat) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, spireCount, hasMagmaMoat, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'hex_tile',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: {
            bedrock: '#2B2930', ashCap: '#3E3A42', obsidian: '#1E1D26',
            iron: '#3A414A', brass: '#C8923E', banner: '#B8323E', magma: '#FF6A1A'
        },
        ashen_brimstone: {
            bedrock: '#383432', ashCap: '#59514B', obsidian: '#2A282B',
            iron: '#484D52', brass: '#D4A24C', banner: '#A85524', magma: '#FF9E2C'
        },
        abyssal_amethyst: {
            bedrock: '#252333', ashCap: '#39344E', obsidian: '#1A1829',
            iron: '#434A59', brass: '#B6A8C9', banner: '#7C2B6E', magma: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const magmaHex = resolveHex(accentColor, pal.magma);

    const tierH = 0.12;
    const topY = (elevationLevel - 1) * tierH;
    const L = strictLayout({
        rHex: 1.0,
        skirtDepth: 0.40,
        capThick: 0.06,
        tierH,
        topY,
        keepZ: -0.22,
        rKeepPlinth: 0.245,
        rKeepBody: 0.195,
        keepH: 0.34,
        bastionX: 0.275,
        bastionZ: -0.075,
        rBastion: 0.088,
        bastionH: 0.21,
        smoothness: Math.min(2.6, Math.max(2.15, roleProfile.smoothness || 2.35)),
        elevationLevel,
        spireCount
    });

    const weathering = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');
    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.91, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering
    });
    const matAshCap = makeMat('mat_hex_ash_cap', 'primary_surface', {
        color: pal.ashCap, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering
    });
    const matObsidian = makeMat('mat_obsidian_stone', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.28, metalness: 0.14,
        aoMode: 'cool', weathering: 'none'
    });
    const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', weathering
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.88
    });
    const matBanner = makeMat('mat_banner_cloth', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matMagma = makeMat('mat_magma_core', 'emissive_core', {
        color: magmaHex, roughness: 0.16, metalness: 0.08,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_fortress_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#1C1A24';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = magmaHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.62);
        ctx.lineTo(cx + rad * 0.36, cy + rad * 0.12);
        ctx.lineTo(cx + rad * 0.12, cy + rad * 0.52);
        ctx.lineTo(cx, cy + rad * 0.26);
        ctx.lineTo(cx - rad * 0.12, cy + rad * 0.52);
        ctx.lineTo(cx - rad * 0.36, cy + rad * 0.12);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF0D6';
        ctx.lineWidth = 5;
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.22,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.20,
        nightEmissive: magmaHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_ash_cap) matByName.mat_hex_ash_cap.color.set(p.ashCap);
        if (matByName.mat_obsidian_stone) matByName.mat_obsidian_stone.color.set(p.obsidian);
        if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.banner);
        if (matByName.mat_magma_core) {
            matByName.mat_magma_core.color.set(mHex);
            setDayEmissive(matByName.mat_magma_core, mHex, 0.45);
            setNightEmissive(matByName.mat_magma_core, mHex, 1.55);
        }
        if (matByName.mat_fortress_crest) {
            setDayEmissive(matByName.mat_fortress_crest, mHex, 0.20);
            setNightEmissive(matByName.mat_fortress_crest, mHex, 0.95);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const hexApothemDist = (x, z) => Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254);
    const tierRadii = [];
    for (let lv = 1; lv < elevationLevel; lv++) {
        tierRadii.push(L.rHex * (0.82 - (lv - 1) * 0.105));
    }
    const evalTerrainY = (x, z, pad = 0.04) => {
        const d = hexApothemDist(x, z);
        for (let idx = tierRadii.length - 1; idx >= 0; idx--) {
            if (d <= tierRadii[idx] * 0.8660254 - pad) return (idx + 1) * L.tierH;
        }
        return 0.004;
    };

    // 1. Primary Hex Base: Dual-Strata Bedrock Skirt + Cracked Ash Cap + Stepped Terraces
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.rHex), L.skirtDepth, 0.016, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.rHex * 0.986), L.capThick, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_ash_cap', capGeo, matAshCap));
    capMesh.position.set(0, -L.capThick * 0.5 + 0.006, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = tierRadii[lv - 1];
        const tDepth = L.tierH + 0.024;
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), tDepth, 0.015, { axis: 'y', bevelSegments: 2 }));
        const tMesh = markNamedPart(makeMesh(`hex_basalt_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matAshCap : matBedrock));
        tMesh.position.set(0, lv * L.tierH - tDepth * 0.5, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // 2. Central Obsidian Citadel Keep (offset slightly aft so courtyard at tile_center [0, topY, 0] is open)
    const keepGroup = makeGroup('obsidian_citadel_keep');
    animGroup.add(keepGroup);

    const plinthH = 0.085;
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rKeepPlinth), plinthH, 0.012, { axis: 'y', bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('keep_obsidian_plinth', plinthGeo, matBedrock));
    plinthMesh.position.set(0, L.topY + plinthH * 0.5 - 0.018, L.keepZ);
    keepGroup.add(plinthMesh);
    plinthGeo.dispose();

    const keepBaseY = L.topY + plinthH - 0.022;
    const keepBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rKeepBody), L.keepH, 0.014, { axis: 'y', bevelSegments: 2 }));
    const keepBodyMesh = markNamedPart(makeMesh('keep_main_tower', keepBodyGeo, matObsidian));
    keepBodyMesh.position.set(0, keepBaseY + L.keepH * 0.5 - 0.012, L.keepZ);
    keepGroup.add(keepBodyMesh);
    keepBodyGeo.dispose();

    // 4 Tapered Obsidian Corner Buttresses
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.keepH * 0.92, 0.088, 0.014, { segments: 2, smoothness: L.smoothness, taper: 0.62 }));
    for (const [bi, angDeg] of [[1, 38], [2, 142], [3, -38], [4, -142]]) {
        const rad = (angDeg * Math.PI) / 180;
        const bDist = L.rKeepBody * 0.88;
        const bMesh = makeMesh(`keep_buttress_${bi}`, buttressGeo, matObsidian);
        bMesh.position.set(Math.sin(rad) * bDist, keepBaseY + L.keepH * 0.44, L.keepZ + Math.cos(rad) * bDist);
        bMesh.rotation.y = rad;
        keepGroup.add(bMesh);
    }
    buttressGeo.dispose();

    // Forged Iron Cornice Collar + Stepped Crown Parapet + 6 Crenellation Merlons
    const keepTopY = keepBaseY + L.keepH - 0.012;
    const corniceGeo = makeBeveledExtrude(makeHexPts(L.rKeepBody * 1.07), 0.036, 0.008, { axis: 'y', bevelSegments: 2 });
    const corniceMesh = markNamedPart(makeMesh('keep_iron_cornice', corniceGeo, matIron));
    corniceMesh.position.set(0, keepTopY + 0.010, L.keepZ);
    keepGroup.add(corniceMesh);
    corniceGeo.dispose();

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.068, 0.044, 0.010, { segments: 2, smoothness: L.smoothness, taper: 0.82 }));
    for (let m = 0; m < 6; m++) {
        const ma = m * (Math.PI / 3);
        const mRad = L.rKeepBody * 0.90;
        const mMesh = makeMesh(`keep_merlon_${m + 1}`, merlonGeo, matObsidian);
        mMesh.position.set(Math.sin(ma) * mRad, keepTopY + 0.052, L.keepZ + Math.cos(ma) * mRad);
        mMesh.rotation.y = ma;
        keepGroup.add(mMesh);
    }
    merlonGeo.dispose();

    // Top-Down Detail: Roof Magma Forge Basin & Brass Rune Rim
    const roofRimGeo = makeLatheProfile([
        [0, 0], [0.115, 0], [0.115, 0.026], [0.092, 0.032], [0.072, 0.018], [0, 0.018]
    ], 12);
    const roofRimMesh = markNamedPart(makeMesh('keep_roof_forge_rim', roofRimGeo, matBrass));
    roofRimMesh.position.set(0, keepTopY + 0.022, L.keepZ);
    keepGroup.add(roofRimMesh);
    roofRimGeo.dispose();

    const roofCoreGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.068, 0.014], [0.042, 0.024], [0, 0.026]], 10);
    const roofCoreMesh = makeMesh('keep_roof_magma_core', roofCoreGeo, matMagma, false);
    roofCoreMesh.position.set(0, keepTopY + 0.026, L.keepZ);
    keepGroup.add(roofCoreMesh);
    roofCoreGeo.dispose();

    // Recessed Front Gatehouse Alcove (+Z) + Portcullis Bars + Crest Shield Decal
    const gateZ = L.keepZ + L.rKeepBody * 0.88;
    const gateRecessGeo = makeRecessedPanel(0.148, 0.165, 0.062, 0.024, 0.036, 0.008, { upAxis: '+z' });
    const gateRecessMesh = markNamedPart(makeMesh('keep_gatehouse_frame', gateRecessGeo, matIron));
    gateRecessMesh.position.set(0, keepBaseY + 0.078, gateZ);
    keepGroup.add(gateRecessMesh);
    gateRecessGeo.dispose();

    const gateGlowGeo = makeRoundedBox(0.092, 0.112, 0.016, 0.004, { segments: 1 });
    const gateGlowMesh = makeMesh('keep_gate_hearth_glow', gateGlowGeo, matMagma, false);
    gateGlowMesh.position.set(0, keepBaseY + 0.075, gateZ - 0.002);
    keepGroup.add(gateGlowMesh);
    gateGlowGeo.dispose();

    for (const [gi, gx] of [[1, -0.030], [2, 0.0], [3, 0.030]]) {
        makeStrutBetween(
            `keep_portcullis_bar_${gi}`,
            [gx, keepBaseY + 0.012, gateZ + 0.016],
            [gx, keepBaseY + 0.138, gateZ + 0.016],
            0.0065, matIron, { embed: 0.008, radialSeg: 6, parent: keepGroup }
        );
    }

    const gateArchGeo = makeRoundedBox(0.172, 0.042, 0.078, 0.010, { segments: 2, smoothness: L.smoothness });
    const gateArchMesh = makeMesh('keep_gate_lintel', gateArchGeo, matObsidian);
    gateArchMesh.position.set(0, keepBaseY + 0.175, gateZ + 0.004);
    keepGroup.add(gateArchMesh);
    gateArchGeo.dispose();

    const shieldGeo = makeLatheProfile([[0, -0.014], [0.046, -0.014], [0.050, 0.0], [0.046, 0.014], [0, 0.014]], 14);
    const shieldMesh = markNamedPart(makeMesh('keep_crest_medallion', shieldGeo, matBrass));
    shieldMesh.rotation.x = Math.PI * 0.5;
    shieldMesh.position.set(0, keepBaseY + 0.245, gateZ + 0.018);
    keepGroup.add(shieldMesh);
    shieldGeo.dispose();
    mountSurfaceDecal('keep_crest_decal', shieldMesh, matCrest, [0.082, 0.082], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: keepGroup
    });

    // Back-3/4 Detail (-Z): Recessed Magma Slag Vent + Iron Buttress Struts
    const rearZ = L.keepZ - L.rKeepBody * 0.88;
    const rearVentGeo = makeRecessedPanel(0.125, 0.120, 0.052, 0.020, 0.030, 0.007, { upAxis: '-z' });
    const rearVentMesh = markNamedPart(makeMesh('keep_rear_slag_vent', rearVentGeo, matIron));
    rearVentMesh.position.set(0, keepBaseY + 0.115, rearZ);
    keepGroup.add(rearVentMesh);
    rearVentGeo.dispose();

    const rearGlowGeo = makeRoundedBox(0.076, 0.072, 0.014, 0.004, { segments: 1 });
    const rearGlowMesh = makeMesh('keep_rear_vent_glow', rearGlowGeo, matMagma, false);
    rearGlowMesh.position.set(0, keepBaseY + 0.115, rearZ + 0.002);
    keepGroup.add(rearGlowMesh);
    rearGlowGeo.dispose();

    for (const [si, sx] of [[1, -0.085], [2, 0.085]]) {
        makeStrutBetween(
            `keep_rear_strut_${si}`,
            [sx, keepBaseY + 0.01, rearZ - 0.045],
            [sx * 0.72, keepBaseY + 0.22, rearZ + 0.018],
            [0.014, 0.010], matIron, { embed: 0.015, radialSeg: 6, parent: keepGroup }
        );
    }

    // Hero Asymmetry 1: Offset Magma-Brazier Watch Spire on Rear-Left Shoulder
    const spireX = -0.105;
    const spireZ = L.keepZ - 0.082;
    const chimneyGeo = makeLatheProfile([
        [0, 0], [0.056, 0], [0.048, 0.09], [0.038, 0.21], [0.052, 0.245], [0.042, 0.26], [0, 0.26]
    ], 8);
    const chimneyMesh = markNamedPart(makeMesh('keep_asymmetric_brazier_spire', chimneyGeo, matObsidian));
    chimneyMesh.position.set(spireX, keepTopY - 0.015, spireZ);
    keepGroup.add(chimneyMesh);
    chimneyGeo.dispose();

    const brazierCollarGeo = makeLatheProfile([[0, 0], [0.060, 0], [0.064, 0.018], [0.054, 0.028], [0, 0.028]], 8);
    const brazierCollarMesh = makeMesh('keep_brazier_collar', brazierCollarGeo, matBrass);
    brazierCollarMesh.position.set(spireX, keepTopY + 0.218, spireZ);
    keepGroup.add(brazierCollarMesh);
    brazierCollarGeo.dispose();

    const brazierFireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038, 0)));
    const brazierFireMesh = makeMesh('keep_brazier_ember', brazierFireGeo, matMagma, false);
    brazierFireMesh.position.set(spireX, keepTopY + 0.268, spireZ);
    brazierFireMesh.scale.set(0.85, 1.35, 0.85);
    keepGroup.add(brazierFireMesh);
    brazierFireGeo.dispose();

    // Hero Asymmetry 2: Forged-Iron War Banner on Front-Right Parapet
    const poleX = 0.135;
    const poleZ = L.keepZ + 0.095;
    makeStrutBetween(
        'keep_banner_pole',
        [poleX, keepTopY - 0.01, poleZ],
        [poleX, keepTopY + 0.22, poleZ],
        [0.010, 0.007], matIron, { embed: 0.015, radialSeg: 6, parent: keepGroup }
    );
    makeStrutBetween(
        'keep_banner_crossbar',
        [poleX - 0.01, keepTopY + 0.195, poleZ],
        [poleX + 0.088, keepTopY + 0.195, poleZ],
        0.006, matBrass, { embed: 0.008, radialSeg: 6, parent: keepGroup }
    );
    const bannerGeo = makeSubdividedSheet(0.082, 0.145, 0.005, {
        segX: 5, segY: 7, topWidthRatio: 1.0, bottomWidthRatio: 0.62,
        curveZ: 0.016, pleatAmp: 0.006, pleatCount: 2, centered: false
    });
    const bannerMesh = markNamedPart(makeMesh('keep_war_banner', bannerGeo, matBanner, true));
    bannerMesh.receiveShadow = false;
    bannerMesh.position.set(poleX + 0.044, keepTopY + 0.192, poleZ + 0.004);
    keepGroup.add(bannerMesh);
    bannerGeo.dispose();

    // 3. Flanking Bastion Towers & Curtain Walls (embracing the tile_center courtyard)
    const bastBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rBastion), L.bastionH, 0.010, { axis: 'y', bevelSegments: 2 }));
    const bastCapGeo = makeBeveledExtrude(makeHexPts(L.rBastion * 1.12), 0.032, 0.007, { axis: 'y', bevelSegments: 1 });
    const bastSpikeGeo = makeLatheProfile([[0, 0], [0.058, 0], [0.022, 0.068], [0, 0.105]], 6);
    const bastSlitGeo = makeRoundedBox(0.020, 0.058, 0.018, 0.004, { segments: 1 });
    const wallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.125, 0.058, 0.010, { segments: 2, smoothness: L.smoothness }));

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const bx = sgn * L.bastionX;
        const bz = L.bastionZ;
        const bSurfY = evalTerrainY(bx, bz, 0.06);

        const bTower = markNamedPart(makeMesh(`fortress_bastion_${tag}`, bastBodyGeo, matObsidian));
        bTower.position.set(bx, bSurfY + L.bastionH * 0.5 - 0.018, bz);
        keepGroup.add(bTower);

        const bCap = makeMesh(`fortress_bastion_cap_${tag}`, bastCapGeo, matIron);
        bCap.position.set(bx, bSurfY + L.bastionH - 0.012, bz);
        keepGroup.add(bCap);

        const bSpire = makeMesh(`fortress_bastion_spire_${tag}`, bastSpikeGeo, matObsidian);
        bSpire.position.set(bx, bSurfY + L.bastionH + 0.002, bz);
        keepGroup.add(bSpire);

        const bSlit = makeMesh(`fortress_bastion_slit_${tag}`, bastSlitGeo, matMagma, false);
        bSlit.position.set(bx, bSurfY + L.bastionH * 0.56, bz + L.rBastion * 0.86);
        keepGroup.add(bSlit);

        const wx = sgn * 0.155;
        const wz = -0.155;
        const wMesh = makeMesh(`fortress_curtain_wall_${tag}`, wallGeo, matObsidian);
        wMesh.position.set(wx, L.topY + 0.052, wz);
        wMesh.rotation.y = -sgn * 0.52;
        keepGroup.add(wMesh);
    }
    bastBodyGeo.dispose();
    bastCapGeo.dispose();
    bastSpikeGeo.dispose();
    bastSlitGeo.dispose();
    wallGeo.dispose();

    // Front Courtyard Rune Paving Stone (flush around tile_center at [0, topY, 0])
    const daisGeo = makeBeveledExtrude(makeHexPts(0.145), 0.026, 0.006, { axis: 'y', bevelSegments: 1 });
    const daisMesh = markNamedPart(makeMesh('courtyard_obsidian_dais', daisGeo, matBedrock));
    daisMesh.position.set(0, L.topY - 0.004, 0.035);
    animGroup.add(daisMesh);
    daisGeo.dispose();

    // 4. Perimeter Volcanic Obsidian Spires (driven by spireCount, strictly within apothem <= 0.74)
    const spireAngles = [-2.52, -1.85, -1.12, 1.12, 1.85, 2.52];
    const cragGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072, 0)));
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.068, 0)));

    for (let i = 0; i < spireCount; i++) {
        const ang = spireAngles[i % spireAngles.length];
        const rad = 0.58 + (i % 2) * 0.07;
        const sx = Math.sin(ang) * rad;
        const sz = Math.cos(ang) * rad;
        const sy = evalTerrainY(sx, sz, 0.05);
        const sMesh = makeMesh(`obsidian_crag_spire_${i + 1}`, cragGeo, matObsidian);
        const hScale = 1.65 + (i % 3) * 0.42;
        sMesh.position.set(sx, sy + 0.068 * hScale * 0.48, sz);
        sMesh.scale.set(0.75, hScale, 0.72);
        sMesh.rotation.set((rand() - 0.5) * 0.24, ang, (rand() - 0.5) * 0.24);
        animGroup.add(sMesh);
    }

    for (let b = 0; b < 6; b++) {
        const ba = (b / 6) * Math.PI * 2 + 0.32;
        const br = 0.56 + (b % 2) * 0.10;
        const bx = Math.sin(ba) * br;
        const bz = Math.cos(ba) * br;
        const by = evalTerrainY(bx, bz, 0.04);
        const rMesh = makeMesh(`volcanic_basalt_boulder_${b + 1}`, boulderGeo, b % 2 === 0 ? matBedrock : matAshCap);
        rMesh.position.set(bx, by + 0.018, bz);
        rMesh.scale.set(1.15, 0.56, 0.92);
        rMesh.rotation.set(0.08, ba, -0.06);
        animGroup.add(rMesh);
    }
    cragGeo.dispose();
    boulderGeo.dispose();

    // 5. Optional Magma Moat, Fumarole Vents & Forged Iron Causeway Bridge (hasMagmaMoat)
    if (hasMagmaMoat) {
        const moatSpecs = [
            { id: 'fissure_front_l', x: -0.26, z: 0.44, ry: -0.42, len: 0.34, w: 0.082 },
            { id: 'fissure_front_r', x: 0.26, z: 0.44, ry: 0.42, len: 0.34, w: 0.082 },
            { id: 'fissure_center', x: 0.0, z: 0.50, ry: 0.0, len: 0.28, w: 0.090 }
        ];
        for (const mf of moatSpecs) {
            const my = evalTerrainY(mf.x, mf.z, 0.05);
            const curbGeo = makeRoundedBox(mf.len + 0.04, 0.024, mf.w + 0.036, 0.008, { segments: 1 });
            const curbMesh = makeMesh(`magma_curb_${mf.id}`, curbGeo, matBedrock);
            curbMesh.position.set(mf.x, my + 0.004, mf.z);
            curbMesh.rotation.y = mf.ry;
            animGroup.add(curbMesh);
            curbGeo.dispose();

            const lavaGeo = makeRoundedBox(mf.len, 0.018, mf.w, 0.005, { segments: 1 });
            const lavaMesh = makeMesh(`magma_stream_${mf.id}`, lavaGeo, matMagma, false);
            lavaMesh.position.set(mf.x, my + 0.010, mf.z);
            lavaMesh.rotation.y = mf.ry;
            animGroup.add(lavaMesh);
            lavaGeo.dispose();
        }

        // Forged Iron Causeway Bridge spanning the front magma channel (+Z)
        const bridgeZ = 0.49;
        const bridgeY = evalTerrainY(0, bridgeZ, 0.04);
        const deckGeo = makeRoundedBox(0.175, 0.032, 0.28, 0.008, { segments: 2, smoothness: L.smoothness });
        const deckMesh = markNamedPart(makeMesh('causeway_iron_bridge', deckGeo, matIron));
        deckMesh.position.set(0, bridgeY + 0.032, bridgeZ);
        animGroup.add(deckMesh);
        deckGeo.dispose();

        const bollardGeo = makeRoundedBox(0.028, 0.072, 0.028, 0.006, { segments: 1 });
        for (const [pi, px, pz] of [
            [1, -0.078, bridgeZ - 0.11], [2, 0.078, bridgeZ - 0.11],
            [3, -0.078, bridgeZ + 0.11], [4, 0.078, bridgeZ + 0.11]
        ]) {
            const post = makeMesh(`causeway_bollard_${pi}`, bollardGeo, matBrass);
            post.position.set(px, bridgeY + 0.062, pz);
            animGroup.add(post);
        }
        bollardGeo.dispose();

        for (const [ri, rx] of [[1, -0.078], [2, 0.078]]) {
            makeStrutBetween(
                `causeway_rail_${ri}`,
                [rx, bridgeY + 0.082, bridgeZ - 0.11],
                [rx, bridgeY + 0.082, bridgeZ + 0.11],
                0.007, matIron, { embed: 0.010, radialSeg: 6, parent: animGroup }
            );
        }

        // Twin Volcanic Fumarole Vents on Lower Flanks
        const ventGeo = makeLatheProfile([
            [0, 0], [0.072, 0], [0.052, 0.048], [0.038, 0.088], [0.024, 0.088], [0, 0.065]
        ], 8);
        const ventCoreGeo = makeLatheProfile([[0, 0], [0.024, 0], [0.022, 0.018], [0, 0.022]], 8);
        for (const [vi, vx, vz] of [[1, -0.48, 0.16], [2, 0.48, 0.16]]) {
            const vy = evalTerrainY(vx, vz, 0.05);
            const vMesh = markNamedPart(makeMesh(`volcanic_fumarole_${vi}`, ventGeo, matBedrock));
            vMesh.position.set(vx, vy - 0.014, vz);
            animGroup.add(vMesh);

            const vCore = makeMesh(`volcanic_fumarole_glow_${vi}`, ventCoreGeo, matMagma, false);
            vCore.position.set(vx, vy + 0.062, vz);
            animGroup.add(vCore);
        }
        ventGeo.dispose();
        ventCoreGeo.dispose();
    }

    // 6. Standard Sockets & Colliders
    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.topY + 0.01, 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_hex_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(keepGroup, { name: 'col_obsidian_keep', type: 'box', parentNode: animGroup, layer: 'architecture' });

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