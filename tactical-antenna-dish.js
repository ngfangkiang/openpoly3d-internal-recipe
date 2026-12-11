// Asset: tactical_antenna_dish | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Parabolic tactical comms & radar dish on armored outrigger pedestal with 360° slew turret & elevation piston.

export const meta = {
    id: 'tactical_antenna_dish',
    name: 'Tactical Antenna Dish',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_sweep', 'signal_relay', 'pipe_ports'],
    sceneTags: ['radar', 'antenna', 'dish', 'tactical', 'military', 'comms', 'machinery', 'turret'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'arctic_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.94, step: 0.04 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSideTransceiver: { type: 'boolean', group: 'structure', default: true },
        hasFeedCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Olive Tactical Array',
            values: { colorway: 'olive_drab', accentColor: '', dishRadius: 0.78, scale: 1.0, hasSideTransceiver: true, hasFeedCage: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Field Dish',
            values: { colorway: 'desert_tan', accentColor: '', dishRadius: 0.62, scale: 0.85, hasSideTransceiver: false, hasFeedCage: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Arctic Long-Range',
            values: { colorway: 'arctic_ops', accentColor: '', dishRadius: 0.94, scale: 1.18, hasSideTransceiver: true, hasFeedCage: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Active Uplink',
            values: { colorway: 'olive_drab', accentColor: '#00E5FF', dishRadius: 0.82, scale: 1.0, hasSideTransceiver: true, hasFeedCage: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Desert Recon Dish',
            values: { colorway: 'desert_tan', accentColor: '#FF9E2C', dishRadius: 0.74, scale: 1.05, hasSideTransceiver: false, hasFeedCage: true, nightMode: false }
        }
    },
    relatedAssets: ['tactical_field_generator', 'armored_comms_truck', 'sentry_radar_tower', 'portable_uplink_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_ops'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadiusRaw = clamp(options.dishRadius, 0.62, 0.94, 0.78);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const hasSideTransceiver = options.hasSideTransceiver !== undefined ? Boolean(options.hasSideTransceiver) : true;
    const hasFeedCage = options.hasFeedCage !== undefined ? Boolean(options.hasFeedCage) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, dishRadius: dishRadiusRaw, scale: S, hasSideTransceiver, hasFeedCage, nightMode });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#4F5D46', frame: '#343A42', steel: '#B8C4D0', base: '#272C33', accent: '#D4A24C', glow: '#00E5FF' },
        desert_tan: { armor: '#C4A87C', frame: '#453F38', steel: '#C2BEB4', base: '#2E2A26', accent: '#D48A3B', glow: '#FF9E2C' },
        arctic_ops: { armor: '#D6DEE6', frame: '#3B4552', steel: '#9BAAB8', base: '#28303B', accent: '#E06C3E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.08 * S,
        baseH: 0.16 * S,
        baseD: 1.08 * S,
        outriggerSpan: 0.84 * S,
        pedH: 0.76 * S,
        rPedBot: 0.36 * S,
        rPedTop: 0.28 * S,
        slewY: 0.92 * S,
        rSlew: 0.34 * S,
        deckH: 0.12 * S,
        yokeHalfW: 0.25 * S,
        trunnionLocalY: 0.56 * S,
        rDish: dishRadiusRaw * S,
        dishDepth: dishRadiusRaw * 0.30 * S,
        focalZ: dishRadiusRaw * 0.74 * S,
        rFeed: 0.085 * S,
        portX: 0.42 * S,
        portY: 0.44 * S,
        tiltRad: -22 * Math.PI / 180
    });

    const matArmor = makeMat('mat_antenna_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.56, metalness: 0.14, hdrMetalness: 0.24,
        aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_antenna_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82,
        aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_antenna_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_antenna_brass', 'metal_hardware', {
        color: pal.accent, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matBase = makeMat('mat_antenna_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_antenna_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_antenna_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_antenna_armor) matByName.mat_antenna_armor.color.set(p.armor);
        if (matByName.mat_antenna_frame) matByName.mat_antenna_frame.color.set(p.frame);
        if (matByName.mat_antenna_steel) matByName.mat_antenna_steel.color.set(p.steel);
        if (matByName.mat_antenna_brass) matByName.mat_antenna_brass.color.set(p.accent);
        if (matByName.mat_antenna_base) matByName.mat_antenna_base.color.set(p.base);
        if (matByName.mat_antenna_beacon) {
            matByName.mat_antenna_beacon.color.set(g);
            setDayEmissive(matByName.mat_antenna_beacon, g, 0.35);
            setNightEmissive(matByName.mat_antenna_beacon, g, 1.55);
        }
    });

    // --- 1. Base Plinth, Outriggers & Pedestal (Static on animGroup) ---
    const baseParts = [];
    const basePlinth = markNamedPart(makeMesh('antenna_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5)), matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);
    baseParts.push(basePlinth);

    const skirtGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.46 * S, 0.05 * S], [0.40 * S, 0.09 * S], [0, 0.09 * S]
    ], 8);
    const baseSkirt = makeMesh('antenna_base_skirt', bakeConvexEdgeHighlight(skirtGeo), matFrame);
    baseSkirt.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(baseSkirt);
    baseParts.push(baseSkirt);
    skirtGeo.dispose();

    const footPadGeo = makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.018 * S, 2, 2.4);
    const boltGeo = makeRoundedBox(0.05 * S, 0.035 * S, 0.05 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const fx = cx * L.outriggerSpan;
        const fz = cz * L.outriggerSpan;

        const pad = makeMesh(`antenna_outrigger_pad_${i + 1}`, footPadGeo, matBase);
        pad.position.set(fx, 0.035 * S, fz);
        pad.rotation.y = -ang;
        animGroup.add(pad);
        baseParts.push(pad);

        const arm = makeStrutBetween(
            `antenna_outrigger_arm_${i + 1}`,
            [cx * 0.34 * S, L.baseH + 0.14 * S, cz * 0.34 * S],
            [fx, 0.065 * S, fz],
            [0.068 * S, 0.052 * S],
            matArmor,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
        baseParts.push(arm);

        const bolt = makeMesh(`antenna_outrigger_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(fx, 0.08 * S, fz);
        animGroup.add(bolt);
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.rPedBot, 0],
        [L.rPedBot, 0.12 * S],
        [L.rPedTop + 0.03 * S, L.pedH * 0.55],
        [L.rPedTop, L.pedH - 0.08 * S],
        [L.rPedTop + 0.05 * S, L.pedH - 0.06 * S],
        [L.rPedTop + 0.05 * S, L.pedH],
        [0, L.pedH]
    ], 12);
    const pedestal = markNamedPart(makeMesh('antenna_pedestal_column', bakeConvexEdgeHighlight(pedGeo), matArmor));
    pedestal.position.set(0, L.baseH, 0);
    animGroup.add(pedestal);
    baseParts.push(pedestal);
    pedGeo.dispose();

    const serviceBox = makeMesh('antenna_service_bay', makeRecessedPanel(0.30 * S, 0.34 * S, 0.10 * S, 0.032 * S, 0.035 * S, 0.010 * S, { upAxis: '+z' }), matFrame);
    serviceBox.position.set(0, L.baseH + 0.38 * S, L.rPedTop + 0.035 * S);
    animGroup.add(serviceBox);

    const matDial = makeCanvasDecal('mat_antenna_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GHZ', w * 0.5, h * 0.78, w * 0.60);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('antenna_signal_dial', serviceBox, matDial, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', insideRecess: true, recessDepth: 0.035 * S,
        surfaceOffset: 0.005 * S, parent: animGroup
    });

    const dialRimGeo = new THREE.TorusGeometry(0.088 * S, 0.012 * S, 8, 16);
    const dialRim = makeMesh('antenna_dial_bezel', dialRimGeo, matBrass);
    dialRim.position.set(0, L.baseH + 0.38 * S, L.rPedTop + 0.056 * S);
    animGroup.add(dialRim);
    dialRimGeo.dispose();

    const finGeo = makeRoundedBox(0.34 * S, 0.028 * S, 0.08 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`antenna_ped_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.22 * S + f * 0.11 * S, -(L.rPedTop + 0.035 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0], [0.125 * S, 0], [0.125 * S, 0.035 * S],
        [0.095 * S, 0.035 * S], [0.095 * S, 0.15 * S], [0.065 * S, 0.15 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`antenna_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedTop + 0.01 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    if (hasSideTransceiver) {
        const txX = -0.58 * S;
        const txY = L.baseH + 0.22 * S;
        const txZ = 0.06 * S;
        const txBox = markNamedPart(makeMesh('antenna_side_transceiver', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, 0.42 * S, 0.026 * S, 2, 2.5)), matArmor));
        txBox.position.set(txX, txY, txZ);
        animGroup.add(txBox);
        baseParts.push(txBox);

        const txBezel = makeMesh('antenna_tx_screen_bezel', makeRecessedPanel(0.24 * S, 0.18 * S, 0.04 * S, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' }), matFrame);
        txBezel.position.set(txX, txY + 0.08 * S, txZ + 0.21 * S);
        animGroup.add(txBezel);

        const matScreen = makeCanvasDecal('mat_antenna_spectrum', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0B161E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#1E3A4C';
            ctx2d.lineWidth = 3;
            for (let g = 1; g < 4; g++) {
                ctx2d.beginPath(); ctx2d.moveTo(0, h * g * 0.25); ctx2d.lineTo(w, h * g * 0.25); ctx2d.stroke();
            }
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.beginPath();
            for (let i = 0; i <= 16; i++) {
                const px = (i / 16) * w;
                const py = h * 0.55 - Math.sin(i * 0.85) * h * 0.22 - (i === 8 ? h * 0.18 : 0);
                if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
            ctx2d.fillStyle = '#B8E8FF';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('TX LOCK 14.2', 18, 38, w - 36);
        }, {
            width: 256, height: 192, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35
        });
        mountSurfaceDecal('antenna_tx_screen', txBezel, matScreen, [0.185 * S, 0.125 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.020 * S,
            surfaceOffset: 0.004 * S, parent: animGroup
        });

        const txGlass = makeMesh('antenna_tx_glass', makeRoundedBox(0.19 * S, 0.13 * S, 0.008 * S, 0.002 * S, 1, 2.0), matGlass, false);
        txGlass.position.set(txX, txY + 0.08 * S, txZ + 0.226 * S);
        animGroup.add(txGlass);

        const txRack = makeMesh('antenna_tx_pedestal_mount', makeRoundedBox(0.28 * S, 0.06 * S, 0.36 * S, 0.012 * S, 1, 2.5), matFrame);
        txRack.position.set(txX, L.baseH + 0.01 * S, txZ);
        animGroup.add(txRack);

        const cableGeo = makeTaperedTube([
            [txX + 0.13 * S, txY + 0.10 * S, txZ - 0.06 * S],
            [txX + 0.24 * S, txY + 0.02 * S, txZ - 0.08 * S],
            [-L.rPedTop * 0.92, L.baseH + 0.20 * S, -0.02 * S]
        ], 0.024 * S, 12, 8);
        animGroup.add(makeMesh('antenna_tx_cable_a', cableGeo, matBase));
        cableGeo.dispose();

        const cableGeo2 = makeTaperedTube([
            [txX + 0.13 * S, txY - 0.04 * S, txZ + 0.04 * S],
            [txX + 0.23 * S, txY - 0.10 * S, txZ + 0.02 * S],
            [-L.rPedBot * 0.88, L.baseH + 0.08 * S, 0.04 * S]
        ], 0.020 * S, 12, 8);
        animGroup.add(makeMesh('antenna_tx_cable_b', cableGeo2, matBase));
        cableGeo2.dispose();
    }

    // --- 2. Azimuth Turret (turret_yaw_pivot, 360° Y-axis) ---
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(24, L.rSlew, L.rSlew * 0.90, 0.48), 0.065 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    slewGearGeo.rotateX(Math.PI * 0.5);
    const slewGear = markNamedPart(makeMesh('antenna_slew_ring', slewGearGeo, matSteel));
    slewGear.position.set(0, 0.032 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, 0.055 * S], [L.rSlew * 0.96, 0.055 * S],
        [L.rSlew * 0.96, 0.055 * S + L.deckH], [L.rSlew * 0.88, 0.055 * S + L.deckH + 0.025 * S],
        [0, 0.055 * S + L.deckH + 0.025 * S]
    ], 16);
    const turretDeck = markNamedPart(makeMesh('antenna_turret_deck', bakeConvexEdgeHighlight(deckGeo), matFrame));
    turretYawPivot.add(turretDeck);
    deckGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.48 * S, 0.26 * S, 0.024 * S, 2, 2.5, 0.80));
    const capGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.06 * S, 0.065 * S], [0, 0.065 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`antenna_yoke_cheek_${tag}`, cheekGeo, matArmor);
        cheek.position.set(sgn * L.yokeHalfW, 0.36 * S, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`antenna_trunnion_cap_${tag}`, capGeo, matSteel);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.045 * S), L.trunnionLocalY, 0);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    const cwHousing = markNamedPart(makeMesh('antenna_servo_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 0.26 * S, 0.028 * S, 2, 2.5)), matArmor));
    cwHousing.position.set(0, 0.26 * S, -0.28 * S);
    turretYawPivot.add(cwHousing);

    const matHazard = makeCanvasDecal('mat_antenna_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1D2128';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 14, h);
            ctx2d.lineTo(i * 44 - 36, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1D2128';
        ctx2d.fillRect(w * 0.16, h * 0.24, w * 0.68, h * 0.52);
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RF HAZARD', w * 0.5, h * 0.60, w * 0.60);
    }, { width: 256, height: 96, transparent: false });
    mountSurfaceDecal('antenna_hazard_plate', cwHousing, matHazard, [0.30 * S, 0.11 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    const strobeBase = makeMesh('antenna_strobe_base', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.045 * S, 0.045 * S], [0, 0.045 * S]], 10), matFrame);
    strobeBase.position.set(0.14 * S, 0.375 * S, -0.30 * S);
    const strobeDome = makeMesh('antenna_strobe_beacon', new THREE.SphereGeometry(0.045 * S, 10, 8), matGlow, false);
    strobeDome.position.set(0.14 * S, 0.43 * S, -0.30 * S);
    turretYawPivot.add(strobeBase, strobeDome);

    // --- 3. Elevation Pitch & Parabolic Dish (barrel_pitch_pivot -> dish_pitch_offset) ---
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 8] }
    }));

    const dishPitchOffset = makeOffsetGroup(barrelPitchPivot, 'dish_pitch_offset', { rot: [L.tiltRad, 0, 0] });

    const axleBar = makeMesh('antenna_trunnion_axle', makeLatheProfile([[0, -L.yokeHalfW], [0.055 * S, -L.yokeHalfW], [0.055 * S, L.yokeHalfW], [0, L.yokeHalfW]], 10), matSteel);
    axleBar.rotation.z = Math.PI * 0.5;
    dishPitchOffset.add(axleBar);

    const backHubGeo = makeLatheProfile([
        [0, -0.14 * S], [0.16 * S, -0.14 * S], [0.22 * S, -0.06 * S],
        [0.24 * S, 0.08 * S], [0, 0.08 * S]
    ], 12);
    backHubGeo.rotateX(Math.PI * 0.5);
    const dishHub = markNamedPart(makeMesh('antenna_dish_hub', bakeConvexEdgeHighlight(backHubGeo), matFrame));
    dishPitchOffset.add(dishHub);
    backHubGeo.dispose();

    const dishPts = [];
    const dishSteps = 10;
    const dishWall = 0.042 * S;
    dishPts.push([0, 0.07 * S]);
    for (let i = 1; i <= dishSteps; i++) {
        const u = i / dishSteps;
        const r = u * L.rDish;
        const y = 0.07 * S + u * u * L.dishDepth;
        dishPts.push([r, y]);
    }
    dishPts.push([L.rDish + 0.024 * S, 0.07 * S + L.dishDepth + 0.008 * S]);
    dishPts.push([L.rDish + 0.024 * S, 0.07 * S + L.dishDepth - dishWall]);
    for (let i = dishSteps; i >= 1; i--) {
        const u = i / dishSteps;
        const r = u * L.rDish;
        const y = 0.07 * S + u * u * L.dishDepth - dishWall;
        dishPts.push([r, y]);
    }
    dishPts.push([0, 0.07 * S - dishWall]);

    const dishGeo = makeLatheProfile(dishPts, 28, null, 38);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('antenna_parabolic_dish', bakeConvexEdgeHighlight(dishGeo), matArmor));
    dishPitchOffset.add(dishMesh);
    dishGeo.dispose();

    const innerRingGeo = new THREE.TorusGeometry(L.rDish * 0.52, 0.014 * S, 8, 24);
    const innerRing = makeMesh('antenna_dish_stiffener_ring', innerRingGeo, matSteel);
    innerRing.position.set(0, 0, 0.07 * S + 0.27 * L.dishDepth - dishWall * 0.65);
    dishPitchOffset.add(innerRing);
    innerRingGeo.dispose();

    const clampGeo = makeRoundedBox(0.065 * S, 0.095 * S, 0.075 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const cx = Math.cos(ang);
        const cy = Math.sin(ang);

        makeStrutBetween(
            `antenna_back_rib_${i + 1}`,
            [cx * 0.18 * S, cy * 0.18 * S, 0.02 * S],
            [cx * (L.rDish * 0.92), cy * (L.rDish * 0.92), 0.07 * S + 0.84 * L.dishDepth - dishWall * 0.5],
            [0.028 * S, 0.020 * S],
            matFrame,
            { embed: 0.02 * S, radialSeg: 6, parent: dishPitchOffset }
        );

        const rimClamp = makeMesh(`antenna_rim_clamp_${i + 1}`, clampGeo, matBrass);
        rimClamp.position.set(cx * (L.rDish + 0.014 * S), cy * (L.rDish + 0.014 * S), 0.07 * S + L.dishDepth - 0.015 * S);
        rimClamp.rotation.z = ang - Math.PI * 0.5;
        dishPitchOffset.add(rimClamp);
    }
    clampGeo.dispose();

    // --- 4. Feed Horn, Tri-Struts & Optional Protective Feed Cage ---
    const feedCenterZ = 0.07 * S + L.focalZ;
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
        const rAnchor = L.rDish * 0.72;
        const zAnchor = 0.07 * S + 0.52 * L.dishDepth;
        makeStrutBetween(
            `antenna_feed_strut_${i + 1}`,
            [Math.cos(ang) * rAnchor, Math.sin(ang) * rAnchor, zAnchor],
            [Math.cos(ang) * (L.rFeed * 0.85), Math.sin(ang) * (L.rFeed * 0.85), feedCenterZ - 0.04 * S],
            [0.022 * S, 0.018 * S],
            matSteel,
            { embed: 0.025 * S, radialSeg: 8, parent: dishPitchOffset }
        );
    }

    const waveguide = makeStrutBetween(
        'antenna_feed_waveguide',
        [0, 0, 0.04 * S],
        [0, 0, feedCenterZ - 0.06 * S],
        0.028 * S,
        matFrame,
        { embed: 0.025 * S, radialSeg: 8, parent: dishPitchOffset }
    );
    dishPitchOffset.add(waveguide);

    const feedGeo = makeLatheProfile([
        [0, -0.10 * S], [L.rFeed * 0.72, -0.10 * S],
        [L.rFeed, -0.04 * S], [L.rFeed, 0.04 * S],
        [L.rFeed * 1.18, 0.06 * S], [L.rFeed * 1.18, 0.10 * S],
        [L.rFeed * 0.78, 0.13 * S], [0, 0.13 * S]
    ], 14);
    feedGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('antenna_feed_horn', bakeConvexEdgeHighlight(feedGeo), matFrame));
    feedHorn.position.set(0, 0, feedCenterZ);
    dishPitchOffset.add(feedHorn);
    feedGeo.dispose();

    const emitterCap = makeMesh('antenna_feed_emitter', new THREE.SphereGeometry(L.rFeed * 0.58, 12, 8), matGlow, false);
    emitterCap.scale.set(1, 1, 0.55);
    emitterCap.position.set(0, 0, feedCenterZ + 0.115 * S);
    dishPitchOffset.add(emitterCap);

    if (hasFeedCage) {
        const cageR = L.rFeed * 2.15;
        const cageRingGeo = new THREE.TorusGeometry(cageR, 0.015 * S, 8, 20);
        const cageRing = markNamedPart(makeMesh('antenna_feed_cage_ring', cageRingGeo, matBrass));
        cageRing.position.set(0, 0, feedCenterZ + 0.04 * S);
        dishPitchOffset.add(cageRing);
        cageRingGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
            makeStrutBetween(
                `antenna_cage_arm_${i + 1}`,
                [Math.cos(ang) * L.rFeed * 0.85, Math.sin(ang) * L.rFeed * 0.85, feedCenterZ + 0.02 * S],
                [Math.cos(ang) * cageR, Math.sin(ang) * cageR, feedCenterZ + 0.04 * S],
                0.014 * S,
                matFrame,
                { embed: 0.015 * S, radialSeg: 6, parent: dishPitchOffset }
            );
        }

        const dipoleRod = makeMesh('antenna_iff_dipole_bar', makeRoundedBox(0.32 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5), matSteel);
        dipoleRod.position.set(0, L.rDish * 0.98, 0.07 * S + L.dishDepth + 0.02 * S);
        const dipoleStem = makeStrutBetween(
            'antenna_iff_dipole_stem',
            [0, L.rDish * 0.88, 0.07 * S + L.dishDepth - 0.02 * S],
            [0, L.rDish * 0.98, 0.07 * S + L.dishDepth + 0.02 * S],
            0.016 * S,
            matFrame,
            { embed: 0.018 * S, radialSeg: 6, parent: dishPitchOffset }
        );
        dishPitchOffset.add(dipoleRod, dipoleStem);
    }

    // --- 5. Coupled Hydraulic Elevation Piston (Turntable -> Dish Hub) ---
    buildTelescopingPiston(
        'elev_piston',
        turretYawPivot, [0, 0.18 * S, 0.22 * S],
        dishPitchOffset, [0, -0.18 * S, 0.04 * S],
        [0.036 * S, 0.020 * S],
        { cylinder: matFrame, rod: matSteel },
        { embed: 0.02 * S, maxStrokeRatio: 1.55 }
    );

    // --- 6. Sockets & Analytical Colliders ---
    addSocket('turret_muzzle', dishPitchOffset, [0, 0, feedCenterZ + 0.16 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseParts, { name: 'col_antenna_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_antenna_turret', type: 'capsule', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(dishPitchOffset, { name: 'col_antenna_dish', type: 'box', parentNode: dishPitchOffset, layer: 'mechanism' });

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