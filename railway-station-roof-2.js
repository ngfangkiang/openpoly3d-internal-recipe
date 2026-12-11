// Asset: railway_station_roof | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6m vaulted railway station platform canopy with arched trusses, skylight monitor, hanging clock, signage & lanterns.

export const meta = {
    id: 'railway_station_roof',
    name: 'Railway Station Roof',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_rail_6m', 'station_canopy', 'tiling_surface'],
    sceneTags: ['railway', 'station', 'roof', 'canopy', 'platform', 'metro', 'modular', 'transit'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_iron', options: ['victorian_iron', 'modern_metro', 'heritage_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyHeight: { type: 'number', group: 'proportion', default: 4.0, min: 3.4, max: 4.8, step: 0.2 },
        trussCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSkylightAndClock: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Victorian Iron Canopy',
            values: { colorway: 'victorian_iron', accentColor: '', canopyHeight: 4.0, trussCount: 3, hasSkylightAndClock: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Metro Shelter',
            values: { colorway: 'modern_metro', accentColor: '', canopyHeight: 3.4, trussCount: 2, hasSkylightAndClock: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Terminal Shed',
            values: { colorway: 'victorian_iron', accentColor: '', canopyHeight: 4.8, trussCount: 4, hasSkylightAndClock: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Express Platform',
            values: { colorway: 'modern_metro', accentColor: '#FF9E2C', canopyHeight: 4.2, trussCount: 3, hasSkylightAndClock: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Heritage Timber Canopy',
            values: { colorway: 'heritage_timber', accentColor: '#D4A24C', canopyHeight: 3.8, trussCount: 3, hasSkylightAndClock: false, nightMode: false }
        }
    },
    relatedAssets: ['railway_straight_track', 'railway_signal_gantry', 'railway_ticket_kiosk', 'commuter_metro_train'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_iron', 'modern_metro', 'heritage_timber'], 'victorian_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyHeight = clamp(options.canopyHeight, 3.4, 4.8, 4.0);
    const trussCount = clampInt(options.trussCount, 2, 4, 3);
    const hasSkylightAndClock = options.hasSkylightAndClock !== undefined ? Boolean(options.hasSkylightAndClock) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, canopyHeight, trussCount, hasSkylightAndClock, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        victorian_iron: {
            roof: '#3B525A', iron: '#2F3840', brass: '#D4A24C',
            stone: '#7E858E', coping: '#A4ABB4', wood: '#8E5E36',
            safety: '#F2C94C', glass: '#9ED6EE', glow: '#FF9E2C', signBg: '#1D3557'
        },
        modern_metro: {
            roof: '#4A5563', iron: '#5B6775', brass: '#B8C4D0',
            stone: '#6D747E', coping: '#98A0AA', wood: '#7C5A3C',
            safety: '#F5C438', glass: '#8FD3F4', glow: '#00E5FF', signBg: '#1B2A41'
        },
        heritage_timber: {
            roof: '#6E3B32', iron: '#3A414A', brass: '#D4A24C',
            stone: '#8B8175', coping: '#B4A99A', wood: '#9C6B3F',
            safety: '#E8B838', glass: '#B5DCEB', glow: '#FFB347', signBg: '#2D4A3E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roofPitchH = 1.05;
    const skylightHalfW = 0.56;
    const skylightH = 0.52;
    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        deckW: 5.36,
        deckH: 0.24,
        copingW: 0.46,
        copingH: 0.044,
        colX: 1.85,
        eaveY: canopyHeight,
        roofHalfW: 2.86,
        roofPitchH,
        ridgeY: canopyHeight + roofPitchH,
        skylightHalfW,
        skylightH,
        ridgeTopY: hasSkylightAndClock ? canopyHeight + roofPitchH + skylightH + 0.10 : canopyHeight + roofPitchH + 0.16,
        rCol: 0.115,
        rClock: 0.34,
        rGlobe: 0.11,
        rRod: 0.022
    });

    const matRoof = makeMat('mat_station_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.54, metalness: 0.22, hdrMetalness: 0.45,
        microTexture: true, microKind: 'roof_tiles', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_station_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_station_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
    });
    const matStone = makeMat('mat_platform_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matCoping = makeMat('mat_platform_coping', 'stone_mineral', {
        color: pal.coping, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone'
    });
    const matWood = makeMat('mat_station_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood'
    });
    const matSafety = makeMat('mat_platform_safety', 'cloth_accent', {
        color: pal.safety, roughness: 0.64, metalness: 0.02
    });
    const matGlass = makeMat('mat_skylight_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.16,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matClockDial = makeCanvasDecal('mat_clock_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2F3840';
        ctx.lineWidth = w * 0.035;
        ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            const r0 = i % 3 === 0 ? rad * 0.68 : rad * 0.76;
            const r1 = rad * 0.88;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.lineWidth = i % 3 === 0 ? w * 0.032 : w * 0.016;
            ctx.stroke();
        }
        ctx.strokeStyle = '#1D222B';
        ctx.lineCap = 'round';
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - rad * 0.44, cy - rad * 0.25);
        ctx.stroke();
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.58, cy - rad * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.04, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.04,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_station_sign', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(26, 26, w - 52, 16);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PLATFORM 1', w * 0.5, h * 0.52, w - 72);
        ctx.fillStyle = '#D8E6F2';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('CENTRAL EXPRESS  >>>', w * 0.5, h * 0.80, w - 72);
    }, {
        width: 512, height: 192, roughness: 0.34, metalness: 0.06,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_station_roof) matByName.mat_station_roof.color.set(p.roof);
        if (matByName.mat_station_iron) matByName.mat_station_iron.color.set(p.iron);
        if (matByName.mat_station_brass) matByName.mat_station_brass.color.set(p.brass);
        if (matByName.mat_platform_stone) matByName.mat_platform_stone.color.set(p.stone);
        if (matByName.mat_platform_coping) matByName.mat_platform_coping.color.set(p.coping);
        if (matByName.mat_station_wood) matByName.mat_station_wood.color.set(p.wood);
        if (matByName.mat_platform_safety) matByName.mat_platform_safety.color.set(p.safety);
        if (matByName.mat_skylight_glass) matByName.mat_skylight_glass.color.set(p.glass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
        if (matByName.mat_clock_dial) setNightEmissive(matByName.mat_clock_dial, g, 1.05);
        if (matByName.mat_station_sign) setNightEmissive(matByName.mat_station_sign, g, 0.95);
    });

    // ---- 1. Platform Deck, Coping Stones, Tactile Safety Lines & Recessed Drains ----
    const deckMesh = markNamedPart(makeMesh(
        'platform_deck_slab',
        makeRoundedBox(L.deckW, L.deckH, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matStone
    ));
    deckMesh.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(deckMesh);

    const copingGeo = makeRoundedBox(L.copingW, L.copingH, L.snap, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const safetyGeo = makeRoundedBox(0.14, 0.020, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.54, 0.036, 0.032, 0.006, { upAxis: '+y' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const coping = markNamedPart(makeMesh(`platform_coping_${tag}`, copingGeo, matCoping));
        coping.position.set(sgn * (L.deckW * 0.5 - L.copingW * 0.5 + 0.015), L.deckH + L.copingH * 0.5 - 0.010, 0);
        animGroup.add(coping);

        const safety = makeMesh(`platform_safety_strip_${tag}`, safetyGeo, matSafety);
        safety.position.set(sgn * (L.deckW * 0.5 - L.copingW - 0.14), L.deckH + 0.006, 0);
        animGroup.add(safety);

        const drain = makeMesh(`platform_drain_${tag}`, drainGeo, matIron);
        drain.position.set(sgn * (L.colX - 0.42), L.deckH - 0.017, sgn * 1.15);
        animGroup.add(drain);
    }
    copingGeo.dispose();
    safetyGeo.dispose();
    drainGeo.dispose();

    // ---- 2. Cast-Iron Fluted Support Columns, Plinths, Capitals & Knee Braces ----
    const colSeg = lodSeg(10, 8);
    const colShaftH = L.eaveY - L.deckH - 0.46;
    const plinthGeo = makeLatheProfile([
        [0, 0], [0.24, 0], [0.24, 0.12], [0.21, 0.16], [0.18, 0.34], [0.15, 0.42], [0, 0.42]
    ], colSeg);
    const shaftGeo = makeLatheProfile([
        [0, 0], [L.rCol * 1.12, 0], [L.rCol * 1.04, colShaftH * 0.12],
        [L.rCol * 0.98, colShaftH * 0.48], [L.rCol * 1.14, colShaftH * 0.50], [L.rCol * 0.96, colShaftH * 0.52],
        [L.rCol * 0.90, colShaftH * 0.90], [L.rCol * 1.38, colShaftH * 0.96], [L.rCol * 1.62, colShaftH], [0, colShaftH]
    ], colSeg);
    const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.10, 0.36, 0.014, 1, 2.5));

    const colNodesL = [];
    const colNodesR = [];
    const colZs = [-1.65, 1.65];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * L.colX;
        for (let ci = 0; ci < colZs.length; ci++) {
            const cz = colZs[ci];
            const colGrp = makeGroup(`station_column_${tag}_${ci + 1}`);
            const plinth = makeMesh(`col_plinth_${tag}_${ci + 1}`, plinthGeo, matCoping);
            plinth.position.set(cx, L.deckH - 0.02, cz);
            colGrp.add(plinth);

            const shaft = makeMesh(`col_shaft_${tag}_${ci + 1}`, shaftGeo, matIron);
            shaft.position.set(cx, L.deckH + 0.38, cz);
            colGrp.add(shaft);

            const cap = makeMesh(`col_capital_${tag}_${ci + 1}`, capPlateGeo, matBrass);
            cap.position.set(cx, L.eaveY - 0.09, cz);
            colGrp.add(cap);

            // Longitudinal knee braces connecting column to eaves girder
            for (const dirZ of [-1, 1]) {
                const brace = makeStrutBetween(
                    `col_brace_z_${tag}_${ci + 1}_${dirZ > 0 ? 'f' : 'b'}`,
                    [cx, L.eaveY - 0.72, cz],
                    [cx, L.eaveY - 0.10, cz + dirZ * 0.62],
                    [0.036, 0.032], matIron, { embed: 0.03, radialSeg: 6, parent: colGrp }
                );
                brace.castShadow = true;
            }
            // Inward & outward eave knee braces
            makeStrutBetween(
                `col_brace_out_${tag}_${ci + 1}`,
                [cx, L.eaveY - 0.64, cz],
                [cx + sgn * 0.68, L.eaveY - 0.06, cz],
                [0.036, 0.030], matIron, { embed: 0.03, radialSeg: 6, parent: colGrp }
            );

            markNamedPart(colGrp);
            animGroup.add(colGrp);
            if (sgn > 0) colNodesL.push(colGrp);
            else colNodesR.push(colGrp);
        }
    }
    plinthGeo.dispose();
    shaftGeo.dispose();
    capPlateGeo.dispose();

    // ---- 3. Longitudinal Eaves Girders, Valance Fascia & Rain Gutters ----
    const roofNodes = [];
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.24, L.snap, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.22, L.snap, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const gutterGeo = makeRoundedBox(0.11, 0.09, L.snap, 0.016, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const girder = markNamedPart(makeMesh(`eaves_girder_${tag}`, girderGeo, matIron));
        girder.position.set(sgn * L.colX, L.eaveY - 0.02, 0);
        animGroup.add(girder);
        roofNodes.push(girder);

        const fascia = makeMesh(`valance_fascia_${tag}`, fasciaGeo, matBrass);
        fascia.position.set(sgn * (L.roofHalfW - 0.03), L.eaveY - 0.14, 0);
        animGroup.add(fascia);
        roofNodes.push(fascia);

        const gutter = makeMesh(`rain_gutter_${tag}`, gutterGeo, matIron);
        gutter.position.set(sgn * (L.roofHalfW + 0.045), L.eaveY - 0.04, 0);
        animGroup.add(gutter);
        roofNodes.push(gutter);
    }
    girderGeo.dispose();
    fasciaGeo.dispose();
    gutterGeo.dispose();

    // ---- 4. Sculpted Arched Roof Trusses & Web Struts ----
    const trussPts = [];
    const hw = L.roofHalfW - 0.06;
    trussPts.push([-hw, -0.02]);
    trussPts.push([0, L.roofPitchH - 0.02]);
    trussPts.push([hw, -0.02]);
    trussPts.push([hw - 0.04, -0.14]);
    trussPts.push([L.colX, -0.24]);
    const archSteps = 10;
    for (let i = 1; i < archSteps; i++) {
        const t = i / archSteps;
        const ax = L.colX * (1 - 2 * t);
        const archFrac = 1 - Math.pow(ax / L.colX, 2);
        const ay = -0.24 + archFrac * (L.roofPitchH - 0.10);
        trussPts.push([ax, ay]);
    }
    trussPts.push([-L.colX, -0.24]);
    trussPts.push([-hw + 0.04, -0.14]);

    const trussGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trussPts, 0.10, 0.012, { axis: 'z', bevelSegments: 2 }));
    const shadeGeo = makeLatheProfile([
        [0, 0.09], [0.05, 0.09], [0.16, 0.02], [0.22, -0.04], [0.19, -0.05], [0, 0.03]
    ], lodSeg(10, 8));
    const globeGeo = makeLatheProfile([
        [0, -L.rGlobe], [L.rGlobe * 0.72, -L.rGlobe * 0.78], [L.rGlobe, -0.01],
        [L.rGlobe * 0.76, L.rGlobe * 0.72], [L.rGlobe * 0.35, L.rGlobe], [0, L.rGlobe]
    ], lodSeg(10, 8));

    const trussZs = [];
    if (trussCount === 2) {
        trussZs.push(-1.65, 1.65);
    } else {
        for (let i = 0; i < trussCount; i++) {
            trussZs.push(-2.20 + (i / (trussCount - 1)) * 4.40);
        }
    }

    for (let ti = 0; ti < trussZs.length; ti++) {
        const tz = trussZs[ti];
        const truss = markNamedPart(makeMesh(`roof_arch_truss_${ti + 1}`, trussGeo, matIron));
        truss.position.set(0, L.eaveY, tz);
        animGroup.add(truss);
        roofNodes.push(truss);

        // Horizontal steel tie-rod & vertical king-post
        const tieY = L.eaveY + 0.06;
        makeStrutBetween(`truss_tie_rod_${ti + 1}`, [-L.colX + 0.04, tieY, tz], [L.colX - 0.04, tieY, tz], L.rRod, matBrass, { embed: 0.04, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`truss_king_post_${ti + 1}`, [0, tieY, tz], [0, L.ridgeY - 0.24, tz], L.rRod * 1.15, matIron, { embed: 0.04, radialSeg: 6, parent: animGroup });

        // Diagonal truss web struts
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `truss_web_${ti + 1}_${sgn > 0 ? 'l' : 'r'}`,
                [0, tieY, tz],
                [sgn * 0.92, L.eaveY + L.roofPitchH * 0.56, tz],
                L.rRod * 0.95, matIron, { embed: 0.04, radialSeg: 6, parent: animGroup }
            );
        }

        // Hanging platform lantern (skip center z=0 when clock occupies center)
        const skipCenterLantern = hasSkylightAndClock && Math.abs(tz) < 0.25;
        if (!skipCenterLantern) {
            const lanternY = tieY - 0.52;
            makeStrutBetween(`lantern_rod_${ti + 1}`, [0, tieY, tz], [0, lanternY + 0.06, tz], 0.018, matIron, { embed: 0.025, radialSeg: 6, parent: animGroup });
            const shade = makeMesh(`lantern_shade_${ti + 1}`, shadeGeo, matIron);
            shade.position.set(0, lanternY + 0.02, tz);
            animGroup.add(shade);
            const globe = makeMesh(`lantern_globe_${ti + 1}`, globeGeo, matGlow, false);
            globe.position.set(0, lanternY - 0.08, tz);
            animGroup.add(globe);
        }
    }
    trussGeo.dispose();
    shadeGeo.dispose();
    globeGeo.dispose();

    // ---- 5. Pitched Roof Canopy Panels & Standing-Seam Ribs ----
    const slopeAng = Math.atan2(L.roofPitchH, L.roofHalfW);
    const slopeStartX = hasSkylightAndClock ? L.skylightHalfW - 0.04 : 0.0;
    const slopeRunX = L.roofHalfW - slopeStartX;
    const slopeLen = Math.hypot(slopeRunX, slopeRunX * Math.tan(slopeAng)) + 0.04;
    const slopeGeo = makeRoundedBox(slopeLen, 0.10, L.snap, 0.012, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });
    const seamGeo = makeRoundedBox(0.055, 0.042, L.snap, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });
    const purlinGeo = makeRoundedBox(0.08, 0.09, L.snap, 0.010, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const midX = slopeStartX + slopeRunX * 0.5;
        const midY = L.ridgeY - midX * Math.tan(slopeAng) + 0.05;

        const panel = markNamedPart(makeMesh(`roof_slope_${tag}`, slopeGeo, matRoof));
        panel.position.set(sgn * midX, midY, 0);
        panel.rotation.z = -sgn * slopeAng;
        animGroup.add(panel);
        roofNodes.push(panel);

        // Longitudinal underside purlin & top standing seams for top-down richness
        const purlin = makeMesh(`roof_purlin_${tag}`, purlinGeo, matWood);
        purlin.position.set(sgn * midX, midY - 0.07, 0);
        purlin.rotation.z = -sgn * slopeAng;
        animGroup.add(purlin);

        for (const frac of [0.22, 0.50, 0.78]) {
            const sx = slopeStartX + slopeRunX * frac;
            const sy = L.ridgeY - sx * Math.tan(slopeAng) + 0.11;
            const seam = makeMesh(`roof_seam_${tag}_${Math.round(frac * 100)}`, seamGeo, matIron);
            seam.position.set(sgn * sx, sy, 0);
            seam.rotation.z = -sgn * slopeAng;
            animGroup.add(seam);
        }
    }
    slopeGeo.dispose();
    seamGeo.dispose();
    purlinGeo.dispose();

    // ---- 6. Glazed Clerestory Monitor Skylight, Hanging Clock & Destination Signboard ----
    if (hasSkylightAndClock) {
        const curbBaseY = L.ridgeY - L.skylightHalfW * Math.tan(slopeAng) + 0.04;
        const curbH = 0.28;
        const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, curbH, L.snap, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
        const skyPitchH = L.skylightH - curbH + 0.06;
        const skyAng = Math.atan2(skyPitchH, L.skylightHalfW);
        const skyLen = Math.hypot(L.skylightHalfW, skyPitchH) + 0.04;
        const skyGlassGeo = makeRoundedBox(skyLen, 0.036, L.snap - 0.02, 0.006, { segments: 1, smoothness: 2.2, flatAxes: ['z'] });
        const skyMullionGeo = makeRoundedBox(skyLen + 0.02, 0.055, 0.06, 0.008, 1, 2.4);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const curb = markNamedPart(makeMesh(`skylight_curb_${tag}`, curbGeo, matIron));
            curb.position.set(sgn * L.skylightHalfW, curbBaseY + curbH * 0.5, 0);
            animGroup.add(curb);
            roofNodes.push(curb);

            const glassY = curbBaseY + curbH + skyPitchH * 0.5;
            const glass = markNamedPart(makeMesh(`skylight_glass_${tag}`, skyGlassGeo, matGlass, false));
            glass.position.set(sgn * L.skylightHalfW * 0.5, glassY, 0);
            glass.rotation.z = -sgn * skyAng;
            animGroup.add(glass);

            for (let mi = 0; mi < trussZs.length; mi++) {
                const mullion = makeMesh(`skylight_mullion_${tag}_${mi + 1}`, skyMullionGeo, matBrass);
                mullion.position.set(sgn * L.skylightHalfW * 0.5, glassY + 0.015, trussZs[mi]);
                mullion.rotation.z = -sgn * skyAng;
                animGroup.add(mullion);
            }
        }
        curbGeo.dispose();
        skyGlassGeo.dispose();
        skyMullionGeo.dispose();

        const monitorRidge = markNamedPart(makeMesh(
            'skylight_ridge_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.11, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
            matBrass
        ));
        monitorRidge.position.set(0, curbBaseY + curbH + skyPitchH + 0.02, 0);
        animGroup.add(monitorRidge);
        roofNodes.push(monitorRidge);

        // Hanging Double-Sided Station Clock at z = 0
        const clockY = L.eaveY - 0.52;
        const clockSegs = 20;
        const clockPts = [];
        for (let i = 0; i < clockSegs; i++) {
            const a = (i / clockSegs) * Math.PI * 2;
            clockPts.push([Math.cos(a) * L.rClock, Math.sin(a) * L.rClock]);
        }
        const clockBody = markNamedPart(makeMesh(
            'station_clock_housing',
            bakeConvexEdgeHighlight(makeBeveledExtrude(clockPts, 0.20, 0.020, { axis: 'z', bevelSegments: 2 })),
            matBrass
        ));
        clockBody.position.set(0, clockY, 0);
        animGroup.add(clockBody);

        const dialD = L.rClock * 1.66;
        mountSurfaceDecal('decal_clock_front', clockBody, matClockDial, [dialD, dialD], { face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto' });
        mountSurfaceDecal('decal_clock_back', clockBody, matClockDial, [dialD, dialD], { face: '-z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto' });

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `clock_hanger_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.16, L.eaveY + 0.06, 0],
                [sgn * 0.16, clockY + L.rClock - 0.03, 0],
                0.020, matIron, { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
        }

        // Hanging Platform Destination Signboard at z = 1.65 (aligned with front columns)
        const signY = L.eaveY - 0.56;
        const signW = 1.64;
        const signH = 0.56;
        const signBoard = markNamedPart(makeMesh(
            'station_signboard',
            bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.10, 0.016, 1, 2.5)),
            matIron
        ));
        signBoard.position.set(0, signY, 1.65);
        animGroup.add(signBoard);

        mountSurfaceDecal('decal_sign_front', signBoard, matSignDecal, [signW * 0.88, signH * 0.78], { face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto' });
        mountSurfaceDecal('decal_sign_back', signBoard, matSignDecal, [signW * 0.88, signH * 0.78], { face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto' });

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `sign_hanger_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.58, L.eaveY + 0.02, 1.65],
                [sgn * 0.58, signY + signH * 0.5 - 0.02, 1.65],
                0.020, matBrass, { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
        }
    } else {
        // Solid ridge cap beam when skylight is disabled
        const ridgeCap = markNamedPart(makeMesh(
            'roof_ridge_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.14, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
            matBrass
        ));
        ridgeCap.position.set(0, L.ridgeY + 0.08, 0);
        animGroup.add(ridgeCap);
        roofNodes.push(ridgeCap);
    }

    // ---- 7. Asymmetric Platform Props (Timber Waiting Bench + Cast-Iron Bin) ----
    const benchGrp = markNamedPart(makeGroup('station_waiting_bench'));
    const bx = 0.96;
    const bz = -0.20;
    const benchSeat = makeMesh('bench_seat_slat', makeRoundedBox(0.46, 0.06, 1.48, 0.012, 1, 2.5), matWood);
    benchSeat.position.set(bx, L.deckH + 0.44, bz);
    benchGrp.add(benchSeat);

    const benchBack = makeMesh('bench_backrest', makeRoundedBox(0.06, 0.34, 1.48, 0.012, 1, 2.5), matWood);
    benchBack.position.set(bx + 0.20, L.deckH + 0.72, bz);
    benchBack.rotation.z = -0.14;
    benchGrp.add(benchBack);

    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44, 0.46, 0.07, 0.012, 1, 2.5));
    for (const lz of [-0.56, 0.56]) {
        const leg = makeMesh(`bench_leg_${lz > 0 ? 'f' : 'b'}`, legGeo, matIron);
        leg.position.set(bx, L.deckH + 0.21, bz + lz);
        benchGrp.add(leg);
        makeStrutBetween(`bench_back_post_${lz > 0 ? 'f' : 'b'}`, [bx + 0.18, L.deckH + 0.42, bz + lz], [bx + 0.22, L.deckH + 0.84, bz + lz], 0.024, matIron, { embed: 0.02, radialSeg: 6, parent: benchGrp });
    }
    legGeo.dispose();
    animGroup.add(benchGrp);

    const binBody = markNamedPart(makeMesh(
        'station_trash_bin',
        makeLatheProfile([
            [0, 0], [0.18, 0], [0.20, 0.06], [0.19, 0.58], [0.22, 0.62], [0.21, 0.68], [0.15, 0.68], [0, 0.64]
        ], lodSeg(10, 8)),
        matIron
    ));
    binBody.position.set(-1.18, L.deckH - 0.015, 0.65);
    animGroup.add(binBody);

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('roof_mount', animGroup, [0, L.ridgeTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(deckMesh, { name: 'col_platform_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(roofNodes, { name: 'col_roof_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(colNodesL, { name: 'col_columns_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(colNodesR, { name: 'col_columns_r', type: 'box', parentNode: animGroup, layer: 'architecture' });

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