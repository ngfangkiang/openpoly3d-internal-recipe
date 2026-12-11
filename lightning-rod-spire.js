// Asset: lightning_rod_spire | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Height: ~28.8m

export const meta = {
    id: 'lightning_rod_spire',
    name: 'Aether Lightning Rod Spire',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'power_conduit'],
    sceneTags: ['landmark', 'tower', 'spire', 'lightning_rod', 'steampunk', 'tesla', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'copper_brass', options: ['copper_brass', 'obsidian_arc', 'verdigris_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        coilTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Copper Aether Spire',
            values: { colorway: 'copper_brass', accentColor: '', spireRatio: 1.0, coilTiers: 4, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Relay Tower',
            values: { colorway: 'verdigris_iron', accentColor: '', spireRatio: 0.9, coilTiers: 3, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Storm Conductor',
            values: { colorway: 'copper_brass', accentColor: '#FF9E2C', spireRatio: 1.15, coilTiers: 5, hasFloodlights: true, nightMode: false, scale: 1.05 }
        },
        night_or_state: {
            label: 'Storm Surge Night',
            values: { colorway: 'obsidian_arc', accentColor: '#00E5FF', spireRatio: 1.05, coilTiers: 4, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Verdigris Beacon',
            values: { colorway: 'verdigris_iron', accentColor: '#FF3B6B', spireRatio: 1.1, coilTiers: 5, hasFloodlights: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['aether_tesla_coil', 'steampunk_power_substation', 'brass_weather_vane_tower', 'iron_conduit_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['copper_brass', 'obsidian_arc', 'verdigris_iron'], 'copper_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const coilTiers = clampInt(options.coilTiers, 3, 5, 4);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, coilTiers, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        copper_brass: { stone: '#7C7872', darkStone: '#444852', iron: '#3A414A', copper: '#C8844A', ceramic: '#DCE8EC', glow: '#00E5FF' },
        obsidian_arc: { stone: '#363E4D', darkStone: '#20242C', iron: '#2A303A', copper: '#B8C4D0', ceramic: '#8FD3F4', glow: '#00E5FF' },
        verdigris_iron: { stone: '#6E7A74', darkStone: '#3C4644', iron: '#343D3E', copper: '#589C8A', ceramic: '#E8E2D0', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.copper_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        coilTiers,
        apronW: 10.8 * S,
        apronH: 0.48 * S,
        plinthW: 9.6 * S,
        plinthH: 1.6 * S,
        tier2W: 7.0 * S,
        tier2H: 3.6 * S,
        shaftW: 4.2 * S,
        shaftTaper: 0.54,
        shaftH: 13.2 * S * spireRatio,
        galleryH: 0.85 * S,
        coilStackH: 4.8 * S * spireRatio,
        needleH: 5.6 * S * spireRatio,
        rCorona: 1.85 * S,
        rCoronaTube: 0.24 * S,
        rCore: 0.48 * S,
        rInsulator: 1.48 * S,
        rBeacon: 0.30 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const weather = roleProfile.weatheringPreset || 'subtle';

    const matStone = makeMat('mat_spire_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: weather, microTexture: true, microKind: 'stone'
    });
    const matDarkStone = makeMat('mat_spire_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.04, weathering: weather, microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_spire_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: weather, microTexture: true, microKind: 'panel_lines'
    });
    const matCopper = makeMat('mat_spire_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, weathering: weather
    });
    const matCeramic = makeMat('mat_spire_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.08, surfaceFinish: 'glossy'
    });
    const matGlow = makeMat('mat_spire_arc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.copper_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spire_stone) matByName.mat_spire_stone.color.set(p.stone);
        if (matByName.mat_spire_dark_stone) matByName.mat_spire_dark_stone.color.set(p.darkStone);
        if (matByName.mat_spire_iron) matByName.mat_spire_iron.color.set(p.iron);
        if (matByName.mat_spire_copper) matByName.mat_spire_copper.color.set(p.copper);
        if (matByName.mat_spire_ceramic) matByName.mat_spire_ceramic.color.set(p.ceramic);
        if (matByName.mat_spire_arc_glow) {
            matByName.mat_spire_arc_glow.color.set(g);
            setDayEmissive(matByName.mat_spire_arc_glow, g, 0.35);
            setNightEmissive(matByName.mat_spire_arc_glow, g, 1.75);
        }
    });

    // --- 1. Foundation Apron, Plinth & Substation Base ---
    const apron = makeMesh('spire_base_apron', makeRoundedBox(L.apronW, L.apronH, L.apronW, 0.12 * S, 1, smooth), matStone);
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinth = markNamedPart(makeMesh('spire_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, smooth), matDarkStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const tier2 = markNamedPart(makeMesh('spire_substation_tier2', bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.16 * S, 2, smooth, 0.92)), matStone));
    tier2.position.set(0, L.plinthH + L.tier2H * 0.5 - 0.04 * S, 0);
    animGroup.add(tier2);

    const tier2TopY = L.plinthH + L.tier2H - 0.04 * S;
    const cornice = markNamedPart(makeMesh('spire_tier2_cornice', makeRoundedBox(L.tier2W + 0.42 * S, 0.38 * S, L.tier2W + 0.42 * S, 0.08 * S, 1, smooth), matIron));
    cornice.position.set(0, tier2TopY - 0.12 * S, 0);
    animGroup.add(cornice);

    // Front recessed control-room vestibule (+Z) + armored brass blast door
    const entryVestibule = markNamedPart(makeMesh('spire_entry_vestibule', makeRecessedPanel(2.45 * S, 2.25 * S, 0.72 * S, 0.30 * S, 0.46 * S, 0.06 * S), matIron));
    entryVestibule.position.set(0, L.plinthH + 1.12 * S, L.tier2W * 0.5 + 0.04 * S);
    animGroup.add(entryVestibule);

    const entryDoor = makeMesh('spire_entry_door', makeRoundedBox(1.55 * S, 1.62 * S, 0.18 * S, 0.04 * S, 1, smooth), matCopper);
    entryDoor.position.set(0, L.plinthH + 1.12 * S, L.tier2W * 0.5 + 0.04 * S - 0.06 * S);
    animGroup.add(entryDoor);

    // Rear recessed cooling exhaust bay (-Z) + brass louvers for back_34 richness
    const rearBay = makeMesh('spire_rear_exhaust_bay', makeRecessedPanel(2.3 * S, 1.9 * S, 0.64 * S, 0.26 * S, 0.38 * S, 0.05 * S, { face: '-z' }), matIron);
    rearBay.position.set(0, L.plinthH + 1.25 * S, -(L.tier2W * 0.5 + 0.04 * S));
    animGroup.add(rearBay);

    const louverGeo = makeRoundedBox(1.62 * S, 0.14 * S, 0.24 * S, 0.03 * S, 1, smooth);
    for (let li = 0; li < 2; li++) {
        const lv = makeMesh(`spire_rear_louver_${li + 1}`, louverGeo, matCopper);
        lv.position.set(0, L.plinthH + 0.95 * S + li * 0.55 * S, -(L.tier2W * 0.5 + 0.06 * S));
        lv.rotation.x = 0.28;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    // 512px front brass plaque mounted cleanly above entry vestibule
    const matPlaque = makeCanvasDecal('mat_spire_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.copper;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = '#6A737F';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(30, 30, w - 60, h - 60);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(76, 48); ctx2d.lineTo(54, 102); ctx2d.lineTo(74, 102);
        ctx2d.lineTo(62, 146); ctx2d.lineTo(96, 88); ctx2d.lineTo(76, 88);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#F2E7D3';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AETHER SPIRE', w * 0.56, h * 0.42, w * 0.64);
        ctx2d.fillStyle = pal.copper;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('GRID SECTOR 04 · HV', w * 0.56, h * 0.72, w * 0.64);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('spire_plaque_sign', tier2, matPlaque, [2.7 * S, 0.76 * S], { face: '+z', offsetUV: [0, 1.05 * S], surfaceOffset: 0.022 * S, parent: animGroup });

    // Corner piers & plinth bollards
    const pierGeo = makeRoundedBox(0.72 * S, L.tier2H - 0.16 * S, 0.72 * S, 0.09 * S, 1, smooth);
    const bollardGeo = makeRoundedBox(0.46 * S, 0.96 * S, 0.46 * S, 0.07 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pier = makeMesh(`spire_corner_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matIron);
            pier.position.set(sx * (L.tier2W * 0.47), L.plinthH + L.tier2H * 0.5 - 0.08 * S, sz * (L.tier2W * 0.47));
            animGroup.add(pier);

            const bol = makeMesh(`spire_plinth_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matCopper);
            placeOnPlinth(bol, plinth, { xRatio: sx * 0.62, zRatio: sz * 0.86, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(bol);
        }
    }
    pierGeo.dispose();
    bollardGeo.dispose();

    // --- 2. Asymmetric Focal Accents (+X Capacitor Annex & -X Voltage Meter Stack) ---
    const annexW = 1.65 * S;
    const annexH = 2.35 * S;
    const annexD = 2.85 * S;
    const annexX = L.tier2W * 0.5 + annexW * 0.5 - 0.18 * S;
    const annex = markNamedPart(makeMesh('spire_capacitor_annex', makeRoundedBox(annexW, annexH, annexD, 0.12 * S, 1, smooth), matIron));
    annex.position.set(annexX, L.plinthH + annexH * 0.5 - 0.04 * S, 0.2 * S);
    animGroup.add(annex);

    const bushingProfile = [
        [0, 0], [0.34 * S, 0], [0.34 * S, 0.14 * S], [0.22 * S, 0.24 * S],
        [0.32 * S, 0.36 * S], [0.20 * S, 0.48 * S], [0.30 * S, 0.60 * S],
        [0.18 * S, 0.72 * S], [0.24 * S, 0.84 * S], [0.14 * S, 0.96 * S], [0, 0.98 * S]
    ];
    const bushingGeo = makeLatheProfile(bushingProfile, lodSeg(12, 8));
    for (let bi = 0; bi < 2; bi++) {
        const bz = -0.52 * S + bi * 1.44 * S;
        const bush = makeMesh(`spire_annex_bushing_${bi + 1}`, bushingGeo, matCeramic);
        bush.position.set(annexX + 0.08 * S, L.plinthH + annexH - 0.08 * S, bz);
        animGroup.add(bush);
        makeStrutBetween(`spire_annex_busbar_${bi + 1}`,
            [annexX + 0.08 * S, L.plinthH + annexH + 0.82 * S, bz],
            [L.shaftW * 0.44, tier2TopY + 1.8 * S, bz * 0.55],
            0.10 * S, matCopper, { embed: 0.06 * S, radialSeg: 8, parent: animGroup });
    }
    bushingGeo.dispose();

    // -X grounding conduit + brass voltage meter housing with 256px circular gauge decal
    const meterX = -(L.tier2W * 0.5 + 0.46 * S);
    const meterBox = markNamedPart(makeMesh('spire_meter_housing', makeRoundedBox(1.15 * S, 1.35 * S, 1.15 * S, 0.10 * S, 1, smooth), matIron));
    meterBox.position.set(meterX, L.plinthH + 1.45 * S, 0.45 * S);
    animGroup.add(meterBox);

    makeStrutBetween('spire_ground_conduit_pipe',
        [meterX, L.plinthH - 0.04 * S, 0.45 * S],
        [-(L.shaftW * 0.45), tier2TopY + 3.4 * S, 0.35 * S],
        0.16 * S, matCopper, { embed: 0.06 * S, radialSeg: 8, parent: animGroup });

    const matDial = makeCanvasDecal('mat_spire_voltage_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = '#F5ECD8';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = pal.copper;
        ctx2d.lineWidth = 18;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#2B313A';
        ctx2d.lineWidth = 4;
        for (let ti = 0; ti < 10; ti++) {
            const ang = Math.PI * 0.75 + (ti / 9) * Math.PI * 1.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * (r * 0.68), cy + Math.sin(ang) * (r * 0.68));
            ctx2d.lineTo(cx + Math.cos(ang) * (r * 0.84), cy + Math.sin(ang) * (r * 0.84));
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.54, cy - r * 0.38);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2B313A';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 12, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kV', cx, cy + r * 0.52, w * 0.45);
    }, { size: 256, clipCircle: true, dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('spire_voltage_dial', meterBox, matDial, [0.88 * S, 0.88 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.018 * S, parent: animGroup });

    // --- 3. Monumental Tapered Spire Shaft, Buttresses & Helical Conductor ---
    const shaftBaseY = tier2TopY - 0.04 * S;
    const shaftTopY = shaftBaseY + L.shaftH;
    const shaft = markNamedPart(makeMesh('spire_main_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.16 * S, 2, smooth, L.shaftTaper)), matStone));
    shaft.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    // 4 sweeping structural flying buttresses from tier2 corners to lower-mid shaft
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pBot = [sx * (L.tier2W * 0.46), tier2TopY - 0.12 * S, sz * (L.tier2W * 0.46)];
            const pTop = [sx * (L.shaftW * 0.36), shaftBaseY + L.shaftH * 0.36, sz * (L.shaftW * 0.36)];
            makeStrutBetween(`spire_flying_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pBot, pTop, [0.24 * S, 0.18 * S], matIron, { embed: 0.08 * S, radialSeg: 8, parent: animGroup });
        }
    }

    // 4 tapered cardinal copper grounding ribs hugging the shaft slope
    const rBotFace = L.shaftW * 0.50;
    const rTopFace = L.shaftW * 0.50 * L.shaftTaper;
    for (const [ri, dx, dz] of [[1, 0, 1], [2, 0, -1], [3, 1, 0], [4, -1, 0]]) {
        makeStrutBetween(`spire_shaft_rib_${ri}`,
            [dx * rBotFace, shaftBaseY + 0.18 * S, dz * rBotFace],
            [dx * rTopFace, shaftTopY - 0.18 * S, dz * rTopFace],
            [0.18 * S, 0.13 * S], matCopper, { embed: 0.06 * S, radialSeg: 8, parent: animGroup });
    }

    // Helical copper conductor coil hugging tapered shaft
    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.shaftW * 0.54) * (1 - (1 - L.shaftTaper) * t) + 0.10 * S,
        shaftBaseY + 1.1 * S,
        shaftTopY - 1.1 * S,
        { turns: 2.0, samples: 34, thickness: 0.14 * S, width: 0.34 * S, embed: 0.025 * S }
    );
    animGroup.add(markNamedPart(makeMesh('spire_helical_conductor', ribbonGeo, matCopper)));
    ribbonGeo.dispose();

    // 5 stepped iron compression collars along the shaft
    const collarGeo = makeRoundedBox(1, 0.30 * S, 1, 0.06 * S, 1, smooth);
    for (let ci = 1; ci <= 5; ci++) {
        const t = ci === 5 ? 0.97 : ci * 0.20;
        const cw = L.shaftW * (1 - (1 - L.shaftTaper) * t) + 0.34 * S;
        const col = makeMesh(`spire_shaft_collar_${ci}`, collarGeo, matIron);
        col.scale.set(cw, 1, cw);
        col.position.set(0, shaftBaseY + L.shaftH * t, 0);
        animGroup.add(col);
    }
    collarGeo.dispose();

    // Localized glowing arc observation slits on +Z and -Z faces (<= 10% night accent budget)
    const slitGeo = makeRoundedBox(0.38 * S, 0.92 * S, 0.16 * S, 0.04 * S, 1, smooth);
    for (let wi = 0; wi < 4; wi++) {
        const frac = 0.16 + wi * 0.20;
        const wy = shaftBaseY + L.shaftH * frac;
        const wd = L.shaftW * 0.50 * (1 - (1 - L.shaftTaper) * frac) + 0.04 * S;
        for (const sz of [-1, 1]) {
            const slit = makeMesh(`spire_arc_slit_${wi + 1}_${sz > 0 ? 'f' : 'b'}`, slitGeo, matGlow, false);
            slit.position.set(0, wy, sz * wd);
            animGroup.add(slit);
        }
    }
    slitGeo.dispose();

    // --- 4. Insulator Gallery Deck & Stacked Tesla Coil Tiers ---
    const galleryBaseY = shaftTopY - 0.06 * S;
    const galleryProfile = [
        [0, 0], [L.shaftW * 0.34, 0], [L.shaftW * 0.44, 0.24 * S],
        [L.shaftW * 0.56, 0.48 * S], [L.shaftW * 0.56, L.galleryH],
        [L.shaftW * 0.48, L.galleryH + 0.10 * S], [0, L.galleryH + 0.10 * S]
    ];
    const galleryGeo = makeLatheProfile(galleryProfile, lodSeg(12, 8));
    const gallery = markNamedPart(makeMesh('spire_coil_gallery', galleryGeo, matIron));
    gallery.position.set(0, galleryBaseY, 0);
    animGroup.add(gallery);
    galleryGeo.dispose();

    for (const [bi, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        makeStrutBetween(`spire_gallery_bracket_${bi + 1}`,
            [ca * L.shaftW * 0.28, shaftTopY - 1.35 * S, sa * L.shaftW * 0.28],
            [ca * L.shaftW * 0.48, galleryBaseY + 0.34 * S, sa * L.shaftW * 0.48],
            0.14 * S, matCopper, { embed: 0.06 * S, radialSeg: 8, parent: animGroup });
    }

    const coilBaseY = galleryBaseY + L.galleryH;
    const coilTopY = coilBaseY + L.coilStackH;

    // Central plasma core column inside coil stack
    const coreProfile = [
        [0, 0], [L.rCore, 0], [L.rCore * 0.92, L.coilStackH * 0.5], [L.rCore * 0.85, L.coilStackH], [0, L.coilStackH]
    ];
    const coreGeo = makeLatheProfile(coreProfile, lodSeg(12, 8));
    const plasmaCore = markNamedPart(makeMesh('spire_plasma_core', coreGeo, matGlow, false));
    plasmaCore.position.set(0, coilBaseY - 0.06 * S, 0);
    animGroup.add(plasmaCore);
    coreGeo.dispose();

    // Ribbed glazed ceramic insulator discs + copper induction coils (controlled by coilTiers)
    const tierStep = L.coilStackH / L.coilTiers;
    for (let ti = 0; ti < L.coilTiers; ti++) {
        const ty = coilBaseY + (ti + 0.5) * tierStep;
        const shrink = 1.0 - (ti / L.coilTiers) * 0.22;
        const rDisc = L.rInsulator * shrink;
        const discH = tierStep * 0.44;
        const discProfile = [
            [0, -discH * 0.5], [rDisc * 0.62, -discH * 0.5], [rDisc, -discH * 0.14],
            [rDisc * 0.96, discH * 0.22], [rDisc * 0.66, discH * 0.5], [0, discH * 0.5]
        ];
        const discGeo = makeLatheProfile(discProfile, lodSeg(14, 10));
        const disc = makeMesh(`spire_insulator_disc_${ti + 1}`, discGeo, matCeramic);
        disc.position.set(0, ty - tierStep * 0.14, 0);
        animGroup.add(disc);
        discGeo.dispose();

        const coilGeo = new THREE.TorusGeometry(rDisc * 0.78, 0.13 * S, 8, lodSeg(18, 12));
        coilGeo.rotateX(Math.PI * 0.5);
        const coilRing = makeMesh(`spire_induction_coil_${ti + 1}`, coilGeo, matCopper);
        coilRing.position.set(0, ty + tierStep * 0.22, 0);
        animGroup.add(coilRing);
        coilGeo.dispose();
    }

    // 4 vertical lightning arrestor cage rods framing the coil stack
    for (const [ri, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        makeStrutBetween(`spire_coil_cage_rod_${ri + 1}`,
            [ca * (L.rInsulator * 1.08), galleryBaseY + L.galleryH * 0.6, sa * (L.rInsulator * 1.08)],
            [ca * (L.rCorona * 0.92), coilTopY + 0.35 * S, sa * (L.rCorona * 0.92)],
            0.09 * S, matIron, { embed: 0.06 * S, radialSeg: 8, parent: animGroup });
    }

    // --- 5. Corona Discharge Torus, Collector Prongs & Lightning Needle ---
    const coronaY = coilTopY + 0.38 * S;
    const coronaGeo = new THREE.TorusGeometry(L.rCorona, L.rCoronaTube, 10, lodSeg(22, 14));
    coronaGeo.rotateX(Math.PI * 0.5);
    const corona = markNamedPart(makeMesh('spire_corona_torus', coronaGeo, matCopper));
    corona.position.set(0, coronaY, 0);
    animGroup.add(corona);
    coronaGeo.dispose();

    const crownHubProfile = [
        [0, 0], [0.78 * S, 0], [0.88 * S, 0.34 * S], [0.68 * S, 0.72 * S], [0, 0.72 * S]
    ];
    const crownHubGeo = makeLatheProfile(crownHubProfile, lodSeg(12, 8));
    const crownHub = makeMesh('spire_crown_hub', crownHubGeo, matIron);
    crownHub.position.set(0, coilTopY - 0.08 * S, 0);
    animGroup.add(crownHub);
    crownHubGeo.dispose();

    for (const [si, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        makeStrutBetween(`spire_corona_strut_${si + 1}`,
            [ca * 0.58 * S, coilTopY + 0.24 * S, sa * 0.58 * S],
            [ca * L.rCorona, coronaY, sa * L.rCorona],
            0.10 * S, matIron, { embed: 0.06 * S, radialSeg: 8, parent: animGroup });

        makeStrutBetween(`spire_collector_prong_${si + 1}`,
            [ca * L.rCorona * 0.95, coronaY + 0.10 * S, sa * L.rCorona * 0.95],
            [ca * (L.rCorona * 1.48), coronaY + 2.15 * S * spireRatio, sa * (L.rCorona * 1.48)],
            [0.09 * S, 0.03 * S], matCopper, { embed: 0.06 * S, radialSeg: 8, parent: animGroup });
    }

    const needleBaseY = coilTopY + 0.56 * S;
    const needleProfile = [
        [0, 0], [0.46 * S, 0], [0.34 * S, L.needleH * 0.16],
        [0.44 * S, L.needleH * 0.24], [0.24 * S, L.needleH * 0.34],
        [0.32 * S, L.needleH * 0.52], [0.16 * S, L.needleH * 0.60],
        [0.10 * S, L.needleH * 0.88], [0.05 * S, L.needleH], [0, L.needleH]
    ];
    const needleGeo = makeLatheProfile(needleProfile, lodSeg(12, 8));
    const needle = markNamedPart(makeMesh('spire_lightning_needle', needleGeo, matCopper));
    needle.position.set(0, needleBaseY, 0);
    animGroup.add(needle);
    needleGeo.dispose();

    const apexY = needleBaseY + L.needleH;
    const beacon = markNamedPart(makeMesh('spire_ion_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(0, apexY + L.rBeacon * 0.65, 0);
    animGroup.add(beacon);

    // --- 6. Optional Plinth Storm Floodlights ---
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.58 * S, 0.88 * S, 0.58 * S, 0.08 * S, 1, smooth);
        const lensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const post = makeMesh(`spire_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lampGeo, matIron);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.26 * S, embed: 0.04 * S });
            animGroup.add(post);

            const lens = makeMesh(`spire_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.52 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // --- 7. Sockets & Analytical Physics Colliders ---
    addSocket('front_entry', animGroup, [0, L.plinthH, L.tier2W * 0.5 + 0.58 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, apexY + L.rBeacon * 1.6, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('conduit_port', animGroup, [annexX + annexW * 0.5 + 0.05 * S, L.plinthH + annexH * 0.45, 0.2 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([apron, plinth, tier2, annex, meterBox], { name: 'col_spire_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_spire_tower',
        type: 'box',
        parentNode: animGroup,
        center: [0, shaftBaseY + (apexY - shaftBaseY) * 0.5, 0],
        halfExtents: [L.shaftW * 0.52, (apexY - shaftBaseY) * 0.5, L.shaftW * 0.52],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}