// Asset: golden_monolith | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental 28m gilded monolith landmark with stepped sanctuary plinth, recessed portal, flying buttresses & celestial halo.

export const meta = {
    id: 'golden_monolith',
    name: 'Golden Monolith Landmark',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'monument', 'monolith', 'gold', 'obelisk', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_gold', options: ['imperial_gold', 'obsidian_gilt', 'alabaster_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.08, step: 0.04 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Golden Monolith',
            values: { colorway: 'imperial_gold', accentColor: '', spireRatio: 1.0, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Civic Sanctuary Slab',
            values: { colorway: 'alabaster_bronze', accentColor: '', spireRatio: 0.9, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Sovereign Monolith',
            values: { colorway: 'imperial_gold', accentColor: '#FFBE42', spireRatio: 1.15, tierSegments: 5, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Midnight Obsidian Beacon',
            values: { colorway: 'obsidian_gilt', accentColor: '#00E5FF', spireRatio: 1.05, tierSegments: 4, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Alabaster Spire',
            values: { colorway: 'alabaster_bronze', accentColor: '#FF9E2C', spireRatio: 0.95, tierSegments: 5, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_city_asphalt_road', 'golden_solar_plaza_fountain', 'golden_civic_archway', 'golden_ceremonial_lamp_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        makeLatheProfile, makeFaceted, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_gold', 'obsidian_gilt', 'alabaster_bronze'], 'imperial_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 3, 5, 4);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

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
        imperial_gold: { gold: '#D8A846', stone: '#363B45', dark: '#22262E', bronze: '#9E7432', glow: '#FF9E2C' },
        obsidian_gilt: { gold: '#C9963B', stone: '#262B35', dark: '#181C23', bronze: '#B8C4D0', glow: '#00E5FF' },
        alabaster_bronze: { gold: '#E0B85C', stone: '#E4DDD0', dark: '#4A4E58', bronze: '#8C6234', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tierSegments,
        stepW: 11.4 * S,
        stepD: 10.2 * S,
        stepH: 0.48 * S,
        plinthW: 10.0 * S,
        plinthD: 8.8 * S,
        plinthH: 1.56 * S,
        tier2W: 7.8 * S,
        tier2D: 6.6 * S,
        tier2H: 2.36 * S,
        slabW: 5.4 * S,
        slabD: 2.8 * S,
        slabH: 19.2 * S * spireRatio,
        slabTaper: 0.68,
        crownH: 3.4 * S * spireRatio,
        rHalo: 1.38 * S,
        rBeacon: 0.34 * S
    });

    const matGold = makeMat('mat_gm_gold', 'primary_surface', {
        color: pal.gold,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_gm_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.86,
        metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_gm_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.74,
        metalness: 0.12,
        microKind: 'stone'
    });
    const matBronze = makeMat('mat_gm_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_gm_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.62 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.62,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gm_gold) matByName.mat_gm_gold.color.set(p.gold);
        if (matByName.mat_gm_stone) matByName.mat_gm_stone.color.set(p.stone);
        if (matByName.mat_gm_dark) matByName.mat_gm_dark.color.set(p.dark);
        if (matByName.mat_gm_bronze) matByName.mat_gm_bronze.color.set(p.bronze);
        if (matByName.mat_gm_beacon) {
            matByName.mat_gm_beacon.color.set(g);
            setDayEmissive(matByName.mat_gm_beacon, g, 0.32);
            setNightEmissive(matByName.mat_gm_beacon, g, 1.62);
        }
    });

    const baseStep = markNamedPart(makeMesh(
        'monolith_base_step',
        makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.10 * S, 1, 2.4),
        matStone
    ));
    baseStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinthY0 = L.stepH - 0.03 * S;
    const plinth = markNamedPart(makeMesh(
        'monolith_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.45),
        matDark
    ));
    plinth.position.set(0, plinthY0 + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTopY = plinthY0 + L.plinthH;
    const plinthTrim = makeMesh(
        'monolith_plinth_cap_trim',
        makeRoundedBox(L.plinthW + 0.26 * S, 0.22 * S, L.plinthD + 0.26 * S, 0.06 * S, 1, 2.4),
        matBronze
    );
    plinthTrim.position.set(0, plinthTopY - 0.09 * S, 0);
    animGroup.add(plinthTrim);

    const tier2Y0 = plinthTopY - 0.03 * S;
    const tier2 = markNamedPart(makeMesh(
        'monolith_plinth_tier2',
        makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.14 * S, 2, 2.45, 0.94),
        matStone
    ));
    tier2.position.set(0, tier2Y0 + L.tier2H * 0.5, 0);
    animGroup.add(tier2);

    const tier2TopY = tier2Y0 + L.tier2H;
    const tier2Cornice = makeMesh(
        'monolith_tier2_cornice',
        makeRoundedBox(L.tier2W + 0.34 * S, 0.32 * S, L.tier2D + 0.34 * S, 0.07 * S, 1, 2.4),
        matGold
    );
    tier2Cornice.position.set(0, tier2TopY - 0.12 * S, 0);
    animGroup.add(tier2Cornice);

    const entryPortal = markNamedPart(makeMesh(
        'monolith_entry_portal',
        makeRecessedPanel(2.6 * S, 1.92 * S, 0.72 * S, 0.30 * S, 0.48 * S, 0.05 * S, { face: '+z' }),
        matDark
    ));
    entryPortal.position.set(0, tier2Y0 + 0.96 * S, L.tier2D * 0.5 + 0.08 * S);
    animGroup.add(entryPortal);

    const entryLintel = makeMesh(
        'monolith_entry_lintel',
        makeRoundedBox(3.1 * S, 0.28 * S, 0.88 * S, 0.05 * S, 1, 2.4),
        matGold
    );
    entryLintel.position.set(0, tier2Y0 + 2.02 * S, L.tier2D * 0.5 + 0.12 * S);
    animGroup.add(entryLintel);

    for (let si = 0; si < 2; si++) {
        const sw = (3.4 + si * 0.65) * S;
        const sd = (0.72 + si * 0.56) * S;
        const sh = (0.34 - si * 0.04) * S;
        const st = makeMesh(`monolith_entry_step_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.04 * S, 1, 2.4), matStone);
        st.position.set(0, plinthTopY - 0.28 * S - si * 0.32 * S, L.tier2D * 0.5 + 0.55 * S + si * 0.38 * S);
        animGroup.add(st);
    }

    const rearAltar = markNamedPart(makeMesh(
        'monolith_rear_altar_recess',
        makeRecessedPanel(2.8 * S, 1.72 * S, 0.56 * S, 0.26 * S, 0.34 * S, 0.05 * S, { face: '-z' }),
        matDark
    ));
    rearAltar.position.set(0, tier2Y0 + 0.96 * S, -(L.tier2D * 0.5 + 0.06 * S));
    animGroup.add(rearAltar);

    const matPlaque = makeCanvasDecal('mat_gm_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1F27';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.18, h * 0.5, h * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.gold;
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SOLARIS MONOLITH', w * 0.58, h * 0.42, w * 0.62);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.32, h * 0.68, w * 0.52, 12);
    }, {
        width: 512,
        height: 192,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.18,
        nightUseAccent: true
    });
    mountSurfaceDecal('monolith_plaque_sign', tier2, matPlaque, [2.7 * S, 0.72 * S], {
        face: '+z',
        offsetUV: [0, 0.88 * S],
        surfaceOffset: 0.022 * S,
        parent: animGroup
    });

    const matRearGlyph = makeCanvasDecal('mat_gm_rear_glyph', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D2129';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.76, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.24, h * 0.5);
        ctx2d.closePath();
        ctx2d.stroke();
    }, {
        width: 256,
        height: 256,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });
    mountSurfaceDecal('monolith_rear_plaque', rearAltar, matRearGlyph, [1.2 * S, 1.05 * S], {
        face: '-z',
        offsetUV: [0, 0],
        surfaceOffset: 0.020 * S,
        insideRecess: true,
        recessDepth: 0.34 * S,
        parent: animGroup
    });

    const slabY0 = tier2TopY - 0.05 * S;
    const slab = markNamedPart(makeMesh(
        'monolith_main_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.16 * S, 2, 2.55, L.slabTaper)),
        matGold
    ));
    slab.position.set(0, slabY0 + L.slabH * 0.5, 0);
    animGroup.add(slab);

    const spineGeo = makeRoundedBox(0.58 * S, L.slabH * 0.94, L.slabD * 0.62, 0.08 * S, 1, 2.45, 0.72);
    for (const sx of [-1, 1]) {
        const spine = markNamedPart(makeMesh(`monolith_core_spine_${sx > 0 ? 'l' : 'r'}`, spineGeo, matDark));
        spine.position.set(sx * (L.slabW * 0.44), slabY0 + L.slabH * 0.47, 0);
        spine.rotation.z = sx * 0.045;
        animGroup.add(spine);
    }
    spineGeo.dispose();

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.slabW * 0.50) * (1 - (1 - L.slabTaper) * t) + 0.06 * S,
        slabY0 + 1.4 * S,
        slabY0 + L.slabH - 1.4 * S,
        { turns: 1.25, samples: 30, thickness: 0.14 * S, width: 0.34 * S, embed: 0.03 * S, profile: 'strap' }
    );
    animGroup.add(markNamedPart(makeMesh('monolith_helical_conduit', ribbonGeo, matBronze)));
    ribbonGeo.dispose();

    const pilGeo = makeRoundedBox(0.62 * S, L.tier2H - 0.18 * S, 0.62 * S, 0.08 * S, 1, 2.4);
    const bolGeo = makeRoundedBox(0.46 * S, 0.96 * S, 0.46 * S, 0.06 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`monolith_corner_pilaster_${tag}`, pilGeo, matDark);
            pil.position.set(sx * (L.tier2W * 0.47), tier2Y0 + L.tier2H * 0.5 - 0.04 * S, sz * (L.tier2D * 0.47));
            animGroup.add(pil);
            const bol = makeMesh(`monolith_plinth_bollard_${tag}`, bolGeo, matBronze);
            bol.position.set(sx * (L.plinthW * 0.45), plinthTopY + 0.44 * S, sz * (L.plinthD * 0.45));
            animGroup.add(bol);
        }
    }
    pilGeo.dispose();
    bolGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(
                `monolith_buttress_${tag}`,
                [sx * (L.tier2W * 0.41), tier2TopY - 0.08 * S, sz * (L.tier2D * 0.34)],
                [sx * (L.slabW * 0.41), slabY0 + L.slabH * 0.24, sz * (L.slabD * 0.34)],
                [0.24 * S, 0.18 * S],
                matBronze,
                { embed: 0.08 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    const bandGeo = makeRoundedBox(1, 0.30 * S, 1, 0.06 * S, 1, 2.4);
    const slitGeo = makeRoundedBox(0.42 * S, 1.15 * S, 0.16 * S, 0.04 * S, 1, 2.4);
    for (let bi = 1; bi <= L.tierSegments; bi++) {
        const t = bi / (L.tierSegments + 1);
        const yBand = slabY0 + L.slabH * t;
        const scaleAtT = 1 - (1 - L.slabTaper) * t;
        const bw = L.slabW * scaleAtT + 0.28 * S;
        const bd = L.slabD * scaleAtT + 0.28 * S;
        const band = makeMesh(`monolith_tier_band_${bi}`, bandGeo, matBronze);
        band.scale.set(bw, 1, bd);
        band.position.set(0, yBand, 0);
        animGroup.add(band);

        const zd = L.slabD * 0.5 * scaleAtT + 0.04 * S;
        for (const sz of [-1, 1]) {
            const slit = makeMesh(`monolith_glyph_slit_${bi}_${sz > 0 ? 'f' : 'b'}`, slitGeo, matGlow, false);
            slit.position.set(0, yBand + 0.85 * S, sz * zd);
            animGroup.add(slit);
        }
    }
    bandGeo.dispose();
    slitGeo.dispose();

    const slabTopY = slabY0 + L.slabH;
    const topW = L.slabW * L.slabTaper;
    const topD = L.slabD * L.slabTaper;

    const crownCollar = markNamedPart(makeMesh(
        'monolith_crown_collar',
        makeRoundedBox(topW + 0.36 * S, 0.52 * S, topD + 0.36 * S, 0.08 * S, 1, 2.4),
        matDark
    ));
    crownCollar.position.set(0, slabTopY - 0.14 * S, 0);
    animGroup.add(crownCollar);

    const apexGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(topW * 0.92, L.crownH * 0.72, topD * 0.88, 0.10 * S, 1, 2.2, 0.26)));
    const crownApex = markNamedPart(makeMesh('monolith_crown_apex', apexGeo, matGold));
    crownApex.position.set(0, slabTopY + L.crownH * 0.34, 0);
    animGroup.add(crownApex);
    apexGeo.dispose();

    const haloCenterY = slabTopY + L.crownH * 0.86 + L.rHalo * 0.65;
    const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.16 * S, 8, 24);
    const crownHalo = markNamedPart(makeMesh('monolith_crown_halo', haloGeo, matGold));
    crownHalo.position.set(0, haloCenterY, 0);
    animGroup.add(crownHalo);
    haloGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `monolith_halo_cradle_${sx > 0 ? 'l' : 'r'}`,
            [sx * (topW * 0.36), slabTopY + 0.08 * S, 0],
            [sx * (L.rHalo * 0.92), haloCenterY - L.rHalo * 0.38, 0],
            [0.14 * S, 0.11 * S],
            matBronze,
            { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
        );
    }

    makeStrutBetween(
        'monolith_beacon_spindle',
        [0, slabTopY + L.crownH * 0.62, 0],
        [0, haloCenterY, 0],
        [0.11 * S, 0.08 * S],
        matBronze,
        { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
    );
    const beaconGeo = new THREE.SphereGeometry(L.rBeacon, 12, 8);
    const beacon = markNamedPart(makeMesh('monolith_aviation_beacon', beaconGeo, matGlow, false));
    beacon.position.set(0, haloCenterY, 0);
    animGroup.add(beacon);
    beaconGeo.dispose();

    const gantryX = L.tier2W * 0.5 - 0.58 * S;
    const mastH = 6.2 * S;
    const gantryMast = markNamedPart(makeMesh(
        'monolith_side_gantry_mast',
        makeRoundedBox(0.36 * S, mastH, 0.36 * S, 0.06 * S, 1, 2.4, 0.78),
        matDark
    ));
    gantryMast.position.set(gantryX, tier2TopY + mastH * 0.5 - 0.08 * S, 0.65 * S);
    animGroup.add(gantryMast);

    for (const [gi, gy] of [[1, tier2TopY + 2.2 * S], [2, tier2TopY + 4.8 * S]]) {
        makeStrutBetween(
            `monolith_side_gantry_strut_${gi}`,
            [gantryX, gy, 0.65 * S],
            [L.slabW * 0.43, gy + 0.35 * S, 0.40 * S],
            [0.11 * S, 0.10 * S],
            matBronze,
            { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const vaneProfile = [
        [0, 0], [0.22 * S, 0.06 * S], [0.14 * S, 0.45 * S], [0.36 * S, 0.72 * S], [0.10 * S, 1.15 * S], [0, 1.38 * S]
    ];
    const vaneGeo = makeLatheProfile(vaneProfile, 8);
    const gantryVane = markNamedPart(makeMesh('monolith_side_gantry_vane', vaneGeo, matGold));
    gantryVane.position.set(gantryX, tier2TopY + mastH - 0.12 * S, 0.65 * S);
    animGroup.add(gantryVane);
    vaneGeo.dispose();

    const sideStele = markNamedPart(makeMesh(
        'monolith_side_stele',
        makeRoundedBox(0.68 * S, 2.45 * S, 1.35 * S, 0.08 * S, 1, 2.4, 0.84),
        matStone
    ));
    sideStele.position.set(-(L.tier2W * 0.5 - 0.62 * S), tier2TopY + 1.18 * S, -0.45 * S);
    animGroup.add(sideStele);

    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.56 * S, 0.92 * S, 0.56 * S, 0.08 * S, 1, 2.4);
        const lensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const tag = `${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
            const post = makeMesh(`monolith_floodlight_${tag}`, lampGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.05 * S });
            animGroup.add(post);
            const lens = makeMesh(`monolith_flood_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.54 * S, post.position.z);
            animGroup.add(lens);
        }
        const gantryLamp = makeMesh('monolith_gantry_beacon_lens', lensGeo, matGlow, false);
        gantryLamp.position.set(gantryX, tier2TopY + mastH + 1.30 * S, 0.65 * S);
        animGroup.add(gantryLamp);
        lampGeo.dispose();
        lensGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, plinthTopY, L.tier2D * 0.5 + 0.75 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, haloCenterY + L.rHalo + 0.28 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([baseStep, plinth, tier2], { name: 'col_monolith_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([slab, crownApex, crownHalo], { name: 'col_monolith_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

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