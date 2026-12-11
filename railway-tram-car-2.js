// Asset: railway_tram_car | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Heritage City Railway Tram Car: Dual-bogie 8-wheel rail chassis, recessed sliding doors, clerestory roof & articulated pantograph.
// Rig: wheeled_vehicle (chassis_pivot -> bogie_f/r_pivot -> wheel_*_pivot, door_*_pivot prismatic_slide, pantograph_pivot).

export const meta = {
    id: 'railway_tram_car',
    name: 'Heritage City Railway Tram Car',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 3.8,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['driveable_vehicle', 'openable_doors', 'passenger_transit'],
    sceneTags: ['vehicle', 'tram', 'railway', 'transit', 'streetcar', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'heritage_crimson',
            options: ['heritage_crimson', 'emerald_express', 'coastal_azure']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        carLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.4, step: 0.3 },
        hasPantograph: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage Crimson',
            values: { colorway: 'heritage_crimson', accentColor: '', carLength: 6.4, hasPantograph: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cable Car',
            values: { colorway: 'emerald_express', accentColor: '', carLength: 5.6, hasPantograph: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Express Open',
            values: { colorway: 'heritage_crimson', accentColor: '', carLength: 7.4, hasPantograph: true, openAmount: 0.85, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Service',
            values: { colorway: 'coastal_azure', accentColor: '#FF9E2C', carLength: 6.7, hasPantograph: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Diesel Streetcar Open',
            values: { colorway: 'emerald_express', accentColor: '#00E5FF', carLength: 6.1, hasPantograph: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'city_tram_track_straight',
        'heritage_tram_stop_shelter',
        'vintage_ticket_kiosk',
        'city_catenary_pole'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_crimson', 'emerald_express', 'coastal_azure'], 'heritage_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const carLength = clamp(options.carLength, 5.6, 7.4, 6.4);
    const hasPantograph = options.hasPantograph !== undefined ? Boolean(options.hasPantograph) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, carLength, hasPantograph, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        heritage_crimson: { body: '#B8333E', upper: '#F5ECDC', trim: '#2A3038', brass: '#D4A24C', roof: '#4A525D', wood: '#9C6B3F', light: '#FFBE55', route: '04 CENTRAL' },
        emerald_express: { body: '#2B6E4B', upper: '#F3EFE4', trim: '#232931', brass: '#D9AE5A', roof: '#3E4650', wood: '#8C5C34', light: '#FFCC66', route: '12 PARKWAY' },
        coastal_azure: { body: '#2B5EA7', upper: '#EEF5FB', trim: '#222832', brass: '#C8CFD8', roof: '#3C4654', wood: '#A47549', light: '#FFE08A', route: '08 HARBOR' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_crimson;
    const lightHex = resolveHex(accentColor, pal.light);

    const len = carLength * S;
    const bogieFrontZ = len * 0.275;
    const bogieRearZ = -len * 0.275;
    const bogieAxleHalfSpan = 0.56 * S;
    const doorWidth = 0.82 * S;
    const doorCenterZ = len * 0.315;

    const L = strictLayout({
        S,
        length: len,
        halfL: len * 0.5,
        width: 2.24 * S,
        halfW: 1.12 * S,
        rWheel: 0.34 * S,
        tireW: 0.13 * S,
        gaugeHalfW: 0.72 * S,
        bogieFrontZ,
        bogieRearZ,
        bogieAxleHalfSpan,
        frontAxleZ: bogieFrontZ + bogieAxleHalfSpan,
        rearAxleZ: bogieRearZ - bogieAxleHalfSpan,
        underframeY: 0.64 * S,
        floorY: 0.72 * S,
        beltlineY: 1.54 * S,
        windowTopY: 2.34 * S,
        roofEaveY: 2.48 * S,
        roofCrownY: 2.86 * S,
        wallThick: 0.10 * S,
        doorWidth,
        doorCenterZ,
        doorSlideMax: doorWidth * 0.78,
        endCabLen: len * 0.16,
        centerSideLen: (doorCenterZ - doorWidth * 0.5) * 2
    });

    // ---- Materials (100% Semantic Slots, >= 0.22 Roughness Spread) ----
    const matBody = makeMat('mat_tram_body', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.12, hdrClearcoat: 0.72, microKind: 'panel_lines'
    });
    const matUpper = makeMat('mat_tram_upper', 'primary_surface', {
        color: pal.upper, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.55
    });
    const matRoof = makeMat('mat_tram_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.74, metalness: 0.12, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_tram_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.18
    });
    const matIron = makeMat('mat_tram_iron', 'metal_hardware', {
        color: '#343A44', roughness: 0.42, metalness: 0.54, hdrMetalness: 0.85
    });
    const matWheelSteel = makeMat('mat_tram_wheel', 'metal_hardware', {
        color: '#8D98A5', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matWheelCore = makeMat('mat_tram_wheel_core', 'secondary_trim', {
        color: '#2B3038', roughness: 0.62, metalness: 0.32, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_tram_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_tram_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matCeramic = makeMat('mat_tram_ceramic', 'stone_mineral', {
        color: '#B85A3A', roughness: 0.38, metalness: 0.04
    });
    const matGlass = makeMat('mat_tram_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_tram_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.12, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.35,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_tram_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matCabinGlow = makeMat('mat_tram_cabin_glow', 'emissive_core', {
        color: '#FFE6B0', roughness: 0.24, metalness: 0.02,
        emissive: '#FFBE6B', emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: '#FFBE6B', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFBE6B', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    // ---- 512px Canvas Decals (Side Fleet Crest & Destination Marquee) ----
    const matCrestDecal = makeCanvasDecal('mat_tram_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.roundRect(18, 18, w - 36, h - 36, 28);
        ctx.stroke();

        ctx.fillStyle = 'rgba(26, 30, 38, 0.82)';
        ctx.beginPath();
        ctx.roundRect(28, 28, w - 56, h - 56, 20);
        ctx.fill();

        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO HERITAGE', w * 0.5, h * 0.34, w - 90);

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 64px sans-serif';
        ctx.fillText('NO. 104', w * 0.5, h * 0.68, w - 90);
    }, { width: 512, height: 256, roughness: 0.35, metalness: 0.15 });

    const matDestDecal = makeCanvasDecal('mat_tram_dest_decal', (ctx, w, h) => {
        ctx.fillStyle = '#14181F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);

        ctx.fillStyle = '#FFCE6B';
        ctx.font = 'bold 58px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.route, w * 0.5, h * 0.52, w - 48);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.22, metalness: 0.05,
        emissive: '#FFBE55', emissiveIntensity: nightMode ? 1.2 : 0.22,
        dayEmissive: '#FFBE55', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFBE55', nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_crimson;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_tram_body) matByName.mat_tram_body.color.set(p.body);
        if (matByName.mat_tram_upper) matByName.mat_tram_upper.color.set(p.upper);
        if (matByName.mat_tram_roof) matByName.mat_tram_roof.color.set(p.roof);
        if (matByName.mat_tram_brass) matByName.mat_tram_brass.color.set(p.brass);
        if (matByName.mat_tram_wood) matByName.mat_tram_wood.color.set(p.wood);
        if (matByName.mat_tram_headlight) {
            matByName.mat_tram_headlight.color.set(lx);
            setDayEmissive(matByName.mat_tram_headlight, lx, 0.35);
            setNightEmissive(matByName.mat_tram_headlight, lx, 1.65);
        }
        if (matByName.mat_tram_dest_decal) {
            setDayEmissive(matByName.mat_tram_dest_decal, lx, 0.22);
            setNightEmissive(matByName.mat_tram_dest_decal, lx, 1.2);
        }
    });

    // ---- Single-Root Kinematic Hierarchy: animGroup -> chassis_pivot ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 4], z: [-4, 4] }
    }));

    // ---- 1. Underframe, Side Sills, Stepwells, Cowcatchers & Couplers ----
    const underframeMesh = markNamedPart(makeMesh(
        'tram_underframe',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.94, 0.14 * S, L.length * 0.96, 0.02 * S, 2, 2.5)),
        matIron
    ));
    underframeMesh.position.set(0, L.underframeY, 0);
    chassisPivot.add(underframeMesh);

    const floorDeck = makeMesh(
        'tram_interior_floor',
        makeRoundedBox(L.width - L.wallThick * 1.4, 0.06 * S, L.length - 0.28 * S, 0.012 * S, 1, 2.5),
        matWood
    );
    floorDeck.position.set(0, L.floorY, 0);
    chassisPivot.add(floorDeck);

    // Center underbody equipment (asymmetric: compressor tank on -X, resistor fin box on +X)
    const compGeo = makeLatheProfile([
        [0, -0.44 * S], [0.14 * S, -0.44 * S], [0.16 * S, -0.38 * S],
        [0.16 * S, 0.38 * S], [0.14 * S, 0.44 * S], [0, 0.44 * S]
    ], lodSeg(12, 8));
    compGeo.rotateX(Math.PI * 0.5);
    const airTank = makeMesh('underbody_air_compressor', compGeo, matTrim);
    airTank.position.set(-0.62 * S, L.underframeY - 0.18 * S, 0.05 * S);
    chassisPivot.add(airTank);
    compGeo.dispose();

    const resistorBox = makeMesh(
        'underbody_resistor_box',
        makeRecessedPanel(0.28 * S, 0.24 * S, 0.96 * S, 0.03 * S, 0.05 * S, 0.008 * S, { upAxis: '+x' }),
        matIron
    );
    resistorBox.position.set(0.68 * S, L.underframeY - 0.17 * S, -0.04 * S);
    chassisPivot.add(resistorBox);

    // Front (+Z) and Rear (-Z) anti-climber bumpers, cowcatchers & couplers
    for (const endSgn of [1, -1]) {
        const endTag = endSgn > 0 ? 'f' : 'r';
        const bumper = makeMesh(
            `anti_climber_bumper_${endTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.width * 0.92, 0.13 * S, 0.16 * S, 0.03 * S, 2, 2.4)),
            matIron
        );
        bumper.position.set(0, L.underframeY + 0.02 * S, endSgn * (L.halfL - 0.01 * S));
        chassisPivot.add(bumper);

        // Coupler bar + head
        const couplerBar = makeMesh(
            `coupler_bar_${endTag}`,
            makeRoundedBox(0.11 * S, 0.09 * S, 0.28 * S, 0.015 * S, 1, 2.4),
            matTrim
        );
        couplerBar.position.set(0, L.underframeY - 0.09 * S, endSgn * (L.halfL + 0.12 * S));
        const couplerHead = makeMesh(
            `coupler_head_${endTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.15 * S, 0.10 * S, 0.02 * S, 2, 2.5)),
            matIron
        );
        couplerHead.position.set(0, L.underframeY - 0.09 * S, endSgn * (L.halfL + 0.26 * S));
        chassisPivot.add(couplerBar, couplerHead);

        // Slatted cowcatcher fender frame below bumper
        const guardTopZ = endSgn * (L.halfL - 0.16 * S);
        const guardBotZ = endSgn * (L.halfL + 0.06 * S);
        const guardBar = makeMesh(
            `cowcatcher_lip_${endTag}`,
            makeRoundedBox(L.width * 0.78, 0.04 * S, 0.05 * S, 0.008 * S, 1, 2.4),
            matTrim
        );
        guardBar.position.set(0, 0.24 * S, guardBotZ);
        chassisPivot.add(guardBar);

        for (let i = -3; i <= 3; i++) {
            const xSlat = i * 0.24 * S;
            makeStrutBetween(
                `cowcatcher_slat_${endTag}_${i + 3}`,
                [xSlat, L.underframeY - 0.04 * S, guardTopZ],
                [xSlat, 0.24 * S, guardBotZ],
                0.016 * S,
                matIron,
                { parent: chassisPivot, embed: 0.02 * S, radialSeg: 6 }
            );
        }
    }

    // ---- 2. Lower Car Body Panels & Recessed Doorway Stepwells ----
    const lowerWallH = L.beltlineY - L.underframeY;
    const lowerWallMidY = L.underframeY + lowerWallH * 0.5;
    const endWallLen = L.halfL - (L.doorCenterZ + L.doorWidth * 0.5);
    const endWallCenterZ = L.halfL - endWallLen * 0.5;

    let heroSidePanelL = null;
    let heroSidePanelR = null;

    for (const sideSgn of [1, -1]) {
        const sTag = sideSgn > 0 ? 'l' : 'r';
        const wallX = sideSgn * (L.halfW - L.wallThick * 0.5);

        // Central crimson body panel between front & rear doorways
        const centerPanel = makeMesh(
            `body_lower_center_${sTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, lowerWallH, L.centerSideLen, 0.018 * S, 2, 2.5)),
            matBody
        );
        centerPanel.position.set(wallX, lowerWallMidY, 0);
        chassisPivot.add(centerPanel);
        if (sideSgn > 0) heroSidePanelL = centerPanel;
        else heroSidePanelR = centerPanel;

        // Brass waist belt molding proud of center wall
        const beltCenter = makeMesh(
            `waist_molding_center_${sTag}`,
            makeRoundedBox(0.032 * S, 0.058 * S, L.centerSideLen + 0.02 * S, 0.008 * S, 1, 2.4),
            matBrass
        );
        beltCenter.position.set(sideSgn * (L.halfW + 0.01 * S), L.beltlineY - 0.02 * S, 0);
        chassisPivot.add(beltCenter);

        // Front & rear lower end side panels + recessed doorway stepwells
        for (const endSgn of [1, -1]) {
            const eTag = endSgn > 0 ? 'f' : 'r';
            const endSidePanel = makeMesh(
                `body_lower_end_${eTag}${sTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, lowerWallH, endWallLen, 0.018 * S, 2, 2.5)),
                matBody
            );
            endSidePanel.position.set(wallX, lowerWallMidY, endSgn * endWallCenterZ);
            chassisPivot.add(endSidePanel);

            // Recessed 2-tier entry stepwell beneath each doorway
            const stepLower = makeMesh(
                `stepwell_lower_${eTag}${sTag}`,
                makeRoundedBox(0.24 * S, 0.045 * S, L.doorWidth - 0.04 * S, 0.008 * S, 1, 2.4),
                matIron
            );
            stepLower.position.set(sideSgn * (L.halfW - 0.07 * S), L.underframeY - 0.16 * S, endSgn * L.doorCenterZ);
            const stepRiser = makeMesh(
                `stepwell_riser_${eTag}${sTag}`,
                makeRoundedBox(0.04 * S, 0.18 * S, L.doorWidth - 0.06 * S, 0.006 * S, 1, 2.4),
                matTrim
            );
            stepRiser.position.set(sideSgn * (L.halfW - 0.18 * S), L.underframeY - 0.08 * S, endSgn * L.doorCenterZ);
            chassisPivot.add(stepLower, stepRiser);
        }
    }

    // Mount 512px heritage fleet crest decals on both center side panels
    if (heroSidePanelL) {
        mountSurfaceDecal('decal_crest_l', heroSidePanelL, matCrestDecal, [1.28 * S, 0.56 * S], {
            face: '+x', surfaceOffset: 0.005 * S, offsetUV: [0, 0]
        });
    }
    if (heroSidePanelR) {
        mountSurfaceDecal('decal_crest_r', heroSidePanelR, matCrestDecal, [1.28 * S, 0.56 * S], {
            face: '-x', surfaceOffset: 0.005 * S, offsetUV: [0, 0]
        });
    }

    // ---- 3. Front & Rear End Bulkheads, Headlamps, Taillights & Destination Marquees ----
    for (const endSgn of [1, -1]) {
        const eTag = endSgn > 0 ? 'f' : 'r';
        const endZ = endSgn * (L.halfL - L.wallThick * 0.5);

        // Lower curved end apron
        const endApron = makeMesh(
            `end_apron_${eTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.04 * S, lowerWallH, L.wallThick * 1.15, 0.036 * S, 2, 2.4)),
            matBody
        );
        endApron.position.set(0, lowerWallMidY, endZ);
        chassisPivot.add(endApron);

        // Waist brass belt across end nose
        const endBelt = makeMesh(
            `end_belt_${eTag}`,
            makeRoundedBox(L.width + 0.02 * S, 0.058 * S, 0.036 * S, 0.008 * S, 1, 2.4),
            matBrass
        );
        endBelt.position.set(0, L.beltlineY - 0.02 * S, endSgn * (L.halfL + 0.012 * S));
        chassisPivot.add(endBelt);

        // 3-pane front/rear cab windshield mullions & glass
        const winH = L.windowTopY - L.beltlineY;
        const winMidY = L.beltlineY + winH * 0.5;
        for (const xFrac of [-0.46, -0.17, 0.17, 0.46]) {
            const mullion = makeMesh(
                `end_mullion_${eTag}_${Math.round((xFrac + 0.5) * 10)}`,
                makeRoundedBox(0.075 * S, winH + 0.04 * S, L.wallThick, 0.012 * S, 1, 2.4),
                matUpper
            );
            mullion.position.set(xFrac * L.width, winMidY, endZ);
            chassisPivot.add(mullion);
        }
        const endGlass = makeMesh(
            `end_windshield_${eTag}`,
            makeRoundedBox(L.width * 0.88, winH - 0.04 * S, 0.022 * S, 0.004 * S, 1, 2.6),
            matGlass,
            false
        );
        endGlass.position.set(0, winMidY, endZ);
        chassisPivot.add(endGlass);

        // Upper header box + recessed destination rollsign marquee
        const headerH = L.roofEaveY - L.windowTopY + 0.06 * S;
        const headerBox = makeMesh(
            `end_header_${eTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.width - 0.04 * S, headerH, L.wallThick * 1.2, 0.022 * S, 2, 2.5)),
            matUpper
        );
        headerBox.position.set(0, L.windowTopY + headerH * 0.44, endZ);
        chassisPivot.add(headerBox);

        const destHousing = makeMesh(
            `dest_marquee_box_${eTag}`,
            makeRoundedBox(0.96 * S, 0.22 * S, 0.14 * S, 0.02 * S, 2, 2.4),
            matTrim
        );
        destHousing.position.set(0, L.roofEaveY + 0.05 * S, endSgn * (L.halfL - 0.02 * S));
        chassisPivot.add(destHousing);
        mountSurfaceDecal(`decal_dest_${eTag}`, destHousing, matDestDecal, [0.84 * S, 0.16 * S], {
            face: endSgn > 0 ? '+z' : '-z', surfaceOffset: 0.005 * S
        });

        // Central heritage brass headlamp (bright on +Z, dark/ruby marker on -Z)
        const rHeadlamp = 0.135 * S;
        const lampHousingGeo = makeLatheProfile([
            [0, 0], [rHeadlamp * 0.85, 0], [rHeadlamp, 0.06 * S],
            [rHeadlamp * 1.06, 0.12 * S], [rHeadlamp * 0.88, 0.12 * S], [0, 0.09 * S]
        ], lodSeg(14, 10));
        lampHousingGeo.rotateX(endSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
        const lampBezel = makeMesh(`center_headlamp_bezel_${eTag}`, lampHousingGeo, matBrass);
        lampBezel.position.set(0, L.underframeY + 0.46 * S, endSgn * (L.halfL + 0.01 * S));
        chassisPivot.add(lampBezel);
        lampHousingGeo.dispose();

        const lampLensGeo = new THREE.SphereGeometry(rHeadlamp * 0.82, lodSeg(12, 8), lodSeg(8, 6));
        lampLensGeo.scale(1, 1, 0.35);
        const lampLens = makeMesh(`center_headlamp_lens_${eTag}`, lampLensGeo, endSgn > 0 ? matHeadlight : matTailLight, false);
        lampLens.position.set(0, L.underframeY + 0.46 * S, endSgn * (L.halfL + 0.11 * S));
        chassisPivot.add(lampLens);
        lampLensGeo.dispose();

        // Twin lower corner marker / brake lights
        for (const sgn of [-1, 1]) {
            const mTag = sgn > 0 ? 'l' : 'r';
            const markerBezel = makeMesh(
                `marker_bezel_${eTag}${mTag}`,
                makeRoundedBox(0.16 * S, 0.10 * S, 0.05 * S, 0.014 * S, 1, 2.5),
                matTrim
            );
            markerBezel.position.set(sgn * 0.78 * S, L.underframeY + 0.24 * S, endSgn * (L.halfL + 0.012 * S));
            const markerLens = makeMesh(
                `marker_lens_${eTag}${mTag}`,
                makeRoundedBox(0.11 * S, 0.06 * S, 0.025 * S, 0.008 * S, 1, 2.6),
                endSgn > 0 ? matHeadlight : matTailLight,
                false
            );
            markerLens.position.set(sgn * 0.78 * S, L.underframeY + 0.24 * S, endSgn * (L.halfL + 0.036 * S));
            chassisPivot.add(markerBezel, markerLens);
        }
    }

    // ---- 4. Upper Side Window Framing (Mullions, Lintels & Clear Glass — Zero Wall-Hole Artifacts) ----
    const sideWinH = L.windowTopY - L.beltlineY;
    const sideWinMidY = L.beltlineY + sideWinH * 0.5;
    const bayCount = 4;
    const bayStep = L.centerSideLen / bayCount;

    for (const sideSgn of [1, -1]) {
        const sTag = sideSgn > 0 ? 'l' : 'r';
        const wallX = sideSgn * (L.halfW - L.wallThick * 0.5);

        // Continuous upper roof-eave lintel running full length
        const sideLintel = makeMesh(
            `side_lintel_${sTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick * 1.08, L.roofEaveY - L.windowTopY + 0.04 * S, L.length - 0.10 * S, 0.016 * S, 2, 2.5)),
            matUpper
        );
        sideLintel.position.set(wallX, L.windowTopY + (L.roofEaveY - L.windowTopY) * 0.5, 0);
        chassisPivot.add(sideLintel);

        // Vertical window pillars framing 4 central panoramic bays
        for (let i = 0; i <= bayCount; i++) {
            const zPillar = -L.centerSideLen * 0.5 + i * bayStep;
            const pillar = makeMesh(
                `window_pillar_${sTag}_${i}`,
                makeRoundedBox(L.wallThick * 0.96, sideWinH + 0.04 * S, 0.095 * S, 0.014 * S, 1, 2.4),
                matUpper
            );
            pillar.position.set(wallX, sideWinMidY, zPillar);
            chassisPivot.add(pillar);
        }

        // Single clean recessed glass pane behind central pillars
        const sideGlass = makeMesh(
            `side_window_glass_${sTag}`,
            makeRoundedBox(0.022 * S, sideWinH - 0.04 * S, L.centerSideLen - 0.08 * S, 0.004 * S, 1, 2.6),
            matGlass,
            false
        );
        sideGlass.position.set(sideSgn * (L.halfW - L.wallThick * 0.56), sideWinMidY, 0);
        chassisPivot.add(sideGlass);

        // Front & rear end cab side windows
        for (const endSgn of [1, -1]) {
            const eTag = endSgn > 0 ? 'f' : 'r';
            const endSideGlass = makeMesh(
                `cab_side_glass_${eTag}${sTag}`,
                makeRoundedBox(0.022 * S, sideWinH - 0.04 * S, endWallLen - 0.14 * S, 0.004 * S, 1, 2.6),
                matGlass,
                false
            );
            endSideGlass.position.set(sideSgn * (L.halfW - L.wallThick * 0.56), sideWinMidY, endSgn * endWallCenterZ);
            chassisPivot.add(endSideGlass);

            // Vertical doorway rear/front jamb post
            const jambZ = endSgn * (L.doorCenterZ + L.doorWidth * 0.5 + 0.03 * S);
            const jambPost = makeMesh(
                `door_jamb_post_${eTag}${sTag}`,
                makeRoundedBox(L.wallThick * 0.96, sideWinH + 0.04 * S, 0.085 * S, 0.012 * S, 1, 2.4),
                matUpper
            );
            jambPost.position.set(wallX, sideWinMidY, jambZ);
            chassisPivot.add(jambPost);
        }
    }

    // ---- 5. Articulated Sliding Passenger Doors (Prismatic Slide along Z, 4 Doors) ----
    const doorH = L.windowTopY - L.floorY + 0.04 * S;
    const doorLowerH = L.beltlineY - L.floorY;
    const doorUpperH = doorH - doorLowerH;

    for (const sideSgn of [1, -1]) {
        const sTag = sideSgn > 0 ? 'l' : 'r';
        for (const endSgn of [1, -1]) {
            const eTag = endSgn > 0 ? 'f' : 'r';
            // Slide toward center of tram (inward along Z) so open doors glide cleanly inside the side pocket
            const slideDir = -endSgn;
            const slideLimits = slideDir < 0 ? [-L.doorSlideMax, 0] : [0, L.doorSlideMax];
            const doorPivot = markNamedPart(mountPivotAtLocal(
                `door_${eTag}${sTag}_pivot`,
                chassisPivot,
                [sideSgn * (L.halfW - L.wallThick * 0.92), L.floorY, endSgn * L.doorCenterZ],
                {
                    role: 'door_slide',
                    kind: 'prismatic_slide',
                    axes: ['z'],
                    limitsMeters: { z: slideLimits },
                    defaultOpenRatio: openAmount
                }
            ));
            const doorOffset = makeOffsetGroup(
                doorPivot,
                `door_${eTag}${sTag}_offset`,
                [0, 0, 0],
                [0, 0, slideDir * openAmount * L.doorSlideMax]
            );

            // Lower door leaf (crimson) + upper door sash (cream) + glass pane + brass grab handle
            const doorLower = makeMesh(
                `door_leaf_lower_${eTag}${sTag}`,
                makeRoundedBox(0.055 * S, doorLowerH, L.doorWidth - 0.02 * S, 0.010 * S, 1, 2.5),
                matBody
            );
            doorLower.position.set(0, doorLowerH * 0.5, 0);

            const doorUpperFrameL = makeMesh(
                `door_frame_a_${eTag}${sTag}`,
                makeRoundedBox(0.052 * S, doorUpperH, 0.08 * S, 0.008 * S, 1, 2.4),
                matUpper
            );
            doorUpperFrameL.position.set(0, doorLowerH + doorUpperH * 0.5, -L.doorWidth * 0.43);

            const doorUpperFrameR = makeMesh(
                `door_frame_b_${eTag}${sTag}`,
                makeRoundedBox(0.052 * S, doorUpperH, 0.08 * S, 0.008 * S, 1, 2.4),
                matUpper
            );
            doorUpperFrameR.position.set(0, doorLowerH + doorUpperH * 0.5, L.doorWidth * 0.43);

            const doorUpperTop = makeMesh(
                `door_frame_top_${eTag}${sTag}`,
                makeRoundedBox(0.052 * S, 0.075 * S, L.doorWidth - 0.02 * S, 0.008 * S, 1, 2.4),
                matUpper
            );
            doorUpperTop.position.set(0, doorH - 0.038 * S, 0);

            const doorGlass = makeMesh(
                `door_glass_${eTag}${sTag}`,
                makeRoundedBox(0.018 * S, doorUpperH - 0.08 * S, L.doorWidth - 0.16 * S, 0.004 * S, 1, 2.6),
                matGlass,
                false
            );
            doorGlass.position.set(0, doorLowerH + doorUpperH * 0.46, 0);

            const doorHandle = makeMesh(
                `door_handle_${eTag}${sTag}`,
                makeRoundedBox(0.032 * S, 0.24 * S, 0.028 * S, 0.006 * S, 1, 2.4),
                matBrass
            );
            doorHandle.position.set(sideSgn * 0.038 * S, doorLowerH * 0.78, -slideDir * L.doorWidth * 0.34);

            doorOffset.add(doorLower, doorUpperFrameL, doorUpperFrameR, doorUpperTop, doorGlass, doorHandle);
        }
    }

    // ---- 6. Full Interior: Longitudinal Wood Benches, Overhead Grab Rails & Driver Control Stands ----
    const benchLen = L.centerSideLen - 0.16 * S;
    for (const sideSgn of [1, -1]) {
        const sTag = sideSgn > 0 ? 'l' : 'r';
        const benchSeat = makeMesh(
            `interior_bench_seat_${sTag}`,
            makeRoundedBox(0.42 * S, 0.06 * S, benchLen, 0.012 * S, 1, 2.5),
            matWood
        );
        benchSeat.position.set(sideSgn * (L.halfW - 0.32 * S), L.floorY + 0.42 * S, 0);

        const benchBack = makeMesh(
            `interior_bench_back_${sTag}`,
            makeRoundedBox(0.06 * S, 0.44 * S, benchLen, 0.012 * S, 1, 2.5),
            matWood
        );
        benchBack.position.set(sideSgn * (L.halfW - 0.14 * S), L.floorY + 0.64 * S, 0);

        const benchBase = makeMesh(
            `interior_bench_base_${sTag}`,
            makeRoundedBox(0.36 * S, 0.38 * S, benchLen - 0.12 * S, 0.01 * S, 1, 2.4),
            matTrim
        );
        benchBase.position.set(sideSgn * (L.halfW - 0.32 * S), L.floorY + 0.20 * S, 0);

        chassisPivot.add(benchSeat, benchBack, benchBase);

        // Overhead brass passenger grab rail
        makeStrutBetween(
            `overhead_grab_rail_${sTag}`,
            [sideSgn * 0.56 * S, L.roofEaveY - 0.18 * S, -L.centerSideLen * 0.48],
            [sideSgn * 0.56 * S, L.roofEaveY - 0.18 * S, L.centerSideLen * 0.48],
            0.016 * S,
            matBrass,
            { parent: chassisPivot, embed: 0.02 * S, radialSeg: 6 }
        );
    }

    // Front & rear driver control stands (brass master controller + stool)
    for (const endSgn of [1, -1]) {
        const eTag = endSgn > 0 ? 'f' : 'r';
        const standZ = endSgn * (L.halfL - 0.42 * S);
        const consoleBox = makeMesh(
            `driver_console_${eTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.78 * S, 0.30 * S, 0.028 * S, 2, 2.4)),
            matTrim
        );
        consoleBox.position.set(0, L.floorY + 0.40 * S, standZ);

        const brassDial = makeMesh(
            `driver_controller_top_${eTag}`,
            makeRoundedBox(0.28 * S, 0.05 * S, 0.22 * S, 0.012 * S, 1, 2.4),
            matBrass
        );
        brassDial.position.set(-0.08 * S * endSgn, L.floorY + 0.81 * S, standZ);

        const leverHandle = makeMesh(
            `driver_throttle_lever_${eTag}`,
            makeRoundedBox(0.032 * S, 0.14 * S, 0.16 * S, 0.008 * S, 1, 2.4),
            matBrass
        );
        leverHandle.position.set(-0.08 * S * endSgn, L.floorY + 0.88 * S, standZ - 0.04 * S * endSgn);

        const driverStool = makeMesh(
            `driver_stool_${eTag}`,
            makeRoundedBox(0.36 * S, 0.07 * S, 0.34 * S, 0.02 * S, 2, 2.4),
            matWood
        );
        driverStool.position.set(0, L.floorY + 0.52 * S, endSgn * (L.halfL - 0.88 * S));
        makeStrutBetween(
            `driver_stool_post_${eTag}`,
            [0, L.floorY + 0.02 * S, endSgn * (L.halfL - 0.88 * S)],
            [0, L.floorY + 0.52 * S, endSgn * (L.halfL - 0.88 * S)],
            0.036 * S,
            matIron,
            { parent: chassisPivot, embed: 0.02 * S, radialSeg: 8 }
        );

        chassisPivot.add(consoleBox, brassDial, leverHandle, driverStool);
    }

    // Interior ceiling warm light strip (glows softly through windows in nightMode)
    const ceilingLightStrip = makeMesh(
        'interior_ceiling_light_strip',
        makeRoundedBox(0.22 * S, 0.04 * S, L.length * 0.68, 0.01 * S, 1, 2.4),
        matCabinGlow,
        false
    );
    ceilingLightStrip.position.set(0, L.roofEaveY - 0.05 * S, 0);
    chassisPivot.add(ceilingLightStrip);

    // ---- 7. Clerestory Monitor Roof, Brass Warning Bell & Rear Rooftop Shroud ----
    const mainRoof = markNamedPart(makeMesh(
        'tram_main_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.08 * S, 0.14 * S, L.length + 0.08 * S, 0.055 * S, 2, 2.3)),
        matRoof
    ));
    mainRoof.position.set(0, L.roofEaveY + 0.06 * S, 0);
    chassisPivot.add(mainRoof);

    // Raised clerestory monitor spine
    const monitorLen = L.length * 0.72;
    const monitorW = L.width * 0.54;
    const monitorBase = makeMesh(
        'clerestory_monitor_base',
        bakeConvexEdgeHighlight(makeRoundedBox(monitorW, 0.22 * S, monitorLen, 0.024 * S, 2, 2.5)),
        matUpper
    );
    monitorBase.position.set(0, L.roofEaveY + 0.21 * S, 0);

    const monitorCap = makeMesh(
        'clerestory_monitor_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(monitorW + 0.12 * S, 0.09 * S, monitorLen + 0.12 * S, 0.036 * S, 2, 2.3)),
        matRoof
    );
    monitorCap.position.set(0, L.roofCrownY - 0.01 * S, 0);
    chassisPivot.add(monitorBase, monitorCap);

    // Clerestory side transom louver strips (inset proud by 0.012*S)
    for (const sideSgn of [1, -1]) {
        const sTag = sideSgn > 0 ? 'l' : 'r';
        const transomStrip = makeMesh(
            `clerestory_transom_${sTag}`,
            makeRoundedBox(0.025 * S, 0.11 * S, monitorLen - 0.24 * S, 0.006 * S, 1, 2.5),
            matGlass,
            false
        );
        transomStrip.position.set(sideSgn * (monitorW * 0.5 + 0.008 * S), L.roofEaveY + 0.21 * S, 0);
        chassisPivot.add(transomStrip);
    }

    // Asymmetric hero brass warning bell on front-left roof brow (+X)
    const rBell = 0.095 * S;
    const bellGeo = makeLatheProfile([
        [0, 0], [rBell, 0], [rBell * 0.84, 0.06 * S], [rBell * 0.52, 0.14 * S],
        [rBell * 0.26, 0.18 * S], [0, 0.19 * S]
    ], lodSeg(12, 8));
    const warningBell = makeMesh('roof_brass_warning_bell', bellGeo, matBrass);
    warningBell.position.set(0.56 * S, L.roofEaveY + 0.13 * S, L.halfL - 0.36 * S);
    chassisPivot.add(warningBell);
    bellGeo.dispose();

    // Rear rooftop HVAC / resistor cooling unit (balances top-down silhouette)
    const roofShroud = makeMesh(
        'roof_resistor_shroud',
        makeRecessedPanel(0.92 * S, 0.16 * S, 0.72 * S, 0.05 * S, 0.04 * S, 0.012 * S, { upAxis: '+y' }),
        matTrim
    );
    roofShroud.position.set(0, L.roofCrownY + 0.09 * S, -monitorLen * 0.30);
    chassisPivot.add(roofShroud);

    // ---- 8. Optional Articulated Rooftop Diamond Pantograph (`hasPantograph` structure knob) ----
    if (hasPantograph) {
        const pantoBaseY = L.roofCrownY + 0.03 * S;
        const pantoZ = monitorLen * 0.14;
        const pantoFrame = makeMesh(
            'pantograph_base_frame',
            makeRoundedBox(0.86 * S, 0.06 * S, 0.78 * S, 0.012 * S, 1, 2.4),
            matIron
        );
        pantoFrame.position.set(0, pantoBaseY + 0.09 * S, pantoZ);
        chassisPivot.add(pantoFrame);

        // 4 ceramic ribbed insulators
        const rInsulator = 0.044 * S;
        const insGeo = makeLatheProfile([
            [0, 0], [rInsulator, 0], [rInsulator * 0.72, 0.025 * S], [rInsulator * 1.05, 0.045 * S],
            [rInsulator * 0.72, 0.065 * S], [rInsulator * 1.0, 0.085 * S], [0, 0.095 * S]
        ], lodSeg(10, 8));
        for (const ix of [-0.34 * S, 0.34 * S]) {
            for (const iz of [-0.30 * S, 0.30 * S]) {
                const ins = makeMesh(`panto_insulator_${ix > 0 ? 'l' : 'r'}_${iz > 0 ? 'f' : 'r'}`, insGeo, matCeramic);
                ins.position.set(ix, pantoBaseY, pantoZ + iz);
                chassisPivot.add(ins);
            }
        }
        insGeo.dispose();

        const pantoPivot = markNamedPart(mountPivotAtLocal('pantograph_pivot', chassisPivot, [0, pantoBaseY + 0.13 * S, pantoZ], {
            role: 'pantograph_lift',
            axes: ['x'],
            limitsDeg: { x: [-22, 18] }
        }));

        // Diamond scissor arms (lower arms outward, upper arms converging to collector bow)
        const armMidH = 0.44 * S;
        const armTopH = 0.86 * S;
        const armSpreadZ = 0.46 * S;
        for (const sideSgn of [-1, 1]) {
            const xArm = sideSgn * 0.34 * S;
            const sTag = sideSgn > 0 ? 'l' : 'r';
            makeStrutBetween(`panto_lower_f_${sTag}`, [xArm, 0, 0.14 * S], [xArm, armMidH, armSpreadZ], 0.020 * S, matIron, { parent: pantoPivot, embed: 0.02 * S, radialSeg: 6 });
            makeStrutBetween(`panto_lower_r_${sTag}`, [xArm, 0, -0.14 * S], [xArm, armMidH, -armSpreadZ], 0.020 * S, matIron, { parent: pantoPivot, embed: 0.02 * S, radialSeg: 6 });
            makeStrutBetween(`panto_upper_f_${sTag}`, [xArm, armMidH, armSpreadZ], [xArm * 0.78, armTopH, 0.06 * S], 0.017 * S, matBrass, { parent: pantoPivot, embed: 0.02 * S, radialSeg: 6 });
            makeStrutBetween(`panto_upper_r_${sTag}`, [xArm, armMidH, -armSpreadZ], [xArm * 0.78, armTopH, -0.06 * S], 0.017 * S, matBrass, { parent: pantoPivot, embed: 0.02 * S, radialSeg: 6 });
        }
        // Crossbar tie rods & dual graphite collector bow
        makeStrutBetween('panto_cross_f', [-0.34 * S, armMidH, armSpreadZ], [0.34 * S, armMidH, armSpreadZ], 0.016 * S, matIron, { parent: pantoPivot, embed: 0.015 * S, radialSeg: 6 });
        makeStrutBetween('panto_cross_r', [-0.34 * S, armMidH, -armSpreadZ], [0.34 * S, armMidH, -armSpreadZ], 0.016 * S, matIron, { parent: pantoPivot, embed: 0.015 * S, radialSeg: 6 });

        const collectorBow = makeMesh(
            'pantograph_collector_bow',
            bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.045 * S, 0.24 * S, 0.012 * S, 2, 2.4)),
            matTrim
        );
        collectorBow.position.set(0, armTopH + 0.02 * S, 0);
        const collectorStrip = makeMesh(
            'pantograph_graphite_strip',
            makeRoundedBox(1.06 * S, 0.024 * S, 0.07 * S, 0.006 * S, 1, 2.5),
            matBrass
        );
        collectorStrip.position.set(0, armTopH + 0.052 * S, 0);
        pantoPivot.add(collectorBow, collectorStrip);
    }

    // ---- 9. Dual Articulated Railway Bogies & 8 Flanged Steel Wheels (`aoAxis: 'radial_x'`) ----
    // Flanged steel railway wheel geometry oriented with axle along local X
    const wheelHalfW = L.tireW * 0.5;
    const flangeR = L.rWheel + 0.036 * S;
    const railWheelGeo = makeLatheProfile([
        [0, -wheelHalfW],
        [L.rWheel * 0.88, -wheelHalfW],
        [L.rWheel, -wheelHalfW + 0.015 * S],
        [L.rWheel, wheelHalfW - 0.026 * S],
        [flangeR, wheelHalfW - 0.018 * S],
        [flangeR, wheelHalfW],
        [L.rWheel * 0.86, wheelHalfW],
        [0, wheelHalfW]
    ], lodSeg(18, 12));
    railWheelGeo.rotateZ(Math.PI * 0.5);

    const wheelHubGeo = makeLatheProfile([
        [0, -wheelHalfW - 0.025 * S],
        [L.rWheel * 0.58, -wheelHalfW - 0.025 * S],
        [L.rWheel * 0.64, -wheelHalfW - 0.005 * S],
        [L.rWheel * 0.64, wheelHalfW + 0.005 * S],
        [L.rWheel * 0.58, wheelHalfW + 0.025 * S],
        [0, wheelHalfW + 0.025 * S]
    ], lodSeg(14, 10));
    wheelHubGeo.rotateZ(Math.PI * 0.5);

    const springGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.078 * S, 0.035 * S], [0.062 * S, 0.07 * S],
        [0.078 * S, 0.105 * S], [0.062 * S, 0.14 * S], [0.076 * S, 0.175 * S], [0, 0.18 * S]
    ], lodSeg(10, 8));

    for (const [bTag, bogieZ] of [['f', L.bogieFrontZ], ['r', L.bogieRearZ]]) {
        const bogiePivot = markNamedPart(mountPivotAtLocal(`bogie_${bTag}_pivot`, chassisPivot, [0, L.rWheel, bogieZ], {
            role: 'wheel_steer',
            axes: ['y'],
            limitsDeg: { y: [-18, 18] }
        }));

        // Central bolster & bolster-to-underframe kingpin bridge
        const bolster = makeMesh(
            `bogie_bolster_${bTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.gaugeHalfW * 2.18, 0.16 * S, 0.36 * S, 0.02 * S, 2, 2.4)),
            matIron
        );
        bolster.position.set(0, 0.14 * S, 0);
        bogiePivot.add(bolster);

        makeStrutBetween(`bogie_kingpin_${bTag}`, [0, 0.12 * S, 0], [0, L.underframeY - L.rWheel + 0.04 * S, 0], 0.12 * S, matTrim, {
            parent: bogiePivot, embed: 0.02 * S, radialSeg: 8
        });

        // Side equalizing frames & coil suspension springs
        for (const sideSgn of [1, -1]) {
            const sTag = sideSgn > 0 ? 'l' : 'r';
            const sideBeamX = sideSgn * (L.gaugeHalfW + L.tireW * 0.92);
            const sideFrame = makeMesh(
                `bogie_sideframe_${bTag}${sTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.18 * S, L.bogieAxleHalfSpan * 2.48, 0.022 * S, 2, 2.4)),
                matIron
            );
            sideFrame.position.set(sideBeamX, 0.04 * S, 0);
            bogiePivot.add(sideFrame);

            const coilSpring = makeMesh(`bogie_spring_${bTag}${sTag}`, springGeo, matBrass);
            coilSpring.position.set(sideBeamX, 0.11 * S, 0);
            bogiePivot.add(coilSpring);
        }

        // 2 Axles per bogie (4 flanged steel wheels per bogie = 8 wheels total)
        for (const [axIdx, axSgn] of [[1, 1], [2, -1]]) {
            const localAxleZ = axSgn * L.bogieAxleHalfSpan;
            makeStrutBetween(
                `bogie_axle_${bTag}${axIdx}`,
                [-L.gaugeHalfW - L.tireW * 0.95, 0, localAxleZ],
                [L.gaugeHalfW + L.tireW * 0.95, 0, localAxleZ],
                0.055 * S,
                matTrim,
                { parent: bogiePivot, embed: 0.02 * S, radialSeg: 8 }
            );

            for (const sideSgn of [1, -1]) {
                const sTag = sideSgn > 0 ? 'l' : 'r';
                const wPivot = mountPivotAtLocal(
                    `wheel_${bTag}${axIdx}${sTag}_pivot`,
                    bogiePivot,
                    [sideSgn * L.gaugeHalfW, 0, localAxleZ],
                    { role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] } }
                );
                // Orient wheel so inner flange sits on the rail-gauge inside face
                const wheelRim = makeMesh(`wheel_rim_${bTag}${axIdx}${sTag}`, railWheelGeo, matWheelSteel);
                if (sideSgn > 0) wheelRim.rotation.y = Math.PI;
                const wheelCore = makeMesh(`wheel_core_${bTag}${axIdx}${sTag}`, wheelHubGeo, matWheelCore);
                wPivot.add(wheelRim, wheelCore);
            }
        }
    }
    railWheelGeo.dispose();
    wheelHubGeo.dispose();
    springGeo.dispose();

    // ---- 10. Sockets & Analytical Physics Collider ----
    addSocket('driver_seat', chassisPivot, [0, L.floorY + 0.56 * S, L.halfL - 0.88 * S], [0, 0, 0], {
        accepts: ['character_driver']
    });

    const seatOffsetsZ = [-L.centerSideLen * 0.32, 0, L.centerSideLen * 0.32];
    let seatIdx = 1;
    for (const sideSgn of [1, -1]) {
        const seatYaw = sideSgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        for (const zSeat of seatOffsetsZ) {
            addSocket(
                `passenger_seat_${seatIdx}`,
                chassisPivot,
                [sideSgn * (L.halfW - 0.34 * S), L.floorY + 0.46 * S, zSeat],
                [0, seatYaw, 0],
                { accepts: ['character_rider'] }
            );
            seatIdx++;
        }
    }

    addAutoCollider(chassisPivot, {
        name: 'col_tram_body',
        type: 'box',
        parentNode: chassisPivot,
        layer: 'vehicle'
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
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}