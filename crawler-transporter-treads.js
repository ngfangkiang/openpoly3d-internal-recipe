// Asset: crawler_transporter_treads | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Dual-track spaceport crawler transporter bogie with concentric drive sprockets,
// rotary steering slew pedestal, hydraulic leveling jacks, and industrial stencils.

export const meta = {
    id: 'crawler_transporter_treads',
    name: 'Crawler Transporter Treads',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'tracked_bogie'],
    sceneTags: ['crawler', 'transporter', 'treads', 'spaceport', 'launch_pad', 'machinery', 'tracked', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spaceport_slate', options: ['spaceport_slate', 'hazard_amber', 'lunar_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trackLength: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.0, step: 0.2 },
        grouserCount: { type: 'number', group: 'structure', default: 12, min: 10, max: 14, step: 2 },
        hasJackingJacks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spaceport Slate Bogie',
            values: { colorway: 'spaceport_slate', accentColor: '', trackLength: 3.4, grouserCount: 12, hasJackingJacks: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Service Treads',
            values: { colorway: 'lunar_titanium', accentColor: '', trackLength: 2.8, grouserCount: 10, hasJackingJacks: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Saturn-Class Bogie',
            values: { colorway: 'hazard_amber', accentColor: '', trackLength: 4.0, grouserCount: 14, hasJackingJacks: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Rollout Telemetry',
            values: { colorway: 'spaceport_slate', accentColor: '#00E5FF', trackLength: 3.6, grouserCount: 14, hasJackingJacks: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile Utility Treads',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', trackLength: 3.2, grouserCount: 10, hasJackingJacks: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mobile_launch_tower', 'rocket_service_umbilical', 'spaceport_fuel_manifold', 'lunar_cargo_rover'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        buildTrackAssembly, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spaceport_slate', 'hazard_amber', 'lunar_titanium'], 'spaceport_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trackLength = clamp(options.trackLength, 2.8, 4.0, 3.4);
    const grouserCount = clampInt(options.grouserCount, 10, 14, 12);
    const hasJackingJacks = options.hasJackingJacks !== undefined ? Boolean(options.hasJackingJacks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, trackLength, grouserCount, hasJackingJacks, nightMode, scale: S });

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
        spaceport_slate: {
            frame: '#5A6470',
            trim: '#353C46',
            belt: '#2A2F38',
            pad: '#464D58',
            sprocket: '#B8C4D0',
            turntable: '#D4A24C',
            glow: '#FF9E2C'
        },
        hazard_amber: {
            frame: '#C98A2E',
            trim: '#323842',
            belt: '#262B33',
            pad: '#444B54',
            sprocket: '#C4CDD6',
            turntable: '#D8B05C',
            glow: '#FF3B6B'
        },
        lunar_titanium: {
            frame: '#9AA4B0',
            trim: '#3E4652',
            belt: '#2B303A',
            pad: '#565E6A',
            sprocket: '#D4DCE4',
            turntable: '#B8C4D0',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spaceport_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfTrackSpan = (trackLength * 0.5) * S;
    const rSprocket = 0.44 * S;
    const beltThick = 0.085 * S;
    const axleY = rSprocket + beltThick + 0.03 * S;
    const trackHalfX = 1.08 * S;
    const beltW = 0.72 * S;
    const bridgeW = trackHalfX * 2 - beltW * 0.45;
    const bridgeH = 0.52 * S;
    const bridgeD = Math.min(trackLength * 0.56, 2.05) * S;
    const bridgeY = axleY + 0.14 * S;
    const deckTopY = bridgeY + bridgeH * 0.5;
    const pedestalH = 0.24 * S;
    const rTurntable = 0.54 * S;
    const turntableY = deckTopY + pedestalH;

    const L = strictLayout({
        S,
        zFront: halfTrackSpan - rSprocket,
        zRear: -(halfTrackSpan - rSprocket),
        rSprocket,
        rRoller: 0.145 * S,
        rTurntable,
        rJack: 0.105 * S,
        rBeacon: 0.068 * S,
        beltThick,
        beltW,
        axleY,
        trackHalfX,
        bridgeW,
        bridgeH,
        bridgeD,
        bridgeY,
        deckTopY,
        pedestalH,
        turntableY,
        sideFrameW: 0.24 * S,
        sideFrameH: 0.44 * S,
        sideFrameD: (halfTrackSpan - rSprocket) * 1.96,
        grouserCount,
        hasJackingJacks
    });

    const matFrame = makeMat('mat_crawler_frame', 'primary_surface', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.36,
        hdrMetalness: 0.64,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_crawler_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.48,
        metalness: 0.32,
        hdrMetalness: 0.58,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matTrackBelt = makeMat('mat_crawler_belt', 'stone_mineral', {
        color: pal.belt,
        roughness: 0.88,
        metalness: 0.05,
        microKind: 'rubber'
    });
    const matTrackPad = makeMat('mat_crawler_pad', 'metal_hardware', {
        color: pal.pad,
        roughness: 0.56,
        metalness: 0.44,
        hdrMetalness: 0.72,
        microKind: 'metal'
    });
    const matSprocket = makeMat('mat_crawler_sprocket', 'metal_hardware', {
        color: pal.sprocket,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matTurntable = makeMat('mat_crawler_turntable', 'metal_hardware', {
        color: pal.turntable,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_crawler_chrome', 'metal_hardware', {
        color: '#DCE4EC',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_crawler_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.60 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spaceport_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crawler_frame) matByName.mat_crawler_frame.color.set(p.frame);
        if (matByName.mat_crawler_trim) matByName.mat_crawler_trim.color.set(p.trim);
        if (matByName.mat_crawler_belt) matByName.mat_crawler_belt.color.set(p.belt);
        if (matByName.mat_crawler_pad) matByName.mat_crawler_pad.color.set(p.pad);
        if (matByName.mat_crawler_sprocket) matByName.mat_crawler_sprocket.color.set(p.sprocket);
        if (matByName.mat_crawler_turntable) matByName.mat_crawler_turntable.color.set(p.turntable);
        if (matByName.mat_crawler_beacon) {
            matByName.mat_crawler_beacon.color.set(g);
            setDayEmissive(matByName.mat_crawler_beacon, g, 0.30);
            setNightEmissive(matByName.mat_crawler_beacon, g, 1.60);
        }
    });

    const matSideStencil = makeCanvasDecal('mat_crawler_side_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#E5A93C';
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h - 16);
            ctx2d.lineTo(i * 44 + 22, h - 16);
            ctx2d.lineTo(i * 44 + 44, h - 54);
            ctx2d.lineTo(i * 44 + 22, h - 54);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 52px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CT-2 BOGIE', w * 0.5, 92, w - 64);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('MAX LOAD 2700 MT', w * 0.5, 134, w - 64);
    }, { width: 512, height: 224, transparent: true, roughness: 0.42, metalness: 0.15 });

    const matGauge = makeCanvasDecal('mat_crawler_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#56A846';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.8, Math.PI * 1.65);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.65, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HYD PSI', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.20
    });

    const matSlewDial = makeCanvasDecal('mat_crawler_slew_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            const r0 = i % 6 === 0 ? w * 0.28 : w * 0.34;
            const r1 = w * 0.40;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * r0, h * 0.5 + Math.sin(a) * r0);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * r1, h * 0.5 + Math.sin(a) * r1);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SLEW', w * 0.5, h * 0.47, w * 0.48);
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillStyle = '#E5A93C';
        ctx2d.fillText('000 DEG', w * 0.5, h * 0.58, w * 0.48);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.25 });

    // Shared geometries for repeated mechanical parts
    const sprocketCogGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(12, L.rSprocket * 0.94, L.rSprocket * 0.78, 0.48), L.beltW * 0.84, 0.016 * S, { axis: 'x', bevelSegments: 1 })
    );
    const sprocketHubGeo = makeLatheProfile([
        [0, -L.beltW * 0.46],
        [L.rSprocket * 0.46, -L.beltW * 0.46],
        [L.rSprocket * 0.52, -L.beltW * 0.36],
        [L.rSprocket * 0.52, L.beltW * 0.36],
        [L.rSprocket * 0.46, L.beltW * 0.46],
        [0, L.beltW * 0.46]
    ], 14);
    sprocketHubGeo.rotateZ(Math.PI * 0.5);

    const rollerGeo = makeLatheProfile([
        [0, -L.beltW * 0.40],
        [L.rRoller * 1.06, -L.beltW * 0.40],
        [L.rRoller * 1.06, -L.beltW * 0.30],
        [L.rRoller, -L.beltW * 0.26],
        [L.rRoller, L.beltW * 0.26],
        [L.rRoller * 1.06, L.beltW * 0.30],
        [L.rRoller * 1.06, L.beltW * 0.40],
        [0, L.beltW * 0.40]
    ], 12);
    rollerGeo.rotateZ(Math.PI * 0.5);

    const gearboxGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.24 * S, 0.08 * S],
        [0.19 * S, 0.14 * S],
        [0.19 * S, 0.24 * S],
        [0.12 * S, 0.27 * S],
        [0, 0.27 * S]
    ], 14);

    const scraperGeo = makeRoundedBox(L.beltW * 0.78, 0.12 * S, 0.10 * S, 0.016 * S, 1, 2.5);

    const trackColTargets = [];

    // 1. Dual Track Assemblies (Left +X, Right -X)
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trackX = sgn * L.trackHalfX;
        const trackUnit = makeGroup(`track_unit_${tag}`);
        trackUnit.position.set(trackX, 0, 0);
        animGroup.add(trackUnit);
        trackColTargets.push(trackUnit);

        const trackBeltGroup = markNamedPart(buildTrackAssembly(
            `crawler_track_${tag}`,
            trackUnit,
            L.zFront,
            L.zRear,
            L.axleY,
            L.rSprocket,
            L.beltW,
            L.beltThick,
            L.grouserCount,
            matTrackBelt,
            matTrackPad
        ));
        trackBeltGroup.name = `crawler_track_${tag}`;

        // Heavy side-frame girder inside the track loop
        const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beltW * 0.72, L.sideFrameH, L.sideFrameD, 0.032 * S, 2, 2.45));
        const girder = markNamedPart(makeMesh(`track_girder_${tag}`, girderGeo, matFrame));
        girder.position.set(0, L.axleY, 0);
        trackUnit.add(girder);
        girderGeo.dispose();

        // Outer armored side beam with stencil
        const outerBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideFrameW, L.sideFrameH * 0.76, L.sideFrameD * 0.78, 0.024 * S, 2, 2.5));
        const outerBeam = markNamedPart(makeMesh(`track_side_armor_${tag}`, outerBeamGeo, matTrim));
        outerBeam.position.set(sgn * (L.beltW * 0.36 + L.sideFrameW * 0.34), L.axleY + 0.02 * S, 0);
        trackUnit.add(outerBeam);
        outerBeamGeo.dispose();

        mountSurfaceDecal(`crawler_stencil_${tag}`, outerBeam, matSideStencil, [L.sideFrameD * 0.56, L.sideFrameH * 0.54], {
            face: sgn > 0 ? '+x' : '-x',
            surfaceOffset: 0.005 * S,
            parent: trackUnit
        });

        // Front & Rear Concentric Drive Sprocket Pivots
        for (const endTag of ['f', 'r']) {
            const zPos = endTag === 'f' ? L.zFront : L.zRear;
            const pivotName = (tag === 'l' && endTag === 'f') ? 'gear_pivot' : `gear_${tag}${endTag}_pivot`;
            const spPivot = markNamedPart(mountPivotAtLocal(pivotName, trackUnit, [0, L.axleY, zPos], {
                role: 'wheel_roll',
                order: 'XYZ',
                axes: ['x'],
                limitsDeg: { x: [-360, 360] },
                idleMotion: { spinRpm: 10, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
            }));
            spPivot.add(makeMesh(`sprocket_cog_${tag}_${endTag}`, sprocketCogGeo, matSprocket));
            spPivot.add(makeMesh(`sprocket_hub_${tag}_${endTag}`, sprocketHubGeo, matTrim));
        }

        // Rear Planetary Final-Drive Gearbox Housing (distinct rear silhouette)
        const gb = markNamedPart(makeMesh(`final_drive_gearbox_${tag}`, gearboxGeo, matTrim));
        gb.rotation.z = -sgn * Math.PI * 0.5;
        gb.position.set(sgn * (L.beltW * 0.42), L.axleY, L.zRear);
        trackUnit.add(gb);

        // Lower Road Rollers (4) + Upper Return Rollers (2)
        const rollerSpan = (L.zFront - L.zRear) * 0.68;
        for (let i = 0; i < 4; i++) {
            const t = i / 3 - 0.5;
            const rMesh = makeMesh(`road_roller_${tag}_${i + 1}`, rollerGeo, matSprocket);
            rMesh.position.set(0, L.axleY - L.rSprocket + L.rRoller + 0.02 * S, t * rollerSpan);
            trackUnit.add(rMesh);
        }
        for (const uz of [-0.28, 0.28]) {
            const uMesh = makeMesh(`return_roller_${tag}_${uz > 0 ? 'f' : 'r'}`, rollerGeo, matTrim);
            uMesh.scale.set(1, 0.72, 0.72);
            uMesh.position.set(0, L.axleY + L.rSprocket - L.rRoller * 0.75 - 0.02 * S, uz * (L.zFront - L.zRear));
            trackUnit.add(uMesh);
        }

        // Front & Rear Gravel Scraper Guards
        for (const sz of [1, -1]) {
            const scraper = makeMesh(`gravel_scraper_${tag}_${sz > 0 ? 'f' : 'r'}`, scraperGeo, matTrim);
            scraper.position.set(0, L.axleY - L.rSprocket * 0.32, sz * (halfTrackSpan + 0.04 * S));
            scraper.rotation.x = sz * 0.32;
            trackUnit.add(scraper);
        }
    }

    sprocketCogGeo.dispose();
    sprocketHubGeo.dispose();
    rollerGeo.dispose();
    gearboxGeo.dispose();
    scraperGeo.dispose();

    // 2. Central Equalizer Bridge & Cross-Box Girders
    const bridgeGroup = makeGroup('equalizer_bridge_group');
    animGroup.add(bridgeGroup);

    const bridgeCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.04 * S, 2, 2.45));
    const bridgeCore = markNamedPart(makeMesh('crawler_equalizer_bridge', bridgeCoreGeo, matFrame));
    bridgeCore.position.set(0, L.bridgeY, 0);
    bridgeGroup.add(bridgeCore);
    bridgeCoreGeo.dispose();

    // Heavy Axle Trunnion Beams penetrating into both track girders
    const axleBeamGeo = makeRoundedBox(L.trackHalfX * 2.04, 0.24 * S, 0.30 * S, 0.025 * S, 2, 2.5);
    for (const sz of [-1, 1]) {
        const beam = makeMesh(`cross_axle_beam_${sz > 0 ? 'f' : 'r'}`, axleBeamGeo, matTrim);
        beam.position.set(0, L.axleY, sz * (L.bridgeD * 0.32));
        bridgeGroup.add(beam);
    }
    axleBeamGeo.dispose();

    // Front & Rear Recessed Service Bays + Hydraulic Pipe Ports
    const bayGeo = makeRecessedPanel(L.bridgeW * 0.56, L.bridgeH * 0.58, 0.12 * S, 0.06 * S, 0.06 * S, 0.012 * S, { face: '+z' });
    const frontBay = markNamedPart(makeMesh('bridge_service_bay_f', bayGeo, matTrim));
    frontBay.position.set(0, L.bridgeY, L.bridgeD * 0.5 + 0.02 * S);
    bridgeGroup.add(frontBay);

    const rearBay = markNamedPart(makeMesh('bridge_service_bay_r', bayGeo, matTrim));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.bridgeY, -L.bridgeD * 0.5 - 0.02 * S);
    bridgeGroup.add(rearBay);
    bayGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.06 * S, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.04 * S],
        [0.105 * S, 0.04 * S],
        [0.105 * S, 0.16 * S],
        [0.06 * S, 0.16 * S]
    ], 14);
    flangeGeo.rotateX(Math.PI * 0.5);

    const portF = markNamedPart(makeMesh('hydraulic_port_f', flangeGeo, matChrome));
    portF.position.set(0.24 * S, L.bridgeY, L.bridgeD * 0.5 + 0.03 * S);
    bridgeGroup.add(portF);

    const portR = markNamedPart(makeMesh('hydraulic_port_r', flangeGeo, matChrome));
    portR.rotation.y = Math.PI;
    portR.position.set(-0.24 * S, L.bridgeY, -L.bridgeD * 0.5 - 0.03 * S);
    bridgeGroup.add(portR);
    flangeGeo.dispose();

    // Top Deck Non-Slip Catwalk Strips
    const catwalkGeo = makeRoundedBox(L.bridgeW * 0.88, 0.036 * S, 0.24 * S, 0.008 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
        const cw = makeMesh(`deck_catwalk_${sz > 0 ? 'f' : 'r'}`, catwalkGeo, matTrackPad);
        cw.position.set(0, L.deckTopY + 0.014 * S, sz * (L.bridgeD * 0.39));
        bridgeGroup.add(cw);
    }
    catwalkGeo.dispose();

    // 3. Central Steering Slew Pedestal & Rotary Turntable (rotor_pivot)
    const pedBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rTurntable * 1.18, 0],
        [L.rTurntable * 1.12, L.pedestalH * 0.35],
        [L.rTurntable * 0.96, L.pedestalH * 0.55],
        [L.rTurntable * 0.96, L.pedestalH],
        [0, L.pedestalH]
    ], 20);
    const pedBase = markNamedPart(makeMesh('slew_pedestal_base', pedBaseGeo, matTrim));
    pedBase.position.set(0, L.deckTopY - 0.015 * S, 0);
    bridgeGroup.add(pedBase);
    pedBaseGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.turntableY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(18, L.rTurntable, L.rTurntable * 0.88, 0.50), 0.11 * S, 0.014 * S, { axis: 'y', bevelSegments: 1 })
    );
    const slewGear = markNamedPart(makeMesh('slew_bearing_ring', slewGearGeo, matTurntable));
    slewGear.position.set(0, 0.055 * S, 0);
    rotorPivot.add(slewGear);
    slewGearGeo.dispose();

    const slewCapGeo = makeLatheProfile([
        [0, 0.10 * S],
        [L.rTurntable * 0.84, 0.10 * S],
        [L.rTurntable * 0.80, 0.18 * S],
        [0, 0.18 * S]
    ], 20);
    const slewCap = markNamedPart(makeMesh('slew_bearing_cap', slewCapGeo, matFrame));
    rotorPivot.add(slewCap);
    slewCapGeo.dispose();

    mountSurfaceDecal('slew_degree_dial', slewCap, matSlewDial, [L.rTurntable * 1.42, L.rTurntable * 1.42], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: rotorPivot
    });

    // 4 Heavy Load-Transfer Mounting Lugs on the rotary slew ring
    const lugGeo = makeRoundedBox(0.16 * S, 0.10 * S, 0.16 * S, 0.018 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const lug = makeMesh(`slew_mount_lug_${i + 1}`, lugGeo, matTurntable);
        lug.position.set(Math.cos(ang) * L.rTurntable * 0.64, 0.21 * S, Math.sin(ang) * L.rTurntable * 0.64);
        lug.rotation.y = -ang;
        rotorPivot.add(lug);
    }
    lugGeo.dispose();

    // 4. Asymmetric Telemetry Control Console & Status Beacon (strictly outside rotor_pivot sweep)
    const consoleX = L.bridgeW * 0.42;
    const consoleZ = L.bridgeD * 0.36;
    const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.24 * S, 0.022 * S, 2, 2.5));
    const consoleBox = markNamedPart(makeMesh('telemetry_control_box', consoleGeo, matTrim));
    consoleBox.position.set(consoleX, L.deckTopY + 0.15 * S, consoleZ);
    bridgeGroup.add(consoleBox);
    consoleGeo.dispose();

    mountSurfaceDecal('hydraulic_pressure_gauge', consoleBox, matGauge, [0.18 * S, 0.18 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: bridgeGroup
    });

    const gaugeBezelGeo = new THREE.TorusGeometry(0.095 * S, 0.012 * S, 8, 16);
    const gaugeBezel = makeMesh('gauge_bezel_ring', gaugeBezelGeo, matTurntable);
    gaugeBezel.position.set(consoleX, L.deckTopY + 0.15 * S, consoleZ + 0.125 * S);
    bridgeGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const beaconMastH = hasJackingJacks ? 0.34 * S : 0.10 * S;
    const beaconBaseGeo = makeLatheProfile([
        [0, 0],
        [0.065 * S, 0],
        [0.045 * S, 0.04 * S],
        [0.028 * S, 0.04 * S],
        [0.028 * S, beaconMastH],
        [0.058 * S, beaconMastH + 0.03 * S],
        [0, beaconMastH + 0.03 * S]
    ], 12);
    const beaconBase = makeMesh('status_beacon_mast', beaconBaseGeo, matTrim);
    beaconBase.position.set(consoleX, L.deckTopY + 0.30 * S, consoleZ);
    bridgeGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconLens = markNamedPart(makeMesh('status_beacon_lens', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false));
    beaconLens.position.set(consoleX, L.deckTopY + 0.35 * S + beaconMastH, consoleZ);
    bridgeGroup.add(beaconLens);

    // Asymmetric Right-Side Access Ladder (opposite console for visual balance)
    const ladderX = -L.bridgeW * 0.44;
    const ladderZ = L.bridgeD * 0.5 + 0.05 * S;
    for (const dx of [-0.11 * S, 0.11 * S]) {
        makeStrutBetween(
            `access_ladder_rail_${dx > 0 ? 'l' : 'r'}`,
            [ladderX + dx, L.axleY - 0.14 * S, ladderZ],
            [ladderX + dx, L.deckTopY + 0.12 * S, ladderZ],
            0.016 * S,
            matTurntable,
            { embed: 0.01 * S, parent: bridgeGroup }
        );
    }
    for (let r = 0; r < 4; r++) {
        const ry = L.axleY - 0.06 * S + r * 0.14 * S;
        makeStrutBetween(
            `access_ladder_rung_${r + 1}`,
            [ladderX - 0.11 * S, ry, ladderZ],
            [ladderX + 0.11 * S, ry, ladderZ],
            0.012 * S,
            matChrome,
            { embed: 0.006 * S, parent: bridgeGroup }
        );
    }

    // 5. Optional Heavy Hydraulic Jacking / Leveling Cylinders (structure knob)
    if (L.hasJackingJacks) {
        const jackBarrelGeo = makeLatheProfile([
            [0, 0],
            [L.rJack * 1.15, 0],
            [L.rJack * 1.15, 0.06 * S],
            [L.rJack, 0.08 * S],
            [L.rJack, 0.56 * S],
            [L.rJack * 1.16, 0.58 * S],
            [L.rJack * 1.16, 0.64 * S],
            [0, 0.64 * S]
        ], 14);
        const jackRodGeo = makeLatheProfile([
            [0, 0],
            [L.rJack * 0.62, 0],
            [L.rJack * 0.62, 0.24 * S],
            [L.rJack * 0.92, 0.26 * S],
            [L.rJack * 0.92, 0.30 * S],
            [0, 0.30 * S]
        ], 12);
        const bracketGeo = makeRoundedBox(0.24 * S, 0.18 * S, 0.24 * S, 0.02 * S, 1, 2.5);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const jTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'r'}`;
                const jx = sx * (L.bridgeW * 0.45);
                const jz = sz * (L.bridgeD * 0.44);

                const brk = makeMesh(`jack_bracket_${jTag}`, bracketGeo, matTrim);
                brk.position.set(jx, L.bridgeY + 0.06 * S, jz);
                bridgeGroup.add(brk);

                const barrel = markNamedPart(makeMesh(`jack_cylinder_${jTag}`, jackBarrelGeo, matFrame));
                barrel.position.set(jx, L.bridgeY - 0.22 * S, jz);
                bridgeGroup.add(barrel);

                const rod = makeMesh(`jack_piston_rod_${jTag}`, jackRodGeo, matChrome);
                rod.position.set(jx, L.bridgeY + 0.40 * S, jz);
                bridgeGroup.add(rod);
            }
        }
        jackBarrelGeo.dispose();
        jackRodGeo.dispose();
        bracketGeo.dispose();

        // Twin Front & Rear Amber Clearance Marker Lamps
        const lampGeo = makeRoundedBox(0.14 * S, 0.055 * S, 0.04 * S, 0.012 * S, 1, 2.6);
        for (const sz of [-1, 1]) {
            const lamp = makeMesh(`clearance_lamp_${sz > 0 ? 'f' : 'r'}`, lampGeo, matGlow, false);
            lamp.position.set(-0.24 * S * sz, L.bridgeY + 0.16 * S, sz * (L.bridgeD * 0.5 + 0.05 * S));
            bridgeGroup.add(lamp);
        }
        lampGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0.24 * S, L.bridgeY, L.bridgeD * 0.5 + 0.19 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.24 * S, L.bridgeY, -L.bridgeD * 0.5 - 0.19 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', rotorPivot, [0, 0.26 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(trackColTargets[0], { name: 'col_track_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(trackColTargets[1], { name: 'col_track_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(bridgeGroup, { name: 'col_bridge_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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