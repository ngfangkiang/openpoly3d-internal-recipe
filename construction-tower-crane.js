// Asset: construction_tower_crane | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (slewing jib + winch drum + trolley/hook slides)
// Hero Construction Tower Crane with cruciform ballast base, lattice mast, operator cab, counter-jib & suspended load.

export const meta = {
    id: 'construction_tower_crane',
    name: 'Construction Tower Crane',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.65,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'heavy_lift', 'operator_cab', 'pipe_ports'],
    sceneTags: ['crane', 'tower_crane', 'construction', 'machinery', 'industrial', 'heavy_equipment'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'safety_yellow',
            options: ['safety_yellow', 'industrial_red', 'civic_blue']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastSections: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        jibLength: { type: 'number', group: 'proportion', default: 4.2, min: 3.4, max: 5.0, step: 0.4 },
        hasCargoLoad: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Safety Yellow Crane',
            values: {
                colorway: 'safety_yellow',
                accentColor: '',
                mastSections: 4,
                jibLength: 4.2,
                hasCargoLoad: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Urban Crane',
            values: {
                colorway: 'civic_blue',
                accentColor: '',
                mastSections: 3,
                jibLength: 3.4,
                hasCargoLoad: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy High-Rise Crane',
            values: {
                colorway: 'industrial_red',
                accentColor: '',
                mastSections: 5,
                jibLength: 5.0,
                hasCargoLoad: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Shift Beacon',
            values: {
                colorway: 'safety_yellow',
                accentColor: '#FF9E2C',
                mastSections: 4,
                jibLength: 4.6,
                hasCargoLoad: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Red Unloaded Jib',
            values: {
                colorway: 'industrial_red',
                accentColor: '#00E5FF',
                mastSections: 4,
                jibLength: 3.8,
                hasCargoLoad: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'construction_excavator',
        'construction_concrete_mixer',
        'construction_site_office',
        'construction_scaffolding_bay'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'industrial_red', 'civic_blue'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastSections = clampInt(options.mastSections, 3, 5, 4);
    const jibLengthRaw = clamp(options.jibLength, 3.4, 5.0, 4.2);
    const hasCargoLoad = options.hasCargoLoad !== undefined ? Boolean(options.hasCargoLoad) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        mastSections,
        jibLength: jibLengthRaw,
        hasCargoLoad,
        nightMode,
        scale: S
    });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        safety_yellow: { primary: '#E5A91A', dark: '#343B44', steel: '#B8C4D0', concrete: '#7D848D', glow: '#FF9E2C', beacon: '#FF3B4E' },
        industrial_red: { primary: '#C93B3B', dark: '#2F3640', steel: '#C2CCD6', concrete: '#78808A', glow: '#FF9E2C', beacon: '#FF3B4E' },
        civic_blue: { primary: '#2F6FD6', dark: '#303844', steel: '#C0CAD6', concrete: '#808892', glow: '#00E5FF', beacon: '#FF5252' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const sectionH = 0.86 * S;
    const baseH = 0.24 * S;
    const mastTopY = baseH + mastSections * sectionH;
    const slewY = mastTopY + 0.16 * S;
    const jibLen = jibLengthRaw * S;
    const counterJibLen = 1.62 * S;
    const jibBays = Math.max(5, Math.round(jibLengthRaw / 0.68));
    const trolleyZ = jibLen * 0.56;
    const hookDrop = 1.55 * S;

    const L = strictLayout({
        S,
        mastSections,
        hasCargoLoad,
        baseSpan: 2.30 * S,
        baseBeamW: 0.44 * S,
        baseH,
        mastHalfW: 0.34 * S,
        sectionH,
        mastTopY,
        slewY,
        rSlew: 0.46 * S,
        catheadH: 1.18 * S,
        jibLen,
        jibBays,
        jibHalfW: 0.28 * S,
        jibBotY: 0.16 * S,
        jibTopY: 0.62 * S,
        counterJibLen,
        counterHalfW: 0.34 * S,
        cabW: 0.62 * S,
        cabH: 0.82 * S,
        cabD: 0.94 * S,
        cabX: 0.72 * S,
        cabY: 0.34 * S,
        cabZ: 0.32 * S,
        rWinch: 0.17 * S,
        trolleyZ,
        hookDrop,
        rSheave: 0.08 * S,
        rChord: 0.042 * S,
        rBrace: 0.022 * S,
        rCable: 0.015 * S,
        rBeacon: 0.068 * S
    });

    const matPrimary = makeMat('mat_crane_frame', 'primary_surface', {
        color: pal.primary,
        roughness: 0.42,
        metalness: 0.30,
        hdrMetalness: 0.52,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matDarkSteel = makeMat('mat_crane_dark_steel', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.44,
        metalness: 0.50,
        hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matSlewGear = makeMat('mat_crane_slew_gear', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matWinchDrum = makeMat('mat_crane_winch_drum', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matMachined = makeMat('mat_crane_machined', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matConcrete = makeMat('mat_crane_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.03,
        weathering: 'subtle'
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.42,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matBeacon = makeMat('mat_crane_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matFlood = makeMat('mat_crane_floodlight', 'emissive_core', {
        color: '#FFF6E5',
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_crane_frame) matByName.mat_crane_frame.color.set(p.primary);
        if (matByName.mat_crane_dark_steel) matByName.mat_crane_dark_steel.color.set(p.dark);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(b);
            setDayEmissive(matByName.mat_crane_beacon, b, 0.30);
            setNightEmissive(matByName.mat_crane_beacon, b, 1.65);
        }
        if (matByName.mat_crane_floodlight) {
            setDayEmissive(matByName.mat_crane_floodlight, g, 0.20);
            setNightEmissive(matByName.mat_crane_floodlight, g, 1.50);
        }
    });

    const matHazardDecal = makeCanvasDecal('mat_crane_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E5A91A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E2229';
        const stripe = w / 7;
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * stripe, h);
            ctx2d.lineTo((i + 0.55) * stripe, h);
            ctx2d.lineTo((i + 1.15) * stripe, 0);
            ctx2d.lineTo((i + 0.60) * stripe, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 128, transparent: false, roughness: 0.45 });

    const matSpecDecal = makeCanvasDecal('mat_crane_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E5A91A';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E5A91A';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TC-800', w * 0.5, h * 0.42, w - 40);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('MAX 16T', w * 0.5, h * 0.76, w - 40);
    }, { width: 256, height: 160, transparent: false, roughness: 0.42 });

    // --- 1. CRUCIFORM CONCRETE BALLAST BASE ---
    const crossBeamX = markNamedPart(makeMesh(
        'crane_base_beam_x',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseSpan, L.baseH, L.baseBeamW, 0.03 * S, 2, 2.5)),
        matDarkSteel
    ));
    crossBeamX.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(crossBeamX);

    const crossBeamZ = makeMesh(
        'crane_base_beam_z',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseBeamW - 0.016 * S, L.baseH - 0.012 * S, L.baseSpan, 0.03 * S, 2, 2.5)),
        matDarkSteel
    );
    crossBeamZ.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(crossBeamZ);

    const ballastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.30 * S, 0.62 * S, 0.03 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const block = makeMesh(`crane_ballast_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ballastGeo, matConcrete);
            block.position.set(sx * 0.56 * S, L.baseH * 0.5 + 0.03 * S, sz * 0.56 * S);
            animGroup.add(block);
        }
    }
    ballastGeo.dispose();

    const footPadGeo = makeRoundedBox(0.46 * S, 0.08 * S, 0.46 * S, 0.016 * S, 1, 2.5);
    const padCoords = [
        [-L.baseSpan * 0.46, 0],
        [L.baseSpan * 0.46, 0],
        [0, -L.baseSpan * 0.46],
        [0, L.baseSpan * 0.46]
    ];
    for (const [idx, [px, pz]] of padCoords.entries()) {
        const pad = makeMesh(`crane_outtrigger_pad_${idx + 1}`, footPadGeo, matPrimary);
        pad.position.set(px, 0.04 * S, pz);
        animGroup.add(pad);
    }
    footPadGeo.dispose();

    const powerBox = markNamedPart(makeMesh(
        'crane_power_junction',
        makeRoundedBox(0.28 * S, 0.34 * S, 0.22 * S, 0.02 * S, 2, 2.5),
        matDarkSteel
    ));
    powerBox.position.set(-0.56 * S, L.baseH + 0.16 * S, 0.56 * S);
    animGroup.add(powerBox);

    // --- 2. MODULAR LATTICE MAST TOWER ---
    const corners = [
        [-L.mastHalfW, -L.mastHalfW],
        [L.mastHalfW, -L.mastHalfW],
        [L.mastHalfW, L.mastHalfW],
        [-L.mastHalfW, L.mastHalfW]
    ];
    for (const [ci, [cx, cz]] of corners.entries()) {
        const chord = makeStrutBetween(
            `crane_mast_chord_${ci + 1}`,
            [cx, L.baseH - 0.02 * S, cz],
            [cx, L.mastTopY + 0.04 * S, cz],
            L.rChord,
            matPrimary,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        if (ci === 0) markNamedPart(chord);
        makeStrutBetween(
            `crane_base_gusset_${ci + 1}`,
            [cx * 2.15, L.baseH * 0.85, cz * 2.15],
            [cx, L.baseH + 0.56 * S, cz],
            L.rBrace * 1.25,
            matDarkSteel,
            { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
        );
    }

    for (let s = 0; s < L.mastSections; s++) {
        const y0 = L.baseH + s * L.sectionH;
        const y1 = y0 + L.sectionH;
        for (let f = 0; f < 4; f++) {
            const [ax, az] = corners[f];
            const [bx, bz] = corners[(f + 1) % 4];
            makeStrutBetween(`crane_mast_tie_${s}_${f}`, [ax, y1, az], [bx, y1, bz], L.rBrace, matPrimary, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });
            const flip = (s + f) % 2 === 0;
            makeStrutBetween(
                `crane_mast_diag_${s}_${f}`,
                flip ? [ax, y0, az] : [bx, y0, bz],
                flip ? [bx, y1, bz] : [ax, y1, az],
                L.rBrace * 0.86,
                matPrimary,
                { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // Rear mast access ladder (Back-3/4 detail)
    const ladderZ = -L.mastHalfW - 0.06 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `crane_ladder_rail_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.11 * S, L.baseH, ladderZ],
            [sx * 0.11 * S, L.mastTopY, ladderZ],
            0.014 * S,
            matMachined,
            { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
        );
    }
    const rungCount = L.mastSections * 3;
    for (let r = 1; r <= rungCount; r++) {
        const ry = L.baseH + (r / (rungCount + 1)) * (L.mastTopY - L.baseH);
        makeStrutBetween(`crane_ladder_rung_${r}`, [-0.11 * S, ry, ladderZ], [0.11 * S, ry, ladderZ], 0.010 * S, matMachined, { embed: 0.01 * S, radialSeg: 6, parent: animGroup });
    }

    // Mast top climbing collar & slewing ring housing
    const slewCollar = markNamedPart(makeMesh(
        'crane_slew_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.mastHalfW * 2.45, 0.18 * S, L.mastHalfW * 2.45, 0.03 * S, 2, 2.5)),
        matDarkSteel
    ));
    slewCollar.position.set(0, L.mastTopY + 0.05 * S, 0);
    animGroup.add(slewCollar);

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.88, 0.45), 0.11 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('crane_slew_ring_gear', slewGearGeo, matSlewGear));
    slewGear.position.set(0, L.slewY - 0.03 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    // --- 3. ROTARY SLEWING UPPER STRUCTURE (`turret_yaw_pivot`) ---
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 1.4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const turntableDeck = markNamedPart(makeMesh(
        'crane_turntable_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.16 * S, 1.06 * S, 0.03 * S, 2, 2.5)),
        matDarkSteel
    ));
    turntableDeck.position.set(0, 0.08 * S, 0);
    turretYawPivot.add(turntableDeck);

    // Cathead / A-Frame Tower Apex
    const apexPt = [0, L.catheadH, 0];
    const catCorners = [
        [-L.jibHalfW, 0.14 * S, 0.34 * S],
        [L.jibHalfW, 0.14 * S, 0.34 * S],
        [L.jibHalfW, 0.14 * S, -0.34 * S],
        [-L.jibHalfW, 0.14 * S, -0.34 * S]
    ];
    for (const [ci, pt] of catCorners.entries()) {
        makeStrutBetween(`crane_cathead_leg_${ci + 1}`, pt, apexPt, L.rChord * 0.90, matPrimary, { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot });
    }
    const apexCap = markNamedPart(makeMesh(
        'crane_cathead_apex',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, 0.34 * S, 0.025 * S, 2, 2.5)),
        matDarkSteel
    ));
    apexCap.position.set(0, L.catheadH + 0.02 * S, 0);
    turretYawPivot.add(apexCap);

    // Aviation Obstruction Beacon on Apex
    const beaconPedestal = makeMesh(
        'crane_beacon_pedestal',
        makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.05 * S], [0.045 * S, 0.08 * S], [0, 0.08 * S]], 10),
        matDarkSteel
    );
    beaconPedestal.position.set(0, L.catheadH + 0.10 * S, 0);
    const beaconBulb = markNamedPart(makeMesh('crane_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matBeacon, false));
    beaconBulb.position.set(0, L.catheadH + 0.21 * S, 0);
    turretYawPivot.add(beaconPedestal, beaconBulb);

    // --- 4. ASYMMETRIC OPERATOR CABIN (+X SIDE FOCAL ACCENT) ---
    const cabOutrigger = makeMesh(
        'crane_cab_bracket',
        makeRoundedBox(0.56 * S, 0.10 * S, 0.76 * S, 0.02 * S, 2, 2.5),
        matDarkSteel
    );
    cabOutrigger.position.set(0.52 * S, 0.04 * S, L.cabZ);
    turretYawPivot.add(cabOutrigger);

    const cabBody = markNamedPart(makeMesh(
        'crane_operator_cab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH * 0.46, L.cabD, 0.03 * S, 2, 2.5)),
        matPrimary
    ));
    cabBody.position.set(L.cabX, L.cabY - 0.12 * S, L.cabZ);
    turretYawPivot.add(cabBody);

    const cabRoof = makeMesh(
        'crane_cab_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.04 * S, 0.08 * S, L.cabD + 0.04 * S, 0.02 * S, 2, 2.5)),
        matPrimary
    );
    cabRoof.position.set(L.cabX, L.cabY + L.cabH * 0.48, L.cabZ);
    turretYawPivot.add(cabRoof);

    const cabAC = makeMesh(
        'crane_cab_ac_unit',
        makeRoundedBox(0.28 * S, 0.14 * S, 0.34 * S, 0.02 * S, 2, 2.5),
        matMachined
    );
    cabAC.position.set(L.cabX, L.cabY + L.cabH * 0.58, L.cabZ - 0.16 * S);
    turretYawPivot.add(cabAC);

    // Cab corner mullions + panoramic tinted glass
    const cabGlassY = L.cabY + L.cabH * 0.26;
    const cabGlassH = L.cabH * 0.44;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `crane_cab_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [L.cabX + sx * (L.cabW * 0.46), L.cabY + 0.04 * S, L.cabZ + sz * (L.cabD * 0.46)],
                [L.cabX + sx * (L.cabW * 0.46), L.cabY + L.cabH * 0.46, L.cabZ + sz * (L.cabD * 0.46)],
                0.020 * S,
                matDarkSteel,
                { embed: 0.015 * S, radialSeg: 6, parent: turretYawPivot }
            );
        }
    }
    const cabGlass = makeMesh(
        'crane_cab_glass',
        makeRoundedBox(L.cabW - 0.05 * S, cabGlassH, L.cabD - 0.05 * S, 0.02 * S, 2, 2.5),
        matGlass,
        false
    );
    cabGlass.position.set(L.cabX, cabGlassY, L.cabZ);
    turretYawPivot.add(cabGlass);

    // Operator interior seat & dual control console
    const opSeat = makeMesh('crane_cab_seat', makeRoundedBox(0.26 * S, 0.30 * S, 0.24 * S, 0.03 * S, 2, 2.5), matDarkSteel);
    opSeat.position.set(L.cabX, L.cabY + 0.16 * S, L.cabZ - 0.10 * S);
    const opConsole = makeMesh('crane_cab_console', makeRoundedBox(0.40 * S, 0.22 * S, 0.18 * S, 0.02 * S, 2, 2.5), matDarkSteel);
    opConsole.position.set(L.cabX, L.cabY + 0.14 * S, L.cabZ + 0.24 * S);
    turretYawPivot.add(opSeat, opConsole);

    mountSurfaceDecal('crane_cab_spec_plate', cabBody, matSpecDecal, [0.46 * S, 0.26 * S], {
        face: '+x',
        surfaceOffset: 0.005 * S,
        parent: turretYawPivot
    });

    // Work floodlight bar mounted under cab front
    const floodHousing = makeMesh('crane_floodlight_bar', makeRoundedBox(0.32 * S, 0.08 * S, 0.10 * S, 0.015 * S, 2, 2.5), matDarkSteel);
    floodHousing.position.set(L.cabX, L.cabY - 0.34 * S, L.cabZ + L.cabD * 0.38);
    const floodLens = makeMesh('crane_floodlight_lens', makeRoundedBox(0.26 * S, 0.05 * S, 0.04 * S, 0.01 * S, 1, 2.5), matFlood, false);
    floodLens.position.set(L.cabX, L.cabY - 0.34 * S, L.cabZ + L.cabD * 0.38 + 0.04 * S);
    turretYawPivot.add(floodHousing, floodLens);

    // --- 5. TRIANGULAR LATTICE MAIN JIB (+Z) ---
    for (const sx of [-1, 1]) {
        const chord = makeStrutBetween(
            `crane_jib_bot_chord_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.jibHalfW, L.jibBotY, 0.22 * S],
            [sx * L.jibHalfW, L.jibBotY, L.jibLen],
            L.rChord * 0.85,
            matPrimary,
            { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot }
        );
        if (sx > 0) markNamedPart(chord);
    }
    markNamedPart(makeStrutBetween(
        'crane_jib_top_chord',
        [0, L.jibTopY, 0.18 * S],
        [0, L.jibTopY * 0.84, L.jibLen],
        L.rChord * 0.85,
        matPrimary,
        { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot }
    ));

    const bayLen = (L.jibLen - 0.26 * S) / L.jibBays;
    for (let b = 0; b <= L.jibBays; b++) {
        const zb = 0.26 * S + b * bayLen;
        const topYb = L.jibTopY - (b / L.jibBays) * (L.jibTopY * 0.16);
        makeStrutBetween(`crane_jib_cross_${b}`, [-L.jibHalfW, L.jibBotY, zb], [L.jibHalfW, L.jibBotY, zb], L.rBrace * 0.85, matPrimary, { embed: 0.012 * S, radialSeg: 6, parent: turretYawPivot });
        if (b < L.jibBays) {
            const zn = zb + bayLen;
            const topYn = L.jibTopY - ((b + 1) / L.jibBays) * (L.jibTopY * 0.16);
            for (const sx of [-1, 1]) {
                const tag = sx > 0 ? 'l' : 'r';
                makeStrutBetween(`crane_jib_web_a_${b}_${tag}`, [sx * L.jibHalfW, L.jibBotY, zb], [0, topYn, zn], L.rBrace * 0.78, matPrimary, { embed: 0.012 * S, radialSeg: 6, parent: turretYawPivot });
                makeStrutBetween(`crane_jib_web_b_${b}_${tag}`, [sx * L.jibHalfW, L.jibBotY, zn], [0, topYb, zb], L.rBrace * 0.78, matPrimary, { embed: 0.012 * S, radialSeg: 6, parent: turretYawPivot });
            }
        }
    }

    // Jib nose tip cap + warning beacon
    const jibTip = makeMesh('crane_jib_tip_cap', makeRoundedBox(L.jibHalfW * 2.1, 0.18 * S, 0.16 * S, 0.02 * S, 2, 2.5), matDarkSteel);
    jibTip.position.set(0, L.jibBotY + 0.06 * S, L.jibLen + 0.02 * S);
    const jibTipLight = makeMesh('crane_jib_tip_beacon', new THREE.SphereGeometry(L.rBeacon * 0.65, 10, 8), matBeacon, false);
    jibTipLight.position.set(0, L.jibTopY * 0.84 + 0.06 * S, L.jibLen);
    turretYawPivot.add(jibTip, jibTipLight);

    // Jib side signboard plate + decal
    const jibSign = makeMesh('crane_jib_signboard', makeRoundedBox(0.04 * S, 0.28 * S, 0.88 * S, 0.01 * S, 1, 2.5), matDarkSteel);
    jibSign.position.set(L.jibHalfW + 0.02 * S, L.jibBotY + 0.20 * S, 1.45 * S);
    turretYawPivot.add(jibSign);
    mountSurfaceDecal('crane_jib_sign_decal', jibSign, matSpecDecal, [0.76 * S, 0.22 * S], {
        face: '+x',
        surfaceOffset: 0.005 * S,
        parent: turretYawPivot
    });

    // Pendant suspension cables from cathead apex to main jib
    for (const frac of [0.48, 0.86]) {
        const zAnchor = L.jibLen * frac;
        const yAnchor = L.jibTopY - frac * (L.jibTopY * 0.16);
        makeStrutBetween(`crane_jib_pendant_${Math.round(frac * 100)}`, [0, L.catheadH, 0.06 * S], [0, yAnchor, zAnchor], L.rCable, matMachined, { embed: 0.02 * S, radialSeg: 6, parent: turretYawPivot });
    }

    // --- 6. COUNTER-JIB, HOIST WINCH (`rotor_pivot`) & COUNTERWEIGHTS (-Z) ---
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `crane_counterjib_beam_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.counterHalfW, L.jibBotY, -0.20 * S],
            [sx * L.counterHalfW, L.jibBotY, -L.counterJibLen],
            L.rChord * 1.15,
            matPrimary,
            { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot }
        );
        // Rear safety handrail
        makeStrutBetween(
            `crane_counterjib_rail_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.counterHalfW + 0.04 * S), L.jibBotY + 0.30 * S, -0.35 * S],
            [sx * (L.counterHalfW + 0.04 * S), L.jibBotY + 0.30 * S, -L.counterJibLen + 0.10 * S],
            0.014 * S,
            matMachined,
            { embed: 0.01 * S, radialSeg: 6, parent: turretYawPivot }
        );
    }

    const counterDeck = markNamedPart(makeMesh(
        'crane_counterjib_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.counterHalfW * 2.1, 0.10 * S, L.counterJibLen - 0.24 * S, 0.02 * S, 2, 2.5)),
        matDarkSteel
    ));
    counterDeck.position.set(0, L.jibBotY + 0.02 * S, -0.24 * S - (L.counterJibLen - 0.24 * S) * 0.5);
    turretYawPivot.add(counterDeck);

    // Counter-jib pendant tie cables
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `crane_counter_pendant_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.08 * S, L.catheadH, -0.06 * S],
            [sx * L.counterHalfW, L.jibBotY + 0.06 * S, -L.counterJibLen + 0.08 * S],
            L.rCable,
            matMachined,
            { embed: 0.02 * S, radialSeg: 6, parent: turretYawPivot }
        );
    }

    // Hoist Winch Motor Housing + Spinning Drum (`rotor_pivot`, radial_x AO)
    const winchHousing = makeMesh(
        'crane_winch_motor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.38 * S, 0.03 * S, 2, 2.5)),
        matDarkSteel
    );
    winchHousing.position.set(-0.24 * S, L.jibBotY + 0.24 * S, -0.74 * S);
    turretYawPivot.add(winchHousing);

    const winchPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0.06 * S, L.jibBotY + 0.24 * S, -0.74 * S], {
        role: 'winch_drum',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.18 * S],
        [L.rWinch * 1.18, -0.18 * S],
        [L.rWinch * 1.18, -0.14 * S],
        [L.rWinch, -0.14 * S],
        [L.rWinch, 0.14 * S],
        [L.rWinch * 1.18, 0.14 * S],
        [L.rWinch * 1.18, 0.18 * S],
        [0, 0.18 * S]
    ], 14);
    drumGeo.rotateZ(-Math.PI * 0.5);
    winchPivot.add(markNamedPart(makeMesh('crane_winch_drum', drumGeo, matWinchDrum)));
    drumGeo.dispose();

    // 3 Spaced Concrete Counterweight Slabs
    const cwGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.66 * S, 0.16 * S, 0.025 * S, 2, 2.5));
    for (let c = 0; c < 3; c++) {
        const cw = makeMesh(`crane_counterweight_${c + 1}`, cwGeo, matConcrete);
        cw.position.set(0, L.jibBotY + 0.32 * S, -L.counterJibLen + 0.14 * S + c * 0.19 * S);
        turretYawPivot.add(cw);
        if (c === 0) markNamedPart(cw);
    }
    cwGeo.dispose();

    const rearBumper = makeMesh(
        'crane_rear_hazard_bumper',
        makeRoundedBox(0.78 * S, 0.16 * S, 0.08 * S, 0.018 * S, 2, 2.5),
        matDarkSteel
    );
    rearBumper.position.set(0, L.jibBotY + 0.04 * S, -L.counterJibLen - 0.02 * S);
    turretYawPivot.add(rearBumper);
    mountSurfaceDecal('crane_rear_hazard_stripes', rearBumper, matHazardDecal, [0.70 * S, 0.12 * S], {
        face: '-z',
        surfaceOffset: 0.005 * S,
        parent: turretYawPivot
    });

    // --- 7. SLIDING TROLLEY (`trolley_pivot`) & HOIST HOOK (`hook_pivot`) ---
    const trolleyPivot = markNamedPart(mountPivotAtLocal('trolley_pivot', turretYawPivot, [0, L.jibBotY - 0.04 * S, L.trolleyZ], {
        role: 'trolley_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.jibLen * 0.34, L.jibLen * 0.30] },
        defaultOpenRatio: 0
    }));
    const trolleyOffset = makeOffsetGroup(trolleyPivot, 'trolley_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const trolleyCarriage = markNamedPart(makeMesh(
        'crane_trolley_carriage',
        bakeConvexEdgeHighlight(makeRoundedBox(L.jibHalfW * 2.35, 0.14 * S, 0.44 * S, 0.024 * S, 2, 2.5)),
        matDarkSteel
    ));
    trolleyOffset.add(trolleyCarriage);

    const rollerGeo = makeLatheProfile([[0, -0.04 * S], [0.055 * S, -0.04 * S], [0.055 * S, 0.04 * S], [0, 0.04 * S]], 10);
    rollerGeo.rotateZ(-Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const roller = makeMesh(`crane_trolley_roller_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rollerGeo, matMachined);
            roller.position.set(sx * (L.jibHalfW + 0.03 * S), 0.06 * S, sz * 0.15 * S);
            trolleyOffset.add(roller);
        }
    }
    rollerGeo.dispose();

    const hookPivot = markNamedPart(mountPivotAtLocal('hook_pivot', trolleyOffset, [0, -L.hookDrop, 0], {
        role: 'hoist_hook',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-1.20 * S, 0.90 * S] },
        defaultOpenRatio: 0
    }));

    // Twin hoist cables connecting trolley down to hook block
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `crane_hoist_cable_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.08 * S, 0.04 * S, 0],
            [sx * 0.08 * S, L.hookDrop + 0.04 * S, 0],
            L.rCable * 0.85,
            matMachined,
            { embed: 0.015 * S, radialSeg: 6, parent: hookPivot }
        );
    }

    const hookBlock = markNamedPart(makeMesh(
        'crane_hook_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.18 * S, 0.03 * S, 2, 2.5)),
        matPrimary
    ));
    hookBlock.position.set(0, 0, 0);
    hookPivot.add(hookBlock);

    mountSurfaceDecal('crane_hook_hazard_f', hookBlock, matHazardDecal, [0.18 * S, 0.18 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: hookPivot
    });
    mountSurfaceDecal('crane_hook_hazard_b', hookBlock, matHazardDecal, [0.18 * S, 0.18 * S], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        parent: hookPivot
    });

    // Sculpted forged steel J-hook
    const hookPts = [
        [0, -0.11 * S, 0],
        [0, -0.22 * S, 0],
        [0, -0.31 * S, -0.05 * S],
        [0, -0.36 * S, 0.02 * S],
        [0, -0.32 * S, 0.10 * S],
        [0, -0.24 * S, 0.11 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.028 * S, 0.030 * S, 0.032 * S, 0.028 * S, 0.022 * S, 0.014 * S], 14, 8);
    hookPivot.add(markNamedPart(makeMesh('crane_forged_hook', hookGeo, matMachined)));
    hookGeo.dispose();

    // --- 8. OPTIONAL SUSPENDED STEEL GIRDER LOAD (`hasCargoLoad` STRUCTURE KNOB) ---
    if (L.hasCargoLoad) {
        const beamY = -0.82 * S;
        const beamLen = 1.65 * S;
        const girderWeb = markNamedPart(makeMesh(
            'crane_cargo_girder_web',
            bakeConvexEdgeHighlight(makeRoundedBox(beamLen, 0.22 * S, 0.06 * S, 0.012 * S, 1, 2.5)),
            matDarkSteel
        ));
        girderWeb.position.set(0, beamY, 0);
        hookPivot.add(girderWeb);

        const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(beamLen + 0.02 * S, 0.045 * S, 0.22 * S, 0.010 * S, 1, 2.5));
        const topFlange = makeMesh('crane_cargo_girder_top', flangeGeo, matDarkSteel);
        topFlange.position.set(0, beamY + 0.12 * S, 0);
        const botFlange = makeMesh('crane_cargo_girder_bot', flangeGeo, matDarkSteel);
        botFlange.position.set(0, beamY - 0.12 * S, 0);
        hookPivot.add(topFlange, botFlange);
        flangeGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `crane_cargo_sling_${sx > 0 ? 'l' : 'r'}`,
                [0, -0.34 * S, 0.02 * S],
                [sx * 0.56 * S, beamY + 0.12 * S, 0],
                0.013 * S,
                matMachined,
                { embed: 0.015 * S, radialSeg: 6, parent: hookPivot }
            );
            const clampMesh = makeMesh(
                `crane_cargo_shackle_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.08 * S, 0.09 * S, 0.26 * S, 0.015 * S, 1, 2.5),
                matPrimary
            );
            clampMesh.position.set(sx * 0.56 * S, beamY + 0.12 * S, 0);
            hookPivot.add(clampMesh);
        }
    }

    // --- 9. SOCKETS & ANALYTICAL COLLIDERS ---
    addSocket('claw_tip', hookPivot, [0, -0.35 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('port_a', animGroup, [-0.70 * S, L.baseH + 0.16 * S, 0.56 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('driver_seat', turretYawPivot, [L.cabX, L.cabY + 0.16 * S, L.cabZ - 0.08 * S], [0, 0, 0], { accepts: ['character_driver'] });

    addCollider({
        name: 'col_crane_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH * 0.75, 0],
        halfExtents: [L.baseSpan * 0.5, L.baseH * 0.75, L.baseSpan * 0.5],
        layer: 'mechanism'
    });
    addCollider({
        name: 'col_crane_mast',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseH + (L.mastTopY - L.baseH) * 0.5, 0],
        halfExtents: [L.mastHalfW + 0.06 * S, (L.mastTopY - L.baseH) * 0.5, L.mastHalfW + 0.08 * S],
        layer: 'mechanism'
    });
    addCollider({
        name: 'col_crane_jib',
        type: 'box',
        parentNode: turretYawPivot,
        center: [0, 0.36 * S, (L.jibLen - L.counterJibLen) * 0.5],
        halfExtents: [L.counterHalfW + 0.08 * S, 0.32 * S, (L.jibLen + L.counterJibLen) * 0.5],
        layer: 'mechanism'
    });
    addCollider({
        name: 'col_crane_cab',
        type: 'box',
        parentNode: turretYawPivot,
        center: [L.cabX, L.cabY + 0.10 * S, L.cabZ],
        halfExtents: [L.cabW * 0.54, L.cabH * 0.54, L.cabD * 0.54],
        layer: 'mechanism'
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