// Asset: radar_jammer_spire | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy anchored base plinth + armored cooling spire + Y-spinning RF jammer vane ring + upper dish turret
// Contracts: 16C_precision_machinery | rotary_mechanism | radial_y AO | core_pivot | port_a/port_b/turret_muzzle

export const meta = {
    id: 'radar_jammer_spire',
    name: 'Radar Jammer Spire',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'emissive_jammer'],
    sceneTags: ['radar', 'jammer', 'spire', 'antenna', 'scifi', 'machinery', 'electronic_warfare', 'tower'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_slate', options: ['orbital_slate', 'tactical_olive', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vaneCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasAuxArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Jammer Spire', values: { colorway: 'orbital_slate', accentColor: '', vaneCount: 6, hasAuxArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Relay', values: { colorway: 'tactical_olive', accentColor: '', vaneCount: 4, hasAuxArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Vane Array', values: { colorway: 'hazard_amber', accentColor: '', vaneCount: 8, hasAuxArray: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Overdrive Jammer', values: { colorway: 'orbital_slate', accentColor: '#FF3B6B', vaneCount: 6, hasAuxArray: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Needle Spire', values: { colorway: 'tactical_olive', accentColor: '#00E5FF', vaneCount: 8, hasAuxArray: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_comms_relay', 'plasma_capacitor_bank', 'perimeter_sensor_pylon', 'defense_laser_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_slate', 'tactical_olive', 'hazard_amber'], 'orbital_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vaneCount = clampInt(options.vaneCount, 4, 8, 6);
    const hasAuxArray = options.hasAuxArray !== undefined ? Boolean(options.hasAuxArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, vaneCount, hasAuxArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_slate: { armor: '#4B5668', frame: '#2E3440', rotor: '#B8C4D0', brass: '#D4A24C', concrete: '#343A44', glow: '#00E5FF' },
        tactical_olive: { armor: '#4E5D46', frame: '#2B3028', rotor: '#9BA59B', brass: '#C89B46', concrete: '#323632', glow: '#FF9E2C' },
        hazard_amber: { armor: '#C98A2E', frame: '#2D3138', rotor: '#C4CCD4', brass: '#DFB158', concrete: '#30343C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        vaneCount,
        hasAuxArray,
        baseW: 1.66 * S,
        baseH: 0.24 * S,
        baseD: 1.66 * S,
        plinthW: 1.08 * S,
        plinthH: 0.90 * S,
        plinthD: 1.02 * S,
        plinthY: 0.24 * S,
        portY: 0.68 * S,
        mastBotY: 1.10 * S,
        mastTopY: 2.94 * S,
        rMastBot: 0.34 * S,
        rMastTop: 0.23 * S,
        coreY: 2.02 * S,
        rCore: 0.17 * S,
        rotorY: 2.02 * S,
        rRotorRing: 0.44 * S,
        rRotorTip: 0.72 * S,
        turretY: 2.98 * S,
        spireTopY: 4.18 * S,
        rDish: 0.36 * S,
        rDial: 0.11 * S
    });

    const matConcrete = makeMat('mat_jam_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_jam_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_jam_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_jam_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matRotorMetal = makeMat('mat_jam_rotor_metal', 'metal_hardware', {
        color: pal.rotor, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_jam_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorBrass = makeMat('mat_jam_rotor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_jam_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_jam_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jam_armor) matByName.mat_jam_armor.color.set(p.armor);
        if (matByName.mat_jam_frame) matByName.mat_jam_frame.color.set(p.frame);
        if (matByName.mat_jam_rotor_metal) matByName.mat_jam_rotor_metal.color.set(p.rotor);
        if (matByName.mat_jam_brass) matByName.mat_jam_brass.color.set(p.brass);
        if (matByName.mat_jam_rotor_brass) matByName.mat_jam_rotor_brass.color.set(p.brass);
        if (matByName.mat_jam_concrete) matByName.mat_jam_concrete.color.set(p.concrete);
        if (matByName.mat_jam_emissive) {
            matByName.mat_jam_emissive.color.set(g);
            setDayEmissive(matByName.mat_jam_emissive, g, 0.35);
            setNightEmissive(matByName.mat_jam_emissive, g, 1.55);
        }
    });

    // ---- 1. Anchored Base Slab & Corner Clamps ----
    const baseSlab = markNamedPart(makeMesh(
        'jam_base_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.05 * S, 2, 2.5)),
        matConcrete
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const clampGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.025 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.032 * S], [0.026 * S, 0.044 * S], [0, 0.044 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`jam_anchor_clamp_${tag}`, clampGeo, matFrame);
            foot.position.set(sx * (L.baseW * 0.39), L.baseH + 0.05 * S, sz * (L.baseD * 0.39));
            animGroup.add(foot);

            const bolt = makeMesh(`jam_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.11 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    clampGeo.dispose();
    boltGeo.dispose();

    // ---- 2. Main Armored Plinth, Recessed Telemetry Console & Rear Cooling ----
    const plinth = markNamedPart(makeMesh(
        'jam_armor_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.05 * S, 2, 2.5, 0.90)),
        matArmor
    ));
    plinth.position.set(0, L.plinthY + L.plinthH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinth);

    const plinthTopCap = makeMesh(
        'jam_plinth_collar',
        makeRoundedBox(L.plinthW * 0.88, 0.08 * S, L.plinthD * 0.88, 0.024 * S, 2, 2.5),
        matFrame
    );
    plinthTopCap.position.set(0, L.plinthY + L.plinthH + 0.01 * S, 0);
    animGroup.add(plinthTopCap);

    // Front (+Z) recessed telemetry bay
    const consoleBay = markNamedPart(makeMesh(
        'jam_telemetry_bay',
        makeRecessedPanel(0.56 * S, 0.42 * S, 0.12 * S, 0.05 * S, 0.05 * S, 0.014 * S, { face: '+z' }),
        matFrame
    ));
    consoleBay.position.set(-0.08 * S, L.plinthY + 0.46 * S, L.plinthD * 0.5 + 0.025 * S);
    animGroup.add(consoleBay);

    const matScreen = makeCanvasDecal('mat_jam_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = '#2A4054';
        ctx2d.lineWidth = 2;
        for (let y = 52; y < h - 30; y += 34) {
            ctx2d.beginPath(); ctx2d.moveTo(22, y); ctx2d.lineTo(w - 22, y); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let i = 0; i <= 24; i++) {
            const px = 24 + (i / 24) * (w - 48);
            const py = h * 0.56 + Math.sin(i * 0.9) * 32 * Math.cos(i * 0.35);
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6F4FF';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('EW-JAM 94.2GHz', 24, 42, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('LOCK: ACTIVE', 24, h - 22, w - 48);
    }, {
        width: 256, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('jam_telemetry_screen', consoleBay, matScreen, [0.43 * S, 0.29 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Front (+Z) circular RF pressure/frequency dial on right of bay
    const dialGeo = makeLatheProfile([
        [0, 0], [L.rDial * 1.08, 0], [L.rDial * 1.08, 0.055 * S],
        [L.rDial, 0.068 * S], [0, 0.068 * S]
    ], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialHousing = makeMesh('jam_rf_dial_housing', dialGeo, matBrass);
    dialHousing.position.set(0.32 * S, L.plinthY + 0.48 * S, L.plinthD * 0.5 - 0.01 * S);
    animGroup.add(dialHousing);
    dialGeo.dispose();

    const matDial = makeCanvasDecal('mat_jam_rf_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.85, Math.PI * 1.95); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5544';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const dialDecalSize = L.rDial * 2 * 0.88;
    mountSurfaceDecal('jam_rf_dial_face', dialHousing, matDial, [dialDecalSize, dialDecalSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear (-Z) radiator cooling fins, twin capacitor canisters & hazard stencil
    const finGeo = makeRoundedBox(0.76 * S, 0.036 * S, 0.09 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 5; i++) {
        const fin = makeMesh(`jam_rear_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(0, L.plinthY + 0.16 * S + i * 0.12 * S, -L.plinthD * 0.5 - 0.025 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.12 * S, 0.04 * S], [0.12 * S, 0.44 * S],
        [0.09 * S, 0.48 * S], [0, 0.48 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`jam_rear_capacitor_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.position.set(sx * 0.32 * S, L.plinthY + 0.14 * S, -L.plinthD * 0.5 - 0.11 * S);
        animGroup.add(cap);
    }
    capGeo.dispose();

    const matHazard = makeCanvasDecal('mat_jam_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 24, 0);
            ctx2d.lineTo(x + 24 - h * 0.45, h); ctx2d.lineTo(x - h * 0.45, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(36, 18, w - 72, h - 36);
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('RF HAZARD', 48, h * 0.64, w - 96);
    }, { width: 256, height: 96, roughness: 0.62 });
    mountSurfaceDecal('jam_rear_hazard_plate', plinth, matHazard, [0.46 * S, 0.16 * S], {
        face: '-z', offsetUV: [0, 0.32 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Side (+/-X) Flanged Power/Coolant Ports
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S],
        [0.11 * S, 0.04 * S], [0.11 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`jam_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.plinthW * 0.47), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Macro Asymmetric Focal Accent: Ground-Level Relay Transformer Box & Conduit (strictly below rotorY)
    const relayBox = markNamedPart(makeMesh(
        'jam_side_relay_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.52 * S, 0.34 * S, 0.03 * S, 2, 2.5)),
        matFrame
    ));
    relayBox.position.set(L.plinthW * 0.5 + 0.13 * S, L.baseH + 0.25 * S, -0.26 * S);
    animGroup.add(relayBox);

    const conduitGeo = makeTaperedTube([
        [L.plinthW * 0.5 + 0.12 * S, L.baseH + 0.48 * S, -0.26 * S],
        [L.plinthW * 0.5 + 0.14 * S, L.baseH + 0.72 * S, -0.22 * S],
        [L.plinthW * 0.42, L.plinthY + 0.78 * S, -0.18 * S]
    ], 0.032 * S, 10, 8);
    animGroup.add(makeMesh('jam_relay_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // ---- 3. Central Armored Spire Mast, Structural Buttresses & Core ----
    const mastGeo = makeLatheProfile([
        [0, L.mastBotY],
        [L.rMastBot * 1.12, L.mastBotY],
        [L.rMastBot, L.mastBotY + 0.14 * S],
        [L.rMastBot * 0.88, L.coreY - 0.34 * S],
        [L.rMastBot * 0.62, L.coreY - 0.28 * S],
        [L.rMastBot * 0.62, L.coreY + 0.28 * S],
        [L.rMastTop * 1.16, L.coreY + 0.36 * S],
        [L.rMastTop, L.mastTopY - 0.12 * S],
        [L.rMastTop * 1.18, L.mastTopY],
        [0, L.mastTopY]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('jam_central_mast', bakeConvexEdgeHighlight(mastGeo), matArmor)));
    mastGeo.dispose();

    // 4 Corner Buttress Struts from base clamps to lower mast collar
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(
                `jam_buttress_${tag}`,
                [sx * (L.baseW * 0.38), L.baseH + 0.08 * S, sz * (L.baseD * 0.38)],
                [sx * (L.rMastBot * 0.72), L.mastBotY + 0.44 * S, sz * (L.rMastBot * 0.72)],
                [0.048 * S, 0.036 * S],
                matFrame,
                { embed: 0.035 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    // Standard Energy Core Node (`core_pivot`)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const coreGeo = makeLatheProfile([
        [0, -0.24 * S], [L.rCore * 0.85, -0.22 * S], [L.rCore, 0],
        [L.rCore * 0.85, 0.22 * S], [0, 0.24 * S]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('jam_energy_core', coreGeo, matGlow, false)));
    coreGeo.dispose();

    const glassSleeveGeo = makeLatheProfile([
        [0, -0.26 * S], [L.rCore * 1.38, -0.26 * S], [L.rCore * 1.42, 0],
        [L.rCore * 1.38, 0.26 * S], [0, 0.26 * S]
    ], 16);
    corePivot.add(makeMesh('jam_core_glass_shroud', glassSleeveGeo, matGlass, false));
    glassSleeveGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rCore * 1.48, 0.022 * S, 8, 18);
    ringGeo.rotateX(Math.PI * 0.5);
    for (const sy of [-1, 1]) {
        const cRing = makeMesh(`jam_core_collar_${sy > 0 ? 'top' : 'bot'}`, ringGeo, matBrass);
        cRing.position.set(0, sy * 0.22 * S, 0);
        corePivot.add(cRing);
    }
    ringGeo.dispose();

    // ---- 4. Y-Spinning RF Jammer Vane Ring (`rotor_pivot`) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rRotorRing, L.rRotorRing * 0.84, 0.48),
        0.09 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('jam_rotor_slew_gear', slewGearGeo, matRotorMetal)));
    slewGearGeo.dispose();

    const shroudRingGeo = new THREE.TorusGeometry(L.rRotorRing * 1.06, 0.032 * S, 8, 20);
    shroudRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('jam_rotor_outer_ring', shroudRingGeo, matRotorMetal));
    shroudRingGeo.dispose();

    const vaneBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.54 * S, 0.22 * S, 0.016 * S, 2, 2.5));
    const vaneTipGeo = makeRoundedBox(0.044 * S, 0.14 * S, 0.12 * S, 0.010 * S, 1, 2.5);
    const vaneLedGeo = makeRoundedBox(0.028 * S, 0.22 * S, 0.036 * S, 0.006 * S, 1, 2.5);
    const armGeo = makeRoundedBox(0.055 * S, 0.065 * S, 0.26 * S, 0.012 * S, 1, 2.5);

    for (let i = 0; i < L.vaneCount; i++) {
        const ang = (i / L.vaneCount) * Math.PI * 2;
        const vaneHolder = new THREE.Group();
        vaneHolder.name = `jam_vane_holder_${i + 1}`;
        vaneHolder.rotation.y = ang;

        const arm = makeMesh(`jam_vane_arm_${i + 1}`, armGeo, matRotorMetal);
        arm.position.set(0, 0, L.rRotorRing + 0.10 * S);
        vaneHolder.add(arm);

        const vane = makeMesh(`jam_emitter_vane_${i + 1}`, vaneBodyGeo, matRotorMetal);
        vane.position.set(0, 0.02 * S, L.rRotorTip - 0.08 * S);
        vaneHolder.add(vane);

        const tip = makeMesh(`jam_vane_waveguide_${i + 1}`, vaneTipGeo, matRotorBrass);
        tip.position.set(0, 0.32 * S, L.rRotorTip - 0.06 * S);
        vaneHolder.add(tip);

        const led = makeMesh(`jam_vane_emitter_strip_${i + 1}`, vaneLedGeo, matGlow, false);
        led.position.set(0, 0.02 * S, L.rRotorTip + 0.036 * S);
        vaneHolder.add(led);

        rotorPivot.add(vaneHolder);
    }
    vaneBodyGeo.dispose();
    vaneTipGeo.dispose();
    vaneLedGeo.dispose();
    armGeo.dispose();

    // ---- 5. Upper Rotating Crown Turret & Needle Spire (`turret_yaw_pivot`) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crownGeo = makeLatheProfile([
        [0, -0.04 * S], [0.27 * S, -0.04 * S], [0.29 * S, 0.08 * S],
        [0.24 * S, 0.22 * S], [0.16 * S, 0.28 * S], [0, 0.28 * S]
    ], 14);
    turretYawPivot.add(markNamedPart(makeMesh('jam_turret_crown', bakeConvexEdgeHighlight(crownGeo), matRotorMetal)));
    crownGeo.dispose();

    const spireLen = L.spireTopY - L.turretY;
    const needleGeo = makeLatheProfile([
        [0, 0.24 * S], [0.095 * S, 0.24 * S], [0.068 * S, 0.56 * S],
        [0.038 * S, spireLen - 0.14 * S], [0.022 * S, spireLen - 0.05 * S], [0, spireLen - 0.04 * S]
    ], 12);
    turretYawPivot.add(markNamedPart(makeMesh('jam_spire_needle', needleGeo, matRotorMetal)));
    needleGeo.dispose();

    for (let c = 0; c < 3; c++) {
        const cy = 0.42 * S + c * 0.20 * S;
        const rCoil = (0.135 - c * 0.022) * S;
        const coilGeo = new THREE.TorusGeometry(rCoil, 0.018 * S, 8, 16);
        coilGeo.rotateX(Math.PI * 0.5);
        const coil = makeMesh(`jam_rf_coil_${c + 1}`, coilGeo, matRotorBrass);
        coil.position.set(0, cy, 0);
        turretYawPivot.add(coil);
        coilGeo.dispose();
    }

    const topBeacon = makeMesh('jam_spire_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matGlow, false);
    topBeacon.position.set(0, spireLen, 0);
    turretYawPivot.add(topBeacon);

    let muzzleParent = turretYawPivot;
    let muzzlePos = [0, 0.14 * S, 0.30 * S];

    if (L.hasAuxArray) {
        // Counterweight stabilizer fin pack on -Z
        const counterWeight = markNamedPart(makeMesh(
            'jam_turret_counterweight',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.20 * S, 0.24 * S, 0.025 * S, 2, 2.5)),
            matFrame
        ));
        counterWeight.position.set(0, 0.12 * S, -0.28 * S);
        turretYawPivot.add(counterWeight);

        // Twin trunnion cheeks on +Z carrying articulated parabolic radar dish
        const cheekGeo = makeRoundedBox(0.05 * S, 0.18 * S, 0.22 * S, 0.012 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const cheek = makeMesh(`jam_dish_trunnion_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
            cheek.position.set(sx * 0.14 * S, 0.13 * S, 0.26 * S);
            turretYawPivot.add(cheek);
        }
        cheekGeo.dispose();

        const dishPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, 0.15 * S, 0.33 * S], {
            role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 15] }
        }));

        const dishGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0.006 * S], [0.22 * S, 0.042 * S], [L.rDish, 0.125 * S],
            [L.rDish * 0.96, 0.145 * S], [0.21 * S, 0.068 * S], [0.09 * S, 0.036 * S], [0, 0.032 * S]
        ], 18);
        dishGeo.rotateX(Math.PI * 0.5);
        const dishMesh = markNamedPart(makeMesh('jam_parabolic_dish', dishGeo, matRotorMetal));
        dishMesh.position.set(0, 0, 0.02 * S);
        dishPitchPivot.add(dishMesh);
        dishGeo.dispose();

        const feedGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.032 * S, 0.18 * S], [0.062 * S, 0.22 * S], [0, 0.25 * S]
        ], 12);
        feedGeo.rotateX(Math.PI * 0.5);
        const feedHorn = makeMesh('jam_dish_feed_horn', feedGeo, matRotorBrass);
        feedHorn.position.set(0, 0, 0.04 * S);
        dishPitchPivot.add(feedHorn);
        feedGeo.dispose();

        for (let k = 0; k < 3; k++) {
            const a = (k / 3) * Math.PI * 2 + Math.PI * 0.5;
            makeStrutBetween(
                `jam_dish_strut_${k + 1}`,
                [Math.cos(a) * L.rDish * 0.86, Math.sin(a) * L.rDish * 0.86, 0.13 * S],
                [0, 0, 0.24 * S],
                0.012 * S,
                matFrame,
                { embed: 0.014 * S, radialSeg: 6, parent: dishPitchPivot }
            );
        }

        const feedGlow = makeMesh('jam_dish_emitter_tip', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
        feedGlow.position.set(0, 0, 0.28 * S);
        dishPitchPivot.add(feedGlow);

        muzzleParent = dishPitchPivot;
        muzzlePos = [0, 0, 0.31 * S];
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.plinthW * 0.47 + 0.18 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.plinthW * 0.47 + 0.18 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', muzzleParent, muzzlePos, [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([baseSlab, plinth, relayBox], { name: 'col_jammer_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([rotorPivot, corePivot], { name: 'col_jammer_rotor', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_jammer_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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