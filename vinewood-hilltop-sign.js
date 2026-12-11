// Asset: vinewood_hilltop_sign | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Iconic hilltop landmark sign with beveled VINEWOOD letters, rear steel truss scaffolding,
// terraced chaparral ridge, hilltop aviation relay tower, maintenance catwalk, and night floodlights.

export const meta = {
    id: 'vinewood_hilltop_sign',
    name: 'Vinewood Hilltop Sign',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 18.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'scenic_overlook'],
    sceneTags: ['landmark', 'monument', 'sign', 'vinewood', 'hilltop', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'california_sun', options: ['california_sun', 'sunset_gold', 'midnight_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        hasCatwalk: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'California Sun Iconic', values: { colorway: 'california_sun', accentColor: '', spireRatio: 1.0, hasFloodlights: true, hasCatwalk: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Classic Ridge Sign', values: { colorway: 'california_sun', accentColor: '', spireRatio: 0.9, hasFloodlights: false, hasCatwalk: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Golden Hour Grand Crest', values: { colorway: 'sunset_gold', accentColor: '', spireRatio: 1.15, hasFloodlights: true, hasCatwalk: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Spotlight Showcase', values: { colorway: 'midnight_neon', accentColor: '#FF9E2C', spireRatio: 1.0, hasFloodlights: true, hasCatwalk: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunset Overlook Catwalk', values: { colorway: 'sunset_gold', accentColor: '#FF3B6B', spireRatio: 1.05, hasFloodlights: false, hasCatwalk: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_asphalt_boulevard', 'observatory_dome_landmark', 'hillside_guardrail_kit', 'city_patrol_cruiser'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['california_sun', 'sunset_gold', 'midnight_neon'], 'california_sun');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.18, 1.0);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const hasCatwalk = options.hasCatwalk !== undefined ? Boolean(options.hasCatwalk) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasFloodlights, hasCatwalk, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        california_sun: {
            letter: '#F4F1EA', hill: '#7C8754', soil: '#9E8560', rock: '#8C7E6A',
            foliage: '#466B3B', foliageDark: '#2E4F2B', steel: '#9AA4B0',
            dark: '#3E4650', wood: '#8A623C', glow: '#FFBE55', beacon: '#FF3B4B'
        },
        sunset_gold: {
            letter: '#FFF4DC', hill: '#8E7B4E', soil: '#B57B4E', rock: '#9E7458',
            foliage: '#4F6E3B', foliageDark: '#354E2A', steel: '#B49B7A',
            dark: '#463C38', wood: '#7D512D', glow: '#FF9E2C', beacon: '#FF4E3B'
        },
        midnight_neon: {
            letter: '#E6EEF8', hill: '#3E5246', soil: '#4E545C', rock: '#525964',
            foliage: '#28453A', foliageDark: '#1C302B', steel: '#8B98A8',
            dark: '#262C36', wood: '#5A4A3C', glow: '#00E5FF', beacon: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.california_sun;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        hillW: 36.0 * S,
        hillD: 15.6 * S,
        tier1H: 2.8 * S,
        tier2W: 33.2 * S,
        tier2D: 12.6 * S,
        tier2H: 2.6 * S,
        tier3W: 30.2 * S,
        tier3D: 9.2 * S,
        tier3H: 2.5 * S,
        crestW: 26.8 * S,
        crestD: 5.8 * S,
        crestH: 2.1 * S,
        signBaseY: 7.75 * S,
        signZ: 0.75 * S,
        letterH: 7.4 * S * spireRatio,
        letterW: 2.85 * S,
        letterD: 0.42 * S,
        letterStroke: 0.66 * S,
        letterGap: 0.56 * S,
        trussBackZ: -3.45 * S,
        towerX: -11.6 * S,
        towerZ: -3.2 * S,
        towerBaseY: 9.75 * S,
        towerH: 15.6 * S * spireRatio,
        shackX: -7.8 * S,
        shackZ: -3.15 * S,
        shackW: 3.1 * S,
        shackH: 2.35 * S,
        shackD: 2.4 * S,
        trailY: 2.8 * S,
        catwalkY: 10.6 * S,
        catwalkZ: -1.15 * S
    });

    const matLetter = makeMat('mat_vw_letter', 'primary_surface', {
        color: pal.letter, roughness: 0.42, metalness: 0.08,
        weathering: roleProfile.weatheringPreset, microTexture: true, microKind: 'panel_lines'
    });
    const matHill = makeMat('mat_vw_hill', 'stone_mineral', {
        color: pal.hill, roughness: 0.90, metalness: 0.02,
        weathering: 'subtle', microTexture: true, microKind: 'stone'
    });
    const matSoil = makeMat('mat_vw_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.02,
        weathering: 'subtle', microTexture: true, microKind: 'stone'
    });
    const matRock = makeMat('mat_vw_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.03,
        weathering: 'subtle', microTexture: true, microKind: 'stone'
    });
    const matFoliage = makeMat('mat_vw_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matFoliageDark = makeMat('mat_vw_foliage_dark', 'cloth_accent', {
        color: pal.foliageDark, roughness: 0.84, metalness: 0.02
    });
    const matSteel = makeMat('mat_vw_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDark = makeMat('mat_vw_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.80
    });
    const matWood = makeMat('mat_vw_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matGlow = makeMat('mat_vw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_vw_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.10, metalness: 0.10,
        emissive: beaconHex, emissiveIntensity: nightMode ? 2.0 : 0.55,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.55,
        nightEmissive: beaconHex, nightEmissiveIntensity: 2.0, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.california_sun;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_vw_letter) matByName.mat_vw_letter.color.set(p.letter);
        if (matByName.mat_vw_hill) matByName.mat_vw_hill.color.set(p.hill);
        if (matByName.mat_vw_soil) matByName.mat_vw_soil.color.set(p.soil);
        if (matByName.mat_vw_rock) matByName.mat_vw_rock.color.set(p.rock);
        if (matByName.mat_vw_foliage) matByName.mat_vw_foliage.color.set(p.foliage);
        if (matByName.mat_vw_foliage_dark) matByName.mat_vw_foliage_dark.color.set(p.foliageDark);
        if (matByName.mat_vw_steel) matByName.mat_vw_steel.color.set(p.steel);
        if (matByName.mat_vw_dark) matByName.mat_vw_dark.color.set(p.dark);
        if (matByName.mat_vw_wood) matByName.mat_vw_wood.color.set(p.wood);
        if (matByName.mat_vw_glow) {
            matByName.mat_vw_glow.color.set(g);
            setDayEmissive(matByName.mat_vw_glow, g, 0.28);
            setNightEmissive(matByName.mat_vw_glow, g, 1.75);
        }
        if (matByName.mat_vw_beacon) {
            matByName.mat_vw_beacon.color.set(b);
            setDayEmissive(matByName.mat_vw_beacon, b, 0.55);
            setNightEmissive(matByName.mat_vw_beacon, b, 2.0);
        }
    });

    // ---- 1. Terraced California Hillside Diorama Base ----
    const hillMeshes = [];
    const tier1 = markNamedPart(makeMesh('hillside_base_tier1', makeRoundedBox(L.hillW, L.tier1H, L.hillD, 0.45 * S, 2, 2.4, 0.94), matSoil));
    tier1.position.set(0, L.tier1H * 0.5, 0);
    animGroup.add(tier1);
    hillMeshes.push(tier1);

    const tier2 = markNamedPart(makeMesh('hillside_slope_tier2', makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.42 * S, 2, 2.4, 0.92), matHill));
    tier2.position.set(0, L.tier1H + L.tier2H * 0.5 - 0.12 * S, -0.75 * S);
    animGroup.add(tier2);
    hillMeshes.push(tier2);

    const tier3 = markNamedPart(makeMesh('hillside_ridge_tier3', makeRoundedBox(L.tier3W, L.tier3H, L.tier3D, 0.38 * S, 2, 2.45, 0.90), matHill));
    tier3.position.set(-0.35 * S, L.tier1H + L.tier2H + L.tier3H * 0.5 - 0.24 * S, -1.65 * S);
    animGroup.add(tier3);
    hillMeshes.push(tier3);

    const crest = markNamedPart(makeMesh('hillside_upper_crest', makeRoundedBox(L.crestW, L.crestH, L.crestD, 0.36 * S, 2, 2.45, 0.86), matSoil));
    crest.position.set(-1.1 * S, L.tier1H + L.tier2H + L.tier3H + L.crestH * 0.5 - 0.38 * S, -2.85 * S);
    animGroup.add(crest);
    hillMeshes.push(crest);

    // Front stepped maintenance trailhead & overlook plinth
    const trailDeck = markNamedPart(makeMesh('trailhead_access_deck', makeRoundedBox(7.2 * S, 0.55 * S, 2.8 * S, 0.10 * S, 1, 2.5), matRock));
    trailDeck.position.set(0, L.trailY - 0.08 * S, L.hillD * 0.42);
    animGroup.add(trailDeck);
    hillMeshes.push(trailDeck);

    const trailStepGeo = makeRoundedBox(3.4 * S, 0.48 * S, 1.05 * S, 0.06 * S, 1, 2.5);
    for (let si = 0; si < 4; si++) {
        const step = makeMesh(`trail_access_step_${si + 1}`, trailStepGeo, matRock);
        step.position.set(0, 0.28 * S + si * 0.62 * S, L.hillD * 0.50 + 0.38 * S - si * 0.56 * S);
        animGroup.add(step);
    }
    trailStepGeo.dispose();

    // Stone landmark monument plinth + 512px plaque decal on right front terrace
    const plaquePier = markNamedPart(makeMesh('overlook_plaque_pier', makeRoundedBox(3.4 * S, 1.55 * S, 0.92 * S, 0.08 * S, 2, 2.5), matRock));
    plaquePier.position.set(6.4 * S, L.trailY + 0.62 * S, L.hillD * 0.39);
    animGroup.add(plaquePier);

    const plaqueCap = makeMesh('overlook_plaque_cap', makeRoundedBox(3.64 * S, 0.22 * S, 1.12 * S, 0.05 * S, 1, 2.5), matDark);
    plaqueCap.position.set(6.4 * S, L.trailY + 1.44 * S, L.hillD * 0.39);
    animGroup.add(plaqueCap);

    const matPlaque = makeCanvasDecal('mat_vw_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F4F1EA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('VINEWOOD HILLS', w * 0.5, h * 0.46, w - 64);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('HISTORIC OVERLOOK · ELEV 1,708 FT', w * 0.5, h * 0.76, w - 64);
    }, {
        width: 512, height: 224,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('overlook_plaque_sign', plaquePier, matPlaque, [2.85 * S, 1.12 * S], {
        face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.018 * S, parent: animGroup
    });

    // ---- 2. Sculpted V I N E W O O D Monumental Letters + Rear Steel Truss ----
    const buildLetterSpec = (ch, w, h, t) => {
        if (ch === 'V') {
            return {
                pts: [
                    [-t * 0.62, 0], [t * 0.62, 0], [w * 0.5, h], [w * 0.5 - t, h],
                    [0, t * 1.35], [-w * 0.5 + t, h], [-w * 0.5, h]
                ],
                holes: []
            };
        }
        if (ch === 'I') {
            return {
                pts: [[-t * 0.56, 0], [t * 0.56, 0], [t * 0.56, h], [-t * 0.56, h]],
                holes: []
            };
        }
        if (ch === 'N') {
            return {
                pts: [
                    [-w * 0.5, 0], [-w * 0.5 + t, 0], [-w * 0.5 + t, h - t * 1.45],
                    [w * 0.5 - t, 0], [w * 0.5, 0], [w * 0.5, h],
                    [w * 0.5 - t, h], [w * 0.5 - t, t * 1.45], [-w * 0.5 + t, h], [-w * 0.5, h]
                ],
                holes: []
            };
        }
        if (ch === 'E') {
            const ew = w * 0.92;
            const my = h * 0.50;
            return {
                pts: [
                    [-ew * 0.5, 0], [ew * 0.5, 0], [ew * 0.5, t],
                    [-ew * 0.5 + t, t], [-ew * 0.5 + t, my - t * 0.48],
                    [ew * 0.36, my - t * 0.48], [ew * 0.36, my + t * 0.48],
                    [-ew * 0.5 + t, my + t * 0.48], [-ew * 0.5 + t, h - t],
                    [ew * 0.5, h - t], [ew * 0.5, h], [-ew * 0.5, h]
                ],
                holes: []
            };
        }
        if (ch === 'W') {
            const ww = w * 1.28;
            return {
                pts: [
                    [-ww * 0.32, 0], [-ww * 0.18, 0], [0, h * 0.44],
                    [ww * 0.18, 0], [ww * 0.32, 0], [ww * 0.5, h],
                    [ww * 0.5 - t * 0.90, h], [ww * 0.24, t * 1.38],
                    [t * 0.40, h * 0.66], [-t * 0.40, h * 0.66],
                    [-ww * 0.24, t * 1.38], [-ww * 0.5 + t * 0.90, h], [-ww * 0.5, h]
                ],
                holes: []
            };
        }
        if (ch === 'O') {
            const c = t * 0.72;
            const ci = t * 0.42;
            return {
                pts: [
                    [-w * 0.5 + c, 0], [w * 0.5 - c, 0], [w * 0.5, c], [w * 0.5, h - c],
                    [w * 0.5 - c, h], [-w * 0.5 + c, h], [-w * 0.5, h - c], [-w * 0.5, c]
                ],
                holes: [[
                    [-w * 0.5 + t + ci, t], [-w * 0.5 + t, t + ci],
                    [-w * 0.5 + t, h - t - ci], [-w * 0.5 + t + ci, h - t],
                    [w * 0.5 - t - ci, h - t], [w * 0.5 - t, h - t - ci],
                    [w * 0.5 - t, t + ci], [w * 0.5 - t - ci, t]
                ]]
            };
        }
        // D
        const c = t * 0.92;
        const ci = t * 0.52;
        return {
            pts: [
                [-w * 0.5, 0], [w * 0.5 - c, 0], [w * 0.5, c],
                [w * 0.5, h - c], [w * 0.5 - c, h], [-w * 0.5, h]
            ],
            holes: [[
                [-w * 0.5 + t, t], [-w * 0.5 + t, h - t],
                [w * 0.5 - t - ci, h - t], [w * 0.5 - t, h - t - ci],
                [w * 0.5 - t, t + ci], [w * 0.5 - t - ci, t]
            ]]
        };
    };

    const wordDefs = [
        { ch: 'V', wMult: 1.00, yOff: -0.18 * S, zOff: 0.26 * S, yaw: 0.045 },
        { ch: 'I', wMult: 0.46, yOff: 0.02 * S, zOff: 0.14 * S, yaw: 0.025 },
        { ch: 'N', wMult: 1.00, yOff: 0.18 * S, zOff: 0.04 * S, yaw: 0.012 },
        { ch: 'E', wMult: 0.94, yOff: 0.26 * S, zOff: 0.00 * S, yaw: 0.004 },
        { ch: 'W', wMult: 1.28, yOff: 0.22 * S, zOff: 0.02 * S, yaw: -0.006 },
        { ch: 'O', wMult: 1.00, yOff: 0.10 * S, zOff: 0.08 * S, yaw: -0.018 },
        { ch: 'O', wMult: 1.00, yOff: -0.04 * S, zOff: 0.18 * S, yaw: -0.030 },
        { ch: 'D', wMult: 1.00, yOff: -0.22 * S, zOff: 0.30 * S, yaw: -0.045 }
    ];

    const totalWordW = wordDefs.reduce((acc, d, idx) => acc + d.wMult * L.letterW + (idx > 0 ? L.letterGap : 0), 0);
    let cursorX = -totalWordW * 0.5;
    const letterMeshes = [];
    const letterAnchors = [];

    const footingGeo = makeRoundedBox(1.15 * S, 1.85 * S, 1.15 * S, 0.08 * S, 1, 2.5);
    const rearPierGeo = makeRoundedBox(0.95 * S, 1.55 * S, 0.95 * S, 0.08 * S, 1, 2.5);

    for (let i = 0; i < wordDefs.length; i++) {
        const wd = wordDefs[i];
        const spanW = wd.wMult * L.letterW;
        const cx = cursorX + spanW * 0.5;
        cursorX += spanW + L.letterGap;

        const baseY = L.signBaseY + wd.yOff;
        const cz = L.signZ + wd.zOff;
        const spec = buildLetterSpec(wd.ch, L.letterW, L.letterH, L.letterStroke);
        const geo = bakeConvexEdgeHighlight(makeBeveledExtrude(spec.pts, L.letterD, 0.07 * S, {
            axis: 'z', cornerRadius: 0.04 * S, cornerSegments: 1, bevelSegments: 2, holes: spec.holes
        }));
        const letterMesh = markNamedPart(makeMesh(`vinewood_letter_${i + 1}_${wd.ch}`, geo, matLetter));
        letterMesh.position.set(cx, baseY, cz);
        letterMesh.rotation.y = wd.yaw;
        animGroup.add(letterMesh);
        letterMeshes.push(letterMesh);
        letterAnchors.push({ cx, baseY, cz, spanW, ch: wd.ch });

        // Concrete front footing pier embedded into hillside ridge
        const foot = makeMesh(`letter_footing_${i + 1}`, footingGeo, matRock);
        foot.position.set(cx, baseY - 0.65 * S, cz);
        animGroup.add(foot);

        // Rear anchor concrete pier on upper slope
        const rearZ = L.trussBackZ + wd.zOff * 0.4;
        const rearY = L.signBaseY + 1.15 * S + wd.yOff * 0.5;
        const rearPier = makeMesh(`truss_rear_pier_${i + 1}`, rearPierGeo, matRock);
        rearPier.position.set(cx, rearY - 0.45 * S, rearZ);
        animGroup.add(rearPier);

        // Rear steel scaffolding A-frame struts & horizontal girts
        const backZ = cz - L.letterD * 0.48;
        const pBot = [cx, baseY + 0.55 * S, backZ];
        const pMid = [cx, baseY + L.letterH * 0.48, backZ];
        const pTop = [cx, baseY + L.letterH * 0.86, backZ];
        const pAnchor = [cx, rearY + 0.15 * S, rearZ];
        const pRearMid = [cx, baseY + L.letterH * 0.34, (backZ + rearZ) * 0.5];

        const rStrut = 0.095 * S;
        const rBrace = 0.068 * S;
        makeStrutBetween(`truss_spine_${i + 1}`, [cx, baseY - 0.15 * S, backZ - 0.04 * S], [cx, baseY + L.letterH * 0.92, backZ - 0.04 * S], rStrut, matSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`truss_raker_top_${i + 1}`, pTop, pAnchor, rStrut, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`truss_raker_mid_${i + 1}`, pMid, pAnchor, rBrace, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`truss_tie_bot_${i + 1}`, pBot, pAnchor, rBrace, matDark, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`truss_knee_brace_${i + 1}`, pBot, pRearMid, rBrace * 0.85, matDark, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
    }
    footingGeo.dispose();
    rearPierGeo.dispose();

    // Continuous horizontal steel tie-beams & diagonal X-bracing linking adjacent letters in the rear
    for (let i = 0; i < letterAnchors.length - 1; i++) {
        const a = letterAnchors[i];
        const b = letterAnchors[i + 1];
        const rGirt = 0.075 * S;
        const yLow = Math.min(a.baseY, b.baseY) + L.letterH * 0.26;
        const yHigh = Math.min(a.baseY, b.baseY) + L.letterH * 0.68;
        const zA = a.cz - L.letterD * 0.62;
        const zB = b.cz - L.letterD * 0.62;
        makeStrutBetween(`truss_girt_low_${i + 1}`, [a.cx, yLow, zA], [b.cx, yLow, zB], rGirt, matSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`truss_girt_high_${i + 1}`, [a.cx, yHigh, zA], [b.cx, yHigh, zB], rGirt, matSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`truss_xbrace_${i + 1}`, [a.cx, yLow, zA - 0.08 * S], [b.cx, yHigh, zB - 0.08 * S], rGirt * 0.72, matDark, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
    }

    // ---- 3. Asymmetric Hilltop Aviation Relay Tower & Maintenance Utility Shack ----
    const towerMeshes = [];
    const towerBase = markNamedPart(makeMesh('relay_tower_plinth', makeRoundedBox(3.1 * S, 1.15 * S, 3.1 * S, 0.10 * S, 2, 2.5), matRock));
    towerBase.position.set(L.towerX, L.towerBaseY, L.towerZ);
    animGroup.add(towerBase);
    towerMeshes.push(towerBase);

    const tBaseHalf = 1.18 * S;
    const tTopHalf = 0.34 * S;
    const tBotY = L.towerBaseY + 0.45 * S;
    const tTopY = tBotY + L.towerH;
    const rTowerLeg = 0.105 * S;

    const legCorners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let li = 0; li < legCorners.length; li++) {
        const [sx, sz] = legCorners[li];
        const p0 = [L.towerX + sx * tBaseHalf, tBotY, L.towerZ + sz * tBaseHalf];
        const p1 = [L.towerX + sx * tTopHalf, tTopY, L.towerZ + sz * tTopHalf];
        const leg = makeStrutBetween(`relay_tower_leg_${li + 1}`, p0, p1, rTowerLeg, matSteel, { embed: 0.12 * S, radialSeg: 6, parent: animGroup });
        towerMeshes.push(leg);
    }

    // Tower horizontal tier rings & cross braces
    for (let ti = 1; ti <= 4; ti++) {
        const u = ti / 4;
        const yRing = tBotY + L.towerH * u;
        const hw = tBaseHalf + (tTopHalf - tBaseHalf) * u;
        for (let ci = 0; ci < 4; ci++) {
            const [sx0, sz0] = legCorners[ci];
            const [sx1, sz1] = legCorners[(ci + 1) % 4];
            makeStrutBetween(`relay_ring_${ti}_${ci + 1}`,
                [L.towerX + sx0 * hw, yRing, L.towerZ + sz0 * hw],
                [L.towerX + sx1 * hw, yRing, L.towerZ + sz1 * hw],
                0.055 * S, matDark, { embed: 0.05 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // Tower observation platform, microwave dish, spire mast & aviation warning beacon
    const towerDeck = markNamedPart(makeMesh('relay_tower_deck', makeRoundedBox(1.75 * S, 0.24 * S, 1.75 * S, 0.06 * S, 1, 2.5), matDark));
    towerDeck.position.set(L.towerX, tTopY - 0.18 * S, L.towerZ);
    animGroup.add(towerDeck);
    towerMeshes.push(towerDeck);

    const dishGeo = makeLatheProfile([
        [0, 0], [0.58 * S, 0.10 * S], [0.78 * S, 0.34 * S], [0.72 * S, 0.38 * S], [0, 0.12 * S]
    ], 12);
    dishGeo.rotateX(Math.PI * 0.45);
    const dishMesh = markNamedPart(makeMesh('relay_microwave_dish', dishGeo, matLetter));
    dishMesh.position.set(L.towerX + 0.65 * S, tTopY - 2.4 * S, L.towerZ + 0.55 * S);
    dishMesh.rotation.y = 0.35;
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const mast = makeStrutBetween('relay_beacon_mast', [L.towerX, tTopY - 0.15 * S, L.towerZ], [L.towerX, tTopY + 2.35 * S, L.towerZ], 0.075 * S, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });
    towerMeshes.push(mast);

    const beaconLens = markNamedPart(makeMesh('relay_aviation_beacon', new THREE.SphereGeometry(0.28 * S, 10, 8), matBeacon, false));
    beaconLens.position.set(L.towerX, tTopY + 2.45 * S, L.towerZ);
    animGroup.add(beaconLens);
    towerMeshes.push(beaconLens);

    // Hilltop electrical utility shack beside tower
    const shackBody = markNamedPart(makeMesh('utility_shack_body', makeRoundedBox(L.shackW, L.shackH, L.shackD, 0.09 * S, 2, 2.5), matLetter));
    shackBody.position.set(L.shackX, L.towerBaseY + L.shackH * 0.5 - 0.18 * S, L.shackZ);
    animGroup.add(shackBody);
    towerMeshes.push(shackBody);

    const shackRoof = makeMesh('utility_shack_roof', makeRoundedBox(L.shackW + 0.32 * S, 0.26 * S, L.shackD + 0.32 * S, 0.06 * S, 1, 2.5), matDark);
    shackRoof.position.set(L.shackX, L.towerBaseY + L.shackH - 0.08 * S, L.shackZ);
    animGroup.add(shackRoof);

    const shackDoor = makeMesh('utility_shack_door', makeRecessedPanel(1.05 * S, 1.72 * S, 0.24 * S, 0.12 * S, 0.16 * S, 0.03 * S), matDark);
    shackDoor.position.set(L.shackX, L.towerBaseY + 0.72 * S, L.shackZ + L.shackD * 0.5 + 0.04 * S);
    animGroup.add(shackDoor);

    const shackLamp = makeMesh('utility_shack_lamp', new THREE.SphereGeometry(0.14 * S, 8, 6), matGlow, false);
    shackLamp.position.set(L.shackX, L.towerBaseY + 1.82 * S, L.shackZ + L.shackD * 0.5 + 0.14 * S);
    animGroup.add(shackLamp);

    // ---- 4. Optional Structure Knob 1: Rear Maintenance Catwalk & Guardrail ----
    if (hasCatwalk) {
        const catwalkW = totalWordW - 1.2 * S;
        const deck = markNamedPart(makeMesh('rear_catwalk_deck', makeRoundedBox(catwalkW, 0.18 * S, 1.15 * S, 0.04 * S, 1, 2.5), matDark));
        deck.position.set(0, L.catwalkY, L.catwalkZ);
        animGroup.add(deck);

        const railTop = makeMesh('rear_catwalk_handrail', makeRoundedBox(catwalkW + 0.12 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.5), matSteel);
        railTop.position.set(0, L.catwalkY + 1.02 * S, L.catwalkZ - 0.52 * S);
        animGroup.add(railTop);

        const railMid = makeMesh('rear_catwalk_midrail', makeRoundedBox(catwalkW + 0.08 * S, 0.07 * S, 0.07 * S, 0.02 * S, 1, 2.5), matSteel);
        railMid.position.set(0, L.catwalkY + 0.54 * S, L.catwalkZ - 0.52 * S);
        animGroup.add(railMid);

        const postGeo = makeRoundedBox(0.10 * S, 1.08 * S, 0.10 * S, 0.02 * S, 1, 2.5);
        for (let pi = 0; pi < 9; pi++) {
            const px = -catwalkW * 0.48 + (catwalkW * 0.96) * (pi / 8);
            const post = makeMesh(`catwalk_post_${pi + 1}`, postGeo, matSteel);
            post.position.set(px, L.catwalkY + 0.52 * S, L.catwalkZ - 0.52 * S);
            animGroup.add(post);
        }
        postGeo.dispose();

        // Trailhead timber overlook railing on front deck
        const frontRail = makeMesh('trail_front_rail', makeRoundedBox(6.8 * S, 0.14 * S, 0.14 * S, 0.03 * S, 1, 2.5), matWood);
        frontRail.position.set(0, L.trailY + 1.02 * S, L.hillD * 0.42 - 1.15 * S);
        animGroup.add(frontRail);
    }

    // ---- 5. Optional Structure Knob 2: Front Uplight Floodlight Bank ----
    if (hasFloodlights) {
        const stanchionGeo = makeRoundedBox(0.28 * S, 0.92 * S, 0.28 * S, 0.04 * S, 1, 2.5);
        const housingGeo = makeRoundedBox(0.78 * S, 0.46 * S, 0.52 * S, 0.06 * S, 1, 2.5);
        const lensGeo = makeRoundedBox(0.62 * S, 0.30 * S, 0.08 * S, 0.02 * S, 1, 2.5);

        for (let fi = 0; fi < letterAnchors.length; fi++) {
            const a = letterAnchors[fi];
            const fz = a.cz + 2.25 * S;
            const fy = L.signBaseY - 1.15 * S + (a.baseY - L.signBaseY) * 0.4;
            const post = makeMesh(`floodlight_post_${fi + 1}`, stanchionGeo, matDark);
            post.position.set(a.cx, fy, fz);
            animGroup.add(post);

            const head = makeMesh(`floodlight_head_${fi + 1}`, housingGeo, matSteel);
            head.position.set(a.cx, fy + 0.52 * S, fz - 0.06 * S);
            head.rotation.x = -0.52;
            animGroup.add(head);

            const lens = makeMesh(`floodlight_lens_${fi + 1}`, lensGeo, matGlow, false);
            lens.position.set(a.cx, fy + 0.58 * S, fz - 0.28 * S);
            lens.rotation.x = -0.52;
            animGroup.add(lens);
        }
        stanchionGeo.dispose();
        housingGeo.dispose();
        lensGeo.dispose();
    }

    // ---- 6. Stylized Chaparral Shrubs, Coastal Cypress & Sandstone Outcrops ----
    const rockSpecs = [
        [-14.2, 2.75, 4.8, 1.55, 0.92, 1.25],
        [-9.8, 5.15, 3.6, 1.35, 0.85, 1.05],
        [11.4, 2.85, 4.4, 1.65, 0.98, 1.20],
        [14.2, 5.10, 1.8, 1.40, 0.88, 1.15],
        [-13.5, 7.60, -1.6, 1.50, 0.95, 1.18],
        [12.8, 7.55, -2.4, 1.48, 0.92, 1.22],
        [3.6, 5.18, 4.2, 1.18, 0.72, 0.95]
    ];
    for (let ri = 0; ri < rockSpecs.length; ri++) {
        const [rx, ry, rz, sx, sy, sz] = rockSpecs[ri];
        const rGeo = makeSmoothBlob(1.0 * S, { wSeg: 9, hSeg: 7, amp: 0.14, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + ri * 7 });
        const rock = makeMesh(`hillside_boulder_${ri + 1}`, rGeo, matRock);
        rock.position.set(rx * S, ry * S, rz * S);
        rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(rock);
        rGeo.dispose();
    }

    const bushSpecs = [
        [-15.2, 3.15, 3.2, 1.45, 1.05, 1.35, 0],
        [-12.2, 3.25, 5.1, 1.30, 0.95, 1.20, 1],
        [-6.4, 3.20, 5.4, 1.38, 0.98, 1.25, 0],
        [9.4, 3.18, 5.2, 1.42, 1.02, 1.32, 1],
        [14.8, 3.22, 3.1, 1.52, 1.10, 1.38, 0],
        [-13.8, 5.55, 2.1, 1.28, 0.96, 1.22, 1],
        [13.4, 5.55, 2.4, 1.32, 1.02, 1.26, 0],
        [-3.2, 5.50, 4.1, 1.22, 0.88, 1.15, 1],
        [5.8, 5.52, 3.9, 1.25, 0.92, 1.18, 0],
        [11.8, 9.75, -3.4, 1.40, 1.05, 1.28, 1],
        [2.4, 9.72, -4.1, 1.35, 0.98, 1.22, 0],
        [-14.6, 9.65, -2.8, 1.32, 1.02, 1.25, 1]
    ];
    for (let bi = 0; bi < bushSpecs.length; bi++) {
        const [bx, by, bz, sx, sy, sz, darkFlag] = bushSpecs[bi];
        const bGeo = makeSmoothBlob(0.95 * S, { wSeg: 9, hSeg: 7, amp: 0.16, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 83 + bi * 11 });
        const bush = makeMesh(`chaparral_bush_${bi + 1}`, bGeo, darkFlag ? matFoliageDark : matFoliage);
        bush.position.set(bx * S, by * S, bz * S);
        bush.rotation.y = rand() * Math.PI * 2;
        animGroup.add(bush);
        bGeo.dispose();
    }

    // ---- 7. Sockets & Colliders ----
    addSocket('front_entry', animGroup, [0, L.trailY + 0.25 * S, L.hillD * 0.48 + 0.45 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [L.towerX, tTopY + 2.75 * S, L.towerZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('overlook_mount', animGroup, [6.4 * S, L.trailY + 1.56 * S, L.hillD * 0.39], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(hillMeshes, { name: 'col_hillside_terrain', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(letterMeshes, { name: 'col_vinewood_letters', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerMeshes, { name: 'col_relay_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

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