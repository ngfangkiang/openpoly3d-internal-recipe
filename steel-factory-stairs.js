// Asset: steel_factory_stairs | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.000m industrial steel staircase with cranked C-stringers, anti-slip treads, upper landing,
// configurable safety railings, under-landing X-braced utility frame, hazard stencils, and night safety LEDs.

export const meta = {
    id: 'steel_factory_stairs',
    name: 'Steel Factory Stairs',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'industrial_catwalk'],
    sceneTags: ['factory', 'stairs', 'industrial', 'steel', 'warehouse', 'modular', 'catwalk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'foundry_charcoal', 'safety_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stairHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 10, min: 8, max: 12, step: 1 },
        railingStyle: { type: 'select', group: 'structure', default: 'kickplate_cage', options: ['kickplate_cage', 'dual_tubular', 'open_left'] },
        hasUnderFrame: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Caged Factory Stairs',
            values: { colorway: 'galvanized_steel', accentColor: '', stairHeight: 2.6, stepCount: 10, railingStyle: 'kickplate_cage', hasUnderFrame: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Open Frame',
            values: { colorway: 'galvanized_steel', accentColor: '', stairHeight: 2.2, stepCount: 8, railingStyle: 'dual_tubular', hasUnderFrame: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Heavy Mezzanine',
            values: { colorway: 'foundry_charcoal', accentColor: '#FF8C1A', stairHeight: 3.0, stepCount: 12, railingStyle: 'kickplate_cage', hasUnderFrame: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Safety LEDs',
            values: { colorway: 'foundry_charcoal', accentColor: '#FF9E2C', stairHeight: 2.6, stepCount: 10, railingStyle: 'dual_tubular', hasUnderFrame: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cobalt Modular Half-Rail',
            values: { colorway: 'safety_cobalt', accentColor: '#00E5FF', stairHeight: 2.8, stepCount: 11, railingStyle: 'open_left', hasUnderFrame: true, nightMode: false }
        }
    },
    relatedAssets: ['industrial_catwalk_bridge', 'heavy_pallet_rack', 'factory_safety_gate', 'steel_mezzanine_platform'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'foundry_charcoal', 'safety_cobalt'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stairHeight = clamp(options.stairHeight, 2.2, 3.0, 2.6);
    const stepCount = clampInt(options.stepCount, 8, 12, 10);
    const railingStyle = pick(options.railingStyle, ['kickplate_cage', 'dual_tubular', 'open_left'], 'kickplate_cage');
    const hasUnderFrame = options.hasUnderFrame !== undefined ? Boolean(options.hasUnderFrame) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stairHeight, stepCount, railingStyle, hasUnderFrame, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_steel: { steel: '#9AA6B4', tread: '#4E5763', rail: '#E6A817', iron: '#343B44', concrete: '#7D828A', glow: '#FF9E2C' },
        foundry_charcoal: { steel: '#5B636E', tread: '#39404A', rail: '#D97B1E', iron: '#2B3038', concrete: '#6E7278', glow: '#FF9E2C' },
        safety_cobalt: { steel: '#7D92AB', tread: '#424E5E', rail: '#2F6FD6', iron: '#2D3642', concrete: '#788088', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const runDepth = 2.04;
    const landDepth = 0.86;
    const totalD = runDepth + landDepth;
    const zFront = totalD * 0.5;
    const zLandFront = zFront - runDepth;
    const zRear = -totalD * 0.5;
    const pitchRad = Math.atan2(stairHeight, runDepth);
    const railH = 0.96;

    const L = strictLayout({
        width: 2.0,
        halfW: 1.0,
        stairH: stairHeight,
        totalH: stairHeight + railH,
        stepCount,
        runDepth,
        landDepth,
        totalD,
        zFront,
        zLandFront,
        zRear,
        pitchRad,
        railH,
        stringerThick: 0.084,
        stringerX: 0.946,
        innerW: 1.808,
        landBeamH: 0.18,
        treadThick: 0.044,
        nosingH: 0.012,
        rPost: 0.026,
        rRail: 0.020,
        rBrace: 0.018,
        rConduit: 0.015,
        rBeacon: 0.042,
        hasKickplate: railingStyle === 'kickplate_cage',
        hasLeftRail: railingStyle !== 'open_left',
        hasUnderFrame
    });

    const matSteel = makeMat('mat_stair_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.totalH]
    });
    const matTread = makeMat('mat_stair_tread', 'secondary_trim', {
        color: pal.tread, roughness: 0.58, metalness: 0.44, hdrMetalness: 0.72,
        microTexture: true, microKind: 'knurled_grip', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.totalH]
    });
    const matRail = makeMat('mat_stair_rail', 'secondary_trim', {
        color: pal.rail, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.26,
        weathering: 'subtle', aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_stair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.totalH]
    });
    const matConcrete = makeMat('mat_stair_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, 0.24]
    });
    const matGlass = makeMat('mat_stair_beacon_glass', 'glass_clear', {
        color: '#DCEEFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.48, depthWrite: false
    });
    const matEmissive = makeMat('mat_stair_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecalHazard = makeCanvasDecal('mat_decal_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#E6A817';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + stripeW, h);
            ctx.lineTo(x + stripeW + h * 0.72, 0);
            ctx.lineTo(x + h * 0.72, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(24, 28, 34, 0.92)';
        ctx.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
        ctx.strokeStyle = '#F2C14E';
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.24 + 2, h * 0.18 + 2, w * 0.52 - 4, h * 0.64 - 4);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION · WATCH STEP', w * 0.5, h * 0.52, w * 0.46);
    }, { width: 512, height: 128, roughness: 0.48, metalness: 0.08 });

    const matDecalLoad = makeCanvasDecal('mat_decal_load', (ctx, w, h) => {
        ctx.fillStyle = '#242A33';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E6A817';
        ctx.fillRect(10, 10, w - 20, 46);
        ctx.strokeStyle = '#9AA6B4';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#14181F';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR B-04', w * 0.5, 34, w - 36);
        ctx.fillStyle = '#EEF4FA';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MAX 500 KG', w * 0.5, 118, w - 36);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('OSHA STEEL DECK', w * 0.5, 174, w - 36);
        ctx.fillStyle = '#E6A817';
        ctx.fillRect(28, 208, w - 56, 16);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stair_steel) matByName.mat_stair_steel.color.set(p.steel);
        if (matByName.mat_stair_tread) matByName.mat_stair_tread.color.set(p.tread);
        if (matByName.mat_stair_rail) matByName.mat_stair_rail.color.set(p.rail);
        if (matByName.mat_stair_iron) matByName.mat_stair_iron.color.set(p.iron);
        if (matByName.mat_stair_concrete) matByName.mat_stair_concrete.color.set(p.concrete);
        if (matByName.mat_stair_emissive) {
            matByName.mat_stair_emissive.color.set(g);
            setDayEmissive(matByName.mat_stair_emissive, g, 0.18);
            setNightEmissive(matByName.mat_stair_emissive, g, 1.55);
        }
    });

    // 1. Grounded Front Anchor Sill & Rear Concrete Plinths (exact 2.000m flat-X mating lock)
    const frontSill = markNamedPart(makeMesh(
        'stair_front_sill',
        makeRoundedBox(L.width, 0.056, 0.18, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    frontSill.position.set(0, 0.028, L.zFront - 0.09);
    animGroup.add(frontSill);

    const rearPlinthGeo = makeRoundedBox(0.24, 0.088, 0.24, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plinth = markNamedPart(makeMesh(`rear_column_plinth_${tag}`, rearPlinthGeo, matConcrete));
        plinth.position.set(sgn * (L.halfW - 0.12), 0.044, L.zRear + 0.12);
        animGroup.add(plinth);
    }
    rearPlinthGeo.dispose();

    // 2. Cranked Steel C-Channel Stringers (axis: 'x' maps 2D (z, y) -> 3D (-x, y, z))
    const stringerProfile = [
        [L.zFront - 0.02, 0.04],
        [L.zFront - 0.02, 0.24],
        [L.zLandFront + 0.02, L.stairH - 0.012],
        [L.zRear + 0.02, L.stairH - 0.012],
        [L.zRear + 0.02, L.stairH - L.landBeamH],
        [L.zLandFront + 0.08, L.stairH - L.landBeamH],
        [L.zFront - 0.22, 0.04]
    ];
    const stringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stringerProfile, L.stringerThick, 0.008, {
        axis: 'x', cornerRadius: 0.010, bevelSegments: 2
    }));
    const matingFlangeGeo = makeRoundedBox(0.016, L.landBeamH - 0.012, L.landDepth - 0.04, 0.004, {
        segments: 1, smoothness: 2.4, flatAxes: ['x']
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringer = markNamedPart(makeMesh(`stair_stringer_${tag}`, stringerGeo, matSteel));
        stringer.position.set(sgn * L.stringerX, 0, 0);
        animGroup.add(stringer);

        const matingFlange = makeMesh(`landing_mating_flange_${tag}`, matingFlangeGeo, matIron);
        matingFlange.position.set(sgn * (L.halfW - 0.008), L.stairH - L.landBeamH * 0.5 - 0.006, (L.zLandFront + L.zRear) * 0.5);
        animGroup.add(matingFlange);

        const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.024, 6);
        boltGeo.rotateZ(Math.PI * 0.5);
        for (const [bi, bz] of [[1, L.zLandFront - 0.14], [2, L.zRear + 0.16]]) {
            const bolt = makeMesh(`stringer_bolt_${tag}_${bi}`, boltGeo, matIron);
            bolt.position.set(sgn * (L.stringerX - L.stringerThick * 0.5 - 0.006), L.stairH - L.landBeamH * 0.5, bz);
            animGroup.add(bolt);
        }
        boltGeo.dispose();
    }
    stringerGeo.dispose();
    matingFlangeGeo.dispose();

    // 3. Anti-Slip Steel Treads, Hazard Nosing Bars & Night Safety LED Strips
    const riseStep = L.stairH / (L.stepCount + 1);
    const runStep = L.runDepth / L.stepCount;
    const treadDepth = Math.min(0.28, runStep * 1.12);
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.028, L.treadThick, treadDepth, 0.008, 2, 2.5));
    const nosingGeo = makeRoundedBox(L.innerW - 0.032, L.nosingH, 0.026, 0.004, 1, 2.4);
    const ledGeo = makeRoundedBox(L.innerW - 0.16, 0.010, 0.014, 0.003, 1, 2.2);
    const ribGeo = makeRoundedBox(L.innerW - 0.08, 0.022, 0.028, 0.005, 1, 2.4);

    for (let i = 0; i < L.stepCount; i++) {
        const ty = riseStep * (i + 1);
        const tz = L.zFront - runStep * (i + 0.52);

        const tread = makeMesh(`stair_tread_${i + 1}`, treadGeo, matTread);
        tread.position.set(0, ty - L.treadThick * 0.5, tz);
        animGroup.add(tread);

        const nosing = makeMesh(`stair_nosing_${i + 1}`, nosingGeo, matRail);
        nosing.position.set(0, ty + L.nosingH * 0.5 - 0.003, tz + treadDepth * 0.5 - 0.004);
        animGroup.add(nosing);

        const rib = makeMesh(`stair_rib_${i + 1}`, ribGeo, matIron);
        rib.position.set(0, ty - L.treadThick - 0.008, tz - 0.02);
        animGroup.add(rib);

        const led = makeMesh(`stair_led_${i + 1}`, ledGeo, matEmissive, false);
        led.position.set(0, ty - L.treadThick - 0.004, tz + treadDepth * 0.5 - 0.018);
        animGroup.add(led);
    }
    treadGeo.dispose();
    nosingGeo.dispose();
    ledGeo.dispose();
    ribGeo.dispose();

    // 4. Upper Landing Deck Slab, Cross-Beams, Rear Support Columns & Hazard Decal
    const landCenterZ = (L.zLandFront + L.zRear) * 0.5;
    const landDeck = markNamedPart(makeMesh(
        'landing_deck_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.024, 0.056, L.landDepth - 0.036, 0.010, 2, 2.5)),
        matTread
    ));
    landDeck.position.set(0, L.stairH - 0.028, landCenterZ);
    animGroup.add(landDeck);

    const landFrontBeam = markNamedPart(makeMesh(
        'landing_front_beam',
        makeRoundedBox(L.innerW + 0.02, L.landBeamH - 0.02, 0.082, 0.008, 1, 2.5),
        matSteel
    ));
    landFrontBeam.position.set(0, L.stairH - L.landBeamH * 0.5 - 0.016, L.zLandFront + 0.044);
    animGroup.add(landFrontBeam);

    const landRearBeam = markNamedPart(makeMesh(
        'landing_rear_beam',
        makeRoundedBox(L.width, L.landBeamH - 0.016, 0.092, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matSteel
    ));
    landRearBeam.position.set(0, L.stairH - L.landBeamH * 0.5 - 0.014, L.zRear + 0.048);
    animGroup.add(landRearBeam);

    mountSurfaceDecal('decal_landing_hazard', landFrontBeam, matDecalHazard, [1.24, 0.11], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const colH = L.stairH - L.landBeamH - 0.05;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, colH, 0.11, 0.012, 2, 2.5));
    const gussetGeo = makeRoundedBox(0.16, 0.048, 0.16, 0.008, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const col = markNamedPart(makeMesh(`rear_support_column_${tag}`, colGeo, matSteel));
        col.position.set(sgn * 0.88, 0.07 + colH * 0.5, L.zRear + 0.12);
        animGroup.add(col);

        const baseGusset = makeMesh(`column_base_gusset_${tag}`, gussetGeo, matIron);
        baseGusset.position.set(sgn * 0.88, 0.102, L.zRear + 0.12);
        animGroup.add(baseGusset);

        const topGusset = makeMesh(`column_top_gusset_${tag}`, gussetGeo, matIron);
        topGusset.position.set(sgn * 0.88, L.stairH - L.landBeamH - 0.008, L.zRear + 0.12);
        animGroup.add(topGusset);
    }
    colGeo.dispose();
    gussetGeo.dispose();

    // 5. Modular Safety Railings (kickplate_cage | dual_tubular | open_left)
    const railSides = L.hasLeftRail ? [-1, 1] : [-1];
    const postFootGeo = makeRoundedBox(0.072, 0.042, 0.072, 0.008, 1, 2.4);
    const beaconBaseGeo = makeRoundedBox(0.076, 0.052, 0.076, 0.010, 1, 2.4);
    const beaconCoreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.56, L.rBeacon * 0.62, 0.068, 10);
    const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 8);

    for (const sgn of railSides) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.stringerX;

        const postAnchors = [
            { id: 'bot', y: 0.21, z: L.zFront - 0.08 },
            { id: 'mid', y: 0.21 + (L.stairH - 0.22) * 0.5, z: (L.zFront - 0.08 + L.zLandFront + 0.04) * 0.5 },
            { id: 'top', y: L.stairH - 0.01, z: L.zLandFront + 0.04 },
            { id: 'rear', y: L.stairH - 0.01, z: L.zRear + 0.08 }
        ];

        for (const p of postAnchors) {
            const pMesh = makeStrutBetween(`rail_post_${tag}_${p.id}`, [rx, p.y - 0.02, p.z], [rx, p.y + L.railH, p.z], L.rPost, matRail, { embed: 0.015, radialSeg: 10, parent: animGroup });
            markNamedPart(pMesh);

            const foot = makeMesh(`rail_post_foot_${tag}_${p.id}`, postFootGeo, matIron);
            foot.position.set(rx, p.y + 0.012, p.z);
            animGroup.add(foot);
        }

        // Sloped top & mid handrails
        makeStrutBetween(`rail_slope_top_${tag}`, [rx, postAnchors[0].y + L.railH, postAnchors[0].z], [rx, postAnchors[2].y + L.railH, postAnchors[2].z], L.rRail, matRail, { embed: 0.022, radialSeg: 10, parent: animGroup });
        makeStrutBetween(`rail_slope_mid_${tag}`, [rx, postAnchors[0].y + L.railH * 0.52, postAnchors[0].z], [rx, postAnchors[2].y + L.railH * 0.52, postAnchors[2].z], L.rRail * 0.85, matRail, { embed: 0.020, radialSeg: 8, parent: animGroup });

        // Upper landing horizontal top & mid rails
        makeStrutBetween(`rail_land_top_${tag}`, [rx, postAnchors[2].y + L.railH, postAnchors[2].z], [rx, postAnchors[3].y + L.railH, postAnchors[3].z], L.rRail, matRail, { embed: 0.022, radialSeg: 10, parent: animGroup });
        makeStrutBetween(`rail_land_mid_${tag}`, [rx, postAnchors[2].y + L.railH * 0.52, postAnchors[2].z], [rx, postAnchors[3].y + L.railH * 0.52, postAnchors[3].z], L.rRail * 0.85, matRail, { embed: 0.020, radialSeg: 8, parent: animGroup });

        // Corner safety beacon on top landing front post
        const bPos = [rx, postAnchors[2].y + L.railH + 0.026, postAnchors[2].z];
        const bBase = makeMesh(`landing_beacon_base_${tag}`, beaconBaseGeo, matIron);
        bBase.position.set(bPos[0], bPos[1], bPos[2]);
        const bCore = makeMesh(`landing_beacon_core_${tag}`, beaconCoreGeo, matEmissive, false);
        bCore.position.set(bPos[0], bPos[1] + 0.054, bPos[2]);
        const bDome = makeMesh(`landing_beacon_dome_${tag}`, beaconDomeGeo, matGlass, false);
        bDome.position.set(bPos[0], bPos[1] + 0.068, bPos[2]);
        animGroup.add(bBase, bCore, bDome);

        // Optional kickplate cage + vertical safety balusters
        if (L.hasKickplate) {
            const kickX = sgn * (L.stringerX - 0.038);
            const slopeLen = Math.hypot(postAnchors[2].z - postAnchors[0].z, postAnchors[2].y - postAnchors[0].y);
            const slopeKick = makeMesh(`rail_slope_kickplate_${tag}`, makeRoundedBox(0.016, 0.13, slopeLen - 0.08, 0.004, 1, 2.4), matRail);
            slopeKick.position.set(kickX, (postAnchors[0].y + postAnchors[2].y) * 0.5 + 0.095, (postAnchors[0].z + postAnchors[2].z) * 0.5);
            slopeKick.rotation.x = L.pitchRad;
            animGroup.add(slopeKick);

            const landKick = makeMesh(`rail_land_kickplate_${tag}`, makeRoundedBox(0.016, 0.13, L.landDepth - 0.16, 0.004, 1, 2.4), matRail);
            landKick.position.set(kickX, L.stairH + 0.068, landCenterZ);
            animGroup.add(landKick);

            for (let bi = 1; bi <= 3; bi++) {
                const u = bi / 4;
                const bz = postAnchors[0].z + (postAnchors[2].z - postAnchors[0].z) * u;
                const by = postAnchors[0].y + (postAnchors[2].y - postAnchors[0].y) * u;
                if (Math.abs(u - 0.5) < 0.05) continue;
                makeStrutBetween(`rail_baluster_${tag}_${bi}`, [rx, by + 0.04, bz], [rx, by + L.railH - 0.02, bz], 0.012, matIron, { embed: 0.012, radialSeg: 8, parent: animGroup });
            }
        }
    }
    postFootGeo.dispose();
    beaconBaseGeo.dispose();
    beaconCoreGeo.dispose();
    beaconDomeGeo.dispose();

    // 6. Optional Under-Landing X-Braced Utility Frame & Electrical Junction Box (Back-3/4 Polish)
    if (L.hasUnderFrame) {
        const braceTopY = L.stairH - L.landBeamH - 0.06;
        const braceBotY = 0.22;
        const braceZ = L.zRear + 0.12;

        // Offset Z by ±0.014m so crossing X-braces never Z-fight
        makeStrutBetween('rear_xbrace_a', [-0.84, braceBotY, braceZ + 0.014], [0.84, braceTopY, braceZ + 0.014], L.rBrace, matIron, { embed: 0.025, radialSeg: 8, parent: animGroup });
        makeStrutBetween('rear_xbrace_b', [0.84, braceBotY, braceZ - 0.014], [-0.84, braceTopY, braceZ - 0.014], L.rBrace, matIron, { embed: 0.025, radialSeg: 8, parent: animGroup });

        // Side diagonal knee-braces tying rear columns to mid-stringer underside
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`side_knee_brace_${tag}`, [sgn * 0.88, L.stairH * 0.44, braceZ], [sgn * L.stringerX, L.stairH * 0.74, L.zLandFront + 0.34], L.rBrace, matIron, { embed: 0.024, radialSeg: 8, parent: animGroup });
        }

        // Horizontal utility crossbar + recessed electrical junction cabinet
        const utilY = L.stairH * 0.46;
        const utilBar = markNamedPart(makeMesh('utility_crossbar', makeRoundedBox(1.68, 0.064, 0.064, 0.008, 1, 2.4), matSteel));
        utilBar.position.set(0, utilY, braceZ + 0.06);
        animGroup.add(utilBar);

        const junctionBox = markNamedPart(makeMesh(
            'utility_junction_box',
            bakeConvexEdgeHighlight(makeRecessedPanel(0.46, 0.56, 0.20, 0.042, 0.028, 0.008, { face: '-z' })),
            matSteel
        ));
        junctionBox.position.set(0.32, utilY + 0.12, braceZ + 0.02);
        animGroup.add(junctionBox);

        mountSurfaceDecal('decal_load_placard', junctionBox, matDecalLoad, [0.34, 0.34], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Twin curved steel electrical conduits routed up into landing underside
        for (const [ci, cx] of [[1, 0.24], [2, 0.40]]) {
            const cPts = [
                [cx, utilY + 0.38, braceZ + 0.04],
                [cx, utilY + 0.62, braceZ + 0.04],
                [cx, L.stairH - L.landBeamH - 0.18, braceZ + 0.14],
                [cx, L.stairH - 0.06, braceZ + 0.18]
            ];
            const conduit = makeMesh(`utility_conduit_${ci}`, makeTaperedTube(cPts, L.rConduit, 12, 8), matIron);
            animGroup.add(conduit);
        }
    }

    // 7. Standard 2m Modular Snap Sockets & Analytical OBB Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.stairH, landCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    const rampLen = Math.hypot(L.runDepth, L.stairH);
    addCollider({
        name: 'col_stairs_ramp', type: 'box', parentNode: animGroup,
        center: [0, L.stairH * 0.5 - 0.08, (L.zFront + L.zLandFront) * 0.5],
        rot: [L.pitchRad, 0, 0],
        halfExtents: [L.halfW, 0.14, rampLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_landing_deck', type: 'box', parentNode: animGroup,
        center: [0, L.stairH - L.landBeamH * 0.5, landCenterZ],
        halfExtents: [L.halfW, L.landBeamH * 0.5, L.landDepth * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_rear_frame', type: 'box', parentNode: animGroup,
        center: [0, (L.stairH - L.landBeamH) * 0.5, L.zRear + 0.14],
        halfExtents: [L.halfW, (L.stairH - L.landBeamH) * 0.5, 0.14],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}