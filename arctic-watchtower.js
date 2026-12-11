// Asset: arctic_watchtower | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Stylized Arctic Watchtower with cantilevered observation deck, flared snow roof, 360-deg searchlight turret & spinning anemometer.

export const meta = {
    id: 'arctic_watchtower',
    name: 'Arctic Watchtower',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'rotary_turret', 'equippable_sockets'],
    sceneTags: ['building', 'watchtower', 'arctic', 'tundra', 'snow', 'outpost', 'tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'polar_orange', options: ['polar_orange', 'glacier_cobalt', 'pine_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 5.8, step: 0.5 },
        hasOutpostRig: { type: 'boolean', group: 'structure', default: true },
        hasSnowDrifts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Polar Orange Outpost',
            values: { colorway: 'polar_orange', accentColor: '', towerHeight: 4.8, hasOutpostRig: true, hasSnowDrifts: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout Post',
            values: { colorway: 'pine_timber', accentColor: '', towerHeight: 3.8, hasOutpostRig: false, hasSnowDrifts: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Polar Spire',
            values: { colorway: 'glacier_cobalt', accentColor: '', towerHeight: 5.8, hasOutpostRig: true, hasSnowDrifts: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Aurora Night Beacon',
            values: { colorway: 'polar_orange', accentColor: '#00E5FF', towerHeight: 5.3, hasOutpostRig: true, hasSnowDrifts: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Thaw Bare Tower',
            values: { colorway: 'glacier_cobalt', accentColor: '#FF9E2C', towerHeight: 4.3, hasOutpostRig: false, hasSnowDrifts: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arctic_snowcat_crawler', 'polar_supply_crate', 'tundra_pine_cluster', 'arctic_radio_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, attachCenteredSpinMesh,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['polar_orange', 'glacier_cobalt', 'pine_timber'], 'polar_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.8, 5.8, 4.8);
    const hasOutpostRig = options.hasOutpostRig !== undefined ? Boolean(options.hasOutpostRig) : true;
    const hasSnowDrifts = options.hasSnowDrifts !== undefined ? Boolean(options.hasSnowDrifts) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasOutpostRig, hasSnowDrifts, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        polar_orange: {
            cabin: '#D95B2B', trim: '#EBF2F7', timber: '#6E4A2E', stone: '#6D7A89',
            roof: '#2E435A', snow: '#EEF5FB', winGlow: '#FF9E2C', beaconGlow: '#00E5FF'
        },
        glacier_cobalt: {
            cabin: '#2F6FD6', trim: '#E8F1FA', timber: '#5A412C', stone: '#687484',
            roof: '#26384D', snow: '#EAF3FB', winGlow: '#FFBE42', beaconGlow: '#00E5FF'
        },
        pine_timber: {
            cabin: '#8F623B', trim: '#E5DFD3', timber: '#573922', stone: '#737D87',
            roof: '#2C5947', snow: '#EEF5FB', winGlow: '#FF9E2C', beaconGlow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.polar_orange;
    const winGlowHex = resolveHex(accentColor, pal.winGlow);
    const beaconGlowHex = resolveHex(accentColor, pal.beaconGlow);

    const plinthH = 0.28 * S;
    const shaftH = Math.max(2.1, towerHeight - 2.0) * S;
    const shaftBaseY = plinthH - 0.02 * S;
    const deckH = 0.22 * S;
    const deckY = shaftBaseY + shaftH;
    const cabinBaseY = deckY + deckH * 0.5 - 0.02 * S;
    const cabinH = 1.68 * S;
    const roofBaseY = cabinBaseY + cabinH - 0.06 * S;
    const pitchH = 1.12 * S;
    const cupolaBaseY = roofBaseY + pitchH + 0.02 * S;
    const cupolaH = 0.26 * S;
    const turretYawY = cupolaBaseY + cupolaH;

    const L = strictLayout({
        S,
        plinthW: 4.10 * S, plinthH, plinthD: 4.10 * S,
        shaftBotW: 2.35 * S, shaftBotD: 2.35 * S, shaftH, shaftTaper: 0.88, shaftBaseY,
        deckW: 3.50 * S, deckD: 3.50 * S, deckH, deckY,
        railH: 0.64 * S,
        cabinW: 2.38 * S, cabinH, cabinD: 2.38 * S, cabinBaseY,
        roofW: 3.45 * S, roofD: 3.45 * S, pitchH, roofThick: 0.14 * S,
        roofSag: Math.max(0.06, Math.min(0.11, roleProfile.roofSag || 0.08)) * S,
        roofBaseY, cupolaBaseY, cupolaH, turretYawY,
        hasOutpostRig, hasSnowDrifts
    });

    const matStone = makeMat('mat_wt_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02 });
    const matSnow = makeMat('mat_wt_snow', 'primary_surface', { color: pal.snow, roughness: 0.86, metalness: 0.02, aoMode: 'cool' });
    const matTimber = makeMat('mat_wt_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matCabin = makeMat('mat_wt_cabin', 'primary_surface', { color: pal.cabin, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_wt_trim', 'secondary_trim', { color: pal.trim, roughness: 0.50, metalness: 0.06 });
    const matRoof = makeMat('mat_wt_roof', 'secondary_trim', { color: pal.roof, roughness: 0.58, metalness: 0.12, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_wt_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_wt_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matPine = makeMat('mat_wt_pine', 'primary_surface', { color: '#2E6F40', roughness: 0.82, metalness: 0.02 });
    const matIce = makeMat('mat_wt_ice', 'glass_clear', {
        color: '#AEE4FA', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matWinGlow = makeMat('mat_wt_window_glow', 'emissive_core', {
        color: winGlowHex, roughness: 0.14, metalness: 0.06,
        emissive: winGlowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: winGlowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: winGlowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBeaconGlow = makeMat('mat_wt_beacon_glow', 'emissive_core', {
        color: beaconGlowHex, roughness: 0.10, metalness: 0.08,
        emissive: beaconGlowHex, emissiveIntensity: nightMode ? 1.80 : 0.30,
        dayEmissive: beaconGlowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: beaconGlowHex, nightEmissiveIntensity: 1.80, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.polar_orange;
        const wg = rHex(applied.accentColor, p.winGlow);
        const bg = rHex(applied.accentColor, p.beaconGlow);
        if (matByName.mat_wt_cabin) matByName.mat_wt_cabin.color.set(p.cabin);
        if (matByName.mat_wt_trim) matByName.mat_wt_trim.color.set(p.trim);
        if (matByName.mat_wt_timber) matByName.mat_wt_timber.color.set(p.timber);
        if (matByName.mat_wt_stone) matByName.mat_wt_stone.color.set(p.stone);
        if (matByName.mat_wt_roof) matByName.mat_wt_roof.color.set(p.roof);
        if (matByName.mat_wt_snow) matByName.mat_wt_snow.color.set(p.snow);
        if (matByName.mat_wt_window_glow) {
            matByName.mat_wt_window_glow.color.set(wg);
            setDayEmissive(matByName.mat_wt_window_glow, wg, 0.22);
            setNightEmissive(matByName.mat_wt_window_glow, wg, 1.45);
        }
        if (matByName.mat_wt_beacon_glow) {
            matByName.mat_wt_beacon_glow.color.set(bg);
            setDayEmissive(matByName.mat_wt_beacon_glow, bg, 0.30);
            setNightEmissive(matByName.mat_wt_beacon_glow, bg, 1.80);
        }
    });

    // 1. Plinth & Entry Steps
    const plinth = markNamedPart(makeMesh('watchtower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthSnowCap = makeMesh('plinth_snow_apron', makeRoundedBox(L.plinthW - 0.14 * S, 0.08 * S, L.plinthD - 0.14 * S, 0.03 * S, 2, 2.5), matSnow);
    plinthSnowCap.position.set(0, L.plinthH + 0.025 * S, 0);
    animGroup.add(plinthSnowCap);

    const stepSlab = makeMesh('entry_step_slab', makeRoundedBox(1.24 * S, 0.14 * S, 0.54 * S, 0.03 * S, 2, 2.5), matTimber);
    stepSlab.position.set(0, L.plinthH + 0.08 * S, L.shaftBotD * 0.5 + 0.32 * S);
    animGroup.add(stepSlab);

    // 2. Tapered Polar Tower Shaft & Corner Buttresses
    const shaftMesh = markNamedPart(makeMesh('watchtower_shaft', makeRoundedBox(L.shaftBotW, L.shaftH, L.shaftBotD, 0.08 * S, 2, 2.45, L.shaftTaper), matStone));
    shaftMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const shaftDado = makeMesh('shaft_stone_plinth_band', makeRoundedBox(L.shaftBotW + 0.14 * S, 0.44 * S, L.shaftBotD + 0.14 * S, 0.05 * S, 2, 2.5, 0.94), matStone);
    shaftDado.position.set(0, L.shaftBaseY + 0.22 * S, 0);
    animGroup.add(shaftDado);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.shaftH + 0.04 * S, 0.24 * S, 0.035 * S, 1, 2.55, 0.86));
    const slopeTilt = Math.atan2(L.shaftBotW * 0.5 * (1 - L.shaftTaper), L.shaftH);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`shaft_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTimber);
            const midFrac = 1 - (1 - L.shaftTaper) * 0.5;
            b.position.set(sx * (L.shaftBotW * 0.48 * midFrac), L.shaftBaseY + L.shaftH * 0.5, sz * (L.shaftBotD * 0.48 * midFrac));
            b.rotation.set(sz * slopeTilt, 0, -sx * slopeTilt);
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // 3. Recessed Polar Airlock Door & Porch Awning (strictly proud of tapered shaft)
    const doorH = 1.48 * S, doorW = 0.96 * S, doorD = 0.34 * S;
    const doorCenterZ = L.shaftBotD * 0.5 + 0.06 * S;
    const doorFrame = markNamedPart(makeMesh('watchtower_entry_door', makeRecessedPanel(doorW, doorH, doorD, 0.10 * S, 0.14 * S, 0.02 * S), matTimber));
    doorFrame.position.set(0, L.shaftBaseY + doorH * 0.5 + 0.08 * S, doorCenterZ);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('entry_door_leaf', makeRoundedBox(doorW - 0.24 * S, doorH - 0.22 * S, 0.06 * S, 0.015 * S, 1, 2.5), matCabin);
    doorLeaf.position.set(0, L.shaftBaseY + doorH * 0.5 + 0.08 * S, doorCenterZ + doorD * 0.5 - 0.11 * S);
    animGroup.add(doorLeaf);

    const doorHandle = makeMesh('entry_door_handle', makeRoundedBox(0.05 * S, 0.22 * S, 0.08 * S, 0.015 * S, 1, 2.5), matBrass);
    doorHandle.position.set(0.24 * S, L.shaftBaseY + doorH * 0.48 + 0.08 * S, doorCenterZ + doorD * 0.5 - 0.05 * S);
    animGroup.add(doorHandle);

    const porchAwning = makeMesh('entry_porch_awning', makeRoundedBox(1.38 * S, 0.11 * S, 0.68 * S, 0.03 * S, 2, 2.45), matRoof);
    porchAwning.position.set(0, L.shaftBaseY + doorH + 0.20 * S, doorCenterZ + 0.26 * S);
    porchAwning.rotation.x = 0.26;
    animGroup.add(porchAwning);

    for (const sx of [-1, 1]) {
        makeStrutBetween(`porch_brace_${sx > 0 ? 'l' : 'r'}`, [sx * 0.52 * S, L.shaftBaseY + doorH - 0.24 * S, L.shaftBotD * 0.47], [sx * 0.52 * S, L.shaftBaseY + doorH + 0.12 * S, doorCenterZ + 0.48 * S], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    // Shaft Narrow Slit Windows (Left & Right) + Rear Access Ladder (-Z)
    const slitY = L.shaftBaseY + L.shaftH * 0.62;
    const taperAtSlit = 1 - (1 - L.shaftTaper) * 0.62;
    const slitFrameGeo = makeRecessedPanel(0.42 * S, 0.64 * S, 0.18 * S, 0.06 * S, 0.09 * S, 0.015 * S);
    const slitGlowGeo = makeRoundedBox(0.26 * S, 0.48 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const sf = makeMesh(`shaft_slit_frame_${sx > 0 ? 'l' : 'r'}`, slitFrameGeo, matTimber);
        sf.position.set(sx * (L.shaftBotW * 0.5 * taperAtSlit + 0.04 * S), slitY, 0);
        sf.rotation.y = sx * Math.PI * 0.5;
        const sg = makeMesh(`shaft_slit_glow_${sx > 0 ? 'l' : 'r'}`, slitGlowGeo, matWinGlow, false);
        sg.position.set(sx * (L.shaftBotW * 0.5 * taperAtSlit + 0.07 * S), slitY, 0);
        sg.rotation.y = sx * Math.PI * 0.5;
        animGroup.add(sf, sg);
    }
    slitFrameGeo.dispose(); slitGlowGeo.dispose();

    // Rear access ladder on -Z face
    const ladderBotZ = -(L.shaftBotD * 0.5 + 0.14 * S);
    const ladderTopZ = -(L.shaftBotD * 0.5 * L.shaftTaper + 0.14 * S);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`rear_ladder_rail_${sx > 0 ? 'l' : 'r'}`, [sx * 0.24 * S, L.plinthH + 0.04 * S, ladderBotZ], [sx * 0.24 * S, L.deckY, ladderTopZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    }
    const rungCount = Math.max(5, Math.round(L.shaftH / (0.42 * S)));
    for (let r = 0; r < rungCount; r++) {
        const u = (r + 0.5) / rungCount;
        const ry = L.plinthH + 0.08 * S + u * (L.deckY - L.plinthH - 0.18 * S);
        const rz = ladderBotZ + (ladderTopZ - ladderBotZ) * u;
        makeStrutBetween(`rear_ladder_rung_${r}`, [-0.24 * S, ry, rz], [0.24 * S, ry, rz], 0.022 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        if (r === 1 || r === rungCount - 2) {
            for (const sx of [-1, 1]) {
                makeStrutBetween(`rear_ladder_tie_${r}_${sx > 0 ? 'l' : 'r'}`, [sx * 0.24 * S, ry, rz], [sx * 0.24 * S, ry, rz + 0.18 * S], 0.02 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            }
        }
    }

    // 4. Cantilevered Observation Deck, Knee-Braces & Full Supported Balustrade
    const deckSlab = markNamedPart(makeMesh('observation_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45), matTimber));
    deckSlab.position.set(0, L.deckY, 0);
    animGroup.add(deckSlab);

    const deckTrim = makeMesh('observation_deck_trim', makeRoundedBox(L.deckW + 0.08 * S, 0.08 * S, L.deckD + 0.08 * S, 0.025 * S, 1, 2.5), matIron);
    deckTrim.position.set(0, L.deckY + 0.04 * S, 0);
    animGroup.add(deckTrim);

    const braceBotY = L.deckY - 0.85 * S;
    const taperAtBrace = 1 - (1 - L.shaftTaper) * ((braceBotY - L.shaftBaseY) / L.shaftH);
    const braceShaftX = L.shaftBotW * 0.46 * taperAtBrace;
    const braceShaftZ = L.shaftBotD * 0.46 * taperAtBrace;
    for (const [idx, pA, pB] of [
        [1, [-braceShaftX, braceBotY, braceShaftZ], [-L.deckW * 0.42, L.deckY - 0.06 * S, L.deckD * 0.42]],
        [2, [braceShaftX, braceBotY, braceShaftZ], [L.deckW * 0.42, L.deckY - 0.06 * S, L.deckD * 0.42]],
        [3, [-braceShaftX, braceBotY, -braceShaftZ], [-L.deckW * 0.42, L.deckY - 0.06 * S, -L.deckD * 0.42]],
        [4, [braceShaftX, braceBotY, -braceShaftZ], [L.deckW * 0.42, L.deckY - 0.06 * S, -L.deckD * 0.42]],
        [5, [0, braceBotY, braceShaftZ], [0, L.deckY - 0.06 * S, L.deckD * 0.44]],
        [6, [0, braceBotY, -braceShaftZ], [0, L.deckY - 0.06 * S, -L.deckD * 0.44]],
        [7, [braceShaftX, braceBotY, 0], [L.deckW * 0.44, L.deckY - 0.06 * S, 0]],
        [8, [-braceShaftX, braceBotY, 0], [-L.deckW * 0.44, L.deckY - 0.06 * S, 0]]
    ]) {
        makeStrutBetween(`deck_knee_brace_${idx}`, pA, pB, 0.075 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
    }

    const railHalfW = L.deckW * 0.465;
    const railHalfD = L.deckD * 0.465;
    const railBaseY = L.deckY + L.deckH * 0.5 - 0.02 * S;
    const newelGeo = makeRoundedBox(0.11 * S, L.railH + 0.08 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    const balusterGeo = makeRoundedBox(0.055 * S, L.railH - 0.04 * S, 0.055 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const np = makeMesh(`deck_newel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, newelGeo, matTimber);
            np.position.set(sx * railHalfW, railBaseY + L.railH * 0.5 + 0.02 * S, sz * railHalfD);
            animGroup.add(np);
        }
    }
    for (const sz of [-1, 1]) {
        const topRailX = makeMesh(`deck_top_rail_z_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(railHalfW * 2 - 0.08 * S, 0.07 * S, 0.09 * S, 0.018 * S, 1, 2.5), matTimber);
        topRailX.position.set(0, railBaseY + L.railH, sz * railHalfD);
        const midRailX = makeMesh(`deck_mid_rail_z_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(railHalfW * 2 - 0.08 * S, 0.05 * S, 0.055 * S, 0.012 * S, 1, 2.5), matTrim);
        midRailX.position.set(0, railBaseY + L.railH * 0.48, sz * railHalfD);
        animGroup.add(topRailX, midRailX);
        for (const bx of [-0.60, -0.20, 0.20, 0.60]) {
            const bal = makeMesh(`deck_bal_z_${sz > 0 ? 'f' : 'b'}_${Math.round((bx + 1) * 10)}`, balusterGeo, matTimber);
            bal.position.set(bx * railHalfW, railBaseY + L.railH * 0.5, sz * railHalfD);
            animGroup.add(bal);
        }
    }
    for (const sx of [-1, 1]) {
        const topRailZ = makeMesh(`deck_top_rail_x_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.09 * S, 0.07 * S, railHalfD * 2 - 0.14 * S, 0.018 * S, 1, 2.5), matTimber);
        topRailZ.position.set(sx * railHalfW, railBaseY + L.railH - 0.012 * S, 0);
        const midRailZ = makeMesh(`deck_mid_rail_x_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.05 * S, railHalfD * 2 - 0.14 * S, 0.012 * S, 1, 2.5), matTrim);
        midRailZ.position.set(sx * railHalfW, railBaseY + L.railH * 0.48 - 0.012 * S, 0);
        animGroup.add(topRailZ, midRailZ);
        for (const bz of [-0.60, -0.20, 0.20, 0.60]) {
            const bal = makeMesh(`deck_bal_x_${sx > 0 ? 'l' : 'r'}_${Math.round((bz + 1) * 10)}`, balusterGeo, matTimber);
            bal.position.set(sx * railHalfW, railBaseY + L.railH * 0.5, bz * railHalfD);
            animGroup.add(bal);
        }
    }
    newelGeo.dispose(); balusterGeo.dispose();

    // 5. Watch Cabin & 4 Panoramic Observation Windows
    const cabinMesh = markNamedPart(makeMesh('watchtower_cabin', makeRoundedBox(L.cabinW, L.cabinH, L.cabinD, 0.07 * S, 2, 2.45, 0.94), matCabin));
    cabinMesh.position.set(0, L.cabinBaseY + L.cabinH * 0.5, 0);
    animGroup.add(cabinMesh);

    const cabinTrimBand = makeMesh('cabin_trim_band', makeRoundedBox(L.cabinW + 0.06 * S, 0.14 * S, L.cabinD + 0.06 * S, 0.03 * S, 1, 2.5), matTrim);
    cabinTrimBand.position.set(0, L.cabinBaseY + 0.12 * S, 0);
    animGroup.add(cabinTrimBand);

    const winY = L.cabinBaseY + L.cabinH * 0.56;
    const taperAtCabWin = 1 - 0.06 * 0.56;
    const winW = 1.44 * S, winH = 0.78 * S;
    const cabWinFrameGeo = makeRecessedPanel(winW, winH, 0.18 * S, 0.08 * S, 0.10 * S, 0.015 * S);
    const cabWinGlassGeo = makeRoundedBox(winW - 0.20 * S, winH - 0.20 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const cabWinMullionGeo = makeRoundedBox(0.055 * S, winH - 0.16 * S, 0.05 * S, 0.01 * S, 1, 2.5);
    for (const [wi, wx, wz, ry] of [
        [1, 0, L.cabinD * 0.5 * taperAtCabWin + 0.03 * S, 0],
        [2, 0, -(L.cabinD * 0.5 * taperAtCabWin + 0.03 * S), Math.PI],
        [3, L.cabinW * 0.5 * taperAtCabWin + 0.03 * S, 0, Math.PI * 0.5],
        [4, -(L.cabinW * 0.5 * taperAtCabWin + 0.03 * S), 0, -Math.PI * 0.5]
    ]) {
        const wf = makeMesh(`cabin_win_frame_${wi}`, cabWinFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.y = ry;
        const wg = makeMesh(`cabin_win_glow_${wi}`, cabWinGlassGeo, matWinGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.025 * S, winY, wz + Math.cos(ry) * 0.025 * S);
        wg.rotation.y = ry;
        const wm = makeMesh(`cabin_win_mullion_${wi}`, cabWinMullionGeo, matTrim);
        wm.position.set(wx + Math.sin(ry) * 0.055 * S, winY, wz + Math.cos(ry) * 0.055 * S);
        wm.rotation.y = ry;
        animGroup.add(wf, wg, wm);
    }
    cabWinFrameGeo.dispose(); cabWinGlassGeo.dispose(); cabWinMullionGeo.dispose();

    // 6. Flared Arctic Roof, Gables & Optional Snow Blanket + Icicles
    const roofMesh = markNamedPart(makeMesh('watchtower_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('watchtower_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.18 * S, 0.20 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.04 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.cabinD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.cabinW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const g = makeMesh(`watchtower_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCabin);
        g.position.set(sx * (L.cabinW * 0.43), L.roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // 7. Cupola Base & 360-Deg Rotating Searchlight Turret (Strictly Clear of All Static Parts)
    const cupolaBase = markNamedPart(makeMesh('roof_cupola_base', makeRoundedBox(0.92 * S, L.cupolaH + 0.16 * S, 0.92 * S, 0.05 * S, 2, 2.5, 0.90), matIron));
    cupolaBase.position.set(0, L.cupolaBaseY + L.cupolaH * 0.5 - 0.08 * S, 0);
    animGroup.add(cupolaBase);

    const turretYaw = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretYawY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4.5, spinAxis: 'y' }
    });
    markNamedPart(turretYaw);

    const rSlew = 0.36 * S;
    const slewRing = makeMesh('turret_slew_ring', makeLatheProfile([
        [0, 0], [rSlew, 0], [rSlew, 0.08 * S], [rSlew * 0.88, 0.12 * S], [0, 0.12 * S]
    ], 16), matBrass);
    turretYaw.add(slewRing);

    const trunnionH = 0.34 * S;
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`turret_trunnion_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, trunnionH, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
        cheek.position.set(sx * 0.26 * S, 0.09 * S + trunnionH * 0.5, 0);
        turretYaw.add(cheek);
    }

    const barrelPitch = mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, 0.09 * S + trunnionH * 0.78, 0], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-30, 18] }
    });
    markNamedPart(barrelPitch);

    const rLamp = 0.21 * S;
    const lampDrumGeo = makeLatheProfile([
        [0, -0.26 * S], [rLamp * 0.62, -0.26 * S], [rLamp * 0.86, -0.18 * S],
        [rLamp * 0.96, 0.04 * S], [rLamp * 1.06, 0.24 * S], [rLamp * 0.98, 0.28 * S],
        [0, 0.28 * S]
    ], 16);
    const lampHousing = markNamedPart(makeMesh('searchlight_housing', lampDrumGeo, matIron));
    lampHousing.rotation.x = Math.PI * 0.5;
    barrelPitch.add(lampHousing);

    const lampCollar = makeMesh('searchlight_brass_bezel', makeLatheProfile([
        [0, 0.22 * S], [rLamp * 1.12, 0.22 * S], [rLamp * 1.12, 0.30 * S], [0, 0.30 * S]
    ], 16), matBrass);
    lampCollar.rotation.x = Math.PI * 0.5;
    barrelPitch.add(lampCollar);

    const rLens = rLamp * 0.84;
    const lampLens = markNamedPart(makeMesh('searchlight_lens_glow', makeLatheProfile([
        [0, 0.27 * S], [rLens, 0.27 * S], [rLens * 0.90, 0.32 * S], [0, 0.34 * S]
    ], 14), matBeaconGlow, false));
    lampLens.rotation.x = Math.PI * 0.5;
    barrelPitch.add(lampLens);

    const lampVisor = makeMesh('searchlight_hood_visor', makeRoundedBox(rLamp * 1.65, 0.05 * S, 0.22 * S, 0.015 * S, 1, 2.5), matCabin);
    lampVisor.position.set(0, rLamp * 1.04, 0.24 * S);
    barrelPitch.add(lampVisor);

    // 8. 512px Arctic Outpost Emblem Decal on Front Cabin Fascia
    const emblemMat = makeCanvasDecal('mat_wt_outpost_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: '#1E2D3D', primaryColor: '#E8F2FA', accentColor: pal.cabin });
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('N-04', w * 0.5, h * 0.88, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.16, clipCircle: true });
    mountSurfaceDecal('outpost_emblem_badge', porchAwning, emblemMat, [0.46 * S, 0.46 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 9. Structure Knob A: Snow Drifts, Roof Snow Cap, Icicles & Tundra Pines
    if (L.hasSnowDrifts) {
        const roofSnow = markNamedPart(makeMesh('roof_snow_blanket', makeFlaredRoof(L.roofW - 0.10 * S, L.pitchH, L.roofD - 0.10 * S, 0.12 * S, L.roofSag, { ridgeAxis: 'x' }), matSnow));
        roofSnow.position.set(0, L.roofBaseY + L.roofThick * 0.78, 0);
        animGroup.add(roofSnow);

        const icicleGeo = makeLatheProfile([[0, -0.34 * S], [0.048 * S, -0.04 * S], [0.062 * S, 0.02 * S], [0, 0.02 * S]], 7);
        for (const sz of [-1, 1]) {
            for (const ix of [-1.15, -0.45, 0.45, 1.15]) {
                const ic = makeMesh(`eave_icicle_${sz > 0 ? 'f' : 'b'}_${Math.round((ix + 2) * 10)}`, icicleGeo, matIce, false);
                const lenScale = 0.72 + rand() * 0.48;
                ic.scale.set(1, lenScale, 1);
                ic.position.set(ix * S, L.roofBaseY - 0.02 * S, sz * (L.roofD * 0.48));
                animGroup.add(ic);
            }
        }
        icicleGeo.dispose();

        const driftGeo = makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.45, scaleY: 0.56, scaleZ: 1.15 });
        const maxOffX = L.plinthW * 0.5 - 0.64 * S;
        const maxOffZ = L.plinthD * 0.5 - 0.54 * S;
        for (const [di, dx, dz, ry] of [
            [1, -maxOffX, maxOffZ, 0.3],
            [2, maxOffX, -maxOffZ, -0.5],
            [3, -maxOffX, -maxOffZ + 0.18 * S, 1.1]
        ]) {
            const drift = makeMesh(`plinth_snow_drift_${di}`, driftGeo, matSnow);
            drift.position.set(dx, L.plinthH + 0.12 * S, dz);
            drift.rotation.y = ry;
            animGroup.add(drift);
        }
        driftGeo.dispose();

        const pineTierGeo = makeSmoothBlob(0.32 * S, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.05 });
        const pineX = -L.plinthW * 0.5 + 0.52 * S;
        const pineZ = L.plinthD * 0.5 - 0.52 * S;
        const pineTrunk = makeMesh('tundra_pine_trunk', makeRoundedBox(0.14 * S, 0.38 * S, 0.14 * S, 0.03 * S, 1, 2.5), matTimber);
        pineTrunk.position.set(pineX, L.plinthH + 0.18 * S, pineZ);
        const pineBot = makeMesh('tundra_pine_canopy_bot', pineTierGeo, matPine);
        pineBot.position.set(pineX, L.plinthH + 0.54 * S, pineZ);
        const pineTop = makeMesh('tundra_pine_canopy_top', pineTierGeo, matSnow);
        pineTop.scale.set(0.76, 0.72, 0.76);
        pineTop.position.set(pineX, L.plinthH + 0.86 * S, pineZ);
        animGroup.add(pineTrunk, pineBot, pineTop);
        pineTierGeo.dispose();
    }

    // 10. Structure Knob B: Hero Asymmetric Outpost Rig (Chimney, Spinning Anemometer, Supply Crate & Hanging Sign)
    if (L.hasOutpostRig) {
        // Stove chimney on -X, -Z corner (strictly below turretYawY - 0.18 * S)
        const chimX = -L.cabinW * 0.34, chimZ = -L.cabinD * 0.28;
        const chimTopY = L.turretYawY - 0.24 * S;
        const chimBotY = L.cabinBaseY + L.cabinH * 0.5;
        const chimH = Math.max(0.6 * S, chimTopY - chimBotY);
        const chimney = markNamedPart(makeMesh('stove_chimney_flue', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.14 * S, chimH], [0, chimH]
        ], 12), matIron));
        chimney.position.set(chimX, chimBotY, chimZ);
        const chimCap = makeMesh('stove_chimney_cap', makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.06 * S, 0.14 * S], [0, 0.14 * S]
        ], 12), matIron);
        chimCap.position.set(chimX, chimTopY + 0.06 * S, chimZ);
        for (const sx of [-1, 1]) {
            makeStrutBetween(`chimney_cap_leg_${sx > 0 ? 'l' : 'r'}`, [chimX + sx * 0.11 * S, chimTopY - 0.04 * S, chimZ], [chimX + sx * 0.12 * S, chimTopY + 0.08 * S, chimZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        animGroup.add(chimney, chimCap);

        // Spinning Wind Anemometer on +X, +Z Balcony Corner (strictly below roof eaves & turret)
        const anemX = railHalfW + 0.24 * S;
        const anemY = railBaseY + L.railH + 0.42 * S;
        const anemZ = railHalfD;
        makeStrutBetween('anemometer_bracket', [railHalfW, railBaseY + L.railH - 0.06 * S, anemZ], [anemX, anemY - 0.08 * S, anemZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.025 * S });

        const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [anemX, anemY, anemZ], {
            role: 'anemometer_rotor', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 32, spinAxis: 'y' }
        });
        markNamedPart(rotorPivot);

        const rotorHub = makeMesh('anemometer_hub', makeLatheProfile([
            [0, -0.08 * S], [0.055 * S, -0.08 * S], [0.055 * S, 0.08 * S], [0, 0.08 * S]
        ], 10), matBrass);
        attachCenteredSpinMesh(rotorPivot, rotorHub, 'y', { autoRecenter: false });
        const cupGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.85 });
        for (let c = 0; c < 3; c++) {
            const ang = (c / 3) * Math.PI * 2;
            const cx = Math.cos(ang) * 0.22 * S;
            const cz = Math.sin(ang) * 0.22 * S;
            makeStrutBetween(`anem_arm_${c}`, [0, 0, 0], [cx, 0, cz], 0.014 * S, matIron, { parent: rotorPivot, embed: 0.012 * S });
            const cup = makeMesh(`anem_cup_${c}`, cupGeo, matCabin);
            cup.position.set(cx, 0, cz);
            rotorPivot.add(cup);
        }
        cupGeo.dispose();

        // Clamped Polar Supply Crate & Fuel Drum on +X Front Plinth Apron
        const crateX = L.plinthW * 0.5 - 0.56 * S;
        const crateZ = L.plinthD * 0.5 - 0.58 * S;
        const supplyCrate = markNamedPart(makeMesh('polar_supply_crate', makeRoundedBox(0.56 * S, 0.44 * S, 0.52 * S, 0.03 * S, 2, 2.5), matCabin));
        supplyCrate.position.set(crateX, L.plinthH + 0.24 * S, crateZ);
        supplyCrate.rotation.y = -0.22;
        animGroup.add(supplyCrate);

        const rDrum = 0.18 * S;
        const fuelDrum = makeMesh('polar_fuel_drum', makeLatheProfile([
            [0, 0], [rDrum, 0], [rDrum * 1.04, 0.14 * S], [rDrum, 0.28 * S], [rDrum * 1.04, 0.42 * S], [rDrum, 0.54 * S], [0, 0.54 * S]
        ], 12), matBrass);
        fuelDrum.position.set(crateX - 0.46 * S, L.plinthH + 0.03 * S, crateZ + 0.08 * S);
        animGroup.add(fuelDrum);

        // Twin-Chain Hanging Outpost Sign on +X Shaft Face
        const signAnchorX = L.shaftBotW * 0.5 * (1 - (1 - L.shaftTaper) * 0.55);
        const signY = L.shaftBaseY + L.shaftH * 0.55;
        makeStrutBetween('outpost_sign_arm', [signAnchorX - 0.04 * S, signY + 0.24 * S, 0.62 * S], [signAnchorX + 0.58 * S, signY + 0.24 * S, 0.62 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const signBoard = makeMesh('outpost_sign_board', makeRoundedBox(0.46 * S, 0.34 * S, 0.08 * S, 0.018 * S, 2, 2.5), matTimber);
        signBoard.position.set(signAnchorX + 0.30 * S, signY - 0.08 * S, 0.62 * S);
        animGroup.add(signBoard);
        for (const dx of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(`outpost_sign_chain_${dx > 0 ? 'o' : 'i'}`, [signAnchorX + 0.30 * S + dx, signY + 0.24 * S, 0.62 * S], [signAnchorX + 0.30 * S + dx, signY + 0.08 * S, 0.62 * S], 0.011 * S, matIron, { parent: animGroup, embed: 0.012 * S });
        }
    }

    // 11. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.08 * S, L.shaftBotD * 0.5 + 0.62 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.turretYawY + 0.58 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', barrelPitch, [0, 0, 0.35 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('mount_point_1', animGroup, [0, railBaseY + L.railH + 0.04 * S, railHalfD], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinth, { name: 'col_watchtower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftMesh, { name: 'col_watchtower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([deckSlab, cabinMesh, roofMesh, cupolaBase], { name: 'col_watchtower_upper', type: 'box', parentNode: animGroup, layer: 'architecture' });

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