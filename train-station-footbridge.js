// Asset: train_station_footbridge | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m railway pedestrian overpass with steel Warren trusses, safety glazing, tactile deck & arched station canopy.
// Rig: static_diorama | Pivot: bottom-center | Align: locked (6.0m gridSnap)

export const meta = {
    id: 'train_station_footbridge',
    name: 'Train Station Footbridge',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'pedestrian_overpass', 'tiling_surface'],
    sceneTags: ['railway', 'train_station', 'footbridge', 'overpass', 'pedestrian', 'truss', 'metro', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_heritage', options: ['metro_heritage', 'shinkansen_silver', 'victorian_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trussHeight: { type: 'number', group: 'proportion', default: 2.45, min: 2.10, max: 2.85, step: 0.15 },
        bayCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCanopyRoof: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Metro Covered Overpass',
            values: { colorway: 'metro_heritage', accentColor: '', trussHeight: 2.45, bayCount: 3, hasCanopyRoof: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Steel Footbridge',
            values: { colorway: 'metro_heritage', accentColor: '', trussHeight: 2.10, bayCount: 2, hasCanopyRoof: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Shinkansen Skyway',
            values: { colorway: 'shinkansen_silver', accentColor: '', trussHeight: 2.85, bayCount: 4, hasCanopyRoof: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Commuter Skywalk',
            values: { colorway: 'shinkansen_silver', accentColor: '#00E5FF', trussHeight: 2.55, bayCount: 3, hasCanopyRoof: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Heritage Open Truss',
            values: { colorway: 'victorian_iron', accentColor: '#FFAA3B', trussHeight: 2.40, bayCount: 4, hasCanopyRoof: false, nightMode: false }
        }
    },
    relatedAssets: ['railway_footbridge_stair_tower', 'station_platform_canopy_6m', 'commuter_rail_track_6m', 'automated_ticket_gate_bank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_heritage', 'shinkansen_silver', 'victorian_iron'], 'metro_heritage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trussHeight = clamp(options.trussHeight, 2.10, 2.85, 2.45);
    const bayCount = clampInt(options.bayCount, 2, 4, 3);
    const hasCanopyRoof = options.hasCanopyRoof !== undefined ? Boolean(options.hasCanopyRoof) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trussHeight, bayCount, hasCanopyRoof, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        metro_heritage: {
            steel: '#4B5868',
            steelDark: '#323A45',
            roof: '#5A6778',
            deck: '#7B828D',
            curb: '#959CA6',
            tactile: '#E8B931',
            handrail: '#C2CCD6',
            glass: '#8FD3F4',
            signBg: '#1D3557',
            glow: '#FF9E2C'
        },
        shinkansen_silver: {
            steel: '#B2BECB',
            steelDark: '#3A434F',
            roof: '#CDD6E0',
            deck: '#6E7580',
            curb: '#8C94A0',
            tactile: '#2F80ED',
            handrail: '#D7E0E8',
            glass: '#9CE0FF',
            signBg: '#12263A',
            glow: '#00E5FF'
        },
        victorian_iron: {
            steel: '#2E5244',
            steelDark: '#262C33',
            roof: '#3C5F50',
            deck: '#7A6855',
            curb: '#696E75',
            tactile: '#D4A24C',
            handrail: '#C9A86A',
            glass: '#A8D0DF',
            signBg: '#1F3A32',
            glow: '#FFAA3B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_heritage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        walkW: 2.84,
        curbW: 0.28,
        girderH: 0.28,
        deckH: 0.14,
        walkY: 0.42,
        curbH: 0.14,
        curbTopY: 0.56,
        trussX: 1.56,
        trussH: trussHeight,
        topChordY: 0.56 + trussHeight,
        roofPeakY: 0.56 + trussHeight + 0.44,
        roofOverhangX: 0.26,
        postSpanZ: 5.72,
        bayCount,
        hasCanopyRoof
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.5);
    const matDeck = makeMat('mat_bridge_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matCurb = makeMat('mat_bridge_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matSteel = makeMat('mat_bridge_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, microTexture: true, microKind: 'panel_lines'
    });
    const matSteelDark = makeMat('mat_bridge_iron', 'secondary_trim', {
        color: pal.steelDark, roughness: 0.50, metalness: 0.50, hdrMetalness: 0.82
    });
    const matRoof = makeMat('mat_bridge_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.48, metalness: 0.42, hdrMetalness: 0.74, microTexture: true, microKind: 'panel_lines'
    });
    const matTactile = makeMat('mat_bridge_tactile', 'cloth_accent', {
        color: pal.tactile, roughness: 0.64, metalness: 0.04
    });
    const matHandrail = makeMat('mat_bridge_handrail', 'metal_hardware', {
        color: pal.handrail, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_station_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.tactile;
        ctx.fillRect(0, 0, w, Math.round(h * 0.16));
        ctx.fillRect(0, h - Math.round(h * 0.10), w, Math.round(h * 0.10));

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PLATFORMS 1-4', 34, Math.round(h * 0.52), w - 165);

        ctx.fillStyle = pal.tactile;
        ctx.beginPath();
        ctx.roundRect(w - 118, Math.round(h * 0.28), 88, Math.round(h * 0.48), 10);
        ctx.fill();
        ctx.fillStyle = '#141B24';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('1-4', w - 74, Math.round(h * 0.53), 78);
    }, {
        width: 512, height: 192, roughness: 0.26, metalness: 0.06, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matIntercomDecal = makeCanvasDecal('mat_intercom_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E2733';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E8B931';
        ctx.fillRect(14, 14, w - 28, 42);
        ctx.fillStyle = '#141920';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HELP POINT', w * 0.5, 36, w - 36);
        ctx.fillStyle = '#3B4654';
        for (let r = 0; r < 5; r++) {
            ctx.fillRect(34, 78 + r * 14, w - 68, 6);
        }
        ctx.fillStyle = '#E03E3E';
        ctx.beginPath();
        ctx.arc(w * 0.5, 192, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('SOS', w * 0.5, 193, 44);
    }, {
        width: 256, height: 256, roughness: 0.34, metalness: 0.12, transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_heritage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_deck) matByName.mat_bridge_deck.color.set(p.deck);
        if (matByName.mat_bridge_curb) matByName.mat_bridge_curb.color.set(p.curb);
        if (matByName.mat_bridge_steel) matByName.mat_bridge_steel.color.set(p.steel);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.steelDark);
        if (matByName.mat_bridge_roof) matByName.mat_bridge_roof.color.set(p.roof);
        if (matByName.mat_bridge_tactile) matByName.mat_bridge_tactile.color.set(p.tactile);
        if (matByName.mat_bridge_handrail) matByName.mat_bridge_handrail.color.set(p.handrail);
        if (matByName.mat_bridge_glass) matByName.mat_bridge_glass.color.set(p.glass);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.22);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.55);
        }
        if (matByName.mat_station_sign_decal) {
            setDayEmissive(matByName.mat_station_sign_decal, '#FFFFFF', 0.08);
            setNightEmissive(matByName.mat_station_sign_decal, '#FFFFFF', 0.95);
        }
    });

    // 1. Primary Structural Deck & Under-Deck Steel Box Girders (y = 0 .. walkY)
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.girderH, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const girderFlangeGeo = makeRoundedBox(0.32, 0.045, L.snap, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * (L.walkW * 0.5 + 0.04);
        const girder = markNamedPart(makeMesh(`under_girder_${tag}`, girderGeo, matSteelDark));
        girder.position.set(gx, L.girderH * 0.5, 0);
        animGroup.add(girder);

        const botFlange = makeMesh(`under_girder_flange_${tag}`, girderFlangeGeo, matSteel);
        botFlange.position.set(gx, 0.0225, 0);
        animGroup.add(botFlange);
    }
    girderGeo.dispose();
    girderFlangeGeo.dispose();

    const deckSlab = markNamedPart(makeMesh(
        'footbridge_walkway_deck',
        makeRoundedBox(L.walkW, L.deckH, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matDeck
    ));
    deckSlab.position.set(0, L.girderH + L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    // Transverse under-deck cross-beams aligned with bay posts
    const postZs = [];
    for (let i = 0; i <= L.bayCount; i++) {
        postZs.push(-L.postSpanZ * 0.5 + (i * L.postSpanZ) / L.bayCount);
    }
    const crossBeamGeo = makeRoundedBox(L.walkW - 0.16, 0.20, 0.14, 0.012, 1, smooth);
    for (let i = 0; i < postZs.length; i++) {
        const cb = makeMesh(`under_cross_beam_${i + 1}`, crossBeamGeo, matSteelDark);
        cb.position.set(0, L.girderH - 0.10, postZs[i]);
        animGroup.add(cb);
    }
    crossBeamGeo.dispose();

    // Raised tactile safety strips (>= 0.014m) & recessed expansion drain grates
    const tactileGeo = makeRoundedBox(0.16, 0.016, L.snap, 0.004, { segments: 1, smoothness: smooth, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strip = markNamedPart(makeMesh(`tactile_strip_${tag}`, tactileGeo, matTactile));
        strip.position.set(sgn * (L.walkW * 0.5 - 0.20), L.walkY + 0.008, 0);
        animGroup.add(strip);
    }
    tactileGeo.dispose();

    const centerDashGeo = makeRoundedBox(0.08, 0.014, 0.62, 0.003, 1, smooth);
    for (let i = 0; i < 4; i++) {
        const dz = -2.25 + i * 1.50;
        const dash = makeMesh(`walkway_center_marker_${i + 1}`, centerDashGeo, matCurb);
        dash.position.set(0, L.walkY + 0.007, dz);
        animGroup.add(dash);
    }
    centerDashGeo.dispose();

    const drainGeo = makeRecessedPanel(1.80, 0.05, 0.24, 0.035, 0.032, 0.006, { upAxis: '+y' });
    for (const [idx, dz] of [-2.68, 2.68].entries()) {
        const drain = markNamedPart(makeMesh(`deck_expansion_drain_${idx + 1}`, drainGeo, matSteelDark));
        drain.position.set(0, L.walkY - 0.016, dz);
        animGroup.add(drain);
    }
    drainGeo.dispose();

    // 2. Side Curbs, Steel Warren Trusses, Safety Glazing & Dual Handrails
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.deckH + L.curbH, L.snap, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const chordGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.14, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.trussH + 0.04, 0.13, 0.014, 1, smooth));
    const basePlateGeo = makeRoundedBox(0.20, 0.04, 0.20, 0.008, 1, smooth);
    const rivetGeo = makeRoundedBox(0.032, 0.032, 0.032, 0.008, 1, 2.6);
    const handrailGeo = makeRoundedBox(0.046, 0.046, L.snap, 0.016, { segments: 1, smoothness: 2.8, flatAxes: ['z'] });
    const bayLen = L.postSpanZ / L.bayCount;
    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.42, bayLen - 0.14, 0.010, 1, smooth));
    const glassH = L.trussH - 0.62;
    const glassGeo = makeRoundedBox(0.024, glassH, bayLen - 0.18, 0.006, 1, smooth);
    const mullionGeo = makeRoundedBox(0.048, glassH + 0.06, 0.042, 0.008, 1, smooth);
    const guideGlowGeo = makeRoundedBox(0.026, 0.028, bayLen - 0.36, 0.006, 1, smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.walkW * 0.5 + L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matCurb));
        curb.position.set(curbX, L.girderH + (L.deckH + L.curbH) * 0.5, 0);
        animGroup.add(curb);

        const tx = sgn * L.trussX;
        const botChord = markNamedPart(makeMesh(`truss_bottom_chord_${tag}`, chordGeo, matSteel));
        botChord.position.set(tx, L.curbTopY + 0.06, 0);
        animGroup.add(botChord);

        const topChord = markNamedPart(makeMesh(`truss_top_chord_${tag}`, chordGeo, matSteel));
        topChord.position.set(tx, L.topChordY, 0);
        animGroup.add(topChord);

        // Stanchion posts + baseplates + exterior chunky rivets
        for (let i = 0; i < postZs.length; i++) {
            const pz = postZs[i];
            const post = makeMesh(`truss_post_${tag}_${i + 1}`, postGeo, matSteel);
            post.position.set(tx, L.curbTopY + L.trussH * 0.5, pz);
            animGroup.add(post);

            const bp = makeMesh(`truss_baseplate_${tag}_${i + 1}`, basePlateGeo, matSteelDark);
            bp.position.set(tx, L.curbTopY + 0.015, pz);
            animGroup.add(bp);

            const rv = makeMesh(`truss_rivet_top_${tag}_${i + 1}`, rivetGeo, matHandrail);
            rv.position.set(tx + sgn * 0.072, L.topChordY, pz);
            animGroup.add(rv);

            // Handrail brackets anchored into stanchion posts
            for (const [hIdx, hy] of [L.walkY + 0.92, L.walkY + 0.66].entries()) {
                makeStrutBetween(
                    `handrail_bracket_${tag}_${i + 1}_${hIdx + 1}`,
                    [tx - sgn * 0.04, hy, pz],
                    [tx - sgn * 0.15, hy, pz],
                    0.018,
                    matSteelDark,
                    { embed: 0.02, radialSeg: 6, parent: animGroup }
                );
            }
        }

        // Dual interior brushed-steel handrails
        const hrUpper = markNamedPart(makeMesh(`handrail_upper_${tag}`, handrailGeo, matHandrail));
        hrUpper.position.set(tx - sgn * 0.16, L.walkY + 0.92, 0);
        animGroup.add(hrUpper);

        const hrLower = makeMesh(`handrail_lower_${tag}`, handrailGeo, matHandrail);
        hrLower.position.set(tx - sgn * 0.16, L.walkY + 0.66, 0);
        animGroup.add(hrLower);

        // Per-bay Warren diagonal truss struts, kick panels, safety glass & step-edge LED strips
        for (let b = 0; b < L.bayCount; b++) {
            const zA = postZs[b];
            const zB = postZs[b + 1];
            const zMid = (zA + zB) * 0.5;
            const riseUp = (b % 2 === 0);
            const yStart = riseUp ? L.curbTopY + 0.10 : L.topChordY - 0.04;
            const yEnd = riseUp ? L.topChordY - 0.04 : L.curbTopY + 0.10;

            makeStrutBetween(
                `truss_diag_${tag}_${b + 1}`,
                [tx + sgn * 0.015, yStart, zA],
                [tx + sgn * 0.015, yEnd, zB],
                0.042,
                matSteelDark,
                { embed: 0.03, radialSeg: 6, parent: animGroup }
            );

            const kick = makeMesh(`truss_kick_panel_${tag}_${b + 1}`, kickGeo, matSteel);
            kick.position.set(tx - sgn * 0.02, L.curbTopY + 0.32, zMid);
            animGroup.add(kick);

            const glass = makeMesh(`truss_safety_glass_${tag}_${b + 1}`, glassGeo, matGlass, false);
            glass.position.set(tx - sgn * 0.02, L.curbTopY + 0.52 + glassH * 0.5, zMid);
            animGroup.add(glass);

            const mullion = makeMesh(`truss_glass_mullion_${tag}_${b + 1}`, mullionGeo, matSteelDark);
            mullion.position.set(tx - sgn * 0.02, L.curbTopY + 0.52 + glassH * 0.5, zMid);
            animGroup.add(mullion);

            const glowStrip = makeMesh(`curb_guide_led_${tag}_${b + 1}`, guideGlowGeo, matGlow, false);
            glowStrip.position.set(curbX - sgn * (L.curbW * 0.5 - 0.008), L.walkY + 0.065, zMid);
            animGroup.add(glowStrip);
        }
    }
    curbGeo.dispose();
    chordGeo.dispose();
    postGeo.dispose();
    basePlateGeo.dispose();
    rivetGeo.dispose();
    handrailGeo.dispose();
    kickGeo.dispose();
    glassGeo.dispose();
    mullionGeo.dispose();
    guideGlowGeo.dispose();

    // 3. Canopy Roof System OR Open-Air Portal Tie-Beams
    if (L.hasCanopyRoof) {
        const halfSpan = L.trussX + L.roofOverhangX;
        const archPts = [
            [-L.trussX - 0.06, 0.0],
            [-L.trussX * 0.55, 0.28],
            [0, 0.40],
            [L.trussX * 0.55, 0.28],
            [L.trussX + 0.06, 0.0],
            [L.trussX + 0.06, -0.10],
            [L.trussX * 0.55, 0.16],
            [0, 0.27],
            [-L.trussX * 0.55, 0.16],
            [-L.trussX - 0.06, -0.10]
        ];
        const rafterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.10, 0.012, { axis: 'z', bevelSegments: 2 }));
        for (let i = 0; i < postZs.length; i++) {
            const rafter = makeMesh(`canopy_arch_rafter_${i + 1}`, rafterGeo, matSteelDark);
            rafter.position.set(0, L.topChordY + 0.04, postZs[i]);
            animGroup.add(rafter);
        }
        rafterGeo.dispose();

        // Twin pitched corrugated roof wings + central skylight cap (stepped vertically for zero coplanar Z-fighting)
        const wingW = halfSpan - 0.24;
        const wingAngle = 0.21;
        const roofWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(wingW, 0.075, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
        const eaveTrimGeo = makeRoundedBox(0.08, 0.12, L.snap, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['z'] });
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wing = markNamedPart(makeMesh(`canopy_roof_wing_${tag}`, roofWingGeo, matRoof));
            wing.position.set(sgn * (0.28 + wingW * 0.48), L.topChordY + 0.28, 0);
            wing.rotation.z = -sgn * wingAngle;
            animGroup.add(wing);

            const eave = makeMesh(`canopy_eave_fascia_${tag}`, eaveTrimGeo, matSteel);
            eave.position.set(sgn * (halfSpan + 0.02), L.topChordY + 0.09, 0);
            animGroup.add(eave);
        }
        roofWingGeo.dispose();
        eaveTrimGeo.dispose();

        // Central skylight ridge frame & translucent glass top (great top-down readability)
        const ridgeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.66, 0.08, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
        const ridgeFrame = markNamedPart(makeMesh('canopy_skylight_frame', ridgeFrameGeo, matSteelDark));
        ridgeFrame.position.set(0, L.roofPeakY + 0.01, 0);
        animGroup.add(ridgeFrame);
        ridgeFrameGeo.dispose();

        const skylightGlass = makeMesh(
            'canopy_skylight_glass',
            makeRoundedBox(0.46, 0.045, L.snap - 0.04, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
            matGlass,
            false
        );
        skylightGlass.position.set(0, L.roofPeakY + 0.048, 0);
        animGroup.add(skylightGlass);

        // Overhead linear station light fixtures (localized emissive trough)
        const lampHousingGeo = makeRoundedBox(0.24, 0.06, 1.05, 0.012, 1, smooth);
        const lampBarGeo = makeRoundedBox(0.14, 0.026, 0.92, 0.006, 1, smooth);
        for (let b = 0; b < L.bayCount; b++) {
            const zMid = (postZs[b] + postZs[b + 1]) * 0.5;
            const lh = makeMesh(`ceiling_lamp_housing_${b + 1}`, lampHousingGeo, matSteelDark);
            lh.position.set(0, L.topChordY + 0.30, zMid);
            animGroup.add(lh);

            const lb = makeMesh(`ceiling_lamp_glow_${b + 1}`, lampBarGeo, matGlow, false);
            lb.position.set(0, L.topChordY + 0.265, zMid);
            animGroup.add(lb);
        }
        lampHousingGeo.dispose();
        lampBarGeo.dispose();

        // Hero Suspended Platform Wayfinding Signboard (double-sided 512px decal)
        const signZ = 0.55;
        const signY = L.topChordY - 0.24;
        const signBox = markNamedPart(makeMesh(
            'overhead_wayfinding_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(1.48, 0.44, 0.12, 0.018, 1, smooth)),
            matSteelDark
        ));
        signBox.position.set(0, signY, signZ);
        animGroup.add(signBox);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `sign_hanger_rod_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.54, signY + 0.18, signZ],
                [sgn * 0.54, L.topChordY + 0.32, signZ],
                0.018,
                matHandrail,
                { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
        }
        mountSurfaceDecal('sign_decal_front', signBox, matSignDecal, [1.34, 0.36], { face: '+z', surfaceOffset: 0.005 });
        mountSurfaceDecal('sign_decal_back', signBox, matSignDecal, [1.34, 0.36], { face: '-z', surfaceOffset: 0.005 });
    } else {
        // Open-air overhead portal cross-bracing & post-top station lanterns
        const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trussX * 2 + 0.14, 0.14, 0.14, 0.014, 1, smooth));
        const lanternCapGeo = makeRoundedBox(0.20, 0.06, 0.20, 0.010, 1, smooth);
        const lanternGlowGeo = makeRoundedBox(0.13, 0.16, 0.13, 0.016, 1, smooth);
        for (const [idx, pz] of [postZs[0], postZs[postZs.length - 1]].entries()) {
            const tb = markNamedPart(makeMesh(`portal_tie_beam_${idx + 1}`, tieBeamGeo, matSteel));
            tb.position.set(0, L.topChordY + 0.02, pz);
            animGroup.add(tb);

            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                makeStrutBetween(
                    `portal_gusset_${tag}_${idx + 1}`,
                    [sgn * (L.trussX - 0.04), L.topChordY - 0.44, pz],
                    [sgn * (L.trussX - 0.48), L.topChordY + 0.01, pz],
                    0.036,
                    matSteelDark,
                    { embed: 0.03, radialSeg: 6, parent: animGroup }
                );

                const lg = makeMesh(`post_lantern_glow_${tag}_${idx + 1}`, lanternGlowGeo, matGlow, false);
                lg.position.set(sgn * L.trussX, L.topChordY + 0.15, pz);
                animGroup.add(lg);

                const lc = makeMesh(`post_lantern_cap_${tag}_${idx + 1}`, lanternCapGeo, matSteelDark);
                lc.position.set(sgn * L.trussX, L.topChordY + 0.25, pz);
                animGroup.add(lc);
            }
        }
        tieBeamGeo.dispose();
        lanternCapGeo.dispose();
        lanternGlowGeo.dispose();
    }

    // 4. Asymmetric Station Storytelling Props (Help Point on +X, Recycling Bin on -X)
    const helpBox = markNamedPart(makeMesh(
        'station_help_point',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.56, 0.34, 0.016, 1, smooth)),
        matSteel
    ));
    helpBox.position.set(L.trussX - 0.11, L.walkY + 1.18, -0.82);
    animGroup.add(helpBox);
    mountSurfaceDecal('help_point_face', helpBox, matIntercomDecal, [0.28, 0.44], { face: '-x', surfaceOffset: 0.005 });

    const helpBeacon = makeMesh('help_point_beacon', makeRoundedBox(0.08, 0.08, 0.08, 0.018, 1, 2.6), matGlow, false);
    helpBeacon.position.set(L.trussX - 0.11, L.walkY + 1.49, -0.82);
    animGroup.add(helpBeacon);

    const binBody = markNamedPart(makeMesh(
        'station_waste_bin',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.64, 0.44, 0.022, 1, smooth)),
        matSteelDark
    ));
    binBody.position.set(-(L.walkW * 0.5 - 0.22), L.walkY + 0.30, 1.18);
    animGroup.add(binBody);

    const binHood = makeMesh(
        'station_waste_bin_hood',
        makeRoundedBox(0.34, 0.16, 0.46, 0.024, 1, smooth),
        matTactile
    );
    binHood.position.set(-(L.walkW * 0.5 - 0.22), L.walkY + 0.66, 1.18);
    animGroup.add(binHood);

    // 5. Standard Modular Sockets & Walkable Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.walkY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.walkY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.walkY * 0.5, 0],
        halfExtents: [L.walkW * 0.5 + L.curbW, L.walkY * 0.5, L.snap * 0.5],
        layer: 'architecture'
    });
    for (const sgn of [-1, 1]) {
        addCollider({
            name: `col_bridge_truss_${sgn > 0 ? 'l' : 'r'}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * L.trussX, L.curbTopY + L.trussH * 0.5, 0],
            halfExtents: [0.14, L.trussH * 0.5, L.snap * 0.5],
            layer: 'architecture'
        });
    }
    if (L.hasCanopyRoof) {
        addCollider({
            name: 'col_bridge_canopy',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.topChordY + 0.26, 0],
            halfExtents: [L.trussX + L.roofOverhangX, 0.26, L.snap * 0.5],
            layer: 'architecture'
        });
    }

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