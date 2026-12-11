// Asset: city_hall_tower | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental neoclassical City Hall Clock Tower (24-34m) with grand portico, asymmetric civic flagpole & press annex, 4 illuminated 512px clock dials, open belfry lantern, and copper/slate spire.

export const meta = {
    id: 'city_hall_tower',
    name: 'City Hall Clock Tower',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'civic_monument'],
    sceneTags: ['landmark', 'city_hall', 'clock_tower', 'civic', 'tower', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_copper', options: ['limestone_copper', 'granite_gold', 'terracotta_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.12, step: 0.02 },
        hasBelfryLantern: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.06, step: 0.02 }
    },
    presets: {
        default_hero: {
            label: 'Limestone & Verdigris',
            values: { colorway: 'limestone_copper', accentColor: '', spireRatio: 1.0, hasBelfryLantern: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Classic Town Hall',
            values: { colorway: 'terracotta_slate', accentColor: '', spireRatio: 0.92, hasBelfryLantern: false, hasFloodlights: false, nightMode: false, scale: 0.96 }
        },
        grand_max: {
            label: 'Grand Civic Cathedral',
            values: { colorway: 'granite_gold', accentColor: '', spireRatio: 1.12, hasBelfryLantern: true, hasFloodlights: true, nightMode: false, scale: 1.04 }
        },
        night_or_state: {
            label: 'Midnight Clock Beacon',
            values: { colorway: 'granite_gold', accentColor: '#FF9E2C', spireRatio: 1.04, hasBelfryLantern: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Terracotta Civic Spire',
            values: { colorway: 'terracotta_slate', accentColor: '#00E5FF', spireRatio: 1.08, hasBelfryLantern: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['city_civic_fountain', 'city_asphalt_avenue', 'city_patrol_cruiser', 'city_metro_entrance'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, placeOnPlinth, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_copper', 'granite_gold', 'terracotta_slate'], 'limestone_copper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.12, 1.0);
    const hasBelfryLantern = options.hasBelfryLantern !== undefined ? Boolean(options.hasBelfryLantern) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.06, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasBelfryLantern, hasFloodlights, nightMode, scale: S });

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
        limestone_copper: {
            stone: '#E6DEC8',
            stoneDark: '#7A828E',
            roof: '#4B8E7A',
            brass: '#D4A24C',
            wood: '#6E4726',
            banner: '#2F6FD6',
            glass: '#8FD3F4',
            glow: '#FFAE42'
        },
        granite_gold: {
            stone: '#C9CFD6',
            stoneDark: '#4D5562',
            roof: '#394659',
            brass: '#DFB15B',
            wood: '#5A3A22',
            banner: '#C93B4B',
            glass: '#7CC6EE',
            glow: '#FF9E2C'
        },
        terracotta_slate: {
            stone: '#D6A884',
            stoneDark: '#6A5B53',
            roof: '#4A5260',
            brass: '#C99646',
            wood: '#684227',
            banner: '#3B8C5A',
            glass: '#9AD4EC',
            glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_copper;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = 11.4 * S;
    const plinthD = 10.6 * S;
    const plinthH = 1.40 * S;
    const podiumW = 8.4 * S;
    const podiumD = 7.6 * S;
    const podiumH = 5.40 * S;
    const porticoW = 4.8 * S;
    const porticoD = 1.75 * S;
    const shaftW = 4.6 * S;
    const shaftH = 10.40 * S * spireRatio;
    const clockW = 4.35 * S;
    const clockH = 3.85 * S;
    const belfryW = 3.25 * S;
    const belfryH = hasBelfryLantern ? 2.85 * S * spireRatio : 1.05 * S;
    const roofH = 3.60 * S * spireRatio;
    const finialH = 1.95 * S * spireRatio;

    const L = strictLayout({
        S,
        plinthW,
        plinthD,
        plinthH,
        podiumW,
        podiumD,
        podiumH,
        porticoW,
        porticoD,
        shaftW,
        shaftH,
        clockW,
        clockH,
        belfryW,
        belfryH,
        roofH,
        finialH,
        podiumBaseY: plinthH - 0.04 * S,
        shaftBaseY: plinthH + podiumH - 0.08 * S,
        clockBaseY: plinthH + podiumH + shaftH - 0.12 * S,
        belfryBaseY: plinthH + podiumH + shaftH + clockH - 0.16 * S,
        roofBaseY: plinthH + podiumH + shaftH + clockH + belfryH - 0.20 * S,
        finialBaseY: plinthH + podiumH + shaftH + clockH + belfryH + roofH - 0.28 * S,
        rClock: 1.24 * S,
        rCol: 0.26 * S,
        rBell: 0.62 * S,
        rBeacon: 0.28 * S,
        rPole: 0.08 * S,
        annexW: 2.35 * S,
        annexD: 4.40 * S,
        annexH: 3.70 * S,
        hasBelfryLantern,
        hasFloodlights
    });

    const matStone = makeMat('mat_ch_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.87,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_ch_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.90,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matRoof = makeMat('mat_ch_roof', 'secondary_trim', {
        color: pal.roof,
        roughness: 0.56,
        metalness: 0.22,
        microTexture: true,
        microKind: 'roof_tiles'
    });
    const matBrass = makeMat('mat_ch_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_ch_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood'
    });
    const matBanner = makeMat('mat_ch_banner', 'cloth_accent', {
        color: pal.banner,
        roughness: 0.82,
        metalness: 0.02,
        microTexture: true,
        microKind: 'cloth_fold',
        side: THREE.DoubleSide
    });
    const matGlass = makeMat('mat_ch_window_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.18,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.10 : 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.10,
        nightUseAccent: true
    });
    const matGlow = makeMat('mat_ch_beacon_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matClockDial = makeCanvasDecal('mat_ch_clock_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.48;
        ctx2d.fillStyle = '#FFF7E6';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = '#3A414A';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.90, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.62, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let i = 0; i < 60; i++) {
            const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
            const isMajor = i % 5 === 0;
            const r0 = rOuter * (isMajor ? 0.78 : 0.84);
            const r1 = rOuter * 0.89;
            ctx2d.strokeStyle = isMajor ? '#20242C' : '#6A717D';
            ctx2d.lineWidth = isMajor ? 8 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#20242C';
        ctx2d.font = 'bold 44px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('XII', cx, cy - rOuter * 0.66, 76);
        ctx2d.fillText('III', cx + rOuter * 0.66, cy, 66);
        ctx2d.fillText('VI', cx, cy + rOuter * 0.68, 66);
        ctx2d.fillText('IX', cx - rOuter * 0.66, cy, 66);

        ctx2d.strokeStyle = '#20242C';
        ctx2d.lineCap = 'round';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx - rOuter * 0.42, cy - rOuter * 0.24);
        ctx2d.stroke();

        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + rOuter * 0.54, cy - rOuter * 0.34);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 20, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.22,
        metalness: 0.05,
        dayEmissive: '#FFF2D0',
        dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_ch_civic_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#6E7886';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(28, 28, w - 56, h - 56);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 62px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CITY HALL', w * 0.5, h * 0.44, w - 96);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('CIVIC CLOCK TOWER · EST. 1898', w * 0.5, h * 0.76, w - 110);
    }, {
        width: 512,
        height: 192,
        roughness: 0.35,
        metalness: 0.25,
        dayEmissive: pal.brass,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_copper;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ch_stone) matByName.mat_ch_stone.color.set(p.stone);
        if (matByName.mat_ch_stone_dark) matByName.mat_ch_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_ch_roof) matByName.mat_ch_roof.color.set(p.roof);
        if (matByName.mat_ch_brass) matByName.mat_ch_brass.color.set(p.brass);
        if (matByName.mat_ch_wood) matByName.mat_ch_wood.color.set(p.wood);
        if (matByName.mat_ch_banner) matByName.mat_ch_banner.color.set(p.banner);
        if (matByName.mat_ch_window_glass) {
            matByName.mat_ch_window_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_ch_window_glass, g, 0.12);
            setNightEmissive(matByName.mat_ch_window_glass, g, 1.10);
        }
        if (matByName.mat_ch_beacon_glow) {
            matByName.mat_ch_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_ch_beacon_glow, g, 0.30);
            setNightEmissive(matByName.mat_ch_beacon_glow, g, 1.65);
        }
        if (matByName.mat_ch_clock_dial) {
            setDayEmissive(matByName.mat_ch_clock_dial, '#FFF2D0', 0.10);
            setNightEmissive(matByName.mat_ch_clock_dial, g, 1.05);
        }
        if (matByName.mat_ch_civic_plaque) {
            setDayEmissive(matByName.mat_ch_civic_plaque, p.brass, 0.12);
            setNightEmissive(matByName.mat_ch_civic_plaque, g, 0.95);
        }
    });

    // 1. Stepped Civic Plinth & Front Grand Staircase
    const baseCurb = markNamedPart(makeMesh('cityhall_plaza_curb', makeRoundedBox(L.plinthW + 1.10 * S, 0.42 * S, L.plinthD + 1.10 * S, 0.10 * S, 2, 2.5), matStoneDark));
    baseCurb.position.set(0, 0.21 * S, 0);
    animGroup.add(baseCurb);

    const plinth = markNamedPart(makeMesh('cityhall_terrace_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.5), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCap = makeMesh('cityhall_terrace_cap', makeRoundedBox(L.plinthW + 0.18 * S, 0.22 * S, L.plinthD + 0.18 * S, 0.06 * S, 1, 2.4), matStoneDark);
    plinthCap.position.set(0, L.plinthH - 0.08 * S, 0);
    animGroup.add(plinthCap);

    for (let si = 0; si < 4; si++) {
        const stepW = (L.porticoW + 0.85 * S) - si * 0.24 * S;
        const stepH = (L.plinthH * 0.25);
        const stepD = 0.48 * S;
        const step = makeMesh(`cityhall_front_step_${si + 1}`, makeRoundedBox(stepW, stepH, stepD, 0.04 * S, 1, 2.4), si % 2 === 0 ? matStone : matStoneDark);
        step.position.set(0, stepH * (si + 0.5), L.plinthD * 0.5 + (3.5 - si) * 0.36 * S);
        animGroup.add(step);
    }

    const cheekGeo = makeRoundedBox(0.46 * S, L.plinthH * 0.95, 1.85 * S, 0.07 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`cityhall_stair_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matStoneDark);
        cheek.position.set(sx * (L.porticoW * 0.5 + 0.48 * S), L.plinthH * 0.48, L.plinthD * 0.5 + 0.72 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // 2. Main Neoclassical Podium Hall & Recessed Grand Portico
    const podium = markNamedPart(makeMesh('cityhall_podium_hall', bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.16 * S, 2, 2.5)), matStone));
    podium.position.set(0, L.podiumBaseY + L.podiumH * 0.5, 0);
    animGroup.add(podium);

    const podiumPlinthTrim = makeMesh('cityhall_podium_watertable', makeRoundedBox(L.podiumW + 0.26 * S, 0.56 * S, L.podiumD + 0.26 * S, 0.08 * S, 1, 2.4), matStoneDark);
    podiumPlinthTrim.position.set(0, L.podiumBaseY + 0.28 * S, 0);
    const podiumCornice = markNamedPart(makeMesh('cityhall_podium_cornice', makeRoundedBox(L.podiumW + 0.52 * S, 0.46 * S, L.podiumD + 0.52 * S, 0.09 * S, 2, 2.4), matStoneDark));
    podiumCornice.position.set(0, L.podiumBaseY + L.podiumH - 0.16 * S, 0);
    const podiumRoofCap = makeMesh('cityhall_podium_roof_cap', makeRoundedBox(L.podiumW - 0.18 * S, 0.32 * S, L.podiumD - 0.18 * S, 0.08 * S, 1, 2.4), matRoof);
    podiumRoofCap.position.set(0, L.podiumBaseY + L.podiumH + 0.14 * S, 0);
    animGroup.add(podiumPlinthTrim, podiumCornice, podiumRoofCap);

    // Grand Front Recessed Vestibule & Double Civic Doors
    const entryVestibule = markNamedPart(makeMesh('cityhall_front_vestibule', makeRecessedPanel(2.65 * S, 3.15 * S, 0.72 * S, 0.34 * S, 0.48 * S, 0.06 * S), matStoneDark));
    entryVestibule.position.set(0, L.podiumBaseY + 1.58 * S, L.podiumD * 0.5 + 0.14 * S);
    animGroup.add(entryVestibule);

    const doorGeo = makeRoundedBox(0.92 * S, 2.38 * S, 0.14 * S, 0.04 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const doorLeaf = makeMesh(`cityhall_entry_door_${sx > 0 ? 'l' : 'r'}`, doorGeo, matWood);
        doorLeaf.position.set(sx * 0.48 * S, L.podiumBaseY + 1.24 * S, L.podiumD * 0.5 + 0.16 * S);
        animGroup.add(doorLeaf);
        const handle = makeMesh(`cityhall_door_handle_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.42 * S, 0.10 * S, 0.02 * S, 1, 2.2), matBrass);
        handle.position.set(sx * 0.14 * S, L.podiumBaseY + 1.20 * S, L.podiumD * 0.5 + 0.25 * S);
        animGroup.add(handle);
    }
    doorGeo.dispose();

    const transomGlass = makeMesh('cityhall_entry_transom', makeRoundedBox(1.88 * S, 0.48 * S, 0.12 * S, 0.03 * S, 1, 2.3), matGlass, false);
    transomGlass.position.set(0, L.podiumBaseY + 2.74 * S, L.podiumD * 0.5 + 0.15 * S);
    animGroup.add(transomGlass);

    // Portico Entablature, Pediment & 4 Classical Columns
    const porticoEntab = markNamedPart(makeMesh('cityhall_portico_entablature', makeRoundedBox(L.porticoW, 0.76 * S, L.porticoD, 0.08 * S, 2, 2.4), matStone));
    porticoEntab.position.set(0, L.podiumBaseY + L.podiumH - 0.92 * S, L.podiumD * 0.5 + L.porticoD * 0.5 - 0.08 * S);
    animGroup.add(porticoEntab);

    const pedPts = [
        [-L.porticoW * 0.52, 0],
        [L.porticoW * 0.52, 0],
        [0, 1.38 * S]
    ];
    const pedimentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pedPts, L.porticoD * 0.92, 0.08 * S, { cornerRadius: 0.06 * S, bevelSegments: 2 }));
    const pediment = markNamedPart(makeMesh('cityhall_portico_pediment', pedimentGeo, matRoof));
    pediment.position.set(0, L.podiumBaseY + L.podiumH - 0.56 * S, L.podiumD * 0.5 + L.porticoD * 0.5 - 0.08 * S);
    animGroup.add(pediment);
    pedimentGeo.dispose();

    const colH = L.podiumH - 1.32 * S;
    const colPairs = [
        [0, 0], [L.rCol * 1.38, 0], [L.rCol * 1.38, 0.24 * S], [L.rCol * 1.06, 0.36 * S],
        [L.rCol * 0.92, colH - 0.38 * S], [L.rCol * 1.32, colH - 0.18 * S], [L.rCol * 1.36, colH], [0, colH]
    ];
    const colGeo = makeLatheProfile(colPairs, 12);
    for (const [ci, cx] of [-1.85, -0.78, 0.78, 1.85].entries()) {
        const col = makeMesh(`cityhall_portico_col_${ci + 1}`, colGeo, matStone);
        col.position.set(cx * S, L.podiumBaseY + 0.02 * S, L.podiumD * 0.5 + L.porticoD - 0.42 * S);
        animGroup.add(col);
    }
    colGeo.dispose();

    // 512px Civic Plaque on Portico Frieze
    mountSurfaceDecal('cityhall_civic_plaque_sign', porticoEntab, matPlaque, [2.75 * S, 0.62 * S], {
        face: '+z',
        offsetUV: [0, 0],
        surfaceOffset: 0.022 * S,
        parent: animGroup
    });

    // Podium Arched/Recessed Windows (Front Flanking, Sides, and Rear)
    const pWinFrameGeo = makeRecessedPanel(0.95 * S, 1.75 * S, 0.28 * S, 0.14 * S, 0.16 * S, 0.04 * S);
    const pWinGlassGeo = makeRoundedBox(0.64 * S, 1.44 * S, 0.08 * S, 0.02 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
        const fw = makeMesh(`cityhall_podium_win_f_${sx > 0 ? 'l' : 'r'}`, pWinFrameGeo, matStoneDark);
        fw.position.set(sx * (L.podiumW * 0.36), L.podiumBaseY + 2.65 * S, L.podiumD * 0.5 + 0.04 * S);
        const fg = makeMesh(`cityhall_podium_glass_f_${sx > 0 ? 'l' : 'r'}`, pWinGlassGeo, matGlass, false);
        fg.position.set(sx * (L.podiumW * 0.36), L.podiumBaseY + 2.65 * S, L.podiumD * 0.5 + 0.08 * S);
        animGroup.add(fw, fg);
    }
    for (const [bi, bx] of [-2.4, 0, 2.4].entries()) {
        const rw = makeMesh(`cityhall_podium_win_b_${bi + 1}`, pWinFrameGeo, matStoneDark);
        rw.position.set(bx * S, L.podiumBaseY + 2.65 * S, -L.podiumD * 0.5 - 0.04 * S);
        rw.rotation.y = Math.PI;
        const rg = makeMesh(`cityhall_podium_glass_b_${bi + 1}`, pWinGlassGeo, matGlass, false);
        rg.position.set(bx * S, L.podiumBaseY + 2.65 * S, -L.podiumD * 0.5 - 0.08 * S);
        animGroup.add(rw, rg);
    }
    for (const [si, sz] of [-1.6, 1.6].entries()) {
        const sw = makeMesh(`cityhall_podium_win_east_${si + 1}`, pWinFrameGeo, matStoneDark);
        sw.position.set(L.podiumW * 0.5 + 0.04 * S, L.podiumBaseY + 2.65 * S, sz * S);
        sw.rotation.y = Math.PI * 0.5;
        const sg = makeMesh(`cityhall_podium_glass_east_${si + 1}`, pWinGlassGeo, matGlass, false);
        sg.position.set(L.podiumW * 0.5 + 0.08 * S, L.podiumBaseY + 2.65 * S, sz * S);
        sg.rotation.y = Math.PI * 0.5;
        animGroup.add(sw, sg);
    }
    pWinFrameGeo.dispose();
    pWinGlassGeo.dispose();

    // Rear Civic Service Vestibule (Back-3/4 Detail)
    const rearEntry = markNamedPart(makeMesh('cityhall_rear_service_bay', makeRecessedPanel(1.90 * S, 2.35 * S, 0.52 * S, 0.24 * S, 0.34 * S, 0.05 * S), matStoneDark));
    rearEntry.position.set(0, L.podiumBaseY + 1.22 * S, -L.podiumD * 0.5 - 0.10 * S);
    rearEntry.rotation.y = Math.PI;
    const rearCanopy = makeMesh('cityhall_rear_canopy', makeRoundedBox(2.25 * S, 0.24 * S, 0.92 * S, 0.05 * S, 1, 2.4), matRoof);
    rearCanopy.position.set(0, L.podiumBaseY + 2.54 * S, -L.podiumD * 0.5 - 0.42 * S);
    animGroup.add(rearEntry, rearCanopy);

    // 3. Asymmetric Macro Accents: West (-X) Civic Press Annex & East (+X) Ceremonial Flagpole
    const annexX = -L.podiumW * 0.5 - L.annexW * 0.5 + 0.24 * S;
    const annexBody = markNamedPart(makeMesh('cityhall_west_annex', makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.12 * S, 2, 2.5), matStone));
    annexBody.position.set(annexX, L.podiumBaseY + L.annexH * 0.5, -0.35 * S);
    const annexRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.annexW + 0.36 * S, 0.95 * S, L.annexD + 0.36 * S, 0.08 * S, 2, 2.4, 0.62));
    const annexRoof = markNamedPart(makeMesh('cityhall_west_annex_roof', annexRoofGeo, matRoof));
    annexRoof.position.set(annexX, L.podiumBaseY + L.annexH + 0.42 * S, -0.35 * S);
    const annexDoor = makeMesh('cityhall_west_annex_portal', makeRecessedPanel(0.38 * S, 2.05 * S, 1.35 * S, 0.18 * S, 0.24 * S, 0.04 * S, { upAxis: '-x' }), matStoneDark);
    annexDoor.position.set(annexX - L.annexW * 0.5 - 0.04 * S, L.podiumBaseY + 1.06 * S, -0.35 * S);
    animGroup.add(annexBody, annexRoof, annexDoor);
    annexRoofGeo.dispose();

    const poleBase = makeMesh('cityhall_flagpole_plinth', makeRoundedBox(0.92 * S, 0.85 * S, 0.92 * S, 0.08 * S, 1, 2.4), matStoneDark);
    placeOnPlinth(poleBase, plinth, { xRatio: 0.78, zRatio: 0.58, margin: 0.25 * S, embed: 0.04 * S });
    animGroup.add(poleBase);
    const poleX = poleBase.position.x;
    const poleZ = poleBase.position.z;
    const poleBaseY = poleBase.position.y + 0.36 * S;
    const poleH = 6.20 * S;
    const poleGeo = makeTaperedTube([[poleX, poleBaseY, poleZ], [poleX, poleBaseY + poleH, poleZ]], [L.rPole, L.rPole * 0.62], 8, 8);
    const flagpole = markNamedPart(makeMesh('cityhall_civic_flagpole', poleGeo, matBrass));
    const poleFinial = makeMesh('cityhall_flagpole_finial', new THREE.SphereGeometry(0.16 * S, 8, 6), matBrass);
    poleFinial.position.set(poleX, poleBaseY + poleH + 0.12 * S, poleZ);
    const flagGeo = makeSubdividedSheet(1.75 * S, 1.05 * S, 0.04 * S, { segX: 8, segY: 4, curveZ: 0.22 * S, pleatAmp: 0.08 * S, pleatCount: 2, centered: false });
    const civicFlag = markNamedPart(makeMesh('cityhall_civic_flag', flagGeo, matBanner));
    civicFlag.position.set(poleX + 0.04 * S, poleBaseY + poleH - 0.18 * S, poleZ);
    civicFlag.rotation.y = -0.25;
    animGroup.add(flagpole, poleFinial, civicFlag);
    poleGeo.dispose();
    flagGeo.dispose();

    // 4. Tapered Masonry Clock Tower Shaft, Buttresses & Corner Pilasters
    const shaft = markNamedPart(makeMesh('cityhall_tower_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.14 * S, 2, 2.5, 0.86)), matStone));
    shaft.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaft);

    const shaftBandGeo = makeRoundedBox(1, 0.32 * S, 1, 0.06 * S, 1, 2.4);
    for (let bi = 1; bi <= 3; bi++) {
        const t = bi * 0.26;
        const bw = L.shaftW * (1 - 0.14 * t) + 0.28 * S;
        const band = makeMesh(`cityhall_shaft_stringcourse_${bi}`, shaftBandGeo, matStoneDark);
        band.scale.set(bw, 1, bw);
        band.position.set(0, L.shaftBaseY + L.shaftH * t, 0);
        animGroup.add(band);
    }
    shaftBandGeo.dispose();

    // 4 Corner Flying Buttresses bridging Podium Roof to Tower Shaft
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pA = [sx * (L.podiumW * 0.40), L.podiumBaseY + L.podiumH + 0.06 * S, sz * (L.podiumD * 0.40)];
            const pB = [sx * (L.shaftW * 0.44), L.shaftBaseY + 2.85 * S, sz * (L.shaftW * 0.44)];
            const buttress = makeStrutBetween(`cityhall_flying_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pA, pB, [0.34 * S, 0.24 * S], matStoneDark, { embed: 0.08 * S, radialSeg: 8 });
            animGroup.add(buttress);
        }
    }

    // Shaft Vertical Slit Windows on all 4 faces
    const slitFrameGeo = makeRoundedBox(0.62 * S, 1.55 * S, 0.18 * S, 0.04 * S, 1, 2.4);
    const slitGlassGeo = makeRoundedBox(0.36 * S, 1.28 * S, 0.10 * S, 0.02 * S, 1, 2.2);
    for (let wi = 0; wi < 2; wi++) {
        const t = 0.38 + wi * 0.30;
        const wy = L.shaftBaseY + L.shaftH * t;
        const wd = L.shaftW * 0.5 * (1 - 0.14 * t) + 0.04 * S;
        for (const [tag, rx, rz, ry] of [
            ['f', 0, wd, 0],
            ['b', 0, -wd, Math.PI],
            ['l', wd, 0, Math.PI * 0.5],
            ['r', -wd, 0, -Math.PI * 0.5]
        ]) {
            const sf = makeMesh(`cityhall_shaft_slit_frame_${wi + 1}_${tag}`, slitFrameGeo, matStoneDark);
            sf.position.set(rx, wy, rz);
            sf.rotation.y = ry;
            const sg = makeMesh(`cityhall_shaft_slit_glass_${wi + 1}_${tag}`, slitGlassGeo, matGlass, false);
            sg.position.set(rx + Math.sin(ry) * 0.06 * S, wy, rz + Math.cos(ry) * 0.06 * S);
            sg.rotation.y = ry;
            animGroup.add(sf, sg);
        }
    }
    slitFrameGeo.dispose();
    slitGlassGeo.dispose();

    // 5. Cantilevered Clock Chamber & 4 Illuminated 512px Clock Faces
    const clockCorbel = makeMesh('cityhall_clock_corbel', makeRoundedBox(L.clockW + 0.44 * S, 0.52 * S, L.clockW + 0.44 * S, 0.09 * S, 2, 2.4, 1.08), matStoneDark);
    clockCorbel.position.set(0, L.clockBaseY + 0.18 * S, 0);
    const clockBox = markNamedPart(makeMesh('cityhall_clock_chamber', bakeConvexEdgeHighlight(makeRoundedBox(L.clockW, L.clockH, L.clockW, 0.14 * S, 2, 2.5)), matStone));
    clockBox.position.set(0, L.clockBaseY + L.clockH * 0.5, 0);
    const clockCornice = markNamedPart(makeMesh('cityhall_clock_cornice', makeRoundedBox(L.clockW + 0.62 * S, 0.46 * S, L.clockW + 0.62 * S, 0.09 * S, 2, 2.4), matStoneDark));
    clockCornice.position.set(0, L.clockBaseY + L.clockH - 0.14 * S, 0);
    animGroup.add(clockCorbel, clockBox, clockCornice);

    const clockPilGeo = makeRoundedBox(0.48 * S, L.clockH - 0.36 * S, 0.48 * S, 0.07 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cp = makeMesh(`cityhall_clock_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clockPilGeo, matStoneDark);
            cp.position.set(sx * (L.clockW * 0.48), L.clockBaseY + L.clockH * 0.5, sz * (L.clockW * 0.48));
            animGroup.add(cp);
        }
    }
    clockPilGeo.dispose();

    // Sculpted circular brass clock bezels + backing discs + 512px circular decals on +Z, -Z, +X, -X
    const bezelPairs = [
        [0, -0.06 * S], [L.rClock * 1.12, -0.06 * S], [L.rClock * 1.16, 0.06 * S],
        [L.rClock * 1.06, 0.16 * S], [L.rClock * 0.96, 0.14 * S], [L.rClock * 0.94, 0.06 * S], [0, 0.06 * S]
    ];
    const bezelGeo = makeLatheProfile(bezelPairs, 24);
    const clockCenterY = L.clockBaseY + L.clockH * 0.52;
    const faceOffset = L.clockW * 0.5 + 0.04 * S;
    for (const [tag, faceName, px, pz, rx, ry, rz] of [
        ['front', '+z', 0, faceOffset, Math.PI * 0.5, 0, 0],
        ['back', '-z', 0, -faceOffset, -Math.PI * 0.5, 0, 0],
        ['east', '+x', faceOffset, 0, 0, 0, -Math.PI * 0.5],
        ['west', '-x', -faceOffset, 0, 0, 0, Math.PI * 0.5]
    ]) {
        const bezel = markNamedPart(makeMesh(`cityhall_clock_bezel_${tag}`, bezelGeo, matBrass));
        bezel.position.set(px, clockCenterY, pz);
        bezel.rotation.set(rx, ry, rz);
        animGroup.add(bezel);
        mountSurfaceDecal(`cityhall_clock_face_${tag}`, clockBox, matClockDial, [L.rClock * 1.84, L.rClock * 1.84], {
            face: faceName,
            shape: 'circle',
            offsetUV: [0, 0.08 * S],
            surfaceOffset: 0.13 * S,
            parent: animGroup
        });
    }
    bezelGeo.dispose();

    // 6. Belfry Lantern & Suspended Bronze Bell (Structure Knob) OR Compact Cupola Drum
    if (L.hasBelfryLantern) {
        const belfryFloor = makeMesh('cityhall_belfry_floor', makeRoundedBox(L.belfryW + 0.24 * S, 0.34 * S, L.belfryW + 0.24 * S, 0.07 * S, 1, 2.4), matStoneDark);
        belfryFloor.position.set(0, L.belfryBaseY + 0.17 * S, 0);
        const belfryCap = markNamedPart(makeMesh('cityhall_belfry_entablature', makeRoundedBox(L.belfryW + 0.42 * S, 0.44 * S, L.belfryW + 0.42 * S, 0.08 * S, 2, 2.4), matStone));
        belfryCap.position.set(0, L.belfryBaseY + L.belfryH - 0.18 * S, 0);
        animGroup.add(belfryFloor, belfryCap);

        const bPillarGeo = makeRoundedBox(0.52 * S, L.belfryH - 0.32 * S, 0.52 * S, 0.08 * S, 1, 2.4);
        const pinnacleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.28 * S, 1.35 * S, 4)));
        pinnacleGeo.rotateY(Math.PI * 0.25);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bp = makeMesh(`cityhall_belfry_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bPillarGeo, matStone);
                bp.position.set(sx * (L.belfryW * 0.40), L.belfryBaseY + L.belfryH * 0.5, sz * (L.belfryW * 0.40));
                animGroup.add(bp);
                const pin = makeMesh(`cityhall_corner_pinnacle_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinnacleGeo, matBrass);
                pin.position.set(sx * (L.clockW * 0.46), L.belfryBaseY + 0.65 * S, sz * (L.clockW * 0.46));
                animGroup.add(pin);
            }
        }
        bPillarGeo.dispose();
        pinnacleGeo.dispose();

        // Suspended Bronze Bell inside the open belfry
        const bellYoke = makeMesh('cityhall_bell_yoke', makeRoundedBox(L.belfryW * 0.84, 0.22 * S, 0.26 * S, 0.04 * S, 1, 2.4), matWood);
        bellYoke.position.set(0, L.belfryBaseY + L.belfryH - 0.58 * S, 0);
        const bellPairs = [
            [0, 0], [L.rBell * 0.34, 0], [L.rBell * 0.46, 0.24 * S], [L.rBell * 0.62, 0.68 * S],
            [L.rBell * 0.96, 1.12 * S], [L.rBell * 1.04, 1.24 * S], [L.rBell * 0.78, 1.24 * S], [0, 1.12 * S]
        ];
        const bellGeo = makeLatheProfile(bellPairs, 16);
        bellGeo.rotateX(Math.PI);
        const bell = markNamedPart(makeMesh('cityhall_bronze_bell', bellGeo, matBrass));
        bell.position.set(0, L.belfryBaseY + L.belfryH - 0.62 * S, 0);
        const belfryLanternGlow = makeMesh('cityhall_belfry_uplight', new THREE.SphereGeometry(0.30 * S, 8, 6), matGlow, false);
        belfryLanternGlow.position.set(0, L.belfryBaseY + 0.52 * S, 0);
        animGroup.add(bellYoke, bell, belfryLanternGlow);
        bellGeo.dispose();
    } else {
        const cupolaDrum = markNamedPart(makeMesh('cityhall_cupola_drum', makeRoundedBox(L.belfryW + 0.16 * S, L.belfryH, L.belfryW + 0.16 * S, 0.12 * S, 2, 2.4, 0.90), matStoneDark));
        cupolaDrum.position.set(0, L.belfryBaseY + L.belfryH * 0.5, 0);
        animGroup.add(cupolaDrum);
    }

    // 7. Faceted Copper/Slate Spire Roof, Dormer Louvres & Lightning Finial Beacon
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.belfryW * 0.72, L.roofH, 4)));
    spireGeo.rotateY(Math.PI * 0.25);
    const spireRoof = markNamedPart(makeMesh('cityhall_spire_roof', spireGeo, matRoof));
    spireRoof.position.set(0, L.roofBaseY + L.roofH * 0.5, 0);
    animGroup.add(spireRoof);
    spireGeo.dispose();

    const dormerGeo = makeRoundedBox(0.72 * S, 0.92 * S, 0.68 * S, 0.06 * S, 1, 2.4);
    for (const [tag, dx, dz, ry] of [
        ['f', 0, L.belfryW * 0.34, 0],
        ['b', 0, -L.belfryW * 0.34, Math.PI],
        ['l', L.belfryW * 0.34, 0, Math.PI * 0.5],
        ['r', -L.belfryW * 0.34, 0, -Math.PI * 0.5]
    ]) {
        const dormer = makeMesh(`cityhall_spire_dormer_${tag}`, dormerGeo, matBrass);
        dormer.position.set(dx, L.roofBaseY + L.roofH * 0.30, dz);
        dormer.rotation.y = ry;
        animGroup.add(dormer);
    }
    dormerGeo.dispose();

    const finialPairs = [
        [0, 0], [0.28 * S, 0], [0.24 * S, 0.22 * S], [0.12 * S, 0.42 * S],
        [0.24 * S, 0.68 * S], [0.10 * S, 0.92 * S], [0.06 * S, L.finialH * 0.92], [0, L.finialH]
    ];
    const finialGeo = makeLatheProfile(finialPairs, 12);
    const finial = markNamedPart(makeMesh('cityhall_spire_finial', finialGeo, matBrass));
    finial.position.set(0, L.finialBaseY, 0);
    const beacon = markNamedPart(makeMesh('cityhall_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(0, L.finialBaseY + L.finialH + L.rBeacon * 0.65, 0);
    animGroup.add(finial, beacon);
    finialGeo.dispose();

    // 8. Plaza Floodlights & Civic Entrance Lampposts (Structure Knob)
    if (L.hasFloodlights) {
        const bollardGeo = makeRoundedBox(0.50 * S, 0.88 * S, 0.50 * S, 0.07 * S, 1, 2.4);
        const lensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.82], [0.84, 0.82], [-0.84, -0.82], [0.84, -0.82]]) {
            const post = makeMesh(`cityhall_plaza_flood_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, bollardGeo, matStoneDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.24 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`cityhall_plaza_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.52 * S, post.position.z);
            animGroup.add(lens);
        }
        bollardGeo.dispose();
        lensGeo.dispose();

        const lampShaftGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.18 * S, 0.35 * S], [0.09 * S, 2.35 * S], [0.16 * S, 2.55 * S], [0, 2.60 * S]
        ], 10);
        const globeGeo = new THREE.SphereGeometry(0.26 * S, 10, 8);
        for (const sx of [-1, 1]) {
            const lamp = makeMesh(`cityhall_entry_lamppost_${sx > 0 ? 'l' : 'r'}`, lampShaftGeo, matBrass);
            lamp.position.set(sx * (L.porticoW * 0.5 + 0.48 * S), L.plinthH * 0.94, L.plinthD * 0.5 + 1.24 * S);
            const globe = makeMesh(`cityhall_entry_lamp_globe_${sx > 0 ? 'l' : 'r'}`, globeGeo, matGlow, false);
            globe.position.set(lamp.position.x, lamp.position.y + 2.74 * S, lamp.position.z);
            animGroup.add(lamp, globe);
        }
        lampShaftGeo.dispose();
        globeGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.podiumD * 0.5 + L.porticoD + 0.65 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.finialBaseY + L.finialH + 0.60 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_cityhall_podium',
        type: 'box',
        parentNode: animGroup,
        center: [-0.45 * S, (L.plinthH + L.podiumH) * 0.5, 0.35 * S],
        halfExtents: [(L.plinthW + L.annexW) * 0.5, (L.plinthH + L.podiumH) * 0.5, (L.plinthD + 1.6 * S) * 0.5],
        layer: 'architecture'
    });
    const upperTowerH = L.shaftH + L.clockH + L.belfryH + L.roofH + L.finialH;
    addCollider({
        name: 'col_cityhall_tower',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.shaftBaseY + upperTowerH * 0.5, 0],
        halfExtents: [L.shaftW * 0.52, upperTowerH * 0.5, L.shaftW * 0.52],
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