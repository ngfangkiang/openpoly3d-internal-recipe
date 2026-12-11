// Asset: armored_robot_fabricator | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Armored heavy-duty robotic fabrication bay with rotary assembly platen, nested 3-axis welder gantry, telescoping pistons, and blast shielding.
export const meta = {
    id: 'armored_robot_fabricator',
    name: 'Armored Robot Fabricator',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'robotic_fabricator', 'pipe_ports'],
    sceneTags: ['fabricator', 'robot', 'armored', 'factory', 'machinery', 'industrial', 'gantry', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'hazard_forge', 'titanium_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        armorShielding: { type: 'boolean', group: 'structure', default: true },
        hasRotaryTurntable: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Armored Bay',
            values: { colorway: 'tactical_olive', accentColor: '', armReach: 1.0, armorShielding: true, hasRotaryTurntable: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Compact Rig',
            values: { colorway: 'hazard_forge', accentColor: '', armReach: 0.85, armorShielding: false, hasRotaryTurntable: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Titan Fabricator',
            values: { colorway: 'titanium_white', accentColor: '', armReach: 1.2, armorShielding: true, hasRotaryTurntable: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active Weld',
            values: { colorway: 'tactical_olive', accentColor: '#00E5FF', armReach: 1.05, armorShielding: true, hasRotaryTurntable: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Frame Forge Rig',
            values: { colorway: 'hazard_forge', accentColor: '#FF9E2C', armReach: 1.1, armorShielding: false, hasRotaryTurntable: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'heavy_plasma_welder_arm',
        'autonomous_assembly_drone',
        'armored_parts_conveyor',
        'factory_power_capacitor'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'hazard_forge', 'titanium_white'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armReach = clamp(options.armReach, 0.85, 1.2, 1.0);
    const armorShielding = options.armorShielding !== undefined ? Boolean(options.armorShielding) : true;
    const hasRotaryTurntable = options.hasRotaryTurntable !== undefined ? Boolean(options.hasRotaryTurntable) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armReach, armorShielding, hasRotaryTurntable, nightMode, scale: S });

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
        tactical_olive: { armor: '#4B5948', frame: '#323842', metal: '#B8C4D0', hazard: '#D99B26', base: '#252931', glow: '#00E5FF', beacon: '#FF9E2C' },
        hazard_forge: { armor: '#C96B28', frame: '#2E333B', metal: '#C4CDD6', hazard: '#E5B83B', base: '#22262D', glow: '#FF9E2C', beacon: '#FF3B6B' },
        titanium_white: { armor: '#D6DEE6', frame: '#3A424E', metal: '#9AA8B8', hazard: '#2F6FD6', base: '#282E38', glow: '#00E5FF', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const baseH = 0.20 * S;
    const coreH = 0.88 * S;
    const coreTopY = baseH + coreH;
    const boomH = 0.50 * S * armReach;
    const boomFwd = 0.24 * S * armReach;
    const forearmDrop = 0.40 * S * armReach;
    const forearmFwd = 0.34 * S * armReach;

    const L = strictLayout({
        S,
        armReach,
        baseW: 1.92 * S,
        baseH,
        baseD: 1.66 * S,
        coreW: 1.18 * S,
        coreH,
        coreD: 0.72 * S,
        coreZ: -0.38 * S,
        coreTopY,
        platenZ: 0.28 * S,
        rPlaten: 0.44 * S,
        platenH: 0.13 * S,
        turretY: coreTopY + 0.02 * S,
        turretZ: -0.34 * S,
        rSlew: 0.24 * S,
        boomH,
        boomFwd,
        boomLen: Math.hypot(boomH, boomFwd),
        forearmDrop,
        forearmFwd,
        forearmLen: Math.hypot(forearmDrop, forearmFwd),
        portX: 0.78 * S,
        portY: baseH + 0.44 * S,
        rFlange: 0.15 * S,
        rCanister: 0.095 * S,
        rGaugeCap: 0.105 * S
    });

    const matBase = makeMat('mat_fab_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_fab_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.58, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_fab_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.44, hdrMetalness: 0.74
    });
    const matMachined = makeMat('mat_fab_machined', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_fab_rotor', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matWristSpin = makeMat('mat_fab_wrist_spin', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_z'
    });
    const matFlywheel = makeMat('mat_fab_flywheel', 'metal_hardware', {
        color: pal.hazard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matHazard = makeMat('mat_fab_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.38, metalness: 0.18
    });
    const matGlass = makeMat('mat_fab_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_fab_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_fab_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_fab_armor) matByName.mat_fab_armor.color.set(p.armor);
        if (matByName.mat_fab_frame) matByName.mat_fab_frame.color.set(p.frame);
        if (matByName.mat_fab_machined) matByName.mat_fab_machined.color.set(p.metal);
        if (matByName.mat_fab_rotor) matByName.mat_fab_rotor.color.set(p.metal);
        if (matByName.mat_fab_hazard) matByName.mat_fab_hazard.color.set(p.hazard);
        if (matByName.mat_fab_flywheel) matByName.mat_fab_flywheel.color.set(p.hazard);
        if (matByName.mat_fab_plasma) {
            matByName.mat_fab_plasma.color.set(g);
            setDayEmissive(matByName.mat_fab_plasma, g, 0.40);
            setNightEmissive(matByName.mat_fab_plasma, g, 1.65);
        }
        if (matByName.mat_fab_beacon) {
            matByName.mat_fab_beacon.color.set(b);
            setDayEmissive(matByName.mat_fab_beacon, b, 0.30);
            setNightEmissive(matByName.mat_fab_beacon, b, 1.50);
        }
    });

    // ---- 1. Heavy Anchored Plinth & Shock-Mount Base ----
    const basePlinth = markNamedPart(makeMesh(
        'fab_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, 2.5)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const upperDeck = makeMesh(
        'fab_upper_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.045 * S, L.baseD - 0.14 * S, 0.016 * S, 2, 2.5)),
        matFrame
    );
    upperDeck.position.set(0, L.baseH + 0.018 * S, 0);
    animGroup.add(upperDeck);

    const padGeo = makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.02 * S, 2, 2.4);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.028 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`fab_shock_pad_${tag}`, padGeo, matFrame);
            pad.position.set(sx * (L.baseW * 0.44), 0.035 * S, sz * (L.baseD * 0.43));
            animGroup.add(pad);

            const bolt = makeMesh(`fab_anchor_bolt_${tag}`, boltGeo, matMachined);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH - 0.005 * S, sz * (L.baseD * 0.43));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const frontBumper = makeMesh(
        'fab_front_bumper',
        bakeConvexEdgeHighlight(makeRoundedBox(1.22 * S, 0.08 * S, 0.10 * S, 0.018 * S, 2, 2.5)),
        matHazard
    );
    frontBumper.position.set(0, L.baseH * 0.56, L.baseD * 0.5 + 0.03 * S);
    animGroup.add(frontBumper);

    // ---- 2. Armored Rear Fabrication Core & Back-3/4 Details ----
    const coreHousing = markNamedPart(makeMesh(
        'fab_core_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.coreW, L.coreH, L.coreD, 0.048 * S, 2, 2.5, 0.94)),
        matArmor
    ));
    coreHousing.position.set(0, L.baseH + L.coreH * 0.5 - 0.01 * S, L.coreZ);
    animGroup.add(coreHousing);

    const coreFrontBay = makeMesh(
        'fab_core_front_bay',
        makeRecessedPanel(0.76 * S, 0.52 * S, 0.08 * S, 0.06 * S, 0.045 * S, 0.012 * S, { face: '+z' }),
        matFrame
    );
    coreFrontBay.position.set(0, L.baseH + 0.48 * S, L.coreZ + L.coreD * 0.5 + 0.02 * S);
    animGroup.add(coreFrontBay);

    const coreCap = makeMesh(
        'fab_core_top_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.coreW * 0.88, 0.06 * S, L.coreD * 0.86, 0.018 * S, 2, 2.5)),
        matFrame
    );
    coreCap.position.set(0, L.coreTopY + 0.005 * S, L.coreZ);
    animGroup.add(coreCap);

    const matStencil = makeCanvasDecal('mat_fab_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 + 6, 36);
            ctx2d.lineTo(i * 48 - 18, 36);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E6EEF5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FAB-04 ARMORED', w * 0.5, h * 0.62, w * 0.88);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('AUTONOMOUS WELD BAY', w * 0.5, h * 0.86, w * 0.88);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('fab_core_stencil_decal', coreFrontBay, matStencil, [0.58 * S, 0.21 * S], {
        face: '+z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear radiator fins & armored exhaust manifold (Back-3/4 focal polish)
    const rearManifold = makeMesh(
        'fab_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.64 * S, 0.14 * S, 0.025 * S, 2, 2.5)),
        matFrame
    );
    rearManifold.position.set(0, L.baseH + 0.44 * S, L.coreZ - L.coreD * 0.5 - 0.04 * S);
    animGroup.add(rearManifold);

    const finGeo = makeRoundedBox(0.74 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`fab_rear_radiator_fin_${f + 1}`, finGeo, matMachined);
        fin.position.set(0, L.baseH + 0.22 * S + f * 0.105 * S, L.coreZ - L.coreD * 0.5 - 0.11 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Dual flanged industrial pipe ports (-X / +X)
    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange, 0], [L.rFlange, 0.036 * S],
        [L.rFlange * 0.78, 0.036 * S], [L.rFlange * 0.78, 0.20 * S],
        [L.rFlange * 0.92, 0.20 * S], [L.rFlange * 0.92, 0.24 * S], [0, 0.24 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`fab_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.coreW * 0.5 - 0.03 * S), L.portY, L.coreZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Side rotary drive flywheel on -X (X-axis continuous spin -> radial_x AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-L.coreW * 0.5 - 0.04 * S, L.baseH + 0.68 * S, L.coreZ - 0.14 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sideCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.15 * S, 0.115 * S, 0.45), 0.065 * S, 0.01 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(makeMesh('fab_drive_flywheel', sideCogGeo, matFlywheel));
    sideCogGeo.dispose();
    const sideHubGeo = makeLatheProfile([[0, -0.05 * S], [0.055 * S, -0.05 * S], [0.055 * S, 0.05 * S], [0, 0.05 * S]], 10);
    sideHubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('fab_drive_flywheel_hub', sideHubGeo, matMachined));
    sideHubGeo.dispose();

    // ---- 3. Hero Asymmetry: Left Telemetry Console (+X) & Right Coolant Canisters + Beacon (-X) ----
    const consolePedestal = makeMesh(
        'fab_console_pedestal',
        makeRoundedBox(0.22 * S, 0.62 * S, 0.24 * S, 0.025 * S, 2, 2.5),
        matFrame
    );
    consolePedestal.position.set(0.76 * S, L.baseH + 0.30 * S, 0.22 * S);
    animGroup.add(consolePedestal);

    const consoleHead = markNamedPart(makeMesh(
        'fab_telemetry_console',
        makeRecessedPanel(0.32 * S, 0.30 * S, 0.16 * S, 0.032 * S, 0.026 * S, 0.01 * S, { face: '+z' }),
        matArmor
    ));
    consoleHead.position.set(0.76 * S, L.baseH + 0.68 * S, 0.25 * S);
    consoleHead.rotation.x = -0.22;
    animGroup.add(consoleHead);

    const matScreen = makeCanvasDecal('mat_fab_cad_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.22)';
        ctx2d.lineWidth = 2;
        for (let g = 32; g < w; g += 32) {
            ctx2d.beginPath(); ctx2d.moveTo(g, 0); ctx2d.lineTo(g, h); ctx2d.stroke();
            ctx2d.beginPath(); ctx2d.moveTo(0, g); ctx2d.lineTo(w, g); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.30, h * 0.22, w * 0.40, h * 0.44);
        ctx2d.beginPath(); ctx2d.arc(w * 0.50, h * 0.44, w * 0.12, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = '#E6EEF5';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CHASSIS 94%', w * 0.5, h * 0.86, w * 0.86);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('fab_cad_screen_decal', consoleHead, matScreen, [0.24 * S, 0.22 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.0045 * S, parent: consoleHead
    });

    // Circular pressure gauge mounted on side of console pedestal
    const gaugeBody = makeMesh(
        'fab_pressure_gauge_housing',
        makeLatheProfile([[0, 0], [L.rGaugeCap, 0], [L.rGaugeCap, 0.055 * S], [L.rGaugeCap * 0.88, 0.068 * S], [0, 0.068 * S]], 16),
        matMachined
    );
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(0.76 * S, L.baseH + 0.40 * S, 0.34 * S);
    animGroup.add(gaugeBody);

    const matDial = makeCanvasDecal('mat_fab_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.15, Math.PI * 0.35); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.0 });
    mountSurfaceDecal('fab_pressure_dial_decal', gaugeBody, matDial, [L.rGaugeCap * 1.65, L.rGaugeCap * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: gaugeBody
    });

    // Right side (-X): Twin vertical coolant canisters + amber warning beacon
    const canisterGeo = makeLatheProfile([
        [0, 0], [L.rCanister, 0], [L.rCanister, 0.48 * S],
        [L.rCanister * 0.72, 0.54 * S], [L.rCanister * 0.45, 0.56 * S], [0, 0.56 * S]
    ], 14);
    for (let c = 0; c < 2; c++) {
        const cz = -0.18 * S - c * 0.24 * S;
        const tank = makeMesh(`fab_coolant_canister_${c + 1}`, canisterGeo, matHazard);
        tank.position.set(-0.74 * S, L.baseH + 0.03 * S, cz);
        animGroup.add(tank);
        makeStrutBetween(`fab_canister_pipe_${c + 1}`, [-0.74 * S, L.baseH + 0.52 * S, cz], [-0.56 * S, L.baseH + 0.52 * S, cz], 0.022 * S, matMachined, { parent: animGroup });
    }
    canisterGeo.dispose();

    const beaconBase = makeMesh(
        'fab_beacon_base',
        makeLatheProfile([[0, 0], [0.08 * S, 0], [0.08 * S, 0.045 * S], [0.058 * S, 0.07 * S], [0, 0.07 * S]], 12),
        matFrame
    );
    beaconBase.position.set(-0.46 * S, L.coreTopY + 0.02 * S, L.coreZ - 0.16 * S);
    const beaconDome = makeMesh('fab_status_beacon', new THREE.SphereGeometry(0.062 * S, 12, 10), matBeacon, false);
    beaconDome.position.set(-0.46 * S, L.coreTopY + 0.10 * S, L.coreZ - 0.16 * S);
    animGroup.add(beaconBase, beaconDome);

    // ---- 4. Front Rotary Assembly Platen (rotor_pivot, Y-axis continuous spin -> radial_y AO) ----
    const platenBaseRing = makeMesh(
        'fab_platen_recess_ring',
        makeLatheProfile([
            [0, 0], [L.rPlaten + 0.07 * S, 0], [L.rPlaten + 0.07 * S, 0.08 * S],
            [L.rPlaten + 0.03 * S, 0.10 * S], [0, 0.10 * S]
        ], 20),
        matFrame
    );
    platenBaseRing.position.set(0, L.baseH + 0.02 * S, L.platenZ);
    animGroup.add(platenBaseRing);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.baseH + 0.08 * S, L.platenZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const platenCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rPlaten, L.rPlaten * 0.88, 0.48), 0.075 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('fab_rotary_platen_gear', platenCogGeo, matRotor)));
    platenCogGeo.dispose();

    const platenDisk = makeMesh(
        'fab_rotary_platen_disk',
        makeLatheProfile([[0, 0.03 * S], [L.rPlaten * 0.80, 0.03 * S], [L.rPlaten * 0.76, 0.085 * S], [0, 0.085 * S]], 20),
        matFrame
    );
    rotorPivot.add(platenDisk);

    const platenGlowRing = makeMesh(
        'fab_platen_index_ring',
        new THREE.TorusGeometry(L.rPlaten * 0.66, 0.012 * S, 8, 24),
        matGlow,
        false
    );
    platenGlowRing.rotation.x = Math.PI * 0.5;
    platenGlowRing.position.set(0, 0.086 * S, 0);
    rotorPivot.add(platenGlowRing);

    if (hasRotaryTurntable) {
        const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.14 * S, 0.016 * S, 2, 2.5));
        for (let j = 0; j < 3; j++) {
            const ang = (j * Math.PI * 2) / 3 + Math.PI * 0.16;
            const jaw = makeMesh(`fab_chuck_jaw_${j + 1}`, jawGeo, matHazard);
            jaw.position.set(Math.sin(ang) * L.rPlaten * 0.56, 0.14 * S, Math.cos(ang) * L.rPlaten * 0.56);
            jaw.rotation.y = ang;
            rotorPivot.add(jaw);
        }
        jawGeo.dispose();

        // Work-in-progress armored robot torso core seated in the rotary jig
        const wipPedestal = makeMesh(
            'fab_wip_jig_pedestal',
            makeLatheProfile([[0, 0.07 * S], [0.16 * S, 0.07 * S], [0.13 * S, 0.19 * S], [0, 0.19 * S]], 14),
            matMachined
        );
        rotorPivot.add(wipPedestal);

        const wipChest = markNamedPart(makeMesh(
            'fab_wip_robot_torso',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.34 * S, 0.28 * S, 0.04 * S, 2, 2.4, 1.14)),
            matArmor
        ));
        wipChest.position.set(0, 0.34 * S, 0);
        rotorPivot.add(wipChest);

        const wipCore = makeMesh('fab_wip_robot_core', new THREE.SphereGeometry(0.068 * S, 12, 10), matGlow, false);
        wipCore.position.set(0, 0.36 * S, 0.13 * S);
        rotorPivot.add(wipCore);

        const wipHead = makeMesh(
            'fab_wip_robot_head',
            bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.16 * S, 0.18 * S, 0.03 * S, 2, 2.4)),
            matFrame
        );
        wipHead.position.set(0, 0.57 * S, 0.01 * S);
        rotorPivot.add(wipHead);

        const wipVisor = makeMesh(
            'fab_wip_robot_visor',
            makeRoundedBox(0.15 * S, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.4),
            matGlow,
            false
        );
        wipVisor.position.set(0, 0.58 * S, 0.095 * S);
        rotorPivot.add(wipVisor);
    }

    // ---- 5. Armored Blast Shielding (Structure Toggle Knob) ----
    if (armorShielding) {
        const shieldPts = [
            [-0.24 * S, 0],
            [0.34 * S, 0],
            [0.24 * S, 0.72 * S],
            [-0.18 * S, 0.78 * S]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.075 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const wing = markNamedPart(makeMesh(`fab_blast_shield_${sideTag}`, shieldGeo, matArmor));
            wing.position.set(sgn * 0.64 * S, L.baseH + 0.02 * S, -0.02 * S);
            wing.rotation.y = sgn * 0.16;
            animGroup.add(wing);

            const visorPane = makeMesh(
                `fab_shield_viewport_${sideTag}`,
                makeRoundedBox(0.09 * S, 0.20 * S, 0.24 * S, 0.01 * S, 1, 2.5),
                matGlass,
                false
            );
            visorPane.position.set(sgn * 0.64 * S, L.baseH + 0.50 * S, 0.04 * S);
            visorPane.rotation.y = sgn * 0.16;
            animGroup.add(visorPane);

            makeStrutBetween(
                `fab_shield_brace_${sideTag}`,
                [sgn * 0.56 * S, L.baseH + 0.04 * S, -0.24 * S],
                [sgn * 0.62 * S, L.baseH + 0.42 * S, -0.04 * S],
                0.028 * S,
                matFrame,
                { parent: animGroup }
            );
        }
        shieldGeo.dispose();

        // Armored front-top brow baffle above core bay
        const browPlate = makeMesh(
            'fab_core_blast_brow',
            bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.09 * S, 0.22 * S, 0.02 * S, 2, 2.5)),
            matHazard
        );
        browPlate.position.set(0, L.coreTopY - 0.04 * S, L.coreZ + L.coreD * 0.5 + 0.08 * S);
        browPlate.rotation.x = 0.22;
        animGroup.add(browPlate);
    }

    // ---- 6. Articulated Overhead Robotic Fabricator Arm (Nested Parent -> Child Chain) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-75, 75] }
    }));

    const slewBase = makeMesh(
        'fab_turret_slew_ring',
        makeLatheProfile([
            [0, 0], [L.rSlew + 0.03 * S, 0], [L.rSlew + 0.03 * S, 0.06 * S],
            [L.rSlew, 0.08 * S], [L.rSlew, 0.16 * S], [L.rSlew * 0.85, 0.18 * S], [0, 0.18 * S]
        ], 18),
        matFrame
    );
    turretYawPivot.add(slewBase);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.24 * S, 0.30 * S, 0.018 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`fab_turret_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor);
        cheek.position.set(sgn * 0.14 * S, 0.18 * S, 0.01 * S);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const counterweight = makeMesh(
        'fab_turret_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 0.20 * S, 0.026 * S, 2, 2.5)),
        matHazard
    );
    counterweight.position.set(0, 0.19 * S, -0.18 * S);
    turretYawPivot.add(counterweight);

    // Level 2: boom_pivot (nested under turret_yaw_pivot)
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYawPivot, [0, 0.22 * S, 0.05 * S], {
        role: 'arm_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-40, 28] }
    }));

    const boomAngle = Math.atan2(L.boomFwd, L.boomH);
    const boomOffset = makeOffsetGroup(boomPivot, 'fab_boom_offset', { rot: [boomAngle, 0, 0], pos: [0, 0, 0] });
    const boomBeam = markNamedPart(makeMesh(
        'fab_arm_boom_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.boomLen + 0.06 * S, 0.17 * S, 0.028 * S, 2, 2.5)),
        matArmor
    ));
    boomBeam.position.set(0, L.boomLen * 0.5, 0);
    boomOffset.add(boomBeam);

    const boomSpine = makeMesh(
        'fab_arm_boom_spine',
        makeRoundedBox(0.08 * S, L.boomLen * 0.78, 0.20 * S, 0.014 * S, 1, 2.5),
        matFrame
    );
    boomSpine.position.set(0, L.boomLen * 0.5, 0);
    boomOffset.add(boomSpine);

    const shoulderPin = makeMesh(
        'fab_shoulder_pin',
        makeLatheProfile([[0, -0.20 * S], [0.065 * S, -0.20 * S], [0.065 * S, 0.20 * S], [0, 0.20 * S]], 12),
        matMachined
    );
    shoulderPin.rotation.z = Math.PI * 0.5;
    boomPivot.add(shoulderPin);

    // Hydraulic telescoping piston bridging turret_yaw_pivot -> boom_pivot
    buildTelescopingPiston(
        'fab_boom_piston',
        turretYawPivot, [0, 0.14 * S, 0.18 * S],
        boomPivot, [0, L.boomH * 0.54, L.boomFwd * 0.54 + 0.09 * S],
        [0.036 * S, 0.020 * S],
        { cylinder: matFrame, rod: matMachined },
        { maxStrokeRatio: 1.6 }
    );

    // Level 3: forearm_pivot (nested at distal end of boom_pivot)
    const forearmPivot = markNamedPart(mountPivotAtLocal('forearm_pivot', boomPivot, [0, L.boomH, L.boomFwd], {
        role: 'arm_elbow', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 35] }
    }));

    const elbowDrum = makeMesh(
        'fab_elbow_joint_drum',
        makeLatheProfile([[0, -0.14 * S], [0.095 * S, -0.14 * S], [0.095 * S, 0.14 * S], [0, 0.14 * S]], 14),
        matMachined
    );
    elbowDrum.rotation.z = Math.PI * 0.5;
    forearmPivot.add(elbowDrum);

    const forearmAngle = Math.atan2(L.forearmFwd, -L.forearmDrop);
    const forearmOffset = makeOffsetGroup(forearmPivot, 'fab_forearm_offset', { rot: [forearmAngle, 0, 0], pos: [0, 0, 0] });
    const forearmBeam = markNamedPart(makeMesh(
        'fab_arm_forearm_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.forearmLen + 0.04 * S, 0.13 * S, 0.022 * S, 2, 2.5)),
        matArmor
    ));
    forearmBeam.position.set(0, L.forearmLen * 0.5, 0);
    forearmOffset.add(forearmBeam);

    const forearmGuard = makeMesh(
        'fab_arm_forearm_guard',
        makeRoundedBox(0.16 * S, L.forearmLen * 0.45, 0.06 * S, 0.012 * S, 1, 2.5),
        matHazard
    );
    forearmGuard.position.set(0, L.forearmLen * 0.45, 0.06 * S);
    forearmOffset.add(forearmGuard);

    // Hydraulic telescoping piston bridging boom_pivot -> forearm_pivot
    buildTelescopingPiston(
        'fab_forearm_piston',
        boomPivot, [0, L.boomH * 0.62 + 0.08 * S, L.boomFwd * 0.62 - 0.06 * S],
        forearmPivot, [0, -L.forearmDrop * 0.34 + 0.09 * S, L.forearmFwd * 0.34 + 0.04 * S],
        [0.028 * S, 0.016 * S],
        { cylinder: matFrame, rod: matMachined },
        { maxStrokeRatio: 1.6 }
    );

    // Level 4: wrist_pivot (nested at distal end of forearm_pivot, carries plasma welder & gripper prongs)
    const wristPivot = markNamedPart(mountPivotAtLocal('wrist_pivot', forearmPivot, [0, -L.forearmDrop, L.forearmFwd], {
        role: 'tool_roll', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));

    const wristCollar = makeMesh(
        'fab_wrist_collar',
        makeLatheProfile([
            [0, 0.04 * S], [0.088 * S, 0.04 * S], [0.088 * S, -0.06 * S],
            [0.068 * S, -0.10 * S], [0.045 * S, -0.18 * S], [0, -0.18 * S]
        ], 14),
        matWristSpin
    );
    wristPivot.add(wristCollar);

    const plasmaTip = makeMesh(
        'fab_plasma_emitter_tip',
        makeLatheProfile([[0, -0.16 * S], [0.036 * S, -0.16 * S], [0.024 * S, -0.23 * S], [0, -0.24 * S]], 10),
        matGlow,
        false
    );
    wristPivot.add(plasmaTip);

    const prongGeo = makeRoundedBox(0.028 * S, 0.13 * S, 0.036 * S, 0.006 * S, 1, 2.5);
    for (let p = 0; p < 3; p++) {
        const ang = (p * Math.PI * 2) / 3;
        const prong = makeMesh(`fab_welder_prong_${p + 1}`, prongGeo, matMachined);
        prong.position.set(Math.sin(ang) * 0.068 * S, -0.14 * S, Math.cos(ang) * 0.068 * S);
        prong.rotation.y = ang;
        prong.rotation.x = 0.22;
        wristPivot.add(prong);
    }
    prongGeo.dispose();

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.portX, L.portY, L.coreZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.coreZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', wristPivot, [0, -0.24 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_muzzle', 'tool'] });

    addAutoCollider(basePlinth, { name: 'col_fab_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(coreHousing, { name: 'col_fab_core', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_fab_gantry', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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