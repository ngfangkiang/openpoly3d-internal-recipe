// Asset: cantilevered_cyberpunk_monorail_overpass | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Cantilevered Cyberpunk Monorail Overpass — 6.0m modular elevated straddle-beam transit span
// Asymmetric reinforced pylon, tension struts, maglev stators, catwalk, acoustic glass & holo gantry

export const meta = {
    id: 'cantilevered_cyberpunk_monorail_overpass',
    name: 'Cantilevered Cyberpunk Monorail Overpass',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'elevated_monorail', 'cantilever_overpass'],
    sceneTags: ['cyberpunk', 'monorail', 'overpass', 'cantilever', 'railway', 'metro', 'neon', 'sci-fi', 'bridge', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_tokyo_cyan', options: ['neo_tokyo_cyan', 'shinjuku_amber', 'corpo_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        overpassHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 4.0, step: 0.2 },
        ribCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasHoloGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Neo-Tokyo Cyan Span',
            values: { colorway: 'neo_tokyo_cyan', accentColor: '', overpassHeight: 3.2, ribCount: 4, hasHoloGantry: true, nightMode: false }
        },
        compact_min: {
            label: 'Low-Clearance Express',
            values: { colorway: 'corpo_obsidian', accentColor: '', overpassHeight: 2.6, ribCount: 3, hasHoloGantry: false, nightMode: false }
        },
        grand_max: {
            label: 'High-Altitude Heavy Span',
            values: { colorway: 'shinjuku_amber', accentColor: '', overpassHeight: 4.0, ribCount: 6, hasHoloGantry: true, nightMode: false }
        },
        night_or_state: {
            label: 'Midnight Maglev Rush',
            values: { colorway: 'neo_tokyo_cyan', accentColor: '#00E5FF', overpassHeight: 3.4, ribCount: 5, hasHoloGantry: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Amber Viaduct',
            values: { colorway: 'shinjuku_amber', accentColor: '#FF3B6B', overpassHeight: 3.0, ribCount: 4, hasHoloGantry: false, nightMode: false }
        }
    },
    relatedAssets: [
        'cyberpunk_maglev_commuter_pod',
        'cyberpunk_monorail_station_platform',
        'cyberpunk_neon_street_viaduct',
        'cyberpunk_transit_signal_pylon'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_tokyo_cyan', 'shinjuku_amber', 'corpo_obsidian'], 'neo_tokyo_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const overpassHeight = clamp(options.overpassHeight, 2.6, 4.0, 3.2);
    const ribCount = clampInt(options.ribCount, 3, 6, 4);
    const hasHoloGantry = options.hasHoloGantry !== undefined ? Boolean(options.hasHoloGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, overpassHeight, ribCount, hasHoloGantry, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'road_track_bridge',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        neo_tokyo_cyan: {
            concrete: '#454C59',
            armor: '#262C36',
            steel: '#B2C0CE',
            copper: '#C98A4B',
            stripe: '#E8B838',
            glass: '#6ED4F5',
            glow: '#00E5FF',
            secGlow: '#FF3B6B'
        },
        shinjuku_amber: {
            concrete: '#524D4A',
            armor: '#2A282B',
            steel: '#B8BDC4',
            copper: '#D49A4A',
            stripe: '#F29F3D',
            glass: '#F5C478',
            glow: '#FF9E2C',
            secGlow: '#00E5FF'
        },
        corpo_obsidian: {
            concrete: '#343942',
            armor: '#1B1F27',
            steel: '#9AA7B8',
            copper: '#A87C4F',
            stripe: '#D8DEE8',
            glass: '#7EB5E8',
            glow: '#FF3B6B',
            secGlow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_tokyo_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckBotY = overpassHeight;
    const girderH = 0.56;
    const girderTopY = deckBotY + girderH;
    const trackH = 0.36;
    const railTopY = girderTopY + trackH + 0.05;

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        overpassH: overpassHeight,
        pylonX: -1.58,
        pylonW: 0.78,
        pylonD: 0.92,
        plinthH: 0.36,
        deckBotY,
        girderW: 1.54,
        girderH,
        girderTopY,
        trackW: 0.68,
        trackH,
        railTopY,
        catwalkX: -1.24,
        catwalkW: 0.78,
        catwalkH: 0.14,
        barrierX: 1.18,
        barrierH: 0.88,
        gantryTopY: railTopY + 2.38,
        ribCount,
        hasHoloGantry
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matConcrete = makeMat('mat_overpass_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matArmor = makeMat('mat_overpass_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.48,
        metalness: 0.38,
        hdrMetalness: 0.76,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matSteel = makeMat('mat_monorail_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        microTexture: true,
        microKind: 'metal'
    });
    const matCopper = makeMat('mat_maglev_copper', 'secondary_trim', {
        color: pal.copper,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matStripe = makeMat('mat_hazard_stripe', 'cloth_accent', {
        color: pal.stripe,
        roughness: 0.62,
        metalness: 0.04
    });
    const matGlass = makeMat('mat_acoustic_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_neon_guide', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    const matSecGlow = makeMat('mat_beacon_accent', 'emissive_core', {
        color: pal.secGlow,
        roughness: 0.16,
        metalness: 0.08,
        emissive: pal.secGlow,
        emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: pal.secGlow,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.secGlow,
        nightEmissiveIntensity: 1.40
    });

    const matHoloDecal = makeCanvasDecal('mat_holo_transit_sign', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'cyber_neon_grid', {
            bgColor: '#0B131E',
            primaryColor: glowHex,
            accentColor: pal.secGlow,
            transparentBg: false
        });
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.secGlow;
        ctx.fillRect(24, 24, 152, 42);
        ctx.fillStyle = '#0B131E';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LINE 07', 100, 46, 140);
        ctx.fillStyle = '#E8F9FF';
        ctx.font = 'bold 48px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('NEO-SECTOR', 194, 52, w - 216);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('MAGLEV 180 KM/H >>>', 28, 128, w - 56);
        ctx.fillStyle = '#9BB8CC';
        ctx.font = '20px monospace';
        ctx.fillText('CLEARANCE 4.2M // AUTO-PILOT', 28, 184, w - 56);
    }, {
        width: 512,
        height: 224,
        roughness: 0.20,
        metalness: 0.05,
        transparent: false,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_pylon_hazard_plate', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 22, 0);
            ctx.lineTo(i - 18, 42);
            ctx.lineTo(i - 40, 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#EEF4FA';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HV-440kV', w * 0.5, 114, w - 36);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 24px monospace';
        ctx.fillText('SECTOR 07 PIER', w * 0.5, 168, w - 36);
    }, {
        width: 256,
        height: 224,
        roughness: 0.55,
        metalness: 0.15,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_overpass_concrete) matByName.mat_overpass_concrete.color.set(p.concrete);
        if (matByName.mat_overpass_armor) matByName.mat_overpass_armor.color.set(p.armor);
        if (matByName.mat_monorail_steel) matByName.mat_monorail_steel.color.set(p.steel);
        if (matByName.mat_maglev_copper) matByName.mat_maglev_copper.color.set(p.copper);
        if (matByName.mat_hazard_stripe) matByName.mat_hazard_stripe.color.set(p.stripe);
        if (matByName.mat_acoustic_glass) matByName.mat_acoustic_glass.color.set(p.glass);
        if (matByName.mat_neon_guide) {
            matByName.mat_neon_guide.color.set(g);
            setDayEmissive(matByName.mat_neon_guide, g, 0.25);
            setNightEmissive(matByName.mat_neon_guide, g, 1.50);
        }
        if (matByName.mat_beacon_accent) {
            matByName.mat_beacon_accent.color.set(p.secGlow);
            setDayEmissive(matByName.mat_beacon_accent, p.secGlow, 0.22);
            setNightEmissive(matByName.mat_beacon_accent, p.secGlow, 1.40);
        }
        if (matByName.mat_holo_transit_sign) {
            setDayEmissive(matByName.mat_holo_transit_sign, g, 0.35);
            setNightEmissive(matByName.mat_holo_transit_sign, g, 1.35);
        }
    });

    // 1. Asymmetric Reinforced Concrete & Armor Pylon (-X offset)
    const plinthBase = markNamedPart(makeMesh(
        'pylon_foundation_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(1.36, L.plinthH, 1.62, 0.04, { segments: 2, smoothness: smooth, taper: 0.90 })),
        matConcrete
    ));
    plinthBase.position.set(L.pylonX, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCollar = makeMesh(
        'pylon_armor_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(1.06, 0.22, 1.24, 0.03, { segments: 2, smoothness: smooth })),
        matArmor
    );
    plinthCollar.position.set(L.pylonX, L.plinthH + 0.09, 0);
    animGroup.add(plinthCollar);

    const colH = L.deckBotY - L.plinthH + 0.14;
    const pylonColumn = markNamedPart(makeMesh(
        'pylon_main_column',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, colH, L.pylonD, 0.045, { segments: 2, smoothness: smooth, taper: 0.92 })),
        matConcrete
    ));
    pylonColumn.position.set(L.pylonX, L.plinthH + colH * 0.5 - 0.04, 0);
    animGroup.add(pylonColumn);

    const ribBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.14, 0.14, L.pylonD + 0.14, 0.02, { segments: 1, smoothness: smooth }));
    for (let i = 0; i < 2; i++) {
        const bandY = L.plinthH + colH * (0.34 + i * 0.34);
        const band = makeMesh(`pylon_reinforce_band_${i + 1}`, ribBandGeo, matArmor);
        band.position.set(L.pylonX, bandY, 0);
        animGroup.add(band);
    }
    ribBandGeo.dispose();

    const counterFinPts = [
        [0.0, 0.0],
        [-0.46, 0.24],
        [-0.46, 0.92],
        [0.0, 1.18]
    ];
    const counterFin = markNamedPart(makeMesh(
        'pylon_counterweight_fin',
        bakeConvexEdgeHighlight(makeBeveledExtrude(counterFinPts, 0.52, 0.025, { axis: 'z', cornerRadius: 0.04, bevelSegments: 2 })),
        matArmor
    ));
    counterFin.position.set(L.pylonX - L.pylonW * 0.44, L.deckBotY - 1.02, 0);
    animGroup.add(counterFin);

    const utilityBay = markNamedPart(makeMesh(
        'pylon_utility_hatch',
        makeRecessedPanel(0.08, 0.72, 0.52, 0.05, 0.045, 0.008, { upAxis: '+x' }),
        matArmor
    ));
    utilityBay.position.set(L.pylonX + L.pylonW * 0.48, L.plinthH + 0.58, 0);
    animGroup.add(utilityBay);

    const hazardBox = makeMesh(
        'pylon_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.58, 0.46, 0.02, { segments: 1, smoothness: smooth })),
        matArmor
    );
    hazardBox.position.set(L.pylonX, L.plinthH + 0.28, L.pylonD * 0.5 + 0.16);
    animGroup.add(hazardBox);
    mountSurfaceDecal('decal_pylon_hazard', hazardBox, matHazardDecal, [0.28, 0.24], { face: '+z', surfaceOffset: 0.0045 });

    const rBolt = 0.045;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.08, 6);
    for (const bx of [-0.52, 0.52]) {
        for (const bz of [-0.64, 0.64]) {
            const bolt = makeMesh(`plinth_anchor_bolt_${bx}_${bz}`, boltGeo, matSteel);
            bolt.position.set(L.pylonX + bx, L.plinthH + 0.02, bz);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    for (const cIdx of [0, 1]) {
        const zOff = cIdx === 0 ? -0.22 : 0.22;
        const conduitGeo = makeTaperedTube([
            [L.pylonX + 0.24, L.plinthH + 0.12, zOff],
            [L.pylonX + 0.44, L.plinthH + colH * 0.35, zOff],
            [L.pylonX + 0.44, L.deckBotY - 0.32, zOff],
            [L.pylonX + 0.88, L.deckBotY + 0.06, zOff]
        ], [0.048, 0.044, 0.044, 0.042], 12, 7);
        const conduit = makeMesh(`pylon_power_conduit_${cIdx + 1}`, conduitGeo, matCopper);
        animGroup.add(conduit);
    }

    // 2. Sculpted Cantilever Outrigger Wing & Diagonal Box-Truss Struts
    const cantileverPts = [
        [L.pylonX - 0.36, L.deckBotY + 0.12],
        [L.pylonX - 0.36, L.deckBotY - 0.68],
        [L.pylonX + 0.42, L.deckBotY - 0.58],
        [1.18, L.deckBotY - 0.12],
        [1.48, L.deckBotY + 0.16],
        [L.pylonX - 0.36, L.deckBotY + 0.16]
    ];
    const cantileverArm = markNamedPart(makeMesh(
        'cantilever_outrigger_arm',
        bakeConvexEdgeHighlight(makeBeveledExtrude(cantileverPts, 0.64, 0.03, { axis: 'z', cornerRadius: 0.04, bevelSegments: 2 })),
        matConcrete
    ));
    animGroup.add(cantileverArm);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const strutZ = sgn * 0.34;
        makeStrutBetween(
            `cantilever_tension_strut_${tag}`,
            [L.pylonX + 0.30, L.plinthH + colH * 0.42, strutZ],
            [0.86, L.deckBotY + 0.04, strutZ],
            [0.095, 0.075],
            matSteel,
            { embed: 0.04, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `cantilever_web_brace_${tag}`,
            [L.pylonX + 0.32, L.plinthH + colH * 0.72, strutZ * 0.6],
            [0.12, L.deckBotY - 0.16, strutZ * 0.6],
            [0.06, 0.055],
            matArmor,
            { embed: 0.03, radialSeg: 6, parent: animGroup }
        );
    }

    // 3. 6.0m Modular Monorail Box-Girder & Maglev Straddle-Beam (flatAxes: ['z'] for flush modular seams)
    const boxGirder = markNamedPart(makeMesh(
        'monorail_box_girder',
        bakeConvexEdgeHighlight(makeRoundedBox(L.girderW, L.girderH, L.snap, 0.035, { segments: 2, smoothness: smooth, flatAxes: ['z'] })),
        matArmor
    ));
    boxGirder.position.set(0, L.deckBotY + L.girderH * 0.5, 0);
    animGroup.add(boxGirder);

    const trackBeam = markNamedPart(makeMesh(
        'monorail_straddle_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trackW, L.trackH, L.snap, 0.024, { segments: 2, smoothness: smooth, flatAxes: ['z'] })),
        matConcrete
    ));
    trackBeam.position.set(0, L.girderTopY + L.trackH * 0.5 - 0.01, 0);
    animGroup.add(trackBeam);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.07, L.snap, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const steelRail = markNamedPart(makeMesh(`monorail_steel_rail_${tag}`, railGeo, matSteel));
        steelRail.position.set(sgn * 0.23, L.railTopY - 0.025, 0);
        animGroup.add(steelRail);
    }
    railGeo.dispose();

    const powerBus = makeMesh(
        'monorail_power_bus',
        makeRoundedBox(0.09, 0.036, L.snap, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matCopper
    );
    powerBus.position.set(0, L.railTopY - 0.036, 0);
    animGroup.add(powerBus);

    // Neon light-guide channels along outer girder bevels (localized <= 10% accent)
    const neonStripGeo = makeRoundedBox(0.045, 0.055, L.snap, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strip = markNamedPart(makeMesh(`girder_neon_guide_${tag}`, neonStripGeo, matGlow, false));
        strip.position.set(sgn * (L.girderW * 0.5 + 0.012), L.deckBotY + L.girderH * 0.54, 0);
        animGroup.add(strip);
    }
    neonStripGeo.dispose();

    // Ribbed structural cradles & maglev induction stator plates along the 6.0m span
    const ribCradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.girderW + 0.22, 0.24, 0.16, 0.022, { segments: 1, smoothness: smooth }));
    const statorGeo = makeRoundedBox(0.28, 0.024, 0.52, 0.006, { segments: 1, smoothness: smooth });
    const tiePlateGeo = makeRoundedBox(0.14, 0.022, 0.16, 0.005, { segments: 1, smoothness: smooth });
    for (let i = 0; i < L.ribCount; i++) {
        const rz = -L.halfSnap + (i + 0.5) * (L.snap / L.ribCount);
        const cradle = makeMesh(`girder_structural_rib_${i + 1}`, ribCradleGeo, matArmor);
        cradle.position.set(0, L.deckBotY + 0.08, rz);
        animGroup.add(cradle);

        const stator = makeMesh(`maglev_stator_coil_${i + 1}`, statorGeo, matCopper);
        stator.position.set(0, L.girderTopY + L.trackH + 0.004, rz);
        animGroup.add(stator);

        for (const sgn of [-1, 1]) {
            const tp = makeMesh(`rail_tie_plate_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, tiePlateGeo, matSteel);
            tp.position.set(sgn * 0.23, L.girderTopY + L.trackH - 0.004, rz);
            animGroup.add(tp);
        }
    }
    ribCradleGeo.dispose();
    statorGeo.dispose();
    tiePlateGeo.dispose();

    // Expansion joint steel combs near z = ±2.94m for modular seam polish
    const jointGeo = makeRoundedBox(L.trackW + 0.04, 0.018, 0.09, 0.004, { segments: 1, smoothness: smooth });
    for (const sgn of [-1, 1]) {
        const joint = makeMesh(`deck_expansion_joint_${sgn > 0 ? 'exit' : 'entry'}`, jointGeo, matSteel);
        joint.position.set(0, L.girderTopY + L.trackH - 0.002, sgn * (L.halfSnap - 0.06));
        animGroup.add(joint);
    }
    jointGeo.dispose();

    // 4. Maintenance Catwalk (-X side) & Acoustic Glass Barrier (+X side)
    const catwalkDeck = markNamedPart(makeMesh(
        'maintenance_catwalk_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.catwalkW, L.catwalkH, L.snap, 0.018, { segments: 1, smoothness: smooth, flatAxes: ['z'] })),
        matArmor
    ));
    catwalkDeck.position.set(L.catwalkX, L.girderTopY - L.catwalkH * 0.35, 0);
    animGroup.add(catwalkDeck);

    const catwalkEdgeStripe = makeMesh(
        'catwalk_safety_stripe',
        makeRoundedBox(0.08, 0.018, L.snap - 0.02, 0.004, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matStripe
    );
    catwalkEdgeStripe.position.set(L.catwalkX - L.catwalkW * 0.38, L.girderTopY + L.catwalkH * 0.15 + 0.008, 0);
    animGroup.add(catwalkEdgeStripe);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.88, 0.06, 0.01, { segments: 1, smoothness: smooth }));
    for (const pz of [-2.4, -0.8, 0.8, 2.4]) {
        const post = makeMesh(`catwalk_post_${pz}`, postGeo, matSteel);
        post.position.set(L.catwalkX - L.catwalkW * 0.44, L.girderTopY + 0.42, pz);
        animGroup.add(post);
    }
    postGeo.dispose();

    const handrailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045, 0.045, L.snap, 0.01, { segments: 1, smoothness: smooth, flatAxes: ['z'] }));
    for (const ry of [0.46, 0.84]) {
        const hRail = makeMesh(`catwalk_handrail_${ry}`, handrailGeo, matSteel);
        hRail.position.set(L.catwalkX - L.catwalkW * 0.44, L.girderTopY + ry, 0);
        animGroup.add(hRail);
    }
    handrailGeo.dispose();

    // +X Acoustic Splash Parapet & Tinted Glass Baffles
    const parapetBase = markNamedPart(makeMesh(
        'acoustic_parapet_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.36, L.snap, 0.024, { segments: 1, smoothness: smooth, flatAxes: ['z'] })),
        matConcrete
    ));
    parapetBase.position.set(L.barrierX - 0.24, L.girderTopY + 0.12, 0);
    animGroup.add(parapetBase);

    const glassPanel = markNamedPart(makeMesh(
        'acoustic_glass_barrier',
        makeRoundedBox(0.05, 0.56, L.snap - 0.04, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matGlass,
        false
    ));
    glassPanel.position.set(L.barrierX - 0.18, L.girderTopY + 0.54, 0);
    animGroup.add(glassPanel);

    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.64, 0.08, 0.012, { segments: 1, smoothness: smooth }));
    for (const mz of [-2.4, -0.8, 0.8, 2.4]) {
        const mullion = makeMesh(`barrier_mullion_${mz}`, mullionGeo, matSteel);
        mullion.position.set(L.barrierX - 0.18, L.girderTopY + 0.56, mz);
        animGroup.add(mullion);
    }
    mullionGeo.dispose();

    const barrierCap = makeMesh(
        'acoustic_barrier_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.06, L.snap, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['z'] })),
        matArmor
    );
    barrierCap.position.set(L.barrierX - 0.18, L.girderTopY + 0.86, 0);
    animGroup.add(barrierCap);

    // 5. Optional Cantilevered Holographic Transit Gantry (hasHoloGantry)
    if (L.hasHoloGantry) {
        const mastH = L.gantryTopY - L.girderTopY + 0.18;
        const gantryMast = markNamedPart(makeMesh(
            'holo_gantry_mast',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, mastH, 0.34, 0.025, { segments: 2, smoothness: smooth })),
            matArmor
        ));
        gantryMast.position.set(L.catwalkX - 0.18, L.girderTopY + mastH * 0.5 - 0.06, 0.45);
        animGroup.add(gantryMast);

        const gantryArm = markNamedPart(makeMesh(
            'holo_gantry_arm',
            bakeConvexEdgeHighlight(makeRoundedBox(2.54, 0.22, 0.28, 0.025, { segments: 2, smoothness: smooth })),
            matArmor
        ));
        gantryArm.position.set(-0.24, L.gantryTopY, 0.45);
        animGroup.add(gantryArm);

        makeStrutBetween(
            'holo_gantry_knee_brace',
            [L.catwalkX - 0.12, L.gantryTopY - 0.68, 0.45],
            [L.catwalkX + 0.52, L.gantryTopY - 0.04, 0.45],
            [0.055, 0.05],
            matSteel,
            { embed: 0.03, radialSeg: 6, parent: animGroup }
        );

        const signFrame = markNamedPart(makeMesh(
            'holo_transit_sign_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(1.64, 0.72, 0.14, 0.02, { segments: 2, smoothness: smooth })),
            matArmor
        ));
        signFrame.position.set(0.08, L.gantryTopY - 0.36, 0.45);
        animGroup.add(signFrame);

        mountSurfaceDecal('decal_holo_sign_front', signFrame, matHoloDecal, [1.50, 0.62], { face: '+z', surfaceOffset: 0.0045 });
        mountSurfaceDecal('decal_holo_sign_back', signFrame, matHoloDecal, [1.50, 0.62], { face: '-z', surfaceOffset: 0.0045 });

        const beaconHousing = makeMesh(
            'gantry_beacon_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.26, 0.24, 0.02, { segments: 1, smoothness: smooth })),
            matSteel
        );
        beaconHousing.position.set(0.96, L.gantryTopY + 0.14, 0.45);
        animGroup.add(beaconHousing);

        const beaconCore = markNamedPart(makeMesh(
            'beacon_core',
            makeRoundedBox(0.16, 0.16, 0.16, 0.03, { segments: 1, smoothness: smooth }),
            matSecGlow,
            false
        ));
        beaconCore.position.set(0.96, L.gantryTopY + 0.30, 0.45);
        animGroup.add(beaconCore);
    }

    // 6. Modular Boundary Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('tile_center', animGroup, [0, L.railTopY, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_overpass_pylon',
        type: 'box',
        parentNode: animGroup,
        center: [L.pylonX, (L.deckBotY + 0.1) * 0.5, 0],
        halfExtents: [0.68, (L.deckBotY + 0.1) * 0.5, 0.82],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_monorail_deck',
        type: 'box',
        parentNode: animGroup,
        center: [-0.12, L.deckBotY + (L.girderH + L.trackH) * 0.5, 0],
        halfExtents: [1.56, (L.girderH + L.trackH) * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    if (L.hasHoloGantry) {
        addCollider({
            name: 'col_holo_gantry',
            type: 'box',
            parentNode: animGroup,
            center: [-0.22, L.gantryTopY - 0.18, 0.45],
            halfExtents: [1.34, 0.52, 0.20],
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