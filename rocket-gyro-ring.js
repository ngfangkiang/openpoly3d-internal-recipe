// Asset: rocket_gyro_ring | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Concentric 3-axis rocket attitude-control gyroscope ring assembly on aerospace test plinth.

export const meta = {
    id: 'rocket_gyro_ring',
    name: 'Rocket Gyro Ring',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'attitude_stabilizer'],
    sceneTags: ['rocket', 'gyro', 'gimbal', 'space', 'aerospace', 'machinery', 'thruster', 'ring'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'kerbal_orange', 'deep_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stabilizerCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasVernierPods: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Attitude Gyro',
            values: { colorway: 'orbital_white', accentColor: '', stabilizerCount: 6, hasVernierPods: true, hasTelemetryConsole: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Gimbal Core',
            values: { colorway: 'deep_titanium', accentColor: '', stabilizerCount: 4, hasVernierPods: false, hasTelemetryConsole: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Booster Stabilizer',
            values: { colorway: 'kerbal_orange', accentColor: '', stabilizerCount: 8, hasVernierPods: true, hasTelemetryConsole: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Active',
            values: { colorway: 'deep_titanium', accentColor: '#00E5FF', stabilizerCount: 6, hasVernierPods: true, hasTelemetryConsole: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped Test Bench',
            values: { colorway: 'kerbal_orange', accentColor: '#FF9E2C', stabilizerCount: 8, hasVernierPods: false, hasTelemetryConsole: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_thruster_cluster', 'cryo_fuel_manifold', 'launch_telemetry_dish', 'docking_clamp_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'kerbal_orange', 'deep_titanium'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stabilizerCount = clampInt(options.stabilizerCount, 4, 8, 6);
    const hasVernierPods = options.hasVernierPods !== undefined ? Boolean(options.hasVernierPods) : true;
    const hasTelemetryConsole = options.hasTelemetryConsole !== undefined ? Boolean(options.hasTelemetryConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stabilizerCount, hasVernierPods, hasTelemetryConsole, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { housing: '#E4EAF0', frame: '#3A414A', outerRing: '#B8C4D0', innerRing: '#D4A24C', rotor: '#DCE4EC', base: '#252A33', glow: '#00E5FF' },
        kerbal_orange: { housing: '#D96B27', frame: '#353C46', outerRing: '#C8D0D8', innerRing: '#D4A24C', rotor: '#B8C4D0', base: '#262930', glow: '#FF9E2C' },
        deep_titanium: { housing: '#4A5568', frame: '#2D343E', outerRing: '#8F9EAD', innerRing: '#D4A24C', rotor: '#CFD8E3', base: '#1E222A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.72 * S,
        baseH: 0.20 * S,
        baseD: 1.18 * S,
        stanchionX: 0.78 * S,
        stanchionW: 0.18 * S,
        stanchionD: 0.34 * S,
        rOuter: 0.56 * S,
        rOuterTube: 0.048 * S,
        rInner: 0.40 * S,
        rInnerTube: 0.036 * S,
        rRotor: 0.25 * S,
        centerY: 0.96 * S,
        portX: 0.96 * S,
        portY: 0.28 * S,
        stabilizerCount,
        hasVernierPods,
        hasTelemetryConsole
    });

    const matBase = makeMat('mat_gyro_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_gyro_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.32, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_gyro_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matOuterRing = makeMat('mat_gyro_outer_ring', 'metal_hardware', {
        color: pal.outerRing, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matInnerRing = makeMat('mat_gyro_inner_ring', 'metal_hardware', {
        color: pal.innerRing, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRotor = makeMat('mat_gyro_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_gyro_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gyro_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gyro_housing) matByName.mat_gyro_housing.color.set(p.housing);
        if (matByName.mat_gyro_frame) matByName.mat_gyro_frame.color.set(p.frame);
        if (matByName.mat_gyro_outer_ring) matByName.mat_gyro_outer_ring.color.set(p.outerRing);
        if (matByName.mat_gyro_inner_ring) matByName.mat_gyro_inner_ring.color.set(p.innerRing);
        if (matByName.mat_gyro_rotor) matByName.mat_gyro_rotor.color.set(p.rotor);
        if (matByName.mat_gyro_base) matByName.mat_gyro_base.color.set(p.base);
        if (matByName.mat_gyro_emissive) {
            matByName.mat_gyro_emissive.color.set(g);
            setDayEmissive(matByName.mat_gyro_emissive, g, 0.32);
            setNightEmissive(matByName.mat_gyro_emissive, g, 1.55);
        }
    });

    // Primary Base Plinth & Corner Anchor Feet
    const baseSlab = markNamedPart(makeMesh(
        'gyro_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, 2.45)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const upperDeck = makeMesh(
        'gyro_upper_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.90, 0.055 * S, L.baseD * 0.84, 0.018 * S, 2, 2.5)),
        matFrame
    );
    upperDeck.position.set(0, L.baseH + 0.022 * S, 0);
    animGroup.add(upperDeck);

    const footGeo = makeRoundedBox(0.22 * S, 0.07 * S, 0.22 * S, 0.020 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.026 * S], [0.026 * S, 0.034 * S], [0, 0.034 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`gyro_anchor_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFrame);
            foot.position.set(sx * (L.baseW * 0.44), 0.035 * S, sz * (L.baseD * 0.42));
            animGroup.add(foot);
            const bolt = makeMesh(`gyro_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matInnerRing);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH - 0.004 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    // Side Propellant / Coolant Manifold Flanges (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.036 * S], [0.095 * S, 0.036 * S],
        [0.095 * S, 0.14 * S], [0.12 * S, 0.14 * S], [0.12 * S, 0.17 * S], [0, 0.17 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`gyro_manifold_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.baseW * 0.46), L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Rear Heat-Sink Bulkhead & Cooling Fins (back_34 & top_down detail)
    const rearBulkhead = markNamedPart(makeMesh(
        'gyro_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.24 * S, 0.20 * S, 0.025 * S, 2, 2.5)),
        matHousing
    ));
    rearBulkhead.position.set(0, L.baseH + 0.13 * S, -L.baseD * 0.36);
    animGroup.add(rearBulkhead);

    const finGeo = makeRoundedBox(0.028 * S, 0.18 * S, 0.09 * S, 0.007 * S, 1, 2.6);
    for (let i = 0; i < 6; i++) {
        const fx = (-0.30 + i * 0.12) * S;
        const fin = makeMesh(`gyro_radiator_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(fx, L.baseH + 0.13 * S, -L.baseD * 0.47);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matRearStencil = makeCanvasDecal('mat_gyro_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(10 + i * 42, 8, 22, 16);
        }
        ctx2d.fillStyle = '#E4EAF0';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RCS-GYRO 04', w * 0.5, 76, w * 0.88);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('3-AXIS INERTIAL', w * 0.5, 108, w * 0.88);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.15 });
    mountSurfaceDecal('gyro_rear_stencil_plate', rearBulkhead, matRearStencil, [0.38 * S, 0.16 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Twin Gimbal Yoke Stanchion Towers
    const stanchionH = L.centerY - L.baseH + 0.08 * S;
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanchionW, stanchionH, L.stanchionD, 0.030 * S, 2, 2.45, 0.78));
    const capGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.08 * S], [0.105 * S, 0.11 * S], [0, 0.11 * S]], 16);
    const bearingRingGeo = new THREE.TorusGeometry(0.082 * S, 0.022 * S, 10, 18);
    bearingRingGeo.rotateY(Math.PI * 0.5);

    const stanchionMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tower = markNamedPart(makeMesh(`gyro_stanchion_${tag}`, stanchionGeo, matHousing));
        tower.position.set(sgn * L.stanchionX, L.baseH + stanchionH * 0.5 - 0.015 * S, 0);
        animGroup.add(tower);
        stanchionMeshes[tag] = tower;

        const bearingCap = makeMesh(`gyro_trunnion_housing_${tag}`, capGeo, matFrame);
        bearingCap.rotation.z = -sgn * Math.PI * 0.5;
        bearingCap.position.set(sgn * (L.stanchionX + 0.06 * S), L.centerY, 0);
        animGroup.add(bearingCap);

        const bearingCollar = makeMesh(`gyro_bearing_collar_${tag}`, bearingRingGeo, matInnerRing);
        bearingCollar.position.set(sgn * (L.stanchionX - L.stanchionW * 0.46), L.centerY, 0);
        animGroup.add(bearingCollar);

        // Diagonal structural buttress struts
        makeStrutBetween(
            `gyro_brace_front_${tag}`,
            [sgn * (L.stanchionX - 0.04 * S), L.baseH + 0.03 * S, 0.34 * S],
            [sgn * (L.stanchionX - 0.02 * S), L.centerY - 0.18 * S, 0.10 * S],
            [0.034 * S, 0.028 * S],
            matFrame,
            { embed: 0.02 * S, parent: animGroup }
        );
        makeStrutBetween(
            `gyro_brace_rear_${tag}`,
            [sgn * (L.stanchionX - 0.04 * S), L.baseH + 0.03 * S, -0.34 * S],
            [sgn * (L.stanchionX - 0.02 * S), L.centerY - 0.18 * S, -0.10 * S],
            [0.034 * S, 0.028 * S],
            matFrame,
            { embed: 0.02 * S, parent: animGroup }
        );
    }
    stanchionGeo.dispose();
    capGeo.dispose();
    bearingRingGeo.dispose();

    // Asymmetric Hero Focal Accent: Telemetry Mast & Beacon on +X Stanchion (outside gimbal sweep)
    const mastX = L.stanchionX + 0.10 * S;
    const mastBaseY = L.centerY + 0.10 * S;
    const mastPost = markNamedPart(makeMesh(
        'gyro_telemetry_mast',
        makeLatheProfile([[0, 0], [0.036 * S, 0], [0.026 * S, 0.32 * S], [0.042 * S, 0.34 * S], [0.042 * S, 0.37 * S], [0, 0.37 * S]], 12),
        matFrame
    ));
    mastPost.position.set(mastX, mastBaseY, -0.06 * S);
    animGroup.add(mastPost);

    const beaconOrb = makeMesh('gyro_status_beacon', new THREE.SphereGeometry(0.042 * S, 12, 10), matGlow, false);
    beaconOrb.position.set(mastX, mastBaseY + 0.40 * S, -0.06 * S);
    animGroup.add(beaconOrb);

    // Circular Attitude Dial Gauge on -X Stanchion Front
    const dialHousing = makeMesh(
        'gyro_dial_housing',
        makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.065 * S], [0.088 * S, 0.072 * S], [0, 0.072 * S]], 16),
        matFrame
    );
    dialHousing.rotation.x = Math.PI * 0.5;
    dialHousing.position.set(-L.stanchionX, L.baseH + 0.34 * S, L.stanchionD * 0.46);
    animGroup.add(dialHousing);

    const matDial = makeCanvasDecal('mat_gyro_dial_face', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3B8C5A';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, -Math.PI * 0.85, -Math.PI * 0.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#E4EAF0';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.76, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });

    mountSurfaceDecal('gyro_dial_decal', dialHousing, matDial, [0.15 * S, 0.15 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const dialLens = makeMesh('gyro_dial_glass', new THREE.CylinderGeometry(0.082 * S, 0.082 * S, 0.012 * S, 16), matGlass, false);
    dialLens.rotation.x = Math.PI * 0.5;
    dialLens.position.set(-L.stanchionX, L.baseH + 0.34 * S, L.stanchionD * 0.46 + 0.078 * S);
    animGroup.add(dialLens);

    // Optional Front Telemetry Control Console
    if (hasTelemetryConsole) {
        const consoleBase = markNamedPart(makeMesh(
            'gyro_console_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.20 * S, 0.22 * S, 0.022 * S, 2, 2.5)),
            matHousing
        ));
        consoleBase.position.set(0, L.baseH + 0.10 * S, L.baseD * 0.36);
        animGroup.add(consoleBase);

        const screenPanel = makeMesh(
            'gyro_console_bezel',
            makeRecessedPanel(0.44 * S, 0.15 * S, 0.045 * S, 0.024 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' }),
            matFrame
        );
        screenPanel.position.set(0, L.baseH + 0.11 * S, L.baseD * 0.46 + 0.014 * S);
        animGroup.add(screenPanel);

        const matScreen = makeCanvasDecal('mat_gyro_hud_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D131D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.beginPath(); ctx2d.arc(w * 0.26, h * 0.5, h * 0.34, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.10, h * 0.5); ctx2d.lineTo(w * 0.42, h * 0.5); ctx2d.stroke();
            ctx2d.fillStyle = '#E4EAF0';
            ctx2d.font = 'bold 34px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('ATTITUDE LOCK', w * 0.48, h * 0.38, w * 0.48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('36.0 RPM  OK', w * 0.48, h * 0.72, w * 0.48);
        }, { width: 512, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });

        mountSurfaceDecal('gyro_console_screen', screenPanel, matScreen, [0.36 * S, 0.10 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const leverGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.014 * S, 0.055 * S], [0.024 * S, 0.068 * S], [0, 0.080 * S]], 10);
        for (const sx of [-1, 1]) {
            const lever = makeMesh(`gyro_console_switch_${sx > 0 ? 'l' : 'r'}`, leverGeo, matInnerRing);
            lever.position.set(sx * 0.21 * S, L.baseH + 0.195 * S, L.baseD * 0.36);
            lever.rotation.x = 0.22;
            animGroup.add(lever);
        }
        leverGeo.dispose();
    }

    // 1) Outer Pitch Gimbal Ring (X-axis continuous spin, radial_x AO)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.centerY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRingGeo = new THREE.TorusGeometry(L.rOuter, L.rOuterTube, 14, 36);
    ringOuterPivot.add(markNamedPart(makeMesh('gyro_outer_gimbal_ring', outerRingGeo, matOuterRing)));
    outerRingGeo.dispose();

    // X-axis trunnion shafts bridging stanchion bearings to outer ring
    const trunnionXGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.24 * S], [0, 0.24 * S]], 12);
    for (const sgn of [-1, 1]) {
        const shaftX = makeMesh(`gyro_outer_trunnion_${sgn > 0 ? 'l' : 'r'}`, trunnionXGeo, matOuterRing);
        shaftX.rotation.z = -sgn * Math.PI * 0.5;
        shaftX.position.set(sgn * (L.rOuter - 0.02 * S), 0, 0);
        ringOuterPivot.add(shaftX);
    }
    trunnionXGeo.dispose();

    // 4 machined structural clamp blocks on outer ring
    const clampGeo = makeRoundedBox(0.085 * S, 0.085 * S, 0.125 * S, 0.016 * S, 2, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const cl = makeMesh(`gyro_outer_clamp_${i + 1}`, clampGeo, matFrame);
        cl.position.set(Math.cos(ang) * L.rOuter, Math.sin(ang) * L.rOuter, 0);
        cl.rotation.z = ang;
        ringOuterPivot.add(cl);
    }
    clampGeo.dispose();

    // Optional 4 Vernier Rocket Thruster Pods at 45° diagonals (clear of ±X stanchions)
    if (hasVernierPods) {
        const podBodyGeo = makeRoundedBox(0.088 * S, 0.095 * S, 0.115 * S, 0.018 * S, 2, 2.5);
        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.020 * S, 0.025 * S], [0.044 * S, 0.085 * S], [0.036 * S, 0.085 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]
        ], 12);
        const vernierAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        for (let i = 0; i < vernierAngles.length; i++) {
            const ang = vernierAngles[i];
            const podPos = [Math.cos(ang) * (L.rOuter + 0.038 * S), Math.sin(ang) * (L.rOuter + 0.038 * S), 0];
            const pod = makeMesh(`gyro_vernier_pod_${i + 1}`, podBodyGeo, matHousing);
            pod.position.set(podPos[0], podPos[1], podPos[2]);
            pod.rotation.z = ang;
            ringOuterPivot.add(pod);

            const nozzle = makeMesh(`gyro_vernier_nozzle_${i + 1}`, nozzleGeo, matFrame);
            nozzle.position.set(Math.cos(ang) * (L.rOuter + 0.065 * S), Math.sin(ang) * (L.rOuter + 0.065 * S), 0);
            nozzle.rotation.z = ang - Math.PI * 0.5;
            ringOuterPivot.add(nozzle);

            addSocket(
                `thruster_fx_${i + 1}`,
                ringOuterPivot,
                [Math.cos(ang) * (L.rOuter + 0.15 * S), Math.sin(ang) * (L.rOuter + 0.15 * S), 0],
                [0, 0, ang - Math.PI * 0.5],
                { accepts: ['vfx_thruster'] }
            );
        }
        podBodyGeo.dispose();
        nozzleGeo.dispose();
    }

    // 2) Inner Yaw Gimbal Ring (Y-axis continuous spin, radial_y AO)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerRingGeo = new THREE.TorusGeometry(L.rInner, L.rInnerTube, 12, 32);
    ringInnerPivot.add(markNamedPart(makeMesh('gyro_inner_gimbal_ring', innerRingGeo, matInnerRing)));
    innerRingGeo.dispose();

    // Y-axis trunnion pins bridging outer ring inner wall to inner ring outer wall
    const trunnionYGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.030 * S, 0.17 * S], [0, 0.17 * S]], 10);
    for (const sgn of [-1, 1]) {
        const pinY = makeMesh(`gyro_inner_trunnion_${sgn > 0 ? 'top' : 'bot'}`, trunnionYGeo, matInnerRing);
        pinY.position.set(0, sgn * (L.rInner - 0.015 * S), 0);
        if (sgn < 0) pinY.rotation.z = Math.PI;
        ringInnerPivot.add(pinY);
    }
    trunnionYGeo.dispose();

    // Degree-index balance lugs around inner ring (controlled by stabilizerCount)
    const lugGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.088 * S, 0.010 * S, 1, 2.6);
    for (let i = 0; i < stabilizerCount; i++) {
        const ang = (i / stabilizerCount) * Math.PI * 2 + Math.PI / stabilizerCount;
        const lug = makeMesh(`gyro_index_lug_${i + 1}`, lugGeo, matFrame);
        lug.position.set(Math.cos(ang) * L.rInner, Math.sin(ang) * L.rInner, 0);
        lug.rotation.z = ang;
        ringInnerPivot.add(lug);
    }
    lugGeo.dispose();

    // Front/Rear Z-axis spindle bridge arms connecting inner ring to central rotor bearing
    for (const sz of [-1, 1]) {
        const zBridge = sz * 0.095 * S;
        const hubCollar = makeMesh(
            `gyro_spindle_bearing_${sz > 0 ? 'f' : 'b'}`,
            makeLatheProfile([[0, -0.022 * S], [0.068 * S, -0.022 * S], [0.068 * S, 0.022 * S], [0, 0.022 * S]], 14),
            matFrame
        );
        hubCollar.rotation.x = Math.PI * 0.5;
        hubCollar.position.set(0, 0, zBridge);
        ringInnerPivot.add(hubCollar);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `gyro_spindle_arm_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`,
                [sx * (L.rInner - 0.01 * S), 0, 0],
                [sx * 0.05 * S, 0, zBridge],
                [0.020 * S, 0.018 * S],
                matInnerRing,
                { embed: 0.018 * S, parent: ringInnerPivot }
            );
        }
    }

    // 3) High-Speed Central Rocket Flywheel Rotor (Z-axis continuous spin, radial_z AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', ringInnerPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(stabilizerCount * 2, L.rRotor, L.rRotor * 0.84, 0.48), 0.072 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 })
    );
    rotorPivot.add(markNamedPart(makeMesh('gyro_flywheel_gear', cogGeo, matRotor)));
    cogGeo.dispose();

    const flywheelHubGeo = makeLatheProfile([
        [0, -0.105 * S], [0.052 * S, -0.105 * S], [0.088 * S, -0.062 * S],
        [0.088 * S, 0.062 * S], [0.052 * S, 0.105 * S], [0, 0.105 * S]
    ], 16);
    flywheelHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('gyro_flywheel_hub', flywheelHubGeo, matRotor)));
    flywheelHubGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rRotor * 0.82, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < stabilizerCount; i++) {
        const ang = (i / stabilizerCount) * Math.PI * 2;
        const spoke = makeMesh(`gyro_flywheel_spoke_${i + 1}`, spokeGeo, matFrame);
        spoke.position.set(Math.cos(ang) * (L.rRotor * 0.44), Math.sin(ang) * (L.rRotor * 0.44), 0);
        spoke.rotation.z = ang;
        rotorPivot.add(spoke);
    }
    spokeGeo.dispose();

    // Standard Energy Core Node (localized emissive <= 10% budget)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const coreRingGeo = new THREE.TorusGeometry(0.115 * S, 0.016 * S, 10, 24);
    corePivot.add(makeMesh('gyro_inertial_core_ring', coreRingGeo, matGlow, false));
    coreRingGeo.dispose();

    const coreCapGeo = new THREE.SphereGeometry(0.044 * S, 12, 10);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`gyro_core_lens_${sz > 0 ? 'f' : 'b'}`, coreCapGeo, matGlow, false);
        cap.position.set(0, 0, sz * 0.085 * S);
        corePivot.add(cap);
    }
    coreCapGeo.dispose();

    // Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseSlab, { name: 'col_gyro_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(stanchionMeshes.l, { name: 'col_gyro_stanchion_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(stanchionMeshes.r, { name: 'col_gyro_stanchion_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(ringOuterPivot, { name: 'col_gyro_rings', type: 'sphere', parentNode: ringOuterPivot, layer: 'mechanism' });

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