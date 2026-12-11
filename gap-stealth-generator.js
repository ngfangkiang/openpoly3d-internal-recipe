// Asset: gap_stealth_generator | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'gap_stealth_generator',
    name: 'Gap Stealth Generator',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'stealth_field', 'pipe_ports', 'power_core'],
    sceneTags: ['stealth', 'generator', 'gap', 'radar', 'jammer', 'scifi', 'machinery', 'rts', 'tower'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_slate', options: ['allied_slate', 'stealth_obsidian', 'arctic_recon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vaneCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasCapacitorPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Slate Generator', values: { colorway: 'allied_slate', accentColor: '', vaneCount: 4, hasCapacitorPylons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Vane Relay', values: { colorway: 'stealth_obsidian', accentColor: '', vaneCount: 3, hasCapacitorPylons: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 6-Vane Overdrive', values: { colorway: 'arctic_recon', accentColor: '', vaneCount: 6, hasCapacitorPylons: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Shroud', values: { colorway: 'allied_slate', accentColor: '#00E5FF', vaneCount: 5, hasCapacitorPylons: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Obsidian Core Tower', values: { colorway: 'stealth_obsidian', accentColor: '#A855F7', vaneCount: 5, hasCapacitorPylons: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['radar_jammer_array', 'power_conduit_manifold', 'tactical_shield_pylon', 'orbital_sensor_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_slate', 'stealth_obsidian', 'arctic_recon'], 'allied_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vaneCount = clampInt(options.vaneCount, 3, 6, 4);
    const hasCapacitorPylons = options.hasCapacitorPylons !== undefined ? Boolean(options.hasCapacitorPylons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, vaneCount, hasCapacitorPylons, nightMode, scale: S });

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
        allied_slate: { armor: '#435266', frame: '#2E3540', rotor: '#B8C4D0', brass: '#D4A24C', base: '#343A44', glow: '#00E5FF' },
        stealth_obsidian: { armor: '#2D323B', frame: '#1E2229', rotor: '#8D9AA8', brass: '#C7923E', base: '#252930', glow: '#A855F7' },
        arctic_recon: { armor: '#D6DEE8', frame: '#444F5E', rotor: '#9BA9B8', brass: '#D4A24C', base: '#505966', glow: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.72 * S,
        baseH: 0.20 * S,
        baseD: 1.62 * S,
        plinthW: 1.22 * S,
        plinthH: 0.64 * S,
        plinthD: 1.16 * S,
        plinthTopY: 0.84 * S,
        mastH: 0.76 * S,
        rMast: 0.28 * S,
        ringY: 1.56 * S,
        rOuterRing: 0.54 * S,
        rotorY: 1.88 * S,
        rRotorHub: 0.24 * S,
        vaneLen: 0.56 * S,
        coreY: 2.18 * S,
        rCore: 0.13 * S,
        portY: 0.52 * S,
        pylonX: 0.78 * S,
        pylonZ: -0.14 * S,
        pylonH: 0.82 * S,
        rPylon: 0.13 * S
    });

    const matBase = makeMat('mat_gap_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_gap_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.42, hdrMetalness: 0.74, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_gap_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matRotor = makeMat('mat_gap_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_gap_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_gap_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gap_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.9, pulseAmpRange: [0.75, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gap_base) matByName.mat_gap_base.color.set(p.base);
        if (matByName.mat_gap_armor) matByName.mat_gap_armor.color.set(p.armor);
        if (matByName.mat_gap_frame) matByName.mat_gap_frame.color.set(p.frame);
        if (matByName.mat_gap_rotor) matByName.mat_gap_rotor.color.set(p.rotor);
        if (matByName.mat_gap_brass) matByName.mat_gap_brass.color.set(p.brass);
        if (matByName.mat_gap_emissive) {
            matByName.mat_gap_emissive.color.set(g);
            setDayEmissive(matByName.mat_gap_emissive, g, 0.38);
            setNightEmissive(matByName.mat_gap_emissive, g, 1.65);
        }
    });

    // 1. Foundation Slab & Bolted Footings
    const baseSlab = markNamedPart(makeMesh('gap_foundation_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.5)), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const padGeo = makeRoundedBox(0.26 * S, 0.05 * S, 0.26 * S, 0.014 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.06 * S, 0.04 * S, 0.06 * S, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`gap_corner_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matFrame);
            pad.position.set(sx * (L.baseW * 0.39), L.baseH + 0.018 * S, sz * (L.baseD * 0.38));
            animGroup.add(pad);

            const bolt = makeMesh(`gap_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.39), L.baseH + 0.055 * S, sz * (L.baseD * 0.38));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Armored Generator Plinth & Recessed Front/Rear Bays
    const plinth = markNamedPart(makeMesh('gap_armored_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, { segments: 2, smoothness: 2.5, taper: 0.88 })), matArmor));
    plinth.position.set(0, L.baseH + L.plinthH * 0.5 - 0.012 * S, 0);
    animGroup.add(plinth);

    const frontBay = makeMesh('gap_front_control_bay', makeRecessedPanel(0.66 * S, 0.36 * S, 0.10 * S, 0.055 * S, 0.048 * S, 0.012 * S, { upAxis: '+z' }), matFrame);
    frontBay.position.set(0, L.baseH + 0.30 * S, L.plinthD * 0.5 - 0.018 * S);
    animGroup.add(frontBay);

    const rearBay = makeMesh('gap_rear_vent_bay', makeRecessedPanel(0.72 * S, 0.40 * S, 0.10 * S, 0.055 * S, 0.045 * S, 0.012 * S, { upAxis: '-z' }), matFrame);
    rearBay.position.set(0, L.baseH + 0.31 * S, -L.plinthD * 0.5 + 0.018 * S);
    animGroup.add(rearBay);

    const finGeo = makeRoundedBox(0.58 * S, 0.032 * S, 0.05 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`gap_rear_cooling_fin_${i + 1}`, finGeo, matArmor);
        fin.position.set(0, L.baseH + 0.18 * S + i * 0.085 * S, -L.plinthD * 0.5 - 0.025 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearPipe = makeMesh('gap_rear_conduit', makeTaperedTube([
        [-0.36 * S, L.baseH + 0.52 * S, -L.plinthD * 0.44],
        [-0.44 * S, L.baseH + 0.48 * S, -L.plinthD * 0.56],
        [-0.44 * S, L.baseH + 0.16 * S, -L.plinthD * 0.56],
        [-0.34 * S, L.baseH + 0.12 * S, -L.plinthD * 0.44]
    ], 0.036 * S, lodSeg(14, 10), lodSeg(8, 6)), matBrass);
    animGroup.add(rearPipe);

    // 3. Gauges & Tactical Stencil Decals
    const gaugeBodyGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.045 * S], [0.095 * S, 0.055 * S], [0, 0.055 * S]], lodSeg(16, 12));
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('gap_phase_gauge_housing', gaugeBodyGeo, matBrass);
    gaugeBody.position.set(-0.18 * S, L.baseH + 0.30 * S, L.plinthD * 0.5 + 0.015 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matDial = makeCanvasDecal('mat_gap_phase_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121820';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GHZ', w * 0.5, h * 0.78, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('gap_phase_dial_decal', gaugeBody, matDial, [0.165 * S, 0.165 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const matFrontScreen = makeCanvasDecal('mat_gap_status_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GAP FIELD', w * 0.5, h * 0.42, w * 0.84);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CLOAK ACTIVE', w * 0.5, h * 0.74, w * 0.84);
    }, { width: 384, height: 192, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    const screenHousing = makeMesh('gap_status_screen_bezel', makeRoundedBox(0.28 * S, 0.16 * S, 0.05 * S, 0.01 * S, 1, 2.5), matFrame);
    screenHousing.position.set(0.14 * S, L.baseH + 0.30 * S, L.plinthD * 0.5 + 0.012 * S);
    animGroup.add(screenHousing);
    mountSurfaceDecal('gap_status_screen_decal', screenHousing, matFrontScreen, [0.23 * S, 0.115 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const matRearStencil = makeCanvasDecal('mat_gap_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F59E0B';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(i * 64 + 12, 12, 34, 24);
        }
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH RF HAZARD', w * 0.5, h * 0.76, w * 0.88);
    }, { width: 384, height: 128 });
    mountSurfaceDecal('gap_rear_hazard_decal', plinth, matRearStencil, [0.54 * S, 0.14 * S], { face: '-z', offsetUV: [0, 0.21 * S], surfaceOffset: 0.005 * S, parent: animGroup });

    // 4. Side Power Conduit Ports
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S], [0.125 * S, 0.045 * S], [0.125 * S, 0.22 * S], [0.095 * S, 0.22 * S], [0, 0.22 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`gap_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.plinthW * 0.46), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 5. Central Turbine Mast & Structural Buttresses
    const mastGeo = makeLatheProfile([
        [0, 0],
        [L.rMast * 1.38, 0],
        [L.rMast * 1.38, 0.10 * S],
        [L.rMast * 1.12, 0.16 * S],
        [L.rMast * 0.96, 0.48 * S],
        [L.rMast * 1.18, 0.56 * S],
        [L.rMast * 1.18, 0.68 * S],
        [L.rMast * 0.88, L.mastH],
        [L.rMast * 0.68, L.mastH + 0.34 * S],
        [0, L.mastH + 0.34 * S]
    ], lodSeg(20, 14));
    const mast = markNamedPart(makeMesh('gap_central_mast', mastGeo, matArmor));
    mast.position.set(0, L.plinthTopY - 0.02 * S, 0);
    animGroup.add(mast);
    mastGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rMast * 1.24, 0], [L.rMast * 1.24, 0.06 * S], [L.rMast * 1.05, 0.09 * S], [0, 0.09 * S]
    ], lodSeg(18, 12));
    const mastCollar = makeMesh('gap_mast_brass_collar', collarGeo, matBrass);
    mastCollar.position.set(0, L.plinthTopY + 0.44 * S, 0);
    animGroup.add(mastCollar);
    collarGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const pA = [Math.cos(ang) * 0.46 * S, L.plinthTopY - 0.02 * S, Math.sin(ang) * 0.46 * S];
        const pB = [Math.cos(ang) * (L.rMast * 0.85), L.plinthTopY + 0.42 * S, Math.sin(ang) * (L.rMast * 0.85)];
        makeStrutBetween(`gap_mast_buttress_${i + 1}`, pA, pB, [0.042 * S, 0.032 * S], matFrame, { embed: 0.02 * S, parent: animGroup });
    }

    // 6. Hero Asymmetry (Rear-Left Telemetry Antenna & Front-Right Beacon Box — strictly below & outside rotor sweep)
    const teleBox = makeMesh('gap_telemetry_box', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.20 * S, 0.18 * S, 0.02 * S, 1, 2.5)), matFrame);
    teleBox.position.set(-0.46 * S, L.plinthTopY + 0.08 * S, -0.40 * S);
    animGroup.add(teleBox);

    const antGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.024 * S, 0.18 * S], [0.012 * S, 0.42 * S], [0, 0.42 * S]], 8);
    const antenna = markNamedPart(makeMesh('gap_telemetry_antenna', antGeo, matRotor));
    antenna.position.set(-0.48 * S, L.plinthTopY + 0.16 * S, -0.42 * S);
    animGroup.add(antenna);
    antGeo.dispose();

    const juncBox = makeMesh('gap_junction_box', makeRoundedBox(0.18 * S, 0.14 * S, 0.16 * S, 0.018 * S, 1, 2.5), matFrame);
    juncBox.position.set(0.42 * S, L.plinthTopY + 0.05 * S, 0.36 * S);
    animGroup.add(juncBox);

    const beaconDome = makeMesh('gap_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.42 * S, L.plinthTopY + 0.14 * S, 0.36 * S);
    animGroup.add(beaconDome);

    // 7. Counter-Rotating Phase Stabilizer Ring (`ring_outer_pivot`)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRingGeo = new THREE.TorusGeometry(L.rOuterRing, 0.044 * S, 10, lodSeg(28, 20));
    outerRingGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(markNamedPart(makeMesh('gap_phase_gimbal_ring', outerRingGeo, matRotor)));
    outerRingGeo.dispose();

    const nodeGeo = makeRoundedBox(0.11 * S, 0.12 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    const spokeGeo = makeRoundedBox(L.rOuterRing - L.rMast * 0.72, 0.045 * S, 0.055 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const node = makeMesh(`gap_gimbal_coil_${i + 1}`, nodeGeo, matBrass);
        node.position.set(Math.cos(ang) * L.rOuterRing, 0, Math.sin(ang) * L.rOuterRing);
        node.rotation.y = -ang;
        ringOuterPivot.add(node);

        const spoke = makeMesh(`gap_gimbal_spoke_${i + 1}`, spokeGeo, matRotor);
        const midR = (L.rOuterRing + L.rMast * 0.72) * 0.5;
        spoke.position.set(Math.cos(ang) * midR, 0, Math.sin(ang) * midR);
        spoke.rotation.y = -ang;
        ringOuterPivot.add(spoke);
    }
    nodeGeo.dispose();
    spokeGeo.dispose();

    // 8. Upper Stealth Emitter Rotor (`rotor_pivot` with `vaneCount` swept blades)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorHubGeo = makeLatheProfile([
        [0, -0.14 * S],
        [L.rRotorHub * 0.92, -0.14 * S],
        [L.rRotorHub * 1.12, -0.04 * S],
        [L.rRotorHub * 1.12, 0.10 * S],
        [L.rRotorHub * 0.84, 0.18 * S],
        [0, 0.18 * S]
    ], lodSeg(18, 12));
    rotorPivot.add(markNamedPart(makeMesh('gap_rotor_hub', rotorHubGeo, matRotor)));
    rotorHubGeo.dispose();

    const vanePts = [
        [0.0 * S, -0.06 * S],
        [L.vaneLen * 0.52, -0.09 * S],
        [L.vaneLen, 0.04 * S],
        [L.vaneLen * 0.92, 0.24 * S],
        [L.vaneLen * 0.42, 0.15 * S],
        [0.0 * S, 0.10 * S]
    ];
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vanePts, 0.055 * S, 0.012 * S, { axis: 'z', bevelSegments: 2 }));
    const tipGeo = makeRoundedBox(0.065 * S, 0.14 * S, 0.072 * S, 0.014 * S, 1, 2.5);
    const stripGeo = makeRoundedBox(L.vaneLen * 0.56, 0.024 * S, 0.066 * S, 0.006 * S, 1, 2.5);

    for (let v = 0; v < vaneCount; v++) {
        const ang = (v / vaneCount) * Math.PI * 2;
        const vaneGroup = new THREE.Group();
        vaneGroup.name = `gap_vane_arm_${v + 1}`;
        vaneGroup.rotation.y = ang;

        const vane = makeMesh(`gap_emitter_vane_${v + 1}`, vaneGeo, matRotor);
        vane.position.set(L.rRotorHub * 0.82, 0, 0);
        vaneGroup.add(vane);

        const tip = makeMesh(`gap_emitter_tip_${v + 1}`, tipGeo, matBrass);
        tip.position.set(L.rRotorHub * 0.82 + L.vaneLen * 0.92, 0.12 * S, 0);
        vaneGroup.add(tip);

        const strip = makeMesh(`gap_emitter_strip_${v + 1}`, stripGeo, matGlow, false);
        strip.position.set(L.rRotorHub * 0.82 + L.vaneLen * 0.48, 0.04 * S, 0);
        vaneGroup.add(strip);

        rotorPivot.add(vaneGroup);
    }
    vaneGeo.dispose();
    tipGeo.dispose();
    stripGeo.dispose();

    // 9. Floating Phase-Shift Core (`core_pivot`) & Containment Dome
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.035 * S, 0.035 * S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.85 }
    }));
    const rawOcta = new THREE.OctahedronGeometry(L.rCore, 0);
    rawOcta.scale(0.88, 1.38, 0.88);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawOcta));
    const coreCrystal = markNamedPart(makeMesh('gap_phase_core_crystal', coreGeo, matGlow, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, -0.14 * S],
        [L.rCore * 1.55, -0.14 * S],
        [L.rCore * 1.75, -0.02 * S],
        [L.rCore * 1.52, 0.14 * S],
        [L.rCore * 0.88, 0.24 * S],
        [0, 0.27 * S]
    ], lodSeg(18, 12));
    const domeMesh = makeMesh('gap_containment_dome', domeGeo, matGlass, false);
    domeMesh.position.set(0, L.coreY - 0.02 * S, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    // 10. Optional Twin Field-Capacitor Pylons (`hasCapacitorPylons` structure knob)
    if (hasCapacitorPylons) {
        const pFootGeo = makeRoundedBox(0.32 * S, 0.09 * S, 0.32 * S, 0.02 * S, 1, 2.5);
        const pColGeo = makeLatheProfile([
            [0, 0],
            [L.rPylon * 1.05, 0],
            [L.rPylon * 0.90, L.pylonH * 0.45],
            [L.rPylon * 0.78, L.pylonH * 0.86],
            [L.rPylon * 0.98, L.pylonH * 0.92],
            [L.rPylon * 0.65, L.pylonH],
            [0, L.pylonH]
        ], lodSeg(14, 10));
        const pRingGeo = new THREE.TorusGeometry(L.rPylon * 1.06, 0.022 * S, 8, lodSeg(16, 12));
        pRingGeo.rotateX(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.pylonX;
            const pz = L.pylonZ;

            const pFoot = makeMesh(`gap_pylon_foot_${tag}`, pFootGeo, matFrame);
            pFoot.position.set(px, L.baseH + 0.032 * S, pz);
            animGroup.add(pFoot);

            const pCol = markNamedPart(makeMesh(`gap_capacitor_pylon_${tag}`, pColGeo, matArmor));
            pCol.position.set(px, L.baseH + 0.06 * S, pz);
            animGroup.add(pCol);

            for (let r = 0; r < 3; r++) {
                const coil = makeMesh(`gap_pylon_coil_${tag}_${r + 1}`, pRingGeo, matBrass);
                coil.position.set(px, L.baseH + 0.24 * S + r * 0.18 * S, pz);
                animGroup.add(coil);
            }

            const pTip = makeMesh(`gap_pylon_beacon_${tag}`, new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
            pTip.position.set(px, L.baseH + L.pylonH + 0.08 * S, pz);
            animGroup.add(pTip);

            const cable = makeMesh(`gap_pylon_conduit_${tag}`, makeTaperedTube([
                [px - sgn * 0.08 * S, L.baseH + 0.42 * S, pz],
                [sgn * (L.plinthW * 0.56), L.baseH + 0.48 * S, pz + 0.04 * S],
                [sgn * (L.plinthW * 0.44), L.baseH + 0.42 * S, pz + 0.04 * S]
            ], 0.034 * S, lodSeg(10, 8), lodSeg(8, 6)), matFrame);
            animGroup.add(cable);
        }
        pFootGeo.dispose();
        pColGeo.dispose();
        pRingGeo.dispose();
    }

    // 11. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.plinthW * 0.65, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.plinthW * 0.65, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_emitter', animGroup, [0, L.coreY + 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([baseSlab, plinth], { name: 'col_gap_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([mast, ringOuterPivot, rotorPivot], { name: 'col_gap_emitter_tower', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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