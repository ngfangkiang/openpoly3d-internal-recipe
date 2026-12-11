// Asset: crane_steel_girder | Pack: construction | OpenPoly3D V1.0 Recipe
// Overhead gantry crane steel I-beam girder with motorized rotary hoist drum, reduction gear, hazard decals & rigged I-beam load.

export const meta = {
    id: 'crane_steel_girder',
    name: 'Crane Steel Girder',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'overhead_hoist', 'pipe_ports'],
    sceneTags: ['crane', 'steel', 'girder', 'i_beam', 'construction', 'hoist', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'primer_red', 'galvanized_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        girderSpan: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.2, step: 0.4 },
        hasSuspendedBeam: { type: 'boolean', group: 'structure', default: true },
        hasCatwalkRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Safety Yellow Hoist Rig',
            values: { colorway: 'safety_yellow', accentColor: '', girderSpan: 3.4, hasSuspendedBeam: true, hasCatwalkRail: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Galvanized Span',
            values: { colorway: 'galvanized_steel', accentColor: '', girderSpan: 2.6, hasSuspendedBeam: false, hasCatwalkRail: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 4.2m Oxide Girder',
            values: { colorway: 'primer_red', accentColor: '', girderSpan: 4.2, hasSuspendedBeam: true, hasCatwalkRail: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active Rig',
            values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', girderSpan: 3.4, hasSuspendedBeam: true, hasCatwalkRail: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Hook Inspection Span',
            values: { colorway: 'primer_red', accentColor: '#00E5FF', girderSpan: 3.0, hasSuspendedBeam: false, hasCatwalkRail: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tower_crane_cab', 'concrete_mixer_drum', 'hydraulic_scissor_lift', 'steel_rebar_bundle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'primer_red', 'galvanized_steel'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const girderSpan = clamp(options.girderSpan, 2.6, 4.2, 3.4);
    const hasSuspendedBeam = options.hasSuspendedBeam !== undefined ? Boolean(options.hasSuspendedBeam) : true;
    const hasCatwalkRail = options.hasCatwalkRail !== undefined ? Boolean(options.hasCatwalkRail) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, girderSpan, hasSuspendedBeam, hasCatwalkRail, nightMode, scale: S });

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
        safety_yellow: { primary: '#E5A91A', trim: '#363D47', beamLoad: '#B84233', glow: '#FF9E2C' },
        primer_red: { primary: '#B84233', trim: '#323842', beamLoad: '#7E8A98', glow: '#FF9E2C' },
        galvanized_steel: { primary: '#8A96A4', trim: '#3A424E', beamLoad: '#D49A1A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanW = girderSpan * S;
    const halfSpan = spanW * 0.5;
    const girderBotY = 1.62 * S;
    const girderH = 0.50 * S;
    const girderTopY = girderBotY + girderH;

    const L = strictLayout({
        S,
        spanW,
        halfSpan,
        legX: halfSpan - 0.34 * S,
        plinthW: 0.48 * S,
        plinthH: 0.22 * S,
        plinthD: 1.14 * S,
        girderBotY,
        girderH,
        girderTopY,
        girderMidY: girderBotY + girderH * 0.5,
        flangeH: 0.072 * S,
        flangeD: 0.42 * S,
        webD: 0.13 * S,
        trolleyX: 0.18 * S,
        drumY: girderBotY - 0.21 * S,
        rDrum: 0.125 * S,
        rGear: 0.145 * S,
        hookBlockY: 0.98 * S,
        hookTipY: 0.68 * S,
        loadBeamY: 0.34 * S,
        loadBeamLen: Math.min(spanW * 0.52, 1.72 * S),
        rGauge: 0.092 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matPrimary = makeMat('mat_girder_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.44,
        metalness: 0.28,
        hdrMetalness: 0.48,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_girder_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.38,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matLoadBeam = makeMat('mat_load_beam', 'primary_surface', {
        color: pal.beamLoad,
        roughness: 0.48,
        metalness: 0.30,
        hdrMetalness: 0.52,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_steel_bright', 'metal_hardware', {
        color: '#BCC6D2',
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matDrum = makeMat('mat_winch_drum', 'metal_hardware', {
        color: '#9BA7B6',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matGear = makeMat('mat_drive_gear', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matConcrete = makeMat('mat_concrete_base', 'stone_mineral', {
        color: '#6C737E',
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_rubber_buffer', 'secondary_trim', {
        color: '#262A32',
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_beacon_lens', 'glass_clear', {
        color: '#E6F4FC',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        depthWrite: false
    });
    const matBeacon = makeMat('mat_warning_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_girder_primary) matByName.mat_girder_primary.color.set(p.primary);
        if (matByName.mat_girder_trim) matByName.mat_girder_trim.color.set(p.trim);
        if (matByName.mat_load_beam) matByName.mat_load_beam.color.set(p.beamLoad);
        if (matByName.mat_warning_beacon) {
            matByName.mat_warning_beacon.color.set(g);
            setDayEmissive(matByName.mat_warning_beacon, g, 0.28);
            setNightEmissive(matByName.mat_warning_beacon, g, 1.65);
        }
    });

    // 1. Twin Concrete Footing Plinths & A-Frame Gantry Piers
    const pierMeshesL = [];
    const pierMeshesR = [];
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 2, L.smooth));
    const basePlateGeo = makeRoundedBox(L.plinthW * 0.80, 0.055 * S, L.plinthD * 0.84, 0.012 * S, 1, 2.6);
    const boltGeo = makeRoundedBox(0.048 * S, 0.036 * S, 0.048 * S, 0.009 * S, 1, 2.6);
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.11 * S, 0.50 * S, 0.018 * S, 2, L.smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.legX;
        const bucket = sgn > 0 ? pierMeshesL : pierMeshesR;

        const plinth = markNamedPart(makeMesh(`girder_plinth_${tag}`, plinthGeo, matConcrete));
        plinth.position.set(px, L.plinthH * 0.5, 0);
        animGroup.add(plinth);
        bucket.push(plinth);

        const basePlate = makeMesh(`girder_baseplate_${tag}`, basePlateGeo, matTrim);
        basePlate.position.set(px, L.plinthH + 0.020 * S, 0);
        animGroup.add(basePlate);
        bucket.push(basePlate);

        for (const bx of [-1, 1]) {
            for (const bz of [-1, 1]) {
                const bolt = makeMesh(`girder_anchor_bolt_${tag}_${bx > 0 ? 'o' : 'i'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
                bolt.position.set(px + bx * 0.14 * S, L.plinthH + 0.056 * S, bz * 0.39 * S);
                animGroup.add(bolt);
            }
        }

        const legF = markNamedPart(makeStrutBetween(
            `girder_pier_leg_${tag}_f`,
            [px, L.plinthH + 0.03 * S, 0.36 * S],
            [px, L.girderBotY + 0.02 * S, 0.13 * S],
            [0.082 * S, 0.072 * S],
            matTrim,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        ));
        const legB = markNamedPart(makeStrutBetween(
            `girder_pier_leg_${tag}_b`,
            [px, L.plinthH + 0.03 * S, -0.36 * S],
            [px, L.girderBotY + 0.02 * S, -0.13 * S],
            [0.082 * S, 0.072 * S],
            matTrim,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        ));
        const crossBrace = makeStrutBetween(
            `girder_pier_brace_${tag}`,
            [px, 0.86 * S, 0.25 * S],
            [px, 0.86 * S, -0.25 * S],
            0.044 * S,
            matPrimary,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
        const kneeBrace = makeStrutBetween(
            `girder_knee_brace_${tag}`,
            [px, 1.18 * S, 0],
            [px - sgn * 0.36 * S, L.girderBotY + 0.02 * S, 0],
            0.046 * S,
            matTrim,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
        const saddle = markNamedPart(makeMesh(`girder_pier_saddle_${tag}`, saddleGeo, matTrim));
        saddle.position.set(px, L.girderBotY - 0.02 * S, 0);
        animGroup.add(saddle);
        bucket.push(legF, legB, crossBrace, kneeBrace, saddle);
    }
    plinthGeo.dispose();
    basePlateGeo.dispose();
    boltGeo.dispose();
    saddleGeo.dispose();

    // 2. Main Hero Steel I-Beam Girder Span
    const girderMeshes = [];
    const botFlange = markNamedPart(makeMesh(
        'girder_flange_bottom',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.flangeH, L.flangeD, 0.016 * S, 2, L.smooth)),
        matPrimary
    ));
    botFlange.position.set(0, L.girderBotY + L.flangeH * 0.5, 0);
    animGroup.add(botFlange);
    girderMeshes.push(botFlange);

    const topFlange = markNamedPart(makeMesh(
        'girder_flange_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.flangeH, L.flangeD + 0.02 * S, 0.016 * S, 2, L.smooth)),
        matPrimary
    ));
    topFlange.position.set(0, L.girderTopY - L.flangeH * 0.5, 0);
    animGroup.add(topFlange);
    girderMeshes.push(topFlange);

    const webH = L.girderH - L.flangeH * 1.6;
    const mainWeb = markNamedPart(makeMesh(
        'girder_center_web',
        makeRoundedBox(L.spanW - 0.08 * S, webH, L.webD, 0.010 * S, 1, 2.6),
        matPrimary
    ));
    mainWeb.position.set(0, L.girderMidY, 0);
    animGroup.add(mainWeb);
    girderMeshes.push(mainWeb);

    // Web Stiffener Ribs & Bolted Splice Plates (inset from flange outer edges to guarantee zero coplanar Z-fighting)
    const ribCount = Math.max(5, Math.round(girderSpan * 1.8));
    const ribGeo = makeRoundedBox(0.042 * S, webH + 0.01 * S, L.flangeD - 0.045 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < ribCount; i++) {
        const u = ribCount > 1 ? i / (ribCount - 1) : 0.5;
        const rx = (-L.halfSpan + 0.22 * S) + u * (L.spanW - 0.44 * S);
        if (Math.abs(rx) < 0.36 * S) continue; // Keep center bay clean for SWL hazard stencil
        const rib = makeMesh(`girder_web_rib_${i + 1}`, ribGeo, matTrim);
        rib.position.set(rx, L.girderMidY, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const splicePlateGeo = makeRoundedBox(0.24 * S, webH * 0.72, 0.022 * S, 0.006 * S, 1, 2.6);
    const rivetGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.026 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const spX = sx * 0.62 * S;
        for (const sz of [-1, 1]) {
            const plate = makeMesh(`girder_splice_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, splicePlateGeo, matTrim);
            plate.position.set(spX, L.girderMidY, sz * (L.webD * 0.5 + 0.008 * S));
            animGroup.add(plate);
            for (const rx of [-0.07 * S, 0.07 * S]) {
                for (const ry of [-0.075 * S, 0.075 * S]) {
                    const riv = makeMesh(`girder_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${rx > 0 ? 1 : 0}_${ry > 0 ? 1 : 0}`, rivetGeo, matSteel);
                    riv.position.set(spX + rx, L.girderMidY + ry, sz * (L.webD * 0.5 + 0.016 * S));
                    animGroup.add(riv);
                }
            }
        }
    }
    splicePlateGeo.dispose();
    rivetGeo.dispose();

    // End-Stop Plates, Rubber Impact Bumpers & Top Strobe Beacons
    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, L.girderH + 0.02 * S, L.flangeD + 0.04 * S, 0.014 * S, 2, L.smooth));
    const bufferGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.068 * S, 0.085 * S], [0, 0.085 * S]], 12);
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]], 12);
    const beaconCoreGeo = new THREE.SphereGeometry(0.046 * S, 10, 8);
    const beaconLensGeo = new THREE.SphereGeometry(0.060 * S, 12, 8);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cap = markNamedPart(makeMesh(`girder_end_cap_${tag}`, endCapGeo, matTrim));
        cap.position.set(sx * (L.halfSpan - 0.01 * S), L.girderMidY, 0);
        animGroup.add(cap);
        girderMeshes.push(cap);

        const buf = makeMesh(`girder_rubber_bumper_${tag}`, bufferGeo, matRubber);
        buf.rotation.z = -sx * Math.PI * 0.5;
        buf.position.set(sx * (L.halfSpan + 0.01 * S), L.girderMidY, 0);
        animGroup.add(buf);

        const bBase = makeMesh(`girder_beacon_base_${tag}`, beaconBaseGeo, matTrim);
        bBase.position.set(sx * (L.halfSpan - 0.16 * S), L.girderTopY - 0.008 * S, 0);
        const bCore = makeMesh(`girder_beacon_core_${tag}`, beaconCoreGeo, matBeacon, false);
        bCore.position.set(sx * (L.halfSpan - 0.16 * S), L.girderTopY + 0.080 * S, 0);
        const bLens = makeMesh(`girder_beacon_lens_${tag}`, beaconLensGeo, matGlass, false);
        bLens.position.set(sx * (L.halfSpan - 0.16 * S), L.girderTopY + 0.082 * S, 0);
        animGroup.add(bBase, bCore, bLens);
    }
    endCapGeo.dispose();
    bufferGeo.dispose();
    beaconBaseGeo.dispose();
    beaconCoreGeo.dispose();
    beaconLensGeo.dispose();

    // 512x256 SWL Hazard Capacity Stencil Decal on Center Front Web
    const matSwlDecal = makeCanvasDecal('mat_girder_swl_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D2129';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B818';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 24, 0);
            ctx2d.lineTo(x - 10, 36);
            ctx2d.lineTo(x - 34, 36);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 36);
            ctx2d.lineTo(x + 24, h - 36);
            ctx2d.lineTo(x - 10, h);
            ctx2d.lineTo(x - 34, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#E6ECF2';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 42, w - 28, h - 84);
        ctx2d.fillStyle = '#F7F9FC';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SWL 10T', w * 0.5, h * 0.48, w - 64);
        ctx2d.fillStyle = '#F2B818';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('OVERHEAD CRANE', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.12 });
    mountSurfaceDecal('girder_swl_decal', mainWeb, matSwlDecal, [0.58 * S, 0.28 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Asymmetric Industrial Accents: Control Cabinet (-X Pier) & Festoon Power Cable (+X Side)
    const ctrlBox = markNamedPart(makeMesh(
        'girder_control_cabinet',
        makeRecessedPanel(0.28 * S, 0.42 * S, 0.18 * S, 0.032 * S, 0.035 * S, 0.010 * S, { upAxis: '+z' }),
        matTrim
    ));
    ctrlBox.position.set(-L.legX - 0.18 * S, 1.06 * S, 0.18 * S);
    animGroup.add(ctrlBox);

    const stopBtn = makeMesh('girder_estop_button', new THREE.CylinderGeometry(0.034 * S, 0.038 * S, 0.035 * S, 10), matBeacon, false);
    stopBtn.rotation.x = Math.PI * 0.5;
    stopBtn.position.set(-L.legX - 0.18 * S, 1.12 * S, 0.265 * S);
    animGroup.add(stopBtn);

    const conduitGeo = makeTaperedTube([
        [-L.legX - 0.16 * S, 1.25 * S, 0.16 * S],
        [-L.legX - 0.16 * S, 1.48 * S, 0.12 * S],
        [-L.legX - 0.04 * S, L.girderBotY + 0.04 * S, 0.06 * S]
    ], 0.022 * S, 12, 8);
    animGroup.add(makeMesh('girder_power_conduit', conduitGeo, matSteel));
    conduitGeo.dispose();

    const festoonGeo = makeTaperedTube([
        [L.legX - 0.10 * S, L.girderBotY - 0.01 * S, -0.17 * S],
        [L.legX * 0.62, L.girderBotY - 0.24 * S, -0.18 * S],
        [L.trolleyX + 0.36 * S, L.girderBotY - 0.04 * S, -0.17 * S],
        [L.trolleyX + 0.18 * S, L.girderBotY - 0.16 * S, -0.17 * S],
        [L.trolleyX, L.girderBotY - 0.09 * S, -0.14 * S]
    ], 0.018 * S, 24, 8);
    animGroup.add(makeMesh('girder_festoon_cable', festoonGeo, matRubber));
    festoonGeo.dispose();

    // 4. Optional Top Inspection Catwalk & Safety Handrail (Back-3/4 & Top-Down Detail)
    if (hasCatwalkRail) {
        const catW = L.spanW - 0.56 * S;
        const catZ = -L.flangeD * 0.5 - 0.17 * S;
        const deck = markNamedPart(makeMesh(
            'girder_catwalk_deck',
            makeRoundedBox(catW, 0.036 * S, 0.28 * S, 0.008 * S, 1, 2.6),
            matTrim
        ));
        deck.position.set(0, L.girderTopY + 0.012 * S, catZ);
        animGroup.add(deck);

        const postCount = 4;
        const postGeo = makeRoundedBox(0.034 * S, 0.42 * S, 0.034 * S, 0.007 * S, 1, 2.6);
        for (let i = 0; i < postCount; i++) {
            const px = -catW * 0.46 + (i / (postCount - 1)) * catW * 0.92;
            const post = makeMesh(`girder_rail_post_${i + 1}`, postGeo, matPrimary);
            post.position.set(px, L.girderTopY + 0.22 * S, catZ - 0.11 * S);
            animGroup.add(post);

            makeStrutBetween(
                `girder_catwalk_bracket_${i + 1}`,
                [px, L.girderBotY + 0.14 * S, -L.webD * 0.5],
                [px, L.girderTopY + 0.01 * S, catZ - 0.08 * S],
                0.026 * S,
                matTrim,
                { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
        }
        postGeo.dispose();

        const topRail = makeMesh('girder_handrail_top', makeRoundedBox(catW * 0.96, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.6), matPrimary);
        topRail.position.set(0, L.girderTopY + 0.42 * S, catZ - 0.132 * S);
        const midRail = makeMesh('girder_handrail_mid', makeRoundedBox(catW * 0.96, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.6), matPrimary);
        midRail.position.set(0, L.girderTopY + 0.24 * S, catZ - 0.132 * S);
        animGroup.add(topRail, midRail);
    }

    // 5. Motorized Hoist Trolley & Concentric Rotary Winch Mechanism
    const trolleyBody = markNamedPart(makeMesh(
        'hoist_trolley_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.28 * S, 0.52 * S, 0.022 * S, 2, L.smooth)),
        matTrim
    ));
    trolleyBody.position.set(L.trolleyX, L.girderBotY - 0.11 * S, 0);
    animGroup.add(trolleyBody);
    girderMeshes.push(trolleyBody);

    const rollerGeo = makeLatheProfile([[0, -0.028 * S], [0.062 * S, -0.028 * S], [0.062 * S, 0.028 * S], [0, 0.028 * S]], 12);
    rollerGeo.rotateX(Math.PI * 0.5);
    for (const rx of [-0.24 * S, 0.24 * S]) {
        for (const rz of [-0.21 * S, 0.21 * S]) {
            const roller = makeMesh(`hoist_roller_${rx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, rollerGeo, matSteel);
            roller.position.set(L.trolleyX + rx, L.girderBotY + 0.055 * S, rz);
            animGroup.add(roller);
        }
    }
    rollerGeo.dispose();

    // Hoist Electric Motor Cylinder & Circular Load Gauge
    const motorGeo = makeLatheProfile([
        [0, -0.15 * S], [0.11 * S, -0.15 * S], [0.125 * S, -0.11 * S],
        [0.125 * S, 0.11 * S], [0.105 * S, 0.15 * S], [0, 0.15 * S]
    ], 14);
    motorGeo.rotateZ(-Math.PI * 0.5);
    const motorMesh = markNamedPart(makeMesh('hoist_drive_motor', motorGeo, matPrimary));
    motorMesh.position.set(L.trolleyX - 0.36 * S, L.girderBotY - 0.14 * S, -0.04 * S);
    animGroup.add(motorMesh);
    motorGeo.dispose();

    const gaugeHostGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.04 * S], [0, 0.04 * S]], 16);
    gaugeHostGeo.rotateX(Math.PI * 0.5);
    const gaugeHost = makeMesh('hoist_gauge_housing', gaugeHostGeo, matSteel);
    gaugeHost.position.set(L.trolleyX + 0.20 * S, L.girderBotY - 0.12 * S, 0.255 * S);
    animGroup.add(gaugeHost);
    gaugeHostGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_hoist_load_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.75, Math.PI * 1.85);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.32);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('hoist_load_gauge_face', gaugeHost, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rotary Joint 1: Winch Cable Drum (rotor_pivot, X-axis spin, radial_x AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.trolleyX, L.drumY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumProfile = [
        [0, -0.19 * S], [L.rDrum * 1.16, -0.19 * S], [L.rDrum * 1.16, -0.155 * S],
        [L.rDrum * 0.94, -0.15 * S], [L.rDrum, -0.10 * S], [L.rDrum * 0.94, -0.05 * S],
        [L.rDrum, 0], [L.rDrum * 0.94, 0.05 * S], [L.rDrum, 0.10 * S],
        [L.rDrum * 0.94, 0.15 * S], [L.rDrum * 1.16, 0.155 * S], [L.rDrum * 1.16, 0.19 * S], [0, 0.19 * S]
    ];
    const drumGeo = makeLatheProfile(drumProfile, 16);
    drumGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('hoist_winch_drum', drumGeo, matDrum)));
    drumGeo.dispose();

    // Rotary Joint 2: External Reduction Spur Gear (gear_pivot, Z-axis spin, radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.trolleyX - 0.18 * S, L.girderBotY - 0.14 * S, 0.28 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46),
        0.065 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('hoist_reduction_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.055 * S], [0.052 * S, -0.055 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('hoist_gear_hub', gearHubGeo, matTrim));
    gearHubGeo.dispose();

    // 6. Dual Wire Cables, Hazard Sheave Pulley Block & Forged Lifting Hook
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `hoist_wire_cable_${sx > 0 ? 'l' : 'r'}`,
            [L.trolleyX + sx * 0.075 * S, L.drumY, 0],
            [L.trolleyX + sx * 0.075 * S, L.hookBlockY + 0.08 * S, 0],
            0.014 * S,
            matSteel,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const hookBlock = markNamedPart(makeMesh(
        'hoist_sheave_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.18 * S, 0.024 * S, 2, L.smooth)),
        matPrimary
    ));
    hookBlock.position.set(L.trolleyX, L.hookBlockY, 0);
    animGroup.add(hookBlock);

    const hookShank = makeMesh('hoist_hook_shank', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.10 * S], [0, 0.10 * S]], 10), matSteel);
    hookShank.position.set(L.trolleyX, L.hookBlockY - 0.19 * S, 0);
    animGroup.add(hookShank);

    const hookCurveGeo = makeTaperedTube([
        [L.trolleyX, L.hookBlockY - 0.16 * S, 0],
        [L.trolleyX + 0.01 * S, L.hookTipY + 0.08 * S, 0],
        [L.trolleyX + 0.08 * S, L.hookTipY + 0.01 * S, 0],
        [L.trolleyX + 0.02 * S, L.hookTipY - 0.04 * S, 0],
        [L.trolleyX - 0.075 * S, L.hookTipY + 0.01 * S, 0],
        [L.trolleyX - 0.095 * S, L.hookTipY + 0.09 * S, 0]
    ], [0.030 * S, 0.034 * S, 0.036 * S, 0.034 * S, 0.026 * S, 0.018 * S], 18, 10);
    animGroup.add(markNamedPart(makeMesh('hoist_forged_hook', hookCurveGeo, matSteel)));
    hookCurveGeo.dispose();

    makeStrutBetween(
        'hoist_hook_latch',
        [L.trolleyX + 0.005 * S, L.hookTipY + 0.12 * S, 0],
        [L.trolleyX - 0.085 * S, L.hookTipY + 0.085 * S, 0],
        0.011 * S,
        matPrimary,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    // 7. Optional Suspended Structural Steel I-Beam Girder Load & Twin Sling Chains
    if (hasSuspendedBeam) {
        const lbLen = L.loadBeamLen;
        const lbH = 0.25 * S;
        const lbFlangeH = 0.044 * S;
        const lbFlangeD = 0.22 * S;
        const shackleX = lbLen * 0.30;

        const lbTop = markNamedPart(makeMesh(
            'load_girder_flange_top',
            bakeConvexEdgeHighlight(makeRoundedBox(lbLen, lbFlangeH, lbFlangeD, 0.010 * S, 2, L.smooth)),
            matLoadBeam
        ));
        lbTop.position.set(L.trolleyX, L.loadBeamY + lbH * 0.5 - lbFlangeH * 0.5, 0);

        const lbBot = makeMesh(
            'load_girder_flange_bot',
            bakeConvexEdgeHighlight(makeRoundedBox(lbLen, lbFlangeH, lbFlangeD, 0.010 * S, 2, L.smooth)),
            matLoadBeam
        );
        lbBot.position.set(L.trolleyX, L.loadBeamY - lbH * 0.5 + lbFlangeH * 0.5, 0);

        const lbWeb = makeMesh(
            'load_girder_web',
            makeRoundedBox(lbLen - 0.04 * S, lbH - lbFlangeH * 1.5, 0.072 * S, 0.006 * S, 1, 2.6),
            matLoadBeam
        );
        lbWeb.position.set(L.trolleyX, L.loadBeamY, 0);
        animGroup.add(lbTop, lbBot, lbWeb);

        const lbRibGeo = makeRoundedBox(0.028 * S, lbH - lbFlangeH * 1.4, lbFlangeD - 0.03 * S, 0.005 * S, 1, 2.6);
        const clampGeo = makeRoundedBox(0.11 * S, 0.085 * S, 0.14 * S, 0.012 * S, 1, 2.6);
        for (const sx of [-1, 1]) {
            const cX = L.trolleyX + sx * shackleX;
            const clampMesh = makeMesh(`load_lifting_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matTrim);
            clampMesh.position.set(cX, L.loadBeamY + lbH * 0.5 + 0.02 * S, 0);
            animGroup.add(clampMesh);

            const rib = makeMesh(`load_girder_rib_${sx > 0 ? 'l' : 'r'}`, lbRibGeo, matTrim);
            rib.position.set(cX, L.loadBeamY, 0);
            animGroup.add(rib);

            makeStrutBetween(
                `load_sling_chain_${sx > 0 ? 'l' : 'r'}`,
                [L.trolleyX + sx * 0.02 * S, L.hookTipY + 0.005 * S, 0],
                [cX, L.loadBeamY + lbH * 0.5 + 0.03 * S, 0],
                0.016 * S,
                matSteel,
                { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
        }
        lbRibGeo.dispose();
        clampGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.halfSpan, L.girderMidY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.halfSpan, L.girderMidY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', animGroup, [L.trolleyX, L.hookTipY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(pierMeshesL, { name: 'col_pier_left', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(pierMeshesR, { name: 'col_pier_right', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(girderMeshes, { name: 'col_girder_overhead', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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