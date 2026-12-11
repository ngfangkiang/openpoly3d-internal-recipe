// Asset: oxygen_scrubber_machine | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'oxygen_scrubber_machine',
    name: 'Oxygen Scrubber Machine',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'life_support'],
    sceneTags: ['oxygen', 'scrubber', 'life_support', 'space', 'machinery', 'turbine', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_amber', 'deep_sub_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        canisterCount: { type: 'number', group: 'structure', default: 2, min: 2, max: 3, step: 1 },
        hasExternalManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Dual-Cell Unit',
            values: { colorway: 'orbital_white', accentColor: '', bladeCount: 6, canisterCount: 2, hasExternalManifold: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Blade Scrubber',
            values: { colorway: 'industrial_amber', accentColor: '', bladeCount: 4, canisterCount: 2, hasExternalManifold: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Tri-Cell Station Unit',
            values: { colorway: 'deep_sub_navy', accentColor: '', bladeCount: 8, canisterCount: 3, hasExternalManifold: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active O2 Purifier',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', bladeCount: 6, canisterCount: 3, hasExternalManifold: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile Tri-Cell Deck',
            values: { colorway: 'industrial_amber', accentColor: '#3FB950', bladeCount: 5, canisterCount: 3, hasExternalManifold: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cryo_storage_tank', 'water_reclaimer_unit', 'solar_array_generator', 'airlock_pressure_valve'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_amber', 'deep_sub_navy'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const canisterCount = clampInt(options.canisterCount, 2, 3, 2);
    const hasExternalManifold = options.hasExternalManifold !== undefined ? Boolean(options.hasExternalManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, canisterCount, hasExternalManifold, nightMode, scale: S });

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
        orbital_white: { chassis: '#DDE4EC', frame: '#3A4350', metal: '#B8C4D0', rotor: '#D4A24C', bottle: '#2F6FD6', base: '#252A33', glow: '#00E5FF' },
        industrial_amber: { chassis: '#D89638', frame: '#363C45', metal: '#B4BEC8', rotor: '#485260', bottle: '#C93B4B', base: '#23272F', glow: '#FF9E2C' },
        deep_sub_navy: { chassis: '#2F4D6D', frame: '#283240', metal: '#C6CFD8', rotor: '#D4A24C', bottle: '#3B8C5A', base: '#1E232B', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        baseW: 1.38 * S,
        baseH: 0.16 * S,
        baseD: 0.94 * S,
        chassisW: 1.04 * S,
        chassisH: 0.92 * S,
        chassisD: 0.56 * S,
        chassisZ: -0.10 * S,
        deckY: 0.16 * S + 0.92 * S,
        rotorY: 0.16 * S + 0.34 * S,
        rotorZ: 0.24 * S,
        rRotor: 0.24 * S,
        rShroud: 0.29 * S,
        rCanister: (canisterCount === 3 ? 0.088 : 0.105) * S,
        canisterH: 0.38 * S,
        canisterY: 0.16 * S + 0.92 * S + 0.05 * S,
        canisterZ: 0.02 * S,
        rBottle: 0.115 * S,
        bottleH: 0.58 * S,
        bottleX: 0.59 * S,
        bottleY: 0.16 * S + 0.12 * S,
        bottleZ: -0.12 * S,
        rGauge: 0.095 * S,
        portY: 0.16 * S + 0.36 * S,
        valveY: 0.16 * S + 0.92 * S + 0.54 * S,
        valveZ: -0.16 * S,
        rValve: 0.15 * S
    });

    const matBase = makeMat('mat_scrubber_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matChassis = makeMat('mat_scrubber_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.24, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_scrubber_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.78
    });
    const matMetal = makeMat('mat_scrubber_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_scrubber_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matValve = makeMat('mat_scrubber_valve', 'metal_hardware', {
        color: pal.rotor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBottle = makeMat('mat_scrubber_bottle', 'cloth_accent', {
        color: pal.bottle, roughness: 0.34, metalness: 0.22, hdrMetalness: 0.42
    });
    const matGlass = makeMat('mat_scrubber_glass', 'glass_clear', {
        color: '#9FE2FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_scrubber_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scrubber_chassis) matByName.mat_scrubber_chassis.color.set(p.chassis);
        if (matByName.mat_scrubber_frame) matByName.mat_scrubber_frame.color.set(p.frame);
        if (matByName.mat_scrubber_metal) matByName.mat_scrubber_metal.color.set(p.metal);
        if (matByName.mat_scrubber_rotor) matByName.mat_scrubber_rotor.color.set(p.rotor);
        if (matByName.mat_scrubber_valve) matByName.mat_scrubber_valve.color.set(p.rotor);
        if (matByName.mat_scrubber_bottle) matByName.mat_scrubber_bottle.color.set(p.bottle);
        if (matByName.mat_scrubber_base) matByName.mat_scrubber_base.color.set(p.base);
        if (matByName.mat_scrubber_glow) {
            matByName.mat_scrubber_glow.color.set(g);
            setDayEmissive(matByName.mat_scrubber_glow, g, 0.32);
            setNightEmissive(matByName.mat_scrubber_glow, g, 1.50);
        }
    });

    // 1. Heavy Rubberized Isolation Plinth & Anchor Hardware
    const basePlinth = markNamedPart(makeMesh(
        'scrubber_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const trimSkirt = makeMesh(
        'scrubber_base_skirt',
        makeRoundedBox(L.chassisW + 0.10 * S, 0.055 * S, L.chassisD + 0.10 * S, 0.016 * S, 2, L.smooth),
        matFrame
    );
    trimSkirt.position.set(0, L.baseH + 0.022 * S, L.chassisZ);
    animGroup.add(trimSkirt);

    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.028 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`scrubber_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH - 0.004 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Main Pressurized Scrubber Chassis & Upper Header Deck
    const mainChassis = markNamedPart(makeMesh(
        'scrubber_main_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.042 * S, 2, L.smooth)),
        matChassis
    ));
    mainChassis.position.set(0, L.baseH + L.chassisH * 0.5, L.chassisZ);
    animGroup.add(mainChassis);

    const upperCollar = markNamedPart(makeMesh(
        'scrubber_header_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.06 * S, 0.075 * S, L.chassisD - 0.04 * S, 0.02 * S, 2, L.smooth)),
        matFrame
    ));
    upperCollar.position.set(0, L.deckY + 0.028 * S, L.chassisZ);
    animGroup.add(upperCollar);

    // 3. Front Telemetry Recessed Console & O2/CO2 Status Screen
    const consoleBay = markNamedPart(makeMesh(
        'scrubber_telemetry_bay',
        makeRecessedPanel(0.42 * S, 0.24 * S, 0.06 * S, 0.026 * S, 0.032 * S, 0.01 * S, { upAxis: '+z' }),
        matFrame
    ));
    consoleBay.position.set(0.22 * S, L.baseH + 0.72 * S, L.chassisZ + L.chassisD * 0.5 + 0.012 * S);
    animGroup.add(consoleBay);

    const screenPlate = makeMesh(
        'scrubber_screen_plate',
        makeRoundedBox(0.35 * S, 0.17 * S, 0.016 * S, 0.004 * S, 1, 2.4),
        matBase
    );
    screenPlate.position.set(0.22 * S, L.baseH + 0.72 * S, L.chassisZ + L.chassisD * 0.5 + 0.014 * S);
    animGroup.add(screenPlate);

    const matScreenDecal = makeCanvasDecal('mat_scrubber_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1720';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('O2 99.4%', 28, 72, w - 56);
        ctx2d.fillStyle = '#8FA8BC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CO2 0.03%  OK', 28, 118, w - 56);
        const bars = [0.75, 0.88, 0.94, 0.82, 0.96, 0.91, 0.85, 0.93];
        for (let i = 0; i < bars.length; i++) {
            const bh = bars[i] * 78;
            ctx2d.fillStyle = i % 3 === 0 ? '#3FB950' : glowHex;
            ctx2d.fillRect(28 + i * 56, h - 28 - bh, 38, bh);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('scrubber_telemetry_decal', screenPlate, matScreenDecal, [0.33 * S, 0.155 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Front Circular Analog Pressure Gauge (Lathe Bezel + Circular Decal)
    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.036 * S],
        [L.rGauge * 0.86, 0.044 * S], [L.rGauge * 0.86, 0.034 * S], [0, 0.034 * S]
    ], 18);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('scrubber_pressure_gauge', gaugeGeo, matMetal));
    gaugeHousing.position.set(-0.29 * S, L.baseH + 0.72 * S, L.chassisZ + L.chassisD * 0.5 - 0.006 * S);
    animGroup.add(gaugeHousing);
    gaugeGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_scrubber_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.78, Math.PI * 1.85); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 1.85, Math.PI * 2.22); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.73, h * 0.31); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const dialDiam = L.rGauge * 2 * 0.76;
    mountSurfaceDecal('scrubber_gauge_dial', gaugeHousing, matGaugeDecal, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Front Intake Blower Shroud & Concentric Rotary Turbine (rotor_pivot)
    const shroudGeo = makeLatheProfile([
        [0, 0], [L.rShroud, 0], [L.rShroud, 0.13 * S], [L.rShroud * 0.92, 0.155 * S],
        [L.rRotor + 0.022 * S, 0.155 * S], [L.rRotor + 0.022 * S, 0.03 * S], [0, 0.03 * S]
    ], 22);
    shroudGeo.rotateX(Math.PI * 0.5);
    const intakeShroud = markNamedPart(makeMesh('scrubber_intake_shroud', shroudGeo, matFrame));
    intakeShroud.position.set(0, L.rotorY, L.chassisZ + L.chassisD * 0.5 - 0.02 * S);
    animGroup.add(intakeShroud);
    shroudGeo.dispose();

    const flangeRingGeo = new THREE.TorusGeometry(L.rShroud * 0.96, 0.018 * S, 8, 24);
    const intakeRing = makeMesh('scrubber_intake_ring', flangeRingGeo, matMetal);
    intakeRing.position.set(0, L.rotorY, L.chassisZ + L.chassisD * 0.5 + 0.125 * S);
    animGroup.add(intakeRing);
    flangeRingGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, L.rotorZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const noseGeo = makeLatheProfile([
        [0, -0.055 * S], [0.068 * S, -0.055 * S], [0.068 * S, 0.02 * S],
        [0.046 * S, 0.065 * S], [0, 0.08 * S]
    ], 16);
    noseGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('scrubber_rotor_hub', noseGeo, matMetal)));
    noseGeo.dispose();

    const bladeLen = L.rRotor - 0.045 * S;
    const bladeGeo = makeRoundedBox(0.052 * S, bladeLen, 0.018 * S, 0.006 * S, 1, 2.4, 1.18);
    for (let i = 0; i < bladeCount; i++) {
        const ang = (i / bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`scrubber_rotor_blade_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(0, 0.045 * S + bladeLen * 0.5, 0);
        blade.rotation.y = 0.42;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // 6. Top Glass CO2-to-O2 Chemical Scrubber Canisters (2 or 3)
    const canCapGeo = makeLatheProfile([
        [0, 0], [L.rCanister * 1.12, 0], [L.rCanister * 1.12, 0.036 * S],
        [L.rCanister * 0.94, 0.048 * S], [0, 0.048 * S]
    ], 16);
    const canGlassGeo = new THREE.CylinderGeometry(L.rCanister, L.rCanister, L.canisterH - 0.07 * S, 18, 1, false);
    const canCoreGeo = makeLatheProfile([
        [0, 0], [L.rCanister * 0.42, 0], [L.rCanister * 0.42, L.canisterH - 0.08 * S], [0, L.canisterH - 0.08 * S]
    ], 12);
    const baffleGeo = new THREE.TorusGeometry(L.rCanister * 0.58, 0.009 * S, 6, 14);
    baffleGeo.rotateX(Math.PI * 0.5);

    const canSpan = canisterCount === 3 ? 0.56 * S : 0.38 * S;
    for (let c = 0; c < canisterCount; c++) {
        const frac = canisterCount === 1 ? 0 : (c / (canisterCount - 1)) - 0.5;
        const cx = frac * canSpan - 0.06 * S;
        const cz = L.canisterZ;

        const botCap = makeMesh(`scrubber_canister_bot_${c + 1}`, canCapGeo, matMetal);
        botCap.position.set(cx, L.canisterY - 0.01 * S, cz);
        animGroup.add(botCap);

        const topCap = makeMesh(`scrubber_canister_top_${c + 1}`, canCapGeo, matMetal);
        topCap.rotation.x = Math.PI;
        topCap.position.set(cx, L.canisterY + L.canisterH + 0.01 * S, cz);
        animGroup.add(topCap);

        const core = makeMesh(`scrubber_canister_core_${c + 1}`, canCoreGeo, matGlow, false);
        core.position.set(cx, L.canisterY + 0.04 * S, cz);
        animGroup.add(core);

        for (let b = 0; b < 2; b++) {
            const baffle = makeMesh(`scrubber_canister_baffle_${c + 1}_${b + 1}`, baffleGeo, matFrame);
            baffle.position.set(cx, L.canisterY + (0.14 + b * 0.11) * S, cz);
            animGroup.add(baffle);
        }

        const glass = markNamedPart(makeMesh(`scrubber_canister_glass_${c + 1}`, canGlassGeo, matGlass, false));
        glass.position.set(cx, L.canisterY + L.canisterH * 0.5, cz);
        animGroup.add(glass);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `scrubber_canister_rod_${c + 1}_${sgn > 0 ? 'l' : 'r'}`,
                [cx + sgn * L.rCanister * 1.04, L.canisterY + 0.01 * S, cz],
                [cx + sgn * L.rCanister * 1.04, L.canisterY + L.canisterH - 0.01 * S, cz],
                0.008 * S, matMetal, { embed: 0.01 * S, parent: animGroup }
            );
        }
    }
    canCapGeo.dispose();
    canGlassGeo.dispose();
    canCoreGeo.dispose();
    baffleGeo.dispose();

    const manifoldBar = markNamedPart(makeMesh(
        'scrubber_canister_header_bar',
        makeRoundedBox(canSpan + L.rCanister * 2.2, 0.048 * S, 0.12 * S, 0.014 * S, 2, L.smooth),
        matFrame
    ));
    manifoldBar.position.set(-0.06 * S, L.canisterY + L.canisterH + 0.025 * S, L.canisterZ);
    animGroup.add(manifoldBar);

    // 7. Hero Asymmetry: Left-Side O2 Reserve Bottle (+X) & Top-Right Status Beacon (-X)
    const bottleGeo = makeLatheProfile([
        [0, 0], [L.rBottle * 0.88, 0], [L.rBottle, 0.05 * S], [L.rBottle, L.bottleH - 0.11 * S],
        [L.rBottle * 0.65, L.bottleH - 0.03 * S], [0.036 * S, L.bottleH], [0.036 * S, L.bottleH + 0.045 * S],
        [0, L.bottleH + 0.045 * S]
    ], 18);
    const o2Bottle = markNamedPart(makeMesh('scrubber_o2_reserve_bottle', bottleGeo, matBottle));
    o2Bottle.position.set(L.bottleX, L.bottleY, L.bottleZ);
    animGroup.add(o2Bottle);
    bottleGeo.dispose();

    const clampGeo = new THREE.TorusGeometry(L.rBottle + 0.01 * S, 0.014 * S, 6, 16);
    clampGeo.rotateX(Math.PI * 0.5);
    for (let k = 0; k < 2; k++) {
        const cy = L.bottleY + (0.14 + k * 0.24) * S;
        const clampRing = makeMesh(`scrubber_bottle_clamp_${k + 1}`, clampGeo, matFrame);
        clampRing.position.set(L.bottleX, cy, L.bottleZ);
        animGroup.add(clampRing);
        makeStrutBetween(
            `scrubber_bottle_bracket_${k + 1}`,
            [L.chassisW * 0.48, cy, L.bottleZ],
            [L.bottleX - L.rBottle * 0.85, cy, L.bottleZ],
            0.022 * S, matFrame, { embed: 0.015 * S, parent: animGroup }
        );
    }
    clampGeo.dispose();

    const feedPipeGeo = makeTaperedTube([
        [L.bottleX, L.bottleY + L.bottleH + 0.03 * S, L.bottleZ],
        [L.bottleX, L.bottleY + L.bottleH + 0.14 * S, L.bottleZ],
        [L.chassisW * 0.44, L.bottleY + L.bottleH + 0.14 * S, L.bottleZ]
    ], 0.022 * S, 12, 10);
    animGroup.add(makeMesh('scrubber_bottle_feed_pipe', feedPipeGeo, matMetal));
    feedPipeGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.038 * S], [0.05 * S, 0.062 * S], [0, 0.062 * S]], 12);
    const beaconBase = makeMesh('scrubber_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(0.37 * S, L.deckY + 0.06 * S, -0.22 * S);
    const beaconDome = markNamedPart(makeMesh('scrubber_status_beacon', new THREE.SphereGeometry(0.056 * S, 12, 8), matGlow, false));
    beaconDome.position.set(0.37 * S, L.deckY + 0.145 * S, -0.22 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    const matSideStencil = makeCanvasDecal('mat_scrubber_o2_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C232E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.fillRect(0, 0, w, 34);
        ctx2d.fillRect(0, h - 34, w, 34);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 104px sans-serif';
        ctx2d.fillText('O2', 56, 152, w - 112);
        ctx2d.fillStyle = '#9FE2FA';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('LIFE SUPPORT', 26, 200, w - 52);
    }, { width: 256, height: 256, transparent: false });
    mountSurfaceDecal('scrubber_side_stencil', mainChassis, matSideStencil, [0.28 * S, 0.28 * S], {
        face: '-x', offsetUV: [0, 0.14 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Conditional Structure: External Overhead Manifold, Purge Valve Wheel & Relief Stack
    if (hasExternalManifold) {
        const stemGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.04 * S], [0.028 * S, 0.04 * S], [0.028 * S, 0.14 * S], [0, 0.14 * S]], 12);
        const valveStem = makeMesh('scrubber_valve_stem', stemGeo, matMetal);
        valveStem.position.set(-0.06 * S, L.canisterY + L.canisterH + 0.04 * S, L.valveZ);
        animGroup.add(valveStem);
        stemGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-0.06 * S, L.valveY, L.valveZ], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rValve, 0.02 * S, 8, 18);
        rimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('scrubber_purge_valve_rim', rimGeo, matValve)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.9, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.4);
        const sp1 = makeMesh('scrubber_valve_spoke_1', spokeGeo, matFrame);
        const sp2 = makeMesh('scrubber_valve_spoke_2', spokeGeo, matFrame);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();

        for (const sx of [-1, 1]) {
            const px = -0.06 * S + sx * 0.17 * S;
            const archPipeGeo = makeTaperedTube([
                [px, L.canisterY + L.canisterH + 0.03 * S, L.canisterZ],
                [px, L.canisterY + L.canisterH + 0.15 * S, L.canisterZ - 0.06 * S],
                [px, L.canisterY + L.canisterH + 0.15 * S, -0.26 * S],
                [px, L.deckY + 0.04 * S, -0.26 * S]
            ], 0.024 * S, 16, 10);
            animGroup.add(makeMesh(`scrubber_bypass_pipe_${sx > 0 ? 'l' : 'r'}`, archPipeGeo, matMetal));
            archPipeGeo.dispose();
        }

        const reliefStackGeo = makeLatheProfile([
            [0, 0], [0.058 * S, 0], [0.058 * S, 0.04 * S], [0.042 * S, 0.05 * S],
            [0.042 * S, 0.22 * S], [0.062 * S, 0.25 * S], [0.048 * S, 0.26 * S], [0, 0.26 * S]
        ], 14);
        const reliefStack = makeMesh('scrubber_relief_stack', reliefStackGeo, matFrame);
        reliefStack.position.set(-0.36 * S, L.deckY + 0.055 * S, -0.22 * S);
        animGroup.add(reliefStack);
        reliefStackGeo.dispose();
    }

    // 9. Back-3/4 Polish: Radiator Cooling Fins & Rear Maintenance Access Hatch
    const finGeo = makeRoundedBox(0.76 * S, 0.028 * S, 0.068 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`scrubber_radiator_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.44 * S + f * 0.095 * S, L.chassisZ - L.chassisD * 0.5 - 0.022 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearHatch = markNamedPart(makeMesh(
        'scrubber_rear_access_hatch',
        makeRecessedPanel(0.68 * S, 0.26 * S, 0.048 * S, 0.03 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' }),
        matMetal
    ));
    rearHatch.position.set(0, L.baseH + 0.20 * S, L.chassisZ - L.chassisD * 0.5 - 0.014 * S);
    animGroup.add(rearHatch);

    const hatchHandle = makeMesh('scrubber_rear_handle', makeRoundedBox(0.16 * S, 0.026 * S, 0.032 * S, 0.007 * S, 1, 2.4), matFrame);
    hatchHandle.position.set(0, L.baseH + 0.20 * S, L.chassisZ - L.chassisD * 0.5 - 0.046 * S);
    animGroup.add(hatchHandle);

    // 10. Standard Left & Right Flanged Pipe Ports (port_a, port_b)
    const portGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.038 * S], [0.102 * S, 0.038 * S],
        [0.102 * S, 0.145 * S], [0.128 * S, 0.145 * S], [0.128 * S, 0.175 * S], [0, 0.175 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`scrubber_pipe_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matMetal));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.chassisW * 0.5 - 0.015 * S), L.portY, L.chassisZ + 0.08 * S);
        animGroup.add(port);
    }
    portGeo.dispose();

    // Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.chassisW * 0.5 + 0.16 * S), L.portY, L.chassisZ + 0.08 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.chassisW * 0.5 + 0.16 * S, L.portY, L.chassisZ + 0.08 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(basePlinth, { name: 'col_scrubber_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(mainChassis, { name: 'col_scrubber_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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