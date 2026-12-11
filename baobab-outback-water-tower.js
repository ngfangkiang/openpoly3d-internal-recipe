// Asset: baobab_outback_water_tower | Pack: savanna_outback | OpenPoly3D V1.0 Recipe
// Baobab-Integrated Outback Water Tower with spinning windpump rotor, corrugated tank, timber catwalk & trough.

export const meta = {
    id: 'baobab_outback_water_tower',
    name: 'Baobab-Integrated Outback Water Tower',
    pack: 'savanna_outback',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_windpump', 'night_lantern', 'pipe_ports'],
    sceneTags: ['outback', 'savanna', 'baobab', 'water_tower', 'windmill', 'frontier', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_ochre', options: ['red_ochre', 'sunbleached_gum', 'ironbark_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.7, min: 3.8, max: 5.6, step: 0.3 },
        tankStyle: { type: 'select', group: 'structure', default: 'corrugated_tall', options: ['corrugated_tall', 'wide_squat'] },
        hasTroughAndAwning: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Red Ochre Bore Tower', values: { colorway: 'red_ochre', accentColor: '', towerHeight: 4.7, tankStyle: 'corrugated_tall', hasTroughAndAwning: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Squat Bore', values: { colorway: 'sunbleached_gum', accentColor: '', towerHeight: 3.8, tankStyle: 'wide_squat', hasTroughAndAwning: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Ironbark Tower', values: { colorway: 'ironbark_rust', accentColor: '', towerHeight: 5.6, tankStyle: 'corrugated_tall', hasTroughAndAwning: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Outback Dusk Lantern', values: { colorway: 'ironbark_rust', accentColor: '#FF9E2C', towerHeight: 5.0, tankStyle: 'corrugated_tall', hasTroughAndAwning: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Gum Cistern', values: { colorway: 'sunbleached_gum', accentColor: '#29B6F6', towerHeight: 4.4, tankStyle: 'wide_squat', hasTroughAndAwning: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['outback_solar_bore_pump', 'savanna_acacia_camp_shelter', 'outback_corrugated_water_trough', 'savanna_red_rock_cairn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_ochre', 'sunbleached_gum', 'ironbark_rust'], 'red_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.8, 5.6, 4.7);
    const tankStyle = pick(options.tankStyle, ['corrugated_tall', 'wide_squat'], 'corrugated_tall');
    const hasTroughAndAwning = options.hasTroughAndAwning !== undefined ? Boolean(options.hasTroughAndAwning) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, tankStyle, hasTroughAndAwning, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_ochre: {
            earth: '#B85D3B', stone: '#9B6B4D', bark: '#8E7360', timber: '#7C5332',
            galv: '#A8B5BD', roof: '#8B4A36', iron: '#3A4048', brass: '#D4A24C',
            foliage: '#638C45', foliageHi: '#7DA352', canvas: '#D8B37C', vane: '#C94736',
            water: '#2CA6B8', glow: '#FF9E2C'
        },
        sunbleached_gum: {
            earth: '#C98A54', stone: '#B08C6A', bark: '#A69584', timber: '#8D6947',
            galv: '#B8C4CC', roof: '#4D7078', iron: '#424952', brass: '#D9AE59',
            foliage: '#6F9854', foliageHi: '#8AB068', canvas: '#E5CFA3', vane: '#D17B32',
            water: '#34B4C7', glow: '#FFB84D'
        },
        ironbark_rust: {
            earth: '#9E4B32', stone: '#7C5644', bark: '#6E5A4F', timber: '#5E3D26',
            galv: '#94A1AA', roof: '#763B2C', iron: '#32373E', brass: '#C99640',
            foliage: '#517A3B', foliageHi: '#6C944C', canvas: '#C99E67', vane: '#B8392E',
            water: '#2494A6', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isWideTank = tankStyle === 'wide_squat';
    const rTankRaw = isWideTank ? 1.14 : 0.94;
    const tankHRaw = isWideTank ? 1.48 : 1.92;
    const trunkHRaw = clamp(towerHeight - tankHRaw - 0.72, 1.85, 3.25, 2.35);

    const L = strictLayout({
        S,
        rPlinth: 2.35 * S,
        plinthH: 0.28 * S,
        earthH: 0.10 * S,
        rTrunkBase: 0.94 * S,
        rTrunkBelly: 1.08 * S,
        rTrunkNeck: 0.68 * S,
        trunkH: trunkHRaw * S,
        deckY: (0.28 + trunkHRaw - 0.14) * S,
        deckH: 0.16 * S,
        rDeck: (rTankRaw + 0.44) * S,
        rTank: rTankRaw * S,
        tankH: tankHRaw * S,
        tankBaseY: (0.28 + trunkHRaw - 0.14 + 0.06) * S,
        tankTopY: (0.28 + trunkHRaw - 0.14 + 0.06 + tankHRaw) * S,
        rRoof: (rTankRaw + 0.24) * S,
        roofH: (isWideTank ? 0.56 : 0.68) * S,
        rRotor: 0.72 * S,
        mastX: -(rTankRaw + 0.34) * S,
        mastZ: -0.32 * S,
        rotorY: (0.28 + trunkHRaw - 0.14 + 0.06 + tankHRaw + (isWideTank ? 0.56 : 0.68) + 0.74) * S,
        rPipe: 0.068 * S,
        hasTroughAndAwning: hasTroughAndAwning ? 1 : 0,
        isWideTank: isWideTank ? 1 : 0
    });

    const matEarth = makeMat('mat_outback_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matStone = makeMat('mat_outback_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matBark = makeMat('mat_baobab_bark', 'wood_natural', { color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark' });
    const matTimber = makeMat('mat_outback_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matGalv = makeMat('mat_tank_galv', 'metal_hardware', { color: pal.galv, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines' });
    const matRoof = makeMat('mat_tank_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.18, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', { color: pal.iron, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_brass_hardware', 'secondary_trim', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matFoliage = makeMat('mat_baobab_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.82, metalness: 0.02 });
    const matFoliageHi = makeMat('mat_baobab_foliage_hi', 'primary_surface', { color: pal.foliageHi, roughness: 0.80, metalness: 0.02 });
    const matCanvas = makeMat('mat_outback_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matVane = makeMat('mat_windpump_vane', 'secondary_trim', { color: pal.vane, roughness: 0.44, metalness: 0.12 });
    const matWater = makeMat('mat_trough_water', 'glass_clear', { color: pal.water, roughness: 0.10, metalness: 0.14, clearcoat: 0.65, clearcoatRoughness: 0.08 });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_outback_earth) matByName.mat_outback_earth.color.set(p.earth);
        if (matByName.mat_outback_stone) matByName.mat_outback_stone.color.set(p.stone);
        if (matByName.mat_baobab_bark) matByName.mat_baobab_bark.color.set(p.bark);
        if (matByName.mat_outback_timber) matByName.mat_outback_timber.color.set(p.timber);
        if (matByName.mat_tank_galv) matByName.mat_tank_galv.color.set(p.galv);
        if (matByName.mat_tank_roof) matByName.mat_tank_roof.color.set(p.roof);
        if (matByName.mat_baobab_foliage) matByName.mat_baobab_foliage.color.set(p.foliage);
        if (matByName.mat_baobab_foliage_hi) matByName.mat_baobab_foliage_hi.color.set(p.foliageHi);
        if (matByName.mat_outback_canvas) matByName.mat_outback_canvas.color.set(p.canvas);
        if (matByName.mat_windpump_vane) matByName.mat_windpump_vane.color.set(p.vane);
        if (matByName.mat_trough_water) matByName.mat_trough_water.color.set(p.water);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Red-Earth Outback Diorama Plinth
    const plinthPts = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.98, L.plinthH * 0.72],
        [L.rPlinth * 0.93, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthBase = markNamedPart(makeMesh('outback_plinth_base', makeLatheProfile(plinthPts, lodSeg(18, 12)), matStone));
    animGroup.add(plinthBase);

    const earthPts = [
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.89, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.86, L.plinthH + L.earthH * 0.65],
        [L.rPlinth * 0.76, L.plinthH + L.earthH],
        [0, L.plinthH + L.earthH * 1.12]
    ];
    const plinthEarth = markNamedPart(makeMesh('outback_red_earth_pad', makeLatheProfile(earthPts, lodSeg(18, 12)), matEarth));
    animGroup.add(plinthEarth);

    const groundTopY = L.plinthH + L.earthH * 0.82;

    // 2. Ancient Bottle-Shaped Baobab Trunk & Buttress Roots
    const trunkY0 = L.plinthH - 0.03 * S;
    const trunkPts = [
        [0, 0],
        [L.rTrunkBase * 1.06, 0],
        [L.rTrunkBase * 0.98, L.trunkH * 0.14],
        [L.rTrunkBelly, L.trunkH * 0.36],
        [L.rTrunkBelly * 0.97, L.trunkH * 0.56],
        [L.rTrunkNeck * 1.14, L.trunkH * 0.78],
        [L.rTrunkNeck, L.trunkH * 0.92],
        [L.rTrunkNeck * 1.12, L.trunkH],
        [0, L.trunkH]
    ];
    const trunkMesh = markNamedPart(makeMesh('baobab_trunk', makeLatheProfile(trunkPts, lodSeg(16, 12)), matBark));
    trunkMesh.position.set(0, trunkY0, 0);
    animGroup.add(trunkMesh);

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.24 + (rand() - 0.5) * 0.18;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rReach = L.rTrunkBase * (1.42 + (i % 2) * 0.14);
        const rootPts = [
            [ca * L.rTrunkBase * 0.52, trunkY0 + L.trunkH * 0.38, sa * L.rTrunkBase * 0.52],
            [ca * L.rTrunkBelly * 0.94, trunkY0 + L.trunkH * 0.18, sa * L.rTrunkBelly * 0.94],
            [ca * rReach * 0.82, groundTopY + 0.14 * S, sa * rReach * 0.82],
            [ca * rReach, groundTopY - 0.04 * S, sa * rReach]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.24 * S, 0.20 * S, 0.14 * S, 0.07 * S], lodSeg(10, 6), lodSeg(8, 6));
        const rootMesh = makeMesh(`baobab_root_${i + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);
    }

    // Iron cinch bands gripping the swollen baobab trunk
    for (const [bi, frac, rBand] of [[1, 0.72, L.rTrunkNeck * 1.19], [2, 0.85, L.rTrunkNeck * 1.09]]) {
        const bY = trunkY0 + L.trunkH * frac;
        const bandPts = [
            [rBand - 0.03 * S, -0.045 * S],
            [rBand + 0.025 * S, -0.045 * S],
            [rBand + 0.025 * S, 0.045 * S],
            [rBand - 0.03 * S, 0.045 * S],
            [rBand - 0.03 * S, -0.045 * S]
        ];
        const band = makeMesh(`trunk_iron_band_${bi}`, makeLatheProfile(bandPts, lodSeg(16, 10)), matIron);
        band.position.set(0, bY, 0);
        animGroup.add(band);
    }

    // 3. Integrated Timber Cradle Deck, Knee-Braces & Catwalk Railings
    const deckPts = [
        [0, -L.deckH * 0.5],
        [L.rDeck, -L.deckH * 0.5],
        [L.rDeck + 0.04 * S, -L.deckH * 0.15],
        [L.rDeck + 0.04 * S, L.deckH * 0.42],
        [L.rDeck * 0.97, L.deckH * 0.5],
        [0, L.deckH * 0.5]
    ];
    const deckMesh = markNamedPart(makeMesh('tower_timber_deck', makeLatheProfile(deckPts, 8), matTimber));
    deckMesh.position.set(0, L.deckY, 0);
    deckMesh.rotation.y = Math.PI / 8;
    animGroup.add(deckMesh);

    const deckRimPts = [
        [L.rDeck - 0.02 * S, -0.06 * S],
        [L.rDeck + 0.06 * S, -0.06 * S],
        [L.rDeck + 0.06 * S, 0.06 * S],
        [L.rDeck - 0.02 * S, 0.06 * S],
        [L.rDeck - 0.02 * S, -0.06 * S]
    ];
    const deckIronRim = makeMesh('deck_iron_rim', makeLatheProfile(deckRimPts, 8), matIron);
    deckIronRim.position.set(0, L.deckY, 0);
    deckIronRim.rotation.y = Math.PI / 8;
    animGroup.add(deckIronRim);

    // 4 heavy timber knee-braces from trunk belly to deck underside
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        makeStrutBetween(
            `deck_knee_brace_${i + 1}`,
            [ca * L.rTrunkBelly * 0.86, L.deckY - 1.05 * S, sa * L.rTrunkBelly * 0.86],
            [ca * (L.rDeck * 0.84), L.deckY - L.deckH * 0.35, sa * (L.rDeck * 0.84)],
            [0.085 * S, 0.075 * S], matTimber, { parent: animGroup, embed: 0.05 * S }
        );
    }

    // Catwalk handrail posts & rails around front/left arc (leaving opening for ladder)
    const postAngles = [-0.45, 0.05, 0.55, 1.15, 1.75, 2.35];
    const rRail = L.rDeck * 0.90;
    const postH = 0.68 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, postH, 0.08 * S, 0.015 * S, 1, 2.5));
    const railPtsTop = [];
    for (let i = 0; i < postAngles.length; i++) {
        const a = postAngles[i];
        const px = Math.cos(a) * rRail, pz = Math.sin(a) * rRail;
        const post = makeMesh(`catwalk_post_${i + 1}`, postGeo, matTimber);
        post.position.set(px, L.deckY + L.deckH * 0.5 + postH * 0.5 - 0.02 * S, pz);
        post.rotation.y = -a;
        animGroup.add(post);
        railPtsTop.push([px, L.deckY + L.deckH * 0.5 + postH - 0.06 * S, pz]);
    }
    postGeo.dispose();

    for (let i = 0; i < railPtsTop.length - 1; i++) {
        const pA = railPtsTop[i], pB = railPtsTop[i + 1];
        makeStrutBetween(`catwalk_top_rail_${i + 1}`, pA, pB, 0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`catwalk_mid_rail_${i + 1}`, [pA[0], pA[1] - 0.28 * S, pA[2]], [pB[0], pB[1] - 0.28 * S, pB[2]], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    // 4. Corrugated Galvanized Water Tank, Tension Hoops & Conical Roof
    const tankPts = [[0, 0], [L.rTank * 1.02, 0]];
    const ribCount = isWideTank ? 6 : 8;
    for (let k = 0; k <= ribCount * 2; k++) {
        const t = k / (ribCount * 2);
        const y = 0.05 * S + t * (L.tankH - 0.10 * S);
        const rWave = L.rTank + (k % 2 === 1 ? 0.032 * S : -0.012 * S);
        tankPts.push([rWave, y]);
    }
    tankPts.push([L.rTank * 1.03, L.tankH], [0, L.tankH]);

    const tankMesh = markNamedPart(makeMesh('outback_water_tank', makeLatheProfile(tankPts, lodSeg(22, 14)), matGalv));
    tankMesh.position.set(0, L.tankBaseY, 0);
    animGroup.add(tankMesh);

    const hoopFracs = isWideTank ? [0.16, 0.52, 0.86] : [0.14, 0.40, 0.66, 0.90];
    for (let i = 0; i < hoopFracs.length; i++) {
        const hy = L.tankBaseY + L.tankH * hoopFracs[i];
        const rHoop = L.rTank + 0.044 * S;
        const hPts = [
            [rHoop - 0.02 * S, -0.024 * S],
            [rHoop + 0.016 * S, -0.024 * S],
            [rHoop + 0.016 * S, 0.024 * S],
            [rHoop - 0.02 * S, 0.024 * S],
            [rHoop - 0.02 * S, -0.024 * S]
        ];
        const hoop = makeMesh(`tank_tension_hoop_${i + 1}`, makeLatheProfile(hPts, lodSeg(22, 14)), matIron);
        hoop.position.set(0, hy, 0);
        animGroup.add(hoop);
    }

    // Conical Galvanized Roof + Brass Ventilator Cupola
    const roofPts = [
        [0, 0],
        [L.rRoof, 0],
        [L.rRoof * 1.01, 0.05 * S],
        [L.rRoof * 0.54, L.roofH * 0.56],
        [0.24 * S, L.roofH * 0.94],
        [0.18 * S, L.roofH],
        [0, L.roofH]
    ];
    const tankRoof = markNamedPart(makeMesh('tank_conical_roof', makeLatheProfile(roofPts, lodSeg(20, 12)), matRoof));
    tankRoof.position.set(0, L.tankTopY - 0.04 * S, 0);
    animGroup.add(tankRoof);

    const cupolaPts = [
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.16 * S], [0.28 * S, 0.18 * S],
        [0.16 * S, 0.34 * S], [0.05 * S, 0.42 * S], [0.06 * S, 0.54 * S], [0, 0.58 * S]
    ];
    const cupolaMesh = markNamedPart(makeMesh('roof_ventilator_cupola', makeLatheProfile(cupolaPts, lodSeg(12, 8)), matBrass));
    cupolaMesh.position.set(0, L.tankTopY + L.roofH - 0.08 * S, 0);
    animGroup.add(cupolaMesh);

    // 5. Baobab Sweeping Upper Boughs & Plump Cloud-Puff Vinyl Canopies (Left & Rear-Left Asymmetry)
    const boughConfigs = [
        {
            name: 'baobab_bough_hero_l',
            pts: [
                [0.45 * S, L.deckY - 0.32 * S, -0.15 * S],
                [L.rTank + 0.34 * S, L.deckY + 0.58 * S, -0.22 * S],
                [L.rTank + 0.78 * S, L.tankTopY + 0.15 * S, -0.10 * S],
                [L.rTank + 0.98 * S, L.tankTopY + 0.62 * S, 0.12 * S]
            ],
            radii: [0.26 * S, 0.19 * S, 0.13 * S, 0.08 * S],
            canopyOffset: [0, 0.24 * S, 0], canopyScale: [1.35, 0.62, 1.18]
        },
        {
            name: 'baobab_bough_rear_l',
            pts: [
                [0.32 * S, L.deckY - 0.26 * S, -0.35 * S],
                [0.72 * S, L.deckY + 0.52 * S, -(L.rTank + 0.26 * S)],
                [0.92 * S, L.tankTopY - 0.05 * S, -(L.rTank + 0.52 * S)],
                [1.06 * S, L.tankTopY + 0.42 * S, -(L.rTank + 0.42 * S)]
            ],
            radii: [0.22 * S, 0.16 * S, 0.11 * S, 0.07 * S],
            canopyOffset: [0, 0.20 * S, 0], canopyScale: [1.18, 0.56, 1.05]
        },
        {
            name: 'baobab_bough_cradle_f',
            pts: [
                [0.48 * S, L.deckY - 0.38 * S, 0.38 * S],
                [L.rTank + 0.24 * S, L.deckY + 0.22 * S, 0.68 * S],
                [L.rTank + 0.48 * S, L.deckY + 0.92 * S, 0.84 * S]
            ],
            radii: [0.20 * S, 0.14 * S, 0.08 * S],
            canopyOffset: [0.06 * S, 0.18 * S, 0.06 * S], canopyScale: [0.88, 0.52, 0.84]
        }
    ];

    const canopyNodes = [];
    for (let i = 0; i < boughConfigs.length; i++) {
        const cfg = boughConfigs[i];
        const bough = markNamedPart(makeMesh(cfg.name, makeTaperedTube(cfg.pts, cfg.radii, lodSeg(12, 8), lodSeg(8, 6)), matBark));
        animGroup.add(bough);
        const tip = cfg.pts[cfg.pts.length - 1];
        const puffMain = makeMesh(
            `baobab_canopy_puff_${i + 1}`,
            makeSmoothBlob(0.58 * S, { wSeg: 12, hSeg: 9, amp: 0.11, scaleX: cfg.canopyScale[0], scaleY: cfg.canopyScale[1], scaleZ: cfg.canopyScale[2], seed: 101 + i * 17 }),
            i % 2 === 0 ? matFoliage : matFoliageHi
        );
        puffMain.position.set(tip[0] + cfg.canopyOffset[0], tip[1] + cfg.canopyOffset[1], tip[2] + cfg.canopyOffset[2]);
        animGroup.add(puffMain);
        canopyNodes.push(puffMain);

        const puffSub = makeMesh(
            `baobab_canopy_tuft_${i + 1}`,
            makeSmoothBlob(0.38 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: cfg.canopyScale[0] * 0.85, scaleY: cfg.canopyScale[1] * 0.92, scaleZ: cfg.canopyScale[2] * 0.85, seed: 211 + i * 23 }),
            i % 2 === 0 ? matFoliageHi : matFoliage
        );
        puffSub.position.set(tip[0] + cfg.canopyOffset[0] + 0.28 * S, tip[1] + cfg.canopyOffset[1] + 0.16 * S, tip[2] + cfg.canopyOffset[2] - 0.18 * S);
        animGroup.add(puffSub);
        canopyNodes.push(puffSub);
    }

    // 6. Outback Windpump Mast, Gearbox, Tail Vane & Spinning Rotor (`rotor_pivot`)
    const mastTop = [L.mastX, L.rotorY, L.mastZ];
    const mastLegs = [
        [L.mastX - 0.12 * S, L.deckY, L.mastZ - 0.28 * S],
        [L.mastX - 0.12 * S, L.deckY, L.mastZ + 0.28 * S],
        [L.mastX + 0.34 * S, L.deckY, L.mastZ]
    ];
    for (let i = 0; i < mastLegs.length; i++) {
        makeStrutBetween(`windpump_mast_leg_${i + 1}`, mastLegs[i], mastTop, [0.044 * S, 0.032 * S], matIron, { parent: animGroup, embed: 0.04 * S });
    }
    const midFrac = 0.48;
    const midPts = mastLegs.map(p => [
        p[0] + (mastTop[0] - p[0]) * midFrac,
        p[1] + (mastTop[1] - p[1]) * midFrac,
        p[2] + (mastTop[2] - p[2]) * midFrac
    ]);
    for (let i = 0; i < 3; i++) {
        makeStrutBetween(`windpump_mast_brace_${i + 1}`, midPts[i], midPts[(i + 1) % 3], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    }

    // Gearbox housing + pump push-rod down into tank roof
    const gearbox = markNamedPart(makeMesh('windpump_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.44 * S, 0.04 * S, 2, 2.5)), matIron));
    gearbox.position.set(L.mastX, L.rotorY, L.mastZ + 0.04 * S);
    animGroup.add(gearbox);

    makeStrutBetween('windpump_pump_rod', [L.mastX, L.rotorY - 0.10 * S, L.mastZ], [L.mastX + 0.24 * S, L.tankTopY - 0.05 * S, L.mastZ], 0.024 * S, matBrass, { parent: animGroup, embed: 0.03 * S });

    // Tail vane boom & iconic Outback painted sheet-metal tail fin (-Z)
    makeStrutBetween('windpump_tail_boom', [L.mastX, L.rotorY, L.mastZ - 0.14 * S], [L.mastX, L.rotorY + 0.06 * S, L.mastZ - 0.96 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    const vanePts = [
        [0, -0.16 * S], [0.58 * S, -0.28 * S], [0.58 * S, 0.28 * S], [0, 0.16 * S]
    ];
    const tailVane = markNamedPart(makeMesh('windpump_tail_vane', makeBeveledExtrude(vanePts, 0.03 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.02 * S }), matVane));
    tailVane.position.set(L.mastX, L.rotorY + 0.06 * S, L.mastZ - 0.92 * S);
    tailVane.rotation.y = Math.PI;
    animGroup.add(tailVane);

    // Spinning Windpump Rotor (`rotor_pivot` — zeroed rest pose, centered at [0,0,0])
    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [L.mastX, L.rotorY, L.mastZ + 0.30 * S], {
        role: 'windpump_rotor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z' }
    });

    const hubPts = [[0, -0.09 * S], [0.11 * S, -0.09 * S], [0.12 * S, 0.05 * S], [0.07 * S, 0.11 * S], [0, 0.11 * S]];
    const rotorHub = makeMesh('windpump_rotor_hub', makeLatheProfile(hubPts, lodSeg(12, 8)), matBrass);
    rotorHub.rotation.x = Math.PI * 0.5;
    rotorPivot.add(rotorHub);

    const bladeCount = 10;
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.rRotor * 0.78, 0.024 * S, 0.008 * S, 1, 2.5, 1.38));
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const spokeGroup = new THREE.Group();
        spokeGroup.rotation.z = ang;
        const blade = makeMesh(`windpump_blade_${b + 1}`, bladeGeo, matGalv);
        blade.position.set(0, L.rRotor * 0.56, 0);
        blade.rotation.y = 0.34;
        spokeGroup.add(blade);
        rotorPivot.add(spokeGroup);
    }
    bladeGeo.dispose();

    const ringPts = [
        [L.rRotor * 0.86, -0.018 * S],
        [L.rRotor * 0.92, -0.018 * S],
        [L.rRotor * 0.92, 0.018 * S],
        [L.rRotor * 0.86, 0.018 * S],
        [L.rRotor * 0.86, -0.018 * S]
    ];
    const rotorRing = makeMesh('windpump_rotor_ring', makeLatheProfile(ringPts, lodSeg(20, 12)), matIron);
    rotorRing.rotation.x = Math.PI * 0.5;
    rotorPivot.add(rotorRing);

    // 7. Front Station Plaque & Mechanical Water-Level Gauge (`makeCanvasDecal` + `mountSurfaceDecal`)
    const plaqueFrame = markNamedPart(makeMesh('station_plaque_frame', makeRecessedPanel(0.86 * S, 0.48 * S, 0.12 * S, 0.05 * S, 0.05 * S, 0.014 * S), matTimber));
    plaqueFrame.position.set(-0.08 * S, L.tankBaseY + L.tankH * 0.54, L.rTank + 0.04 * S);
    animGroup.add(plaqueFrame);

    const matPlaqueDecal = makeCanvasDecal('mat_outback_plaque_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: '#3D2B1F', primaryColor: '#E6B84C', accentColor: pal.vane });
        ctx2d.fillStyle = 'rgba(38, 26, 18, 0.84)';
        ctx2d.fillRect(w * 0.08, h * 0.24, w * 0.84, h * 0.52);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.08, h * 0.24, w * 0.84, h * 0.52);
        ctx2d.fillStyle = '#FFF3D6';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BORE 07', w * 0.5, h * 0.43, w * 0.76);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('OUTBACK RESERVE', w * 0.5, h * 0.64, w * 0.76);
    }, { width: 512, height: 288, roughness: 0.42, metalness: 0.12 });

    mountSurfaceDecal('station_plaque_decal', plaqueFrame, matPlaqueDecal, [0.74 * S, 0.36 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Vertical Water-Level Depth Board on Front-Right of Tank
    const gaugeAng = -0.58;
    const gX = Math.sin(gaugeAng) * (L.rTank + 0.05 * S);
    const gZ = Math.cos(gaugeAng) * (L.rTank + 0.05 * S);
    const gaugeBoard = markNamedPart(makeMesh('water_level_gauge_board', makeRoundedBox(0.22 * S, L.tankH * 0.78, 0.06 * S, 0.012 * S, 1, 2.5), matTimber));
    gaugeBoard.position.set(gX, L.tankBaseY + L.tankH * 0.50, gZ);
    gaugeBoard.rotation.y = gaugeAng;
    animGroup.add(gaugeBoard);

    const matGaugeDecal = makeCanvasDecal('mat_water_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5EAD2';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#332A24';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = '#2B2420';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'right';
        ctx2d.textBaseline = 'middle';
        for (let t = 0; t <= 5; t++) {
            const ty = h * 0.12 + (t / 5) * h * 0.76;
            ctx2d.fillRect(w * 0.12, ty - 4, w * 0.36, 8);
            ctx2d.fillText(`${10 - t * 2}M`, w * 0.88, ty, w * 0.42);
        }
        ctx2d.fillStyle = '#D93829';
        ctx2d.fillRect(w * 0.10, h * 0.34, w * 0.80, 18);
    }, { width: 192, height: 512, roughness: 0.46, metalness: 0.06 });

    mountSurfaceDecal('water_gauge_decal', gaugeBoard, matGaugeDecal, [0.18 * S, L.tankH * 0.72], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 8. Timber Access Ladder (Front-Left of Baobab Trunk)
    const ladX = 0.68 * S, ladZBot = L.rTrunkBase * 1.16, ladZTop = L.rDeck * 0.86;
    const ladYBot = groundTopY - 0.02 * S, ladYTop = L.deckY + L.deckH * 0.5 + 0.14 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
            [ladX + sgn * 0.20 * S, ladYBot, ladZBot],
            [ladX + sgn * 0.20 * S, ladYTop, ladZTop],
            0.032 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }
    const rungCount = 8;
    for (let r = 0; r < rungCount; r++) {
        const f = (r + 0.6) / (rungCount + 0.4);
        const ry = ladYBot + (ladYTop - ladYBot) * f;
        const rz = ladZBot + (ladZTop - ladZBot) * f;
        makeStrutBetween(`ladder_rung_${r + 1}`, [ladX - 0.20 * S, ry, rz], [ladX + 0.20 * S, ry, rz], 0.020 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    }

    // 9. Cast-Iron Discharge Standpipe, Rotary Handwheel Valve (`valve_wheel_pivot`) & Secondary Intake Pipe
    const pipeX = -0.62 * S, pipeZ = L.rTrunkBase * 1.12;
    const standPipePts = [
        [pipeX * 0.82, L.tankBaseY + 0.18 * S, L.rTank * 0.72],
        [pipeX, L.deckY - 0.18 * S, pipeZ],
        [pipeX, groundTopY + 0.88 * S, pipeZ],
        [pipeX, groundTopY + 0.72 * S, pipeZ + 0.34 * S]
    ];
    const standPipe = markNamedPart(makeMesh('discharge_standpipe', makeTaperedTube(standPipePts, L.rPipe, lodSeg(14, 10), lodSeg(8, 6)), matIron));
    animGroup.add(standPipe);

    const spoutNozzle = makeMesh('discharge_spout_flange', makeLatheProfile([[0, 0], [L.rPipe * 1.55, 0], [L.rPipe * 1.55, 0.08 * S], [L.rPipe * 1.15, 0.14 * S], [0, 0.14 * S]], lodSeg(10, 8)), matBrass);
    spoutNozzle.position.set(pipeX, groundTopY + 0.70 * S, pipeZ + 0.32 * S);
    spoutNozzle.rotation.x = Math.PI * 0.5;
    animGroup.add(spoutNozzle);

    // Rotary Valve Handwheel (`valve_wheel_pivot`)
    const valvePivot = mountPivotAtLocal('valve_wheel_pivot', animGroup, [pipeX, groundTopY + 1.12 * S, pipeZ + 0.12 * S], {
        role: 'valve_handwheel',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-180, 180] }
    });
    const rWheel = 0.14 * S;
    const wheelRingPts = [[rWheel - 0.022 * S, -0.018 * S], [rWheel, -0.018 * S], [rWheel, 0.018 * S], [rWheel - 0.022 * S, 0.018 * S], [rWheel - 0.022 * S, -0.018 * S]];
    const wheelRim = makeMesh('valve_wheel_rim', makeLatheProfile(wheelRingPts, lodSeg(14, 10)), matVane);
    wheelRim.rotation.x = Math.PI * 0.5;
    valvePivot.add(wheelRim);
    for (let s = 0; s < 3; s++) {
        const a = (s / 3) * Math.PI;
        makeStrutBetween(`valve_spoke_${s + 1}`, [Math.cos(a) * -rWheel, Math.sin(a) * -rWheel, 0], [Math.cos(a) * rWheel, Math.sin(a) * rWheel, 0], 0.014 * S, matBrass, { parent: valvePivot, embed: 0.01 * S });
    }
    makeStrutBetween('valve_stem', [pipeX, groundTopY + 1.12 * S, pipeZ - 0.02 * S], [pipeX, groundTopY + 1.12 * S, pipeZ + 0.12 * S], 0.024 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

    // Side Intake Pipe & Brass Flange (`port_b`) on -X
    const intakePts = [
        [-(L.rTrunkBase * 0.72), groundTopY + 0.48 * S, -0.18 * S],
        [-(L.rTrunkBase * 1.38), groundTopY + 0.48 * S, -0.18 * S],
        [-(L.rTrunkBase * 1.48), groundTopY + 0.12 * S, -0.18 * S]
    ];
    const intakePipe = makeMesh('bore_intake_pipe', makeTaperedTube(intakePts, L.rPipe * 0.92, lodSeg(10, 8), lodSeg(8, 6)), matIron);
    animGroup.add(intakePipe);

    // 10. Back-3/4 Borehole Pump Inspection Hatch & Rear Manifold (Intentional Back Polish)
    const rearHatchZ = -(L.rTrunkBelly * 0.96);
    const rearHatch = markNamedPart(makeMesh('rear_bore_inspection_hatch', makeRecessedPanel(0.56 * S, 0.72 * S, 0.16 * S, 0.06 * S, 0.07 * S, 0.016 * S), matIron));
    rearHatch.position.set(0, trunkY0 + L.trunkH * 0.36, rearHatchZ - 0.04 * S);
    rearHatch.rotation.y = Math.PI;
    animGroup.add(rearHatch);

    const rearManifold = makeMesh('rear_pressure_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.22 * S, 0.03 * S, 2, 2.5)), matBrass);
    rearManifold.position.set(0, trunkY0 + L.trunkH * 0.36, rearHatchZ - 0.10 * S);
    animGroup.add(rearManifold);

    const rearStatusLed = makeMesh('rear_pump_status_led', makeRoundedBox(0.08 * S, 0.08 * S, 0.04 * S, 0.015 * S, 1, 2.6), matGlow, false);
    rearStatusLed.position.set(0.16 * S, trunkY0 + L.trunkH * 0.48, rearHatchZ - 0.13 * S);
    animGroup.add(rearStatusLed);

    // 11. Optional Outback Watering Trough, Canvas Shade Awning & Hanging Lantern (`hasTroughAndAwning`)
    if (hasTroughAndAwning) {
        const trX = pipeX - 0.04 * S, trZ = pipeZ + 0.42 * S;
        const troughBody = markNamedPart(makeMesh('outback_water_trough', makeRecessedPanel(1.04 * S, 0.42 * S, 0.54 * S, 0.07 * S, 0.18 * S, 0.02 * S, { upAxis: '+y' }), matTimber));
        troughBody.position.set(trX, groundTopY + 0.20 * S, trZ);
        animGroup.add(troughBody);

        const waterFill = makeMesh('trough_water_surface', makeRoundedBox(0.86 * S, 0.06 * S, 0.38 * S, 0.015 * S, 1, 2.6), matWater, false);
        waterFill.position.set(trX, groundTopY + 0.34 * S, trZ);
        animGroup.add(waterFill);

        for (const sx of [-0.42 * S, 0.42 * S]) {
            const strap = makeMesh(`trough_iron_strap_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.05 * S, 0.44 * S, 0.58 * S, 0.01 * S, 1, 2.5), matIron);
            strap.position.set(trX + sx, groundTopY + 0.20 * S, trZ);
            animGroup.add(strap);
        }

        // Angled Canvas Shade Awning over Trough
        const awnY = L.deckY - 0.24 * S;
        const awning = markNamedPart(makeMesh('outback_shade_awning', makeRoundedBox(1.24 * S, 0.07 * S, 0.84 * S, 0.025 * S, 2, 2.4), matCanvas));
        awning.position.set(trX, awnY, trZ - 0.08 * S);
        awning.rotation.x = 0.26;
        animGroup.add(awning);
        for (const sx of [-0.48 * S, 0.48 * S]) {
            makeStrutBetween(`awning_brace_${sx > 0 ? 'l' : 'r'}`, [trX + sx, awnY - 0.38 * S, pipeZ - 0.08 * S], [trX + sx, awnY - 0.06 * S, trZ + 0.22 * S], 0.024 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }

        // Hanging Outback Lantern on Catwalk Post (Localized Night Glow)
        const lanX = Math.cos(0.55) * (rRail + 0.26 * S);
        const lanZ = Math.sin(0.55) * (rRail + 0.26 * S);
        const lanY = L.deckY + L.deckH * 0.5 + postH + 0.14 * S;
        makeStrutBetween('lantern_bracket', [Math.cos(0.55) * rRail, lanY, Math.sin(0.55) * rRail], [lanX, lanY, lanZ], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_chain', [lanX, lanY, lanZ], [lanX, lanY - 0.18 * S, lanZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.01 * S });
        const lanCap = makeMesh('outback_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.06 * S, 0.10 * S], [0, 0.12 * S]], 8), matIron);
        lanCap.position.set(lanX, lanY - 0.24 * S, lanZ);
        const lanCore = markNamedPart(makeMesh('outback_lantern_core', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.03 * S, 1, 2.4), matGlow, false));
        lanCore.position.set(lanX, lanY - 0.34 * S, lanZ);
        const lanBase = makeMesh('outback_lantern_base', makeRoundedBox(0.16 * S, 0.04 * S, 0.16 * S, 0.01 * S, 1, 2.5), matIron);
        lanBase.position.set(lanX, lanY - 0.44 * S, lanZ);
        animGroup.add(lanCap, lanCore, lanBase);
    }

    // 12. Grounded Outback Sandstone Boulders & Spinifex Tufts (Strictly Clamped Inside Plinth)
    const boulderConfigs = [
        { x: 1.38 * S, z: 0.42 * S, r: 0.28 * S, sx: 1.3, sy: 0.72, sz: 1.1 },
        { x: -1.42 * S, z: 0.62 * S, r: 0.22 * S, sx: 1.2, sy: 0.68, sz: 1.0 },
        { x: 0.92 * S, z: -1.32 * S, r: 0.25 * S, sx: 1.25, sy: 0.74, sz: 1.05 }
    ];
    for (let i = 0; i < boulderConfigs.length; i++) {
        const bc = boulderConfigs[i];
        const rock = makeMesh(`outback_boulder_${i + 1}`, makeSmoothBlob(bc.r, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: bc.sx, scaleY: bc.sy, scaleZ: bc.sz, seed: 301 + i * 19 }), matStone);
        rock.position.set(bc.x, groundTopY + bc.r * bc.sy * 0.45, bc.z);
        animGroup.add(rock);
    }

    const tuftConfigs = [
        [1.18 * S, 0.92 * S, 0.22 * S],
        [-1.15 * S, -1.08 * S, 0.24 * S],
        [1.42 * S, -0.58 * S, 0.20 * S]
    ];
    for (let i = 0; i < tuftConfigs.length; i++) {
        const [tx, tz, tr] = tuftConfigs[i];
        const tuft = makeMesh(`spinifex_tuft_${i + 1}`, makeSmoothBlob(tr, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.35, seed: 411 + i * 29 }), matFoliageHi);
        tuft.position.set(tx, groundTopY + tr * 0.34, tz);
        animGroup.add(tuft);
    }

    // 13. Standard Sockets (`front_entry`, `roof_mount`, `port_a`, `port_b`) & Analytical Colliders
    addSocket('front_entry', animGroup, [0.15 * S, groundTopY, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.tankTopY + L.roofH + 0.50 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [pipeX, groundTopY + 0.70 * S, pipeZ + 0.44 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-(L.rTrunkBase * 1.48), groundTopY + 0.48 * S, -0.18 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, plinthEarth], { name: 'col_outback_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([trunkMesh, deckMesh, tankMesh, tankRoof], { name: 'col_baobab_water_tower', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(canopyNodes, { name: 'col_baobab_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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