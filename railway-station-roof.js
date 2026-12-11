// Asset: railway_station_roof | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m double-cantilever railway station platform canopy with fluted iron trusses,
// clerestory skylight, suspended station clock & departure board, pendant lamps, and drainage.

export const meta = {
    id: 'railway_station_roof',
    name: 'Railway Station Roof',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'night_lighting', 'equippable_sockets'],
    sceneTags: ['railway', 'station', 'roof', 'canopy', 'metro', 'platform', 'modular', 'transit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_iron', options: ['heritage_iron', 'metro_cobalt', 'copper_verdigris'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyWidth: { type: 'number', group: 'proportion', default: 5.2, min: 4.6, max: 5.8, step: 0.3 },
        roofHeight: { type: 'number', group: 'proportion', default: 4.0, min: 3.6, max: 4.4, step: 0.2 },
        trussBayCount: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        hasSkylightAndClock: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Heritage Iron Canopy',
            values: { colorway: 'heritage_iron', accentColor: '', canopyWidth: 5.2, roofHeight: 4.0, trussBayCount: 2, hasSkylightAndClock: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Commuter Shelter',
            values: { colorway: 'heritage_iron', accentColor: '', canopyWidth: 4.6, roofHeight: 3.6, trussBayCount: 2, hasSkylightAndClock: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Verdigris Terminal',
            values: { colorway: 'copper_verdigris', accentColor: '', canopyWidth: 5.8, roofHeight: 4.4, trussBayCount: 3, hasSkylightAndClock: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Express Platform',
            values: { colorway: 'metro_cobalt', accentColor: '#FF9E2C', canopyWidth: 5.2, roofHeight: 4.2, trussBayCount: 3, hasSkylightAndClock: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Modern Bare Metro Roof',
            values: { colorway: 'metro_cobalt', accentColor: '#00E5FF', canopyWidth: 5.5, roofHeight: 3.8, trussBayCount: 3, hasSkylightAndClock: false, nightMode: false }
        }
    },
    relatedAssets: ['railway_straight_track', 'railway_platform_bench', 'railway_signal_gantry', 'railway_ticket_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_iron', 'metro_cobalt', 'copper_verdigris'], 'heritage_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyWidth = clamp(options.canopyWidth, 4.6, 5.8, 5.2);
    const roofHeight = clamp(options.roofHeight, 3.6, 4.4, 4.0);
    const trussBayCount = clampInt(options.trussBayCount, 2, 3, 2);
    const hasSkylightAndClock = options.hasSkylightAndClock !== undefined ? Boolean(options.hasSkylightAndClock) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, canopyWidth, roofHeight, trussBayCount, hasSkylightAndClock, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        heritage_iron: {
            platform: '#7C828C',
            curb: '#9BA0A8',
            tactile: '#F2C14E',
            roof: '#3C544B',
            iron: '#2F3640',
            brass: '#D4A24C',
            glass: '#A4D8F0',
            glow: '#FF9E2C',
            boardBg: '#19222B'
        },
        metro_cobalt: {
            platform: '#727985',
            curb: '#A5ACB8',
            tactile: '#F5C842',
            roof: '#2E5B9A',
            iron: '#455060',
            brass: '#B8C4D0',
            glass: '#99DBFF',
            glow: '#FFAE42',
            boardBg: '#131D2E'
        },
        copper_verdigris: {
            platform: '#857F76',
            curb: '#A89F92',
            tactile: '#E8B84A',
            roof: '#4C8B7C',
            iron: '#3E3834',
            brass: '#D69F4E',
            glass: '#B8E4D8',
            glow: '#FFB347',
            boardBg: '#1D2420'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pitchRise = 0.52;
    const halfW = canopyWidth * 0.5;
    const skyHalfW = 0.72;
    const eaveY = roofHeight - pitchRise;
    const pitchAng = Math.atan2(pitchRise, halfW);
    const skyLiftY = 0.34;
    const topY = hasSkylightAndClock ? roofHeight + skyLiftY + 0.14 : roofHeight + 0.16;

    const L = strictLayout({
        snap: 6.0,
        platformW: 4.16,
        copingW: 0.32,
        deckH: 0.22,
        canopyW: canopyWidth,
        halfW,
        roofH: roofHeight,
        eaveY,
        pitchRise,
        pitchAng,
        skyHalfW,
        skyLiftY,
        topY,
        tieY: eaveY - 0.14,
        roofThick: 0.11,
        rCol: 0.135,
        rClock: 0.26,
        rLamp: 0.145,
        trussBayCount,
        hasSkylightAndClock
    });

    const matPlatform = makeMat('mat_station_platform', 'stone_mineral', {
        color: pal.platform,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matCurb = makeMat('mat_station_curb', 'stone_mineral', {
        color: pal.curb,
        roughness: 0.84,
        metalness: 0.03
    });
    const matTactile = makeMat('mat_station_tactile', 'primary_surface', {
        color: pal.tactile,
        roughness: 0.72,
        metalness: 0.02
    });
    const matRoof = makeMat('mat_station_roof', 'primary_surface', {
        color: pal.roof,
        roughness: 0.50,
        metalness: 0.16,
        microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_station_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_station_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_station_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.46,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_station_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matClockFace = makeCanvasDecal('mat_station_clock_face', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.47;
        ctx2d.fillStyle = '#FFF8EA';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2B313A';
        ctx2d.lineWidth = w * 0.032;
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const isMajor = i % 3 === 0;
            const rIn = r * (isMajor ? 0.72 : 0.80);
            const rOut = r * 0.90;
            ctx2d.strokeStyle = '#222830';
            ctx2d.lineWidth = isMajor ? w * 0.03 : w * 0.014;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
            ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#1E242B';
        ctx2d.lineCap = 'round';
        ctx2d.lineWidth = w * 0.036;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx - r * 0.40, cy - r * 0.28);
        ctx2d.stroke();
        ctx2d.lineWidth = w * 0.024;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.52, cy - r * 0.36);
        ctx2d.stroke();
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.04, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        transparent: true,
        roughness: 0.26,
        metalness: 0.04,
        dayEmissive: '#FFF4DC',
        dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFF0CC',
        nightEmissiveIntensity: 0.75
    });

    const matDepartBoard = makeCanvasDecal('mat_station_depart_board', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.boardBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(18, 18, w - 36, 48);
        ctx2d.fillStyle = '#161C24';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PLATFORM 1  •  CENTRAL LINE', w * 0.5, 42, w - 56);
        ctx2d.fillStyle = '#FFBF47';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('08:45  EXPRESS', 34, 114, w * 0.62);
        ctx2d.fillStyle = '#7CE8FF';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('ON TIME', w - 34, 114, w * 0.30);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('09:02  METRO SOUTH', 34, 168, w * 0.62);
        ctx2d.fillStyle = '#A8E6A3';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('4 MIN', w - 34, 168, w * 0.30);
    }, {
        width: 512,
        height: 224,
        transparent: false,
        roughness: 0.22,
        metalness: 0.06,
        dayEmissive: '#FFBE42',
        dayEmissiveIntensity: 0.16,
        nightEmissive: '#FFBE42',
        nightEmissiveIntensity: 0.95
    });

    const matKioskMap = makeCanvasDecal('mat_station_route_map', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5EFE2';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#2B4C7E';
        ctx2d.fillRect(0, 0, w, 58);
        ctx2d.fillStyle = '#FFF8EA';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('METRO NETWORK', w * 0.5, 30, w - 32);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(42, 130);
        ctx2d.lineTo(150, 130);
        ctx2d.lineTo(220, 210);
        ctx2d.lineTo(340, 210);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#2E6F40';
        ctx2d.beginPath();
        ctx2d.moveTo(70, 290);
        ctx2d.lineTo(185, 175);
        ctx2d.lineTo(320, 115);
        ctx2d.stroke();
        for (const [sx, sy] of [[42, 130], [150, 130], [220, 210], [340, 210], [70, 290], [320, 115]]) {
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.beginPath();
            ctx2d.arc(sx, sy, 12, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#222830';
            ctx2d.lineWidth = 5;
            ctx2d.stroke();
        }
    }, {
        width: 384,
        height: 360,
        transparent: false,
        roughness: 0.30,
        metalness: 0.04,
        dayEmissive: '#FFF4DC',
        dayEmissiveIntensity: 0.05,
        nightEmissive: '#FFE8B8',
        nightEmissiveIntensity: 0.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_station_platform) matByName.mat_station_platform.color.set(p.platform);
        if (matByName.mat_station_curb) matByName.mat_station_curb.color.set(p.curb);
        if (matByName.mat_station_tactile) matByName.mat_station_tactile.color.set(p.tactile);
        if (matByName.mat_station_roof) matByName.mat_station_roof.color.set(p.roof);
        if (matByName.mat_station_iron) matByName.mat_station_iron.color.set(p.iron);
        if (matByName.mat_station_brass) matByName.mat_station_brass.color.set(p.brass);
        if (matByName.mat_station_glass) matByName.mat_station_glass.color.set(p.glass);
        if (matByName.mat_station_glow) {
            matByName.mat_station_glow.color.set(g);
            setDayEmissive(matByName.mat_station_glow, g, 0.25);
            setNightEmissive(matByName.mat_station_glow, g, 1.50);
        }
    });

    // 1. Grounded 6.0m Platform Deck, Stepped Edge Copings, Tactile Safety Strips & Storm Drain
    const platformDeck = markNamedPart(makeMesh(
        'station_platform_deck',
        makeRoundedBox(L.platformW, L.deckH, L.snap, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matPlatform
    ));
    platformDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(platformDeck);

    const copingH = L.deckH + 0.022;
    const copingGeo = makeRoundedBox(L.copingW, copingH, L.snap, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const tactileGeo = makeRoundedBox(0.18, 0.016, L.snap - 0.02, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const coping = markNamedPart(makeMesh(`platform_coping_${tag}`, copingGeo, matCurb));
        coping.position.set(sgn * (L.platformW * 0.5 + L.copingW * 0.5), copingH * 0.5, 0);
        animGroup.add(coping);

        const tactile = makeMesh(`platform_tactile_${tag}`, tactileGeo, matTactile);
        tactile.position.set(sgn * (L.platformW * 0.5 - 0.22), L.deckH + 0.008, 0);
        animGroup.add(tactile);
    }
    copingGeo.dispose();
    tactileGeo.dispose();

    const bayZs = L.trussBayCount === 3 ? [-2.0, 0.0, 2.0] : [-1.75, 1.75];

    const drainGrate = markNamedPart(makeMesh(
        'platform_storm_drain',
        makeRecessedPanel(0.36, 0.06, 0.48, 0.04, 0.04, 0.006, { upAxis: '+y' }),
        matIron
    ));
    drainGrate.position.set(0.34, L.deckH - 0.024, bayZs[0]);
    animGroup.add(drainGrate);

    // 2. Sculpted Cast-Iron Columns, Stepped Plinths & Double-Cantilever Roof Trusses
    const colStartY = L.deckH + 0.42;
    const colTopY = L.roofH - 0.14;
    const colH = colTopY - colStartY;
    const colGeo = makeLatheProfile([
        [0, 0],
        [L.rCol * 1.48, 0],
        [L.rCol * 1.48, 0.09],
        [L.rCol * 1.24, 0.18],
        [L.rCol * 1.04, 0.30],
        [L.rCol * 0.96, colH * 0.52],
        [L.rCol * 1.02, colH - 0.26],
        [L.rCol * 1.42, colH - 0.12],
        [L.rCol * 1.56, colH - 0.04],
        [L.rCol * 1.56, colH],
        [0, colH]
    ], 12);

    const plinthLowGeo = makeRoundedBox(0.56, 0.30, 0.56, 0.03, 1, 2.5);
    const plinthTopGeo = makeRoundedBox(0.42, 0.18, 0.42, 0.024, 1, 2.5);
    const tieSpanW = L.canopyW - 0.44;
    const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(tieSpanW, 0.11, 0.12, 0.016, 1, 2.6));
    const boltGeo = makeRoundedBox(0.055, 0.055, 0.16, 0.008, 1, 2.6);

    for (let bi = 0; bi < bayZs.length; bi++) {
        const bz = bayZs[bi];
        const bNum = bi + 1;

        const pLow = makeMesh(`column_plinth_low_${bNum}`, plinthLowGeo, matCurb);
        pLow.position.set(0, L.deckH + 0.13, bz);
        const pTop = makeMesh(`column_plinth_top_${bNum}`, plinthTopGeo, matIron);
        pTop.position.set(0, L.deckH + 0.35, bz);
        const col = markNamedPart(makeMesh(`station_column_${bNum}`, colGeo, matIron));
        col.position.set(0, colStartY, bz);
        animGroup.add(pLow, pTop, col);

        const tie = markNamedPart(makeMesh(`truss_tie_beam_${bNum}`, tieBeamGeo, matIron));
        tie.position.set(0, L.tieY, bz);
        animGroup.add(tie);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `truss_rafter_${bNum}_${tag}`,
                [0, L.roofH - 0.10, bz],
                [sgn * (L.halfW - 0.16), L.eaveY - 0.08, bz],
                0.052,
                matIron,
                { parent: animGroup, embed: 0.04, radialSeg: 8 }
            );
            makeStrutBetween(
                `truss_knee_brace_${bNum}_${tag}`,
                [sgn * 0.06, L.tieY - 0.88, bz],
                [sgn * (L.halfW * 0.56), L.tieY, bz],
                0.046,
                matIron,
                { parent: animGroup, embed: 0.04, radialSeg: 8 }
            );
            makeStrutBetween(
                `truss_web_strut_${bNum}_${tag}`,
                [sgn * (L.halfW * 0.42), L.tieY, bz],
                [sgn * (L.halfW * 0.42), L.roofH - 0.10 - L.pitchRise * 0.42, bz],
                0.032,
                matIron,
                { parent: animGroup, embed: 0.03, radialSeg: 6 }
            );
            const bolt = makeMesh(`truss_gusset_bolt_${bNum}_${tag}`, boltGeo, matBrass);
            bolt.position.set(sgn * (L.halfW * 0.56), L.tieY, bz);
            animGroup.add(bolt);
        }
    }
    colGeo.dispose();
    plinthLowGeo.dispose();
    plinthTopGeo.dispose();
    tieBeamGeo.dispose();
    boltGeo.dispose();

    // Longitudinal central spine girder tying all columns together
    const spineGirder = markNamedPart(makeMesh(
        'station_spine_girder',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.22, L.snap, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['z'] })),
        matIron
    ));
    spineGirder.position.set(0, L.tieY + 0.02, 0);
    animGroup.add(spineGirder);

    // 3. Pitched Standing-Seam Roof Wings, Longitudinal Purlins, Valance Fascia & Gutters
    const wingInnerX = L.hasSkylightAndClock ? L.skyHalfW : 0.02;
    const wingSpanX = L.halfW - wingInnerX;
    const wingSlopeLen = wingSpanX / Math.cos(L.pitchAng);
    const wingMidX = (wingInnerX + L.halfW) * 0.5;
    const wingMidY = L.roofH - (wingMidX / L.halfW) * L.pitchRise;

    const wingGeo = makeRoundedBox(wingSlopeLen + 0.04, L.roofThick, L.snap, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const purlinGeo = makeRoundedBox(0.09, 0.11, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const valanceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.24, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    const gutterGeo = makeRoundedBox(0.11, 0.09, L.snap, 0.022, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });
    const seamRibGeo = makeRoundedBox(wingSlopeLen - 0.04, 0.045, 0.055, 0.008, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wing = markNamedPart(makeMesh(`station_roof_wing_${tag}`, wingGeo, matRoof));
        wing.position.set(sgn * wingMidX, wingMidY, 0);
        wing.rotation.z = -sgn * L.pitchAng;
        animGroup.add(wing);

        for (let ri = 0; ri < 7; ri++) {
            const rz = -2.55 + ri * 0.85;
            const rib = makeMesh(`roof_seam_rib_${tag}_${ri + 1}`, seamRibGeo, matIron);
            rib.position.set(sgn * wingMidX, wingMidY + L.roofThick * 0.5 + 0.018, rz);
            rib.rotation.z = -sgn * L.pitchAng;
            animGroup.add(rib);
        }

        for (const [pi, frac] of [[1, 0.42], [2, 0.84]]) {
            const px = wingInnerX + wingSpanX * frac;
            const py = L.roofH - (px / L.halfW) * L.pitchRise - 0.09;
            const purlin = makeMesh(`roof_purlin_${tag}_${pi}`, purlinGeo, matIron);
            purlin.position.set(sgn * px, py, 0);
            animGroup.add(purlin);
        }

        const valance = markNamedPart(makeMesh(`station_eave_valance_${tag}`, valanceGeo, matIron));
        valance.position.set(sgn * (L.halfW - 0.04), L.eaveY - 0.16, 0);
        animGroup.add(valance);

        const gutter = makeMesh(`station_rain_gutter_${tag}`, gutterGeo, matBrass);
        gutter.position.set(sgn * (L.halfW + 0.045), L.eaveY - 0.03, 0);
        animGroup.add(gutter);
    }
    wingGeo.dispose();
    purlinGeo.dispose();
    valanceGeo.dispose();
    gutterGeo.dispose();
    seamRibGeo.dispose();

    // 4. Clerestory Skylight Lantern (or Vented Ridge Cap) + Suspended Clock & Departure Board
    if (L.hasSkylightAndClock) {
        const curbBaseY = L.roofH - (L.skyHalfW / L.halfW) * L.pitchRise;
        const riserH = L.skyLiftY + 0.10;
        const riserGeo = makeRoundedBox(0.08, riserH, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
        for (const sgn of [-1, 1]) {
            const riser = makeMesh(`skylight_riser_${sgn > 0 ? 'l' : 'r'}`, riserGeo, matIron);
            riser.position.set(sgn * (L.skyHalfW + 0.02), curbBaseY + riserH * 0.5 - 0.02, 0);
            animGroup.add(riser);
        }
        riserGeo.dispose();

        const skyPeakY = L.roofH + L.skyLiftY + 0.04;
        const skyEaveY = curbBaseY + L.skyLiftY + 0.02;
        const skyAng = Math.atan2(skyPeakY - skyEaveY, L.skyHalfW + 0.08);
        const skySlopeLen = Math.hypot(L.skyHalfW + 0.08, skyPeakY - skyEaveY);
        const skyGlassGeo = makeRoundedBox(skySlopeLen - 0.04, 0.04, L.snap - 0.02, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
        const skyBarGeo = makeRoundedBox(skySlopeLen + 0.04, 0.065, 0.055, 0.008, 1, 2.6);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const skyGlass = markNamedPart(makeMesh(`skylight_glass_${tag}`, skyGlassGeo, matGlass, false));
            skyGlass.position.set(sgn * (L.skyHalfW * 0.5 + 0.02), (skyPeakY + skyEaveY) * 0.5, 0);
            skyGlass.rotation.z = -sgn * skyAng;
            animGroup.add(skyGlass);

            for (let si = 0; si < 5; si++) {
                const sz = -2.4 + si * 1.2;
                const bar = makeMesh(`skylight_mullion_${tag}_${si + 1}`, skyBarGeo, matIron);
                bar.position.set(sgn * (L.skyHalfW * 0.5 + 0.02), (skyPeakY + skyEaveY) * 0.5 + 0.016, sz);
                bar.rotation.z = -sgn * skyAng;
                animGroup.add(bar);
            }
        }
        skyGlassGeo.dispose();
        skyBarGeo.dispose();

        const skyRidge = markNamedPart(makeMesh(
            'skylight_ridge_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.14, L.snap, 0.024, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
            matBrass
        ));
        skyRidge.position.set(0, skyPeakY + 0.05, 0);
        animGroup.add(skyRidge);

        // Suspended double-sided circular station clock on front bay (+X side)
        const frontBayZ = bayZs[bayZs.length - 1];
        const clockX = 1.08;
        const clockY = L.tieY - 0.54;
        const clockGeo = makeLatheProfile([
            [0, -0.07],
            [L.rClock, -0.07],
            [L.rClock + 0.025, -0.04],
            [L.rClock + 0.025, 0.04],
            [L.rClock, 0.07],
            [0, 0.07]
        ], 16);
        const clockHousing = markNamedPart(makeMesh('station_clock_housing', clockGeo, matBrass));
        clockHousing.position.set(clockX, clockY, frontBayZ);
        clockHousing.rotation.x = Math.PI * 0.5;
        animGroup.add(clockHousing);

        for (const dx of [-0.11, 0.11]) {
            makeStrutBetween(
                `clock_hanger_${dx > 0 ? 'l' : 'r'}`,
                [clockX + dx, L.tieY, frontBayZ],
                [clockX + dx, clockY + L.rClock - 0.02, frontBayZ],
                0.016,
                matIron,
                { parent: animGroup, embed: 0.025, radialSeg: 6 }
            );
        }

        mountSurfaceDecal('station_clock_face_f', clockHousing, matClockFace, [0.44, 0.44], {
            face: '+z', shape: 'circle', surfaceOffset: 0.006, parent: animGroup
        });
        mountSurfaceDecal('station_clock_face_b', clockHousing, matClockFace, [0.44, 0.44], {
            face: '-z', shape: 'circle', surfaceOffset: 0.006, parent: animGroup
        });

        // Suspended double-sided departure indicator board on front bay (-X side)
        const boardX = -1.08;
        const boardY = L.tieY - 0.52;
        const boardBody = markNamedPart(makeMesh(
            'station_departure_board',
            bakeConvexEdgeHighlight(makeRoundedBox(1.18, 0.36, 0.12, 0.018, 2, 2.5)),
            matIron
        ));
        boardBody.position.set(boardX, boardY, frontBayZ);
        animGroup.add(boardBody);

        for (const dx of [-0.42, 0.42]) {
            makeStrutBetween(
                `board_hanger_${dx > 0 ? 'l' : 'r'}`,
                [boardX + dx, L.tieY, frontBayZ],
                [boardX + dx, boardY + 0.16, frontBayZ],
                0.018,
                matIron,
                { parent: animGroup, embed: 0.025, radialSeg: 6 }
            );
        }

        mountSurfaceDecal('departure_screen_f', boardBody, matDepartBoard, [1.08, 0.30], {
            face: '+z', surfaceOffset: 0.006, parent: animGroup
        });
        mountSurfaceDecal('departure_screen_b', boardBody, matDepartBoard, [1.08, 0.30], {
            face: '-z', surfaceOffset: 0.006, parent: animGroup
        });
    } else {
        const ridgeCap = markNamedPart(makeMesh(
            'station_ridge_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.22, L.snap, 0.032, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
            matIron
        ));
        ridgeCap.position.set(0, L.roofH + 0.05, 0);
        animGroup.add(ridgeCap);
    }

    // 5. Enamel Pendant Platform Lamps (Under-Canopy Illumination)
    const shadeGeo = makeLatheProfile([
        [0, 0.14],
        [0.04, 0.14],
        [0.06, 0.08],
        [L.rLamp * 1.45, 0.0],
        [L.rLamp * 1.35, -0.02],
        [0.04, 0.05],
        [0, 0.05]
    ], 12);
    const bulbGeo = makeLatheProfile([
        [0, -0.09],
        [0.075, -0.06],
        [0.09, 0.0],
        [0.06, 0.06],
        [0, 0.07]
    ], 10);

    const lampZs = L.trussBayCount === 3 ? [-1.0, 1.0] : [0.0];
    const lampX = L.halfW * 0.56;
    const lampAnchorY = L.roofH - (lampX / L.halfW) * L.pitchRise - 0.06;
    const lampY = L.tieY - 0.24;

    for (let li = 0; li < lampZs.length; li++) {
        const lz = lampZs[li];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `lamp_stem_${li + 1}_${tag}`,
                [sgn * lampX, lampAnchorY, lz],
                [sgn * lampX, lampY + 0.12, lz],
                0.016,
                matIron,
                { parent: animGroup, embed: 0.03, radialSeg: 6 }
            );
            const shade = makeMesh(`lamp_shade_${li + 1}_${tag}`, shadeGeo, matRoof);
            shade.position.set(sgn * lampX, lampY, lz);
            const bulb = makeMesh(`lamp_bulb_${li + 1}_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(sgn * lampX, lampY - 0.03, lz);
            animGroup.add(shade, bulb);
        }
    }
    shadeGeo.dispose();
    bulbGeo.dispose();

    // 6. Hero Asymmetric Details: Downspout Pipe to Rear Storm Drain + Front Timetable Map Kiosk
    const rearBayZ = bayZs[0];
    makeStrutBetween(
        'rain_downspout_elbow',
        [L.halfW + 0.04, L.eaveY - 0.05, rearBayZ],
        [0.24, L.tieY - 0.22, rearBayZ],
        0.032,
        matBrass,
        { parent: animGroup, embed: 0.03, radialSeg: 8 }
    );
    makeStrutBetween(
        'rain_downspout_vertical',
        [0.24, L.tieY - 0.22, rearBayZ],
        [0.24, L.deckH, rearBayZ],
        0.034,
        matBrass,
        { parent: animGroup, embed: 0.04, radialSeg: 8 }
    );

    const kioskZ = bayZs[bayZs.length - 1];
    const kioskFrame = markNamedPart(makeMesh(
        'station_route_kiosk',
        makeRoundedBox(0.14, 0.96, 0.72, 0.018, 2, 2.5),
        matIron
    ));
    kioskFrame.position.set(-0.24, L.deckH + 1.38, kioskZ);
    animGroup.add(kioskFrame);

    for (const dy of [-0.32, 0.32]) {
        makeStrutBetween(
            `kiosk_bracket_${dy > 0 ? 'top' : 'bot'}`,
            [0, L.deckH + 1.38 + dy, kioskZ],
            [-0.22, L.deckH + 1.38 + dy, kioskZ],
            0.022,
            matBrass,
            { parent: animGroup, embed: 0.025, radialSeg: 6 }
        );
    }
    mountSurfaceDecal('kiosk_route_map_face', kioskFrame, matKioskMap, [0.62, 0.84], {
        face: '-x', surfaceOffset: 0.006, parent: animGroup
    });

    // 7. Standardized Modular Ports & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('roof_mount', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_station_platform',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0],
        halfExtents: [L.platformW * 0.5 + L.copingW, L.deckH * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_station_columns',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH + (L.tieY - L.deckH) * 0.5, 0],
        halfExtents: [0.34, (L.tieY - L.deckH) * 0.5, L.snap * 0.42],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_station_canopy',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.tieY + L.topY) * 0.5, 0],
        halfExtents: [L.halfW + 0.08, (L.topY - L.tieY) * 0.5, L.snap * 0.5],
        layer: 'architecture'
    });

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