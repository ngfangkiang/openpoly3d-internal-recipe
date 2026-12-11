// Asset: monorail_support_pillar | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m elevated monorail straddle-beam support pier with hammerhead capital, seismic bearings, emergency catwalk, and maintenance rig.

export const meta = {
    id: 'monorail_support_pillar',
    name: 'Monorail Support Pillar',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_rail_6m', 'elevated_transit_pier', 'tiling_surface'],
    sceneTags: ['monorail', 'pillar', 'pier', 'transit', 'railway', 'metro', 'elevated', 'modular', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'metro_concrete', options: ['metro_concrete', 'cyber_maglev', 'civic_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.8, max: 5.6, step: 0.2 },
        pierWidth: { type: 'number', group: 'proportion', default: 1.2, min: 0.95, max: 1.45, step: 0.05 },
        braceRibCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasMaintenanceRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Metro Transit Pier',
            values: { colorway: 'metro_concrete', accentColor: '', pillarHeight: 4.6, pierWidth: 1.2, braceRibCount: 2, hasMaintenanceRig: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Clearance Pier',
            values: { colorway: 'metro_concrete', accentColor: '', pillarHeight: 3.8, pierWidth: 0.95, braceRibCount: 1, hasMaintenanceRig: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Viaduct Pier',
            values: { colorway: 'civic_sandstone', accentColor: '', pillarHeight: 5.6, pierWidth: 1.45, braceRibCount: 3, hasMaintenanceRig: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Maglev Night',
            values: { colorway: 'cyber_maglev', accentColor: '#00E5FF', pillarHeight: 4.8, pierWidth: 1.2, braceRibCount: 2, hasMaintenanceRig: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Bare Express Viaduct',
            values: { colorway: 'civic_sandstone', accentColor: '#FF9E2C', pillarHeight: 4.2, pierWidth: 1.35, braceRibCount: 3, hasMaintenanceRig: false, nightMode: false }
        }
    },
    relatedAssets: ['monorail_straight_beam', 'monorail_station_platform', 'monorail_express_car', 'elevated_rail_signal_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['metro_concrete', 'cyber_maglev', 'civic_sandstone'], 'metro_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 3.8, 5.6, 4.6);
    const pierWidth = clamp(options.pierWidth, 0.95, 1.45, 1.2);
    const braceRibCount = clampInt(options.braceRibCount, 1, 3, 2);
    const hasMaintenanceRig = options.hasMaintenanceRig !== undefined ? Boolean(options.hasMaintenanceRig) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pillarHeight, pierWidth, braceRibCount, hasMaintenanceRig, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        metro_concrete: {
            concrete: '#8A929E',
            concreteDark: '#59616E',
            steel: '#B8C4D0',
            darkIron: '#3A414A',
            rubber: '#2B3038',
            safety: '#E6A635',
            glow: '#00E5FF',
            signBg: '#1D2C44'
        },
        cyber_maglev: {
            concrete: '#3B424E',
            concreteDark: '#232832',
            steel: '#9AA8B8',
            darkIron: '#1E232B',
            rubber: '#171B22',
            safety: '#2F6FD6',
            glow: '#00E5FF',
            signBg: '#101828'
        },
        civic_sandstone: {
            concrete: '#B5A894',
            concreteDark: '#7C7263',
            steel: '#ADB8C4',
            darkIron: '#40464E',
            rubber: '#30343A',
            safety: '#C93B4B',
            glow: '#FF9E2C',
            signBg: '#2C2622'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.metro_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);
    const safetyHex = resolveHex(accentColor, pal.safety);

    const capWVal = Math.max(2.65, pierWidth + 1.45);
    const beamHVal = 0.82;
    const bearingHVal = 0.14;
    const beamBotYVal = pillarHeight + bearingHVal;

    const L = strictLayout({
        snap: 6.0,
        pillarH: pillarHeight,
        pierW: pierWidth,
        pierD: 1.32,
        plinthW: pierWidth + 0.92,
        plinthD: 2.18,
        plinthBotH: 0.26,
        plinthTopH: 0.22,
        plinthTotalH: 0.48,
        capW: capWVal,
        capH: 0.64,
        capD: 1.66,
        bearingH: bearingHVal,
        beamW: 0.96,
        beamH: beamHVal,
        beamBotY: beamBotYVal,
        beamTopY: beamBotYVal + beamHVal,
        catwalkX: 0.98,
        catwalkW: 0.72,
        catwalkY: beamBotYVal + 0.14,
        braceRibCount,
        hasMaintenanceRig
    });

    const matConcrete = makeMat('mat_pier_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matConcreteDark = makeMat('mat_pier_trim_stone', 'secondary_trim', {
        color: pal.concreteDark,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matRubber = makeMat('mat_pier_elastomer', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.78,
        metalness: 0.03,
        microTexture: true,
        microKind: 'rubber'
    });
    const matSteel = makeMat('mat_pier_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microTexture: true,
        microKind: 'metal'
    });
    const matDarkIron = makeMat('mat_pier_iron', 'metal_hardware', {
        color: pal.darkIron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal'
    });
    const matSafety = makeMat('mat_pier_safety', 'primary_surface', {
        color: safetyHex,
        roughness: 0.46,
        metalness: 0.06
    });
    const matGlow = makeMat('mat_pier_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalSignMat = makeCanvasDecal('mat_pier_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = safetyHex;
        ctx.fillRect(0, 0, w, 28);
        ctx.fillRect(0, h - 18, w, 18);

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 38, w - 28, h - 68);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LINE M-04', w * 0.5, h * 0.44, w - 56);

        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('PIER 12  •  EXPRESS', w * 0.5, h * 0.72, w - 56);
    }, {
        width: 512,
        height: 256,
        roughness: 0.34,
        metalness: 0.10,
        transparent: false,
        dayEmissive: '#FFFFFF',
        dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFFFFF',
        nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.metro_concrete;
        const g = rHex(applied.accentColor, p.glow);
        const s = rHex(applied.accentColor, p.safety);
        if (matByName.mat_pier_concrete) matByName.mat_pier_concrete.color.set(p.concrete);
        if (matByName.mat_pier_trim_stone) matByName.mat_pier_trim_stone.color.set(p.concreteDark);
        if (matByName.mat_pier_steel) matByName.mat_pier_steel.color.set(p.steel);
        if (matByName.mat_pier_iron) matByName.mat_pier_iron.color.set(p.darkIron);
        if (matByName.mat_pier_elastomer) matByName.mat_pier_elastomer.color.set(p.rubber);
        if (matByName.mat_pier_safety) matByName.mat_pier_safety.color.set(s);
        if (matByName.mat_pier_beacon) {
            matByName.mat_pier_beacon.color.set(g);
            setDayEmissive(matByName.mat_pier_beacon, g, 0.22);
            setNightEmissive(matByName.mat_pier_beacon, g, 1.45);
        }
    });

    const plinthGroup = makeGroup('pier_plinth_group');
    const columnGroup = makeGroup('pier_column_group');
    const beamGroup = makeGroup('monorail_beam_group');
    animGroup.add(plinthGroup, columnGroup, beamGroup);

    // ---- 1. Stepped Ground Plinth, Anchor Plates & Safety Bollards ----
    const plinthLower = markNamedPart(makeMesh(
        'pier_plinth_lower',
        makeRoundedBox(L.plinthW, L.plinthBotH, L.plinthD, 0.035, 2, 2.35),
        matConcreteDark
    ));
    plinthLower.position.set(0, L.plinthBotH * 0.5, 0);
    plinthGroup.add(plinthLower);

    const plinthUpper = markNamedPart(makeMesh(
        'pier_plinth_upper',
        makeRoundedBox(L.plinthW - 0.24, L.plinthTopH + 0.02, L.plinthD - 0.24, 0.032, 2, 2.35, 0.94),
        matConcrete
    ));
    plinthUpper.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.01, 0);
    plinthGroup.add(plinthUpper);

    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.055, 0.32, 0.008, 1, 2.6));
    const rBolt = 0.028;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.06, 6);
    const rBollard = 0.065;
    const bollardGeo = new THREE.CylinderGeometry(rBollard, rBollard * 1.08, 0.62, lodSeg(8, 6));
    const bollardBandGeo = new THREE.CylinderGeometry(rBollard * 1.09, rBollard * 1.09, 0.11, lodSeg(8, 6));

    const plateOffX = L.pierW * 0.5 + 0.06;
    const plateOffZ = L.pierD * 0.5 + 0.06;
    const bollardOffX = L.plinthW * 0.5 - 0.16;
    const bollardOffZ = L.plinthD * 0.5 - 0.18;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const plate = makeMesh(`pier_anchor_plate_${tag}`, basePlateGeo, matDarkIron);
            plate.position.set(sx * plateOffX, L.plinthTotalH + 0.012, sz * plateOffZ);
            plinthGroup.add(plate);

            const bolt = makeMesh(`pier_anchor_bolt_${tag}`, boltGeo, matSteel);
            bolt.position.set(sx * (plateOffX + 0.07), L.plinthTotalH + 0.045, sz * (plateOffZ + 0.07));
            plinthGroup.add(bolt);

            const bollard = makeMesh(`pier_safety_bollard_${tag}`, bollardGeo, matDarkIron);
            bollard.position.set(sx * bollardOffX, L.plinthBotH + 0.28, sz * bollardOffZ);
            plinthGroup.add(bollard);

            const band = makeMesh(`pier_bollard_band_${tag}`, bollardBandGeo, matSafety);
            band.position.set(sx * bollardOffX, L.plinthBotH + 0.46, sz * bollardOffZ);
            plinthGroup.add(band);
        }
    }
    basePlateGeo.dispose();
    boltGeo.dispose();
    bollardGeo.dispose();
    bollardBandGeo.dispose();

    const bumperGeo = makeRoundedBox(L.plinthW - 0.56, 0.14, 0.09, 0.022, 1, 2.4);
    for (const sz of [-1, 1]) {
        const bumper = makeMesh(`pier_bumper_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
        bumper.position.set(0, L.plinthBotH * 0.62, sz * (L.plinthD * 0.5 + 0.02));
        plinthGroup.add(bumper);
    }
    bumperGeo.dispose();

    // ---- 2. Main Tapered Pier Column, Recessed Relief Panels & Collar ----
    const shaftBotY = L.plinthTotalH - 0.04;
    const shaftTopY = L.pillarH - L.capH + 0.08;
    const shaftH = shaftTopY - shaftBotY;

    const pierShaft = markNamedPart(makeMesh(
        'pier_main_column',
        makeRoundedBox(L.pierW, shaftH, L.pierD, 0.08, 2, 2.35, 0.88),
        matConcrete
    ));
    pierShaft.position.set(0, shaftBotY + shaftH * 0.5, 0);
    columnGroup.add(pierShaft);

    const midY = shaftBotY + shaftH * 0.52;
    const midCollarW = L.pierW * 0.94 + 0.14;
    const midCollarD = L.pierD * 0.94 + 0.14;
    const midCollar = markNamedPart(makeMesh(
        'pier_compression_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(midCollarW, 0.28, midCollarD, 0.025, 1, 2.5)),
        matDarkIron
    ));
    midCollar.position.set(0, midY, 0);
    columnGroup.add(midCollar);

    const collarAccent = makeMesh(
        'pier_collar_accent_band',
        makeRoundedBox(midCollarW + 0.025, 0.075, midCollarD + 0.025, 0.012, 1, 2.5),
        matSafety
    );
    collarAccent.position.set(0, midY, 0);
    columnGroup.add(collarAccent);

    const recessH = Math.max(0.85, shaftH * 0.34);
    const sideRecessGeoL = makeRecessedPanel(0.08, recessH, L.pierD * 0.52, 0.06, 0.045, 0.010, { upAxis: '+x' });
    const sideRecessGeoR = makeRecessedPanel(0.08, recessH, L.pierD * 0.52, 0.06, 0.045, 0.010, { upAxis: '-x' });
    const recessY = shaftBotY + shaftH * 0.25;
    const sideWallX = L.pierW * 0.485;

    const sideRecessL = makeMesh('pier_flute_panel_l', sideRecessGeoL, matConcreteDark);
    sideRecessL.position.set(sideWallX + 0.025, recessY, 0);
    columnGroup.add(sideRecessL);

    const sideRecessR = makeMesh('pier_flute_panel_r', sideRecessGeoR, matConcreteDark);
    sideRecessR.position.set(-(sideWallX + 0.025), recessY, 0);
    columnGroup.add(sideRecessR);
    sideRecessGeoL.dispose();
    sideRecessGeoR.dispose();

    // ---- 3. Sculpted Hammerhead Pier Capital, Braces & Seismic Bearings ----
    const capHalfW = L.capW * 0.5;
    const neckHalfW = L.pierW * 0.44;
    const capProfile = [
        [-neckHalfW, 0],
        [neckHalfW, 0],
        [capHalfW, L.capH * 0.58],
        [capHalfW, L.capH],
        [-capHalfW, L.capH],
        [-capHalfW, L.capH * 0.58]
    ];
    const pierCap = markNamedPart(makeMesh(
        'pier_hammerhead_capital',
        makeBeveledExtrude(capProfile, L.capD, 0.045, { axis: 'z', cornerRadius: 0.06, cornerSegments: 2, bevelSegments: 2 }),
        matConcrete
    ));
    pierCap.position.set(0, L.pillarH - L.capH, 0);
    columnGroup.add(pierCap);

    const capCrown = makeMesh(
        'pier_capital_crown',
        makeRoundedBox(L.capW - 0.08, 0.08, L.capD - 0.08, 0.018, 1, 2.5),
        matConcreteDark
    );
    capCrown.position.set(0, L.pillarH - 0.01, 0);
    columnGroup.add(capCrown);

    const bearingPadGeo = makeRoundedBox(0.36, L.bearingH + 0.02, 0.56, 0.016, 1, 2.5);
    const bearingPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.045, 0.64, 0.008, 1, 2.6));
    for (const sz of [-0.42, 0.42]) {
        const tag = sz > 0 ? 'f' : 'b';
        const pad = markNamedPart(makeMesh(`seismic_bearing_pad_${tag}`, bearingPadGeo, matRubber));
        pad.position.set(0, L.pillarH + L.bearingH * 0.5, sz);
        columnGroup.add(pad);

        const bPlate = makeMesh(`bearing_saddle_plate_${tag}`, bearingPlateGeo, matDarkIron);
        bPlate.position.set(0, L.pillarH + L.bearingH - 0.01, sz);
        columnGroup.add(bPlate);
    }
    bearingPadGeo.dispose();
    bearingPlateGeo.dispose();

    const rBrace = 0.055;
    for (let i = 0; i < L.braceRibCount; i++) {
        const bz = L.braceRibCount === 1 ? 0 : -0.44 + (i / (L.braceRibCount - 1)) * 0.88;
        for (const sx of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${i + 1}`;
            makeStrutBetween(
                `pier_knee_brace_${tag}`,
                [sx * (L.pierW * 0.42), midY + 0.12, bz],
                [sx * (capHalfW - 0.24), L.pillarH - L.capH * 0.28, bz],
                [rBrace, rBrace * 0.88],
                matDarkIron,
                { embed: 0.04, radialSeg: 8, parent: columnGroup }
            );
        }
    }

    // ---- 4. Modular 6.0m Monorail Straddle-Beam Guideway ----
    const mainBeam = markNamedPart(makeMesh(
        'monorail_guideway_beam',
        makeRoundedBox(L.beamW, L.beamH, L.snap, 0.028, { segments: 2, smoothness: 2.4, flatAxes: ['z'] }),
        matConcrete
    ));
    mainBeam.position.set(0, L.beamBotY + L.beamH * 0.5, 0);
    beamGroup.add(mainBeam);

    const runningStrip = markNamedPart(makeMesh(
        'monorail_running_strip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.58, 0.032, L.snap, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] })),
        matSteel
    ));
    runningStrip.position.set(0, L.beamTopY + 0.016, 0);
    beamGroup.add(runningStrip);

    const guideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.09, L.snap, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    const busbarGeo = makeRoundedBox(0.036, 0.05, L.snap, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const clampGeo = makeRoundedBox(0.09, 0.14, 0.14, 0.012, 1, 2.5);
    const ledDashGeo = makeRoundedBox(0.024, 0.032, 0.58, 0.006, 1, 2.5);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const gRail = markNamedPart(makeMesh(`guideway_steer_rail_${tag}`, guideRailGeo, matSteel));
        gRail.position.set(sx * (L.beamW * 0.5 + 0.022), L.beamBotY + L.beamH * 0.72, 0);
        beamGroup.add(gRail);

        const busbar = makeMesh(`guideway_power_busbar_${tag}`, busbarGeo, matSafety);
        busbar.position.set(sx * (L.beamW * 0.5 + 0.035), L.beamBotY + L.beamH * 0.34, 0);
        beamGroup.add(busbar);

        for (let i = 0; i < L.braceRibCount + 1; i++) {
            const cz = -2.25 + (i / L.braceRibCount) * 4.5;
            const clampMesh = makeMesh(`guideway_clamp_${tag}_${i + 1}`, clampGeo, matDarkIron);
            clampMesh.position.set(sx * (L.beamW * 0.5 + 0.01), L.beamBotY + L.beamH * 0.34, cz);
            beamGroup.add(clampMesh);
        }

        for (const lz of [-2.0, 0, 2.0]) {
            const led = makeMesh(`guideway_led_marker_${tag}_${lz}`, ledDashGeo, matGlow, false);
            led.position.set(sx * (L.beamW * 0.5 + 0.014), L.beamBotY + 0.08, lz);
            beamGroup.add(led);
        }
    }
    guideRailGeo.dispose();
    busbarGeo.dispose();
    clampGeo.dispose();
    ledDashGeo.dispose();

    const expJointGeo = makeRoundedBox(L.beamW + 0.04, L.beamH + 0.03, 0.09, 0.012, 1, 2.6);
    for (const jz of [-2.94, 2.94]) {
        const expJoint = makeMesh(`guideway_expansion_joint_${jz > 0 ? 'f' : 'b'}`, expJointGeo, matDarkIron);
        expJoint.position.set(0, L.beamBotY + L.beamH * 0.5, jz);
        beamGroup.add(expJoint);
    }
    expJointGeo.dispose();

    // ---- 5. Asymmetric Side Emergency Maintenance Catwalk (+X) ----
    const catwalkDeck = markNamedPart(makeMesh(
        'emergency_catwalk_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.catwalkW, 0.075, L.snap, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['z'] })),
        matDarkIron
    ));
    catwalkDeck.position.set(L.catwalkX, L.catwalkY, 0);
    beamGroup.add(catwalkDeck);

    const handrailTop = makeMesh(
        'catwalk_handrail_top',
        makeRoundedBox(0.045, 0.045, L.snap, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matSteel
    );
    handrailTop.position.set(L.catwalkX + L.catwalkW * 0.5 - 0.04, L.catwalkY + 0.88, 0);
    beamGroup.add(handrailTop);

    const handrailMid = makeMesh(
        'catwalk_handrail_mid',
        makeRoundedBox(0.036, 0.036, L.snap, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matSafety
    );
    handrailMid.position.set(L.catwalkX + L.catwalkW * 0.5 - 0.04, L.catwalkY + 0.46, 0);
    beamGroup.add(handrailMid);

    const stanchionGeo = makeRoundedBox(0.045, 0.90, 0.045, 0.008, 1, 2.6);
    for (const pz of [-2.4, -0.8, 0.8, 2.4]) {
        const stanchion = makeMesh(`catwalk_stanchion_${pz}`, stanchionGeo, matSteel);
        stanchion.position.set(L.catwalkX + L.catwalkW * 0.5 - 0.04, L.catwalkY + 0.45, pz);
        beamGroup.add(stanchion);

        makeStrutBetween(
            `catwalk_bracket_${pz}`,
            [L.beamW * 0.46, L.beamBotY + 0.04, pz],
            [L.catwalkX + L.catwalkW * 0.36, L.catwalkY - 0.01, pz],
            [0.032, 0.028],
            matDarkIron,
            { embed: 0.03, radialSeg: 6, parent: beamGroup }
        );
    }
    stanchionGeo.dispose();

    // ---- 6. Optional Maintenance Rig: Ladder, Safety Cage, Conduit & Signage ----
    if (L.hasMaintenanceRig) {
        const ladderX = -(L.pierW * 0.49 + 0.14);
        const ladderBotY = L.plinthTotalH + 0.02;
        const ladderTopY = L.pillarH - L.capH * 0.25;
        const ladderH = ladderTopY - ladderBotY;

        const railGeo = makeRoundedBox(0.035, ladderH, 0.045, 0.006, 1, 2.6);
        for (const lz of [-0.18, 0.18]) {
            const lRail = makeMesh(`maintenance_ladder_rail_${lz > 0 ? 'f' : 'b'}`, railGeo, matSteel);
            lRail.position.set(ladderX, ladderBotY + ladderH * 0.5, lz);
            columnGroup.add(lRail);
        }
        railGeo.dispose();

        const rRung = 0.016;
        const rungGeo = new THREE.CylinderGeometry(rRung, rRung, 0.38, 6);
        rungGeo.rotateX(Math.PI * 0.5);
        const rungCount = Math.max(8, Math.floor(ladderH / 0.32));
        for (let i = 0; i < rungCount; i++) {
            const ry = ladderBotY + 0.22 + i * ((ladderH - 0.36) / Math.max(1, rungCount - 1));
            const rung = makeMesh(`ladder_rung_${i + 1}`, rungGeo, matSteel);
            rung.position.set(ladderX, ry, 0);
            columnGroup.add(rung);
        }
        rungGeo.dispose();

        const cageHoopGeo = new THREE.TorusGeometry(0.32, 0.018, 6, 10, Math.PI * 1.15);
        cageHoopGeo.rotateX(Math.PI * 0.5);
        cageHoopGeo.rotateY(Math.PI * 0.425);
        const hoopStartY = Math.max(ladderBotY + 1.65, midY - 0.2);
        for (let hy = hoopStartY; hy < ladderTopY - 0.15; hy += 0.65) {
            const hoop = makeMesh(`ladder_cage_hoop_${Math.round(hy * 10)}`, cageHoopGeo, matDarkIron);
            hoop.position.set(ladderX - 0.06, hy, 0);
            columnGroup.add(hoop);
        }
        cageHoopGeo.dispose();

        const jBox = markNamedPart(makeMesh(
            'pier_junction_box',
            makeRecessedPanel(0.46, 0.58, 0.20, 0.035, 0.04, 0.008, { upAxis: '+z' }),
            matDarkIron
        ));
        jBox.position.set(0.18, L.plinthTotalH + 0.68, L.pierD * 0.5 + 0.06);
        columnGroup.add(jBox);

        const rPipe = 0.032;
        const pipePts = [
            [0.18, L.plinthTotalH + 0.94, L.pierD * 0.5 + 0.06],
            [0.24, midY - 0.25, L.pierD * 0.5 + 0.04],
            [0.24, midY + 0.35, L.pierD * 0.48 + 0.04],
            [0.22, L.pillarH - L.capH + 0.15, L.pierD * 0.46 + 0.04]
        ];
        const conduit = makeMesh(
            'pier_power_conduit',
            makeTaperedTube(pipePts, rPipe, 12, 8),
            matSteel
        );
        columnGroup.add(conduit);

        const signBackingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.96, 0.48, 0.07, 0.014, 1, 2.5));
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            const signBoard = markNamedPart(makeMesh(`pier_transit_sign_${tag}`, signBackingGeo, matDarkIron));
            signBoard.position.set(0, L.pillarH - L.capH * 0.42, sz * (L.capD * 0.5 + 0.04));
            columnGroup.add(signBoard);

            mountSurfaceDecal(
                `pier_transit_sign_decal_${tag}`,
                signBoard,
                decalSignMat,
                [0.88, 0.42],
                { face: sz > 0 ? '+z' : '-z', surfaceOffset: 0.0045 }
            );
        }
        signBackingGeo.dispose();

        const beaconMast = makeMesh(
            'catwalk_beacon_mast',
            makeRoundedBox(0.055, 0.52, 0.055, 0.008, 1, 2.5),
            matDarkIron
        );
        beaconMast.position.set(L.catwalkX + L.catwalkW * 0.5 - 0.04, L.catwalkY + 1.14, 2.4);
        beamGroup.add(beaconMast);

        const beaconLamp = markNamedPart(makeMesh(
            'catwalk_warning_beacon',
            makeRoundedBox(0.11, 0.14, 0.11, 0.025, 1, 2.5),
            matGlow,
            false
        ));
        beaconLamp.position.set(L.catwalkX + L.catwalkW * 0.5 - 0.04, L.catwalkY + 1.44, 2.4);
        beamGroup.add(beaconLamp);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('entry_port', animGroup, [0, L.beamTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port', 'rail_port'] });
    addSocket('exit_port', animGroup, [0, L.beamTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port', 'rail_port'] });
    addSocket('tile_center', animGroup, [0, L.beamTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthGroup, { name: 'col_pier_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(columnGroup, { name: 'col_pier_column', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(beamGroup, { name: 'col_guideway_beam', type: 'box', parentNode: animGroup, layer: 'architecture' });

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