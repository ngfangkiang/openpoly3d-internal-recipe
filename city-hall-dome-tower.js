// Asset: city_hall_dome_tower | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental neoclassical civic hall with colonnaded portico, tiered clock belfry, ribbed dome, and spire beacon.
export const meta = {
    id: 'city_hall_dome_tower',
    name: 'City Hall Dome Tower',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'civic_building', 'night_beacon'],
    sceneTags: ['landmark', 'city_hall', 'dome', 'tower', 'civic', 'architecture', 'city'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_verdigris', options: ['limestone_verdigris', 'marble_gold', 'granite_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Civic Limestone & Verdigris',
            values: { colorway: 'limestone_verdigris', accentColor: '', spireRatio: 1.0, tierSegments: 2, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Municipal Hall',
            values: { colorway: 'granite_slate', accentColor: '', spireRatio: 0.85, tierSegments: 1, hasFloodlights: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Capitol Spire',
            values: { colorway: 'marble_gold', accentColor: '', spireRatio: 1.15, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Illuminated Civic Night',
            values: { colorway: 'limestone_verdigris', accentColor: '#FF9E2C', spireRatio: 1.05, tierSegments: 2, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Marble Rotunda Beacon',
            values: { colorway: 'marble_gold', accentColor: '#00E5FF', spireRatio: 1.1, tierSegments: 1, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['civic_plaza_fountain', 'grand_courthouse_facade', 'metropolitan_clock_tower', 'city_boulevard_streetlamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerJoint,
        bindAutoSkinByAxis, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_verdigris', 'marble_gold', 'granite_slate'], 'limestone_verdigris');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 1, 3, 2);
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
        limestone_verdigris: {
            stone: '#E5DEC9', darkStone: '#5B626E', dome: '#4F9A8A',
            trim: '#D4A24C', door: '#6E4726', flag: '#2F6FD6', glass: '#5B8EA8', glow: '#FF9E2C'
        },
        marble_gold: {
            stone: '#EFEBE2', darkStone: '#6A707B', dome: '#C99B3B',
            trim: '#E0B85A', door: '#5A3A22', flag: '#C93B4B', glass: '#6DA3BF', glow: '#FFBE42'
        },
        granite_slate: {
            stone: '#9BA2AD', darkStone: '#434A54', dome: '#3E5366',
            trim: '#B8C4D0', door: '#4A3424', flag: '#3B8C5A', glass: '#517A94', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_verdigris;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierHVal = 2.65 * S * spireRatio;
    const L = strictLayout({
        S,
        spireRatio,
        tierSegments,
        hasFloodlights,
        stepW: 15.6 * S,
        stepD: 13.6 * S,
        stepH: 0.48 * S,
        plinthW: 14.4 * S,
        plinthD: 12.4 * S,
        plinthH: 1.12 * S,
        deckY: 1.60 * S,
        hallW: 12.0 * S,
        hallD: 9.8 * S,
        hallH: 7.6 * S,
        porticoW: 6.4 * S,
        porticoD: 2.0 * S,
        porticoColH: 5.4 * S,
        rPorticoCol: 0.28 * S,
        podiumW: 6.8 * S,
        podiumH: 1.8 * S,
        tierBaseW: 5.4 * S,
        tierStepInset: 0.42 * S,
        tierH: tierHVal,
        belfryH: 3.1 * S * spireRatio,
        rClock: 0.96 * S,
        rDrum: 2.15 * S,
        drumH: 2.6 * S * spireRatio,
        rDrumCol: 0.16 * S,
        rDome: 2.28 * S,
        domeH: 3.8 * S * spireRatio,
        rLantern: 0.78 * S,
        lanternH: 1.85 * S * spireRatio,
        rSpire: 0.24 * S,
        spireH: 3.2 * S * spireRatio,
        rBeacon: 0.24 * S
    });

    const matStone = makeMat('mat_ch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_ch_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDome = makeMat('mat_ch_dome', 'primary_surface', {
        color: pal.dome, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.80,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_ch_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_ch_door', 'wood_natural', {
        color: pal.door, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'wood'
    });
    const matFlag = makeMat('mat_ch_flag', 'cloth_accent', {
        color: pal.flag, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matGlass = makeMat('mat_ch_window_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matGlow = makeMat('mat_ch_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_ch_sign_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = '#EAE4D8';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(30, 30, w - 60, h - 60);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = 'bold 74px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CITY HALL', w * 0.5, h * 0.52, w - 96);
    }, {
        width: 512, height: 160, roughness: 0.42, metalness: 0.22,
        dayEmissive: pal.trim, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    const matClockDial = makeCanvasDecal('mat_ch_clock_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = '#FFF8E8';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2B303A';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
        ctx2d.fillStyle = '#1E232B';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const tx = cx + Math.cos(ang) * r * 0.72;
            const ty = cy + Math.sin(ang) * r * 0.72;
            ctx2d.fillText(numerals[i], tx, ty, 52);
            const x0 = cx + Math.cos(ang) * r * 0.88;
            const y0 = cy + Math.sin(ang) * r * 0.88;
            const x1 = cx + Math.cos(ang) * r * 0.96;
            const y1 = cy + Math.sin(ang) * r * 0.96;
            ctx2d.strokeStyle = '#1E232B';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(x0, y0);
            ctx2d.lineTo(x1, y1);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#1C2026';
        ctx2d.lineCap = 'round';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.42, cy - r * 0.22);
        ctx2d.stroke();
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx - r * 0.16, cy - r * 0.60);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 16, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.12,
        dayEmissive: '#FFF4D2', dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_verdigris;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ch_stone) matByName.mat_ch_stone.color.set(p.stone);
        if (matByName.mat_ch_dark_stone) matByName.mat_ch_dark_stone.color.set(p.darkStone);
        if (matByName.mat_ch_dome) matByName.mat_ch_dome.color.set(p.dome);
        if (matByName.mat_ch_trim) matByName.mat_ch_trim.color.set(p.trim);
        if (matByName.mat_ch_door) matByName.mat_ch_door.color.set(p.door);
        if (matByName.mat_ch_flag) matByName.mat_ch_flag.color.set(p.flag);
        if (matByName.mat_ch_window_glass) {
            matByName.mat_ch_window_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_ch_window_glass, g, 0.08);
            setNightEmissive(matByName.mat_ch_window_glass, g, 0.85);
        }
        if (matByName.mat_ch_beacon) {
            matByName.mat_ch_beacon.color.set(g);
            setDayEmissive(matByName.mat_ch_beacon, g, 0.30);
            setNightEmissive(matByName.mat_ch_beacon, g, 1.65);
        }
        if (matByName.mat_ch_sign_plaque) {
            setDayEmissive(matByName.mat_ch_sign_plaque, p.trim, 0.12);
            setNightEmissive(matByName.mat_ch_sign_plaque, g, 0.75);
        }
        if (matByName.mat_ch_clock_dial) {
            setDayEmissive(matByName.mat_ch_clock_dial, '#FFF4D2', 0.18);
            setNightEmissive(matByName.mat_ch_clock_dial, g, 1.05);
        }
    });

    // 1. Stepped Plaza Plinth & Monumental Front Staircase
    const baseStep = markNamedPart(makeMesh(
        'city_hall_plaza_step',
        makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.10 * S, 2, 2.45),
        matStone
    ));
    baseStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh(
        'city_hall_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.45),
        matDarkStone
    ));
    plinth.position.set(0, L.stepH + L.plinthH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinth);

    const stairCount = 5;
    const stairStartZ = L.plinthD * 0.5;
    for (let si = 0; si < stairCount; si++) {
        const treadH = L.deckY / stairCount;
        const treadW = (5.8 - si * 0.10) * S;
        const treadD = 0.42 * S;
        const tread = makeMesh(
            `city_hall_stair_tread_${si + 1}`,
            makeRoundedBox(treadW, treadH, treadD, 0.04 * S, 1, 2.4),
            matStone
        );
        tread.position.set(0, treadH * (si + 0.5), stairStartZ + (stairCount - si - 0.5) * (treadD - 0.04 * S));
        animGroup.add(tread);
    }
    const cheekGeo = makeRoundedBox(0.56 * S, L.deckY * 0.88, 2.15 * S, 0.06 * S, 1, 2.45);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`city_hall_stair_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matDarkStone);
        cheek.position.set(sx * 3.12 * S, L.deckY * 0.44, stairStartZ + 0.92 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // 2. Main Civic Hall Massing, Dado Belt, Cornice, Corner Pilasters & Roof Parapet
    const hallCenterY = L.deckY + L.hallH * 0.5 - 0.04 * S;
    const hallBody = markNamedPart(makeMesh(
        'city_hall_main_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.18 * S, 2, 2.45)),
        matStone
    ));
    hallBody.position.set(0, hallCenterY, 0);
    animGroup.add(hallBody);

    const dadoBelt = makeMesh(
        'city_hall_dado_belt',
        makeRoundedBox(L.hallW + 0.32 * S, 0.62 * S, L.hallD + 0.32 * S, 0.08 * S, 1, 2.45),
        matDarkStone
    );
    dadoBelt.position.set(0, L.deckY + 0.28 * S, 0);
    animGroup.add(dadoBelt);

    const hallTopY = L.deckY + L.hallH - 0.04 * S;
    const hallCornice = markNamedPart(makeMesh(
        'city_hall_main_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hallW + 0.56 * S, 0.52 * S, L.hallD + 0.56 * S, 0.09 * S, 2, 2.45)),
        matStone
    ));
    hallCornice.position.set(0, hallTopY - 0.18 * S, 0);
    animGroup.add(hallCornice);

    const trimBandHall = makeMesh(
        'city_hall_cornice_trim',
        makeRoundedBox(L.hallW + 0.68 * S, 0.16 * S, L.hallD + 0.68 * S, 0.04 * S, 1, 2.4),
        matTrim
    );
    trimBandHall.position.set(0, hallTopY + 0.04 * S, 0);
    animGroup.add(trimBandHall);

    const hallPilGeo = makeRoundedBox(0.76 * S, L.hallH - 0.68 * S, 0.76 * S, 0.08 * S, 1, 2.45);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`city_hall_corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hallPilGeo, matDarkStone);
            pil.position.set(sx * (L.hallW * 0.5 - 0.18 * S), hallCenterY, sz * (L.hallD * 0.5 - 0.18 * S));
            animGroup.add(pil);
        }
    }
    hallPilGeo.dispose();

    const parapetH = 0.78 * S;
    const paraFBGeo = makeRoundedBox(L.hallW - 0.44 * S, parapetH, 0.42 * S, 0.06 * S, 1, 2.4);
    const paraLRGeo = makeRoundedBox(0.42 * S, parapetH, L.hallD - 0.96 * S, 0.06 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
        const pf = makeMesh(`city_hall_parapet_${sz > 0 ? 'f' : 'b'}`, paraFBGeo, matStone);
        pf.position.set(0, hallTopY + parapetH * 0.5 - 0.04 * S, sz * (L.hallD * 0.5 - 0.24 * S));
        animGroup.add(pf);
    }
    for (const sx of [-1, 1]) {
        const pl = makeMesh(`city_hall_parapet_${sx > 0 ? 'l' : 'r'}`, paraLRGeo, matStone);
        pl.position.set(sx * (L.hallW * 0.5 - 0.24 * S), hallTopY + parapetH * 0.5 - 0.04 * S, 0);
        animGroup.add(pl);
    }
    paraFBGeo.dispose();
    paraLRGeo.dispose();

    // 3. Classical Front Portico (+Z): Recessed Vestibule, Double Doors, 4 Columns, Entablature, Pediment & 512px Plaque
    const frontWallZ = L.hallD * 0.5;
    const vestibule = markNamedPart(makeMesh(
        'city_hall_entry_vestibule',
        makeRecessedPanel(3.8 * S, 4.1 * S, 0.78 * S, 0.34 * S, 0.48 * S, 0.05 * S, { face: '+z' }),
        matDarkStone
    ));
    vestibule.position.set(0, L.deckY + 2.05 * S, frontWallZ + 0.14 * S);
    animGroup.add(vestibule);

    const doorGeo = makeRoundedBox(1.38 * S, 3.25 * S, 0.18 * S, 0.04 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const doorLeaf = makeMesh(`city_hall_entry_door_${sx > 0 ? 'l' : 'r'}`, doorGeo, matWood);
        doorLeaf.position.set(sx * 0.72 * S, L.deckY + 1.66 * S, frontWallZ + 0.18 * S);
        animGroup.add(doorLeaf);
        const handle = makeMesh(`city_hall_door_handle_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.48 * S, 0.12 * S, 0.02 * S, 1, 2.3), matTrim);
        handle.position.set(sx * 0.18 * S, L.deckY + 1.55 * S, frontWallZ + 0.30 * S);
        animGroup.add(handle);
    }
    doorGeo.dispose();

    const transom = makeMesh(
        'city_hall_entry_transom',
        makeRoundedBox(2.9 * S, 0.46 * S, 0.16 * S, 0.04 * S, 1, 2.4),
        matGlass,
        false
    );
    transom.position.set(0, L.deckY + 3.55 * S, frontWallZ + 0.22 * S);
    animGroup.add(transom);

    const colSeg = lodSeg(14, 10);
    const colProfile = [
        [0, 0], [L.rPorticoCol * 1.38, 0], [L.rPorticoCol * 1.32, 0.24 * S],
        [L.rPorticoCol * 1.06, 0.42 * S], [L.rPorticoCol * 0.94, L.porticoColH - 0.50 * S],
        [L.rPorticoCol * 1.24, L.porticoColH - 0.24 * S], [L.rPorticoCol * 1.42, L.porticoColH],
        [0, L.porticoColH]
    ];
    const porticoColGeo = makeLatheProfile(colProfile, colSeg);
    const colBaseGeo = makeRoundedBox(0.84 * S, 0.36 * S, 0.84 * S, 0.05 * S, 1, 2.4);
    const colXList = [-2.55 * S, -1.05 * S, 1.05 * S, 2.55 * S];
    const porticoFrontZ = frontWallZ + L.porticoD - 0.28 * S;
    for (const [ci, cx] of colXList.entries()) {
        const cBase = makeMesh(`city_hall_portico_col_base_${ci + 1}`, colBaseGeo, matDarkStone);
        cBase.position.set(cx, L.deckY + 0.16 * S, porticoFrontZ);
        animGroup.add(cBase);
        const col = makeMesh(`city_hall_portico_col_${ci + 1}`, porticoColGeo, matStone);
        col.position.set(cx, L.deckY + 0.30 * S, porticoFrontZ);
        animGroup.add(col);
    }
    porticoColGeo.dispose();
    colBaseGeo.dispose();

    const entabY = L.deckY + L.porticoColH + 0.64 * S;
    const entablature = markNamedPart(makeMesh(
        'city_hall_portico_entablature',
        makeRoundedBox(L.porticoW + 0.44 * S, 0.88 * S, L.porticoD + 0.42 * S, 0.08 * S, 2, 2.45),
        matStone
    ));
    entablature.position.set(0, entabY, frontWallZ + L.porticoD * 0.5 - 0.06 * S);
    animGroup.add(entablature);

    mountSurfaceDecal('city_hall_sign_plaque', entablature, matPlaque, [3.6 * S, 0.72 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.022 * S, parent: animGroup
    });

    const pedHalfW = L.porticoW * 0.5 + 0.36 * S;
    const pedH = 1.65 * S;
    const pedPts = [[-pedHalfW, 0], [pedHalfW, 0], [0, pedH]];
    const pediment = markNamedPart(makeMesh(
        'city_hall_portico_pediment',
        bakeConvexEdgeHighlight(makeBeveledExtrude(pedPts, L.porticoD + 0.36 * S, 0.09 * S, { axis: 'z', bevelSegments: 2 })),
        matStone
    ));
    pediment.position.set(0, entabY + 0.42 * S, frontWallZ + L.porticoD * 0.5 - 0.04 * S);
    animGroup.add(pediment);

    const pedCrest = makeMesh(
        'city_hall_pediment_medallion',
        makeLatheProfile([[0, 0], [0.46 * S, 0], [0.42 * S, 0.16 * S], [0, 0.16 * S]], lodSeg(14, 10)),
        matTrim
    );
    pedCrest.rotation.x = Math.PI * 0.5;
    pedCrest.position.set(0, entabY + 0.96 * S, frontWallZ + L.porticoD + 0.12 * S);
    animGroup.add(pedCrest);

    // 4. Facade Windows (Front Wings, Left/Right Sides & Rear -Z Balcony for Full 4-View Detail)
    const winFrameGeoZ = makeRecessedPanel(1.36 * S, 2.35 * S, 0.34 * S, 0.18 * S, 0.20 * S, 0.04 * S, { face: '+z' });
    const winPaneGeoZ = makeRoundedBox(0.92 * S, 1.90 * S, 0.10 * S, 0.02 * S, 1, 2.3);
    for (const sx of [-1, 1]) {
        for (const [ri, wy] of [L.deckY + 2.15 * S, L.deckY + 5.15 * S].entries()) {
            const wf = makeMesh(`city_hall_front_win_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, winFrameGeoZ, matDarkStone);
            wf.position.set(sx * 4.55 * S, wy, frontWallZ + 0.06 * S);
            animGroup.add(wf);
            const wp = makeMesh(`city_hall_front_glass_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, winPaneGeoZ, matGlass, false);
            wp.position.set(sx * 4.55 * S, wy, frontWallZ + 0.10 * S);
            animGroup.add(wp);
        }
    }
    winFrameGeoZ.dispose();
    winPaneGeoZ.dispose();

    const winFrameGeoX = makeRecessedPanel(0.34 * S, 2.35 * S, 1.36 * S, 0.18 * S, 0.20 * S, 0.04 * S, { face: '+x' });
    const winFrameGeoNegX = makeRecessedPanel(0.34 * S, 2.35 * S, 1.36 * S, 0.18 * S, 0.20 * S, 0.04 * S, { face: '-x' });
    const winPaneGeoX = makeRoundedBox(0.10 * S, 1.90 * S, 0.92 * S, 0.02 * S, 1, 2.3);
    for (const sx of [-1, 1]) {
        const frameGeo = sx > 0 ? winFrameGeoX : winFrameGeoNegX;
        for (const [wi, wz] of [-2.4 * S, 0, 2.4 * S].entries()) {
            const wf = makeMesh(`city_hall_side_win_${sx > 0 ? 'l' : 'r'}_${wi + 1}`, frameGeo, matDarkStone);
            wf.position.set(sx * (L.hallW * 0.5 + 0.06 * S), L.deckY + 4.35 * S, wz);
            animGroup.add(wf);
            const wp = makeMesh(`city_hall_side_glass_${sx > 0 ? 'l' : 'r'}_${wi + 1}`, winPaneGeoX, matGlass, false);
            wp.position.set(sx * (L.hallW * 0.5 + 0.10 * S), L.deckY + 4.35 * S, wz);
            animGroup.add(wp);
        }
    }
    winFrameGeoX.dispose();
    winFrameGeoNegX.dispose();
    winPaneGeoX.dispose();

    const rearWallZ = -L.hallD * 0.5;
    const rearWinGeo = makeRecessedPanel(1.55 * S, 2.55 * S, 0.34 * S, 0.18 * S, 0.20 * S, 0.04 * S, { face: '-z' });
    const rearPaneGeo = makeRoundedBox(1.10 * S, 2.08 * S, 0.10 * S, 0.02 * S, 1, 2.3);
    for (const [ri, rx] of [-3.4 * S, 0, 3.4 * S].entries()) {
        const rwf = makeMesh(`city_hall_rear_win_${ri + 1}`, rearWinGeo, matDarkStone);
        rwf.position.set(rx, L.deckY + 4.55 * S, rearWallZ - 0.06 * S);
        animGroup.add(rwf);
        const rwp = makeMesh(`city_hall_rear_glass_${ri + 1}`, rearPaneGeo, matGlass, false);
        rwp.position.set(rx, L.deckY + 4.55 * S, rearWallZ - 0.10 * S);
        animGroup.add(rwp);
    }
    rearWinGeo.dispose();
    rearPaneGeo.dispose();

    const rearBalcony = makeMesh(
        'city_hall_rear_balcony',
        makeRoundedBox(4.8 * S, 0.42 * S, 1.15 * S, 0.06 * S, 1, 2.4),
        matDarkStone
    );
    rearBalcony.position.set(0, L.deckY + 2.95 * S, rearWallZ - 0.52 * S);
    animGroup.add(rearBalcony);

    // 5. Tower Podium, Stepped Tiers & Four-Faced Clock Belfry
    const podiumBaseY = hallTopY - 0.06 * S;
    const podium = markNamedPart(makeMesh(
        'city_hall_tower_podium',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumW, 0.14 * S, 2, 2.45)),
        matStone
    ));
    podium.position.set(0, podiumBaseY + L.podiumH * 0.5, 0);
    animGroup.add(podium);

    const podiumCornice = makeMesh(
        'city_hall_podium_cornice',
        makeRoundedBox(L.podiumW + 0.44 * S, 0.36 * S, L.podiumW + 0.44 * S, 0.07 * S, 1, 2.45),
        matDarkStone
    );
    podiumCornice.position.set(0, podiumBaseY + L.podiumH - 0.12 * S, 0);
    animGroup.add(podiumCornice);

    const urnGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.22 * S, 0.24 * S], [0.34 * S, 0.58 * S],
        [0.24 * S, 0.92 * S], [0.10 * S, 1.12 * S], [0, 1.16 * S]
    ], lodSeg(10, 8));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const urn = makeMesh(`city_hall_podium_urn_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, urnGeo, matTrim);
            urn.position.set(sx * (L.podiumW * 0.46), podiumBaseY + L.podiumH + 0.02 * S, sz * (L.podiumW * 0.46));
            animGroup.add(urn);
        }
    }
    urnGeo.dispose();

    let curY = podiumBaseY + L.podiumH - 0.04 * S;
    let curW = L.tierBaseW;
    for (let ti = 0; ti < L.tierSegments; ti++) {
        const tierMesh = markNamedPart(makeMesh(
            `city_hall_tower_tier_${ti + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(curW, L.tierH, curW, 0.12 * S, 2, 2.45)),
            matStone
        ));
        tierMesh.position.set(0, curY + L.tierH * 0.5, 0);
        animGroup.add(tierMesh);

        const tierCornice = makeMesh(
            `city_hall_tier_cornice_${ti + 1}`,
            makeRoundedBox(curW + 0.42 * S, 0.30 * S, curW + 0.42 * S, 0.06 * S, 1, 2.45),
            matTrim
        );
        tierCornice.position.set(0, curY + L.tierH - 0.12 * S, 0);
        animGroup.add(tierCornice);

        const slitGeoZ = makeRoundedBox(0.68 * S, L.tierH * 0.58, 0.14 * S, 0.03 * S, 1, 2.3);
        const slitGeoX = makeRoundedBox(0.14 * S, L.tierH * 0.58, 0.68 * S, 0.03 * S, 1, 2.3);
        for (const sgn of [-1, 1]) {
            const sZ = makeMesh(`city_hall_tier_${ti + 1}_slit_z_${sgn > 0 ? 'f' : 'b'}`, slitGeoZ, matGlass, false);
            sZ.position.set(0, curY + L.tierH * 0.5, sgn * (curW * 0.5 + 0.04 * S));
            animGroup.add(sZ);
            const sX = makeMesh(`city_hall_tier_${ti + 1}_slit_x_${sgn > 0 ? 'l' : 'r'}`, slitGeoX, matGlass, false);
            sX.position.set(sgn * (curW * 0.5 + 0.04 * S), curY + L.tierH * 0.5, 0);
            animGroup.add(sX);
        }
        slitGeoZ.dispose();
        slitGeoX.dispose();

        curY += L.tierH - 0.04 * S;
        curW -= L.tierStepInset;
    }

    const belfryW = Math.max(curW, 4.15 * S);
    const belfryCenterY = curY + L.belfryH * 0.5;
    const belfry = markNamedPart(makeMesh(
        'city_hall_clock_belfry',
        bakeConvexEdgeHighlight(makeRoundedBox(belfryW, L.belfryH, belfryW, 0.12 * S, 2, 2.45)),
        matStone
    ));
    belfry.position.set(0, belfryCenterY, 0);
    animGroup.add(belfry);

    const belfryCornice = makeMesh(
        'city_hall_belfry_cornice',
        makeRoundedBox(belfryW + 0.54 * S, 0.38 * S, belfryW + 0.54 * S, 0.07 * S, 2, 2.45),
        matDarkStone
    );
    belfryCornice.position.set(0, curY + L.belfryH - 0.14 * S, 0);
    animGroup.add(belfryCornice);

    const clockBezelGeo = makeLatheProfile([
        [0, 0], [L.rClock * 1.06, 0], [L.rClock * 1.10, 0.14 * S],
        [L.rClock * 0.96, 0.18 * S], [L.rClock * 0.92, 0.12 * S], [0, 0.12 * S]
    ], lodSeg(18, 12));
    const clockFaces = [
        { tag: 'f', face: '+z', pos: [0, belfryCenterY, belfryW * 0.5 + 0.08 * S], size: [L.rClock * 2.08, L.rClock * 2.08, 0.22 * S], rot: [Math.PI * 0.5, 0, 0] },
        { tag: 'b', face: '-z', pos: [0, belfryCenterY, -(belfryW * 0.5 + 0.08 * S)], size: [L.rClock * 2.08, L.rClock * 2.08, 0.22 * S], rot: [-Math.PI * 0.5, 0, 0] },
        { tag: 'l', face: '+x', pos: [belfryW * 0.5 + 0.08 * S, belfryCenterY, 0], size: [0.22 * S, L.rClock * 2.08, L.rClock * 2.08], rot: [0, 0, -Math.PI * 0.5] },
        { tag: 'r', face: '-x', pos: [-(belfryW * 0.5 + 0.08 * S), belfryCenterY, 0], size: [0.22 * S, L.rClock * 2.08, L.rClock * 2.08], rot: [0, 0, Math.PI * 0.5] }
    ];
    for (const cf of clockFaces) {
        const housing = makeMesh(
            `city_hall_clock_housing_${cf.tag}`,
            makeRoundedBox(cf.size[0], cf.size[1], cf.size[2], 0.06 * S, 1, 2.4),
            matTrim
        );
        housing.position.set(cf.pos[0], cf.pos[1], cf.pos[2]);
        animGroup.add(housing);
        mountSurfaceDecal(`city_hall_clock_dial_${cf.tag}`, housing, matClockDial, [L.rClock * 1.72, L.rClock * 1.72], {
            face: cf.face, shape: 'circle', surfaceOffset: 0.022 * S, parent: animGroup
        });
    }
    clockBezelGeo.dispose();

    // 6. Colonnaded Rotunda Drum, Ribbed Dome, Lantern Cupola & Aviation Spire
    const drumBaseY = curY + L.belfryH - 0.04 * S;
    const drumSeg = lodSeg(24, 16);
    const drumGeo = makeLatheProfile([
        [0, 0], [L.rDrum * 1.12, 0], [L.rDrum * 1.12, 0.34 * S],
        [L.rDrum * 0.94, 0.42 * S], [L.rDrum * 0.94, L.drumH - 0.34 * S],
        [L.rDrum * 1.16, L.drumH - 0.24 * S], [L.rDrum * 1.16, L.drumH], [0, L.drumH]
    ], drumSeg);
    const drum = markNamedPart(makeMesh('city_hall_rotunda_drum', drumGeo, matStone));
    drum.position.set(0, drumBaseY, 0);
    animGroup.add(drum);
    drumGeo.dispose();

    const drumColGeo = makeLatheProfile([
        [0, 0], [L.rDrumCol * 1.35, 0], [L.rDrumCol, 0.16 * S],
        [L.rDrumCol * 0.92, L.drumH - 0.56 * S], [L.rDrumCol * 1.32, L.drumH - 0.40 * S],
        [0, L.drumH - 0.40 * S]
    ], lodSeg(10, 8));
    const drumColCount = 8;
    for (let i = 0; i < drumColCount; i++) {
        const ang = (i / drumColCount) * Math.PI * 2 + Math.PI / 8;
        const dCol = makeMesh(`city_hall_drum_col_${i + 1}`, drumColGeo, matStone);
        dCol.position.set(Math.cos(ang) * (L.rDrum * 1.02), drumBaseY + 0.28 * S, Math.sin(ang) * (L.rDrum * 1.02));
        animGroup.add(dCol);
    }
    drumColGeo.dispose();

    const clerestoryGeo = makeRoundedBox(0.36 * S, L.drumH * 0.52, 0.12 * S, 0.03 * S, 1, 2.3);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const cWin = makeMesh(`city_hall_drum_window_${i + 1}`, clerestoryGeo, matGlass, false);
        cWin.position.set(Math.cos(ang) * (L.rDrum * 0.95), drumBaseY + L.drumH * 0.5, Math.sin(ang) * (L.rDrum * 0.95));
        cWin.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(cWin);
    }
    clerestoryGeo.dispose();

    const domeBaseY = drumBaseY + L.drumH - 0.04 * S;
    const domePts = [[0, 0], [L.rDome * 1.02, 0]];
    const domeSteps = 10;
    for (let di = 0; di <= domeSteps; di++) {
        const t = di / domeSteps;
        const theta = t * Math.PI * 0.48;
        const rx = L.rLantern * 0.96 + (L.rDome - L.rLantern * 0.96) * Math.pow(Math.cos(theta), 0.78);
        const ry = Math.sin(theta) * L.domeH;
        domePts.push([rx, ry]);
    }
    domePts.push([0, L.domeH]);
    const domeGeo = makeLatheProfile(domePts, lodSeg(24, 16));
    const domeMesh = markNamedPart(makeMesh('city_hall_main_dome', domeGeo, matDome));
    domeMesh.position.set(0, domeBaseY, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const ribCount = 8;
    for (let ri = 0; ri < ribCount; ri++) {
        const ang = (ri / ribCount) * Math.PI * 2;
        const pts = [];
        for (let si = 0; si <= 6; si++) {
            const t = si / 6;
            const theta = t * Math.PI * 0.47;
            const rr = L.rLantern * 0.98 + (L.rDome - L.rLantern * 0.98) * Math.pow(Math.cos(theta), 0.78) + 0.03 * S;
            pts.push([Math.cos(ang) * rr, domeBaseY + Math.sin(theta) * L.domeH, Math.sin(ang) * rr]);
        }
        const ribGeo = makeTaperedTube(pts, [0.11 * S, 0.09 * S, 0.07 * S], 10, 6, { capEnds: true });
        animGroup.add(makeMesh(`city_hall_dome_rib_${ri + 1}`, ribGeo, matTrim));
        ribGeo.dispose();
    }

    const lanternBaseY = domeBaseY + L.domeH - 0.06 * S;
    const lanternBase = makeMesh(
        'city_hall_lantern_base',
        makeLatheProfile([[0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 1.06, 0.36 * S], [0, 0.36 * S]], lodSeg(16, 12)),
        matStone
    );
    lanternBase.position.set(0, lanternBaseY, 0);
    animGroup.add(lanternBase);

    const lanternCore = markNamedPart(makeMesh(
        'city_hall_lantern_core',
        makeLatheProfile([
            [0, 0], [L.rLantern * 0.68, 0], [L.rLantern * 0.68, L.lanternH - 0.42 * S], [0, L.lanternH - 0.42 * S]
        ], lodSeg(14, 10)),
        matGlow,
        false
    ));
    lanternCore.position.set(0, lanternBaseY + 0.30 * S, 0);
    animGroup.add(lanternCore);

    const lanternColGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.08 * S, L.lanternH - 0.36 * S], [0, L.lanternH - 0.36 * S]
    ], 8);
    for (let li = 0; li < 6; li++) {
        const ang = (li / 6) * Math.PI * 2;
        const lCol = makeMesh(`city_hall_lantern_col_${li + 1}`, lanternColGeo, matTrim);
        lCol.position.set(Math.cos(ang) * (L.rLantern * 0.92), lanternBaseY + 0.28 * S, Math.sin(ang) * (L.rLantern * 0.92));
        animGroup.add(lCol);
    }
    lanternColGeo.dispose();

    const lanternCapY = lanternBaseY + L.lanternH - 0.12 * S;
    const lanternCap = makeMesh(
        'city_hall_lantern_cap',
        makeLatheProfile([
            [0, 0], [L.rLantern * 1.14, 0], [L.rLantern * 0.92, 0.32 * S],
            [L.rLantern * 0.45, 0.72 * S], [0, 0.86 * S]
        ], lodSeg(16, 12)),
        matDome
    );
    lanternCap.position.set(0, lanternCapY, 0);
    animGroup.add(lanternCap);

    const spireBaseY = lanternCapY + 0.76 * S;
    const spireMesh = markNamedPart(makeMesh(
        'city_hall_spire_needle',
        makeLatheProfile([
            [0, 0], [L.rSpire * 1.25, 0], [L.rSpire * 0.72, L.spireH * 0.35],
            [L.rSpire * 0.36, L.spireH * 0.75], [0.04 * S, L.spireH], [0, L.spireH + 0.06 * S]
        ], lodSeg(12, 8)),
        matTrim
    ));
    spireMesh.position.set(0, spireBaseY, 0);
    animGroup.add(spireMesh);

    const spireRibbonGeo = wrapRibbonOnSurface(
        (y, t) => L.rSpire * (1.28 - 0.88 * t) + 0.03 * S,
        spireBaseY + 0.24 * S,
        spireBaseY + L.spireH * 0.76,
        { turns: 2.0, samples: 24, thickness: 0.045 * S, width: 0.12 * S, embed: 0.015 * S }
    );
    animGroup.add(makeMesh('city_hall_spire_helical_trim', spireRibbonGeo, matTrim));
    spireRibbonGeo.dispose();

    const spireTipY = spireBaseY + L.spireH;
    const beacon = markNamedPart(makeMesh(
        'city_hall_aviation_beacon',
        new THREE.SphereGeometry(L.rBeacon, 12, 8),
        matGlow,
        false
    ));
    beacon.position.set(0, spireTipY + L.rBeacon * 0.75, 0);
    animGroup.add(beacon);

    // 7. Hero Asymmetry: Left-Wing Civic Flagpole (+Skinned Pennant) & Right-Wing Rooftop Service Cupola
    const flagMastX = L.hallW * 0.40;
    const flagMastZ = L.hallD * 0.28;
    const flagMastH = 3.8 * S;
    const flagMast = markNamedPart(makeMesh(
        'city_hall_flagpole_mast',
        makeLatheProfile([[0, 0], [0.16 * S, 0], [0.09 * S, 0.32 * S], [0.055 * S, flagMastH], [0, flagMastH + 0.04 * S]], 10),
        matTrim
    ));
    flagMast.position.set(flagMastX, hallTopY - 0.06 * S, flagMastZ);
    animGroup.add(flagMast);

    const flagGeo = makeSubdividedSheet(1.75 * S, 0.96 * S, 0.03 * S, {
        segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.88, pleatAmp: 0.05 * S, pleatCount: 2, centered: false
    });
    flagGeo.translate(0.05 * S, -0.48 * S, 0);
    const flagRig = bindAutoSkinByAxis('city_hall_civic_flag', flagGeo, matFlag, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup, shadow: true
    });
    flagGeo.dispose();
    if (flagRig && flagRig.group) {
        flagRig.group.position.set(flagMastX, hallTopY + flagMastH - 0.56 * S, flagMastZ);
        if (flagRig.mesh) flagRig.mesh.receiveShadow = false;
        if (flagRig.bones && flagRig.bones[0]) {
            registerJoint(flagRig.bones[0], {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-12, 12] }
            });
        }
    }

    const serviceBox = makeMesh(
        'city_hall_roof_service_cupola',
        makeRoundedBox(1.55 * S, 1.05 * S, 1.55 * S, 0.08 * S, 1, 2.4),
        matDarkStone
    );
    serviceBox.position.set(-L.hallW * 0.36, hallTopY + 0.48 * S, -L.hallD * 0.24);
    animGroup.add(serviceBox);

    const weatherVane = makeMesh(
        'city_hall_weather_mast',
        makeLatheProfile([[0, 0], [0.08 * S, 0], [0.04 * S, 1.65 * S], [0, 1.68 * S]], 8),
        matTrim
    );
    weatherVane.position.set(-L.hallW * 0.36, hallTopY + 0.96 * S, -L.hallD * 0.24);
    animGroup.add(weatherVane);

    // 8. Optional Plaza Floodlights & Portico Lanterns
    if (L.hasFloodlights) {
        const bollardGeo = makeRoundedBox(0.56 * S, 0.92 * S, 0.56 * S, 0.08 * S, 1, 2.4);
        const lensGeo = new THREE.SphereGeometry(0.22 * S, 10, 8);
        for (const [fx, fz, tag] of [
            [-0.86, 0.84, 'fl'], [0.86, 0.84, 'fr'],
            [-0.86, -0.84, 'bl'], [0.86, -0.84, 'br']
        ]) {
            const post = makeMesh(`city_hall_floodlight_${tag}`, bollardGeo, matDarkStone);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.34 * S, embed: 0.05 * S });
            animGroup.add(post);
            const lens = makeMesh(`city_hall_flood_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.54 * S, post.position.z);
            animGroup.add(lens);
        }
        bollardGeo.dispose();
        lensGeo.dispose();

        const lampPostGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.12 * S, 0.25 * S], [0.08 * S, 1.15 * S], [0.18 * S, 1.25 * S], [0, 1.25 * S]
        ], 10);
        const globeGeo = new THREE.SphereGeometry(0.24 * S, 10, 8);
        for (const sx of [-1, 1]) {
            const lp = makeMesh(`city_hall_portico_lantern_${sx > 0 ? 'l' : 'r'}`, lampPostGeo, matTrim);
            lp.position.set(sx * 3.12 * S, L.deckY * 0.84, stairStartZ + 1.62 * S);
            animGroup.add(lp);
            const gl = makeMesh(`city_hall_portico_globe_${sx > 0 ? 'l' : 'r'}`, globeGeo, matGlow, false);
            gl.position.set(sx * 3.12 * S, L.deckY * 0.84 + 1.38 * S, stairStartZ + 1.62 * S);
            animGroup.add(gl);
        }
        lampPostGeo.dispose();
        globeGeo.dispose();
    }

    // 9. Bounded-Autonomy Sockets & Analytical Architecture Colliders
    addSocket('front_entry', animGroup, [0, L.deckY, frontWallZ + L.porticoD + 0.65 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, spireTipY + L.rBeacon * 1.55, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('wall_mount', animGroup, [0, entabY, frontWallZ + L.porticoD + 0.24 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addCollider({
        name: 'col_city_hall_base', type: 'box', parentNode: animGroup,
        center: [0, (L.deckY + L.hallH) * 0.5, 0],
        halfExtents: [L.stepW * 0.5, (L.deckY + L.hallH) * 0.5, L.stepD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_city_hall_tower', type: 'box', parentNode: animGroup,
        center: [0, (podiumBaseY + drumBaseY + L.drumH) * 0.5, 0],
        halfExtents: [L.podiumW * 0.5, (drumBaseY + L.drumH - podiumBaseY) * 0.5, L.podiumW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_city_hall_dome_spire', type: 'box', parentNode: animGroup,
        center: [0, (domeBaseY + spireTipY + L.rBeacon) * 0.5, 0],
        halfExtents: [L.rDome, (spireTipY + L.rBeacon - domeBaseY) * 0.5, L.rDome],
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
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}