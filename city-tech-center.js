// Asset: city_tech_center | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | 24-34m Innovation Tech Center
// Features cantilevered glass decks, asymmetric sky-core wing, 512px signage, rooftop drone pad & night uplighting.

export const meta = {
    id: 'city_tech_center',
    name: 'Innovation Tech Center',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'tech_hub'],
    sceneTags: ['landmark', 'tech_center', 'building', 'skyscraper', 'innovation', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_cyan', options: ['titanium_cyan', 'obsidian_amber', 'ceramic_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titanium Innovation Hub', values: { colorway: 'titanium_cyan', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ceramic Campus Pavilion', values: { colorway: 'ceramic_emerald', accentColor: '', spireRatio: 0.9, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Skyline HQ', values: { colorway: 'titanium_cyan', accentColor: '#00E5FF', spireRatio: 1.15, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Data Beacon', values: { colorway: 'obsidian_amber', accentColor: '#FF9E2C', spireRatio: 1.05, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Quad-Deck', values: { colorway: 'obsidian_amber', accentColor: '#00E5FF', spireRatio: 1.1, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['city_asphalt_road', 'city_solar_bus_stop', 'city_ev_charging_hub', 'city_metro_entrance'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_cyan', 'obsidian_amber', 'ceramic_emerald'], 'titanium_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        titanium_cyan: {
            cladding: '#DCE4EC', stone: '#6E7784', dark: '#2E3440',
            trim: '#B8C4D0', glass: '#7CCBF0', glow: '#00E5FF', foliage: '#4E9A51'
        },
        obsidian_amber: {
            cladding: '#38404E', stone: '#4B5260', dark: '#1E232B',
            trim: '#D4A24C', glass: '#6AAED6', glow: '#FF9E2C', foliage: '#3B8C5A'
        },
        ceramic_emerald: {
            cladding: '#EFECE6', stone: '#7C858D', dark: '#364147',
            trim: '#9FB3BE', glass: '#82D9E8', glow: '#2EE59D', foliage: '#56A846'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tierSegments,
        hasFloodlights,
        stepW: 16.4 * S,
        stepD: 14.2 * S,
        stepH: 0.48 * S,
        plinthW: 15.0 * S,
        plinthD: 12.8 * S,
        plinthH: 1.56 * S,
        atriumW: 11.4 * S,
        atriumD: 9.4 * S,
        atriumH: 5.0 * S,
        tiersTotalH: 12.8 * spireRatio * S,
        tierBaseW: 9.6 * S,
        tierBaseD: 8.0 * S,
        crownH: 2.4 * S,
        crownW: 6.4 * S,
        crownD: 5.4 * S,
        spireH: 6.6 * spireRatio * S,
        rSpireBase: 0.56 * S,
        rSpireTop: 0.14 * S,
        rBeacon: 0.34 * S,
        wingW: 3.4 * S,
        wingD: 5.8 * S,
        wingH: (5.0 + 12.8 * spireRatio * 0.72) * S,
        wingX: 5.85 * S,
        wingZ: -0.65 * S
    });

    const matCladding = makeMat('mat_tc_cladding', 'primary_surface', {
        color: pal.cladding, roughness: 0.44, metalness: 0.14,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.35
    });
    const matStone = makeMat('mat_tc_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matDark = makeMat('mat_tc_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.86, metalness: 0.04
    });
    const matTrim = makeMat('mat_tc_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_tc_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.72, depthWrite: false,
        emissive: pal.glass, emissiveIntensity: nightMode ? 0.42 : 0.06,
        dayEmissive: pal.glass, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.glass, nightEmissiveIntensity: 0.42
    });
    const matFoliage = makeMat('mat_tc_foliage', 'organic_skin', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02
    });
    const matGlow = makeMat('mat_tc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tc_cladding) matByName.mat_tc_cladding.color.set(p.cladding);
        if (matByName.mat_tc_stone) matByName.mat_tc_stone.color.set(p.stone);
        if (matByName.mat_tc_dark) matByName.mat_tc_dark.color.set(p.dark);
        if (matByName.mat_tc_trim) matByName.mat_tc_trim.color.set(p.trim);
        if (matByName.mat_tc_foliage) matByName.mat_tc_foliage.color.set(p.foliage);
        if (matByName.mat_tc_glass) {
            matByName.mat_tc_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_tc_glass, p.glass, 0.06);
            setNightEmissive(matByName.mat_tc_glass, p.glass, 0.42);
        }
        if (matByName.mat_tc_glow) {
            matByName.mat_tc_glow.color.set(g);
            setDayEmissive(matByName.mat_tc_glow, g, 0.38);
            setNightEmissive(matByName.mat_tc_glow, g, 1.75);
        }
    });

    const smooth = roleProfile.smoothness || 2.35;

    // 1. Stepped Plaza Plinth (clear >= 20mm Z-fighting margin between tiers)
    const baseStep = markNamedPart(makeMesh('tc_plaza_step', makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.12 * S, 1, smooth), matStone));
    baseStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh('tc_plaza_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, 2, smooth), matDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stairSlab = makeMesh('tc_front_stair_deck', makeRoundedBox(5.2 * S, L.plinthH * 0.62, 1.5 * S, 0.08 * S, 1, smooth), matStone);
    stairSlab.position.set(0, L.plinthH * 0.31, L.plinthD * 0.5 + 0.45 * S);
    animGroup.add(stairSlab);

    // 2. Ground Atrium Pavilion & Recessed Entry Vestibule
    const atriumBaseY = L.plinthH - 0.04 * S;
    const atriumCore = markNamedPart(makeMesh('tc_atrium_core', makeRoundedBox(L.atriumW - 0.55 * S, L.atriumH, L.atriumD - 0.55 * S, 0.16 * S, 2, smooth), matGlass, false));
    atriumCore.position.set(0, atriumBaseY + L.atriumH * 0.5, 0);
    animGroup.add(atriumCore);

    const atriumInnerCore = makeMesh('tc_atrium_inner_hub', makeRoundedBox(L.atriumW * 0.58, L.atriumH - 0.18 * S, L.atriumD * 0.58, 0.14 * S, 1, smooth), matDark);
    atriumInnerCore.position.set(0, atriumBaseY + L.atriumH * 0.5, 0);
    animGroup.add(atriumInnerCore);

    const atriumRoof = markNamedPart(makeMesh('tc_atrium_slab_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.atriumW + 0.55 * S, 0.52 * S, L.atriumD + 0.55 * S, 0.12 * S, 2, smooth)), matCladding));
    atriumRoof.position.set(0, atriumBaseY + L.atriumH + 0.20 * S, 0);
    animGroup.add(atriumRoof);

    const atriumFasciaStrip = makeMesh('tc_atrium_glow_strip', makeRoundedBox(L.atriumW + 0.64 * S, 0.12 * S, L.atriumD + 0.64 * S, 0.03 * S, 1, smooth), matGlow, false);
    atriumFasciaStrip.position.set(0, atriumBaseY + L.atriumH + 0.22 * S, 0);
    animGroup.add(atriumFasciaStrip);

    // 4 Corner Structural Columns on Atrium
    const colGeo = makeRoundedBox(0.68 * S, L.atriumH + 0.12 * S, 0.68 * S, 0.10 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const col = makeMesh(`tc_atrium_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matCladding);
            col.position.set(sx * (L.atriumW * 0.47), atriumBaseY + L.atriumH * 0.5, sz * (L.atriumD * 0.47));
            animGroup.add(col);
        }
    }
    colGeo.dispose();

    // Recessed Entry Portal & Cantilevered Glass Canopy
    const entryPortal = markNamedPart(makeMesh('tc_entry_vestibule', makeRecessedPanel(3.8 * S, 3.1 * S, 0.90 * S, 0.34 * S, 0.56 * S, 0.06 * S), matDark));
    entryPortal.position.set(0, atriumBaseY + 1.55 * S, L.atriumD * 0.5 + 0.12 * S);
    animGroup.add(entryPortal);

    const entryCanopy = markNamedPart(makeMesh('tc_entry_canopy', makeRoundedBox(4.8 * S, 0.24 * S, 2.2 * S, 0.06 * S, 1, smooth), matTrim));
    entryCanopy.position.set(0, atriumBaseY + 3.45 * S, L.atriumD * 0.5 + 1.05 * S);
    animGroup.add(entryCanopy);

    for (const sx of [-1, 1]) {
        const strut = makeStrutBetween(
            `tc_canopy_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 1.9 * S, atriumBaseY + 4.65 * S, L.atriumD * 0.5 - 0.05 * S],
            [sx * 1.9 * S, atriumBaseY + 3.48 * S, L.atriumD * 0.5 + 1.85 * S],
            [0.08 * S, 0.08 * S],
            matTrim,
            { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(strut);
    }

    // 512px Tech Center Marquee Signage
    const matMarquee = makeCanvasDecal('mat_tc_marquee', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E27';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, h * 0.25, 16, h * 0.50);
        ctx2d.fillRect(w - 44, h * 0.25, 16, h * 0.50);
        ctx2d.fillStyle = '#F2F7FC';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TECH CENTER', w * 0.5, h * 0.52, w - 120);
    }, {
        width: 512, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    mountSurfaceDecal('tc_marquee_sign', atriumRoof, matMarquee, [4.2 * S, 0.92 * S], {
        face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.025 * S, parent: animGroup
    });

    // 3. Cantilevered Stacked Innovation Decks (tierSegments: 2..4)
    const tiersStartY = atriumBaseY + L.atriumH + 0.42 * S;
    const tierH = L.tiersTotalH / L.tierSegments;
    const mullionGeo = makeRoundedBox(0.24 * S, tierH - 0.32 * S, 0.30 * S, 0.04 * S, 1, smooth);

    let topTierW = L.tierBaseW;
    let topTierD = L.tierBaseD;
    let topTierOffsetX = 0;

    for (let ti = 0; ti < L.tierSegments; ti++) {
        const frac = ti / Math.max(1, L.tierSegments);
        const tw = L.tierBaseW * (1 - 0.22 * frac);
        const td = L.tierBaseD * (1 - 0.20 * frac);
        const ox = (ti % 2 === 0 ? -0.38 : 0.28) * S;
        const oz = (ti % 2 === 0 ? 0.18 : -0.14) * S;
        const tyBase = tiersStartY + ti * tierH;

        topTierW = tw;
        topTierD = td;
        topTierOffsetX = ox;

        const innerCore = makeMesh(`tc_tier_${ti + 1}_core`, makeRoundedBox(tw * 0.66, tierH - 0.16 * S, td * 0.66, 0.10 * S, 1, smooth), matDark);
        innerCore.position.set(ox, tyBase + tierH * 0.5, oz);
        animGroup.add(innerCore);

        const glassShell = markNamedPart(makeMesh(`tc_tier_${ti + 1}_glass`, makeRoundedBox(tw - 0.36 * S, tierH - 0.24 * S, td - 0.36 * S, 0.14 * S, 2, smooth), matGlass, false));
        glassShell.position.set(ox, tyBase + tierH * 0.5, oz);
        animGroup.add(glassShell);

        const deckSlab = markNamedPart(makeMesh(`tc_tier_${ti + 1}_deck_slab`, bakeConvexEdgeHighlight(makeRoundedBox(tw + 0.42 * S, 0.42 * S, td + 0.42 * S, 0.10 * S, 2, smooth)), matCladding));
        deckSlab.position.set(ox, tyBase + tierH - 0.18 * S, oz);
        animGroup.add(deckSlab);

        const deckAccent = makeMesh(`tc_tier_${ti + 1}_led_band`, makeRoundedBox(tw + 0.50 * S, 0.09 * S, td + 0.50 * S, 0.02 * S, 1, smooth), matGlow, false);
        deckAccent.position.set(ox, tyBase + tierH - 0.18 * S, oz);
        animGroup.add(deckAccent);

        // Front & Back Vertical Architectural Louver Mullions (Front + Back-3/4 Polish)
        for (const sz of [-1, 1]) {
            for (const mx of [-0.36, 0, 0.36]) {
                const fin = makeMesh(`tc_tier_${ti + 1}_fin_${sz > 0 ? 'f' : 'b'}_${mx < 0 ? 'r' : mx > 0 ? 'l' : 'c'}`, mullionGeo, matTrim);
                fin.position.set(ox + mx * tw, tyBase + tierH * 0.48, oz + sz * (td * 0.5 - 0.06 * S));
                animGroup.add(fin);
            }
        }
    }
    mullionGeo.dispose();

    // 4. Hero Asymmetry: Side Sky-Core Innovation Wing (+X)
    const wingBaseY = atriumBaseY;
    const wingShaft = markNamedPart(makeMesh('tc_skycore_wing', bakeConvexEdgeHighlight(makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.14 * S, 2, smooth, 0.92)), matStone));
    wingShaft.position.set(L.wingX, wingBaseY + L.wingH * 0.5, L.wingZ);
    animGroup.add(wingShaft);

    const wingCap = makeMesh('tc_skycore_cap', makeRoundedBox(L.wingW + 0.28 * S, 0.46 * S, L.wingD + 0.28 * S, 0.08 * S, 1, smooth), matTrim);
    wingCap.position.set(L.wingX, wingBaseY + L.wingH + 0.18 * S, L.wingZ);
    animGroup.add(wingCap);

    const wingGlow = makeMesh('tc_skycore_beacon_strip', makeRoundedBox(0.18 * S, L.wingH * 0.84, 0.22 * S, 0.04 * S, 1, smooth), matGlow, false);
    wingGlow.position.set(L.wingX + L.wingW * 0.5 + 0.02 * S, wingBaseY + L.wingH * 0.52, L.wingZ + L.wingD * 0.24);
    animGroup.add(wingGlow);

    const wingFinGeo = makeRoundedBox(0.24 * S, L.wingH * 0.86, 0.38 * S, 0.04 * S, 1, smooth);
    for (let fi = -1; fi <= 1; fi++) {
        const wFin = makeMesh(`tc_skycore_louver_${fi + 2}`, wingFinGeo, matCladding);
        wFin.position.set(L.wingX + L.wingW * 0.48, wingBaseY + L.wingH * 0.50, L.wingZ + fi * (L.wingD * 0.30));
        animGroup.add(wFin);
    }
    wingFinGeo.dispose();

    // Structural Sky-Bridges Linking Main Tower & Side Sky-Core Wing
    const bridgeY1 = tiersStartY + tierH * 0.85;
    const bridgeY2 = wingBaseY + L.wingH * 0.82;
    makeStrutBetween('tc_wing_brace_1', [L.tierBaseW * 0.36, bridgeY1, L.wingZ + 1.2 * S], [L.wingX - L.wingW * 0.40, bridgeY1 + 1.4 * S, L.wingZ + 1.2 * S], [0.18 * S, 0.18 * S], matTrim, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('tc_wing_brace_2', [L.tierBaseW * 0.32, bridgeY2 - 1.4 * S, L.wingZ - 1.2 * S], [L.wingX - L.wingW * 0.40, bridgeY2, L.wingZ - 1.2 * S], [0.18 * S, 0.18 * S], matTrim, { embed: 0.12 * S, radialSeg: 8, parent: animGroup });

    // 5. Crown Penthouse, Solar Canopy, Drone-Pad Decal & Spire Mast (Top-Down Polish)
    const roofY = tiersStartY + L.tiersTotalH;
    const penthouse = markNamedPart(makeMesh('tc_crown_penthouse', bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.14 * S, 2, smooth, 0.90)), matCladding));
    penthouse.position.set(topTierOffsetX - 0.35 * S, roofY + L.crownH * 0.5 - 0.04 * S, -0.20 * S);
    animGroup.add(penthouse);

    const crownLouver = makeMesh('tc_crown_louver_bay', makeRecessedPanel(L.crownW * 0.68, L.crownH * 0.56, 0.36 * S, 0.22 * S, 0.22 * S, 0.04 * S), matDark);
    crownLouver.position.set(penthouse.position.x, roofY + L.crownH * 0.52, penthouse.position.z + L.crownD * 0.5 + 0.04 * S);
    animGroup.add(crownLouver);

    const crownLouverBack = makeMesh('tc_crown_louver_back', makeRecessedPanel(L.crownW * 0.68, L.crownH * 0.56, 0.36 * S, 0.22 * S, 0.22 * S, 0.04 * S, { upAxis: '-z' }), matDark);
    crownLouverBack.position.set(penthouse.position.x, roofY + L.crownH * 0.52, penthouse.position.z - L.crownD * 0.5 - 0.04 * S);
    animGroup.add(crownLouverBack);

    // Rooftop Parapet Rails around Top Deck
    const railXGeo = makeRoundedBox(topTierW + 0.20 * S, 0.52 * S, 0.20 * S, 0.04 * S, 1, smooth);
    const railZGeo = makeRoundedBox(0.20 * S, 0.52 * S, topTierD - 0.24 * S, 0.04 * S, 1, smooth);
    for (const sz of [-1, 1]) {
        const rx = makeMesh(`tc_roof_parapet_${sz > 0 ? 'f' : 'b'}`, railXGeo, matTrim);
        rx.position.set(topTierOffsetX, roofY + 0.24 * S, sz * (topTierD * 0.5 + 0.06 * S));
        animGroup.add(rx);
    }
    for (const sx of [-1, 1]) {
        const rz = makeMesh(`tc_roof_parapet_${sx > 0 ? 'l' : 'r'}`, railZGeo, matTrim);
        rz.position.set(topTierOffsetX + sx * (topTierW * 0.5 + 0.06 * S), roofY + 0.24 * S, 0);
        animGroup.add(rz);
    }
    railXGeo.dispose(); railZGeo.dispose();

    // Rooftop Solar Photovoltaic Panels (angled cleanly on crown roof)
    const crownTopY = roofY + L.crownH - 0.04 * S;
    const solarGeo = makeRoundedBox(2.0 * S, 0.12 * S, 1.45 * S, 0.03 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        const panel = makeMesh(`tc_solar_array_${sx > 0 ? 'l' : 'r'}`, solarGeo, matDark);
        panel.position.set(penthouse.position.x + sx * 1.45 * S, crownTopY + 0.26 * S, penthouse.position.z + 0.95 * S);
        panel.rotation.x = 0.24;
        animGroup.add(panel);
    }
    solarGeo.dispose();

    // Circular Rooftop Drone / Helipad Decal on Side Sky-Core Roof
    const matDronePad = makeCanvasDecal('mat_tc_drone_pad', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252C36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2F7FC';
        ctx2d.font = 'bold 180px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('H', w * 0.5, h * 0.53, w * 0.55);
    }, {
        size: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('tc_rooftop_drone_pad', wingCap, matDronePad, [2.6 * S, 2.6 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.025 * S, parent: animGroup
    });

    // Tapered Spire Mast + Helical Data Ribbon + Aviation Beacon
    const spireX = penthouse.position.x - 0.65 * S;
    const spireZ = penthouse.position.z - 0.85 * S;
    const spireCollar = makeMesh('tc_spire_collar', makeRoundedBox(1.85 * S, 0.65 * S, 1.85 * S, 0.12 * S, 1, smooth), matTrim);
    spireCollar.position.set(spireX, crownTopY + 0.28 * S, spireZ);
    animGroup.add(spireCollar);

    const spireBaseY = crownTopY + 0.50 * S;
    const spireProfile = [
        [0, 0],
        [L.rSpireBase, 0],
        [L.rSpireBase * 0.76, L.spireH * 0.35],
        [L.rSpireBase * 0.42, L.spireH * 0.72],
        [L.rSpireTop, L.spireH],
        [0, L.spireH]
    ];
    const spireMast = markNamedPart(makeMesh('tc_comm_spire_mast', makeLatheProfile(spireProfile, 12), matTrim));
    spireMast.position.set(spireX, spireBaseY, spireZ);
    animGroup.add(spireMast);

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.rSpireBase * (1 - 0.72 * t) + 0.12 * S),
        spireBaseY + 0.45 * S,
        spireBaseY + L.spireH * 0.82,
        { turns: 1.75, samples: 28, thickness: 0.08 * S, width: 0.24 * S, embed: 0.02 * S }
    );
    const spireRibbon = markNamedPart(makeMesh('tc_spire_data_ribbon', ribbonGeo, matGlow, false));
    spireRibbon.position.set(spireX, 0, spireZ);
    animGroup.add(spireRibbon);
    ribbonGeo.dispose();

    const spireFinGeo = makeRoundedBox(0.16 * S, 2.2 * S, 0.85 * S, 0.04 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        const sFin = makeMesh(`tc_spire_fin_${sx > 0 ? 'l' : 'r'}`, spireFinGeo, matCladding);
        sFin.position.set(spireX + sx * 0.68 * S, spireBaseY + 1.05 * S, spireZ);
        animGroup.add(sFin);
    }
    spireFinGeo.dispose();

    const beacon = markNamedPart(makeMesh('tc_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(spireX, spireBaseY + L.spireH + L.rBeacon * 0.65, spireZ);
    animGroup.add(beacon);

    // 6. Plaza Landscaping Planters (always present, seated via placeOnPlinth)
    const planterGeo = makeRoundedBox(1.85 * S, 0.72 * S, 1.35 * S, 0.10 * S, 1, smooth);
    const shrubGeo = makeSmoothBlob(0.58 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.25, scaleY: 0.82, scaleZ: 0.95, seed: 17 });
    for (const sx of [-1, 1]) {
        const planter = makeMesh(`tc_plaza_planter_${sx > 0 ? 'l' : 'r'}`, planterGeo, matStone);
        placeOnPlinth(planter, plinth, { xRatio: sx * 0.66, zRatio: 0.82, margin: 0.35 * S, embed: 0.04 * S });
        animGroup.add(planter);
        const shrub = makeMesh(`tc_plaza_shrub_${sx > 0 ? 'l' : 'r'}`, shrubGeo, matFoliage);
        shrub.position.set(planter.position.x, planter.position.y + 0.56 * S, planter.position.z);
        animGroup.add(shrub);
    }
    planterGeo.dispose(); shrubGeo.dispose();

    // 7. Optional Floodlights & Rooftop Satellite Comm Array (hasFloodlights)
    if (L.hasFloodlights) {
        const bollardGeo = makeRoundedBox(0.52 * S, 0.92 * S, 0.52 * S, 0.08 * S, 1, smooth);
        const lensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const [fx, fz] of [[-0.86, 0.84], [0.86, 0.84], [-0.86, -0.84], [0.86, -0.84]]) {
            const post = makeMesh(`tc_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, bollardGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.30 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`tc_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.54 * S, post.position.z);
            animGroup.add(lens);
        }
        bollardGeo.dispose(); lensGeo.dispose();

        const dishProfile = [[0, 0], [0.16 * S, 0], [0.18 * S, 0.25 * S], [0.78 * S, 0.58 * S], [0.68 * S, 0.64 * S], [0, 0.32 * S]];
        const dishGeo = makeLatheProfile(dishProfile, 12);
        const dish = markNamedPart(makeMesh('tc_roof_comm_dish', dishGeo, matCladding));
        dish.position.set(penthouse.position.x + 1.85 * S, crownTopY + 0.22 * S, penthouse.position.z - 1.05 * S);
        dish.rotation.x = 0.42;
        dish.rotation.z = -0.28;
        animGroup.add(dish);
        dishGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.atriumD * 0.5 + 1.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [spireX, spireBaseY + L.spireH + L.rBeacon * 1.6, spireZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('wall_mount', animGroup, [0, atriumBaseY + 3.6 * S, L.atriumD * 0.5 + 0.32 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([atriumCore, penthouse, spireMast], { name: 'col_tech_center_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_tech_center_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tech_center_wing', type: 'box', parentNode: animGroup,
        center: [L.wingX, wingBaseY + L.wingH * 0.5, L.wingZ],
        halfExtents: [L.wingW * 0.5, L.wingH * 0.5, L.wingD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}