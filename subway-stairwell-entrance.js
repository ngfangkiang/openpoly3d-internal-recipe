// Asset: subway_stairwell_entrance | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Archetype: road_track_bridge (#13) | Rig: static_diorama | Grid-Locked 6.0m Metro Sidewalk Module
// Hero Features: Recessed Descending Stairwell, Cast-Iron Parapet, Illuminated Metro Portal, Globe Lamps, Optional Glass Canopy & Route Kiosk

export const meta = {
    id: 'subway_stairwell_entrance',
    name: 'Subway Stairwell Entrance',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'subway_entrance', 'night_lighting', 'tiling_surface'],
    sceneTags: ['subway', 'metro', 'stairwell', 'entrance', 'transit', 'urban', 'modular', 'railway'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 32, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_nyc_green', options: ['classic_nyc_green', 'tokyo_steel_blue', 'paris_art_nouveau'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        portalHeight: { type: 'number', group: 'proportion', default: 2.55, min: 2.25, max: 2.95, step: 0.15 },
        stepCount: { type: 'number', group: 'structure', default: 6, min: 5, max: 7, step: 1 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        hasInfoKiosk: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Classic Metro Canopy', values: { colorway: 'classic_nyc_green', accentColor: '', portalHeight: 2.55, stepCount: 6, hasCanopy: true, hasInfoKiosk: true, nightMode: false } },
        compact_min: { label: 'Open-Air Compact', values: { colorway: 'classic_nyc_green', accentColor: '', portalHeight: 2.25, stepCount: 5, hasCanopy: false, hasInfoKiosk: false, nightMode: false } },
        grand_max: { label: 'Grand Sheltered Hub', values: { colorway: 'tokyo_steel_blue', accentColor: '', portalHeight: 2.95, stepCount: 7, hasCanopy: true, hasInfoKiosk: true, nightMode: false } },
        night_or_state: { label: 'Midnight Commuter Glow', values: { colorway: 'tokyo_steel_blue', accentColor: '#00E5FF', portalHeight: 2.55, stepCount: 6, hasCanopy: true, hasInfoKiosk: false, nightMode: true } },
        alt_silhouette: { label: 'Art Nouveau Open Kiosk', values: { colorway: 'paris_art_nouveau', accentColor: '#FF9E2C', portalHeight: 2.40, stepCount: 5, hasCanopy: false, hasInfoKiosk: true, nightMode: false } }
    },
    relatedAssets: ['metro_ticket_turnstile', 'urban_bus_shelter', 'elevated_metro_track_6m', 'street_corner_newsstand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_nyc_green', 'tokyo_steel_blue', 'paris_art_nouveau'], 'classic_nyc_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const portalHeight = clamp(options.portalHeight, 2.25, 2.95, 2.55);
    const stepCount = clampInt(options.stepCount, 5, 7, 6);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const hasInfoKiosk = options.hasInfoKiosk !== undefined ? Boolean(options.hasInfoKiosk) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, portalHeight, stepCount, hasCanopy, hasInfoKiosk, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_nyc_green: {
            iron: '#24523B', signBg: '#183628', sidewalk: '#7F8690', granite: '#5B626D',
            tile: '#E8ECEE', brass: '#D4A24C', tactile: '#F2C94C', glass: '#8FD3F4',
            glow: '#FF9E2C', lineTag: 'SUBWAY · LINE 1', badgeColor: '#E53935'
        },
        tokyo_steel_blue: {
            iron: '#2F435A', signBg: '#1A2736', sidewalk: '#8B919A', granite: '#545B66',
            tile: '#EEF3F7', brass: '#B8C4D0', tactile: '#F5C518', glass: '#9CD9F6',
            glow: '#00E5FF', lineTag: 'METRO · CENTRAL', badgeColor: '#1E88E5'
        },
        paris_art_nouveau: {
            iron: '#2B5B4E', signBg: '#1C3D34', sidewalk: '#8D877B', granite: '#696359',
            tile: '#F3EFE6', brass: '#D8A852', tactile: '#E8B93A', glass: '#A7DFC8',
            glow: '#FFB347', lineTag: 'METROPOLITAIN', badgeColor: '#2E7D32'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_nyc_green;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        totalW: 4.4,
        deckH: 0.72,
        floorH: 0.08,
        shaftW: 1.92,
        shaftFrontZ: 1.72,
        shaftRearZ: -2.08,
        parapetH: 0.34,
        parapetThick: 0.24,
        railTopH: 1.04,
        railBotH: 0.44,
        portalH: portalHeight,
        stepCount,
        rPost: 0.055,
        rGlobe: 0.145
    });

    const sideW = (L.totalW - L.shaftW) * 0.5;
    const frontApronD = L.snap * 0.5 - L.shaftFrontZ;
    const rearApronD = L.shaftRearZ - (-L.snap * 0.5);
    const shaftD = L.shaftFrontZ - L.shaftRearZ;
    const curbCenterX = L.shaftW * 0.5 + L.parapetThick * 0.5;
    const curbRearZ = L.shaftRearZ - L.parapetThick * 0.5;

    const matSidewalk = makeMat('mat_subway_sidewalk', 'stone_mineral', { color: pal.sidewalk, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matGranite = makeMat('mat_subway_granite', 'stone_mineral', { color: pal.granite, roughness: 0.82, metalness: 0.04 });
    const matTile = makeMat('mat_subway_tile', 'primary_surface', { color: pal.tile, roughness: 0.34, metalness: 0.04, microKind: 'panel_lines' });
    const matTactile = makeMat('mat_subway_tactile', 'primary_surface', { color: pal.tactile, roughness: 0.62, metalness: 0.02 });
    const matIron = makeMat('mat_subway_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_subway_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matDarkRecess = makeMat('mat_subway_tunnel_dark', 'secondary_trim', { color: '#1A1E24', roughness: 0.90, metalness: 0.04 });
    const matGlass = makeMat('mat_subway_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_subway_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_nyc_green;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_subway_sidewalk) matByName.mat_subway_sidewalk.color.set(p.sidewalk);
        if (matByName.mat_subway_granite) matByName.mat_subway_granite.color.set(p.granite);
        if (matByName.mat_subway_tile) matByName.mat_subway_tile.color.set(p.tile);
        if (matByName.mat_subway_tactile) matByName.mat_subway_tactile.color.set(p.tactile);
        if (matByName.mat_subway_iron) matByName.mat_subway_iron.color.set(p.iron);
        if (matByName.mat_subway_brass) matByName.mat_subway_brass.color.set(p.brass);
        if (matByName.mat_subway_glass) matByName.mat_subway_glass.color.set(p.glass);
        if (matByName.mat_subway_glow) {
            matByName.mat_subway_glow.color.set(g);
            setDayEmissive(matByName.mat_subway_glow, g, 0.24);
            setNightEmissive(matByName.mat_subway_glow, g, 1.50);
        }
    });

    const baseGroup = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sw = markNamedPart(makeMesh(`sidewalk_slab_${tag}`, makeRoundedBox(sideW, L.deckH, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }), matSidewalk));
        sw.position.set(sgn * (L.shaftW * 0.5 + sideW * 0.5), L.deckH * 0.5, 0);
        animGroup.add(sw);
        baseGroup.push(sw);

        const edgeCurb = makeMesh(`sidewalk_edge_curb_${tag}`, makeRoundedBox(0.16, 0.05, L.snap, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }), matGranite);
        edgeCurb.position.set(sgn * (L.totalW * 0.5 - 0.09), L.deckH + 0.018, 0);
        animGroup.add(edgeCurb);
    }

    const frontApron = markNamedPart(makeMesh('sidewalk_front_apron', makeRoundedBox(L.shaftW, L.deckH, frontApronD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }), matSidewalk));
    frontApron.position.set(0, L.deckH * 0.5, L.shaftFrontZ + frontApronD * 0.5);
    animGroup.add(frontApron);
    baseGroup.push(frontApron);

    const rearApron = markNamedPart(makeMesh('sidewalk_rear_apron', makeRoundedBox(L.shaftW, L.deckH, rearApronD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }), matSidewalk));
    rearApron.position.set(0, L.deckH * 0.5, -L.snap * 0.5 + rearApronD * 0.5);
    animGroup.add(rearApron);
    baseGroup.push(rearApron);

    const shaftFloor = markNamedPart(makeMesh('stairwell_floor_slab', makeRoundedBox(L.shaftW, L.floorH, shaftD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }), matGranite));
    shaftFloor.position.set(0, L.floorH * 0.5, (L.shaftFrontZ + L.shaftRearZ) * 0.5);
    animGroup.add(shaftFloor);

    const tileWallGeo = makeRoundedBox(0.04, L.deckH - L.floorH - 0.02, shaftD - 0.04, 0.006, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tw = makeMesh(`stairwell_tile_wall_${sgn > 0 ? 'l' : 'r'}`, tileWallGeo, matTile);
        tw.position.set(sgn * (L.shaftW * 0.5 - 0.022), L.floorH + (L.deckH - L.floorH) * 0.5, (L.shaftFrontZ + L.shaftRearZ) * 0.5);
        animGroup.add(tw);
    }
    tileWallGeo.dispose();

    const stairsStartZ = L.shaftFrontZ - 0.02;
    const stairsEndZ = L.shaftRearZ + 0.72;
    const stairsRun = stairsStartZ - stairsEndZ;
    const stepD = stairsRun / L.stepCount;
    const stepRise = (L.deckH - L.floorH) / (L.stepCount + 1);
    const nosingGeo = makeRoundedBox(L.shaftW - 0.12, 0.018, 0.062, 0.004, 1, 2.6);

    for (let i = 0; i < L.stepCount; i++) {
        const stepTopY = L.deckH - (i + 1) * stepRise;
        const stepH = Math.max(0.06, stepTopY - L.floorH);
        const sz = stairsStartZ - (i + 0.5) * stepD;
        const stepGeo = makeRoundedBox(L.shaftW - 0.09, stepH, stepD - 0.006, 0.008, 1, 2.5);
        const stepMesh = makeMesh(`subway_step_${i + 1}`, stepGeo, matGranite);
        stepMesh.position.set(0, L.floorH + stepH * 0.5, sz);
        animGroup.add(stepMesh);
        stepGeo.dispose();

        const nosing = makeMesh(`subway_step_nosing_${i + 1}`, nosingGeo, matTactile);
        nosing.position.set(0, stepTopY + 0.009, sz + stepD * 0.5 - 0.036);
        animGroup.add(nosing);
    }
    nosingGeo.dispose();

    const tactileStrip = markNamedPart(makeMesh('tactile_warning_strip', makeRoundedBox(L.shaftW - 0.06, 0.018, 0.34, 0.004, 1, 2.5), matTactile));
    tactileStrip.position.set(0, L.deckH + 0.009, L.shaftFrontZ + 0.22);
    animGroup.add(tactileStrip);

    const tunnelPortal = markNamedPart(makeMesh('subway_tunnel_portal', makeRecessedPanel(L.shaftW - 0.16, L.deckH - L.floorH - 0.04, 0.16, 0.09, 0.12, 0.012), matDarkRecess));
    tunnelPortal.position.set(0, L.floorH + (L.deckH - L.floorH) * 0.5, L.shaftRearZ + 0.08);
    animGroup.add(tunnelPortal);

    const tunnelGlow = makeMesh('subway_tunnel_light_bar', makeRoundedBox(L.shaftW - 0.42, 0.045, 0.05, 0.010, 1, 2.5), matGlow, false);
    tunnelGlow.position.set(0, L.deckH - 0.10, L.shaftRearZ + 0.12);
    animGroup.add(tunnelGlow);

    const stairHandrailY0 = L.deckH + 0.58;
    const stairHandrailY1 = L.floorH + 0.62;
    makeStrutBetween('center_stair_handrail', [0, stairHandrailY0, stairsStartZ - 0.10], [0, stairHandrailY1, stairsEndZ + 0.10], 0.024, matBrass, { parent: animGroup, embed: 0.02 });
    for (let p = 0; p < 3; p++) {
        const t = p / 2;
        const pz = stairsStartZ - 0.20 - t * (stairsRun - 0.40);
        const pyTop = stairHandrailY0 + t * (stairHandrailY1 - stairHandrailY0);
        const pyBot = L.deckH - (t * (L.deckH - L.floorH - 0.12)) - 0.12;
        makeStrutBetween(`center_handrail_post_${p + 1}`, [0, Math.max(L.floorH, pyBot), pz], [0, pyTop, pz], 0.020, matIron, { parent: animGroup, embed: 0.03 });
    }

    const sideParapetLen = shaftD + L.parapetThick + 0.06;
    const sideParapetCenterZ = (L.shaftFrontZ + 0.06 + L.shaftRearZ - L.parapetThick) * 0.5;
    const sideParapetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetThick, L.parapetH, sideParapetLen, 0.022, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(`parapet_curb_${tag}`, sideParapetGeo, matGranite));
        curb.position.set(sgn * curbCenterX, L.deckH + L.parapetH * 0.5 - 0.015, sideParapetCenterZ);
        animGroup.add(curb);
    }
    sideParapetGeo.dispose();

    const rearParapet = markNamedPart(makeMesh('parapet_curb_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW - 0.01, L.parapetH - 0.012, L.parapetThick - 0.012, 0.020, 2, 2.5)), matGranite));
    rearParapet.position.set(0, L.deckH + (L.parapetH - 0.012) * 0.5 - 0.015, curbRearZ);
    animGroup.add(rearParapet);

    const railYTop = L.deckH + L.railTopH;
    const railYBot = L.deckH + L.railBotH;
    const frontColZ = L.shaftFrontZ - 0.02;
    const rearColZ = curbRearZ;
    const balusterGeo = makeRoundedBox(0.028, L.railTopH - L.railBotH + 0.02, 0.028, 0.005, 1, 2.5);
    const sideRailLen = frontColZ - rearColZ;
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.052, sideRailLen, 0.010, 1, 2.5));
    const midPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, L.railTopH - L.parapetH + 0.08, 0.072, 0.012, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * curbCenterX;
        const topRail = markNamedPart(makeMesh(`railing_top_${tag}`, sideRailGeo, matIron));
        topRail.position.set(rx, railYTop, (frontColZ + rearColZ) * 0.5);
        const botRail = makeMesh(`railing_bot_${tag}`, sideRailGeo, matIron);
        botRail.position.set(rx, railYBot, (frontColZ + rearColZ) * 0.5);
        animGroup.add(topRail, botRail);

        const midPost = makeMesh(`railing_mid_post_${tag}`, midPostGeo, matIron);
        midPost.position.set(rx, L.deckH + L.parapetH + (L.railTopH - L.parapetH) * 0.5 - 0.02, (frontColZ + rearColZ) * 0.5);
        animGroup.add(midPost);

        for (let b = 0; b < 8; b++) {
            const bz = rearColZ + 0.36 + (b / 7) * (sideRailLen - 0.72);
            if (Math.abs(bz - (frontColZ + rearColZ) * 0.5) < 0.14) continue;
            const bal = makeMesh(`railing_baluster_${tag}_${b + 1}`, balusterGeo, matIron);
            bal.position.set(rx, (railYTop + railYBot) * 0.5, bz);
            animGroup.add(bal);
        }
    }
    sideRailGeo.dispose();
    midPostGeo.dispose();

    const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(curbCenterX * 2 - 0.10, 0.050, 0.054, 0.010, 1, 2.5));
    const rearTopRail = markNamedPart(makeMesh('railing_top_rear', rearRailGeo, matIron));
    rearTopRail.position.set(0, railYTop, rearColZ);
    const rearBotRail = makeMesh('railing_bot_rear', rearRailGeo, matIron);
    rearBotRail.position.set(0, railYBot, rearColZ);
    animGroup.add(rearTopRail, rearBotRail);
    rearRailGeo.dispose();

    for (let b = 0; b < 6; b++) {
        const bx = -curbCenterX + 0.28 + (b / 5) * (curbCenterX * 2 - 0.56);
        const bal = makeMesh(`railing_baluster_rear_${b + 1}`, balusterGeo, matIron);
        bal.position.set(bx, (railYTop + railYBot) * 0.5, rearColZ);
        animGroup.add(bal);
    }
    balusterGeo.dispose();

    const portalGroup = [];
    const frontColH = L.portalH - L.parapetH + 0.06;
    const frontColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, frontColH, 0.14, 0.022, 2, 2.5));
    const colBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.14, 0.20, 0.024, 2, 2.5));
    const globeNeckGeo = makeLatheProfile([[0, 0], [0.075, 0], [0.068, 0.05], [0.045, 0.10], [0.058, 0.14], [0, 0.14]], 12);
    const globeShellGeo = new THREE.SphereGeometry(L.rGlobe, 14, 12);
    const globeCoreGeo = new THREE.SphereGeometry(L.rGlobe * 0.62, 10, 8);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * curbCenterX;
        const col = markNamedPart(makeMesh(`portal_column_${tag}`, frontColGeo, matIron));
        col.position.set(cx, L.deckH + L.parapetH + frontColH * 0.5 - 0.03, frontColZ);
        animGroup.add(col);
        portalGroup.push(col);

        const cBase = makeMesh(`portal_col_base_${tag}`, colBaseGeo, matIron);
        cBase.position.set(cx, L.deckH + L.parapetH + 0.05, frontColZ);
        animGroup.add(cBase);

        const lampY = L.deckH + L.portalH + 0.02;
        const neck = makeMesh(`globe_lamp_neck_${tag}`, globeNeckGeo, matBrass);
        neck.position.set(cx, lampY - 0.02, frontColZ);
        const globeCore = makeMesh(`globe_lamp_core_${tag}`, globeCoreGeo, matGlow, false);
        globeCore.position.set(cx, lampY + 0.12 + L.rGlobe * 0.82, frontColZ);
        const globeGlass = markNamedPart(makeMesh(`globe_lamp_glass_${tag}`, globeShellGeo, matGlass, false));
        globeGlass.position.set(cx, lampY + 0.12 + L.rGlobe * 0.82, frontColZ);
        animGroup.add(neck, globeCore, globeGlass);
    }
    frontColGeo.dispose();
    colBaseGeo.dispose();
    globeNeckGeo.dispose();
    globeShellGeo.dispose();
    globeCoreGeo.dispose();

    const headerW = curbCenterX * 2 + 0.24;
    const headerH = 0.44;
    const headerD = 0.24;
    const headerY = L.deckH + L.portalH - headerH * 0.5 + 0.02;
    const headerBox = markNamedPart(makeMesh('portal_sign_header', bakeConvexEdgeHighlight(makeRoundedBox(headerW, headerH, headerD, 0.024, 2, 2.5)), matIron));
    headerBox.position.set(0, headerY, frontColZ);
    animGroup.add(headerBox);
    portalGroup.push(headerBox);

    const headerCornice = makeMesh('portal_header_cornice', bakeConvexEdgeHighlight(makeRoundedBox(headerW + 0.12, 0.075, headerD + 0.08, 0.016, 2, 2.5)), matBrass);
    headerCornice.position.set(0, headerY + headerH * 0.5 + 0.032, frontColZ);
    animGroup.add(headerCornice);

    const signDecalMat = makeCanvasDecal('mat_subway_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.signBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);

        ctx2d.fillStyle = pal.badgeColor;
        ctx2d.beginPath();
        ctx2d.arc(62, h * 0.5, 30, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M', 62, h * 0.5 + 2, 48);

        ctx2d.fillStyle = '#F7F9FB';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText(pal.lineTag, 112, h * 0.44, w - 136);

        ctx2d.fillStyle = pal.tactile;
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('DOWNTOWN · EXPRESS PLATFORMS', 112, h * 0.74, w - 136);
    }, {
        width: 512, height: 128, roughness: 0.28, metalness: 0.08, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    mountSurfaceDecal('portal_sign_front_decal', headerBox, signDecalMat, [headerW - 0.14, headerH - 0.08], { face: '+z', surfaceOffset: 0.006, parent: animGroup });
    mountSurfaceDecal('portal_sign_back_decal', headerBox, signDecalMat, [headerW - 0.14, headerH - 0.08], { face: '-z', surfaceOffset: 0.006, parent: animGroup });

    if (hasCanopy) {
        const rearTopY = L.deckH + L.portalH - 0.22;
        const frontBeamY = L.deckH + L.portalH - 0.04;
        const rearColH = rearTopY - (L.deckH + L.parapetH) + 0.06;
        const rearColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, rearColH, 0.12, 0.020, 2, 2.5));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * curbCenterX;
            const rCol = markNamedPart(makeMesh(`canopy_rear_col_${tag}`, rearColGeo, matIron));
            rCol.position.set(cx, L.deckH + L.parapetH + rearColH * 0.5 - 0.03, rearColZ);
            animGroup.add(rCol);
            portalGroup.push(rCol);

            makeStrutBetween(`canopy_side_beam_${tag}`, [cx, frontBeamY, frontColZ], [cx, rearTopY, rearColZ], 0.046, matIron, { parent: animGroup, embed: 0.04 });
        }
        rearColGeo.dispose();

        const ribCount = 4;
        for (let r = 0; r < ribCount; r++) {
            const t = r / (ribCount - 1);
            const rz = frontColZ - 0.22 - t * (frontColZ - rearColZ - 0.28);
            const sideY = frontBeamY + t * (rearTopY - frontBeamY);
            const ridgeY = sideY + 0.24;
            makeStrutBetween(`canopy_rib_l_${r + 1}`, [curbCenterX + 0.08, sideY, rz], [0, ridgeY, rz], 0.030, matIron, { parent: animGroup, embed: 0.03 });
            makeStrutBetween(`canopy_rib_r_${r + 1}`, [-curbCenterX - 0.08, sideY, rz], [0, ridgeY, rz], 0.030, matIron, { parent: animGroup, embed: 0.03 });
        }

        const canopySlopePitch = Math.atan2(frontBeamY - rearTopY, frontColZ - rearColZ);
        const roofSpanHalf = Math.hypot(curbCenterX + 0.16, 0.24);
        const roofRoll = Math.atan2(0.24, curbCenterX + 0.08);
        const canopyLen = Math.hypot(frontColZ - rearColZ + 0.06, frontBeamY - rearTopY);
        const canopyMidZ = (frontColZ + rearColZ) * 0.5 - 0.02;
        const canopyMidY = (frontBeamY + rearTopY) * 0.5 + 0.145;

        makeStrutBetween('canopy_ridge_spine', [0, frontBeamY + 0.24, frontColZ - 0.12], [0, rearTopY + 0.24, rearColZ - 0.04], 0.036, matBrass, { parent: animGroup, embed: 0.03 });

        const glassPaneGeo = makeRoundedBox(roofSpanHalf, 0.032, canopyLen, 0.006, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const pane = markNamedPart(makeMesh(`canopy_glass_${sgn > 0 ? 'l' : 'r'}`, glassPaneGeo, matGlass, false));
            pane.position.set(sgn * (curbCenterX * 0.5 + 0.04), canopyMidY, canopyMidZ);
            pane.rotation.set(canopySlopePitch, 0, -sgn * roofRoll);
            animGroup.add(pane);
        }
        glassPaneGeo.dispose();

        const canopyLightStrip = makeMesh('canopy_under_light', makeRoundedBox(0.10, 0.032, sideRailLen - 0.55, 0.008, 1, 2.5), matGlow, false);
        canopyLightStrip.position.set(0, (frontBeamY + rearTopY) * 0.5 + 0.18, canopyMidZ);
        canopyLightStrip.rotation.x = canopySlopePitch;
        animGroup.add(canopyLightStrip);
    } else {
        const rearNewelH = L.railTopH - L.parapetH + 0.12;
        const rearNewelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, rearNewelH, 0.10, 0.016, 2, 2.5));
        const finialGeo = new THREE.SphereGeometry(0.062, 10, 8);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cx = sgn * curbCenterX;
            const newel = markNamedPart(makeMesh(`railing_rear_newel_${tag}`, rearNewelGeo, matIron));
            newel.position.set(cx, L.deckH + L.parapetH + rearNewelH * 0.5 - 0.02, rearColZ);
            const finial = makeMesh(`railing_rear_finial_${tag}`, finialGeo, matBrass);
            finial.position.set(cx, L.deckH + L.parapetH + rearNewelH + 0.03, rearColZ);
            animGroup.add(newel, finial);
        }
        rearNewelGeo.dispose();
        finialGeo.dispose();
    }

    const drain = markNamedPart(makeMesh('sidewalk_storm_drain', makeRecessedPanel(0.38, 0.05, 0.54, 0.04, 0.034, 0.006, { upAxis: '+y' }), matIron));
    drain.position.set(-1.66, L.deckH - 0.016, -1.45);
    animGroup.add(drain);

    if (hasInfoKiosk) {
        const kx = 1.62;
        const kz = 0.20;
        const kioskBase = makeMesh('metro_kiosk_base', bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.18, 0.84, 0.020, 2, 2.5)), matGranite);
        kioskBase.position.set(kx, L.deckH + 0.08, kz);
        const kioskFrame = markNamedPart(makeMesh('metro_kiosk_body', bakeConvexEdgeHighlight(makeRoundedBox(0.20, 1.56, 0.78, 0.024, 2, 2.5)), matIron));
        kioskFrame.position.set(kx, L.deckH + 0.92, kz);
        const kioskCap = makeMesh('metro_kiosk_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.07, 0.86, 0.016, 2, 2.5)), matBrass);
        kioskCap.position.set(kx, L.deckH + 1.72, kz);
        animGroup.add(kioskBase, kioskFrame, kioskCap);

        const mapDecalMat = makeCanvasDecal('mat_metro_map_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F5F7FA';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = pal.signBg;
            ctx2d.fillRect(0, 0, w, 64);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('TRANSIT MAP', w * 0.5, 42, w - 24);

            const routes = [
                { color: '#E53935', pts: [[40, 120], [120, 180], [210, 220], [220, 420]] },
                { color: '#1E88E5', pts: [[36, 360], [110, 290], [160, 200], [225, 110]] },
                { color: '#43A047', pts: [[44, 240], [140, 240], [218, 310]] }
            ];
            for (const rt of routes) {
                ctx2d.strokeStyle = rt.color;
                ctx2d.lineWidth = 10;
                ctx2d.lineCap = 'round';
                ctx2d.lineJoin = 'round';
                ctx2d.beginPath();
                rt.pts.forEach(([px, py], idx) => (idx === 0 ? ctx2d.moveTo(px, py) : ctx2d.lineTo(px, py)));
                ctx2d.stroke();
                ctx2d.fillStyle = '#FFFFFF';
                for (const [px, py] of rt.pts) {
                    ctx2d.beginPath();
                    ctx2d.arc(px, py, 8, 0, Math.PI * 2);
                    ctx2d.fill();
                    ctx2d.stroke();
                }
            }
            ctx2d.fillStyle = '#263238';
            ctx2d.font = 'bold 18px sans-serif';
            ctx2d.fillText('YOU ARE HERE', w * 0.5, h - 24, w - 24);
        }, {
            width: 256, height: 512, roughness: 0.24, metalness: 0.06, transparent: false,
            dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.78
        });

        mountSurfaceDecal('metro_map_inner', kioskFrame, mapDecalMat, [0.64, 1.32], { face: '-x', surfaceOffset: 0.006, parent: animGroup });
        mountSurfaceDecal('metro_map_outer', kioskFrame, mapDecalMat, [0.64, 1.32], { face: '+x', surfaceOffset: 0.006, parent: animGroup });

        const bx = -1.64;
        const bz = 0.78;
        const bollardBody = markNamedPart(makeMesh('fare_bollard_body', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 1.06, 0.30, 0.032, 2, 2.5)), matIron));
        bollardBody.position.set(bx, L.deckH + 0.52, bz);
        const bollardTrim = makeMesh('fare_bollard_trim', makeRoundedBox(0.35, 0.06, 0.33, 0.012, 1, 2.5), matBrass);
        bollardTrim.position.set(bx, L.deckH + 0.88, bz);
        const bollardBeacon = makeMesh('fare_bollard_beacon', makeRoundedBox(0.24, 0.06, 0.22, 0.012, 1, 2.5), matGlow, false);
        bollardBeacon.position.set(bx, L.deckH + 1.06, bz);
        animGroup.add(bollardBody, bollardTrim, bollardBeacon);
    }

    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(baseGroup, { name: 'col_subway_sidewalk_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(portalGroup, { name: 'col_subway_portal_frame', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}