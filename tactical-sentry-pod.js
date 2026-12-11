// Asset: tactical_sentry_pod | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (360° Yaw + Pitch + Recoil + Radar Rotor)
// Proportions: Chunky G2 Vinyl-Tactical Tripod Pedestal, Dual-Trunnion Turret, Telescoping Elevation Actuator

export const meta = {
    id: 'tactical_sentry_pod',
    name: 'Tactical Sentry Pod',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_defense', 'pipe_ports'],
    sceneTags: ['sentry', 'turret', 'tactical', 'pod', 'scifi', 'defense', 'radar', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'orbital_white', 'stealth_graphite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasRadarDish: { type: 'boolean', group: 'structure', default: true },
        hasArmorShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Twin Autocannon',
            values: { colorway: 'tactical_olive', accentColor: '', barrelCount: 2, hasRadarDish: true, hasArmorShield: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Recon Pod',
            values: { colorway: 'stealth_graphite', accentColor: '', barrelCount: 1, hasRadarDish: false, hasArmorShield: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Orbital Tri-Barrel',
            values: { colorway: 'orbital_white', accentColor: '', barrelCount: 3, hasRadarDish: true, hasArmorShield: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Watch Active',
            values: { colorway: 'stealth_graphite', accentColor: '#00E5FF', barrelCount: 2, hasRadarDish: true, hasArmorShield: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Armored Sniper Sentry',
            values: { colorway: 'orbital_white', accentColor: '#FF9E2C', barrelCount: 1, hasRadarDish: true, hasArmorShield: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_ammo_crate', 'perimeter_laser_pylon', 'recon_hover_drone', 'deployable_energy_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'orbital_white', 'stealth_graphite'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = clampInt(options.barrelCount, 1, 3, 2);
    const hasRadarDish = options.hasRadarDish !== undefined ? Boolean(options.hasRadarDish) : true;
    const hasArmorShield = options.hasArmorShield !== undefined ? Boolean(options.hasArmorShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasRadarDish, hasArmorShield, nightMode, scale: S });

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
        tactical_olive: { armor: '#4E614B', frame: '#2E343D', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#22262C', glow: '#FF9E2C' },
        orbital_white: { armor: '#D8DFE6', frame: '#353C47', metal: '#C2CDD8', brass: '#D4A24C', rubber: '#252A32', glow: '#00E5FF' },
        stealth_graphite: { armor: '#3A414A', frame: '#232830', metal: '#9AA6B4', brass: '#C69546', rubber: '#1C2026', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barrelCount,
        hasRadarDish,
        hasArmorShield,
        rPedestal: 0.36 * S,
        pedestalBaseY: 0.14 * S,
        pedestalH: 0.56 * S,
        slewY: 0.72 * S,
        rSlew: 0.31 * S,
        legSpanR: 0.72 * S,
        footPadH: 0.065 * S,
        portX: 0.41 * S,
        portY: 0.42 * S,
        turretDeckY: 0.13 * S,
        turretW: 0.54 * S,
        turretH: 0.20 * S,
        turretD: 0.62 * S,
        cradleHalfW: 0.18 * S,
        trunnionY: 0.36 * S,
        trunnionZ: 0.04 * S,
        receiverW: 0.28 * S,
        receiverH: 0.24 * S,
        receiverD: 0.44 * S,
        breechFrontZ: 0.20 * S,
        recoilStroke: 0.09 * S,
        barrelLen: (barrelCount === 1 ? 0.68 : (barrelCount === 2 ? 0.56 : 0.52)) * S,
        rBarrel: (barrelCount === 1 ? 0.056 : (barrelCount === 2 ? 0.036 : 0.030)) * S,
        rGauge: 0.082 * S,
        rDish: 0.20 * S
    });

    const matArmor = makeMat('mat_sentry_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.42,
        metalness: 0.20,
        hdrMetalness: 0.42,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_sentry_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.46,
        hdrMetalness: 0.78,
        microKind: 'metal'
    });
    const matMachined = makeMat('mat_sentry_machined', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRotaryY = makeMat('mat_sentry_rotary_y', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matBarrelZ = makeMat('mat_sentry_barrel_z', 'metal_hardware', {
        color: '#56606E',
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_sentry_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_sentry_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_sentry_glass', 'glass_clear', {
        color: '#76CEF8',
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sentry_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sentry_armor) matByName.mat_sentry_armor.color.set(p.armor);
        if (matByName.mat_sentry_frame) matByName.mat_sentry_frame.color.set(p.frame);
        if (matByName.mat_sentry_machined) matByName.mat_sentry_machined.color.set(p.metal);
        if (matByName.mat_sentry_rotary_y) matByName.mat_sentry_rotary_y.color.set(p.metal);
        if (matByName.mat_sentry_brass) matByName.mat_sentry_brass.color.set(p.brass);
        if (matByName.mat_sentry_rubber) matByName.mat_sentry_rubber.color.set(p.rubber);
        if (matByName.mat_sentry_glow) {
            matByName.mat_sentry_glow.color.set(g);
            setDayEmissive(matByName.mat_sentry_glow, g, 0.35);
            setNightEmissive(matByName.mat_sentry_glow, g, 1.55);
        }
    });

    // --- 1. Static Tripod Pedestal Base (animGroup) ---
    const hexPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        hexPts.push([Math.cos(a) * L.rPedestal, Math.sin(a) * L.rPedestal]);
    }
    const pedestalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.pedestalH, 0.022 * S, {
        axis: 'y', cornerRadius: 0.04 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const pedestalMesh = markNamedPart(makeMesh('sentry_pedestal_core', pedestalGeo, matArmor));
    pedestalMesh.position.set(0, L.pedestalBaseY + L.pedestalH * 0.5, 0);
    animGroup.add(pedestalMesh);
    pedestalGeo.dispose();

    const lowerPlinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestal * 0.90, 0],
        [L.rPedestal * 0.96, 0.05 * S],
        [L.rPedestal * 0.88, 0.16 * S],
        [0, 0.16 * S]
    ], 18);
    const lowerPlinth = makeMesh('sentry_pedestal_foot_core', lowerPlinthGeo, matFrame);
    lowerPlinth.position.set(0, 0.02 * S, 0);
    animGroup.add(lowerPlinth);
    lowerPlinthGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew * 1.08, 0],
        [L.rSlew * 1.08, 0.045 * S],
        [L.rSlew * 0.96, 0.08 * S],
        [0, 0.08 * S]
    ], 20);
    const upperCollar = markNamedPart(makeMesh('sentry_slew_collar', collarGeo, matFrame));
    upperCollar.position.set(0, L.slewY - 0.07 * S, 0);
    animGroup.add(upperCollar);
    collarGeo.dispose();

    // Recessed front diagnostic bay on pedestal
    const diagBayGeo = makeRecessedPanel(0.26 * S, 0.24 * S, 0.06 * S, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' });
    const diagBay = markNamedPart(makeMesh('sentry_diag_bay', diagBayGeo, matFrame));
    diagBay.position.set(0, L.pedestalBaseY + L.pedestalH * 0.50, L.rPedestal * 0.87 + 0.028 * S);
    animGroup.add(diagBay);
    diagBayGeo.dispose();

    const matDiagScreen = makeCanvasDecal('mat_sentry_diag_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SENTRY-09', w * 0.5, 68, w - 44);
        for (let b = 0; b < 4; b++) {
            ctx2d.fillStyle = b < 3 ? glowHex : '#394656';
            ctx2d.fillRect(32 + b * 48, 102, 36, 76);
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('ARMED · OK', w * 0.5, 220, w - 44);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('sentry_diag_screen', diagBay, matDiagScreen, [0.18 * S, 0.16 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear pedestal battery pack & cooling ribs (back_34 detail)
    const rearBattGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.30 * S, 0.14 * S, 0.02 * S, 2, 2.4));
    const rearBatt = markNamedPart(makeMesh('sentry_rear_battery', rearBattGeo, matFrame));
    rearBatt.position.set(0, L.pedestalBaseY + L.pedestalH * 0.46, -(L.rPedestal * 0.86 + 0.04 * S));
    animGroup.add(rearBatt);
    rearBattGeo.dispose();

    const matHazard = makeCanvasDecal('mat_sentry_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93B';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 24, h);
            ctx2d.lineTo(x + 24 + h * 0.5, 0);
            ctx2d.lineTo(x + h * 0.5, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 96, roughness: 0.55 });
    mountSurfaceDecal('sentry_rear_hazard', rearBatt, matHazard, [0.22 * S, 0.075 * S], {
        face: '-z', offsetUV: [0, -0.08 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Side power conduit ports (below turret sweep plane)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.085 * S, 0],
        [0.085 * S, 0.028 * S],
        [0.062 * S, 0.028 * S],
        [0.062 * S, 0.10 * S],
        [0, 0.10 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`sentry_power_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMachined);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rPedestal * 0.88), L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // 3 Radial Stabilizer Outrigger Legs (30° fwd-left, 150° fwd-right, 270° rear)
    const legAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.footPadH, 0.28 * S, 0.018 * S, 2, 2.4));
    const footCapGeo = makeRoundedBox(0.16 * S, 0.045 * S, 0.20 * S, 0.012 * S, 2, 2.4);
    const hipMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.02 * S, 2, 2.4));
    const anchorBoltGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.032 * S], [0, 0.032 * S]], 8);

    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const dirX = Math.cos(ang);
        const dirZ = Math.sin(ang);
        const tag = i === 0 ? 'fl' : (i === 1 ? 'fr' : 'rear');

        const hipPos = [dirX * (L.rPedestal * 0.86), L.pedestalBaseY + L.pedestalH * 0.62, dirZ * (L.rPedestal * 0.86)];
        const lowPos = [dirX * (L.rPedestal * 0.82), L.pedestalBaseY + 0.06 * S, dirZ * (L.rPedestal * 0.82)];
        const footPos = [dirX * L.legSpanR, L.footPadH * 0.5, dirZ * L.legSpanR];
        const midLegPos = [dirX * (L.legSpanR * 0.72), L.footPadH + 0.16 * S, dirZ * (L.legSpanR * 0.72)];

        const hip = makeMesh(`sentry_leg_hip_${tag}`, hipMountGeo, matFrame);
        hip.position.set(hipPos[0], hipPos[1], hipPos[2]);
        hip.rotation.y = Math.atan2(dirX, dirZ);
        animGroup.add(hip);

        makeStrutBetween(`sentry_leg_main_${tag}`, hipPos, [footPos[0], footPos[1] + 0.04 * S, footPos[2]], [0.052 * S, 0.042 * S], matArmor, {
            embed: 0.025 * S, radialSeg: 10, parent: animGroup
        });
        makeStrutBetween(`sentry_leg_brace_${tag}`, lowPos, midLegPos, [0.026 * S, 0.022 * S], matMachined, {
            embed: 0.022 * S, radialSeg: 8, parent: animGroup
        });

        const foot = markNamedPart(makeMesh(`sentry_foot_pad_${tag}`, footPadGeo, matRubber));
        foot.position.set(footPos[0], footPos[1], footPos[2]);
        foot.rotation.y = Math.atan2(dirX, dirZ);
        animGroup.add(foot);

        const cap = makeMesh(`sentry_foot_cap_${tag}`, footCapGeo, matFrame);
        cap.position.set(footPos[0], L.footPadH + 0.018 * S, footPos[2]);
        cap.rotation.y = Math.atan2(dirX, dirZ);
        animGroup.add(cap);

        const bolt = makeMesh(`sentry_foot_bolt_${tag}`, anchorBoltGeo, matBrass);
        bolt.position.set(dirX * (L.legSpanR + 0.065 * S), L.footPadH - 0.005 * S, dirZ * (L.legSpanR + 0.065 * S));
        animGroup.add(bolt);
    }
    footPadGeo.dispose();
    footCapGeo.dispose();
    hipMountGeo.dispose();
    anchorBoltGeo.dispose();

    // --- 2. Rotating Turret Yaw Assembly (turret_yaw_pivot) ---
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rSlew * 0.96, -0.02 * S],
        [L.rSlew * 1.02, 0.02 * S],
        [L.rSlew * 0.92, 0.075 * S],
        [0, 0.075 * S]
    ], 22);
    turretYaw.add(makeMesh('sentry_slew_bearing', slewRingGeo, matRotaryY));
    slewRingGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.035 * S, 2, 2.4, 0.92));
    const turretDeck = markNamedPart(makeMesh('sentry_turret_deck', deckGeo, matArmor));
    turretDeck.position.set(0, L.turretDeckY, -0.04 * S);
    turretYaw.add(turretDeck);
    deckGeo.dispose();

    // Twin U-shaped trunnion cheeks supporting barrel_pitch_pivot
    const cheekPts = [
        [-0.18 * S, 0],
        [0.14 * S, 0],
        [0.11 * S, 0.28 * S],
        [-0.08 * S, 0.28 * S],
        [-0.18 * S, 0.14 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.065 * S, 0.012 * S, {
        axis: 'x', cornerRadius: 0.018 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const axleCapGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.032 * S], [0.034 * S, 0.048 * S], [0, 0.048 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`sentry_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * (L.cradleHalfW + 0.032 * S), L.turretDeckY + L.turretH * 0.34, L.trunnionZ);
        turretYaw.add(cheek);

        const cap = makeMesh(`sentry_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, axleCapGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cradleHalfW + 0.060 * S), L.trunnionY, L.trunnionZ);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    axleCapGeo.dispose();

    // Hero Asymmetry 1 (+X Left): Armored Side Ammo Box & Feed Chute
    const ammoBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.34 * S, 0.022 * S, 2, 2.4));
    const ammoBox = markNamedPart(makeMesh('sentry_ammo_box_l', ammoBoxGeo, matArmor));
    ammoBox.position.set(L.turretW * 0.5 + 0.075 * S, L.turretDeckY + 0.04 * S, -0.02 * S);
    turretYaw.add(ammoBox);
    ammoBoxGeo.dispose();

    const feedChuteGeo = makeRoundedBox(0.10 * S, 0.08 * S, 0.16 * S, 0.012 * S, 2, 2.5);
    const feedChute = makeMesh('sentry_ammo_chute_l', feedChuteGeo, matFrame);
    feedChute.position.set(L.cradleHalfW + 0.09 * S, L.turretDeckY + 0.14 * S, 0.02 * S);
    turretYaw.add(feedChute);
    feedChuteGeo.dispose();

    const matAmmoStencil = makeCanvasDecal('mat_sentry_ammo_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E5A93B';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E5A93B';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('20MM AP', w * 0.5, h * 0.48, w - 36);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('400 RDS', w * 0.5, h * 0.78, w - 36);
    }, { width: 256, height: 160, roughness: 0.52 });
    mountSurfaceDecal('sentry_ammo_decal', ammoBox, matAmmoStencil, [0.24 * S, 0.15 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    // Hero Asymmetry 2 (-X Right): Thermal Rangefinder / Optic Pod
    const opticBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.15 * S, 0.24 * S, 0.022 * S, 2, 2.4));
    const opticBody = markNamedPart(makeMesh('sentry_optic_pod_r', opticBodyGeo, matFrame));
    opticBody.position.set(-(L.turretW * 0.5 + 0.055 * S), L.turretDeckY + 0.08 * S, 0.04 * S);
    turretYaw.add(opticBody);
    opticBodyGeo.dispose();

    const lensBezelGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.036 * S], [0.038 * S, 0.046 * S], [0, 0.046 * S]
    ], 14);
    lensBezelGeo.rotateX(Math.PI * 0.5);
    const lensBezel = makeMesh('sentry_optic_bezel', lensBezelGeo, matMachined);
    lensBezel.position.set(-(L.turretW * 0.5 + 0.055 * S), L.turretDeckY + 0.08 * S, 0.155 * S);
    turretYaw.add(lensBezel);
    lensBezelGeo.dispose();

    const lensEye = makeMesh('sentry_optic_core', new THREE.SphereGeometry(0.034 * S, 12, 10), matGlow, false);
    lensEye.position.set(-(L.turretW * 0.5 + 0.055 * S), L.turretDeckY + 0.08 * S, 0.182 * S);
    turretYaw.add(lensEye);

    const lensGlass = makeMesh('sentry_optic_glass', new THREE.SphereGeometry(0.042 * S, 12, 10), matGlass, false);
    lensGlass.position.set(-(L.turretW * 0.5 + 0.055 * S), L.turretDeckY + 0.08 * S, 0.184 * S);
    turretYaw.add(lensGlass);

    // Rear Turret Bustle: Heat-Sink Louvers + Circular Pressure Gauge + Energy Core Pivot
    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.22 * S, 0.22 * S, 0.028 * S, 2, 2.4));
    const bustleMesh = markNamedPart(makeMesh('sentry_rear_bustle', bustleGeo, matFrame));
    bustleMesh.position.set(0, L.turretDeckY + 0.04 * S, -0.34 * S);
    turretYaw.add(bustleMesh);
    bustleGeo.dispose();

    const finGeo = makeRoundedBox(0.32 * S, 0.022 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`sentry_bustle_fin_${f + 1}`, finGeo, matMachined);
        fin.position.set(0, L.turretDeckY - 0.02 * S + f * 0.052 * S, -0.455 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    // Circular Pressure/Charge Gauge on Bustle Top-Right (-X)
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.034 * S], [L.rGauge * 0.88, 0.042 * S], [0, 0.042 * S]
    ], 18);
    const gaugeBody = makeMesh('sentry_charge_gauge_body', gaugeBodyGeo, matBrass);
    gaugeBody.position.set(-0.12 * S, L.turretDeckY + 0.145 * S, -0.34 * S);
    turretYaw.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matChargeGauge = makeCanvasDecal('mat_sentry_charge_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20
    });
    const gaugeCapDia = L.rGauge * 2 * 0.86;
    mountSurfaceDecal('sentry_charge_gauge_face', gaugeBody, matChargeGauge, [gaugeCapDia, gaugeCapDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    // Standard Energy Core Node (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0.11 * S, L.turretDeckY + 0.175 * S, -0.34 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCellGeo = makeLatheProfile([
        [0, -0.045 * S], [0.052 * S, -0.045 * S], [0.058 * S, 0], [0.052 * S, 0.045 * S], [0, 0.045 * S]
    ], 12);
    corePivot.add(makeMesh('sentry_energy_core', coreCellGeo, matGlow, false));
    coreCellGeo.dispose();

    const coreCapGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.064 * S, 0.022 * S], [0, 0.022 * S]], 12);
    const coreBase = makeMesh('sentry_core_mount', coreCapGeo, matFrame);
    coreBase.position.set(0.11 * S, L.turretDeckY + 0.125 * S, -0.34 * S);
    turretYaw.add(coreBase);
    coreCapGeo.dispose();

    // Optional Rotating Tactical Radar Dish (rotor_pivot, centered at [0,0,0])
    if (L.hasRadarDish) {
        const radarMastGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.036 * S, 0.14 * S], [0.048 * S, 0.16 * S], [0, 0.16 * S]
        ], 12);
        const radarMast = makeMesh('sentry_radar_mast', radarMastGeo, matFrame);
        radarMast.position.set(0, L.turretDeckY + 0.14 * S, -0.36 * S);
        turretYaw.add(radarMast);
        radarMastGeo.dispose();

        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0, L.turretDeckY + 0.31 * S, -0.36 * S], {
            role: 'radar_scanner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const dishHubGeo = makeLatheProfile([[0, -0.03 * S], [0.048 * S, -0.03 * S], [0.048 * S, 0.04 * S], [0, 0.04 * S]], 12);
        radarPivot.add(makeMesh('sentry_radar_hub', dishHubGeo, matRotaryY));
        dishHubGeo.dispose();

        const dishGeo = makeCurvedPatch(L.rDish * 1.9, L.rDish * 1.15, 0.018 * S, 0.45, 0.30, { segX: 12, segY: 8, oval: 0.75 });
        const dishMesh = markNamedPart(makeMesh('sentry_radar_dish', dishGeo, matRotaryY));
        dishMesh.position.set(0, 0.065 * S, 0.01 * S);
        radarPivot.add(dishMesh);
        dishGeo.dispose();

        const feedHornGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.014 * S, 0.09 * S], [0.026 * S, 0.11 * S], [0, 0.11 * S]
        ], 10);
        feedHornGeo.rotateX(Math.PI * 0.5);
        const feedHorn = makeMesh('sentry_radar_feed', feedHornGeo, matBrass);
        feedHorn.position.set(0, 0.065 * S, 0.015 * S);
        radarPivot.add(feedHorn);
        feedHornGeo.dispose();
    }

    // --- 3. Elevating Weapon Pod (barrel_pitch_pivot) ---
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionY, L.trunnionZ], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 15] }
    }));

    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverD, 0.028 * S, 2, 2.4));
    const receiverMesh = markNamedPart(makeMesh('sentry_weapon_receiver', receiverGeo, matArmor));
    receiverMesh.position.set(0, 0, -0.02 * S);
    barrelPitch.add(receiverMesh);
    receiverGeo.dispose();

    // Top optical targeting visor + tactical accessory rail
    const visorHoodGeo = makeRoundedBox(0.20 * S, 0.062 * S, 0.22 * S, 0.014 * S, 2, 2.5);
    const visorHood = makeMesh('sentry_top_rail_housing', visorHoodGeo, matFrame);
    visorHood.position.set(0, L.receiverH * 0.5 + 0.022 * S, 0.02 * S);
    barrelPitch.add(visorHood);
    visorHoodGeo.dispose();

    const visorBar = makeMesh('sentry_targeting_bar', makeRoundedBox(0.14 * S, 0.024 * S, 0.03 * S, 0.006 * S, 1, 2.5), matGlow, false);
    visorBar.position.set(0, L.receiverH * 0.5 + 0.022 * S, 0.125 * S);
    barrelPitch.add(visorBar);

    const breechRearGeo = makeRoundedBox(0.22 * S, 0.16 * S, 0.06 * S, 0.014 * S, 2, 2.4);
    const breechRear = makeMesh('sentry_breech_block', breechRearGeo, matFrame);
    breechRear.position.set(0, 0, -L.receiverD * 0.5 - 0.03 * S);
    barrelPitch.add(breechRear);
    breechRearGeo.dispose();

    // Optional Angled Ballistic Gun Shields (hasArmorShield)
    if (L.hasArmorShield) {
        const shieldPts = [
            [-0.12 * S, -0.14 * S],
            [0.14 * S, -0.12 * S],
            [0.11 * S, 0.15 * S],
            [-0.10 * S, 0.14 * S]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.026 * S, 0.007 * S, {
            axis: 'z', cornerRadius: 0.015 * S, cornerSegments: 2, bevelSegments: 2
        }));
        const braceGeo = makeRoundedBox(0.08 * S, 0.05 * S, 0.05 * S, 0.008 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const shield = markNamedPart(makeMesh(`sentry_gun_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matArmor));
            shield.position.set(sgn * (L.receiverW * 0.5 + 0.13 * S), 0.01 * S, 0.15 * S);
            shield.rotation.y = -sgn * 0.28;
            barrelPitch.add(shield);

            const brace = makeMesh(`sentry_shield_brace_${sgn > 0 ? 'l' : 'r'}`, braceGeo, matFrame);
            brace.position.set(sgn * (L.receiverW * 0.5 + 0.04 * S), 0.0, 0.12 * S);
            barrelPitch.add(brace);
        }
        shieldGeo.dispose();
        braceGeo.dispose();
    }

    // Telescoping Hydraulic Elevation Actuator (look_at_pair across turret_yaw -> barrel_pitch)
    buildTelescopingPiston(
        'sentry_elev_piston',
        turretYaw, [0, L.turretDeckY + L.turretH * 0.45, 0.22 * S],
        barrelPitch, [0, -L.receiverH * 0.44, 0.14 * S],
        [0.028 * S, 0.017 * S],
        { cylinder: matFrame, rod: matMachined },
        { embed: 0.018 * S, maxStrokeRatio: 1.45 }
    );

    // --- 4. Recoiling Barrel Cluster (recoil_pivot, prismatic_slide -Z) ---
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, L.breechFrontZ], {
        role: 'weapon_recoil', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, 1]
    }));

    const barrelOffsets = L.barrelCount === 1
        ? [[0, 0]]
        : (L.barrelCount === 2
            ? [[-0.075 * S, 0], [0.075 * S, 0]]
            : [[0, 0.048 * S], [-0.056 * S, -0.036 * S], [0.056 * S, -0.036 * S]]);

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.45, 0],
        [L.rBarrel * 1.45, L.barrelLen * 0.22],
        [L.rBarrel * 1.15, L.barrelLen * 0.26],
        [L.rBarrel * 1.05, L.barrelLen * 0.84],
        [L.rBarrel * 1.38, L.barrelLen * 0.86],
        [L.rBarrel * 1.38, L.barrelLen],
        [0, L.barrelLen]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);

    const muzzleTipGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.18, 0],
        [L.rBarrel * 1.18, 0.055 * S],
        [L.rBarrel * 0.85, 0.065 * S],
        [0, 0.065 * S]
    ], 12);
    muzzleTipGeo.rotateX(Math.PI * 0.5);

    for (let b = 0; b < barrelOffsets.length; b++) {
        const [bx, by] = barrelOffsets[b];
        const bMesh = markNamedPart(makeMesh(`sentry_barrel_${b + 1}`, barrelGeo, matBarrelZ));
        bMesh.position.set(bx, by, -0.03 * S);
        recoilPivot.add(bMesh);

        const tipMesh = makeMesh(`sentry_muzzle_brake_${b + 1}`, muzzleTipGeo, matFrame);
        tipMesh.position.set(bx, by, L.barrelLen - 0.035 * S);
        recoilPivot.add(tipMesh);
    }
    barrelGeo.dispose();
    muzzleTipGeo.dispose();

    // Barrel shroud / clamp collar(s)
    if (L.barrelCount === 1) {
        const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, L.barrelLen * 0.48, 0.022 * S, 2, 2.4));
        const shroud = makeMesh('sentry_barrel_shroud', shroudGeo, matFrame);
        shroud.position.set(0, 0, L.barrelLen * 0.26);
        recoilPivot.add(shroud);
        shroudGeo.dispose();
    } else if (L.barrelCount === 2) {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.095 * S, 0.06 * S, 0.015 * S, 2, 2.4));
        for (const zFrac of [0.34, 0.72]) {
            const clampMesh = makeMesh(`sentry_barrel_clamp_${zFrac < 0.5 ? 'mid' : 'fwd'}`, clampGeo, matMachined);
            clampMesh.position.set(0, 0, L.barrelLen * zFrac);
            recoilPivot.add(clampMesh);
        }
        clampGeo.dispose();
    } else {
        const ringGeo = makeLatheProfile([[0, 0], [0.105 * S, 0], [0.105 * S, 0.045 * S], [0, 0.045 * S]], 16);
        ringGeo.rotateX(Math.PI * 0.5);
        for (const zFrac of [0.34, 0.72]) {
            const ring = makeMesh(`sentry_cluster_collar_${zFrac < 0.5 ? 'mid' : 'fwd'}`, ringGeo, matMachined);
            ring.position.set(0, 0, L.barrelLen * zFrac);
            recoilPivot.add(ring);
        }
        ringGeo.dispose();
    }

    // --- 5. Sockets & Analytical Colliders ---
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.035 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('optic_rail', barrelPitch, [0, L.receiverH * 0.5 + 0.055 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([pedestalMesh, lowerPlinth, rearBatt], { name: 'col_sentry_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretDeck, bustleMesh, ammoBox, opticBody], { name: 'col_sentry_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_sentry_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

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