// Asset: cannon_player_launcher | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + gear_pivot)
// Proportions: vinyl_chibi heavy circus/steampunk player launcher with telescoping elevation pistons

export const meta = {
    id: 'cannon_player_launcher',
    name: 'Cannon Player Launcher',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'player_launcher', 'turret_aim', 'recoil_slide', 'pipe_ports'],
    sceneTags: ['cannon', 'launcher', 'player_launcher', 'steampunk', 'machinery', 'turret', 'arcade'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carnival_brass', options: ['carnival_brass', 'arcade_cobalt', 'industrial_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        elevationDeg: { type: 'number', group: 'proportion', default: 32, min: 15, max: 55, step: 5 },
        hasSafetyRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carnival Brass Launcher', values: { colorway: 'carnival_brass', accentColor: '', barrelLength: 1.0, elevationDeg: 32, hasSafetyRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stubby Mortar', values: { colorway: 'arcade_cobalt', accentColor: '', barrelLength: 0.8, elevationDeg: 20, hasSafetyRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Long-Range Cannon', values: { colorway: 'industrial_hazard', accentColor: '', barrelLength: 1.25, elevationDeg: 45, hasSafetyRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Charged Launcher', values: { colorway: 'carnival_brass', accentColor: '#00E5FF', barrelLength: 1.05, elevationDeg: 35, hasSafetyRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'High-Arc Stripped Tube', values: { colorway: 'arcade_cobalt', accentColor: '#FF9E2C', barrelLength: 1.15, elevationDeg: 50, hasSafetyRing: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['spring_bounce_pad', 'target_landing_mat', 'air_pressure_compressor', 'launch_countdown_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeRecessedPanel, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carnival_brass', 'arcade_cobalt', 'industrial_hazard'], 'carnival_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.8, 1.25, 1.0);
    const elevationDeg = clamp(options.elevationDeg, 15, 55, 32);
    const hasSafetyRing = options.hasSafetyRing !== undefined ? Boolean(options.hasSafetyRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, elevationDeg, hasSafetyRing, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carnival_brass: { barrel: '#C93B4B', trim: '#D4A24C', iron: '#363C46', base: '#282C34', pad: '#F2E5CF', steel: '#B8C4D0', glow: '#FF9E2C' },
        arcade_cobalt: { barrel: '#2F6FD6', trim: '#E5B84B', iron: '#2F3642', base: '#222730', pad: '#DCE6F2', steel: '#C2CEDB', glow: '#00E5FF' },
        industrial_hazard: { barrel: '#D96B27', trim: '#C89B45', iron: '#3A414A', base: '#252930', pad: '#3E4550', steel: '#B4C0CC', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.carnival_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const elevRad = (elevationDeg * Math.PI) / 180;
    const L = strictLayout({
        S,
        barrelLength,
        elevationDeg,
        hasSafetyRing,
        baseW: 1.48 * S,
        baseH: 0.22 * S,
        baseD: 1.56 * S,
        slewY: 0.29 * S,
        rSlewCollar: 0.56 * S,
        rSlewGear: 0.53 * S,
        rDeck: 0.50 * S,
        deckH: 0.11 * S,
        cheekX: 0.34 * S,
        cheekW: 0.11 * S,
        trunnionLocalY: 0.78 * S,
        trunnionLocalZ: 0.04 * S,
        cradleW: 0.56 * S,
        cradleH: 0.36 * S,
        cradleD: 0.62 * S,
        breechLen: 0.52 * S * barrelLength,
        muzzleLen: 1.18 * S * barrelLength,
        rBarrelRear: 0.27 * S,
        rBarrelMid: 0.25 * S,
        rBarrelMuzzle: 0.31 * S,
        rBoreInner: 0.225 * S,
        recoilStroke: 0.22 * S,
        rGauge: 0.11 * S,
        pistonX: 0.24 * S,
        pistonBaseY: 0.14 * S,
        pistonBaseZ: 0.34 * S,
        pistonAttachY: -0.17 * S,
        pistonAttachZ: 0.24 * S
    });

    const matBase = makeMat('mat_launcher_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_launcher_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matBarrel = makeMat('mat_launcher_barrel', 'primary_surface', {
        color: pal.barrel, roughness: 0.34, metalness: 0.16, clearcoat: 0.32, clearcoatRoughness: 0.24
    });
    const matBrass = makeMat('mat_launcher_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSlewGear = makeMat('mat_launcher_slew_gear', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCrankGear = makeMat('mat_launcher_crank_gear', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_launcher_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPad = makeMat('mat_launcher_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.58, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_launcher_glass', 'glass_clear', {
        color: '#A8E0F8', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.32, depthWrite: false
    });
    const matGlow = makeMat('mat_launcher_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carnival_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_launcher_barrel) matByName.mat_launcher_barrel.color.set(p.barrel);
        if (matByName.mat_launcher_brass) matByName.mat_launcher_brass.color.set(p.trim);
        if (matByName.mat_launcher_slew_gear) matByName.mat_launcher_slew_gear.color.set(p.trim);
        if (matByName.mat_launcher_crank_gear) matByName.mat_launcher_crank_gear.color.set(p.trim);
        if (matByName.mat_launcher_iron) matByName.mat_launcher_iron.color.set(p.iron);
        if (matByName.mat_launcher_base) matByName.mat_launcher_base.color.set(p.base);
        if (matByName.mat_launcher_pad) matByName.mat_launcher_pad.color.set(p.pad);
        if (matByName.mat_launcher_steel) matByName.mat_launcher_steel.color.set(p.steel);
        if (matByName.mat_launcher_glow) {
            matByName.mat_launcher_glow.color.set(g);
            setDayEmissive(matByName.mat_launcher_glow, g, 0.30);
            setNightEmissive(matByName.mat_launcher_glow, g, 1.55);
        }
    });

    // ---- 1. Static Anchor Plinth & Slewing Base Collar (Strictly Below slewY) ----
    const baseSlab = markNamedPart(makeMesh(
        'launcher_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, 2.4)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const footGeo = makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.036 * S], [0.022 * S, 0.046 * S], [0, 0.046 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`launcher_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
            foot.position.set(sx * (L.baseW * 0.44), 0.045 * S, sz * (L.baseD * 0.44));
            animGroup.add(foot);
            const bolt = makeMesh(`launcher_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.40), L.baseH - 0.008 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const slewCollarGeo = makeLatheProfile([
        [0, 0], [L.rSlewCollar + 0.05 * S, 0], [L.rSlewCollar + 0.05 * S, 0.035 * S],
        [L.rSlewCollar, 0.055 * S], [L.rSlewCollar, 0.088 * S], [0, 0.088 * S]
    ], lodSeg(24, 16));
    const slewCollar = markNamedPart(makeMesh('launcher_slew_collar', bakeConvexEdgeHighlight(slewCollarGeo), matIron));
    slewCollar.position.set(0, L.baseH - 0.012 * S, 0);
    animGroup.add(slewCollar);

    const frontPanel = makeMesh(
        'launcher_hazard_console',
        makeRecessedPanel(0.54 * S, 0.15 * S, 0.14 * S, 0.024 * S, 0.025 * S, 0.012 * S, { face: '+z' }),
        matIron
    );
    frontPanel.position.set(0, L.baseH * 0.54, L.baseD * 0.5 + 0.025 * S);
    animGroup.add(frontPanel);

    const matHazardDecal = makeCanvasDecal('mat_launcher_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5B84B';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h); ctx2d.lineTo(i + 20, h);
            ctx2d.lineTo(i + 48, 0); ctx2d.lineTo(i + 28, 0);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.18, h * 0.18, w * 0.64, h * 0.64);
        ctx2d.strokeStyle = '#E5B84B';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.18, h * 0.18, w * 0.64, h * 0.64);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LAUNCH', w * 0.5, h * 0.52, w * 0.56);
    }, { width: 512, height: 160, transparent: false, roughness: 0.45 });
    mountSurfaceDecal('launcher_hazard_plate', frontPanel, matHazardDecal, [0.46 * S, 0.095 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.025 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const pipeFlangeGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.09 * S, 0.03 * S], [0.068 * S, 0.03 * S], [0.068 * S, 0.12 * S], [0, 0.12 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const pipePort = makeMesh(`launcher_air_port_${sgn > 0 ? 'l' : 'r'}`, pipeFlangeGeo, matIron);
        pipePort.rotation.z = -sgn * Math.PI * 0.5;
        pipePort.position.set(sgn * (L.baseW * 0.46), L.baseH * 0.54, -0.12 * S);
        animGroup.add(pipePort);
    }
    pipeFlangeGeo.dispose();

    // ---- 2. Turret Yaw Pivot (360° Slewing Carriage, Air Tank, Gauge, Step) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(18, L.rSlewGear, L.rSlewGear * 0.87, 0.46), 0.065 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGearMesh = markNamedPart(makeMesh('launcher_slew_gear', slewGearGeo, matSlewGear));
    slewGearMesh.position.set(0, 0.035 * S, 0);
    turretYawPivot.add(slewGearMesh);

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck, L.deckH * 0.72], [L.rDeck - 0.03 * S, L.deckH], [0, L.deckH]
    ], lodSeg(24, 16));
    const deckMesh = markNamedPart(makeMesh('launcher_turntable_deck', bakeConvexEdgeHighlight(deckGeo), matIron));
    deckMesh.position.set(0, 0.055 * S, 0);
    turretYawPivot.add(deckMesh);

    const cheekPts = [
        [-0.36 * S, 0], [0.34 * S, 0], [0.22 * S, L.trunnionLocalY + 0.04 * S],
        [0.08 * S, L.trunnionLocalY + 0.14 * S], [-0.08 * S, L.trunnionLocalY + 0.14 * S],
        [-0.24 * S, L.trunnionLocalY - 0.04 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.016 * S, {
        axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2
    }));
    const capGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S], [0.085 * S, 0.052 * S], [0, 0.052 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`launcher_trunnion_cheek_${tag}`, cheekGeo, matIron));
        cheek.position.set(sgn * L.cheekX, L.deckH + 0.02 * S, 0.04 * S);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`launcher_bearing_cap_${tag}`, capGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cheekX + L.cheekW * 0.45), L.trunnionLocalY, L.trunnionLocalZ);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    const tankGeo = makeLatheProfile([
        [0, -0.30 * S], [0.095 * S, -0.28 * S], [0.125 * S, -0.22 * S],
        [0.125 * S, 0.22 * S], [0.095 * S, 0.28 * S], [0, 0.30 * S]
    ], lodSeg(16, 12));
    tankGeo.rotateZ(Math.PI * 0.5);
    const airTank = markNamedPart(makeMesh('launcher_pressure_tank', tankGeo, matBarrel));
    airTank.position.set(0, L.deckH + 0.155 * S, -0.46 * S);
    turretYawPivot.add(airTank);

    const strapGeo = new THREE.TorusGeometry(0.132 * S, 0.015 * S, 8, 16);
    strapGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const strap = makeMesh(`launcher_tank_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
        strap.position.set(sx * 0.16 * S, L.deckH + 0.155 * S, -0.46 * S);
        turretYawPivot.add(strap);
        const tankBracket = makeStrutBetween(
            `launcher_tank_bracket_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.16 * S, L.deckH + 0.03 * S, -0.36 * S],
            [sx * 0.16 * S, L.deckH + 0.14 * S, -0.45 * S],
            0.022 * S, matIron, { embed: 0.02 * S, parent: turretYawPivot }
        );
        void tankBracket;
    }
    strapGeo.dispose();

    // Circular Pressure Gauge on Left Cheek Rear-Outboard
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge + 0.012 * S, 0], [L.rGauge + 0.012 * S, 0.065 * S],
        [L.rGauge, 0.075 * S], [0, 0.075 * S]
    ], lodSeg(16, 12));
    gaugeBodyGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('launcher_pressure_gauge', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(L.cheekX + L.cheekW * 0.42, L.deckH + 0.34 * S, -0.16 * S);
    turretYawPivot.add(gaugeBody);

    const matGaugeDial = makeCanvasDecal('mat_launcher_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#242933';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.15); ctx2d.stroke();
        ctx2d.strokeStyle = '#181C24';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('launcher_gauge_face', gaugeBody, matGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    const gaugeLens = makeMesh('launcher_gauge_lens', new THREE.SphereGeometry(L.rGauge * 0.86, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.45), matGlass, false);
    gaugeLens.rotation.z = -Math.PI * 0.5;
    gaugeLens.position.set(L.cheekX + L.cheekW * 0.42 + 0.070 * S, L.deckH + 0.34 * S, -0.16 * S);
    turretYawPivot.add(gaugeLens);

    // Dual Rear Status Beacons
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.032 * S], [0.042 * S, 0.048 * S], [0, 0.048 * S]], 10);
    const beaconBulbGeo = new THREE.SphereGeometry(0.046 * S, 10, 8);
    for (const sx of [-1, 1]) {
        const bBase = makeMesh(`launcher_beacon_base_${sx > 0 ? 'l' : 'r'}`, beaconBaseGeo, matIron);
        bBase.position.set(sx * 0.36 * S, L.deckH + 0.045 * S, -0.34 * S);
        const bBulb = makeMesh(`launcher_beacon_bulb_${sx > 0 ? 'l' : 'r'}`, beaconBulbGeo, matGlow, false);
        bBulb.position.set(sx * 0.36 * S, L.deckH + 0.105 * S, -0.34 * S);
        turretYawPivot.add(bBase, bBulb);
    }
    beaconBaseGeo.dispose();
    beaconBulbGeo.dispose();

    // Side Elevation Handwheel Crank (Continuous Rotary gear_pivot, X-axis)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYawPivot, [L.cheekX + L.cheekW * 0.5 + 0.045 * S, L.deckH + 0.36 * S, 0.14 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crankCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.135 * S, 0.108 * S, 0.45), 0.038 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('launcher_crank_gear', crankCogGeo, matCrankGear)));
    const wheelRimGeo = new THREE.TorusGeometry(0.145 * S, 0.018 * S, 8, 16);
    wheelRimGeo.rotateY(Math.PI * 0.5);
    const wheelRim = makeMesh('launcher_handwheel_rim', wheelRimGeo, matSteel);
    wheelRim.position.set(0.055 * S, 0, 0);
    gearPivot.add(wheelRim);
    const spokeGeo = makeRoundedBox(0.020 * S, 0.27 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    const sp1 = makeMesh('launcher_handwheel_spoke_1', spokeGeo, matIron);
    sp1.position.set(0.055 * S, 0, 0);
    const sp2 = makeMesh('launcher_handwheel_spoke_2', spokeGeo, matIron);
    sp2.position.set(0.055 * S, 0, 0);
    sp2.rotation.x = Math.PI * 0.5;
    gearPivot.add(sp1, sp2);
    spokeGeo.dispose();
    const crankAxle = makeMesh('launcher_crank_axle', makeLatheProfile([[0, -0.06 * S], [0.032 * S, -0.06 * S], [0.032 * S, 0.07 * S], [0, 0.07 * S]], 10).rotateZ(-Math.PI * 0.5), matIron);
    gearPivot.add(crankAxle);

    // Optional Rear Boarding Step & Handrails (Structure Knob)
    if (hasSafetyRing) {
        const stepPlate = markNamedPart(makeMesh('launcher_boarding_step', makeRoundedBox(0.46 * S, 0.045 * S, 0.18 * S, 0.012 * S, 1, 2.5), matIron));
        stepPlate.position.set(0, L.deckH + 0.04 * S, -0.66 * S);
        turretYawPivot.add(stepPlate);
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `launcher_step_brace_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.18 * S, L.deckH + 0.04 * S, -0.44 * S],
                [sx * 0.18 * S, L.deckH + 0.04 * S, -0.68 * S],
                0.022 * S, matIron, { embed: 0.02 * S, parent: turretYawPivot }
            );
            const railGeo = makeTaperedTube([
                [sx * 0.26 * S, L.deckH + 0.04 * S, -0.58 * S],
                [sx * 0.26 * S, L.deckH + 0.34 * S, -0.56 * S],
                [sx * 0.31 * S, L.deckH + 0.38 * S, -0.30 * S]
            ], 0.018 * S, 12, 8);
            turretYawPivot.add(makeMesh(`launcher_handrail_${sx > 0 ? 'l' : 'r'}`, railGeo, matBrass));
        }
    }

    // ---- 3. Barrel Pitch Pivot & Zeroed Preview Offset ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 10] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [-elevRad, 0, 0] });

    const cradleMesh = markNamedPart(makeMesh(
        'launcher_recoil_cradle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.032 * S, 2, 2.4)),
        matIron
    ));
    cradleMesh.position.set(0, -0.05 * S, 0.04 * S);
    barrelPitchOffset.add(cradleMesh);

    const trunnionPinGeo = makeLatheProfile([
        [0, -L.cheekX - 0.04 * S], [0.068 * S, -L.cheekX - 0.04 * S],
        [0.068 * S, L.cheekX + 0.04 * S], [0, L.cheekX + 0.04 * S]
    ], lodSeg(14, 10));
    trunnionPinGeo.rotateZ(Math.PI * 0.5);
    barrelPitchOffset.add(makeMesh('launcher_trunnion_axle', trunnionPinGeo, matSteel));

    const guideRailGeo = makeRoundedBox(0.055 * S, 0.055 * S, L.cradleD + 0.16 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`launcher_recoil_rail_${sx > 0 ? 'l' : 'r'}`, guideRailGeo, matSteel);
        rail.position.set(sx * (L.cradleW * 0.48), 0.08 * S, 0.08 * S);
        barrelPitchOffset.add(rail);
    }
    guideRailGeo.dispose();

    // Twin Coupled Telescoping Elevation Actuators (turretYawPivot <-> barrelPitchOffset)
    for (const sx of [-1, 1]) {
        buildTelescopingPiston(
            `elev_piston_${sx > 0 ? 'l' : 'r'}`,
            turretYawPivot, [sx * L.pistonX, L.pistonBaseY, L.pistonBaseZ],
            barrelPitchOffset, [sx * L.pistonX, L.pistonAttachY, L.pistonAttachZ],
            [0.042 * S, 0.024 * S],
            { cylinder: matIron, rod: matSteel },
            { embed: 0.02 * S, maxStrokeRatio: 0.85 }
        );
    }

    // ---- 4. Recoil Prismatic Slide Pivot & Hero Flared Cannon Barrel ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0.05 * S, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, 1]
    }));

    // Watertight Lathe Barrel with Deep Recessed Launch Bore (+Y -> +Z via rotateX(+PI/2))
    const zBreech = -L.breechLen;
    const zMuzzle = L.muzzleLen;
    const barrelProfile = [
        [0, zBreech],
        [L.rBarrelRear * 0.72, zBreech + 0.02 * S],
        [L.rBarrelRear, zBreech + 0.12 * S],
        [L.rBarrelRear * 1.04, 0],
        [L.rBarrelMid, zMuzzle * 0.55],
        [L.rBarrelMid * 0.96, zMuzzle * 0.82],
        [L.rBarrelMuzzle, zMuzzle * 0.94],
        [L.rBarrelMuzzle * 1.03, zMuzzle],
        [L.rBoreInner + 0.025 * S, zMuzzle + 0.015 * S],
        [L.rBoreInner, zMuzzle - 0.02 * S],
        [L.rBoreInner * 0.96, zMuzzle * 0.22],
        [0, zMuzzle * 0.22]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, lodSeg(24, 16), null, 38);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('launcher_hero_barrel', barrelGeo, matBarrel));
    recoilPivot.add(barrelMesh);

    // Heavy Brass Reinforcing Bands
    const bandSpecs = [
        { name: 'launcher_band_breech', z: zBreech + 0.14 * S, r: L.rBarrelRear + 0.018 * S, tube: 0.032 * S },
        { name: 'launcher_band_mid', z: zMuzzle * 0.34, r: L.rBarrelMid + 0.022 * S, tube: 0.030 * S },
        { name: 'launcher_band_muzzle', z: zMuzzle * 0.88, r: L.rBarrelMuzzle * 0.98, tube: 0.032 * S }
    ];
    for (const bs of bandSpecs) {
        const bGeo = new THREE.TorusGeometry(bs.r, bs.tube, 10, lodSeg(22, 14));
        const bMesh = makeMesh(bs.name, bGeo, matBrass);
        bMesh.position.set(0, 0, bs.z);
        recoilPivot.add(bMesh);
        bGeo.dispose();
    }

    // Twin Glowing Pneumatic Charge Coils (Localized Emissive Accent <= 10%)
    for (let i = 0; i < 2; i++) {
        const zCoil = zMuzzle * (0.48 + i * 0.14);
        const coilGeo = new THREE.TorusGeometry(L.rBarrelMid + 0.014 * S, 0.018 * S, 8, lodSeg(20, 14));
        const coil = makeMesh(`launcher_charge_coil_${i + 1}`, coilGeo, matGlow, false);
        coil.position.set(0, 0, zCoil);
        recoilPivot.add(coil);
        coilGeo.dispose();
    }

    // Breech Cascabel Knob & Pressure Relief Cap
    const cascabelGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.068 * S, 0.055 * S], [0.11 * S, 0.125 * S], [0.08 * S, 0.185 * S], [0, 0.205 * S]
    ], lodSeg(14, 10));
    cascabelGeo.rotateX(-Math.PI * 0.5);
    const cascabel = markNamedPart(makeMesh('launcher_breech_cascabel', cascabelGeo, matBrass));
    cascabel.position.set(0, 0, zBreech + 0.02 * S);
    recoilPivot.add(cascabel);

    // Top Aiming Sight Rail & Iron Sights
    const sightRail = makeMesh('launcher_sight_rail', makeRoundedBox(0.065 * S, 0.038 * S, zMuzzle * 0.62, 0.008 * S, 1, 2.5), matIron);
    sightRail.position.set(0, L.rBarrelMid + 0.022 * S, zMuzzle * 0.42);
    recoilPivot.add(sightRail);
    const frontPost = makeMesh('launcher_front_sight', makeRoundedBox(0.024 * S, 0.085 * S, 0.032 * S, 0.006 * S, 1, 2.5), matBrass);
    frontPost.position.set(0, L.rBarrelMid + 0.065 * S, zMuzzle * 0.70);
    const rearRingGeo = new THREE.TorusGeometry(0.042 * S, 0.010 * S, 8, 14);
    const rearRing = makeMesh('launcher_rear_sight', rearRingGeo, matBrass);
    rearRing.position.set(0, L.rBarrelMid + 0.075 * S, zMuzzle * 0.14);
    recoilPivot.add(frontPost, rearRing);
    rearRingGeo.dispose();

    // Optional Cushioned Player Safety Collar & Clamps at Muzzle (Structure Knob)
    if (hasSafetyRing) {
        const padRingGeo = new THREE.TorusGeometry(L.rBarrelMuzzle + 0.020 * S, 0.055 * S, 12, lodSeg(24, 16));
        const padRing = markNamedPart(makeMesh('launcher_muzzle_cushion', padRingGeo, matPad));
        padRing.position.set(0, 0, zMuzzle - 0.01 * S);
        recoilPivot.add(padRing);
        padRingGeo.dispose();

        const clampGeo = makeRoundedBox(0.048 * S, 0.048 * S, 0.125 * S, 0.010 * S, 1, 2.5);
        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI) * 0.5 + Math.PI * 0.25;
            const clampMesh = makeMesh(`launcher_cushion_clamp_${k + 1}`, clampGeo, matBrass);
            clampMesh.position.set(Math.cos(ang) * (L.rBarrelMuzzle + 0.055 * S), Math.sin(ang) * (L.rBarrelMuzzle + 0.055 * S), zMuzzle - 0.02 * S);
            clampMesh.rotation.z = ang;
            recoilPivot.add(clampMesh);
        }
        clampGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, zMuzzle + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('seat_point_1', recoilPivot, [0, 0, zMuzzle - 0.22 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('port_a', animGroup, [-L.baseW * 0.50 - 0.06 * S, L.baseH * 0.54, -0.12 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.50 + 0.06 * S, L.baseH * 0.54, -0.12 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseSlab, { name: 'col_launcher_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_launcher_carriage', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_launcher_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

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