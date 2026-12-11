// Asset: hex_village_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Archetype: #14 hex_tile (settlement_citadel) | Rig: static_diorama | Pivot: top-center (locked 1.732m)
export const meta = {
    id: 'hex_village_tile',
    name: 'Hex Village Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'settlement_citadel'],
    sceneTags: ['hex', 'tile', 'strategy', 'village', 'settlement', 'cottage', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_hamlet', options: ['meadow_hamlet', 'autumn_harvest', 'alpine_winter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        cottageCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasTownCenter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Meadow Hamlet',
            values: { colorway: 'meadow_hamlet', accentColor: '', elevationLevel: 2, cottageCount: 3, hasTownCenter: true, nightMode: false }
        },
        compact_min: {
            label: 'Quiet Crossroads',
            values: { colorway: 'meadow_hamlet', accentColor: '', elevationLevel: 1, cottageCount: 2, hasTownCenter: false, nightMode: false }
        },
        grand_max: {
            label: 'Hilltop Market Town',
            values: { colorway: 'autumn_harvest', accentColor: '', elevationLevel: 4, cottageCount: 4, hasTownCenter: true, nightMode: false }
        },
        night_or_state: {
            label: 'Winter Hearth Night',
            values: { colorway: 'alpine_winter', accentColor: '#FFB347', elevationLevel: 2, cottageCount: 4, hasTownCenter: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Autumn Terrace Outpost',
            values: { colorway: 'autumn_harvest', accentColor: '#FF9E2C', elevationLevel: 3, cottageCount: 3, hasTownCenter: false, nightMode: false }
        }
    },
    relatedAssets: ['hex_farmland_tile', 'hex_stone_keep_tile', 'hex_river_bridge_tile', 'hex_pine_forest_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeBeveledExtrude, makeRoundedBox, makeFlaredRoof,
        evalFlaredRoofY, makeLatheProfile, makeFaceted, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_hamlet', 'autumn_harvest', 'alpine_winter'], 'meadow_hamlet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const cottageCount = clampInt(options.cottageCount, 2, 4, 3);
    const hasTownCenter = options.hasTownCenter !== undefined ? Boolean(options.hasTownCenter) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, cottageCount, hasTownCenter, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        meadow_hamlet: {
            bedrock: '#4A4F59', cap: '#56A846', stone: '#7C8592', plaster: '#FFF4E0',
            wood: '#8A5A34', roof: '#C4553D', foliage: '#327B46', cloth: '#2F6FD6',
            brass: '#D4A24C', water: '#3C9CD6', glow: '#FFAE42'
        },
        autumn_harvest: {
            bedrock: '#47434D', cap: '#9C8E42', stone: '#7D7872', plaster: '#F8EAD2',
            wood: '#734728', roof: '#465D7A', foliage: '#C96A2B', cloth: '#C93B4B',
            brass: '#D9A74E', water: '#468BA8', glow: '#FF9E2C'
        },
        alpine_winter: {
            bedrock: '#465261', cap: '#EBF3FA', stone: '#728091', plaster: '#F5EFE6',
            wood: '#6B462C', roof: '#B83D47', foliage: '#2C6356', cloth: '#3B7A57',
            brass: '#D6A854', water: '#7CC6E8', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_hamlet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.11;
    const topY = (elevationLevel - 1) * tierH;
    const rTopHex = elevationLevel === 1 ? 0.996 : 0.88 - (elevationLevel - 2) * 0.065;
    const rPlaza = Math.min(0.26, rTopHex * 0.34);

    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.36,
        capDepth: 0.06,
        tierH,
        topY,
        rTopHex,
        rPlaza,
        elevationLevel,
        cottageCount,
        hasTownCenter,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', { color: pal.bedrock, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone' });
    const matCap = makeMat('mat_hex_cap', 'primary_surface', { color: pal.cap, roughness: 0.86, metalness: 0.02 });
    const matStone = makeMat('mat_village_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03, microTexture: true, microKind: 'stone' });
    const matPlaster = makeMat('mat_village_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.80, metalness: 0.02 });
    const matWood = makeMat('mat_village_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood' });
    const matRoof = makeMat('mat_village_roof', 'secondary_trim', { color: pal.roof, roughness: 0.56, metalness: 0.04, microTexture: true, microKind: 'roof_tiles' });
    const matFoliage = makeMat('mat_village_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.78, metalness: 0.02 });
    const matCloth = makeMat('mat_village_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_village_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.86 });
    const matWater = makeMat('mat_village_water', 'glass_clear', { color: pal.water, roughness: 0.12, metalness: 0.18 });
    const matWindow = makeMat('mat_village_window', 'emissive_core', {
        color: '#FFE5B4', roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: '#FFE0A3', dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_village_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: '#F5E8CE', primaryColor: pal.cloth, accentColor: pal.brass, transparentBg: false
        });
        ctx.fillStyle = '#3B2818';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.fillText('HAMLET', w * 0.5, h * 0.88, w * 0.80);
    }, { width: 256, height: 256, roughness: 0.68, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_hamlet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_cap) matByName.mat_hex_cap.color.set(p.cap);
        if (matByName.mat_village_stone) matByName.mat_village_stone.color.set(p.stone);
        if (matByName.mat_village_plaster) matByName.mat_village_plaster.color.set(p.plaster);
        if (matByName.mat_village_wood) matByName.mat_village_wood.color.set(p.wood);
        if (matByName.mat_village_roof) matByName.mat_village_roof.color.set(p.roof);
        if (matByName.mat_village_foliage) matByName.mat_village_foliage.color.set(p.foliage);
        if (matByName.mat_village_cloth) matByName.mat_village_cloth.color.set(p.cloth);
        if (matByName.mat_village_brass) matByName.mat_village_brass.color.set(p.brass);
        if (matByName.mat_village_water) matByName.mat_village_water.color.set(p.water);
        if (matByName.mat_village_window) {
            setDayEmissive(matByName.mat_village_window, '#FFE0A3', 0.24);
            setNightEmissive(matByName.mat_village_window, g, 1.55);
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

    const clampToHex = (x, z, maxApothem) => {
        const d0 = Math.abs(x);
        const d1 = Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254;
        const m = Math.max(d0, d1);
        if (m <= maxApothem || m < 1e-6) return [x, z];
        const k = maxApothem / m;
        return [x * k, z * k];
    };

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -0.40 + L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.996), L.capDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_biome_cap', capGeo, matCap));
    capMesh.position.set(0, -L.capDepth * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let lv = 1; lv < L.elevationLevel; lv++) {
        const rTier = 0.88 - (lv - 1) * 0.065;
        const hSlab = L.tierH + 0.02;
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), hSlab, 0.014, { axis: 'y', bevelSegments: 2 }));
        const tMesh = markNamedPart(makeMesh(`hex_terrace_${lv}`, tGeo, lv === L.elevationLevel - 1 ? matCap : matStone));
        tMesh.position.set(0, lv * L.tierH - hSlab * 0.5, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    const plazaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rPlaza), 0.032, 0.006, { axis: 'y', bevelSegments: 1 }));
    const plazaMesh = markNamedPart(makeMesh('village_plaza_pad', plazaGeo, matStone));
    plazaMesh.position.set(0, L.topY + 0.002, 0);
    animGroup.add(plazaMesh);
    plazaGeo.dispose();

    const stepStoneGeo = makeRoundedBox(0.11, 0.028, 0.085, 0.010, { segments: 2, smoothness: L.smoothness });
    const pathSteps = L.elevationLevel + 3;
    for (let s = 0; s < pathSteps; s++) {
        const frac = (s + 0.5) / pathSteps;
        const pz = L.rPlaza * 0.85 + frac * (0.68 - L.rPlaza * 0.85);
        const px = Math.sin(frac * Math.PI * 1.4) * 0.035;
        const stepLv = Math.max(0, Math.min(L.elevationLevel - 1, Math.round((1 - frac) * (L.elevationLevel - 1))));
        const py = stepLv * L.tierH + 0.006;
        const st = makeMesh(`village_path_stone_${s + 1}`, stepStoneGeo, matStone);
        st.position.set(px, py, pz);
        st.rotation.y = (rand() - 0.5) * 0.22;
        animGroup.add(st);
    }
    stepStoneGeo.dispose();

    const buildCottage = (idx, cx, cz, yawRad, isHero) => {
        const grp = markNamedPart(makeGroup(`village_cottage_${idx}`));
        const [clx, clz] = clampToHex(cx, cz, Math.min(0.72, L.rTopHex * 0.866 - 0.17));
        grp.position.set(clx, L.topY, clz);
        grp.rotation.y = yawRad;

        const cw = isHero ? 0.25 : 0.195;
        const cd = isHero ? 0.20 : 0.165;
        const baseH = 0.045;
        const wallH = isHero ? 0.145 : 0.115;
        const pitchH = isHero ? 0.135 : 0.11;

        const baseGeo = makeRoundedBox(cw + 0.022, baseH, cd + 0.022, 0.008, { segments: 2, smoothness: L.smoothness });
        const baseMesh = makeMesh(`cottage_${idx}_plinth`, baseGeo, matStone);
        baseMesh.position.set(0, baseH * 0.5 - 0.012, 0);
        grp.add(baseMesh);
        baseGeo.dispose();

        const wallGeo = makeRoundedBox(cw, wallH, cd, 0.008, { segments: 2, smoothness: L.smoothness });
        const wallMesh = makeMesh(`cottage_${idx}_walls`, wallGeo, matPlaster);
        wallMesh.position.set(0, baseH - 0.012 + wallH * 0.5, 0);
        grp.add(wallMesh);
        wallGeo.dispose();

        const eaveY = baseH - 0.016 + wallH;
        const roofW = cw + 0.052;
        const roofD = cd + 0.056;
        const roofGeo = makeFlaredRoof(roofW, pitchH, roofD, 0.022, 0.014, { ridgeAxis: 'x' });
        const roofMesh = makeMesh(`cottage_${idx}_roof`, roofGeo, matRoof);
        roofMesh.position.set(0, eaveY, 0);
        grp.add(roofMesh);
        roofGeo.dispose();

        const ridgeGeo = makeRoundedBox(roofW + 0.012, 0.022, 0.024, 0.006, { segments: 1 });
        const ridgeMesh = makeMesh(`cottage_${idx}_ridge`, ridgeGeo, matWood);
        ridgeMesh.position.set(0, eaveY + pitchH + 0.004, 0);
        grp.add(ridgeMesh);
        ridgeGeo.dispose();

        const doorGeo = makeRoundedBox(0.044, 0.072, 0.018, 0.005, { segments: 1 });
        const doorMesh = makeMesh(`cottage_${idx}_door`, doorGeo, matWood);
        doorMesh.position.set(0, baseH - 0.012 + 0.036, cd * 0.5 + 0.004);
        grp.add(doorMesh);
        doorGeo.dispose();

        const winGeo = makeRoundedBox(0.036, 0.040, 0.014, 0.004, { segments: 1 });
        const winY = baseH - 0.012 + wallH * 0.56;
        const winSlots = isHero
            ? [[cw * 0.28, winY, cd * 0.5 + 0.005, 0], [-cw * 0.28, winY, cd * 0.5 + 0.005, 0], [0, winY, -cd * 0.5 - 0.005, 0], [cw * 0.5 + 0.005, winY, 0, Math.PI * 0.5]]
            : [[cw * 0.27, winY, cd * 0.5 + 0.005, 0], [0, winY, -cd * 0.5 - 0.005, 0]];
        winSlots.forEach(([wx, wy, wz, wry], wi) => {
            const wm = makeMesh(`cottage_${idx}_window_${wi + 1}`, winGeo, matWindow, false);
            wm.position.set(wx, wy, wz);
            wm.rotation.y = wry;
            grp.add(wm);
        });
        winGeo.dispose();

        if (isHero || idx % 2 === 1) {
            const chX = cw * 0.28;
            const chZ = -cd * 0.18;
            const roofSurfY = eaveY + evalFlaredRoofY(chX, chZ, roofW, pitchH, roofD, 0.014, { ridgeAxis: 'x' });
            const chH = 0.085;
            const chGeo = makeRoundedBox(0.042, chH, 0.042, 0.006, { segments: 1 });
            const chMesh = makeMesh(`cottage_${idx}_chimney`, chGeo, matStone);
            chMesh.position.set(chX, roofSurfY + chH * 0.32, chZ);
            grp.add(chMesh);
            chGeo.dispose();

            const capChGeo = makeRoundedBox(0.056, 0.016, 0.056, 0.004, { segments: 1 });
            const capChMesh = makeMesh(`cottage_${idx}_chimney_cap`, capChGeo, matBedrock);
            capChMesh.position.set(chX, roofSurfY + chH * 0.82, chZ);
            grp.add(capChMesh);
            capChGeo.dispose();
        }

        animGroup.add(grp);
    };

    const rCluster = Math.min(0.40, L.rTopHex * 0.53);
    const cottageSlots = [
        [-rCluster * 0.88, -rCluster * 0.42, 0.46, true],
        [rCluster * 0.86, -rCluster * 0.36, -0.52, false],
        [-rCluster * 0.78, rCluster * 0.54, 1.15, false],
        [rCluster * 0.80, rCluster * 0.50, -1.12, false]
    ];
    for (let i = 0; i < L.cottageCount; i++) {
        const [sx, sz, syaw, heroFlag] = cottageSlots[i];
        buildCottage(i + 1, sx, sz, syaw + (rand() - 0.5) * 0.08, heroFlag);
    }

    if (L.hasTownCenter) {
        const wellGrp = markNamedPart(makeGroup('village_wishing_well'));
        wellGrp.position.set(0, L.topY + 0.014, -0.02);

        const wellLathe = makeLatheProfile([
            [0, -0.01], [0.095, -0.01], [0.092, 0.085], [0.102, 0.095],
            [0.098, 0.108], [0.070, 0.108], [0.068, 0.055], [0, 0.055]
        ], 12);
        const wellWall = makeMesh('well_stone_wall', wellLathe, matStone);
        wellGrp.add(wellWall);
        wellLathe.dispose();

        const waterGeo = makeLatheProfile([[0, 0.058], [0.068, 0.058], [0.068, 0.072], [0, 0.072]], 12);
        const waterDisc = makeMesh('well_water_surface', waterGeo, matWater, false);
        wellGrp.add(waterDisc);
        waterGeo.dispose();

        const postGeo = new THREE.CylinderGeometry(0.011, 0.013, 0.145, 6);
        for (const [si, sx] of [-0.074, 0.074].entries()) {
            const post = makeMesh(`well_post_${si + 1}`, postGeo, matWood);
            post.position.set(sx, 0.145, 0);
            wellGrp.add(post);
        }
        postGeo.dispose();

        const wRoofGeo = makeFlaredRoof(0.21, 0.078, 0.16, 0.016, 0.010, { ridgeAxis: 'x' });
        const wRoof = makeMesh('well_shingle_roof', wRoofGeo, matRoof);
        wRoof.position.set(0, 0.205, 0);
        wellGrp.add(wRoof);
        wRoofGeo.dispose();

        const finialGeo = makeLatheProfile([[0, 0], [0.018, 0.012], [0.012, 0.032], [0, 0.044]], 8);
        const finial = makeMesh('well_brass_finial', finialGeo, matBrass);
        finial.position.set(0, 0.282, 0);
        wellGrp.add(finial);
        finialGeo.dispose();

        animGroup.add(wellGrp);

        const stallGrp = markNamedPart(makeGroup('village_market_stall'));
        const [msx, msz] = clampToHex(0.02, -rCluster * 0.82, Math.min(0.70, L.rTopHex * 0.866 - 0.12));
        stallGrp.position.set(msx, L.topY, msz);

        const counterGeo = makeRoundedBox(0.16, 0.068, 0.082, 0.008, { segments: 1 });
        const counterMesh = makeMesh('market_stall_counter', counterGeo, matWood);
        counterMesh.position.set(0, 0.028, 0);
        stallGrp.add(counterMesh);
        counterGeo.dispose();

        const sPostGeo = new THREE.CylinderGeometry(0.008, 0.009, 0.11, 6);
        for (const [pi, px] of [-0.068, 0.068].entries()) {
            const sp = makeMesh(`market_stall_post_${pi + 1}`, sPostGeo, matWood);
            sp.position.set(px, 0.095, -0.026);
            stallGrp.add(sp);
        }
        sPostGeo.dispose();

        const awningGeo = makeRoundedBox(0.185, 0.018, 0.115, 0.006, { segments: 2 });
        const awningMesh = makeMesh('market_stall_awning', awningGeo, matCloth);
        awningMesh.position.set(0, 0.145, 0.006);
        awningMesh.rotation.x = 0.24;
        stallGrp.add(awningMesh);
        awningGeo.dispose();

        animGroup.add(stallGrp);

        const lampGrp = markNamedPart(makeGroup('village_square_lantern'));
        const [lx, lz] = clampToHex(0.20, 0.24, Math.min(0.72, L.rTopHex * 0.866 - 0.08));
        lampGrp.position.set(lx, L.topY, lz);

        const lPoleGeo = new THREE.CylinderGeometry(0.010, 0.015, 0.21, 6);
        const lPole = makeMesh('lantern_post', lPoleGeo, matWood);
        lPole.position.set(0, 0.095, 0);
        lampGrp.add(lPole);
        lPoleGeo.dispose();

        const lGlobeGeo = makeRoundedBox(0.042, 0.052, 0.042, 0.010, { segments: 2 });
        const lGlobe = makeMesh('lantern_glow_core', lGlobeGeo, matWindow, false);
        lGlobe.position.set(0, 0.215, 0);
        lampGrp.add(lGlobe);
        lGlobeGeo.dispose();

        const lCapGeo = makeLatheProfile([[0, 0], [0.036, 0.004], [0.014, 0.024], [0, 0.032]], 8);
        const lCap = makeMesh('lantern_brass_cap', lCapGeo, matBrass);
        lCap.position.set(0, 0.238, 0);
        lampGrp.add(lCap);
        lCapGeo.dispose();

        animGroup.add(lampGrp);
    }

    const signGrp = markNamedPart(makeGroup('village_welcome_sign'));
    const [sgx, sgz] = clampToHex(-0.19, 0.28, Math.min(0.70, L.rTopHex * 0.866 - 0.08));
    signGrp.position.set(sgx, L.topY, sgz);
    signGrp.rotation.y = 0.22;

    const signPostGeo = new THREE.CylinderGeometry(0.010, 0.012, 0.13, 6);
    const signPost = makeMesh('sign_post', signPostGeo, matWood);
    signPost.position.set(0, 0.055, 0);
    signGrp.add(signPost);
    signPostGeo.dispose();

    const signBoardGeo = makeRoundedBox(0.115, 0.078, 0.020, 0.005, { segments: 1 });
    const signBoard = makeMesh('sign_board', signBoardGeo, matWood);
    signBoard.position.set(0, 0.125, 0);
    signGrp.add(signBoard);
    signBoardGeo.dispose();

    mountSurfaceDecal('village_crest_decal', signBoard, crestDecalMat, [0.095, 0.062], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: signGrp
    });
    animGroup.add(signGrp);

    const puffGeo = makeSmoothBlob(0.105, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0, seed: 17 });
    const trunkGeo = new THREE.CylinderGeometry(0.016, 0.025, 0.10, 6);
    const treeCoords = [
        [-0.44, -0.34, 1.05],
        [0.44, -0.32, 0.92],
        [0.02, -0.50, 0.98],
        [-0.46, 0.24, 0.85]
    ];
    treeCoords.forEach(([tx, tz, ts], ti) => {
        const [clx, clz] = clampToHex(tx, tz, Math.min(0.72, L.rTopHex * 0.866 - 0.11));
        const trk = makeMesh(`village_tree_trunk_${ti + 1}`, trunkGeo, matWood);
        trk.position.set(clx, L.topY + 0.036, clz);
        trk.scale.setScalar(ts);
        const can = makeMesh(`village_tree_canopy_${ti + 1}`, puffGeo, matFoliage);
        can.position.set(clx, L.topY + 0.145 * ts, clz);
        can.scale.setScalar(ts);
        can.rotation.y = ti * 1.3;
        animGroup.add(trk, can);
    });
    puffGeo.dispose();
    trunkGeo.dispose();

    const fencePostGeo = makeRoundedBox(0.020, 0.072, 0.020, 0.004, { segments: 1 });
    const fenceRailGeo = makeRoundedBox(0.145, 0.014, 0.012, 0.003, { segments: 1 });
    const [fx, fz] = clampToHex(0.28, 0.36, Math.min(0.72, L.rTopHex * 0.866 - 0.09));
    const fenceGrp = makeGroup('village_garden_fence');
    fenceGrp.position.set(fx, L.topY, fz);
    fenceGrp.rotation.y = -0.55;
    for (const [fi, fpx] of [-0.062, 0.062].entries()) {
        const fp = makeMesh(`fence_post_${fi + 1}`, fencePostGeo, matWood);
        fp.position.set(fpx, 0.026, 0);
        fenceGrp.add(fp);
    }
    for (const [ri, ry] of [0.024, 0.048].entries()) {
        const fr = makeMesh(`fence_rail_${ri + 1}`, fenceRailGeo, matWood);
        fr.position.set(0, ry, 0);
        fenceGrp.add(fr);
    }
    animGroup.add(fenceGrp);
    fencePostGeo.dispose();
    fenceRailGeo.dispose();

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.052, 0)));
    for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * Math.PI * 2 + 0.32;
        const pr = 0.66 + (p % 2) * 0.06;
        const [px, pz] = clampToHex(Math.cos(pa) * pr, Math.sin(pa) * pr, 0.74);
        const peb = makeMesh(`hex_rim_stone_${p + 1}`, pebbleGeo, p % 2 === 0 ? matStone : matBedrock);
        peb.position.set(px, 0.012, pz);
        peb.scale.set(1.18, 0.56, 0.92);
        peb.rotation.y = pa;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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