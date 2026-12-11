// Asset: subspace_comms_array | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: 360° slew-ring yaw, hydraulic pitch dish, concentric phase-modulator rotor, telemetry decals

export const meta = {
    id: 'subspace_comms_array',
    name: 'Subspace Comms Array',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'subspace_relay'],
    sceneTags: ['subspace', 'comms', 'radar', 'dish', 'space', 'scifi', 'machinery', 'array'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'deep_space_navy', 'colony_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        relayVanes: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasAuxiliaryTransponder: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Relay Array',
            values: { colorway: 'orbital_white', accentColor: '', dishSize: 1.0, relayVanes: 4, hasAuxiliaryTransponder: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Scout Dish',
            values: { colorway: 'deep_space_navy', accentColor: '', dishSize: 0.8, relayVanes: 3, hasAuxiliaryTransponder: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep-Space Heavy Array',
            values: { colorway: 'colony_amber', accentColor: '', dishSize: 1.25, relayVanes: 6, hasAuxiliaryTransponder: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Uplink',
            values: { colorway: 'deep_space_navy', accentColor: '#00E5FF', dishSize: 1.05, relayVanes: 5, hasAuxiliaryTransponder: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tri-Vane Colony Dish',
            values: { colorway: 'colony_amber', accentColor: '#FF9E2C', dishSize: 1.15, relayVanes: 3, hasAuxiliaryTransponder: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_relay_beacon', 'fusion_coolant_manifold', 'quantum_telemetry_console', 'deep_space_radar_dome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'deep_space_navy', 'colony_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishSize = clamp(options.dishSize, 0.8, 1.25, 1.0);
    const relayVanes = clampInt(options.relayVanes, 3, 6, 4);
    const hasAuxiliaryTransponder = options.hasAuxiliaryTransponder !== undefined ? Boolean(options.hasAuxiliaryTransponder) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishSize, relayVanes, hasAuxiliaryTransponder, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { primary: '#DCE4EC', frame: '#3A414A', hardware: '#B8C4D0', base: '#2B3038', glow: '#00E5FF' },
        deep_space_navy: { primary: '#2F486E', frame: '#262C36', hardware: '#C4CFD9', base: '#1E222A', glow: '#38BDF8' },
        colony_amber: { primary: '#D88C3A', frame: '#3D3B38', hardware: '#D4A24C', base: '#2C2A27', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.76 * S,
        baseH: 0.22 * S,
        baseD: 1.76 * S,
        rPed: 0.46 * S,
        pedH: 0.86 * S,
        slewY: 1.08 * S,
        trunnionH: 0.50 * S,
        yokeHalfW: 0.34 * S,
        rDish: 0.68 * dishSize * S,
        dishDepth: 0.24 * dishSize * S,
        focalZ: 0.54 * dishSize * S,
        rRotor: 0.17 * dishSize * S,
        rCore: 0.085 * dishSize * S,
        rDial: 0.105 * S,
        portY: 0.62 * S,
        relayVanes,
        hasAuxiliaryTransponder
    });

    const matBase = makeMat('mat_comms_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matPrimary = makeMat('mat_comms_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_comms_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matGearY = makeMat('mat_comms_slew_gear', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRotorZ = makeMat('mat_comms_phase_rotor', 'metal_hardware', {
        color: pal.hardware, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_comms_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_comms_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_comms_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_comms_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1726';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A5F';
        ctx2d.lineWidth = 4;
        for (let i = 1; i < 6; i++) {
            const gx = (w / 6) * i;
            const gy = (h / 6) * i;
            ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
            ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        for (let i = 0; i <= 24; i++) {
            const t = i / 24;
            const px = 22 + t * (w - 44);
            const py = h * 0.52 + Math.sin(t * Math.PI * 4) * (h * 0.18) * Math.sin(t * Math.PI);
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#E2F1FF';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('SUBSPACE LINK', 22, 46, w - 44);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('SYNC 99.4%', 22, h - 26, w - 44);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDial = makeCanvasDecal('mat_comms_signal_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#526070';
        ctx2d.lineWidth = 6;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#E2F1FF';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GHz', w * 0.5, h * 0.76, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_comms_primary) matByName.mat_comms_primary.color.set(p.primary);
        if (matByName.mat_comms_frame) matByName.mat_comms_frame.color.set(p.frame);
        if (matByName.mat_comms_slew_gear) matByName.mat_comms_slew_gear.color.set(p.hardware);
        if (matByName.mat_comms_phase_rotor) matByName.mat_comms_phase_rotor.color.set(p.hardware);
        if (matByName.mat_comms_base) matByName.mat_comms_base.color.set(p.base);
        if (matByName.mat_comms_emissive) {
            matByName.mat_comms_emissive.color.set(g);
            setDayEmissive(matByName.mat_comms_emissive, g, 0.35);
            setNightEmissive(matByName.mat_comms_emissive, g, 1.65);
        }
        if (matByName.mat_comms_telemetry_screen) {
            setDayEmissive(matByName.mat_comms_telemetry_screen, g, 0.28);
            setNightEmissive(matByName.mat_comms_telemetry_screen, g, 1.35);
        }
        if (matByName.mat_comms_signal_dial) {
            setDayEmissive(matByName.mat_comms_signal_dial, g, 0.22);
            setNightEmissive(matByName.mat_comms_signal_dial, g, 1.2);
        }
    });

    // 1. Static Plinth & Pedestal Assembly
    const basePlinth = markNamedPart(makeMesh(
        'comms_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, 2.45)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const upperDeck = makeMesh(
        'comms_plinth_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.80, 0.06 * S, L.baseD * 0.80, 0.025 * S, 2, 2.5)),
        matFrame
    );
    upperDeck.position.set(0, L.baseH + 0.02 * S, 0);
    animGroup.add(upperDeck);

    const footGeo = makeRoundedBox(0.28 * S, 0.09 * S, 0.28 * S, 0.02 * S, 2, 2.4);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.032 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`comms_anchor_pad_${tag}`, footGeo, matFrame);
            pad.position.set(sx * (L.baseW * 0.41), L.baseH + 0.035 * S, sz * (L.baseD * 0.41));
            animGroup.add(pad);
            const bolt = makeMesh(`comms_anchor_bolt_${tag}`, boltGeo, matGearY);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.072 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.rPed * 1.12, 0],
        [L.rPed * 1.12, 0.14 * S],
        [L.rPed * 0.96, 0.24 * S],
        [L.rPed * 0.92, L.pedH * 0.72],
        [L.rPed * 1.04, L.pedH * 0.78],
        [L.rPed * 1.04, L.pedH * 0.90],
        [L.rPed * 0.88, L.pedH],
        [0, L.pedH]
    ], 20);
    const pedestal = markNamedPart(makeMesh('comms_pedestal_column', pedGeo, matPrimary));
    pedestal.position.set(0, L.baseH + 0.02 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const buttressPts = [
        [0, 0], [0.24 * S, 0], [0.16 * S, 0.56 * S], [0, 0.64 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.09 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rib = makeMesh(`comms_pedestal_buttress_${i + 1}`, buttressGeo, matFrame);
        rib.position.set(Math.cos(ang) * (L.rPed * 0.82), L.baseH + 0.03 * S, Math.sin(ang) * (L.rPed * 0.82));
        rib.rotation.y = -ang;
        animGroup.add(rib);
    }
    buttressGeo.dispose();

    // Front recessed telemetry console on +Z of pedestal
    const consoleBay = markNamedPart(makeMesh(
        'comms_telemetry_bay',
        makeRecessedPanel(0.46 * S, 0.42 * S, 0.16 * S, 0.045 * S, 0.04 * S, 0.01 * S, { face: '+z' }),
        matFrame
    ));
    consoleBay.position.set(0, L.baseH + 0.44 * S, L.rPed * 0.92);
    animGroup.add(consoleBay);
    mountSurfaceDecal('comms_telemetry_display', consoleBay, matScreen, [0.34 * S, 0.30 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.04 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear cooling fins on -Z of pedestal (back_34 detail)
    const finGeo = makeRoundedBox(0.52 * S, 0.036 * S, 0.12 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`comms_rear_radiator_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.24 * S + f * 0.11 * S, -L.rPed * 0.95);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Twin standard flanged conduit ports on ±X
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S],
        [0.125 * S, 0.045 * S], [0.125 * S, 0.22 * S], [0, 0.22 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`comms_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPed * 0.92), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Optional asymmetric auxiliary transponder console (strictly outside 360° dish sweep)
    if (hasAuxiliaryTransponder) {
        const auxX = -0.66 * S;
        const auxZ = -0.62 * S;
        const auxHousing = markNamedPart(makeMesh(
            'comms_aux_transponder_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, 0.28 * S, 0.025 * S, 2, 2.45)),
            matPrimary
        ));
        auxHousing.position.set(auxX, L.baseH + 0.18 * S, auxZ);
        animGroup.add(auxHousing);

        const dialCapGeo = makeLatheProfile([
            [0, 0], [L.rDial * 1.12, 0], [L.rDial * 1.12, 0.03 * S], [L.rDial, 0.045 * S], [0, 0.045 * S]
        ], 16);
        dialCapGeo.rotateX(Math.PI * 0.5);
        const dialHousing = makeMesh('comms_aux_dial_bezel', dialCapGeo, matFrame);
        dialHousing.position.set(auxX, L.baseH + 0.22 * S, auxZ + 0.135 * S);
        animGroup.add(dialHousing);
        dialCapGeo.dispose();

        mountSurfaceDecal('comms_aux_signal_gauge', dialHousing, matDial, [L.rDial * 1.80, L.rDial * 1.80], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        const auxBeaconBase = makeMesh(
            'comms_aux_beacon_collar',
            makeLatheProfile([[0, 0], [0.055 * S, 0], [0.045 * S, 0.04 * S], [0, 0.04 * S]], 10),
            matFrame
        );
        auxBeaconBase.position.set(auxX - 0.07 * S, L.baseH + 0.355 * S, auxZ);
        const auxBeacon = makeMesh('comms_aux_status_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
        auxBeacon.position.set(auxX - 0.07 * S, L.baseH + 0.415 * S, auxZ);
        animGroup.add(auxBeaconBase, auxBeacon);

        makeStrutBetween('comms_aux_conduit_bridge', [auxX + 0.12 * S, L.baseH + 0.16 * S, auxZ + 0.08 * S], [-L.rPed * 0.72, L.baseH + 0.24 * S, -L.rPed * 0.55], 0.042 * S, matFrame, { parent: animGroup });
    }

    // 2. Rotating Slew-Ring & Yoke Assembly (turret_yaw_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rPed * 1.02, L.rPed * 0.88, 0.48), 0.09 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('comms_slew_gear_ring', slewCogGeo, matGearY));
    slewGear.position.set(0, 0.04 * S, 0);
    turretYawPivot.add(slewGear);
    slewCogGeo.dispose();

    const yokeDeck = markNamedPart(makeMesh(
        'comms_yoke_turntable',
        bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.25, 0.12 * S, 0.68 * S, 0.03 * S, 2, 2.45)),
        matPrimary
    ));
    yokeDeck.position.set(0, 0.12 * S, -0.04 * S);
    turretYawPivot.add(yokeDeck);

    const cheekPts = [
        [-0.22 * S, 0], [0.22 * S, 0], [0.14 * S, L.trunnionH + 0.04 * S], [-0.14 * S, L.trunnionH + 0.04 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.11 * S, 0.016 * S, { axis: 'x', bevelSegments: 1 }));
    const capGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.045 * S], [0.075 * S, 0.065 * S], [0, 0.065 * S]], 12);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`comms_yoke_cheek_${side}`, cheekGeo, matPrimary));
        cheek.position.set(sgn * L.yokeHalfW, 0.10 * S, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`comms_trunnion_cap_${side}`, capGeo, matGearY);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.048 * S), L.trunnionH, 0);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    // Rear counterweight pod on yoke (-Z, back_34 polish)
    const counterWeight = markNamedPart(makeMesh(
        'comms_yoke_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.24 * S, 0.24 * S, 0.03 * S, 2, 2.45)),
        matFrame
    ));
    counterWeight.position.set(0, 0.24 * S, -0.36 * S);
    turretYawPivot.add(counterWeight);

    const statusStrip = makeMesh('comms_yoke_status_bar', makeRoundedBox(0.36 * S, 0.036 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlow, false);
    statusStrip.position.set(0, 0.26 * S, -0.478 * S);
    turretYawPivot.add(statusStrip);

    // 3. Articulated Pitch Dish Assembly (barrel_pitch_pivot -> dish_pitch_offset)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionH, 0], {
        role: 'dish_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 15] }
    }));

    const dishOffset = makeOffsetGroup(barrelPitchPivot, 'dish_pitch_offset', { rot: [-0.46, 0, 0] });

    const cradleHub = markNamedPart(makeMesh(
        'comms_dish_cradle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 1.72, 0.26 * S, 0.30 * S, 0.03 * S, 2, 2.45)),
        matFrame
    ));
    cradleHub.position.set(0, 0, -0.02 * S);
    dishOffset.add(cradleHub);

    // Parabolic subspace dish (watertight closed lathe rotated +Y -> +Z)
    const dishProfile = [
        [0, -0.05 * S],
        [L.rDish * 0.32, -0.04 * S],
        [L.rDish * 0.68, 0.04 * S],
        [L.rDish * 0.96, L.dishDepth * 0.86],
        [L.rDish, L.dishDepth],
        [L.rDish * 0.94, L.dishDepth + 0.03 * S],
        [L.rDish * 0.62, L.dishDepth * 0.38],
        [L.rDish * 0.26, 0.06 * S],
        [0, 0.04 * S]
    ];
    const dishGeo = makeLatheProfile(dishProfile, 28);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('comms_parabolic_dish', dishGeo, matPrimary));
    dishMesh.position.set(0, 0, 0.14 * S);
    dishOffset.add(dishMesh);
    dishGeo.dispose();

    const rimTorusGeo = new THREE.TorusGeometry(L.rDish * 0.97, 0.026 * S, 8, 28);
    const dishRim = makeMesh('comms_dish_outer_rim', rimTorusGeo, matFrame);
    dishRim.position.set(0, 0, 0.14 * S + L.dishDepth + 0.01 * S);
    dishOffset.add(dishRim);
    rimTorusGeo.dispose();

    const rearTrussRingGeo = new THREE.TorusGeometry(L.rDish * 0.56, 0.024 * S, 8, 24);
    const rearTrussRing = makeMesh('comms_dish_rear_truss', rearTrussRingGeo, matFrame);
    rearTrussRing.position.set(0, 0, 0.12 * S);
    dishOffset.add(rearTrussRing);
    rearTrussRingGeo.dispose();

    // Radial relay vanes & feed-horn support struts (driven by relayVanes structure knob)
    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.24 * dishSize * S, 0.12 * S, 0.012 * S, 1, 2.5));
    const vaneTipGeo = makeRoundedBox(0.032 * S, 0.06 * dishSize * S, 0.032 * S, 0.008 * S, 1, 2.5);
    for (let v = 0; v < relayVanes; v++) {
        const ang = (v / relayVanes) * Math.PI * 2 + Math.PI * 0.25;
        const cx = Math.cos(ang);
        const cy = Math.sin(ang);

        const vane = makeMesh(`comms_relay_vane_${v + 1}`, vaneGeo, matFrame);
        vane.position.set(cx * (L.rDish * 0.94), cy * (L.rDish * 0.94), 0.14 * S + L.dishDepth + 0.01 * S);
        vane.rotation.z = ang - Math.PI * 0.5;
        dishOffset.add(vane);

        const tip = makeMesh(`comms_vane_emitter_${v + 1}`, vaneTipGeo, matGlow, false);
        tip.position.set(cx * (L.rDish * 1.07), cy * (L.rDish * 1.07), 0.14 * S + L.dishDepth + 0.02 * S);
        tip.rotation.z = ang - Math.PI * 0.5;
        dishOffset.add(tip);

        makeStrutBetween(
            `comms_feed_strut_${v + 1}`,
            [cx * (L.rDish * 0.78), cy * (L.rDish * 0.78), 0.14 * S + L.dishDepth * 0.72],
            [cx * (L.rRotor * 0.58), cy * (L.rRotor * 0.58), L.focalZ - 0.04 * S],
            0.022 * S,
            matFrame,
            { parent: dishOffset }
        );
    }
    vaneGeo.dispose();
    vaneTipGeo.dispose();

    // Central emitter focal pod
    const focalPodGeo = makeLatheProfile([
        [0, -0.10 * S], [0.11 * dishSize * S, -0.10 * S],
        [0.13 * dishSize * S, 0], [0.095 * dishSize * S, 0.10 * S], [0, 0.10 * S]
    ], 16);
    focalPodGeo.rotateX(Math.PI * 0.5);
    const focalPod = markNamedPart(makeMesh('comms_emitter_pod', focalPodGeo, matFrame));
    focalPod.position.set(0, 0, L.focalZ - 0.04 * S);
    dishOffset.add(focalPod);
    focalPodGeo.dispose();

    // Concentric spinning phase-modulator ring (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', dishOffset, [0, 0, L.focalZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorRingGeo = new THREE.TorusGeometry(L.rRotor, 0.024 * S, 8, 24);
    rotorPivot.add(markNamedPart(makeMesh('comms_phase_modulator_ring', rotorRingGeo, matRotorZ)));
    rotorRingGeo.dispose();

    const modFinGeo = makeRoundedBox(0.038 * S, 0.10 * dishSize * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let m = 0; m < 3; m++) {
        const a = (m / 3) * Math.PI * 2;
        const mFin = makeMesh(`comms_modulator_fin_${m + 1}`, modFinGeo, matRotorZ);
        mFin.position.set(Math.cos(a) * L.rRotor, Math.sin(a) * L.rRotor, 0);
        mFin.rotation.z = a - Math.PI * 0.5;
        rotorPivot.add(mFin);
    }
    modFinGeo.dispose();

    // Energy Core Node (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishOffset, [0, 0, L.focalZ + 0.04 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const coreMesh = markNamedPart(makeMesh('comms_subspace_core', new THREE.OctahedronGeometry(L.rCore, 1), matGlow, false));
    corePivot.add(coreMesh);
    const lensMesh = makeMesh('comms_emitter_lens', new THREE.SphereGeometry(L.rCore * 1.42, 14, 10), matGlass, false);
    corePivot.add(lensMesh);

    // Coupled hydraulic elevation actuator across yoke -> dish cradle
    buildTelescopingPiston(
        'comms_pitch_actuator',
        turretYawPivot, [0, 0.14 * S, 0.24 * S],
        dishOffset, [0, -0.12 * S, 0.22 * S],
        [0.036 * S, 0.022 * S],
        { cylinder: matFrame, rod: matChrome },
        { maxStrokeRatio: 1.65 }
    );

    // Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rPed * 0.92 + 0.22 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPed * 0.92 + 0.22 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishOffset, [0, 0, L.focalZ + 0.16 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([basePlinth, pedestal], { name: 'col_comms_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([yokeDeck, counterWeight], { name: 'col_comms_yoke', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([dishMesh, focalPod], { name: 'col_comms_dish', type: 'box', parentNode: dishOffset, layer: 'mechanism' });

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