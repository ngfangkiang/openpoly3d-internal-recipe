// Asset: modular_sunken_ruin_pillar | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked sunken temple colonnade bay with continuous stylobate plinth, fluted weathered stone drums, verdigris bronze bands, toggleable 2m architrave lintel, and coral/moss marine growth.
export const meta = {
    id: 'modular_sunken_ruin_pillar',
    name: 'Modular Sunken Ruin Pillar',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'sunken_ruin_colonnade'],
    sceneTags: ['dungeon', 'ruin', 'pillar', 'sunken', 'underwater', 'modular', 'temple', 'column'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_limestone', options: ['abyssal_limestone', 'sunken_basalt', 'coral_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasArchitrave: { type: 'boolean', group: 'structure', default: true },
        hasSeaGrowth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sunken Temple Colonnade',
            values: { colorway: 'abyssal_limestone', accentColor: '', wallHeight: 3.0, hasArchitrave: true, hasSeaGrowth: true, nightMode: false }
        },
        compact_min: {
            label: 'Broken Bare Pillar',
            values: { colorway: 'sunken_basalt', accentColor: '', wallHeight: 2.6, hasArchitrave: false, hasSeaGrowth: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Reef Architrave',
            values: { colorway: 'coral_marble', accentColor: '', wallHeight: 3.4, hasArchitrave: true, hasSeaGrowth: true, nightMode: false }
        },
        night_or_state: {
            label: 'Bioluminescent Abyss',
            values: { colorway: 'abyssal_limestone', accentColor: '#00E5FF', wallHeight: 3.0, hasArchitrave: true, hasSeaGrowth: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Overgrown Fractured Ruin',
            values: { colorway: 'coral_marble', accentColor: '#3FB950', wallHeight: 3.2, hasArchitrave: false, hasSeaGrowth: true, nightMode: false }
        }
    },
    relatedAssets: ['sunken_ruin_arch_gate', 'sunken_ruin_water_floor', 'sunken_temple_brazier', 'abyssal_stone_guardian'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerMaterialEffect,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_limestone', 'sunken_basalt', 'coral_marble'], 'abyssal_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasArchitrave = options.hasArchitrave !== undefined ? Boolean(options.hasArchitrave) : true;
    const hasSeaGrowth = options.hasSeaGrowth !== undefined ? Boolean(options.hasSeaGrowth) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasArchitrave, hasSeaGrowth, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_limestone: {
            stone: '#6D7E7A',
            trim: '#4A5957',
            bronze: '#4B8B7C',
            moss: '#366E4C',
            coral: '#D86C5C',
            water: '#2F9BB8',
            glow: '#00E5FF'
        },
        sunken_basalt: {
            stone: '#525B66',
            trim: '#383F48',
            bronze: '#6D8B74',
            moss: '#2D5E46',
            coral: '#C97B53',
            water: '#237A96',
            glow: '#48E5C2'
        },
        coral_marble: {
            stone: '#B8B0A0',
            trim: '#847D70',
            bronze: '#5A9A82',
            moss: '#438452',
            coral: '#E46A6F',
            water: '#3BB2CC',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const lintelH = hasArchitrave ? 0.34 : 0.0;
    const corniceH = hasArchitrave ? 0.16 : 0.0;
    const capitalH = hasArchitrave ? 0.24 : 0.0;
    const plinthBaseH = 0.20;
    const plinthStepH = 0.24;
    const plinthTopY = plinthBaseH + plinthStepH;
    const colBaseH = 0.22;
    const shaftStartY = plinthTopY + colBaseH - 0.02;
    const shaftEndY = hasArchitrave ? (wallHeight - lintelH - corniceH - capitalH + 0.02) : (wallHeight * 0.72);
    const shaftH = Math.max(1.0, shaftEndY - shaftStartY);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        plinthD: 0.76,
        plinthBaseH,
        plinthStepH,
        plinthStepW: 1.94,
        plinthStepD: 0.66,
        plinthTopY,
        colBaseH,
        shaftStartY,
        shaftEndY,
        shaftH,
        rBase: 0.34,
        rShaftBot: 0.27,
        rShaftTop: 0.23,
        capitalH,
        lintelH,
        corniceH,
        lintelD: 0.56,
        waterY: plinthTopY + 0.028,
        drumCount: 4,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matBronze = makeMat('mat_verdigris_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_sea_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.80, metalness: 0.02,
        microTexture: true, microKind: 'bark'
    });
    const matCoral = makeMat('mat_coral_accent', 'secondary_trim', {
        color: pal.coral, roughness: 0.54, metalness: 0.04,
        microTexture: true, microKind: 'cork'
    });

    const waterTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 128, wrap: 'repeat', seed: 41, colorRamp: ['#0E4D64', pal.water, '#8FE8FF']
    });
    const matWater = makeMat('mat_sunken_water', 'glass_clear', {
        color: pal.water, map: waterTex, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
    });
    registerMaterialEffect(matWater, { scrollUV: [0.05, 0.03] });

    const matGlow = makeMat('mat_abyss_rune', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGlyphDecal = makeCanvasDecal('mat_ruin_glyph_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            primaryColor: pal.trim, accentColor: glowHex, transparentBg: true
        });
    }, {
        width: 256, height: 256, roughness: 0.66, metalness: 0.12,
        transparent: true, alphaTest: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.90,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_verdigris_bronze) matByName.mat_verdigris_bronze.color.set(p.bronze);
        if (matByName.mat_sea_moss) matByName.mat_sea_moss.color.set(p.moss);
        if (matByName.mat_coral_accent) matByName.mat_coral_accent.color.set(p.coral);
        if (matByName.mat_sunken_water) matByName.mat_sunken_water.color.set(p.water);
        if (matByName.mat_abyss_rune) {
            matByName.mat_abyss_rune.color.set(g);
            setDayEmissive(matByName.mat_abyss_rune, g, 0.28);
            setNightEmissive(matByName.mat_abyss_rune, g, 1.55);
        }
        if (matByName.mat_ruin_glyph_decal) {
            setDayEmissive(matByName.mat_ruin_glyph_decal, g, 0.12);
            setNightEmissive(matByName.mat_ruin_glyph_decal, g, 0.90);
        }
    });

    // 1. 2.000m Locked Stylobate Plinth & Flooded Basin
    const plinthBaseGeo = makeRoundedBox(L.wallW, L.plinthBaseH, L.plinthD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const plinthBase = markNamedPart(makeMesh('plinth_base_slab', plinthBaseGeo, matTrim));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthBaseGeo.dispose();

    const plinthStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthStepW, L.plinthStepH, L.plinthStepD, 0.016, 1, L.smoothness));
    const plinthStep = markNamedPart(makeMesh('plinth_step_tier', plinthStepGeo, matStone));
    plinthStep.position.set(0, L.plinthBaseH + L.plinthStepH * 0.5 - 0.004, 0);
    animGroup.add(plinthStep);
    plinthStepGeo.dispose();

    // Recessed plinth relief panels on front & back flanking the center glyph
    const panelGeo = makeRecessedPanel(0.46, 0.15, 0.05, 0.032, 0.024, 0.008);
    for (const sgnZ of [-1, 1]) {
        for (const sgnX of [-1, 1]) {
            const pTag = `${sgnZ > 0 ? 'f' : 'b'}_${sgnX > 0 ? 'l' : 'r'}`;
            const panel = makeMesh(`plinth_relief_${pTag}`, panelGeo, matTrim);
            panel.position.set(sgnX * 0.62, L.plinthBaseH + L.plinthStepH * 0.5, sgnZ * (L.plinthStepD * 0.5 + 0.006));
            if (sgnZ < 0) panel.rotation.y = Math.PI;
            animGroup.add(panel);
        }
    }
    panelGeo.dispose();

    mountSurfaceDecal('plinth_glyph_front', plinthStep, matGlyphDecal, [0.22, 0.18], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0]
    });
    mountSurfaceDecal('plinth_glyph_back', plinthStep, matGlyphDecal, [0.22, 0.18], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0]
    });

    // Low flooded curb stones along front & back edges (strictly inset within |x| <= 0.96m)
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.068, 0.072, 0.012, 1, L.smoothness));
    for (const sgnZ of [-1, 1]) {
        const curb = makeMesh(`plinth_curb_${sgnZ > 0 ? 'f' : 'b'}`, curbGeo, matTrim);
        curb.position.set(0, L.plinthTopY + 0.022, sgnZ * (L.plinthStepD * 0.5 - 0.046));
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // Shallow caustic water sheet inside the plinth basin
    const waterGeo = makeRoundedBox(1.82, 0.014, L.plinthStepD - 0.16, 0.004, 1, 2.2);
    const waterSheet = markNamedPart(makeMesh('plinth_water_sheet', waterGeo, matWater, false));
    waterSheet.position.set(0, L.waterY, 0);
    animGroup.add(waterSheet);
    waterGeo.dispose();

    // Submerged seafloor pebbles resting in the flooded basin
    const pebblePos = [[-0.68, 0.12], [-0.52, -0.14], [0.64, 0.15], [0.56, -0.11]];
    for (let i = 0; i < pebblePos.length; i++) {
        const rPebble = 0.042 + rand() * 0.022;
        const pGeo = makeSmoothBlob(rPebble, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.1, seed: 100 + i * 17 });
        const peb = makeMesh(`plinth_pebble_${i + 1}`, pGeo, i % 2 === 0 ? matTrim : matStone);
        peb.position.set(pebblePos[i][0], L.plinthTopY + 0.006, pebblePos[i][1]);
        peb.rotation.y = rand() * Math.PI;
        animGroup.add(peb);
        pGeo.dispose();
    }

    // 2. Sculpted Column Base (Molded Torus & Octagonal Collar)
    const latheSeg = lodSeg(16, 10);
    const baseProfile = [
        [0, 0],
        [L.rBase * 1.12, 0],
        [L.rBase * 1.12, 0.055],
        [L.rBase * 1.02, 0.085],
        [L.rBase * 1.08, 0.135],
        [L.rBase * 0.94, 0.175],
        [L.rShaftBot * 1.04, L.colBaseH],
        [0, L.colBaseH]
    ];
    const colBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, latheSeg, null, 38));
    const colBase = markNamedPart(makeMesh('pillar_base_torus', colBaseGeo, matTrim));
    colBase.position.set(0, L.plinthTopY - 0.012, 0);
    animGroup.add(colBase);
    colBaseGeo.dispose();

    const plinthRingGeo = makeRoundedBox(L.rBase * 2.16, 0.064, L.rBase * 2.16, 0.014, 1, 2.4);
    const plinthRing = makeMesh('pillar_base_plinth', plinthRingGeo, matStone);
    plinthRing.position.set(0, L.plinthTopY + 0.022, 0);
    plinthRing.rotation.y = Math.PI * 0.25;
    animGroup.add(plinthRing);
    plinthRingGeo.dispose();

    // 3. Fluted Weathered Stone Drum Stack (with deterministic micro-tilts)
    const drumH = L.shaftH / L.drumCount;
    const makeFlutedPolygon = (rOuter, flutes = 12) => {
        const pts = [];
        const steps = flutes * 2;
        for (let i = 0; i < steps; i++) {
            const ang = (i / steps) * Math.PI * 2;
            const r = i % 2 === 0 ? rOuter : rOuter * 0.915;
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    let midDrumY = L.shaftStartY + L.shaftH * 0.5;
    for (let i = 0; i < L.drumCount; i++) {
        const t0 = i / L.drumCount;
        const rDrum = L.rShaftBot + (L.rShaftTop - L.rShaftBot) * t0;
        const drumPoly = makeFlutedPolygon(rDrum, 12);
        const drumGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(drumPoly, drumH + 0.018, 0.010, { axis: 'y', cornerRadius: 0.008 }));
        const drum = markNamedPart(makeMesh(`pillar_drum_${i + 1}`, drumGeo, matStone));
        const cy = L.shaftStartY + (i + 0.5) * drumH;
        if (i === 1) midDrumY = cy;
        const slipX = (i > 0 && i < L.drumCount - 1) ? (rand() - 0.5) * 0.016 : 0;
        const slipZ = (i > 0 && i < L.drumCount - 1) ? (rand() - 0.5) * 0.016 : 0;
        drum.position.set(slipX, cy, slipZ);
        drum.rotation.set((rand() - 0.5) * 0.032, (i * Math.PI) / 12, (rand() - 0.5) * 0.032);
        animGroup.add(drum);
        drumGeo.dispose();
    }

    // Oxidized verdigris bronze bands & chunky structural clamp rivets
    const bandFracs = [0.26, 0.74];
    for (let b = 0; b < bandFracs.length; b++) {
        const f = bandFracs[b];
        const by = L.shaftStartY + L.shaftH * f;
        const rBand = (L.rShaftBot + (L.rShaftTop - L.rShaftBot) * f) + 0.016;
        const bandProf = [
            [0, -0.042],
            [rBand * 0.96, -0.042],
            [rBand, -0.028],
            [rBand, 0.028],
            [rBand * 0.96, 0.042],
            [0, 0.042]
        ];
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bandProf, latheSeg, null, 35));
        const band = markNamedPart(makeMesh(`pillar_bronze_band_${b + 1}`, bandGeo, matBronze));
        band.position.set(0, by, 0);
        animGroup.add(band);
        bandGeo.dispose();

        const rivetGeo = makeRoundedBox(0.036, 0.036, 0.028, 0.008, 1, 2.5);
        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const riv = makeMesh(`pillar_clamp_rivet_${b * 4 + k + 1}`, rivetGeo, matBronze);
            riv.position.set(Math.cos(ang) * (rBand - 0.004), by, Math.sin(ang) * (rBand - 0.004));
            riv.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(riv);
        }
        rivetGeo.dispose();
    }

    // Front & back glowing Atlantean rune medallions on central drum (<= 10% emissive budget)
    const rMid = (L.rShaftBot + L.rShaftTop) * 0.5;
    const runeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.20, 0.044, 0.012, 1, 2.5));
    const runeCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.038, 0));
    for (const sgnZ of [-1, 1]) {
        const tag = sgnZ > 0 ? 'f' : 'b';
        const frame = markNamedPart(makeMesh(`pillar_rune_frame_${tag}`, runeFrameGeo, matBronze));
        frame.position.set(0, midDrumY, sgnZ * (rMid - 0.006));
        const core = makeMesh(`pillar_rune_core_${tag}`, runeCoreGeo, matGlow, false);
        core.scale.set(0.85, 1.45, 0.55);
        core.position.set(0, midDrumY, sgnZ * (rMid + 0.016));
        animGroup.add(frame, core);
    }
    runeFrameGeo.dispose();
    runeCoreGeo.dispose();

    // 4. Upper Structure: Intact 2.000m Architrave Lintel OR Fractured Ruin Crown + Rubble
    if (hasArchitrave) {
        const capProf = [
            [0, 0],
            [L.rShaftTop * 1.02, 0],
            [L.rShaftTop * 1.12, L.capitalH * 0.35],
            [L.rShaftTop * 1.44, L.capitalH * 0.80],
            [L.rShaftTop * 1.48, L.capitalH],
            [0, L.capitalH]
        ];
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProf, latheSeg, null, 35));
        const capital = markNamedPart(makeMesh('pillar_capital_echinus', capGeo, matTrim));
        capital.position.set(0, L.shaftEndY - 0.018, 0);
        animGroup.add(capital);
        capGeo.dispose();

        const abacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.095, 0.72, 0.014, 1, L.smoothness));
        const abacus = makeMesh('pillar_capital_abacus', abacusGeo, matStone);
        abacus.position.set(0, L.shaftEndY + L.capitalH - 0.045, 0);
        animGroup.add(abacus);
        abacusGeo.dispose();

        // 2.000m mating architrave beam (flatAxes: ['x'] for seamless 2m tiling)
        const lintelY = L.wallH - L.corniceH - L.lintelH * 0.5;
        const lintelGeo = makeRoundedBox(L.wallW, L.lintelH, L.lintelD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
        const lintel = markNamedPart(makeMesh('architrave_lintel_beam', lintelGeo, matStone));
        lintel.position.set(0, lintelY, 0);
        animGroup.add(lintel);
        lintelGeo.dispose();

        // Carved triglyph blocks on front & back of architrave (inset well inside x = ±0.85m)
        const trigGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.lintelH - 0.07, L.lintelD + 0.056, 0.010, 1, 2.6));
        for (const [ti, tx] of [[-0.64, -0.64], [0, 0], [0.64, 0.64]].entries()) {
            const trig = makeMesh(`architrave_triglyph_${ti + 1}`, trigGeo, matTrim);
            trig.position.set(tx[0], lintelY, 0);
            animGroup.add(trig);
        }
        trigGeo.dispose();

        // Top cornice cap (mating width 2.000m flat on X, top-down drainage ridge inset)
        const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.lintelD + 0.12, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
        const cornice = markNamedPart(makeMesh('architrave_cornice_cap', corniceGeo, matTrim));
        cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
        animGroup.add(cornice);
        corniceGeo.dispose();

        // Top-down carved roof-channel capstone detail (strictly inset <= 0.94m)
        const capChannelGeo = makeRecessedPanel(1.72, 0.044, 0.42, 0.055, 0.022, 0.008, { upAxis: '+y' });
        const capChannel = makeMesh('architrave_top_channel', capChannelGeo, matStone);
        capChannel.position.set(0, L.wallH - 0.012, 0);
        animGroup.add(capChannel);
        capChannelGeo.dispose();
    } else {
        // Fractured jagged ruin crown + fallen drum rubble resting on the sunken plinth
        const crownGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rShaftTop * 0.72, L.rShaftTop * 1.02, 0.24, 9)));
        const crown = markNamedPart(makeMesh('pillar_fracture_crown', crownGeo, matTrim));
        crown.position.set(0, L.shaftEndY + 0.08, 0);
        crown.rotation.set(0.14, 0.4, -0.18);
        animGroup.add(crown);
        crownGeo.dispose();

        const shardOffsets = [[-0.08, 0.16, 0.06, 0.11, 0.22], [0.09, 0.14, -0.07, 0.09, 0.18]];
        for (let s = 0; s < shardOffsets.length; s++) {
            const sh = shardOffsets[s];
            const shGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(sh[3], sh[4], 5)));
            const shard = makeMesh(`pillar_fracture_shard_${s + 1}`, shGeo, matStone);
            shard.position.set(sh[0], L.shaftEndY + sh[1], sh[2]);
            shard.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.35);
            animGroup.add(shard);
            shGeo.dispose();
        }

        const rubblePoly = makeFlutedPolygon(0.18, 10);
        const rubbleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rubblePoly, 0.26, 0.012, { axis: 'y', cornerRadius: 0.008 }));
        const rubble = markNamedPart(makeMesh('fallen_drum_rubble', rubbleGeo, matStone));
        rubble.position.set(0.58, L.plinthTopY + 0.13, 0.02);
        rubble.rotation.set(0.32, 0.45, Math.PI * 0.42);
        animGroup.add(rubble);
        rubbleGeo.dispose();
    }

    // 5. Optional Marine Growth (Draped Sea-Moss, Branching Coral Fans, Barnacles & Glowing Pearl Buds)
    if (hasSeaGrowth) {
        const mossSpots = [
            { pos: [-0.58, L.plinthTopY + 0.04, 0.16], r: 0.14, sx: 1.45, sy: 0.48, sz: 1.15 },
            { pos: [0.24, L.shaftStartY + L.shaftH * 0.34, 0.18], r: 0.11, sx: 0.95, sy: 1.35, sz: 0.72 },
            { pos: [-0.21, L.shaftStartY + L.shaftH * 0.68, -0.17], r: 0.12, sx: 1.05, sy: 1.25, sz: 0.75 }
        ];
        for (let m = 0; m < mossSpots.length; m++) {
            const ms = mossSpots[m];
            const mGeo = makeSmoothBlob(ms.r, { wSeg: 10, hSeg: 8, amp: 0.22, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: 210 + m * 23 });
            const moss = makeMesh(`sea_moss_patch_${m + 1}`, mGeo, matMoss);
            moss.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
            animGroup.add(moss);
            mGeo.dispose();
        }

        // Branching reef coral fronds anchored into the plinth and lower drum
        const coralBranches = [
            { pts: [[-0.64, L.plinthTopY - 0.02, -0.06], [-0.70, L.plinthTopY + 0.14, -0.02], [-0.76, L.plinthTopY + 0.28, 0.04]], rads: [0.042, 0.030, 0.014] },
            { pts: [[-0.62, L.plinthTopY + 0.06, -0.04], [-0.54, L.plinthTopY + 0.20, 0.05], [-0.48, L.plinthTopY + 0.31, 0.09]], rads: [0.032, 0.024, 0.012] },
            { pts: [[0.20, L.shaftStartY + 0.22, 0.14], [0.34, L.shaftStartY + 0.32, 0.22], [0.42, L.shaftStartY + 0.44, 0.26]], rads: [0.036, 0.024, 0.012] }
        ];
        for (let c = 0; c < coralBranches.length; c++) {
            const cb = coralBranches[c];
            const cGeo = makeTaperedTube(cb.pts, cb.rads, 10, 8, { capEnds: true });
            const coral = markNamedPart(makeMesh(`reef_coral_branch_${c + 1}`, cGeo, matCoral));
            animGroup.add(coral);
            cGeo.dispose();
        }

        // Barnacle clusters embedded into the wet lower column base
        const barnGeo = makeFaceted(new THREE.ConeGeometry(0.034, 0.042, 6));
        const barnSpots = [
            [0.31, L.plinthTopY + 0.12, 0.14, 0.5, 0.2],
            [-0.29, L.plinthTopY + 0.16, 0.16, 0.4, -0.4],
            [0.18, L.plinthTopY + 0.14, -0.28, -0.5, 0.3]
        ];
        for (let k = 0; k < barnSpots.length; k++) {
            const bs = barnSpots[k];
            const barn = makeMesh(`barnacle_cluster_${k + 1}`, barnGeo, matTrim);
            barn.position.set(bs[0], bs[1], bs[2]);
            barn.rotation.set(bs[3], 0, bs[4]);
            animGroup.add(barn);
        }
        barnGeo.dispose();

        // Bioluminescent abyssal pearl buds tucked into the coral & moss
        const pearlGeo = new THREE.IcosahedronGeometry(0.028, 1);
        const pearlSpots = [[-0.66, L.plinthTopY + 0.14, 0.12], [0.30, L.shaftStartY + 0.30, 0.21]];
        for (let p = 0; p < pearlSpots.length; p++) {
            const pearl = makeMesh(`abyss_pearl_bud_${p + 1}`, pearlGeo, matGlow, false);
            pearl.position.set(pearlSpots[p][0], pearlSpots[p][1], pearlSpots[p][2]);
            animGroup.add(pearl);
        }
        pearlGeo.dispose();
    }

    // 6. Standard Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, hasArchitrave ? L.wallH : (L.shaftEndY + 0.18), 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_plinth_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthTopY * 0.5, 0],
        halfExtents: [1.0, L.plinthTopY * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pillar_column',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthTopY + L.wallH) * 0.5, 0],
        halfExtents: [hasArchitrave ? 1.0 : L.rBase, (L.wallH - L.plinthTopY) * 0.5, hasArchitrave ? (L.lintelD * 0.5 + 0.04) : L.rBase],
        layer: 'architecture'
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