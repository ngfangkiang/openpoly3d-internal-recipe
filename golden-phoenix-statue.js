// Asset: golden_phoenix_statue | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental 25m rising golden phoenix landmark on a stepped ceremonial plinth with layered plumage, tail streamers, and night ember beacons.

export const meta = {
    id: 'golden_phoenix_statue',
    name: 'Golden Phoenix Statue',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'monument', 'statue', 'phoenix', 'gold', 'plaza', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_gold', options: ['imperial_gold', 'obsidian_ember', 'ivory_celestial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        plumeTier: { type: 'select', group: 'structure', default: 'royal_fan', options: ['royal_fan', 'streamlined'] },
        hasBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Gold Phoenix',
            values: { colorway: 'imperial_gold', accentColor: '', wingSpread: 1.0, plumeTier: 'royal_fan', hasBraziers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Celestial Plaza Shrine',
            values: { colorway: 'ivory_celestial', accentColor: '', wingSpread: 0.85, plumeTier: 'streamlined', hasBraziers: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Solar Monument',
            values: { colorway: 'imperial_gold', accentColor: '', wingSpread: 1.15, plumeTier: 'royal_fan', hasBraziers: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Obsidian Ember Night',
            values: { colorway: 'obsidian_ember', accentColor: '#FF9E2C', wingSpread: 1.05, plumeTier: 'royal_fan', hasBraziers: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Azure Crest Streamlined',
            values: { colorway: 'obsidian_ember', accentColor: '#00E5FF', wingSpread: 1.1, plumeTier: 'streamlined', hasBraziers: false, nightMode: false, scale: 0.98 }
        }
    },
    relatedAssets: ['golden_solar_obelisk', 'ceremonial_plaza_fountain', 'gilded_lantern_colonnade', 'imperial_archway_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeFeatherGeo, makeFaceted,
        makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_gold', 'obsidian_ember', 'ivory_celestial'], 'imperial_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpread = clamp(options.wingSpread, 0.85, 1.15, 1.0);
    const plumeTier = pick(options.plumeTier, ['royal_fan', 'streamlined'], 'royal_fan');
    const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpread, plumeTier, hasBraziers, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        imperial_gold: {
            gold: '#E3B24C',
            brass: '#B8842E',
            trim: '#F5D47A',
            stone: '#E5DED0',
            dark: '#3D434D',
            gem: '#C93B4B',
            glow: '#FF9E2C'
        },
        obsidian_ember: {
            gold: '#D69A3A',
            brass: '#8C5B24',
            trim: '#F0BC5E',
            stone: '#363C47',
            dark: '#1F232B',
            gem: '#FF5733',
            glow: '#FF7B1C'
        },
        ivory_celestial: {
            gold: '#DFBA62',
            brass: '#A98A46',
            trim: '#FFF2C2',
            stone: '#F0ECE2',
            dark: '#5C6470',
            gem: '#2F6FD6',
            glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_gold;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isRoyal = plumeTier === 'royal_fan';

    const L = strictLayout({
        S,
        wingSpread,
        stepW: 11.4 * S,
        stepH: 0.72 * S,
        plinthW: 9.8 * S,
        plinthH: 1.75 * S,
        tier2W: 7.2 * S,
        tier2H: 3.1 * S,
        drumH: 3.0 * S,
        rDrumBase: 2.55 * S,
        rDrumWaist: 1.85 * S,
        rDrumTop: 2.28 * S,
        rPerch: 1.45 * S,
        wingSpanHalf: 8.6 * S * wingSpread,
        wingTipY: 23.6 * S
    });

    const plinthTopY = L.stepH + L.plinthH - 0.04 * S;
    const tier2TopY = plinthTopY + L.tier2H - 0.04 * S;
    const drumTopY = tier2TopY + L.drumH - 0.04 * S;
    const perchCenterY = drumTopY + L.rPerch * 0.68;

    const matStone = makeMat('mat_phx_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoMode: 'warm'
    });
    const matDark = makeMat('mat_phx_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.86, metalness: 0.04, aoMode: 'cool'
    });
    const matGold = makeMat('mat_phx_gold', 'primary_surface', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92,
        microTexture: true, microKind: 'metal', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_phx_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.31, metalness: 0.54, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_phx_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoMode: 'warm'
    });
    const matGem = makeMat('mat_phx_gem', 'glass_clear', {
        color: pal.gem, roughness: 0.10, metalness: 0.25
    });
    const matGlow = makeMat('mat_phx_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_phx_stone) matByName.mat_phx_stone.color.set(p.stone);
        if (matByName.mat_phx_dark) matByName.mat_phx_dark.color.set(p.dark);
        if (matByName.mat_phx_gold) matByName.mat_phx_gold.color.set(p.gold);
        if (matByName.mat_phx_brass) matByName.mat_phx_brass.color.set(p.brass);
        if (matByName.mat_phx_trim) matByName.mat_phx_trim.color.set(p.trim);
        if (matByName.mat_phx_gem) matByName.mat_phx_gem.color.set(p.gem);
        if (matByName.mat_phx_glow) {
            matByName.mat_phx_glow.color.set(g);
            setDayEmissive(matByName.mat_phx_glow, g, 0.42);
            setNightEmissive(matByName.mat_phx_glow, g, 1.65);
        }
    });

    // ---- 1. Monumental Stepped Plinth & Ceremonial Pedestal ----
    const plinthGroup = new THREE.Group();
    plinthGroup.name = 'phoenix_plinth_group';
    animGroup.add(plinthGroup);

    const baseStep = markNamedPart(makeMesh(
        'phoenix_base_step',
        makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.12 * S, 2, 2.5),
        matDark
    ));
    baseStep.position.set(0, L.stepH * 0.5, 0);
    plinthGroup.add(baseStep);

    const plinthTier1 = markNamedPart(makeMesh(
        'phoenix_plinth_tier1',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, 2.5, 0.96),
        matStone
    ));
    plinthTier1.position.set(0, L.stepH + L.plinthH * 0.5 - 0.04 * S, 0);
    plinthGroup.add(plinthTier1);

    const tier1Cap = makeMesh(
        'phoenix_tier1_cap',
        makeRoundedBox(L.plinthW + 0.24 * S, 0.24 * S, L.plinthW + 0.24 * S, 0.06 * S, 1, 2.5),
        matBrass
    );
    tier1Cap.position.set(0, plinthTopY - 0.08 * S, 0);
    plinthGroup.add(tier1Cap);

    const plinthTier2 = markNamedPart(makeMesh(
        'phoenix_plinth_tier2',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.16 * S, 2, 2.5, 0.90)),
        matStone
    ));
    plinthTier2.position.set(0, plinthTopY + L.tier2H * 0.5 - 0.04 * S, 0);
    plinthGroup.add(plinthTier2);

    const tier2Cornice = makeMesh(
        'phoenix_tier2_cornice',
        makeRoundedBox(L.tier2W * 0.96 + 0.42 * S, 0.36 * S, L.tier2W * 0.96 + 0.42 * S, 0.08 * S, 2, 2.5),
        matBrass
    );
    tier2Cornice.position.set(0, tier2TopY - 0.14 * S, 0);
    plinthGroup.add(tier2Cornice);

    const frontAlcove = markNamedPart(makeMesh(
        'phoenix_front_alcove',
        makeRecessedPanel(2.55 * S, 1.85 * S, 0.68 * S, 0.28 * S, 0.42 * S, 0.05 * S),
        matDark
    ));
    frontAlcove.position.set(0, plinthTopY + 0.96 * S, L.tier2W * 0.49 + 0.04 * S);
    plinthGroup.add(frontAlcove);

    const rearAlcove = makeMesh(
        'phoenix_rear_alcove',
        makeRecessedPanel(2.35 * S, 1.65 * S, 0.58 * S, 0.26 * S, 0.34 * S, 0.05 * S, { upAxis: '-z' }),
        matDark
    );
    rearAlcove.position.set(0, plinthTopY + 0.96 * S, -(L.tier2W * 0.49 + 0.04 * S));
    plinthGroup.add(rearAlcove);

    const matPlaque = makeCanvasDecal('mat_phx_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(28, 28, w - 56, h - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 42);
        ctx2d.lineTo(w * 0.5 + 32, 74);
        ctx2d.lineTo(w * 0.5, 92);
        ctx2d.lineTo(w * 0.5 - 32, 74);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SOLAR PHOENIX', w * 0.5, h * 0.68, w - 96);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('phoenix_plaque_sign', plinthTier2, matPlaque, [2.85 * S, 0.95 * S], {
        face: '+z', offsetUV: [0, 0.92 * S], surfaceOffset: 0.025 * S, parent: plinthGroup
    });

    const pilGeo = makeRoundedBox(0.62 * S, L.tier2H - 0.30 * S, 0.62 * S, 0.09 * S, 1, 2.5);
    const bolGeo = makeRoundedBox(0.42 * S, 0.88 * S, 0.42 * S, 0.07 * S, 1, 2.5);
    const sideReliefGeo = makeRecessedPanel(0.45 * S, 1.55 * S, 2.2 * S, 0.22 * S, 0.24 * S, 0.04 * S, { upAxis: '+x' });
    const sideReliefGeoL = makeRecessedPanel(0.45 * S, 1.55 * S, 2.2 * S, 0.22 * S, 0.24 * S, 0.04 * S, { upAxis: '-x' });
    for (const sx of [-1, 1]) {
        const rel = makeMesh(`phoenix_side_relief_${sx > 0 ? 'l' : 'r'}`, sx > 0 ? sideReliefGeo : sideReliefGeoL, matDark);
        rel.position.set(sx * (L.tier2W * 0.49 + 0.02 * S), plinthTopY + 1.35 * S, 0);
        plinthGroup.add(rel);
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`phoenix_corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matDark);
            pil.position.set(sx * (L.tier2W * 0.45), plinthTopY + L.tier2H * 0.48, sz * (L.tier2W * 0.45));
            plinthGroup.add(pil);
            const bol = makeMesh(`phoenix_step_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bolGeo, matBrass);
            bol.position.set(sx * (L.stepW * 0.46), L.stepH + 0.36 * S, sz * (L.stepW * 0.46));
            plinthGroup.add(bol);
        }
    }
    pilGeo.dispose(); bolGeo.dispose(); sideReliefGeo.dispose(); sideReliefGeoL.dispose();

    const drumPts = [
        [0, 0],
        [L.rDrumBase, 0],
        [L.rDrumBase * 0.96, L.drumH * 0.14],
        [L.rDrumBase * 0.84, L.drumH * 0.26],
        [L.rDrumWaist, L.drumH * 0.52],
        [L.rDrumWaist * 1.04, L.drumH * 0.74],
        [L.rDrumTop, L.drumH * 0.88],
        [L.rDrumTop * 1.06, L.drumH * 0.95],
        [L.rDrumTop * 0.92, L.drumH],
        [0, L.drumH]
    ];
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumPts, 18, null, 38));
    const pedestalDrum = markNamedPart(makeMesh('phoenix_pedestal_drum', drumGeo, matDark));
    pedestalDrum.position.set(0, tier2TopY - 0.04 * S, 0);
    plinthGroup.add(pedestalDrum);
    drumGeo.dispose();

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => {
            const waist = Math.sin(t * Math.PI);
            return (L.rDrumBase * (1 - 0.14 * t) - 0.55 * S * waist) + 0.08 * S;
        },
        tier2TopY + 0.32 * S,
        drumTopY - 0.28 * S,
        { turns: 1.35, samples: 28, thickness: 0.14 * S, width: 0.34 * S, embed: 0.03 * S }
    );
    plinthGroup.add(markNamedPart(makeMesh('phoenix_drum_solar_ribbon', ribbonGeo, matGold)));
    ribbonGeo.dispose();

    if (hasBraziers) {
        const bowlPts = [
            [0, 0],
            [0.44 * S, 0],
            [0.36 * S, 0.26 * S],
            [0.24 * S, 0.56 * S],
            [0.58 * S, 0.92 * S],
            [0.64 * S, 1.12 * S],
            [0.46 * S, 1.12 * S],
            [0.34 * S, 0.88 * S],
            [0, 0.86 * S]
        ];
        const bowlGeo = makeLatheProfile(bowlPts, 12, null, 36);
        const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.32 * S, 0)));
        for (const [bx, bz, tag] of [[-0.82, 0.82, 'rf'], [0.82, 0.82, 'lf'], [-0.82, -0.82, 'rb'], [0.82, -0.82, 'lb']]) {
            const brazier = new THREE.Group();
            brazier.name = `phoenix_brazier_${tag}`;
            const bowl = makeMesh(`phoenix_brazier_bowl_${tag}`, bowlGeo, matBrass);
            const ember = makeMesh(`phoenix_brazier_flame_${tag}`, emberGeo, matGlow, false);
            ember.scale.set(0.9, 1.55, 0.9);
            ember.position.set(0, 1.24 * S, 0);
            brazier.add(bowl, ember);
            placeOnPlinth(brazier, plinthTier1, { xRatio: bx, zRatio: bz, margin: 0.42 * S, embed: 0.05 * S });
            plinthGroup.add(brazier);
        }
        bowlGeo.dispose(); emberGeo.dispose();
    }

    // ---- 2. Perch Orb, Talons & Sculpted Phoenix Body ----
    const statueGroup = new THREE.Group();
    statueGroup.name = 'phoenix_statue_body_group';
    animGroup.add(statueGroup);

    const perchGeo = makeSmoothBlob(L.rPerch, {
        wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.2, scaleX: 1.08, scaleY: 0.84, scaleZ: 1.04, seed: 17
    });
    const perchOrb = markNamedPart(makeMesh('phoenix_perch_orb', perchGeo, matBrass));
    perchOrb.position.set(0, perchCenterY, 0);
    statueGroup.add(perchOrb);
    perchGeo.dispose();

    const cradleGeo = new THREE.TorusGeometry(L.rPerch * 0.98, 0.18 * S, 8, 20);
    cradleGeo.rotateX(Math.PI * 0.5);
    const perchRing = makeMesh('phoenix_perch_collar', cradleGeo, matGold);
    perchRing.position.set(0, drumTopY + 0.14 * S, 0);
    statueGroup.add(perchRing);
    cradleGeo.dispose();

    const torsoBaseY = perchCenterY + L.rPerch * 1.15;
    const torsoPath = [
        [0, torsoBaseY - 0.35 * S, -1.15 * S],
        [0, torsoBaseY + 1.25 * S, -0.35 * S],
        [0, torsoBaseY + 3.05 * S, 0.45 * S],
        [0, torsoBaseY + 4.75 * S, 0.72 * S],
        [0, torsoBaseY + 5.75 * S, 0.52 * S]
    ];
    const torsoStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.62 * S, scaleY: 0.56 * S },
        { t: 0.28, profile: 'circle', scaleX: 1.28 * S, scaleY: 1.12 * S },
        { t: 0.62, profile: 'circle', scaleX: 1.56 * S, scaleY: 1.48 * S },
        { t: 0.86, profile: 'circle', scaleX: 1.18 * S, scaleY: 1.12 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.72 * S, scaleY: 0.68 * S }
    ];
    const torsoGeo = bakeConvexEdgeHighlight(makeLoftSurface(torsoPath, torsoStations, {
        tubularSeg: 18, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
    }));
    const phoenixTorso = markNamedPart(makeMesh('phoenix_torso', torsoGeo, matGold));
    statueGroup.add(phoenixTorso);
    torsoGeo.dispose();

    const keelGeo = makeFeatherGeo(3.2 * S, 1.55 * S, 0.42 * S, {
        segL: 5, ringPts: 6, droop: 0.24, style: 'plume_phoenix'
    });
    const chestPlume = makeMesh('phoenix_chest_keel', keelGeo, matTrim);
    chestPlume.position.set(0, torsoBaseY + 4.25 * S, 1.52 * S);
    chestPlume.rotation.set(Math.PI * 0.44, 0, 0);
    statueGroup.add(chestPlume);
    keelGeo.dispose();

    const heartBezelGeo = new THREE.TorusGeometry(0.56 * S, 0.11 * S, 8, 16);
    const heartBezel = makeMesh('phoenix_solar_bezel', heartBezelGeo, matBrass);
    heartBezel.position.set(0, torsoBaseY + 3.62 * S, 1.78 * S);
    heartBezel.rotation.set(-0.22, 0, 0);
    const heartGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.46 * S, 0)));
    const heartGem = markNamedPart(makeMesh('phoenix_solar_heart', heartGemGeo, matGlow, false));
    heartGem.scale.set(0.95, 1.25, 0.55);
    heartGem.position.set(0, torsoBaseY + 3.62 * S, 1.82 * S);
    heartGem.rotation.set(-0.22, 0, 0);
    statueGroup.add(heartBezel, heartGem);
    heartBezelGeo.dispose(); heartGemGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const legPts = [
            [sgn * 0.85 * S, torsoBaseY + 1.45 * S, -0.05 * S],
            [sgn * 0.96 * S, torsoBaseY + 0.15 * S, -0.35 * S],
            [sgn * 0.82 * S, perchCenterY + L.rPerch * 0.52, 0.22 * S]
        ];
        const legGeo = makeTaperedTube(legPts, [0.48 * S, 0.30 * S, 0.24 * S], 10, 8);
        statueGroup.add(markNamedPart(makeMesh(`phoenix_leg_${tag}`, legGeo, matBrass)));
        legGeo.dispose();

        const footOrigin = [sgn * 0.82 * S, perchCenterY + L.rPerch * 0.52, 0.22 * S];
        for (const [ci, angDeg, clawLen] of [[1, -28, 0.92 * S], [2, 0, 1.08 * S], [3, 28, 0.90 * S], [4, 180, 0.72 * S]]) {
            const rad = (angDeg * Math.PI) / 180;
            const dx = Math.sin(rad);
            const dz = Math.cos(rad);
            const clawPts = [
                footOrigin,
                [footOrigin[0] + dx * clawLen * 0.55, footOrigin[1] - 0.08 * S, footOrigin[2] + dz * clawLen * 0.55],
                [footOrigin[0] + dx * clawLen, footOrigin[1] - 0.52 * S, footOrigin[2] + dz * clawLen]
            ];
            const clawGeo = makeTaperedTube(clawPts, [0.15 * S, 0.11 * S, 0.03 * S], 6, 6);
            statueGroup.add(makeMesh(`phoenix_claw_${tag}_${ci}`, clawGeo, matTrim));
            clawGeo.dispose();
        }
    }

    // ---- 3. Graceful S-Curved Neck, Head, Beak, Eyes & Imperial Crest ----
    const neckBaseY = torsoBaseY + 5.15 * S;
    const neckPts = [
        [0, neckBaseY, 0.52 * S],
        [0, neckBaseY + 1.45 * S, 0.95 * S],
        [0.06 * S, neckBaseY + 2.95 * S, 0.62 * S],
        [0.14 * S, neckBaseY + 4.25 * S, 1.05 * S],
        [0.18 * S, neckBaseY + 4.85 * S, 1.42 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, [0.84 * S, 0.68 * S, 0.54 * S, 0.48 * S, 0.46 * S], 14, 10);
    statueGroup.add(markNamedPart(makeMesh('phoenix_neck', neckGeo, matGold)));
    neckGeo.dispose();

    const hackleGeo = makeFeatherGeo(1.45 * S, 0.52 * S, 0.16 * S, { segL: 4, ringPts: 6, droop: 0.2, style: 'plume_phoenix' });
    for (let hi = 0; hi < 5; hi++) {
        const t = hi / 4;
        const hx = 0.04 * S * hi;
        const hy = neckBaseY + (0.85 + t * 3.2) * S;
        const hz = (0.35 - t * 0.05) * S;
        const hackle = makeMesh(`phoenix_neck_hackle_${hi + 1}`, hackleGeo, hi % 2 === 0 ? matTrim : matBrass);
        hackle.position.set(hx, hy, hz);
        hackle.rotation.set(-0.55 - t * 0.25, Math.PI, 0);
        statueGroup.add(hackle);
    }
    hackleGeo.dispose();

    const headGroup = new THREE.Group();
    headGroup.name = 'phoenix_head_group';
    headGroup.position.set(0.18 * S, neckBaseY + 4.92 * S, 1.48 * S);
    headGroup.rotation.set(-0.08, 0.14, 0);
    statueGroup.add(headGroup);

    const skullGeo = makeSmoothBlob(0.76 * S, {
        wSeg: 12, hSeg: 10, amp: 0.06, freq: 2.0, scaleX: 0.88, scaleY: 0.92, scaleZ: 1.24, seed: 42
    });
    headGroup.add(markNamedPart(makeMesh('phoenix_head_skull', skullGeo, matGold)));
    skullGeo.dispose();

    const upperBeakGeo = makeTaperedTube([
        [0, 0.12 * S, 0.55 * S],
        [0, 0.04 * S, 1.38 * S],
        [0, -0.34 * S, 1.98 * S]
    ], [0.34 * S, 0.20 * S, 0.03 * S], 8, 8);
    headGroup.add(markNamedPart(makeMesh('phoenix_beak_upper', upperBeakGeo, matTrim)));
    upperBeakGeo.dispose();

    const lowerBeakGeo = makeTaperedTube([
        [0, -0.18 * S, 0.45 * S],
        [0, -0.34 * S, 1.18 * S],
        [0, -0.44 * S, 1.56 * S]
    ], [0.24 * S, 0.14 * S, 0.03 * S], 6, 6);
    headGroup.add(makeMesh('phoenix_beak_lower', lowerBeakGeo, matBrass));
    lowerBeakGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(0.19 * S, 10, 8);
    const browGeo = makeTaperedTube([
        [0, 0.08 * S, -0.18 * S],
        [0, 0.14 * S, 0.16 * S],
        [0, 0.02 * S, 0.42 * S]
    ], [0.06 * S, 0.09 * S, 0.05 * S], 6, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eye = makeMesh(`phoenix_eye_${tag}`, eyeGeo, matGem, false);
        eye.position.set(sgn * 0.52 * S, 0.14 * S, 0.42 * S);
        const brow = makeMesh(`phoenix_brow_${tag}`, browGeo, matTrim);
        brow.position.set(sgn * 0.50 * S, 0.26 * S, 0.36 * S);
        brow.rotation.y = sgn * 0.22;
        headGroup.add(eye, brow);
    }
    eyeGeo.dispose(); browGeo.dispose();

    const crestSpecs = [
        { name: 'phoenix_crest_center', len: 3.1 * S, w: 0.58 * S, rot: [0.58, Math.PI, 0], pos: [0, 0.55 * S, 0.05 * S], mat: matTrim },
        { name: 'phoenix_crest_l', len: 2.55 * S, w: 0.48 * S, rot: [0.42, Math.PI - 0.32, -0.18], pos: [0.26 * S, 0.46 * S, -0.05 * S], mat: matGold },
        { name: 'phoenix_crest_r', len: 2.35 * S, w: 0.45 * S, rot: [0.38, Math.PI + 0.36, 0.22], pos: [-0.26 * S, 0.44 * S, -0.08 * S], mat: matGold }
    ];
    for (const cs of crestSpecs) {
        const cGeo = makeFeatherGeo(cs.len, cs.w, 0.14 * S, { segL: 5, ringPts: 6, droop: 0.22, style: 'plume_phoenix' });
        const cMesh = makeMesh(cs.name, cGeo, cs.mat);
        cMesh.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
        cMesh.rotation.set(cs.rot[0], cs.rot[1], cs.rot[2]);
        headGroup.add(cMesh);
        cGeo.dispose();
    }

    // ---- 4. Optional Imperial Solar Halo (Royal Fan Structure Variant) ----
    if (isRoyal) {
        const haloY = torsoBaseY + 6.9 * S;
        const haloZ = -1.15 * S;
        const rHalo = 3.65 * S;
        const haloGeo = new THREE.TorusGeometry(rHalo, 0.22 * S, 8, 24);
        const haloRing = markNamedPart(makeMesh('phoenix_solar_halo', haloGeo, matTrim));
        haloRing.position.set(0, haloY, haloZ);
        statueGroup.add(haloRing);
        haloGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.24 * S, 1.35 * S, 4)));
        for (let si = 0; si < 8; si++) {
            const ang = (si / 8) * Math.PI * 2;
            const spike = makeMesh(`phoenix_halo_ray_${si + 1}`, spikeGeo, si % 2 === 0 ? matGold : matGlow, si % 2 === 0);
            spike.position.set(Math.cos(ang) * (rHalo + 0.58 * S), haloY + Math.sin(ang) * (rHalo + 0.58 * S), haloZ);
            spike.rotation.z = ang - Math.PI * 0.5;
            statueGroup.add(spike);
        }
        spikeGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `phoenix_halo_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.82 * S, torsoBaseY + 4.35 * S, -0.05 * S],
                [sgn * 2.15 * S, haloY - 2.85 * S, haloZ],
                [0.18 * S, 0.14 * S],
                matBrass,
                { embed: 0.14 * S, radialSeg: 8, parent: statueGroup }
            );
        }
    }

    // ---- 5. Monumental Layered Spread Wings (L & R) ----
    const shoulderY = torsoBaseY + 4.35 * S;
    const primaryCount = 7;
    const secondaryCount = 6;
    const covertCount = isRoyal ? 5 : 3;

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const sparPts = [
            [sgn * 0.92 * S, shoulderY, 0.15 * S],
            [sgn * (2.65 * S * wingSpread), shoulderY + 1.85 * S, -0.25 * S],
            [sgn * (5.25 * S * wingSpread), shoulderY + 4.55 * S, -0.85 * S],
            [sgn * L.wingSpanHalf, L.wingTipY, -1.55 * S]
        ];
        const sparGeo = makeTaperedTube(sparPts, [0.58 * S, 0.44 * S, 0.30 * S, 0.12 * S], 14, 8);
        statueGroup.add(markNamedPart(makeMesh(`phoenix_wing_spar_${side}`, sparGeo, matBrass)));
        sparGeo.dispose();

        const evalSpar = (u) => {
            const p0 = sparPts[0];
            const p1 = sparPts[1];
            const p2 = sparPts[2];
            const p3 = sparPts[3];
            const omt = 1 - u;
            return [
                omt * omt * omt * p0[0] + 3 * omt * omt * u * p1[0] + 3 * omt * u * u * p2[0] + u * u * u * p3[0],
                omt * omt * omt * p0[1] + 3 * omt * omt * u * p1[1] + 3 * omt * u * u * p2[1] + u * u * u * p3[1],
                omt * omt * omt * p0[2] + 3 * omt * omt * u * p1[2] + 3 * omt * u * u * p2[2] + u * u * u * p3[2]
            ];
        };

        for (let pi = 0; pi < primaryCount; pi++) {
            const u = 0.46 + (pi / (primaryCount - 1)) * 0.52;
            const anchor = evalSpar(u);
            const fLen = (4.8 + (1 - Math.abs(u - 0.78) * 1.4) * 2.2) * S * wingSpread;
            const fW = (0.96 - u * 0.24) * S;
            const fGeo = makeFeatherGeo(fLen, fW, 0.18 * S, {
                segL: 5, ringPts: 6, droop: 0.16, curveX: sgn * 0.14, side, style: 'plume_phoenix'
            });
            const fMesh = makeMesh(`phoenix_wing_primary_${side}_${pi + 1}`, fGeo, pi % 2 === 0 ? matGold : matTrim);
            fMesh.position.set(anchor[0] - sgn * 0.14 * S, anchor[1] - 0.10 * S, anchor[2] - 0.08 * S);
            fMesh.rotation.set(0.32 - u * 0.52, Math.PI + sgn * (0.62 - u * 0.48), sgn * (-0.38 + u * 0.55));
            statueGroup.add(fMesh);
            fGeo.dispose();
        }

        for (let si = 0; si < secondaryCount; si++) {
            const u = 0.14 + (si / (secondaryCount - 1)) * 0.48;
            const anchor = evalSpar(u);
            const fLen = (3.4 + u * 1.8) * S * wingSpread;
            const fW = 0.92 * S;
            const fGeo = makeFeatherGeo(fLen, fW, 0.16 * S, {
                segL: 5, ringPts: 6, droop: 0.22, curveX: sgn * 0.08, side, style: 'plume_phoenix'
            });
            const fMesh = makeMesh(`phoenix_wing_secondary_${side}_${si + 1}`, fGeo, si % 2 === 0 ? matGold : matBrass);
            fMesh.position.set(anchor[0] - sgn * 0.12 * S, anchor[1] - 0.14 * S, anchor[2] - 0.26 * S);
            fMesh.rotation.set(0.76 - u * 0.36, Math.PI + sgn * (0.48 - u * 0.28), sgn * (-0.24 + u * 0.22));
            statueGroup.add(fMesh);
            fGeo.dispose();
        }

        for (let ci = 0; ci < covertCount; ci++) {
            const u = 0.12 + (ci / Math.max(1, covertCount - 1)) * 0.56;
            const anchor = evalSpar(u);
            const fLen = (2.15 + u * 0.85) * S * wingSpread;
            const fGeo = makeFeatherGeo(fLen, 0.78 * S, 0.15 * S, {
                segL: 4, ringPts: 6, droop: 0.18, side, style: 'plume_phoenix'
            });
            const fMesh = makeMesh(`phoenix_wing_covert_${side}_${ci + 1}`, fGeo, matTrim);
            fMesh.position.set(anchor[0] - sgn * 0.10 * S, anchor[1] + 0.08 * S, anchor[2] + 0.16 * S);
            fMesh.rotation.set(0.62 - u * 0.34, Math.PI + sgn * (0.44 - u * 0.22), sgn * (-0.18 + u * 0.18));
            statueGroup.add(fMesh);
            fGeo.dispose();
        }
    }

    // ---- 6. Flowing Cascade Tail Plumes (Back-3/4 Focal Feature) ----
    const tailSpecs = isRoyal
        ? [
            { tag: 'c', xOff: 0, zReach: 5.4, yDrop: 6.4, rBase: 0.42 },
            { tag: 'l1', xOff: 1.45, zReach: 5.0, yDrop: 5.8, rBase: 0.36 },
            { tag: 'r1', xOff: -1.45, zReach: 5.0, yDrop: 5.8, rBase: 0.36 },
            { tag: 'l2', xOff: 2.85, zReach: 4.3, yDrop: 4.9, rBase: 0.30 },
            { tag: 'r2', xOff: -2.85, zReach: 4.3, yDrop: 4.9, rBase: 0.30 },
            { tag: 'l3', xOff: 3.95, zReach: 3.5, yDrop: 3.8, rBase: 0.26 },
            { tag: 'r3', xOff: -3.95, zReach: 3.5, yDrop: 3.8, rBase: 0.26 }
        ]
        : [
            { tag: 'c', xOff: 0, zReach: 5.2, yDrop: 6.1, rBase: 0.40 },
            { tag: 'l1', xOff: 1.55, zReach: 4.7, yDrop: 5.4, rBase: 0.34 },
            { tag: 'r1', xOff: -1.55, zReach: 4.7, yDrop: 5.4, rBase: 0.34 },
            { tag: 'l2', xOff: 2.95, zReach: 3.9, yDrop: 4.5, rBase: 0.28 },
            { tag: 'r2', xOff: -2.95, zReach: 3.9, yDrop: 4.5, rBase: 0.28 }
        ];

    const tipEyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.32 * S, 0)));
    for (let ti = 0; ti < tailSpecs.length; ti++) {
        const ts = tailSpecs[ti];
        const tPts = [
            [ts.xOff * 0.14 * S, torsoBaseY + 0.45 * S, -0.85 * S],
            [ts.xOff * 0.48 * S, torsoBaseY - 0.55 * S, -(2.35 + ts.zReach * 0.22) * S],
            [ts.xOff * 0.85 * S, torsoBaseY - ts.yDrop * 0.58 * S, -(ts.zReach * 0.78) * S],
            [ts.xOff * S, torsoBaseY - ts.yDrop * S, -(ts.zReach) * S]
        ];
        const tGeo = makeTaperedTube(
            tPts,
            [ts.rBase * S, ts.rBase * 0.86 * S, ts.rBase * 0.64 * S, ts.rBase * 0.36 * S],
            14,
            8,
            { profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0] }
        );
        statueGroup.add(makeMesh(`phoenix_tail_plume_${ts.tag}`, tGeo, ti % 2 === 0 ? matGold : matTrim));
        tGeo.dispose();

        const tipPos = tPts[tPts.length - 1];
        const eyeMesh = makeMesh(`phoenix_tail_ocellus_${ts.tag}`, tipEyeGeo, matGlow, false);
        eyeMesh.scale.set(0.95, 1.35, 0.45);
        eyeMesh.position.set(tipPos[0], tipPos[1], tipPos[2]);
        statueGroup.add(eyeMesh);
    }
    tipEyeGeo.dispose();

    // ---- 7. Mandatory Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.stepH, L.tier2W * 0.5 + 0.75 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.wingTipY + 1.85 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('mouth_fx', headGroup, [0, -0.18 * S, 2.05 * S], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    addAutoCollider(plinthGroup, { name: 'col_phoenix_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(statueGroup, { name: 'col_phoenix_statue', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}