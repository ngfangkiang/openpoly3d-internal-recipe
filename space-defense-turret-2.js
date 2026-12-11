// Asset: space_defense_turret | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: 360-deg slew ring, dual hydraulic elevation pistons, prismatic recoil slide, 3 weapon loadouts, asymmetric sensor pod.

export const meta = {
    id: 'space_defense_turret',
    name: 'Space Defense Turret',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'pipe_ports', 'vfx_muzzle'],
    sceneTags: ['space', 'turret', 'defense', 'scifi', 'orbital', 'railgun', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'stealth_titanium', 'hazard_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelStyle: { type: 'select', group: 'structure', default: 'twin_railgun', options: ['twin_railgun', 'quad_autocannon', 'heavy_plasma'] },
        hasSensorPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Twin Railgun',
            values: { colorway: 'orbital_white', accentColor: '', barrelStyle: 'twin_railgun', hasSensorPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stealth Autocannon',
            values: { colorway: 'stealth_titanium', accentColor: '', barrelStyle: 'quad_autocannon', hasSensorPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Vanguard Plasma',
            values: { colorway: 'hazard_vanguard', accentColor: '', barrelStyle: 'heavy_plasma', hasSensorPod: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Railgun',
            values: { colorway: 'stealth_titanium', accentColor: '#00E5FF', barrelStyle: 'twin_railgun', hasSensorPod: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Vanguard Quad Battery',
            values: { colorway: 'hazard_vanguard', accentColor: '#FF9E2C', barrelStyle: 'quad_autocannon', hasSensorPod: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_radar_dish', 'plasma_shield_generator', 'lunar_rover_mk4', 'space_cargo_shuttle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'stealth_titanium', 'hazard_vanguard'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelStyle = pick(options.barrelStyle, ['twin_railgun', 'quad_autocannon', 'heavy_plasma'], 'twin_railgun');
    const hasSensorPod = options.hasSensorPod !== undefined ? Boolean(options.hasSensorPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelStyle, hasSensorPod, nightMode, scale: S });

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
        orbital_white: { armor: '#DCE4EC', trim: '#2F6FD6', frame: '#323A46', slew: '#B8C4D0', barrel: '#525C6A', plinth: '#222730', glow: '#00E5FF' },
        stealth_titanium: { armor: '#434C59', trim: '#C93B4B', frame: '#262C36', slew: '#9AA7B5', barrel: '#3C4450', plinth: '#1C2028', glow: '#FF3B6B' },
        hazard_vanguard: { armor: '#D69E36', trim: '#2E343E', frame: '#2E3540', slew: '#D4A24C', barrel: '#4A5360', plinth: '#232830', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 0.82 * S,
        plinthH: 0.18 * S,
        pedestalTopY: 0.84 * S,
        portY: 0.46 * S,
        portX: 0.56 * S,
        turretY: 0.86 * S,
        rSlew: 0.48 * S,
        pitchLocalY: 0.46 * S,
        pitchLocalZ: 0.04 * S,
        recoilLocalZ: 0.30 * S,
        recoilStroke: 0.18 * S,
        cheekX: 0.40 * S,
        barrelLen: (barrelStyle === 'heavy_plasma' ? 1.18 : barrelStyle === 'quad_autocannon' ? 1.06 : 1.24) * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.52, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_turret_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.36
    });
    const matFrame = makeMat('mat_turret_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matSlew = makeMat('mat_turret_slew', 'metal_hardware', {
        color: pal.slew, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBarrel = makeMat('mat_turret_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matPlinth = makeMat('mat_turret_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_turret_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.20, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_turret_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = 0; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(20 + i * 44, h - 42);
            ctx2d.lineTo(42 + i * 44, h - 42);
            ctx2d.lineTo(28 + i * 44, h - 18);
            ctx2d.lineTo(6 + i * 44, h - 18);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DEF-07', w * 0.5, 96, w - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('ORBITAL SECTOR', w * 0.5, 140, w - 40);
    }, {
        width: 256, height: 256,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_turret_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.75, Math.PI * 2.1);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.trim);
        if (matByName.mat_turret_frame) matByName.mat_turret_frame.color.set(p.frame);
        if (matByName.mat_turret_slew) matByName.mat_turret_slew.color.set(p.slew);
        if (matByName.mat_turret_barrel) matByName.mat_turret_barrel.color.set(p.barrel);
        if (matByName.mat_turret_plinth) matByName.mat_turret_plinth.color.set(p.plinth);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.32);
            setNightEmissive(matByName.mat_turret_glow, g, 1.60);
        }
        if (matByName.mat_turret_badge) {
            setDayEmissive(matByName.mat_turret_badge, g, 0.22);
            setNightEmissive(matByName.mat_turret_badge, g, 1.10);
        }
        if (matByName.mat_turret_gauge) {
            setDayEmissive(matByName.mat_turret_gauge, g, 0.25);
            setNightEmissive(matByName.mat_turret_gauge, g, 1.20);
        }
    });

    // ---- 1. Static Armored Base Pedestal (animGroup) ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.024 * S, { axis: 'y', bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('turret_base_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.64 * S, 0], [0.64 * S, 0.10 * S], [0.56 * S, 0.22 * S],
        [0.52 * S, 0.50 * S], [0.55 * S, 0.54 * S], [0.55 * S, 0.64 * S],
        [0.46 * S, 0.68 * S], [0, 0.68 * S]
    ], 16));
    const pedMesh = markNamedPart(makeMesh('turret_pedestal_drum', pedGeo, matArmor));
    pedMesh.position.set(0, L.plinthH - 0.015 * S, 0);
    animGroup.add(pedMesh);

    const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.28 * S, 0.42 * S, 0.025 * S, 2, L.smooth, 0.72));
    const footPadGeo = makeRoundedBox(0.28 * S, 0.07 * S, 0.28 * S, 0.016 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.05 * S, 0.032 * S, 0.05 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const leg = makeMesh(`turret_stabilizer_leg_${i + 1}`, outriggerGeo, matFrame);
        leg.position.set(c * 0.62 * S, 0.22 * S, s * 0.62 * S);
        leg.rotation.y = Math.atan2(c, s);
        animGroup.add(leg);

        const pad = makeMesh(`turret_stabilizer_pad_${i + 1}`, footPadGeo, matPlinth);
        pad.position.set(c * 0.80 * S, 0.035 * S, s * 0.80 * S);
        pad.rotation.y = Math.atan2(c, s);
        animGroup.add(pad);

        const bolt = makeMesh(`turret_stabilizer_bolt_${i + 1}`, boltGeo, matSlew);
        bolt.position.set(c * 0.80 * S, 0.08 * S, s * 0.80 * S);
        animGroup.add(bolt);
    }
    outriggerGeo.dispose();
    footPadGeo.dispose();
    boltGeo.dispose();

    const frontPanelGeo = makeRecessedPanel(0.42 * S, 0.32 * S, 0.14 * S, 0.04 * S, 0.03 * S, 0.012 * S, { upAxis: '+z' });
    const frontPanel = markNamedPart(makeMesh('turret_front_console', frontPanelGeo, matFrame));
    frontPanel.position.set(0, 0.48 * S, 0.48 * S);
    animGroup.add(frontPanel);
    mountSurfaceDecal('turret_unit_badge', frontPanel, matBadgeDecal, [0.30 * S, 0.22 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.03 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const rearDialHousing = makeMesh('turret_rear_gauge_housing', makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.07 * S], [0.115 * S, 0.08 * S], [0, 0.08 * S]
    ], 16), matFrame);
    rearDialHousing.rotation.x = -Math.PI * 0.5;
    rearDialHousing.position.set(0, 0.48 * S, -0.49 * S);
    animGroup.add(rearDialHousing);
    mountSurfaceDecal('turret_rear_pressure_gauge', rearDialHousing, matGaugeDecal, [0.19 * S, 0.19 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });
    const rearRimGeo = new THREE.TorusGeometry(0.112 * S, 0.014 * S, 8, 18);
    const rearRim = makeMesh('turret_rear_gauge_rim', rearRimGeo, matSlew);
    rearRim.position.set(0, 0.48 * S, -0.575 * S);
    animGroup.add(rearRim);
    rearRimGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S], [0.115 * S, 0.04 * S],
        [0.115 * S, 0.18 * S], [0.145 * S, 0.18 * S], [0.145 * S, 0.22 * S], [0, 0.22 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`turret_coolant_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.44 * S, L.portY, -0.06 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 2. 360-Deg Rotating Turret Head (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(24, L.rSlew, L.rSlew * 0.88, 0.48), 0.09 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }));
    const slewRing = markNamedPart(makeMesh('turret_slew_ring', slewGeo, matSlew));
    slewRing.position.set(0, 0.045 * S, 0);
    turretYaw.add(slewRing);

    const deckGeo = makeLatheProfile([
        [0, 0], [0.54 * S, 0], [0.58 * S, 0.05 * S], [0.54 * S, 0.12 * S], [0, 0.12 * S]
    ], 16);
    const deckMesh = markNamedPart(makeMesh('turret_turntable_deck', deckGeo, matFrame));
    deckMesh.position.set(0, 0.07 * S, 0);
    turretYaw.add(deckMesh);

    const cheekPts = [
        [-0.44 * S, 0], [0.34 * S, 0], [0.38 * S, 0.22 * S],
        [0.24 * S, 0.56 * S], [-0.26 * S, 0.56 * S], [-0.48 * S, 0.26 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.14 * S, 0.020 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * L.cheekX, 0.14 * S, 0);
        turretYaw.add(cheek);

        const stripe = makeMesh(`turret_cheek_stripe_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.03 * S, 0.12 * S, 0.48 * S, 0.008 * S, 1, 2.5), matTrim);
        stripe.position.set(sgn * (L.cheekX + 0.072 * S), 0.36 * S, -0.02 * S);
        turretYaw.add(stripe);
    }
    cheekGeo.dispose();

    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, 0.46 * S, 0.54 * S, 0.04 * S, 2, L.smooth, 0.90));
    const bustleMesh = markNamedPart(makeMesh('turret_rear_bustle', bustleGeo, matArmor));
    bustleMesh.position.set(0, 0.40 * S, -0.34 * S);
    turretYaw.add(bustleMesh);

    const topHatch = makeMesh('turret_top_hatch', makeRoundedBox(0.46 * S, 0.07 * S, 0.36 * S, 0.02 * S, 2, 2.5), matTrim);
    topHatch.position.set(0, 0.65 * S, -0.30 * S);
    turretYaw.add(topHatch);

    const louverGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.06 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`turret_top_louver_${i + 1}`, louverGeo, matFrame);
        louver.position.set(0, 0.695 * S, (-0.20 - i * 0.095) * S);
        turretYaw.add(louver);
    }
    louverGeo.dispose();

    // Energy Core Pivot in Rear Reactor Bay
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, 0.40 * S, -0.60 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = makeLatheProfile([
        [0, -0.15 * S], [0.11 * S, -0.15 * S], [0.135 * S, -0.08 * S],
        [0.135 * S, 0.08 * S], [0.11 * S, 0.15 * S], [0, 0.15 * S]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('turret_reactor_core', coreGeo, matGlow, false)));
    coreGeo.dispose();

    const cageCapGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S], [0.12 * S, 0.055 * S], [0, 0.055 * S]], 12);
    for (const sy of [-1, 1]) {
        const cap = makeMesh(`turret_core_cap_${sy > 0 ? 'top' : 'bot'}`, cageCapGeo, matFrame);
        cap.position.set(0, 0.40 * S + sy * 0.16 * S, -0.60 * S);
        if (sy < 0) cap.rotation.x = Math.PI;
        turretYaw.add(cap);
    }
    cageCapGeo.dispose();

    const ribGeo = makeRoundedBox(0.032 * S, 0.34 * S, 0.04 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`turret_core_guard_${sx > 0 ? 'l' : 'r'}`, ribGeo, matFrame);
        rib.position.set(sx * 0.145 * S, 0.40 * S, -0.66 * S);
        turretYaw.add(rib);
    }
    ribGeo.dispose();

    // Right-Side Asymmetric Capacitor Drum & Beacon
    const capDrum = makeMesh('turret_side_capacitor', makeLatheProfile([
        [0, -0.16 * S], [0.11 * S, -0.16 * S], [0.13 * S, -0.12 * S],
        [0.13 * S, 0.12 * S], [0.11 * S, 0.16 * S], [0, 0.16 * S]
    ], 14), matFrame);
    capDrum.rotation.x = Math.PI * 0.5;
    capDrum.position.set(-(L.cheekX + 0.14 * S), 0.38 * S, -0.14 * S);
    turretYaw.add(capDrum);

    const beaconStem = makeMesh('turret_beacon_stem', makeLatheProfile([[0, 0], [0.05 * S, 0], [0.04 * S, 0.09 * S], [0, 0.09 * S]], 10), matFrame);
    beaconStem.position.set(-0.32 * S, 0.62 * S, -0.46 * S);
    turretYaw.add(beaconStem);
    const beaconBulb = makeMesh('turret_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
    beaconBulb.position.set(-0.32 * S, 0.72 * S, -0.46 * S);
    turretYaw.add(beaconBulb);

    // Optional Left-Side Asymmetric Target-Acquisition Sensor Pod + Spinning Radar Dish
    if (hasSensorPod) {
        const podX = L.cheekX + 0.20 * S;
        const podMount = makeMesh('turret_sensor_bracket', makeRoundedBox(0.18 * S, 0.14 * S, 0.20 * S, 0.016 * S, 1, 2.5), matFrame);
        podMount.position.set(L.cheekX + 0.08 * S, 0.46 * S, -0.02 * S);
        turretYaw.add(podMount);

        const sensorPod = markNamedPart(makeMesh('turret_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.38 * S, 0.03 * S, 2, L.smooth)), matArmor));
        sensorPod.position.set(podX, 0.48 * S, -0.02 * S);
        turretYaw.add(sensorPod);

        const lensBezel = makeMesh('turret_sensor_bezel', makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.095 * S, 0.055 * S], [0.075 * S, 0.065 * S], [0, 0.065 * S]
        ], 14), matFrame);
        lensBezel.rotation.x = Math.PI * 0.5;
        lensBezel.position.set(podX, 0.50 * S, 0.16 * S);
        turretYaw.add(lensBezel);

        const lensGlass = makeMesh('turret_sensor_lens', new THREE.SphereGeometry(0.072 * S, 12, 10), matGlass, false);
        lensGlass.scale.set(1, 1, 0.45);
        lensGlass.position.set(podX, 0.50 * S, 0.215 * S);
        turretYaw.add(lensGlass);

        const laserNode = makeMesh('turret_rangefinder_glow', new THREE.SphereGeometry(0.028 * S, 8, 8), matGlow, false);
        laserNode.position.set(podX + 0.04 * S, 0.39 * S, 0.175 * S);
        turretYaw.add(laserNode);

        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [podX, 0.68 * S, -0.06 * S], {
            role: 'radar_scanner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const mast = makeMesh('turret_radar_mast', makeLatheProfile([[0, -0.07 * S], [0.04 * S, -0.07 * S], [0.032 * S, 0.08 * S], [0, 0.08 * S]], 10), matSlew);
        radarPivot.add(mast);

        const dishGeo = makeLatheProfile([
            [0, 0], [0.04 * S, 0.005 * S], [0.12 * S, 0.032 * S], [0.18 * S, 0.075 * S],
            [0.18 * S, 0.095 * S], [0.11 * S, 0.052 * S], [0, 0.022 * S]
        ], 16);
        dishGeo.rotateX(Math.PI * 0.36);
        const dishMesh = markNamedPart(makeMesh('turret_radar_dish', dishGeo, matSlew));
        dishMesh.position.set(0, 0.10 * S, -0.02 * S);
        radarPivot.add(dishMesh);
        dishGeo.dispose();

        const feedHorn = makeMesh('turret_radar_feed', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.024 * S, 0.09 * S], [0, 0.09 * S]], 8), matGlow, false);
        feedHorn.rotation.x = Math.PI * 0.36;
        feedHorn.position.set(0, 0.12 * S, 0.02 * S);
        radarPivot.add(feedHorn);
    }

    // ---- 3. Elevating Gun Breech & Prismatic Recoil Assembly ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.pitchLocalY, L.pitchLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 12] }
    }));

    const mantletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.38 * S, 0.56 * S, 0.04 * S, 2, L.smooth));
    const mantletMesh = markNamedPart(makeMesh('turret_gun_mantlet', mantletGeo, matArmor));
    mantletMesh.position.set(0, 0, 0.02 * S);
    barrelPitch.add(mantletMesh);

    const trunnionCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.085 * S, 0.065 * S], [0, 0.065 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`turret_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, trunnionCapGeo, matSlew);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * 0.31 * S, 0, 0);
        barrelPitch.add(cap);
    }
    trunnionCapGeo.dispose();

    const breechTrim = makeMesh('turret_breech_rail', makeRoundedBox(0.28 * S, 0.06 * S, 0.44 * S, 0.014 * S, 1, 2.5), matTrim);
    breechTrim.position.set(0, 0.21 * S, 0.04 * S);
    barrelPitch.add(breechTrim);

    // Dual Coupled Hydraulic Elevation Pistons (turretYaw -> barrelPitch)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `elev_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw,
            [sgn * 0.26 * S, 0.14 * S, 0.34 * S],
            barrelPitch,
            [sgn * 0.26 * S, -0.16 * S, 0.24 * S],
            [0.036 * S, 0.022 * S],
            { cylinder: matFrame, rod: matSlew },
            { embed: 0.022 * S, maxStrokeRatio: 1.65 }
        );
    }

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, L.recoilLocalZ], {
        role: 'barrel_recoil', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    if (barrelStyle === 'twin_railgun') {
        const railPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.055 * S, L.barrelLen, 0.012 * S, 2, 2.5));
        const coreStripGeo = makeRoundedBox(0.045 * S, 0.04 * S, L.barrelLen * 0.88, 0.008 * S, 1, 2.6);
        const muzzleGeo = makeRoundedBox(0.115 * S, 0.18 * S, 0.14 * S, 0.018 * S, 2, 2.5);
        const coilGeo = makeRoundedBox(0.125 * S, 0.165 * S, 0.05 * S, 0.012 * S, 1, 2.6);

        for (const sgn of [-1, 1]) {
            const bx = sgn * 0.165 * S;
            const sideTag = sgn > 0 ? 'l' : 'r';
            const upperRail = markNamedPart(makeMesh(`railgun_upper_${sideTag}`, railPlateGeo, matBarrel));
            upperRail.position.set(bx, 0.062 * S, L.barrelLen * 0.48);
            recoilPivot.add(upperRail);

            const lowerRail = makeMesh(`railgun_lower_${sideTag}`, railPlateGeo, matBarrel);
            lowerRail.position.set(bx, -0.062 * S, L.barrelLen * 0.48);
            recoilPivot.add(lowerRail);

            const plasmaCore = makeMesh(`railgun_core_${sideTag}`, coreStripGeo, matGlow, false);
            plasmaCore.position.set(bx, 0, L.barrelLen * 0.46);
            recoilPivot.add(plasmaCore);

            const muzzle = makeMesh(`railgun_muzzle_${sideTag}`, muzzleGeo, matFrame);
            muzzle.position.set(bx, 0, L.barrelLen * 0.94);
            recoilPivot.add(muzzle);

            for (let c = 0; c < 3; c++) {
                const coil = makeMesh(`railgun_coil_${sideTag}_${c + 1}`, coilGeo, matArmor);
                coil.position.set(bx, 0, (0.22 + c * 0.30) * S);
                recoilPivot.add(coil);
            }
        }
        const bridgeClamp = makeMesh('railgun_bridge_clamp', makeRoundedBox(0.46 * S, 0.15 * S, 0.12 * S, 0.02 * S, 2, 2.5), matTrim);
        bridgeClamp.position.set(0, 0, 0.36 * S);
        recoilPivot.add(bridgeClamp);

        railPlateGeo.dispose();
        coreStripGeo.dispose();
        muzzleGeo.dispose();
        coilGeo.dispose();
    } else if (barrelStyle === 'quad_autocannon') {
        const tubeGeo = makeLatheProfile([
            [0, 0], [0.058 * S, 0], [0.058 * S, 0.38 * S], [0.044 * S, 0.42 * S],
            [0.044 * S, L.barrelLen * 0.88], [0.062 * S, L.barrelLen * 0.91],
            [0.054 * S, L.barrelLen], [0, L.barrelLen]
        ], 14);
        tubeGeo.rotateX(Math.PI * 0.5);
        const offsets = [
            [-0.145 * S, 0.095 * S, 'ul'],
            [0.145 * S, 0.095 * S, 'ur'],
            [-0.145 * S, -0.095 * S, 'll'],
            [0.145 * S, -0.095 * S, 'lr']
        ];
        for (const [ox, oy, tag] of offsets) {
            const barrel = markNamedPart(makeMesh(`quad_barrel_${tag}`, tubeGeo, matBarrel));
            barrel.position.set(ox, oy, -0.02 * S);
            recoilPivot.add(barrel);
        }
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.32 * S, 0.12 * S, 0.025 * S, 2, 2.5));
        const collar1 = makeMesh('quad_clamp_rear', collarGeo, matFrame);
        collar1.position.set(0, 0, 0.28 * S);
        const collar2 = makeMesh('quad_clamp_fwd', collarGeo, matTrim);
        collar2.position.set(0, 0, 0.68 * S);
        recoilPivot.add(collar1, collar2);

        const targetStrip = makeMesh('quad_cooling_glow', makeRoundedBox(0.08 * S, 0.08 * S, 0.54 * S, 0.015 * S, 1, 2.5), matGlow, false);
        targetStrip.position.set(0, 0, 0.42 * S);
        recoilPivot.add(targetStrip);
        tubeGeo.dispose();
        collarGeo.dispose();
    } else {
        const mainTubeGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.16 * S, 0.46 * S], [0.135 * S, 0.50 * S],
            [0.135 * S, L.barrelLen * 0.80], [0.175 * S, L.barrelLen * 0.86],
            [0.175 * S, L.barrelLen * 0.96], [0.13 * S, L.barrelLen], [0, L.barrelLen]
        ], 18);
        mainTubeGeo.rotateX(Math.PI * 0.5);
        const mainCannon = markNamedPart(makeMesh('plasma_main_barrel', mainTubeGeo, matBarrel));
        mainCannon.position.set(0, 0, -0.02 * S);
        recoilPivot.add(mainCannon);

        const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.24 * S, 0.64 * S, 0.032 * S, 2, L.smooth));
        const shroud = makeMesh('plasma_thermal_shroud', shroudGeo, matArmor);
        shroud.position.set(0, 0.04 * S, 0.34 * S);
        recoilPivot.add(shroud);

        const glowStripGeo = makeRoundedBox(0.04 * S, 0.075 * S, 0.56 * S, 0.01 * S, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const strip = makeMesh(`plasma_flank_coil_${sgn > 0 ? 'l' : 'r'}`, glowStripGeo, matGlow, false);
            strip.position.set(sgn * 0.195 * S, 0.03 * S, 0.36 * S);
            recoilPivot.add(strip);
        }
        const ringGeo = new THREE.TorusGeometry(0.165 * S, 0.022 * S, 8, 18);
        const emitterRing = makeMesh('plasma_emitter_ring', ringGeo, matGlow, false);
        emitterRing.position.set(0, 0, L.barrelLen * 0.92);
        recoilPivot.add(emitterRing);

        mainTubeGeo.dispose();
        shroudGeo.dispose();
        glowStripGeo.dispose();
        ringGeo.dispose();
    }

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.03 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, -0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, -0.06 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, pedMesh], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deckMesh, bustleMesh], { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(barrelPitch, { name: 'col_turret_barrels', type: 'box', parentNode: barrelPitch, layer: 'mechanism' });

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