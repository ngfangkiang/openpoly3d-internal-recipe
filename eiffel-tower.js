// Asset: eiffel_tower | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center
// Wrought-iron lattice landmark with 4 sweeping arched piers, 3 observation decks, summit cupola & broadcast mast.

export const meta = {
    id: 'eiffel_tower',
    name: 'Eiffel Tower',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'observation_deck'],
    sceneTags: ['landmark', 'monument', 'tower', 'paris', 'iron', 'city', 'architecture'],
    region: ['europe', 'france'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'eiffel_bronze', options: ['eiffel_bronze', 'paris_iron', 'champagne_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        hasBroadcastArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Eiffel Bronze',
            values: { colorway: 'eiffel_bronze', accentColor: '', spireRatio: 1.0, hasFloodlights: true, hasBroadcastArray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: '1889 Heritage Silhouette',
            values: { colorway: 'paris_iron', accentColor: '', spireRatio: 0.88, hasFloodlights: false, hasBroadcastArray: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Champagne Monument',
            values: { colorway: 'champagne_gold', accentColor: '', spireRatio: 1.15, hasFloodlights: true, hasBroadcastArray: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Paris Night Illumination',
            values: { colorway: 'eiffel_bronze', accentColor: '#FFBE42', spireRatio: 1.05, hasFloodlights: true, hasBroadcastArray: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Dark Iron Radio Tower',
            values: { colorway: 'paris_iron', accentColor: '#00E5FF', spireRatio: 0.95, hasFloodlights: false, hasBroadcastArray: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['parisian_street_lamp', 'triumphal_stone_arch', 'boulevard_cafe_kiosk', 'seine_stone_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeLatheProfile, makeStrutBetween,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['eiffel_bronze', 'paris_iron', 'champagne_gold'], 'eiffel_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.15, 1.0);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const hasBroadcastArray = options.hasBroadcastArray !== undefined ? Boolean(options.hasBroadcastArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasFloodlights, hasBroadcastArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        eiffel_bronze: { iron: '#6E5A4B', dark: '#3E332B', trim: '#C89B54', stone: '#D8D1C5', glass: '#8FD3F4', glow: '#FFB84D' },
        paris_iron: { iron: '#4B525C', dark: '#2E333B', trim: '#A8B4C0', stone: '#C9CDD2', glass: '#9AD4F5', glow: '#FF9E2C' },
        champagne_gold: { iron: '#9C7E54', dark: '#54432C', trim: '#E0B96A', stone: '#E6DFD1', glass: '#A2DDF7', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.eiffel_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        hasFloodlights,
        hasBroadcastArray,
        plinthW: 11.4 * S,
        plinthH: 0.56 * S,
        tierW: 10.1 * S,
        tierH: 0.54 * S,
        pierW: 2.35 * S,
        pierH: 1.25 * S,
        legBaseX: 3.75 * S,
        deck1Y: 6.5 * S,
        deck1W: 6.30 * S,
        deck1H: 0.78 * S,
        deck2Y: 11.8 * S,
        deck2W: 4.05 * S,
        deck2H: 0.68 * S,
        mergeY: 15.6 * S,
        deck3Y: 22.8 * S * spireRatio,
        deck3W: 2.02 * S,
        deck3H: 0.56 * S,
        lanternW: 1.38 * S,
        lanternH: 1.18 * S,
        cupolaH: 1.15 * S,
        mastH: 3.65 * S * spireRatio,
        rBeacon: 0.24 * S
    });

    const matIron = makeMat('mat_ef_iron', 'primary_surface', {
        color: pal.iron,
        roughness: 0.36,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_ef_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.44,
        metalness: 0.50,
        hdrMetalness: 0.80,
        microKind: 'metal'
    });
    const matTrim = makeMat('mat_ef_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matStone = makeMat('mat_ef_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matGlass = makeMat('mat_ef_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.52,
        depthWrite: false
    });
    const matGlow = makeMat('mat_ef_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.75 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.eiffel_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ef_iron) matByName.mat_ef_iron.color.set(p.iron);
        if (matByName.mat_ef_dark) matByName.mat_ef_dark.color.set(p.dark);
        if (matByName.mat_ef_trim) matByName.mat_ef_trim.color.set(p.trim);
        if (matByName.mat_ef_stone) matByName.mat_ef_stone.color.set(p.stone);
        if (matByName.mat_ef_glass) matByName.mat_ef_glass.color.set(p.glass);
        if (matByName.mat_ef_glow) {
            matByName.mat_ef_glow.color.set(g);
            setDayEmissive(matByName.mat_ef_glow, g, 0.28);
            setNightEmissive(matByName.mat_ef_glow, g, 1.75);
        }
    });

    // --- 1. Stepped Esplanade Plinth & Masonry Foundation Piers ---
    const plinth = markNamedPart(makeMesh('eiffel_esplanade_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.14 * S, 2, 2.5), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const tier2Y = L.plinthH + L.tierH * 0.5 - 0.02 * S;
    const tier2 = markNamedPart(makeMesh('eiffel_esplanade_court', makeRoundedBox(L.tierW, L.tierH, L.tierW, 0.12 * S, 2, 2.5), matStone));
    tier2.position.set(0, tier2Y, 0);
    animGroup.add(tier2);

    const esplanadeTopY = L.plinthH + L.tierH - 0.02 * S;
    const centerMedallion = makeMesh('eiffel_courtyard_medallion', makeRoundedBox(3.4 * S, 0.14 * S, 3.4 * S, 0.05 * S, 1, 2.5), matDark);
    centerMedallion.position.set(0, esplanadeTopY + 0.05 * S, 0);
    animGroup.add(centerMedallion);

    // Front entry kiosk plinth & 512px commemorative plaque
    const entryBase = markNamedPart(makeMesh('eiffel_entry_kiosk', makeRecessedPanel(2.6 * S, 1.15 * S, 0.62 * S, 0.24 * S, 0.28 * S, 0.05 * S), matDark));
    entryBase.position.set(0, L.plinthH + 0.56 * S, L.tierW * 0.5 + 0.16 * S);
    animGroup.add(entryBase);

    const matPlaque = makeCanvasDecal('mat_ef_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B241E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TOUR EIFFEL', w * 0.5, h * 0.40, w - 72);
        ctx2d.fillStyle = '#EAE0D0';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('1889 • PARIS', w * 0.5, h * 0.72, w - 96);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('eiffel_plaque_sign', entryBase, matPlaque, [2.05 * S, 0.72 * S], {
        face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.020 * S, parent: animGroup
    });

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierW, 0.12 * S, 2, 2.5, 0.86));
    const pierCapGeo = makeRoundedBox(L.pierW * 0.84, 0.22 * S, L.pierW * 0.84, 0.06 * S, 1, 2.5);
    const pierTopY = esplanadeTopY + L.pierH - 0.06 * S;

    for (const [tag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
        const pier = markNamedPart(makeMesh(`eiffel_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sx * L.legBaseX, esplanadeTopY + L.pierH * 0.5 - 0.06 * S, sz * L.legBaseX);
        animGroup.add(pier);

        const cap = makeMesh(`eiffel_pier_cap_${tag}`, pierCapGeo, matDark);
        cap.position.set(sx * L.legBaseX, pierTopY + 0.08 * S, sz * L.legBaseX);
        animGroup.add(cap);
    }
    pierGeo.dispose();
    pierCapGeo.dispose();

    // --- 2. Four Sweeping Curved Lattice Legs ---
    const evalLegXY = (y) => {
        if (y <= L.deck1Y) {
            const t = clamp((y - pierTopY) / Math.max(0.01, L.deck1Y - pierTopY), 0, 1, 0);
            return L.legBaseX * (1 - 0.34 * Math.pow(t, 0.88));
        }
        if (y <= L.deck2Y) {
            const t = clamp((y - L.deck1Y) / Math.max(0.01, L.deck2Y - L.deck1Y), 0, 1, 0);
            return L.legBaseX * (0.66 - 0.25 * Math.pow(t, 0.92));
        }
        const t = clamp((y - L.deck2Y) / Math.max(0.01, L.deck3Y - L.deck2Y), 0, 1, 0);
        return L.legBaseX * (0.41 - 0.275 * Math.pow(t, 0.72));
    };

    const legHeights = [
        pierTopY - 0.14 * S,
        pierTopY + (L.deck1Y - pierTopY) * 0.5,
        L.deck1Y,
        (L.deck1Y + L.deck2Y) * 0.5,
        L.deck2Y,
        L.mergeY,
        L.mergeY + (L.deck3Y - L.mergeY) * 0.52,
        L.deck3Y + 0.12 * S
    ];
    const legRadii = [0.68 * S, 0.56 * S, 0.46 * S, 0.38 * S, 0.32 * S, 0.25 * S, 0.19 * S, 0.15 * S];

    for (const [tag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
        const pts = legHeights.map((y) => {
            const c = evalLegXY(y);
            return [sx * c, y, sz * c];
        });
        const legGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, legRadii, 22, 4, {
            profile: 'rect',
            squareness: 0.88,
            capEnds: true,
            normalHint: [sx, 0, sz]
        }));
        animGroup.add(markNamedPart(makeMesh(`eiffel_leg_${tag}`, legGeo, matIron)));
        legGeo.dispose();
    }

    // --- 3. Four Iconic Semicircular Base Arches + Spandrel Ties ---
    const archStartY = pierTopY + 1.15 * S;
    const archPeakY = L.deck1Y - 0.38 * S;
    const archSpanXY = evalLegXY(archStartY);

    const buildArch = (name, isZFace, sign) => {
        const pts = [];
        const samples = 9;
        for (let i = 0; i <= samples; i++) {
            const u = i / samples;
            const ang = Math.PI * u;
            const along = Math.cos(ang) * (archSpanXY + 0.18 * S);
            const y = archStartY + Math.sin(ang) * (archPeakY - archStartY);
            const depth = evalLegXY(y) * sign;
            pts.push(isZFace ? [along, y, depth] : [depth, y, along]);
        }
        const archGeo = makeTaperedTube(pts, 0.24 * S, 16, 4, {
            profile: 'rect',
            squareness: 0.85,
            capEnds: true,
            normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh(name, archGeo, matTrim)));
        archGeo.dispose();

        // Spandrel tie struts bridging arch shoulders up into Deck 1
        for (const sSide of [-0.52, 0, 0.52]) {
            const u = 0.5 + sSide * 0.5;
            const ang = Math.PI * u;
            const along = Math.cos(ang) * archSpanXY;
            const y0 = archStartY + Math.sin(ang) * (archPeakY - archStartY);
            const d0 = evalLegXY(y0) * sign;
            const d1 = evalLegXY(L.deck1Y) * sign;
            const pA = isZFace ? [along, y0, d0] : [d0, y0, along];
            const pB = isZFace ? [along * 0.82, L.deck1Y - 0.18 * S, d1] : [d1, L.deck1Y - 0.18 * S, along * 0.82];
            makeStrutBetween(`${name}_spandrel_${Math.round((sSide + 1) * 10)}`, pA, pB, 0.10 * S, matDark, {
                embed: 0.08 * S, radialSeg: 6, parent: animGroup
            });
        }
    };
    buildArch('eiffel_arch_front', true, 1);
    buildArch('eiffel_arch_back', true, -1);
    buildArch('eiffel_arch_left', false, 1);
    buildArch('eiffel_arch_right', false, -1);

    // --- 4. Deck 1 & Deck 2 Observation Galleries (Stepped >= 0.05m to Prevent Z-Fighting) ---
    const buildDeck = (prefix, yBase, wDeck, hDeck, hasWindows) => {
        const lowerCornice = makeMesh(`${prefix}_cornice`, makeRoundedBox(wDeck + 0.32 * S, 0.24 * S, wDeck + 0.32 * S, 0.06 * S, 1, 2.5), matDark);
        lowerCornice.position.set(0, yBase - hDeck * 0.36, 0);
        animGroup.add(lowerCornice);

        const body = markNamedPart(makeMesh(`${prefix}_gallery`, bakeConvexEdgeHighlight(makeRoundedBox(wDeck, hDeck, wDeck, 0.09 * S, 2, 2.5)), matIron));
        body.position.set(0, yBase + hDeck * 0.10, 0);
        animGroup.add(body);

        const trimBand = makeMesh(`${prefix}_trim_band`, makeRoundedBox(wDeck + 0.18 * S, 0.16 * S, wDeck + 0.18 * S, 0.04 * S, 1, 2.5), matTrim);
        trimBand.position.set(0, yBase + hDeck * 0.44, 0);
        animGroup.add(trimBand);

        const parapet = makeMesh(`${prefix}_parapet`, makeRoundedBox(wDeck - 0.14 * S, 0.34 * S, wDeck - 0.14 * S, 0.06 * S, 1, 2.5), matDark);
        parapet.position.set(0, yBase + hDeck * 0.68, 0);
        animGroup.add(parapet);

        if (hasWindows) {
            const winW = wDeck * 0.62;
            const winH = hDeck * 0.42;
            const winGeo = makeRoundedBox(winW, winH, 0.12 * S, 0.03 * S, 1, 2.5);
            for (const [wTag, wx, wz, ry] of [
                ['f', 0, wDeck * 0.5 + 0.03 * S, 0],
                ['b', 0, -(wDeck * 0.5 + 0.03 * S), Math.PI],
                ['l', wDeck * 0.5 + 0.03 * S, 0, Math.PI * 0.5],
                ['r', -(wDeck * 0.5 + 0.03 * S), 0, -Math.PI * 0.5]
            ]) {
                const win = makeMesh(`${prefix}_window_${wTag}`, winGeo, matGlow, false);
                win.position.set(wx, yBase + hDeck * 0.12, wz);
                win.rotation.y = ry;
                animGroup.add(win);
            }
            winGeo.dispose();
        }
    };

    buildDeck('eiffel_deck1', L.deck1Y, L.deck1W, L.deck1H, true);
    buildDeck('eiffel_deck2', L.deck2Y, L.deck2W, L.deck2H, true);

    // --- 5. Lattice Cross-Bracing Bays & Central Elevator Spine ---
    const braceBays = [
        [L.deck1Y + L.deck1H * 0.4, L.deck2Y - L.deck2H * 0.3, 0.12 * S],
        [L.deck2Y + L.deck2H * 0.4, L.mergeY, 0.10 * S],
        [L.mergeY, L.mergeY + (L.deck3Y - L.mergeY) * 0.5, 0.085 * S],
        [L.mergeY + (L.deck3Y - L.mergeY) * 0.5, L.deck3Y - 0.25 * S, 0.075 * S]
    ];

    braceBays.forEach(([y0, y1, rStrut], bi) => {
        const c0 = evalLegXY(y0);
        const c1 = evalLegXY(y1);
        const faces = [
            ['f', [c0, y0, c0], [-c1, y1, c1], [-c0, y0, c0], [c1, y1, c1]],
            ['b', [c0, y0, -c0], [-c1, y1, -c1], [-c0, y0, -c0], [c1, y1, -c1]],
            ['l', [c0, y0, c0], [c1, y1, -c1], [c0, y0, -c0], [c1, y1, c1]],
            ['r', [-c0, y0, c0], [-c1, y1, -c1], [-c0, y0, -c0], [-c1, y1, c1]]
        ];
        for (const [fTag, a1, b1, a2, b2] of faces) {
            makeStrutBetween(`eiffel_brace_${bi + 1}_${fTag}_a`, a1, b1, rStrut, matDark, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`eiffel_brace_${bi + 1}_${fTag}_b`, a2, b2, rStrut, matDark, { embed: 0.06 * S, radialSeg: 6, parent: animGroup });
        }
    });

    // Horizontal collar bands on upper shaft
    for (const [ci, cy] of [[1, L.mergeY], [2, L.mergeY + (L.deck3Y - L.mergeY) * 0.5]]) {
        const cw = evalLegXY(cy) * 2.18;
        const collar = makeMesh(`eiffel_shaft_collar_${ci}`, makeRoundedBox(cw, 0.24 * S, cw, 0.05 * S, 1, 2.5), matTrim);
        collar.position.set(0, cy, 0);
        animGroup.add(collar);
    }

    // Central elevator core column between Deck 2 and Deck 3
    const coreH = L.deck3Y - L.deck2Y;
    const coreW = 1.18 * S;
    const elevCore = markNamedPart(makeMesh('eiffel_elevator_core', makeRoundedBox(coreW, coreH, coreW, 0.08 * S, 2, 2.5, 0.62), matDark));
    elevCore.position.set(0, L.deck2Y + coreH * 0.5, 0);
    animGroup.add(elevCore);

    // Localized night illumination strips on front/back of upper core (<= 10% emissive area)
    const stripGeo = makeRoundedBox(0.18 * S, coreH * 0.72, 0.08 * S, 0.02 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const strip = makeMesh(`eiffel_core_light_${sz > 0 ? 'f' : 'b'}`, stripGeo, matGlow, false);
        strip.position.set(0, L.deck2Y + coreH * 0.52, sz * (coreW * 0.44));
        animGroup.add(strip);
    }
    stripGeo.dispose();

    // --- 6. Deck 3 Summit Observation Room, Cupola & Broadcast Spire ---
    buildDeck('eiffel_deck3', L.deck3Y, L.deck3W, L.deck3H, false);

    const lanternBaseY = L.deck3Y + L.deck3H * 0.80;
    const lanternGlass = markNamedPart(makeMesh('eiffel_summit_lantern', makeRoundedBox(L.lanternW, L.lanternH, L.lanternW, 0.10 * S, 2, 2.5), matGlass, false));
    lanternGlass.position.set(0, lanternBaseY + L.lanternH * 0.5, 0);
    animGroup.add(lanternGlass);

    const lanternCore = makeMesh('eiffel_summit_core', makeRoundedBox(L.lanternW * 0.62, L.lanternH * 0.72, L.lanternW * 0.62, 0.06 * S, 1, 2.5), matGlow, false);
    lanternCore.position.set(0, lanternBaseY + L.lanternH * 0.5, 0);
    animGroup.add(lanternCore);

    const cupolaBaseY = lanternBaseY + L.lanternH - 0.04 * S;
    const cupolaGeo = makeLatheProfile([
        [0, 0],
        [L.lanternW * 0.58, 0],
        [L.lanternW * 0.54, L.cupolaH * 0.35],
        [L.lanternW * 0.36, L.cupolaH * 0.76],
        [L.lanternW * 0.18, L.cupolaH * 0.96],
        [0, L.cupolaH]
    ], 12);
    const cupola = markNamedPart(makeMesh('eiffel_summit_cupola', cupolaGeo, matTrim));
    cupola.position.set(0, cupolaBaseY, 0);
    animGroup.add(cupola);
    cupolaGeo.dispose();

    const mastBaseY = cupolaBaseY + L.cupolaH - 0.08 * S;
    const mastGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.18 * S, L.mastH * 0.35],
        [0.12 * S, L.mastH * 0.72],
        [0.065 * S, L.mastH * 0.98],
        [0, L.mastH]
    ], 10);
    const mast = markNamedPart(makeMesh('eiffel_broadcast_mast', mastGeo, matIron));
    mast.position.set(0, mastBaseY, 0);
    animGroup.add(mast);
    mastGeo.dispose();

    const beaconTopY = mastBaseY + L.mastH;
    const beacon = markNamedPart(makeMesh('eiffel_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(0, beaconTopY + L.rBeacon * 0.65, 0);
    animGroup.add(beacon);

    // --- 7. Broadcast Array & Hero Asymmetry Accents ---
    if (L.hasBroadcastArray) {
        for (const [ai, frac, armLen] of [[1, 0.38, 1.35 * S], [2, 0.66, 0.95 * S]]) {
            const ay = mastBaseY + L.mastH * frac;
            const crossArm = makeMesh(`eiffel_antenna_arm_${ai}`, makeRoundedBox(armLen, 0.12 * S, 0.12 * S, 0.03 * S, 1, 2.5), matTrim);
            crossArm.position.set(0, ay, 0);
            crossArm.rotation.y = ai === 1 ? 0 : Math.PI * 0.5;
            animGroup.add(crossArm);
        }

        // Asymmetric side telemetry dish & boom on +X side of mast
        const dishY = mastBaseY + L.mastH * 0.52;
        makeStrutBetween('eiffel_telemetry_boom', [0, dishY, 0], [0.72 * S, dishY + 0.14 * S, 0.18 * S], 0.055 * S, matDark, {
            embed: 0.04 * S, radialSeg: 6, parent: animGroup
        });
        const dishGeo = makeLatheProfile([
            [0, 0],
            [0.14 * S, 0.02 * S],
            [0.34 * S, 0.12 * S],
            [0.36 * S, 0.16 * S],
            [0.10 * S, 0.06 * S],
            [0, 0.05 * S]
        ], 10);
        const dish = markNamedPart(makeMesh('eiffel_telemetry_dish', dishGeo, matTrim));
        dish.position.set(0.76 * S, dishY + 0.15 * S, 0.19 * S);
        dish.rotation.set(0.25, 0, -Math.PI * 0.42);
        animGroup.add(dish);
        dishGeo.dispose();
    }

    // Asymmetric heritage service flagstaff on -X / +Z corner of Deck 2
    const flagX = -(L.deck2W * 0.42);
    const flagZ = L.deck2W * 0.42;
    const flagY0 = L.deck2Y + L.deck2H * 0.60;
    makeStrutBetween('eiffel_deck2_flagstaff', [flagX, flagY0, flagZ], [flagX, flagY0 + 1.45 * S, flagZ], 0.045 * S, matTrim, {
        embed: 0.08 * S, radialSeg: 6, parent: animGroup
    });
    const pennant = makeMesh('eiffel_deck2_pennant', makeRoundedBox(0.55 * S, 0.28 * S, 0.04 * S, 0.015 * S, 1, 2.5), matTrim);
    pennant.position.set(flagX - 0.28 * S, flagY0 + 1.24 * S, flagZ);
    animGroup.add(pennant);

    // --- 8. Base Floodlight Pedestals (Structure Knob) ---
    if (L.hasFloodlights) {
        const lampGeo = makeRoundedBox(0.54 * S, 0.86 * S, 0.54 * S, 0.07 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const post = makeMesh(`eiffel_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lampGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.30 * S, embed: 0.04 * S });
            animGroup.add(post);

            const lens = makeMesh(`eiffel_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.50 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // --- 9. Sockets & Stepped Analytical Physics Colliders ---
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthW * 0.5 + 0.45 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, beaconTopY + L.rBeacon * 1.6, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_eiffel_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthH + L.tierH) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (L.plinthH + L.tierH) * 0.5, L.plinthW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_eiffel_lower_legs',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.deck1Y + L.deck2Y) * 0.48, 0],
        halfExtents: [L.legBaseX * 0.92, (L.deck2Y - L.plinthH) * 0.5, L.legBaseX * 0.92],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_eiffel_upper_spire',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.deck2Y + beaconTopY) * 0.5, 0],
        halfExtents: [L.deck2W * 0.48, (beaconTopY - L.deck2Y) * 0.5, L.deck2W * 0.48],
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
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}