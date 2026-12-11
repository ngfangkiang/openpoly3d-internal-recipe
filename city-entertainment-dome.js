// Asset: city_entertainment_dome | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental 26.8m Civic Entertainment Arena & Ribbed Skylight Dome Landmark (16D_world_landmark)

export const meta = {
    id: 'city_entertainment_dome',
    name: 'City Entertainment Dome',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 16.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'entertainment_venue'],
    sceneTags: ['landmark', 'dome', 'arena', 'stadium', 'entertainment', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_cyan', options: ['titanium_cyan', 'ivory_gold', 'obsidian_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSkyRings: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Titanium Civic Dome',
            values: { colorway: 'titanium_cyan', accentColor: '', spireRatio: 1.0, hasSkyRings: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pavilion Dome',
            values: { colorway: 'ivory_gold', accentColor: '', spireRatio: 0.85, hasSkyRings: false, hasFloodlights: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Metropolis Arena',
            values: { colorway: 'titanium_cyan', accentColor: '#00E5FF', spireRatio: 1.2, hasSkyRings: true, hasFloodlights: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Neon Concert Night',
            values: { colorway: 'obsidian_magenta', accentColor: '#FF3B6B', spireRatio: 1.05, hasSkyRings: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Classical Ivory Hall',
            values: { colorway: 'ivory_gold', accentColor: '#FF9E2C', spireRatio: 0.95, hasSkyRings: false, hasFloodlights: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['city_plaza_fountain', 'city_monorail_station', 'city_concert_billboard', 'city_skywalk_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_cyan', 'ivory_gold', 'obsidian_magenta'], 'titanium_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.2, 1.0);
    const hasSkyRings = options.hasSkyRings !== undefined ? Boolean(options.hasSkyRings) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasSkyRings, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        titanium_cyan: {
            concrete: '#7A828E',
            facade: '#DCE3EC',
            trim: '#B8C4D0',
            dark: '#323944',
            glass: '#8FD3F4',
            glow: '#00E5FF',
            warm: '#FFBE6B'
        },
        ivory_gold: {
            concrete: '#8F897E',
            facade: '#EFE9DD',
            trim: '#D4A24C',
            dark: '#3D3732',
            glass: '#9AD4E8',
            glow: '#FF9E2C',
            warm: '#FFD27D'
        },
        obsidian_magenta: {
            concrete: '#454C59',
            facade: '#2C3340',
            trim: '#9BA8B8',
            dark: '#1D222B',
            glass: '#7BC8F6',
            glow: '#FF3B6B',
            warm: '#FFAE5C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlaza: 15.2 * S,
        plazaH: 1.1 * S,
        rTier2: 13.6 * S,
        tier2H: 1.45 * S,
        plazaTopY: 2.52 * S,
        rDrumBot: 12.2 * S,
        rDrumTop: 11.6 * S,
        drumH: 6.1 * S,
        corniceY: 8.58 * S,
        rCornice: 12.75 * S,
        rDomeBase: 11.4 * S,
        domeH: 10.6 * S,
        oculusY: 19.12 * S,
        rOculus: 3.15 * S,
        lanternH: 2.0 * S,
        spireH: 5.1 * S * spireRatio,
        hasSkyRings,
        hasFloodlights
    });

    const matConcrete = makeMat('mat_dome_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matFacade = makeMat('mat_dome_facade', 'primary_surface', {
        color: pal.facade, roughness: 0.44, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_dome_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
    });
    const matDark = makeMat('mat_dome_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.72, metalness: 0.08, microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_dome_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_dome_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });
    const matWarm = makeMat('mat_dome_warm_light', 'emissive_core', {
        color: pal.warm, roughness: 0.22, metalness: 0.05,
        emissive: pal.warm, emissiveIntensity: nightMode ? 1.30 : 0.16,
        dayEmissive: pal.warm, dayEmissiveIntensity: 0.16,
        nightEmissive: pal.warm, nightEmissiveIntensity: 1.30
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dome_concrete) matByName.mat_dome_concrete.color.set(p.concrete);
        if (matByName.mat_dome_facade) matByName.mat_dome_facade.color.set(p.facade);
        if (matByName.mat_dome_trim) matByName.mat_dome_trim.color.set(p.trim);
        if (matByName.mat_dome_dark) matByName.mat_dome_dark.color.set(p.dark);
        if (matByName.mat_dome_glass) matByName.mat_dome_glass.color.set(p.glass);
        if (matByName.mat_dome_glow) {
            matByName.mat_dome_glow.color.set(g);
            setDayEmissive(matByName.mat_dome_glow, g, 0.35);
            setNightEmissive(matByName.mat_dome_glow, g, 1.75);
        }
        if (matByName.mat_dome_warm_light) {
            matByName.mat_dome_warm_light.color.set(p.warm);
            setDayEmissive(matByName.mat_dome_warm_light, p.warm, 0.16);
            setNightEmissive(matByName.mat_dome_warm_light, p.warm, 1.30);
        }
    });

    // 1. Stepped Civic Plaza Plinth
    const plazaGeo = makeLatheProfile([
        [0, 0],
        [L.rPlaza, 0],
        [L.rPlaza, L.plazaH - 0.12 * S],
        [L.rPlaza - 0.18 * S, L.plazaH],
        [0, L.plazaH]
    ], 24);
    const plazaBase = markNamedPart(makeMesh('dome_plaza_base', plazaGeo, matConcrete));
    animGroup.add(plazaBase);
    plazaGeo.dispose();

    const tier2Geo = makeLatheProfile([
        [0, L.plazaH - 0.04 * S],
        [L.rTier2, L.plazaH - 0.04 * S],
        [L.rTier2 - 0.16 * S, L.plazaTopY - 0.12 * S],
        [L.rTier2 - 0.34 * S, L.plazaTopY],
        [0, L.plazaTopY]
    ], 24);
    const plazaTier2 = markNamedPart(makeMesh('dome_plaza_tier2', tier2Geo, matFacade));
    animGroup.add(plazaTier2);
    tier2Geo.dispose();

    // Front monumental approach stairs (+Z)
    for (let si = 0; si < 3; si++) {
        const stepW = (7.4 - si * 0.45) * S;
        const stepH = (L.plazaTopY / 3) - 0.02 * S;
        const stepD = (3.4 - si * 0.85) * S;
        const stepGeo = makeRoundedBox(stepW, stepH, stepD, 0.08 * S, 1, 2.5);
        const step = makeMesh(`dome_front_step_${si + 1}`, stepGeo, si === 1 ? matFacade : matConcrete);
        step.position.set(0, stepH * 0.5 + si * (L.plazaTopY / 3), L.rTier2 + 1.05 * S - si * 0.42 * S);
        animGroup.add(step);
        stepGeo.dispose();
    }
    const cheekGeo = makeRoundedBox(0.65 * S, L.plazaTopY * 0.92, 3.6 * S, 0.08 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`dome_stair_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matDark);
        cheek.position.set(sx * 3.95 * S, L.plazaTopY * 0.46, L.rTier2 + 0.95 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Rear backstage service apron & dock (-Z) for back_34 richness
    const backApronGeo = makeRoundedBox(8.6 * S, L.plazaTopY - 0.06 * S, 3.8 * S, 0.12 * S, 1, 2.5);
    const backApron = markNamedPart(makeMesh('dome_backstage_apron', backApronGeo, matConcrete));
    backApron.position.set(0, (L.plazaTopY - 0.06 * S) * 0.5, -(L.rTier2 - 0.6 * S));
    animGroup.add(backApron);
    backApronGeo.dispose();

    const backDock = markNamedPart(makeMesh('dome_backstage_dock', makeRecessedPanel(5.2 * S, 3.4 * S, 1.3 * S, 0.38 * S, 0.82 * S, 0.06 * S, { face: '-z' }), matDark));
    backDock.position.set(0, L.plazaTopY + 1.70 * S, -(L.rDrumBot - 0.15 * S));
    animGroup.add(backDock);

    const hvacGeo = makeRoundedBox(1.8 * S, 1.35 * S, 1.35 * S, 0.10 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const hvac = makeMesh(`dome_rear_hvac_${sx > 0 ? 'l' : 'r'}`, hvacGeo, matTrim);
        hvac.position.set(sx * 3.45 * S, L.plazaTopY + 0.65 * S, -(L.rDrumBot + 0.62 * S));
        animGroup.add(hvac);
    }
    hvacGeo.dispose();

    // 2. Lower Concourse Drum, Glass Curtain Wall & Cornice
    const drumGeo = makeLatheProfile([
        [0, L.plazaTopY - 0.08 * S],
        [L.rDrumBot, L.plazaTopY - 0.08 * S],
        [L.rDrumBot, L.plazaTopY + 1.15 * S],
        [L.rDrumBot - 0.45 * S, L.plazaTopY + 1.25 * S],
        [L.rDrumTop - 0.35 * S, L.corniceY - 0.65 * S],
        [L.rDrumTop, L.corniceY - 0.55 * S],
        [L.rDrumTop, L.corniceY],
        [0, L.corniceY]
    ], 24);
    const concourseDrum = markNamedPart(makeMesh('dome_concourse_drum', drumGeo, matFacade));
    animGroup.add(concourseDrum);
    drumGeo.dispose();

    const galleryGlassGeo = makeLatheProfile([
        [L.rDrumBot - 0.12 * S, L.plazaTopY + 1.22 * S],
        [L.rDrumTop - 0.06 * S, L.corniceY - 0.62 * S]
    ], 24);
    const galleryGlass = markNamedPart(makeMesh('dome_glass_gallery', galleryGlassGeo, matGlass, false));
    animGroup.add(galleryGlass);
    galleryGlassGeo.dispose();

    const warmStripGeo = makeLatheProfile([
        [L.rDrumBot - 0.34 * S, L.plazaTopY + 2.3 * S],
        [L.rDrumTop - 0.28 * S, L.corniceY - 1.55 * S]
    ], 24);
    const warmStrip = makeMesh('dome_concourse_glow_core', warmStripGeo, matWarm, false);
    animGroup.add(warmStrip);
    warmStripGeo.dispose();

    const mullionGeo = makeRoundedBox(0.36 * S, L.drumH - 0.35 * S, 0.72 * S, 0.06 * S, 1, 2.5);
    for (let mi = 0; mi < 12; mi++) {
        const ang = (mi / 12) * Math.PI * 2 + Math.PI / 12;
        const mul = makeMesh(`dome_concourse_mullion_${mi + 1}`, mullionGeo, matTrim);
        mul.position.set(Math.sin(ang) * (L.rDrumBot - 0.10 * S), L.plazaTopY + L.drumH * 0.5, Math.cos(ang) * (L.rDrumBot - 0.10 * S));
        mul.rotation.y = ang;
        animGroup.add(mul);
    }
    mullionGeo.dispose();

    const corniceGeo = makeLatheProfile([
        [0, L.corniceY - 0.52 * S],
        [L.rCornice - 0.35 * S, L.corniceY - 0.52 * S],
        [L.rCornice, L.corniceY - 0.22 * S],
        [L.rCornice, L.corniceY + 0.32 * S],
        [L.rCornice - 0.38 * S, L.corniceY + 0.52 * S],
        [0, L.corniceY + 0.52 * S]
    ], 24);
    const cornice = markNamedPart(makeMesh('dome_concourse_cornice', bakeConvexEdgeHighlight(corniceGeo), matTrim));
    animGroup.add(cornice);
    corniceGeo.dispose();

    // 3. Grand Front Entrance Vestibule & Marquee (+Z)
    const vestibule = markNamedPart(makeMesh('dome_main_vestibule', makeRecessedPanel(6.2 * S, 4.4 * S, 1.9 * S, 0.45 * S, 1.15 * S, 0.08 * S, { face: '+z' }), matDark));
    vestibule.position.set(0, L.plazaTopY + 2.18 * S, L.rDrumBot + 0.15 * S);
    animGroup.add(vestibule);

    const lobbyGlowGeo = makeRoundedBox(4.8 * S, 3.2 * S, 0.16 * S, 0.04 * S, 1, 2.4);
    const lobbyGlow = makeMesh('dome_vestibule_glow', lobbyGlowGeo, matWarm, false);
    lobbyGlow.position.set(0, L.plazaTopY + 2.18 * S, L.rDrumBot + 0.18 * S);
    animGroup.add(lobbyGlow);
    lobbyGlowGeo.dispose();

    const marqueeGeo = makeRoundedBox(7.8 * S, 1.35 * S, 2.8 * S, 0.18 * S, 2, 2.5);
    const marquee = markNamedPart(makeMesh('dome_entry_marquee', marqueeGeo, matTrim));
    marquee.position.set(0, L.plazaTopY + 5.05 * S, L.rDrumBot + 1.35 * S);
    animGroup.add(marquee);
    marqueeGeo.dispose();

    for (const sx of [-1, 1]) {
        const strut = makeStrutBetween(
            `dome_marquee_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 3.1 * S, L.corniceY - 0.12 * S, L.rCornice - 0.45 * S],
            [sx * 3.1 * S, L.plazaTopY + 5.55 * S, L.rDrumBot + 2.35 * S],
            [0.14 * S, 0.12 * S],
            matDark,
            { embed: 0.08 * S, parent: animGroup }
        );
        strut.castShadow = true;
    }

    const matMarqueeSign = makeCanvasDecal('mat_dome_marquee_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CITY ARENA DOME', w * 0.5, h * 0.44, w - 76);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('LIVE CONCERT & ENTERTAINMENT HALL', w * 0.5, h * 0.76, w - 96);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    mountSurfaceDecal('dome_marquee_sign', marquee, matMarqueeSign, [7.1 * S, 1.08 * S], {
        face: '+z', surfaceOffset: 0.022 * S, parent: animGroup
    });

    const kioskGeo = makeRoundedBox(1.55 * S, 2.35 * S, 1.55 * S, 0.14 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const kiosk = makeMesh(`dome_ticket_kiosk_${sx > 0 ? 'l' : 'r'}`, kioskGeo, matFacade);
        kiosk.position.set(sx * 5.25 * S, L.plazaTopY + 1.14 * S, L.rDrumBot + 0.15 * S);
        animGroup.add(kiosk);
    }
    kioskGeo.dispose();

    // 4. Grand Ribbed Entertainment Dome & Skylight Band
    const domePts = [[0, L.corniceY + 0.35 * S]];
    const domeSegY = 12;
    for (let i = 0; i <= domeSegY; i++) {
        const u = i / domeSegY;
        const theta = u * (Math.PI * 0.48);
        const r = L.rOculus + (L.rDomeBase - L.rOculus) * Math.cos(theta);
        const y = L.corniceY + 0.35 * S + L.domeH * Math.sin(theta);
        domePts.push([r, y]);
    }
    domePts.push([0, L.oculusY]);
    const domeGeo = makeLatheProfile(domePts, 24);
    const domeShell = markNamedPart(makeMesh('dome_main_shell', bakeConvexEdgeHighlight(domeGeo), matFacade));
    animGroup.add(domeShell);
    domeGeo.dispose();

    // 8 Meridian Structural Ribs (Strong Top-Down Radial Silhouette)
    const evalDomePoint = (u, ang, offsetR) => {
        const theta = u * (Math.PI * 0.48);
        const r = L.rOculus + (L.rDomeBase - L.rOculus) * Math.cos(theta) + offsetR;
        const y = L.corniceY + 0.35 * S + L.domeH * Math.sin(theta);
        return [Math.sin(ang) * r, y, Math.cos(ang) * r];
    };
    for (let ri = 0; ri < 8; ri++) {
        const ang = (ri / 8) * Math.PI * 2;
        const pts = [];
        for (let k = 0; k <= 10; k++) {
            pts.push(evalDomePoint(k / 10, ang, 0.22 * S));
        }
        const ribGeo = makeTaperedTube(pts, [0.42 * S, 0.36 * S, 0.26 * S], 14, 8, {
            profile: 'd_trim', normalHint: [Math.sin(ang), 0.35, Math.cos(ang)]
        });
        animGroup.add(makeMesh(`dome_meridian_rib_${ri + 1}`, ribGeo, matTrim));
        ribGeo.dispose();
    }

    // Skylight Band around upper dome shoulder
    const skyBackGeo = makeLatheProfile([
        [L.rOculus + (L.rDomeBase - L.rOculus) * Math.cos(0.46 * Math.PI * 0.48) + 0.05 * S, L.corniceY + 0.35 * S + L.domeH * Math.sin(0.46 * Math.PI * 0.48)],
        [L.rOculus + (L.rDomeBase - L.rOculus) * Math.cos(0.68 * Math.PI * 0.48) + 0.05 * S, L.corniceY + 0.35 * S + L.domeH * Math.sin(0.68 * Math.PI * 0.48)]
    ], 24);
    animGroup.add(makeMesh('dome_skylight_backing', skyBackGeo, matDark));
    skyBackGeo.dispose();

    const skyGlassGeo = makeLatheProfile([
        [L.rOculus + (L.rDomeBase - L.rOculus) * Math.cos(0.47 * Math.PI * 0.48) + 0.16 * S, L.corniceY + 0.35 * S + L.domeH * Math.sin(0.47 * Math.PI * 0.48)],
        [L.rOculus + (L.rDomeBase - L.rOculus) * Math.cos(0.67 * Math.PI * 0.48) + 0.16 * S, L.corniceY + 0.35 * S + L.domeH * Math.sin(0.67 * Math.PI * 0.48)]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('dome_skylight_ring', skyGlassGeo, matGlass, false)));
    skyGlassGeo.dispose();

    // Equatorial Accent LED Ribbon
    const ribbonGeo = wrapRibbonOnSurface(L.rCornice + 0.04 * S, L.corniceY - 0.14 * S, L.corniceY + 0.22 * S, {
        turns: 1.0, samples: 36, thickness: 0.14 * S, width: 0.28 * S, embed: 0.03 * S
    });
    animGroup.add(markNamedPart(makeMesh('dome_equator_led_ribbon', ribbonGeo, matGlow, false)));
    ribbonGeo.dispose();

    // 5. Crown Oculus Lantern & Landmark Spire
    const collarGeo = makeLatheProfile([
        [0, L.oculusY - 0.15 * S],
        [L.rOculus + 0.45 * S, L.oculusY - 0.15 * S],
        [L.rOculus + 0.55 * S, L.oculusY + 0.55 * S],
        [L.rOculus + 0.15 * S, L.oculusY + 1.15 * S],
        [0, L.oculusY + 1.15 * S]
    ], 18);
    const oculusCollar = markNamedPart(makeMesh('dome_oculus_collar', collarGeo, matTrim));
    animGroup.add(oculusCollar);
    collarGeo.dispose();

    const lanternBaseY = L.oculusY + 1.05 * S;
    const lanternCoreGeo = makeLatheProfile([
        [0, lanternBaseY],
        [L.rOculus * 0.62, lanternBaseY],
        [L.rOculus * 0.58, lanternBaseY + L.lanternH],
        [0, lanternBaseY + L.lanternH]
    ], 16);
    animGroup.add(makeMesh('dome_lantern_core', lanternCoreGeo, matWarm, false));
    lanternCoreGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
        [L.rOculus * 0.78, lanternBaseY],
        [L.rOculus * 0.72, lanternBaseY + L.lanternH]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('dome_oculus_lantern', lanternGlassGeo, matGlass, false)));
    lanternGlassGeo.dispose();

    const lMulGeo = makeRoundedBox(0.22 * S, L.lanternH + 0.12 * S, 0.28 * S, 0.04 * S, 1, 2.4);
    for (let li = 0; li < 6; li++) {
        const ang = (li / 6) * Math.PI * 2;
        const lm = makeMesh(`dome_lantern_mullion_${li + 1}`, lMulGeo, matDark);
        lm.position.set(Math.sin(ang) * (L.rOculus * 0.76), lanternBaseY + L.lanternH * 0.5, Math.cos(ang) * (L.rOculus * 0.76));
        lm.rotation.y = ang;
        animGroup.add(lm);
    }
    lMulGeo.dispose();

    const capY = lanternBaseY + L.lanternH;
    const spireGeo = makeLatheProfile([
        [0, capY - 0.10 * S],
        [L.rOculus * 0.92, capY - 0.10 * S],
        [L.rOculus * 0.85, capY + 0.45 * S],
        [L.rOculus * 0.42, capY + 1.15 * S],
        [0.28 * S, capY + L.spireH * 0.65],
        [0.14 * S, capY + L.spireH],
        [0, capY + L.spireH + 0.10 * S]
    ], 16);
    const crownSpire = markNamedPart(makeMesh('dome_crown_spire', bakeConvexEdgeHighlight(spireGeo), matTrim));
    animGroup.add(crownSpire);
    spireGeo.dispose();

    const apexY = capY + L.spireH + 0.28 * S;
    const beaconGeo = new THREE.SphereGeometry(0.36 * S, 10, 8);
    const beacon = markNamedPart(makeMesh('dome_aviation_beacon', beaconGeo, matGlow, false));
    beacon.position.set(0, apexY, 0);
    animGroup.add(beacon);
    beaconGeo.dispose();

    // 6. Macro Asymmetric Focal Accents (VIP Sky-Lounge Pod on +X, Broadcast Mast on -X/-Z)
    const podX = L.rDrumTop + 1.65 * S;
    const podY = L.corniceY - 1.15 * S;
    const podZ = 2.1 * S;
    const podBodyGeo = makeRoundedBox(3.4 * S, 2.35 * S, 4.6 * S, 0.36 * S, 2, 2.5);
    const vipPod = markNamedPart(makeMesh('dome_vip_skylounge_pod', podBodyGeo, matFacade));
    vipPod.position.set(podX, podY, podZ);
    animGroup.add(vipPod);
    podBodyGeo.dispose();

    const podGlassGeo = makeRoundedBox(0.28 * S, 1.35 * S, 3.8 * S, 0.08 * S, 1, 2.4);
    const podGlass = makeMesh('dome_vip_pod_glass', podGlassGeo, matGlass, false);
    podGlass.position.set(podX + 1.62 * S, podY + 0.08 * S, podZ);
    animGroup.add(podGlass);
    podGlassGeo.dispose();

    const podGlowGeo = makeRoundedBox(0.18 * S, 1.05 * S, 3.3 * S, 0.04 * S, 1, 2.4);
    const podGlow = makeMesh('dome_vip_pod_glow', podGlowGeo, matWarm, false);
    podGlow.position.set(podX + 1.48 * S, podY + 0.08 * S, podZ);
    animGroup.add(podGlow);
    podGlowGeo.dispose();

    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `dome_vip_pod_strut_${sz > 0 ? 'f' : 'b'}`,
            [L.rTier2 - 1.2 * S, L.plazaTopY - 0.05 * S, podZ + sz * 1.45 * S],
            [podX + 0.65 * S, podY - 0.95 * S, podZ + sz * 1.45 * S],
            [0.24 * S, 0.18 * S],
            matDark,
            { embed: 0.10 * S, parent: animGroup }
        );
    }

    const mastX = -(L.rCornice - 1.15 * S) * 0.72;
    const mastZ = -(L.rCornice - 1.15 * S) * 0.72;
    const mastH = 10.2 * S * spireRatio;
    const mastGeo = makeLatheProfile([
        [0, L.corniceY + 0.15 * S],
        [0.48 * S, L.corniceY + 0.15 * S],
        [0.34 * S, L.corniceY + mastH * 0.55],
        [0.12 * S, L.corniceY + mastH],
        [0, L.corniceY + mastH + 0.08 * S]
    ], 10);
    const broadcastMast = markNamedPart(makeMesh('dome_broadcast_mast', mastGeo, matTrim));
    broadcastMast.position.set(mastX, 0, mastZ);
    animGroup.add(broadcastMast);
    mastGeo.dispose();

    const dishGeo = makeLatheProfile([
        [0, 0],
        [0.95 * S, 0.28 * S],
        [1.05 * S, 0.36 * S],
        [0.92 * S, 0.42 * S],
        [0, 0.12 * S]
    ], 14);
    const dish = makeMesh('dome_broadcast_dish', dishGeo, matFacade);
    dish.position.set(mastX - 0.35 * S, L.corniceY + mastH * 0.62, mastZ - 0.35 * S);
    dish.rotation.set(-0.65, -Math.PI * 0.25, 0.45);
    animGroup.add(dish);
    dishGeo.dispose();

    const mastTipGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
    const mastTip = makeMesh('dome_broadcast_beacon', mastTipGeo, matGlow, false);
    mastTip.position.set(mastX, L.corniceY + mastH + 0.22 * S, mastZ);
    animGroup.add(mastTip);
    mastTipGeo.dispose();

    makeStrutBetween(
        'dome_broadcast_brace',
        [mastX * 0.78, L.corniceY + 3.8 * S, mastZ * 0.78],
        [mastX, L.corniceY + 4.4 * S, mastZ],
        [0.14 * S, 0.14 * S],
        matDark,
        { embed: 0.12 * S, parent: animGroup }
    );

    // 7. Structure Knob A: Sweeping External Sky Arches & Bridged Crown Halo
    if (L.hasSkyRings) {
        const pierGeo = makeRoundedBox(1.55 * S, 2.4 * S, 1.55 * S, 0.14 * S, 1, 2.5);
        for (const [ai, baseAng] of [Math.PI * 0.25, -Math.PI * 0.25].entries()) {
            const archPts = [];
            const rSpan = L.rPlaza - 1.15 * S;
            const archPeakY = capY + 0.95 * S;
            for (let k = 0; k <= 16; k++) {
                const t = (k / 16) * 2 - 1;
                const d = t * rSpan;
                const y = L.plazaH + (archPeakY - L.plazaH) * (1 - t * t);
                archPts.push([Math.sin(baseAng) * d, y, Math.cos(baseAng) * d]);
            }
            const archGeo = makeTaperedTube(archPts, [0.46 * S, 0.36 * S, 0.46 * S], 22, 8, {
                profile: 'd_trim', normalHint: [0, 1, 0]
            });
            animGroup.add(markNamedPart(makeMesh(`dome_sky_arch_${ai + 1}`, archGeo, matTrim)));
            archGeo.dispose();

            for (const endSgn of [-1, 1]) {
                const pier = makeMesh(`dome_arch_pier_${ai + 1}_${endSgn > 0 ? 'f' : 'b'}`, pierGeo, matDark);
                pier.position.set(Math.sin(baseAng) * endSgn * rSpan, L.plazaH + 0.95 * S, Math.cos(baseAng) * endSgn * rSpan);
                pier.rotation.y = baseAng;
                animGroup.add(pier);
            }
        }
        pierGeo.dispose();

        const rHalo = L.rOculus + 1.85 * S;
        const haloPts = [];
        for (let hi = 0; hi < 24; hi++) {
            const ang = (hi / 24) * Math.PI * 2;
            haloPts.push([Math.sin(ang) * rHalo, L.oculusY + 0.65 * S, Math.cos(ang) * rHalo]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.24 * S, 24, 8, { closed: true, profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('dome_crown_halo', haloGeo, matGlow, false)));
        haloGeo.dispose();

        for (let si = 0; si < 4; si++) {
            const ang = (si / 4) * Math.PI * 2 + Math.PI * 0.25;
            makeStrutBetween(
                `dome_halo_strut_${si + 1}`,
                [Math.sin(ang) * (L.rOculus + 0.25 * S), L.oculusY + 0.65 * S, Math.cos(ang) * (L.rOculus + 0.25 * S)],
                [Math.sin(ang) * rHalo, L.oculusY + 0.65 * S, Math.cos(ang) * rHalo],
                [0.14 * S, 0.12 * S],
                matDark,
                { embed: 0.08 * S, parent: animGroup }
            );
        }
    }

    // 8. Structure Knob B: Plaza Floodlights & Illuminated Entry Pylons
    if (L.hasFloodlights) {
        const lampGeo = makeRoundedBox(0.62 * S, 1.35 * S, 0.62 * S, 0.09 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.26 * S, 8, 6);
        for (const [fi, [fx, fz]] of [[-0.64, 0.64], [0.64, 0.64], [-0.64, -0.64], [0.64, -0.64]].entries()) {
            const post = makeMesh(`dome_floodlight_${fi + 1}`, lampGeo, matDark);
            placeOnPlinth(post, plazaBase, { xRatio: fx, zRatio: fz, margin: 0.65 * S, embed: 0.06 * S });
            animGroup.add(post);
            const lens = makeMesh(`dome_flood_lens_${fi + 1}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.72 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();

        const pylonGeo = makeRoundedBox(1.15 * S, 3.6 * S, 0.48 * S, 0.10 * S, 1, 2.5);
        const matPoster = makeCanvasDecal('mat_dome_event_poster', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1B2230';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.36, w * 0.24, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('TONIGHT', w * 0.5, h * 0.74, w - 48);
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('LIVE SHOW', w * 0.5, h * 0.86, w - 48);
        }, {
            width: 256, height: 512,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
            nightUseAccent: true
        });
        for (const sx of [-1, 1]) {
            const pylon = makeMesh(`dome_entry_pylon_${sx > 0 ? 'l' : 'r'}`, pylonGeo, matDark);
            pylon.position.set(sx * 5.65 * S, L.plazaH + 1.72 * S, L.rTier2 + 0.35 * S);
            animGroup.add(pylon);
            mountSurfaceDecal(`dome_pylon_poster_${sx > 0 ? 'l' : 'r'}`, pylon, matPoster, [0.88 * S, 2.75 * S], {
                face: '+z', surfaceOffset: 0.018 * S, parent: animGroup
            });
        }
        pylonGeo.dispose();
    }

    // 9. Standard Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plazaTopY, L.rDrumBot + 2.65 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, apexY + 0.45 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.plazaTopY + 5.05 * S, L.rDrumBot + 2.85 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plazaBase, plazaTier2], { name: 'col_dome_plaza', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([concourseDrum, cornice], { name: 'col_dome_drum', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([domeShell, oculusCollar, crownSpire], { name: 'col_dome_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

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