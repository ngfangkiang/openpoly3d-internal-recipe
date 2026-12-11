// Asset: covered_platform_roof | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m railway & metro covered platform roof canopy with 3 roof profiles and commuter shelter kit.

export const meta = {
    id: 'covered_platform_roof',
    name: 'Covered Platform Roof',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 3.0,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_road_6m', 'tiling_surface', 'station_platform_canopy'],
    sceneTags: ['railway', 'metro', 'station', 'platform', 'canopy', 'roof', 'transit', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'metro_steel',
            options: ['metro_steel', 'heritage_victorian', 'cyber_transit']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.8, step: 0.2 },
        roofStyle: {
            type: 'select',
            group: 'structure',
            default: 'butterfly',
            options: ['butterfly', 'arched', 'gabled']
        },
        bayCount: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        hasShelterKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Metro Butterfly Canopy',
            values: {
                colorway: 'metro_steel',
                accentColor: '',
                canopyHeight: 3.2,
                roofStyle: 'butterfly',
                bayCount: 2,
                hasShelterKit: true,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Compact Open Gable',
            values: {
                colorway: 'metro_steel',
                accentColor: '',
                canopyHeight: 2.8,
                roofStyle: 'gabled',
                bayCount: 2,
                hasShelterKit: false,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Grand Victorian Vault',
            values: {
                colorway: 'heritage_victorian',
                accentColor: '',
                canopyHeight: 3.8,
                roofStyle: 'arched',
                bayCount: 3,
                hasShelterKit: true,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Cyber Night Platform',
            values: {
                colorway: 'cyber_transit',
                accentColor: '#00E5FF',
                canopyHeight: 3.2,
                roofStyle: 'butterfly',
                bayCount: 3,
                hasShelterKit: true,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Heritage Gable Express',
            values: {
                colorway: 'heritage_victorian',
                accentColor: '#FF9E2C',
                canopyHeight: 3.4,
                roofStyle: 'gabled',
                bayCount: 3,
                hasShelterKit: false,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'metro_ballast_track_straight',
        'station_ticket_kiosk',
        'railway_signal_gantry',
        'platform_bench_lamp_set'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_steel', 'heritage_victorian', 'cyber_transit'], 'metro_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyHeight = clamp(options.canopyHeight, 2.8, 3.8, 3.2);
    const roofStyle = pick(options.roofStyle, ['butterfly', 'arched', 'gabled'], 'butterfly');
    const bayCount = clampInt(options.bayCount, 2, 3, 2);
    const hasShelterKit = options.hasShelterKit !== undefined ? Boolean(options.hasShelterKit) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, canopyHeight, roofStyle, bayCount, hasShelterKit, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        metro_steel: {
            concrete: '#7A828E',
            coping: '#B8C0CC',
            tactile: '#F2C94C',
            steel: '#46505E',
            roof: '#B8C4D0',
            wood: '#9C6B3F',
            brass: '#D4A24C',
            glass: '#8FD3F4',
            signBg: '#1E3A5F',
            glow: '#FFF2CC'
        },
        heritage_victorian: {
            concrete: '#6D6862',
            coping: '#ABA08E',
            tactile: '#E2A83B',
            steel: '#2E4C3E',
            roof: '#525964',
            wood: '#7E512D',
            brass: '#D4A24C',
            glass: '#A7D8C9',
            signBg: '#274337',
            glow: '#FF9E2C'
        },
        cyber_transit: {
            concrete: '#2E333B',
            coping: '#4A5260',
            tactile: '#00E5FF',
            steel: '#242A34',
            roof: '#3A414A',
            wood: '#5A4A42',
            brass: '#6E7A8A',
            glass: '#4FD1FF',
            signBg: '#121826',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roofRise = roofStyle === 'arched' ? 0.64 : (roofStyle === 'gabled' ? 0.54 : 0.42);
    const L = strictLayout({
        snap: 6.0,
        platW: 4.2,
        copingW: 0.28,
        deckH: 0.52,
        plinthH: 0.40,
        slabH: 0.12,
        canopyW: 4.64,
        canopyY: 0.52 + canopyHeight,
        roofRise,
        canopyTopY: 0.52 + canopyHeight + roofRise + 0.16,
        colHalfW: 0.15,
        bayCount,
        hasShelterKit
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const matConcrete = makeMat('mat_plat_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matCoping = makeMat('mat_plat_coping', 'secondary_trim', {
        color: pal.coping,
        roughness: 0.80,
        metalness: 0.04,
        microKind: 'stone'
    });
    const matTactile = makeMat('mat_plat_tactile', 'primary_surface', {
        color: pal.tactile,
        roughness: 0.56,
        metalness: 0.04
    });
    const matSteel = makeMat('mat_canopy_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matRoof = makeMat('mat_canopy_roof', 'primary_surface', {
        color: pal.roof,
        roughness: 0.44,
        metalness: 0.34,
        hdrMetalness: 0.64,
        microKind: 'panel_lines'
    });
    const matWood = makeMat('mat_station_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'wood'
    });
    const matBrass = makeMat('mat_station_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_canopy_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_station_lamp_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_station_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.signBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.tactile;
        ctx2d.fillRect(0, 0, w, Math.round(h * 0.16));
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(Math.round(w * 0.04), Math.round(h * 0.26), Math.round(h * 0.58), Math.round(h * 0.58));
        ctx2d.fillStyle = pal.signBg;
        ctx2d.font = 'bold 76px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('1', Math.round(w * 0.04 + h * 0.29), Math.round(h * 0.56), Math.round(h * 0.50));
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('CENTRAL STATION', Math.round(w * 0.28), Math.round(h * 0.47), Math.round(w * 0.68));
        ctx2d.fillStyle = '#CFE3F5';
        ctx2d.font = '600 26px sans-serif';
        ctx2d.fillText('METRO LINE A  •  EXPRESS', Math.round(w * 0.28), Math.round(h * 0.74), Math.round(w * 0.68));
    }, {
        width: 512,
        height: 192,
        roughness: 0.34,
        metalness: 0.04,
        transparent: false,
        dayEmissive: '#FFFFFF',
        dayEmissiveIntensity: 0.08,
        nightEmissive: '#E8F6FF',
        nightEmissiveIntensity: 0.65
    });

    const matMapDecal = makeCanvasDecal('mat_transit_map_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.signBg;
        ctx2d.fillRect(0, 0, w, 54);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('METRO NETWORK MAP', 24, 28, w - 48);

        ctx2d.lineWidth = 10;
        ctx2d.lineCap = 'round';
        ctx2d.strokeStyle = '#2F6FD6';
        ctx2d.beginPath();
        ctx2d.moveTo(46, 120);
        ctx2d.lineTo(180, 120);
        ctx2d.lineTo(260, 195);
        ctx2d.lineTo(464, 195);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.beginPath();
        ctx2d.moveTo(64, 255);
        ctx2d.lineTo(210, 255);
        ctx2d.lineTo(285, 130);
        ctx2d.lineTo(448, 130);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#3B8C5A';
        ctx2d.beginPath();
        ctx2d.moveTo(155, 76);
        ctx2d.lineTo(155, 290);
        ctx2d.stroke();

        const stops = [
            [80, 120], [155, 120], [260, 195], [380, 195],
            [155, 255], [285, 130], [410, 130]
        ];
        for (const [sx, sy] of stops) {
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.beginPath();
            ctx2d.arc(sx, sy, 10, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.lineWidth = 4;
            ctx2d.strokeStyle = '#1E242D';
            ctx2d.stroke();
        }
    }, {
        width: 512,
        height: 320,
        roughness: 0.36,
        metalness: 0.04,
        transparent: false,
        dayEmissive: '#FFFFFF',
        dayEmissiveIntensity: 0.05,
        nightEmissive: '#FFF8E8',
        nightEmissiveIntensity: 0.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plat_concrete) matByName.mat_plat_concrete.color.set(p.concrete);
        if (matByName.mat_plat_coping) matByName.mat_plat_coping.color.set(p.coping);
        if (matByName.mat_plat_tactile) matByName.mat_plat_tactile.color.set(p.tactile);
        if (matByName.mat_canopy_steel) matByName.mat_canopy_steel.color.set(p.steel);
        if (matByName.mat_canopy_roof) matByName.mat_canopy_roof.color.set(p.roof);
        if (matByName.mat_station_wood) matByName.mat_station_wood.color.set(p.wood);
        if (matByName.mat_station_brass) matByName.mat_station_brass.color.set(p.brass);
        if (matByName.mat_canopy_glass) matByName.mat_canopy_glass.color.set(p.glass);
        if (matByName.mat_station_lamp_glow) {
            matByName.mat_station_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_station_lamp_glow, g, 0.25);
            setNightEmissive(matByName.mat_station_lamp_glow, g, 1.50);
        }
    });

    // 1. Platform Sub-Base Plinth, Deck Slab, Granite Coping & Tactile Safety Strips
    const plinth = markNamedPart(makeMesh(
        'platform_base_plinth',
        makeRoundedBox(L.platW - 0.28, L.plinthH, L.snap, 0.02, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matSteel
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const innerDeckW = L.platW - L.copingW * 2;
    const deckSlab = markNamedPart(makeMesh(
        'platform_deck_slab',
        makeRoundedBox(innerDeckW, L.slabH, L.snap, 0.015, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matConcrete
    ));
    deckSlab.position.set(0, L.plinthH + L.slabH * 0.5, 0);
    animGroup.add(deckSlab);

    const copingGeo = makeRoundedBox(L.copingW, L.slabH + 0.014, L.snap, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    const tactileGeo = makeRoundedBox(0.24, 0.018, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const studGeo = makeRoundedBox(0.055, 0.012, 0.22, 0.003, 1, 2.5);
    const drainGeo = makeRecessedPanel(0.28, 0.04, 0.44, 0.036, 0.028, 0.005, { upAxis: '+y' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const coping = markNamedPart(makeMesh(`platform_coping_${tag}`, copingGeo, matCoping));
        coping.position.set(sgn * (innerDeckW * 0.5 + L.copingW * 0.5), L.plinthH + (L.slabH + 0.014) * 0.5, 0);
        animGroup.add(coping);

        const tacX = sgn * (innerDeckW * 0.5 - 0.22);
        const tactile = markNamedPart(makeMesh(`platform_tactile_strip_${tag}`, tactileGeo, matTactile));
        tactile.position.set(tacX, L.deckH + 0.009, 0);
        animGroup.add(tactile);

        for (let s = 0; s < 8; s++) {
            const sz = -2.625 + s * 0.75;
            const stud = makeMesh(`tactile_rib_${tag}_${s + 1}`, studGeo, matTactile);
            stud.position.set(tacX, L.deckH + 0.021, sz);
            animGroup.add(stud);
        }

        const drain = markNamedPart(makeMesh(`platform_drain_${tag}`, drainGeo, matSteel));
        drain.position.set(sgn * 0.88, L.deckH - 0.014, sgn * 1.45);
        animGroup.add(drain);
    }
    copingGeo.dispose();
    tactileGeo.dispose();
    studGeo.dispose();
    drainGeo.dispose();

    // 2. Central Support Columns, Stepped Pedestal Boots, Decorative Collars & Knee Braces
    const colZList = bayCount === 2 ? [-1.55, 1.55] : [-2.05, 0.0, 2.05];
    const colH = L.canopyY - L.deckH + 0.08;
    const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.28, 0.42, 0.025, 1, 2.4));
    const colShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26, colH, 0.26, 0.028, 1, 2.4));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.09, 0.32, 0.016, 1, 2.4));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44, 0.14, 0.36, 0.018, 1, 2.4));

    const rBrace = 0.048;
    const braceSpanX = 1.48;
    const braceTopY = roofStyle === 'butterfly'
        ? L.canopyY + 0.28
        : (roofStyle === 'arched' ? L.canopyY + 0.22 : L.canopyY + 0.08);

    for (let i = 0; i < colZList.length; i++) {
        const cz = colZList[i];
        const boot = markNamedPart(makeMesh(`canopy_col_boot_${i + 1}`, bootGeo, matCoping));
        boot.position.set(0, L.deckH + 0.12, cz);
        animGroup.add(boot);

        const shaft = markNamedPart(makeMesh(`canopy_col_shaft_${i + 1}`, colShaftGeo, matSteel));
        shaft.position.set(0, L.deckH + colH * 0.5 - 0.02, cz);
        animGroup.add(shaft);

        const lowerCollar = makeMesh(`canopy_col_collar_lo_${i + 1}`, collarGeo, matBrass);
        lowerCollar.position.set(0, L.deckH + 0.30, cz);
        animGroup.add(lowerCollar);

        const upperCollar = makeMesh(`canopy_col_collar_hi_${i + 1}`, collarGeo, matBrass);
        upperCollar.position.set(0, L.canopyY - 0.56, cz);
        animGroup.add(upperCollar);

        const capital = makeMesh(`canopy_col_cap_${i + 1}`, capGeo, matSteel);
        capital.position.set(0, L.canopyY - 0.05, cz);
        animGroup.add(capital);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `canopy_knee_brace_${i + 1}_${side}`,
                [sgn * 0.08, L.canopyY - 0.58, cz],
                [sgn * braceSpanX, braceTopY, cz],
                rBrace,
                matSteel,
                { embed: 0.03, radialSeg: lodSeg(8, 6), parent: animGroup }
            );
            makeStrutBetween(
                `canopy_tie_strut_${i + 1}_${side}`,
                [sgn * 0.10, L.canopyY - 0.08, cz],
                [sgn * (braceSpanX * 0.58), L.canopyY + 0.02, cz],
                0.032,
                matBrass,
                { embed: 0.025, radialSeg: lodSeg(6, 6), parent: animGroup }
            );
        }
    }
    bootGeo.dispose();
    colShaftGeo.dispose();
    collarGeo.dispose();
    capGeo.dispose();

    // Central Longitudinal Spine Girder (Flush 6.0m Z-Mating)
    const spineGirder = markNamedPart(makeMesh(
        'canopy_spine_girder',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.22, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
        matSteel
    ));
    spineGirder.position.set(0, L.canopyY + 0.02, 0);
    animGroup.add(spineGirder);

    // 3. Canopy Roof Geometry (3 Distinct Architectural Silhouettes: butterfly | arched | gabled)
    const seamZList = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5];
    const wingW = L.canopyW * 0.5 - 0.26;
    const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.20, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const skylightFrameGeo = makeRoundedBox(0.08, 0.12, L.snap, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });

    if (roofStyle === 'butterfly') {
        const tiltRad = 0.18;
        const wingGeo = makeRoundedBox(wingW, 0.11, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
        const soffitGeo = makeRoundedBox(wingW - 0.10, 0.04, L.snap - 0.02, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
        const seamGeo = makeRoundedBox(wingW - 0.08, 0.035, 0.055, 0.005, 1, 2.5);
        const wingCenterX = 0.24 + wingW * 0.5 * Math.cos(tiltRad);
        const wingCenterY = L.canopyY + 0.14 + wingW * 0.5 * Math.sin(tiltRad);
        const outerX = 0.24 + wingW * Math.cos(tiltRad);
        const outerY = L.canopyY + 0.14 + wingW * Math.sin(tiltRad);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wing = markNamedPart(makeMesh(`canopy_butterfly_wing_${tag}`, wingGeo, matRoof));
            wing.position.set(sgn * wingCenterX, wingCenterY, 0);
            wing.rotation.z = sgn * tiltRad;
            animGroup.add(wing);

            const soffit = makeMesh(`canopy_soffit_${tag}`, soffitGeo, matWood);
            soffit.position.set(sgn * wingCenterX, wingCenterY - 0.072, 0);
            soffit.rotation.z = sgn * tiltRad;
            animGroup.add(soffit);

            const fascia = markNamedPart(makeMesh(`canopy_fascia_${tag}`, fasciaGeo, matSteel));
            fascia.position.set(sgn * (outerX + 0.03), outerY - 0.02, 0);
            animGroup.add(fascia);

            for (let r = 0; r < seamZList.length; r++) {
                const rib = makeMesh(`roof_seam_${tag}_${r + 1}`, seamGeo, matSteel);
                rib.position.set(sgn * wingCenterX, wingCenterY + 0.068, seamZList[r]);
                rib.rotation.z = sgn * tiltRad;
                animGroup.add(rib);
            }
        }
        wingGeo.dispose();
        soffitGeo.dispose();
        seamGeo.dispose();

        // Central Skylight Spine & Box Gutter
        const gutter = markNamedPart(makeMesh(
            'canopy_center_gutter',
            makeRecessedPanel(0.56, 0.14, L.snap, 0.07, 0.09, 0.008, { upAxis: '+y' }),
            matSteel
        ));
        gutter.position.set(0, L.canopyY + 0.18, 0);
        animGroup.add(gutter);

        const skyGlass = markNamedPart(makeMesh(
            'canopy_skylight_glass',
            makeRoundedBox(0.46, 0.035, L.snap, 0.005, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
            matGlass,
            false
        ));
        skyGlass.position.set(0, L.canopyY + 0.30, 0);
        animGroup.add(skyGlass);

        for (const sgn of [-1, 1]) {
            const curb = makeMesh(`skylight_curb_${sgn > 0 ? 'l' : 'r'}`, skylightFrameGeo, matBrass);
            curb.position.set(sgn * 0.25, L.canopyY + 0.28, 0);
            animGroup.add(curb);
        }
    } else if (roofStyle === 'arched') {
        const archHalfW = L.canopyW * 0.5;
        const archPts = [];
        const archSegs = 12;
        for (let i = 0; i <= archSegs; i++) {
            const t = i / archSegs;
            const ang = Math.PI * (1 - t);
            archPts.push([Math.cos(ang) * archHalfW, Math.sin(ang) * L.roofRise + 0.12]);
        }
        for (let i = archSegs; i >= 0; i--) {
            const t = i / archSegs;
            const ang = Math.PI * (1 - t);
            archPts.push([Math.cos(ang) * (archHalfW - 0.16), Math.sin(ang) * (L.roofRise - 0.12)]);
        }
        const archRibGeo = makeBeveledExtrude(archPts, 0.12, 0.012, { axis: 'z', bevelSegments: 1 });
        for (let i = 0; i < colZList.length; i++) {
            const rib = markNamedPart(makeMesh(`canopy_arch_rib_${i + 1}`, archRibGeo, matSteel));
            rib.position.set(0, L.canopyY + 0.02, colZList[i]);
            animGroup.add(rib);
        }
        archRibGeo.dispose();

        // Segmented Barrel Vault Roof Panels (Flush 6.0m Z-Mating)
        const vaultSegs = 6;
        for (let v = 0; v < vaultSegs; v++) {
            const t0 = v / vaultSegs;
            const t1 = (v + 1) / vaultSegs;
            const a0 = Math.PI * (1 - t0);
            const a1 = Math.PI * (1 - t1);
            const x0 = Math.cos(a0) * archHalfW;
            const y0 = Math.sin(a0) * L.roofRise + 0.09;
            const x1 = Math.cos(a1) * archHalfW;
            const y1 = Math.sin(a1) * L.roofRise + 0.09;
            const segLen = Math.hypot(x1 - x0, y1 - y0) + 0.04;
            const midX = (x0 + x1) * 0.5;
            const midY = (y0 + y1) * 0.5;
            const segRotZ = Math.atan2(y1 - y0, x1 - x0);
            const isCenterGlass = v === 2 || v === 3;
            const panel = markNamedPart(makeMesh(
                `canopy_vault_panel_${v + 1}`,
                makeRoundedBox(segLen, isCenterGlass ? 0.045 : 0.085, L.snap, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
                isCenterGlass ? matGlass : matRoof,
                !isCenterGlass
            ));
            panel.position.set(midX, L.canopyY + midY, 0);
            panel.rotation.z = segRotZ;
            animGroup.add(panel);
        }

        for (const sgn of [-1, 1]) {
            const fascia = markNamedPart(makeMesh(`canopy_fascia_${sgn > 0 ? 'l' : 'r'}`, fasciaGeo, matSteel));
            fascia.position.set(sgn * (archHalfW + 0.02), L.canopyY + 0.06, 0);
            animGroup.add(fascia);
        }

        const crownBar = markNamedPart(makeMesh(
            'canopy_vault_crown_bar',
            makeRoundedBox(0.16, 0.10, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
            matBrass
        ));
        crownBar.position.set(0, L.canopyY + L.roofRise + 0.13, 0);
        animGroup.add(crownBar);
    } else {
        // Gabled Pitched Railway Canopy
        const pitchRad = 0.22;
        const slopeW = L.canopyW * 0.5 + 0.06;
        const slopeGeo = makeRoundedBox(slopeW, 0.11, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
        const soffitGeo = makeRoundedBox(slopeW - 0.12, 0.04, L.snap - 0.02, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
        const seamGeo = makeRoundedBox(slopeW - 0.10, 0.036, 0.055, 0.005, 1, 2.5);
        const ridgeY = L.canopyY + L.roofRise + 0.08;
        const midX = slopeW * 0.5 * Math.cos(pitchRad);
        const midY = ridgeY - slopeW * 0.5 * Math.sin(pitchRad);
        const eaveX = slopeW * Math.cos(pitchRad);
        const eaveY = ridgeY - slopeW * Math.sin(pitchRad);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wing = markNamedPart(makeMesh(`canopy_gable_wing_${tag}`, slopeGeo, matRoof));
            wing.position.set(sgn * midX, midY, 0);
            wing.rotation.z = -sgn * pitchRad;
            animGroup.add(wing);

            const soffit = makeMesh(`canopy_soffit_${tag}`, soffitGeo, matWood);
            soffit.position.set(sgn * midX, midY - 0.072, 0);
            soffit.rotation.z = -sgn * pitchRad;
            animGroup.add(soffit);

            const fascia = markNamedPart(makeMesh(`canopy_fascia_${tag}`, fasciaGeo, matSteel));
            fascia.position.set(sgn * (eaveX + 0.02), eaveY - 0.04, 0);
            animGroup.add(fascia);

            for (let r = 0; r < seamZList.length; r++) {
                const rib = makeMesh(`roof_seam_${tag}_${r + 1}`, seamGeo, matSteel);
                rib.position.set(sgn * midX, midY + 0.068, seamZList[r]);
                rib.rotation.z = -sgn * pitchRad;
                animGroup.add(rib);
            }
        }
        slopeGeo.dispose();
        soffitGeo.dispose();
        seamGeo.dispose();

        const ridgeCap = markNamedPart(makeMesh(
            'canopy_ridge_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.14, L.snap, 0.018, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
            matBrass
        ));
        ridgeCap.position.set(0, ridgeY + 0.06, 0);
        animGroup.add(ridgeCap);
    }
    fasciaGeo.dispose();
    skylightFrameGeo.dispose();

    // 4. Suspended Pendant Station Lamps (Watertight Lathe Shade + Glowing Diffuser)
    const lampZList = bayCount === 2 ? [-1.55, 1.55] : [-1.85, 0.0, 1.85];
    const lampAnchorY = roofStyle === 'butterfly' ? L.canopyY + 0.24 : L.canopyY + 0.12;
    const lampDropY = L.canopyY - 0.34;
    const shadeGeo = makeLatheProfile([
        [0.0, 0.12],
        [0.045, 0.12],
        [0.08, 0.08],
        [0.18, 0.01],
        [0.19, -0.01],
        [0.14, -0.01],
        [0.0, 0.06]
    ], lodSeg(12, 8));
    const bulbGeo = makeLatheProfile([
        [0.0, 0.03],
        [0.11, 0.02],
        [0.10, -0.04],
        [0.05, -0.085],
        [0.0, -0.095]
    ], lodSeg(10, 8));

    for (let i = 0; i < lampZList.length; i++) {
        const lz = lampZList[i];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * 1.18;
            makeStrutBetween(
                `lamp_rod_${i + 1}_${tag}`,
                [lx, lampAnchorY, lz],
                [lx, lampDropY + 0.10, lz],
                0.018,
                matSteel,
                { embed: 0.025, radialSeg: 6, parent: animGroup }
            );
            const shade = markNamedPart(makeMesh(`lamp_shade_${i + 1}_${tag}`, shadeGeo, matSteel));
            shade.position.set(lx, lampDropY, lz);
            animGroup.add(shade);

            const bulb = makeMesh(`lamp_diffuser_${i + 1}_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(lx, lampDropY - 0.015, lz);
            animGroup.add(bulb);
        }
    }
    shadeGeo.dispose();
    bulbGeo.dispose();

    // 5. Overhead Hanging Station Nameplate (Dual-Sided 512px Decal for Front & Back 3/4 Polish)
    const signZ = bayCount === 2 ? 0.0 : 1.02;
    const signY = L.canopyY - 0.56;
    const signBox = markNamedPart(makeMesh(
        'station_overhead_sign',
        bakeConvexEdgeHighlight(makeRoundedBox(1.56, 0.42, 0.14, 0.018, 1, 2.5)),
        matSteel
    ));
    signBox.position.set(0, signY, signZ);
    animGroup.add(signBox);

    const signGlowTrim = makeMesh(
        'station_sign_glow_bar',
        makeRoundedBox(1.48, 0.032, 0.155, 0.006, 1, 2.5),
        matGlow,
        false
    );
    signGlowTrim.position.set(0, signY + 0.215, signZ);
    animGroup.add(signGlowTrim);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `sign_hanger_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.56, L.canopyY, signZ],
            [sgn * 0.56, signY + 0.18, signZ],
            0.02,
            matBrass,
            { embed: 0.025, radialSeg: 6, parent: animGroup }
        );
    }

    mountSurfaceDecal('station_sign_decal_front', signBox, matSignDecal, [1.44, 0.34], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });
    mountSurfaceDecal('station_sign_decal_back', signBox, matSignDecal, [1.44, 0.34], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 6. Optional Commuter Shelter Kit (Glass Windbreak, Transit Map Board, Timber Bench & Asymmetric Bin)
    if (hasShelterKit) {
        const kitZ = bayCount === 2 ? 0.0 : -1.02;
        const screenH = 1.92;
        const screenLen = 1.66;

        const screenBase = markNamedPart(makeMesh(
            'shelter_screen_base',
            makeRoundedBox(0.14, 0.16, screenLen, 0.014, 1, 2.5),
            matSteel
        ));
        screenBase.position.set(0, L.deckH + 0.07, kitZ);
        animGroup.add(screenBase);

        const screenTopBar = makeMesh(
            'shelter_screen_top_bar',
            makeRoundedBox(0.12, 0.09, screenLen, 0.012, 1, 2.5),
            matSteel
        );
        screenTopBar.position.set(0, L.deckH + screenH, kitZ);
        animGroup.add(screenTopBar);

        const postGeo = makeRoundedBox(0.10, screenH, 0.10, 0.012, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const sp = makeMesh(`shelter_post_${sgn > 0 ? 'f' : 'b'}`, postGeo, matSteel);
            sp.position.set(0, L.deckH + screenH * 0.5, kitZ + sgn * (screenLen * 0.5 - 0.05));
            animGroup.add(sp);
        }
        postGeo.dispose();

        const screenGlass = markNamedPart(makeMesh(
            'shelter_windbreak_glass',
            makeRoundedBox(0.036, screenH - 0.22, screenLen - 0.18, 0.005, 1, 2.4),
            matGlass,
            false
        ));
        screenGlass.position.set(0, L.deckH + screenH * 0.5 + 0.03, kitZ);
        animGroup.add(screenGlass);

        // Transit Map Display Cabinet Mounted on Windbreak Center
        const mapBox = markNamedPart(makeMesh(
            'shelter_map_cabinet',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.88, 1.18, 0.016, 1, 2.5)),
            matSteel
        ));
        mapBox.position.set(0, L.deckH + 1.24, kitZ);
        animGroup.add(mapBox);

        mountSurfaceDecal('shelter_map_decal_l', mapBox, matMapDecal, [1.04, 0.72], {
            face: '+x',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
        mountSurfaceDecal('shelter_map_decal_r', mapBox, matMapDecal, [1.04, 0.72], {
            face: '-x',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        // Commuter Timber Bench (+X Side of Windbreak)
        const benchX = 0.44;
        const benchLen = 1.44;
        const seatY = L.deckH + 0.46;
        const legGeo = makeRoundedBox(0.40, 0.44, 0.08, 0.012, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const leg = makeMesh(`bench_leg_${sgn > 0 ? 'f' : 'b'}`, legGeo, matSteel);
            leg.position.set(benchX, L.deckH + 0.21, kitZ + sgn * (benchLen * 0.38));
            animGroup.add(leg);
        }
        legGeo.dispose();

        const slatGeo = makeRoundedBox(0.13, 0.055, benchLen, 0.010, 1, 2.4);
        for (let s = 0; s < 3; s++) {
            const slat = makeMesh(`bench_slat_${s + 1}`, slatGeo, matWood);
            slat.position.set(benchX - 0.14 + s * 0.145, seatY, kitZ);
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const armGeo = makeRoundedBox(0.36, 0.16, 0.055, 0.010, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const arm = makeMesh(`bench_armrest_${sgn > 0 ? 'f' : 'b'}`, armGeo, matBrass);
            arm.position.set(benchX, seatY + 0.09, kitZ + sgn * (benchLen * 0.46));
            animGroup.add(arm);
        }
        armGeo.dispose();

        // Asymmetric Hero Accent: Chunky Station Waste Bin (-X Side of Windbreak)
        const binBody = markNamedPart(makeMesh(
            'station_waste_bin',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.74, 0.42, 0.04, 1, 2.4)),
            matSteel
        ));
        binBody.position.set(-0.46, L.deckH + 0.36, kitZ - 0.34);
        animGroup.add(binBody);

        const binCap = makeMesh(
            'station_waste_bin_cap',
            makeRecessedPanel(0.46, 0.14, 0.46, 0.06, 0.07, 0.012, { upAxis: '+y' }),
            matBrass
        );
        binCap.position.set(-0.46, L.deckH + 0.77, kitZ - 0.34);
        animGroup.add(binCap);
    }

    // 7. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('roof_mount', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_platform_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0],
        halfExtents: [L.platW * 0.5, L.deckH * 0.5, L.snap * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_canopy_spine',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH + (L.canopyY - L.deckH) * 0.5, 0],
        halfExtents: [hasShelterKit ? 0.68 : 0.24, (L.canopyY - L.deckH) * 0.5, 2.25],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_canopy_roof',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.canopyY + L.roofRise * 0.5 + 0.08, 0],
        halfExtents: [L.canopyW * 0.5, L.roofRise * 0.5 + 0.12, L.snap * 0.5],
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