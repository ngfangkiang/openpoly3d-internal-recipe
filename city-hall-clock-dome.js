// Asset: city_hall_clock_dome | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama
// Neoclassical civic hall with stepped plinth, 4-face illuminated clock belfry, ribbed dome, lantern spire & flagpole.

export const meta = {
    id: 'city_hall_clock_dome',
    name: 'City Hall Clock Dome',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 9.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'civic_building', 'night_beacon'],
    sceneTags: ['city_hall', 'clock_tower', 'dome', 'civic', 'landmark', 'architecture', 'monument'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_verdigris', options: ['limestone_verdigris', 'granite_gold', 'sandstone_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasPorticoColumns: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Verdigris Civic Hall',
            values: { colorway: 'limestone_verdigris', accentColor: '', domeRatio: 1.0, hasPorticoColumns: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Town Hall',
            values: { colorway: 'sandstone_slate', accentColor: '', domeRatio: 0.85, hasPorticoColumns: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Capitol Dome',
            values: { colorway: 'granite_gold', accentColor: '', domeRatio: 1.2, hasPorticoColumns: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Clock Beacon',
            values: { colorway: 'granite_gold', accentColor: '#FF9E2C', domeRatio: 1.05, hasPorticoColumns: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Modernist Plaza Hall',
            values: { colorway: 'limestone_verdigris', accentColor: '#00E5FF', domeRatio: 1.1, hasPorticoColumns: false, hasFloodlights: true, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['civic_fountain_plaza', 'grand_central_archway', 'heritage_street_lamp', 'metropolis_boulevard_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_verdigris', 'granite_gold', 'sandstone_slate'], 'limestone_verdigris');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeRatio = clamp(options.domeRatio, 0.85, 1.2, 1.0);
    const hasPorticoColumns = options.hasPorticoColumns !== undefined ? Boolean(options.hasPorticoColumns) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, domeRatio, hasPorticoColumns, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_verdigris: {
            stone: '#E5DDD0',
            darkStone: '#5B626D',
            dome: '#4E8C7C',
            brass: '#D4A24C',
            banner: '#2F5FA8',
            glass: '#8FD3F4',
            glow: '#FF9E2C'
        },
        granite_gold: {
            stone: '#C9CDD4',
            darkStone: '#3E444F',
            dome: '#C89B42',
            brass: '#E2B85E',
            banner: '#B83644',
            glass: '#9AD4F5',
            glow: '#FFAE38'
        },
        sandstone_slate: {
            stone: '#D6B88C',
            darkStone: '#554A42',
            dome: '#4B5868',
            brass: '#C99546',
            banner: '#3B7A57',
            glass: '#86C5E6',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_verdigris;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        domeRatio,
        hasPorticoColumns,
        hasFloodlights,
        plinthBaseW: 16.4 * S,
        plinthBaseH: 1.0 * S,
        plinthBaseD: 15.0 * S,
        plinthTopW: 14.8 * S,
        plinthTopH: 1.2 * S,
        plinthTopD: 13.4 * S,
        plinthTotalH: 2.2 * S,
        hallW: 13.4 * S,
        hallH: 7.8 * S,
        hallD: 11.6 * S,
        hallTopY: 10.0 * S,
        parapetH: 0.95 * S,
        porticoW: 6.4 * S,
        porticoD: 2.4 * S,
        atticW: 8.2 * S,
        atticH: 2.1 * S,
        clockW: 6.8 * S,
        clockH: 5.0 * S * domeRatio,
        rClock: 1.72 * S,
        rDrum: 2.85 * S,
        drumH: 2.8 * S * domeRatio,
        rDome: 2.95 * S,
        domeH: 4.5 * S * domeRatio,
        rLantern: 1.15 * S,
        lanternH: 2.4 * S * domeRatio,
        spireH: 2.0 * S * domeRatio,
        rBeacon: 0.24 * S
    });

    const matStone = makeMat('mat_ch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_ch_dark_stone', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matDome = makeMat('mat_ch_dome', 'primary_surface', {
        color: pal.dome, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_ch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_ch_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matGlass = makeMat('mat_ch_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matClockDial = makeCanvasDecal('mat_ch_clock_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.48;
        ctx2d.fillStyle = '#FAF5E8';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = '#3A3228';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.93, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.68, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let i = 0; i < 60; i++) {
            const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
            const isHour = i % 5 === 0;
            const r0 = rOuter * (isHour ? 0.80 : 0.86);
            const r1 = rOuter * 0.91;
            ctx2d.strokeStyle = '#2A2520';
            ctx2d.lineWidth = isHour ? 7 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }

        const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
        ctx2d.fillStyle = '#221E1A';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const rn = rOuter * 0.74;
            ctx2d.fillText(numerals[i], cx + Math.cos(ang) * rn, cy + Math.sin(ang) * rn, 52);
        }

        ctx2d.strokeStyle = '#B8893A';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.16, 0, Math.PI * 2);
        ctx2d.stroke();

        // Painted hands (10:10 iconic watchmaker pose)
        ctx2d.strokeStyle = '#1E1A16';
        ctx2d.lineCap = 'round';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx - rOuter * 0.40, cy - rOuter * 0.24);
        ctx2d.stroke();

        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + rOuter * 0.54, cy - rOuter * 0.32);
        ctx2d.stroke();

        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true,
        roughness: 0.28, metalness: 0.05,
        dayEmissive: '#FFF5DF', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matCivicPlaque = makeCanvasDecal('mat_ch_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252A33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F7EFE0';
        ctx2d.font = 'bold 52px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CITY HALL', w * 0.5, h * 0.44, w - 72);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 26px Georgia, serif';
        ctx2d.fillText('CIVIC CLOCK · EST. 1894', w * 0.5, h * 0.76, w - 96);
    }, {
        width: 512, height: 160, roughness: 0.34, metalness: 0.25,
        dayEmissive: '#FFF0CC', dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_verdigris;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ch_stone) matByName.mat_ch_stone.color.set(p.stone);
        if (matByName.mat_ch_dark_stone) matByName.mat_ch_dark_stone.color.set(p.darkStone);
        if (matByName.mat_ch_dome) matByName.mat_ch_dome.color.set(p.dome);
        if (matByName.mat_ch_brass) matByName.mat_ch_brass.color.set(p.brass);
        if (matByName.mat_ch_banner) matByName.mat_ch_banner.color.set(p.banner);
        if (matByName.mat_ch_glow) {
            matByName.mat_ch_glow.color.set(g);
            setDayEmissive(matByName.mat_ch_glow, g, 0.28);
            setNightEmissive(matByName.mat_ch_glow, g, 1.55);
        }
        if (matByName.mat_ch_clock_dial) {
            setDayEmissive(matByName.mat_ch_clock_dial, '#FFF5DF', 0.12);
            setNightEmissive(matByName.mat_ch_clock_dial, g, 1.15);
        }
        if (matByName.mat_ch_plaque) {
            setDayEmissive(matByName.mat_ch_plaque, '#FFF0CC', 0.10);
            setNightEmissive(matByName.mat_ch_plaque, g, 0.75);
        }
    });

    // =========================================================================
    // 1. STEPPED CIVIC PLINTH & CEREMONIAL STAIRS
    // =========================================================================
    const plinthBase = markNamedPart(makeMesh(
        'civic_plinth_base',
        makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseD, 0.14 * S, 2, 2.5),
        matDarkStone
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTop = markNamedPart(makeMesh(
        'civic_plinth_terrace',
        makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.12 * S, 2, 2.5),
        matStone
    ));
    plinthTop.position.set(0, L.plinthBaseH + L.plinthTopH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthTop);

    // 4 wide non-overlapping grand approach stairs on +Z
    const stairSteps = 4;
    for (let si = 0; si < stairSteps; si++) {
        const stepH = (L.plinthTotalH / stairSteps);
        const stepW = (5.8 - si * 0.28) * S;
        const stepD = 0.62 * S;
        const stepMesh = makeMesh(
            `civic_front_stair_${si + 1}`,
            makeRoundedBox(stepW, stepH * (si + 1), stepD, 0.05 * S, 1, 2.5),
            matStone
        );
        stepMesh.position.set(0, stepH * (si + 1) * 0.5, L.plinthBaseD * 0.5 + (stairSteps - 1 - si) * 0.56 * S + 0.15 * S);
        animGroup.add(stepMesh);
    }

    // Cheek walls flanking the front stairs
    const cheekGeo = makeRoundedBox(0.58 * S, L.plinthTotalH * 0.86, 2.35 * S, 0.08 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`civic_stair_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matDarkStone);
        cheek.position.set(sx * 3.18 * S, L.plinthTotalH * 0.43, L.plinthBaseD * 0.5 + 1.05 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // =========================================================================
    // 2. MAIN NEOCLASSICAL CIVIC HALL BASE & WINDOWS
    // =========================================================================
    const hallBody = markNamedPart(makeMesh(
        'civic_hall_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.16 * S, 2, 2.5)),
        matStone
    ));
    hallBody.position.set(0, L.plinthTotalH + L.hallH * 0.5 - 0.03 * S, 0);
    animGroup.add(hallBody);

    // Stone rusticated belt course at mid-hall height
    const beltCourse = makeMesh(
        'civic_hall_belt_course',
        makeRoundedBox(L.hallW + 0.34 * S, 0.36 * S, L.hallD + 0.34 * S, 0.06 * S, 1, 2.5),
        matDarkStone
    );
    beltCourse.position.set(0, L.plinthTotalH + L.hallH * 0.48, 0);
    animGroup.add(beltCourse);

    // Heavy projecting cornice & roof balustrade parapet
    const hallCornice = markNamedPart(makeMesh(
        'civic_hall_cornice',
        makeRoundedBox(L.hallW + 0.88 * S, 0.62 * S, L.hallD + 0.88 * S, 0.10 * S, 2, 2.5),
        matDarkStone
    ));
    hallCornice.position.set(0, L.hallTopY - 0.18 * S, 0);
    animGroup.add(hallCornice);

    const roofDeck = makeMesh(
        'civic_hall_roof_deck',
        makeRoundedBox(L.hallW - 0.40 * S, 0.26 * S, L.hallD - 0.40 * S, 0.06 * S, 1, 2.5),
        matDarkStone
    );
    roofDeck.position.set(0, L.hallTopY + 0.08 * S, 0);
    animGroup.add(roofDeck);

    // 4 parapet walls + 4 corner urn pedestals
    const paraFBGeo = makeRoundedBox(L.hallW - 0.60 * S, L.parapetH, 0.36 * S, 0.06 * S, 1, 2.5);
    const paraLRGeo = makeRoundedBox(0.36 * S, L.parapetH, L.hallD - 0.60 * S, 0.06 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const pf = makeMesh(`civic_parapet_${sz > 0 ? 'f' : 'b'}`, paraFBGeo, matStone);
        pf.position.set(0, L.hallTopY + L.parapetH * 0.5 + 0.08 * S, sz * (L.hallD * 0.5 - 0.24 * S));
        animGroup.add(pf);
    }
    for (const sx of [-1, 1]) {
        const ps = makeMesh(`civic_parapet_${sx > 0 ? 'l' : 'r'}`, paraLRGeo, matStone);
        ps.position.set(sx * (L.hallW * 0.5 - 0.24 * S), L.hallTopY + L.parapetH * 0.5 + 0.08 * S, 0);
        animGroup.add(ps);
    }
    paraFBGeo.dispose();
    paraLRGeo.dispose();

    const urnGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.32 * S, 0.22 * S], [0.18 * S, 0.40 * S],
        [0.36 * S, 0.72 * S], [0.24 * S, 0.98 * S], [0.12 * S, 1.15 * S], [0, 1.24 * S]
    ], lodSeg(12, 8));
    const pierCapGeo = makeRoundedBox(0.86 * S, L.parapetH + 0.28 * S, 0.86 * S, 0.08 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pier = makeMesh(`civic_corner_pier_${tag}`, pierCapGeo, matDarkStone);
            pier.position.set(sx * (L.hallW * 0.5 - 0.24 * S), L.hallTopY + (L.parapetH + 0.28 * S) * 0.5 + 0.06 * S, sz * (L.hallD * 0.5 - 0.24 * S));
            animGroup.add(pier);
            const urn = makeMesh(`civic_corner_urn_${tag}`, urnGeo, matBrass);
            urn.position.set(pier.position.x, L.hallTopY + L.parapetH + 0.30 * S, pier.position.z);
            animGroup.add(urn);
        }
    }
    urnGeo.dispose();
    pierCapGeo.dispose();

    // Corner hall pilasters (stepped cleanly proud of hall wall)
    const pilasterGeo = makeRoundedBox(0.68 * S, L.hallH - 0.55 * S, 0.68 * S, 0.08 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`civic_hall_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStone);
            pil.position.set(sx * (L.hallW * 0.5 - 0.12 * S), L.plinthTotalH + L.hallH * 0.5 - 0.05 * S, sz * (L.hallD * 0.5 - 0.12 * S));
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    // Recessed Grand Front Vestibule Portal (+Z)
    const entryPortal = markNamedPart(makeMesh(
        'civic_front_vestibule',
        makeRecessedPanel(3.4 * S, 4.1 * S, 0.72 * S, 0.36 * S, 0.52 * S, 0.06 * S, { upAxis: '+z' }),
        matDarkStone
    ));
    entryPortal.position.set(0, L.plinthTotalH + 2.02 * S, L.hallD * 0.5 + 0.16 * S);
    animGroup.add(entryPortal);

    const doorGlow = makeMesh(
        'civic_front_door_transom',
        makeRoundedBox(2.45 * S, 3.25 * S, 0.10 * S, 0.03 * S, 1, 2.5),
        matGlow, false
    );
    doorGlow.position.set(0, L.plinthTotalH + 1.98 * S, L.hallD * 0.5 + 0.08 * S);
    animGroup.add(doorGlow);

    const doorMullion = makeMesh(
        'civic_front_door_mullion',
        makeRoundedBox(0.18 * S, 3.35 * S, 0.16 * S, 0.03 * S, 1, 2.5),
        matBrass
    );
    doorMullion.position.set(0, L.plinthTotalH + 1.98 * S, L.hallD * 0.5 + 0.16 * S);
    animGroup.add(doorMullion);

    // Rear civic gallery portal (-Z) for rich back_34 composition
    const rearPortal = makeMesh(
        'civic_rear_vestibule',
        makeRecessedPanel(3.0 * S, 3.4 * S, 0.60 * S, 0.32 * S, 0.40 * S, 0.05 * S, { upAxis: '-z' }),
        matDarkStone
    );
    rearPortal.position.set(0, L.plinthTotalH + 1.68 * S, -(L.hallD * 0.5 + 0.14 * S));
    animGroup.add(rearPortal);

    const rearGlow = makeMesh(
        'civic_rear_door_glow',
        makeRoundedBox(2.20 * S, 2.68 * S, 0.10 * S, 0.03 * S, 1, 2.5),
        matGlow, false
    );
    rearGlow.position.set(0, L.plinthTotalH + 1.68 * S, -(L.hallD * 0.5 + 0.06 * S));
    animGroup.add(rearGlow);

    // Architectural Window Bays (Front, Back, Left, Right) — 2 stories
    const winFrameZGeo = makeRecessedPanel(1.36 * S, 2.15 * S, 0.28 * S, 0.16 * S, 0.18 * S, 0.03 * S, { upAxis: '+z' });
    const winFrameBGeo = makeRecessedPanel(1.36 * S, 2.15 * S, 0.28 * S, 0.16 * S, 0.18 * S, 0.03 * S, { upAxis: '-z' });
    const winFrameLGeo = makeRecessedPanel(0.28 * S, 2.15 * S, 1.36 * S, 0.16 * S, 0.18 * S, 0.03 * S, { upAxis: '+x' });
    const winFrameRGeo = makeRecessedPanel(0.28 * S, 2.15 * S, 1.36 * S, 0.16 * S, 0.18 * S, 0.03 * S, { upAxis: '-x' });
    const winPaneZGeo = makeRoundedBox(0.96 * S, 1.76 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const winPaneXGeo = makeRoundedBox(0.08 * S, 1.76 * S, 0.96 * S, 0.02 * S, 1, 2.5);

    const storyYs = [L.plinthTotalH + 2.15 * S, L.plinthTotalH + 5.65 * S];
    for (let si = 0; si < storyYs.length; si++) {
        const wy = storyYs[si];
        // Front & Back flanking windows
        for (const wx of [-4.6 * S, -2.6 * S, 2.6 * S, 4.6 * S]) {
            const wf = makeMesh(`civic_win_f_${si}_${wx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(wx))}`, winFrameZGeo, matDarkStone);
            wf.position.set(wx, wy, L.hallD * 0.5 + 0.08 * S);
            animGroup.add(wf);
            const pf = makeMesh(`civic_win_pane_f_${si}_${wx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(wx))}`, winPaneZGeo, matGlow, false);
            pf.position.set(wx, wy, L.hallD * 0.5 + 0.06 * S);
            animGroup.add(pf);

            const wb = makeMesh(`civic_win_b_${si}_${wx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(wx))}`, winFrameBGeo, matDarkStone);
            wb.position.set(wx, wy, -(L.hallD * 0.5 + 0.08 * S));
            animGroup.add(wb);
            const pb = makeMesh(`civic_win_pane_b_${si}_${wx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(wx))}`, winPaneZGeo, matGlow, false);
            pb.position.set(wx, wy, -(L.hallD * 0.5 + 0.06 * S));
            animGroup.add(pb);
        }
        // Side facade windows (+X, -X)
        for (const wz of [-3.4 * S, 0, 3.4 * S]) {
            const wl = makeMesh(`civic_win_l_${si}_${Math.round(wz + 10)}`, winFrameLGeo, matDarkStone);
            wl.position.set(L.hallW * 0.5 + 0.08 * S, wy, wz);
            animGroup.add(wl);
            const pl = makeMesh(`civic_win_pane_l_${si}_${Math.round(wz + 10)}`, winPaneXGeo, matGlow, false);
            pl.position.set(L.hallW * 0.5 + 0.06 * S, wy, wz);
            animGroup.add(pl);

            const wr = makeMesh(`civic_win_r_${si}_${Math.round(wz + 10)}`, winFrameRGeo, matDarkStone);
            wr.position.set(-(L.hallW * 0.5 + 0.08 * S), wy, wz);
            animGroup.add(wr);
            const pr = makeMesh(`civic_win_pane_r_${si}_${Math.round(wz + 10)}`, winPaneXGeo, matGlow, false);
            pr.position.set(-(L.hallW * 0.5 + 0.06 * S), wy, wz);
            animGroup.add(pr);
        }
    }
    winFrameZGeo.dispose();
    winFrameBGeo.dispose();
    winFrameLGeo.dispose();
    winFrameRGeo.dispose();
    winPaneZGeo.dispose();
    winPaneXGeo.dispose();

    // =========================================================================
    // 3. OPTIONAL CLASSICAL FRONT PORTICO COLONNADE & PEDIMENT
    // =========================================================================
    const porticoFrontZ = L.hallD * 0.5 + (hasPorticoColumns ? L.porticoD : 0.45 * S);
    if (hasPorticoColumns) {
        const porticoDeck = markNamedPart(makeMesh(
            'civic_portico_deck',
            makeRoundedBox(L.porticoW + 0.40 * S, 0.34 * S, L.porticoD + 0.30 * S, 0.06 * S, 1, 2.5),
            matDarkStone
        ));
        porticoDeck.position.set(0, L.plinthTotalH + 0.12 * S, L.hallD * 0.5 + L.porticoD * 0.5 - 0.06 * S);
        animGroup.add(porticoDeck);

        const colH = L.hallH - 1.55 * S;
        const colGeo = makeLatheProfile([
            [0, 0], [0.42 * S, 0], [0.40 * S, 0.24 * S], [0.30 * S, 0.42 * S],
            [0.27 * S, colH * 0.5], [0.23 * S, colH - 0.45 * S],
            [0.36 * S, colH - 0.20 * S], [0.40 * S, colH], [0, colH]
        ], lodSeg(14, 8));
        const colXs = [-2.55 * S, -0.95 * S, 0.95 * S, 2.55 * S];
        for (const [ci, cx] of colXs.entries()) {
            const col = makeMesh(`civic_portico_col_${ci + 1}`, colGeo, matStone);
            col.position.set(cx, L.plinthTotalH + 0.24 * S, L.hallD * 0.5 + L.porticoD - 0.42 * S);
            animGroup.add(col);
        }
        colGeo.dispose();

        const entablature = markNamedPart(makeMesh(
            'civic_portico_entablature',
            makeRoundedBox(L.porticoW + 0.36 * S, 0.82 * S, L.porticoD + 0.24 * S, 0.07 * S, 1, 2.5),
            matStone
        ));
        entablature.position.set(0, L.plinthTotalH + colH + 0.62 * S, L.hallD * 0.5 + L.porticoD * 0.5 - 0.04 * S);
        animGroup.add(entablature);

        mountSurfaceDecal('civic_portico_plaque', entablature, matCivicPlaque, [3.2 * S, 0.62 * S], {
            face: '+z', surfaceOffset: 0.020 * S, parent: animGroup
        });

        const pedW = L.porticoW * 0.52;
        const pedH = 1.65 * S;
        const pedGeo = makeBeveledExtrude([
            [-pedW, 0], [pedW, 0], [0, pedH]
        ], L.porticoD + 0.14 * S, 0.08 * S, { axis: 'z', bevelSegments: 2 });
        const pediment = markNamedPart(makeMesh('civic_portico_pediment', pedGeo, matDarkStone));
        pediment.position.set(0, L.plinthTotalH + colH + 1.00 * S, L.hallD * 0.5 + L.porticoD * 0.5 - 0.04 * S);
        animGroup.add(pediment);
        pedGeo.dispose();
    } else {
        mountSurfaceDecal('civic_facade_plaque', hallBody, matCivicPlaque, [3.4 * S, 0.72 * S], {
            face: '+z', offsetUV: [0, 1.95 * S], surfaceOffset: 0.022 * S, parent: animGroup
        });
    }

    // =========================================================================
    // 4. SQUARE ATTIC PEDESTAL & 4-FACE ILLUMINATED CLOCK BELFRY
    // =========================================================================
    const atticBaseY = L.hallTopY + 0.04 * S;
    const attic = markNamedPart(makeMesh(
        'civic_clock_attic',
        makeRoundedBox(L.atticW, L.atticH, L.atticW, 0.14 * S, 2, 2.5, 0.94),
        matStone
    ));
    attic.position.set(0, atticBaseY + L.atticH * 0.5, 0);
    animGroup.add(attic);

    const atticCornice = makeMesh(
        'civic_attic_cornice',
        makeRoundedBox(L.atticW + 0.42 * S, 0.34 * S, L.atticW + 0.42 * S, 0.06 * S, 1, 2.5),
        matDarkStone
    );
    atticCornice.position.set(0, atticBaseY + L.atticH - 0.10 * S, 0);
    animGroup.add(atticCornice);

    const clockBaseY = atticBaseY + L.atticH - 0.04 * S;
    const clockBody = markNamedPart(makeMesh(
        'civic_clock_belfry',
        bakeConvexEdgeHighlight(makeRoundedBox(L.clockW, L.clockH, L.clockW, 0.14 * S, 2, 2.5)),
        matStone
    ));
    clockBody.position.set(0, clockBaseY + L.clockH * 0.5, 0);
    animGroup.add(clockBody);

    const clockTopY = clockBaseY + L.clockH;
    const clockCornice = makeMesh(
        'civic_clock_cornice',
        makeRoundedBox(L.clockW + 0.68 * S, 0.46 * S, L.clockW + 0.68 * S, 0.08 * S, 2, 2.5),
        matDarkStone
    );
    clockCornice.position.set(0, clockTopY - 0.14 * S, 0);
    animGroup.add(clockCornice);

    // 4 Corner Buttresses on the Clock Belfry
    const buttressGeo = makeRoundedBox(0.84 * S, L.clockH - 0.30 * S, 0.84 * S, 0.08 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const but = makeMesh(`civic_clock_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matDarkStone);
            but.position.set(sx * (L.clockW * 0.46), clockBaseY + L.clockH * 0.5 - 0.04 * S, sz * (L.clockW * 0.46));
            animGroup.add(but);
        }
    }
    buttressGeo.dispose();

    // 4 Giant Illuminated Clock Faces (+Z, -Z, +X, -X) with Sculpted Brass Bezels & 3D Boss
    const bezelGeo = makeLatheProfile([
        [L.rClock * 0.88, -0.06 * S],
        [L.rClock * 1.06, -0.06 * S],
        [L.rClock * 1.08, 0.14 * S],
        [L.rClock * 0.96, 0.22 * S],
        [L.rClock * 0.88, 0.14 * S],
        [L.rClock * 0.88, -0.06 * S]
    ], lodSeg(20, 12));
    const dialDiskGeo = makeLatheProfile([
        [0, 0], [L.rClock * 0.90, 0], [L.rClock * 0.90, 0.08 * S], [0, 0.08 * S]
    ], lodSeg(20, 12));
    const bossGeo = new THREE.SphereGeometry(0.14 * S, 8, 6);

    const clockFaces = [
        { tag: 'f', face: '+z', pos: [0, clockBaseY + L.clockH * 0.52, L.clockW * 0.5 + 0.02 * S], rot: [Math.PI * 0.5, 0, 0] },
        { tag: 'b', face: '-z', pos: [0, clockBaseY + L.clockH * 0.52, -(L.clockW * 0.5 + 0.02 * S)], rot: [-Math.PI * 0.5, 0, 0] },
        { tag: 'l', face: '+x', pos: [L.clockW * 0.5 + 0.02 * S, clockBaseY + L.clockH * 0.52, 0], rot: [0, 0, -Math.PI * 0.5] },
        { tag: 'r', face: '-x', pos: [-(L.clockW * 0.5 + 0.02 * S), clockBaseY + L.clockH * 0.52, 0], rot: [0, 0, Math.PI * 0.5] }
    ];
    for (const cf of clockFaces) {
        const bezel = makeMesh(`civic_clock_bezel_${cf.tag}`, bezelGeo, matBrass);
        bezel.position.set(cf.pos[0], cf.pos[1], cf.pos[2]);
        bezel.rotation.set(cf.rot[0], cf.rot[1], cf.rot[2]);
        animGroup.add(bezel);

        const disk = makeMesh(`civic_clock_plate_${cf.tag}`, dialDiskGeo, matStone);
        disk.position.set(cf.pos[0], cf.pos[1], cf.pos[2]);
        disk.rotation.set(cf.rot[0], cf.rot[1], cf.rot[2]);
        animGroup.add(disk);

        mountSurfaceDecal(`civic_clock_dial_${cf.tag}`, disk, matClockDial, [L.rClock * 1.66, L.rClock * 1.66], {
            face: cf.face, shape: 'circle', surfaceOffset: 0.018 * S, parent: animGroup
        });

        const boss = makeMesh(`civic_clock_boss_${cf.tag}`, bossGeo, matBrass);
        const nx = cf.face === '+x' ? 1 : cf.face === '-x' ? -1 : 0;
        const nz = cf.face === '+z' ? 1 : cf.face === '-z' ? -1 : 0;
        boss.position.set(cf.pos[0] + nx * 0.12 * S, cf.pos[1], cf.pos[2] + nz * 0.12 * S);
        animGroup.add(boss);
    }
    bezelGeo.dispose();
    dialDiskGeo.dispose();
    bossGeo.dispose();

    // =========================================================================
    // 5. COLONNADED DOME DRUM (THOLOBATE) & RIBBED CUPOLA DOME
    // =========================================================================
    const drumBaseY = clockTopY - 0.04 * S;
    const drumGeo = makeLatheProfile([
        [0, 0],
        [L.rDrum * 1.12, 0],
        [L.rDrum * 1.10, 0.36 * S],
        [L.rDrum * 0.94, 0.44 * S],
        [L.rDrum * 0.92, L.drumH - 0.38 * S],
        [L.rDrum * 1.14, L.drumH - 0.24 * S],
        [L.rDrum * 1.16, L.drumH],
        [0, L.drumH]
    ], lodSeg(20, 12));
    const drumMesh = markNamedPart(makeMesh('civic_dome_drum', drumGeo, matStone));
    drumMesh.position.set(0, drumBaseY, 0);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    // 8 Perimeter Tholobate Columns around the Drum
    const drumColH = L.drumH - 0.62 * S;
    const drumColGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.20 * S, 0.18 * S], [0.16 * S, drumColH - 0.22 * S],
        [0.24 * S, drumColH], [0, drumColH]
    ], lodSeg(10, 8));
    const drumWinGeo = makeRoundedBox(0.54 * S, drumColH * 0.62, 0.12 * S, 0.03 * S, 1, 2.5);
    for (let di = 0; di < 8; di++) {
        const ang = (di / 8) * Math.PI * 2;
        const col = makeMesh(`civic_drum_col_${di + 1}`, drumColGeo, matStone);
        col.position.set(Math.cos(ang) * L.rDrum * 1.02, drumBaseY + 0.32 * S, Math.sin(ang) * L.rDrum * 1.02);
        animGroup.add(col);

        const wAng = ang + Math.PI / 8;
        const dWin = makeMesh(`civic_drum_win_${di + 1}`, drumWinGeo, matGlow, false);
        dWin.position.set(Math.cos(wAng) * (L.rDrum * 0.92 + 0.02 * S), drumBaseY + L.drumH * 0.50, Math.sin(wAng) * (L.rDrum * 0.92 + 0.02 * S));
        dWin.rotation.y = -wAng + Math.PI * 0.5;
        animGroup.add(dWin);
    }
    drumColGeo.dispose();
    drumWinGeo.dispose();

    // Ribbed Monumental Cupola Dome
    const domeBaseY = drumBaseY + L.drumH - 0.05 * S;
    const domePts = [[0, 0]];
    const domeSamples = 10;
    for (let i = 0; i <= domeSamples; i++) {
        const t = i / domeSamples;
        const theta = t * Math.PI * 0.48;
        const r = L.rDome * Math.cos(theta) * (1.0 - 0.08 * t) + 0.12 * S * t;
        const y = L.domeH * Math.sin(theta) * (1.0 + 0.06 * t);
        domePts.push([Math.max(0.45 * S, r), y]);
    }
    domePts.push([0, L.domeH * 1.05]);
    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile(domePts, lodSeg(20, 14)));
    const domeMesh = markNamedPart(makeMesh('civic_cupola_dome', domeGeo, matDome));
    domeMesh.position.set(0, domeBaseY, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    // Decorative Garland Ribbon Hugging Lower Dome
    const garlandGeo = wrapRibbonOnSurface(
        (y, t) => L.rDome * Math.cos(t * 0.24 * Math.PI) + 0.06 * S,
        domeBaseY + 0.22 * S,
        domeBaseY + L.domeH * 0.26,
        { turns: 1.0, samples: 24, thickness: 0.12 * S, width: 0.26 * S, embed: 0.02 * S }
    );
    animGroup.add(makeMesh('civic_dome_garland', garlandGeo, matBrass));
    garlandGeo.dispose();

    // 8 Exterior Structural Brass Dome Ribs
    const ribBasePts = [];
    for (let i = 0; i <= 7; i++) {
        const t = i / 7;
        const theta = t * Math.PI * 0.47;
        const r = L.rDome * Math.cos(theta) * (1.0 - 0.08 * t) + 0.12 * S * t + 0.04 * S;
        const y = L.domeH * Math.sin(theta) * (1.0 + 0.06 * t);
        ribBasePts.push([r, y, 0]);
    }
    const domeRibGeo = makeTaperedTube(ribBasePts, [0.13 * S, 0.10 * S, 0.07 * S], 10, 6);
    for (let ri = 0; ri < 8; ri++) {
        const rib = makeMesh(`civic_dome_rib_${ri + 1}`, domeRibGeo, matBrass);
        rib.position.set(0, domeBaseY, 0);
        rib.rotation.y = (ri / 8) * Math.PI * 2;
        animGroup.add(rib);
    }
    domeRibGeo.dispose();

    // =========================================================================
    // 6. BELFRY LANTERN CUPOLA & AVIATION FINIAL SPIRE
    // =========================================================================
    const lanternBaseY = domeBaseY + L.domeH * 0.98;
    const lanternPlinthGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 1.14, 0.34 * S],
        [L.rLantern * 1.02, 0.44 * S], [0, 0.44 * S]
    ], lodSeg(16, 10));
    const lanternPlinth = makeMesh('civic_lantern_base', lanternPlinthGeo, matStone);
    lanternPlinth.position.set(0, lanternBaseY, 0);
    animGroup.add(lanternPlinth);
    lanternPlinthGeo.dispose();

    const lanternGlassCore = makeMesh(
        'civic_lantern_glow_core',
        new THREE.CylinderGeometry(L.rLantern * 0.68, L.rLantern * 0.68, L.lanternH * 0.68, 12),
        matGlow, false
    );
    lanternGlassCore.position.set(0, lanternBaseY + 0.36 * S + L.lanternH * 0.34, 0);
    animGroup.add(lanternGlassCore);

    const lanternGlassOuter = makeMesh(
        'civic_lantern_glass_shell',
        new THREE.CylinderGeometry(L.rLantern * 0.80, L.rLantern * 0.80, L.lanternH * 0.70, 12),
        matGlass, false
    );
    lanternGlassOuter.position.set(0, lanternBaseY + 0.36 * S + L.lanternH * 0.34, 0);
    animGroup.add(lanternGlassOuter);

    const lanPillarGeo = new THREE.CylinderGeometry(0.09 * S, 0.11 * S, L.lanternH * 0.76, 6);
    for (let li = 0; li < 6; li++) {
        const ang = (li / 6) * Math.PI * 2;
        const lp = makeMesh(`civic_lantern_pillar_${li + 1}`, lanPillarGeo, matStone);
        lp.position.set(Math.cos(ang) * L.rLantern * 0.94, lanternBaseY + 0.36 * S + L.lanternH * 0.36, Math.sin(ang) * L.rLantern * 0.94);
        animGroup.add(lp);
    }
    lanPillarGeo.dispose();

    const capBaseY = lanternBaseY + 0.36 * S + L.lanternH * 0.72;
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 1.05, 0.24 * S],
        [L.rLantern * 0.68, 0.68 * S], [L.rLantern * 0.26, 1.08 * S],
        [0.14 * S, 1.30 * S], [0.07 * S, 1.30 * S + L.spireH * 0.65],
        [0.03 * S, 1.30 * S + L.spireH], [0, 1.34 * S + L.spireH]
    ], lodSeg(16, 10));
    const lanternCap = markNamedPart(makeMesh('civic_lantern_cupola_spire', lanternCapGeo, matBrass));
    lanternCap.position.set(0, capBaseY, 0);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const spireTipY = capBaseY + 1.34 * S + L.spireH;
    const beacon = markNamedPart(makeMesh('civic_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(0, spireTipY + L.rBeacon * 0.65, 0);
    animGroup.add(beacon);

    // =========================================================================
    // 7. HERO ASYMMETRY: ROOFTOP FLAGPOLE (+X/+Z) & MAINTENANCE CUPOLA (-X/-Z)
    // =========================================================================
    const flagBaseX = L.hallW * 0.38;
    const flagBaseZ = L.hallD * 0.34;
    const flagBase = makeMesh(
        'civic_flagpole_base',
        makeRoundedBox(0.76 * S, 0.56 * S, 0.76 * S, 0.08 * S, 1, 2.5),
        matDarkStone
    );
    flagBase.position.set(flagBaseX, L.hallTopY + 0.32 * S, flagBaseZ);
    animGroup.add(flagBase);

    const poleH = 6.2 * S;
    const poleMesh = markNamedPart(makeMesh(
        'civic_flagpole_mast',
        makeStrutBetween('civic_flagpole_strut_tmp', [flagBaseX, L.hallTopY + 0.45 * S, flagBaseZ], [flagBaseX, L.hallTopY + 0.45 * S + poleH, flagBaseZ], [0.10 * S, 0.055 * S], matBrass).geometry,
        matBrass
    ));
    // Actually use makeStrutBetween directly for clean bridge
    animGroup.remove(poleMesh);
    const flagpole = markNamedPart(makeStrutBetween(
        'civic_flagpole_mast',
        [flagBaseX, L.hallTopY + 0.40 * S, flagBaseZ],
        [flagBaseX, L.hallTopY + 0.40 * S + poleH, flagBaseZ],
        [0.10 * S, 0.055 * S],
        matBrass,
        { embed: 0.08 * S, radialSeg: 8, parent: animGroup }
    ));

    const poleFinial = makeMesh('civic_flagpole_finial', new THREE.SphereGeometry(0.14 * S, 8, 6), matBrass);
    poleFinial.position.set(flagBaseX, L.hallTopY + 0.46 * S + poleH, flagBaseZ);
    animGroup.add(poleFinial);

    const flagGeo = makeSubdividedSheet(2.3 * S, 1.35 * S, 0.04 * S, {
        segX: 8, segY: 4, pleatAmp: 0.14 * S, pleatCount: 2.5, curveZ: 0.22 * S, centered: true
    });
    const flagMesh = markNamedPart(makeMesh('civic_rooftop_banner', flagGeo, matBanner));
    flagMesh.position.set(flagBaseX + 1.15 * S, L.hallTopY + 0.40 * S + poleH - 0.85 * S, flagBaseZ);
    animGroup.add(flagMesh);
    flagGeo.dispose();

    // Asymmetric Maintenance Bell-Hatch & Brass Vent on Rear-Right Roof (-X, -Z)
    const maintX = -L.hallW * 0.36;
    const maintZ = -L.hallD * 0.34;
    const maintBox = markNamedPart(makeMesh(
        'civic_roof_service_cupola',
        makeRoundedBox(1.85 * S, 1.45 * S, 1.65 * S, 0.10 * S, 1, 2.5),
        matDarkStone
    ));
    maintBox.position.set(maintX, L.hallTopY + 0.78 * S, maintZ);
    animGroup.add(maintBox);

    const maintCap = makeMesh(
        'civic_roof_service_cap',
        makeRoundedBox(2.05 * S, 0.24 * S, 1.85 * S, 0.06 * S, 1, 2.5),
        matDome
    );
    maintCap.position.set(maintX, L.hallTopY + 1.56 * S, maintZ);
    animGroup.add(maintCap);

    makeStrutBetween(
        'civic_roof_vent_pipe',
        [maintX - 0.55 * S, L.hallTopY + 1.50 * S, maintZ],
        [maintX - 0.55 * S, L.hallTopY + 2.55 * S, maintZ],
        [0.14 * S, 0.14 * S],
        matBrass,
        { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
    );

    // =========================================================================
    // 8. OPTIONAL ARCHITECTURAL FLOODLIGHTS ON PLINTH & TERRACE
    // =========================================================================
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.56 * S, 0.82 * S, 0.56 * S, 0.07 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const [fx, fz] of [[-0.86, 0.86], [0.86, 0.86], [-0.86, -0.86], [0.86, -0.86]]) {
            const post = makeMesh(`civic_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lampGeo, matDarkStone);
            placeOnPlinth(post, plinthBase, { xRatio: fx, zRatio: fz, margin: 0.24 * S, embed: 0.05 * S });
            animGroup.add(post);
            const lens = makeMesh(`civic_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.48 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // =========================================================================
    // 9. SOCKETS & ANALYTICAL COLLIDERS
    // =========================================================================
    addSocket('front_entry', animGroup, [0, L.plinthTotalH, porticoFrontZ + 0.65 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, spireTipY + L.rBeacon + 0.45 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addCollider({
        name: 'col_civic_hall_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.hallTopY * 0.5, 0],
        halfExtents: [L.plinthBaseW * 0.5, L.hallTopY * 0.5, L.plinthBaseD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_civic_clock_tower',
        type: 'box',
        parentNode: animGroup,
        center: [0, atticBaseY + (L.atticH + L.clockH + L.drumH) * 0.5, 0],
        halfExtents: [L.atticW * 0.5, (L.atticH + L.clockH + L.drumH) * 0.5, L.atticW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_civic_dome_spire',
        type: 'box',
        parentNode: animGroup,
        center: [0, domeBaseY + (spireTipY - domeBaseY) * 0.5, 0],
        halfExtents: [L.rDome, (spireTipY - domeBaseY) * 0.5, L.rDome],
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