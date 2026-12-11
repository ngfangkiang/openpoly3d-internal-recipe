// Asset: rts_power_generator | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical RTS Power Generator with spinning plasma turbine rotor, containment pylons,
// modular overdrive coils, asymmetric transformer & exhaust stack, and 512px telemetry hatch.

export const meta = {
    id: 'rts_power_generator',
    name: 'RTS Power Generator',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_machinery', 'pipe_ports', 'night_windows'],
    sceneTags: ['rts', 'generator', 'power_plant', 'reactor', 'turbine', 'base_building', 'scifi', 'tactical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alliance_steel', options: ['alliance_steel', 'hazard_ochre', 'vanguard_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasCoolingTower: { type: 'boolean', group: 'structure', default: true },
        hasOverdriveCoils: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alliance Steel Reactor',
            values: { colorway: 'alliance_steel', accentColor: '', bladeCount: 6, hasCoolingTower: true, hasOverdriveCoils: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Relay',
            values: { colorway: 'vanguard_olive', accentColor: '', bladeCount: 4, hasCoolingTower: false, hasOverdriveCoils: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Overdrive Plant',
            values: { colorway: 'hazard_ochre', accentColor: '', bladeCount: 8, hasCoolingTower: true, hasOverdriveCoils: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Core',
            values: { colorway: 'alliance_steel', accentColor: '#00E5FF', bladeCount: 6, hasCoolingTower: true, hasOverdriveCoils: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hazard Coil Array',
            values: { colorway: 'hazard_ochre', accentColor: '#FF9E2C', bladeCount: 8, hasCoolingTower: false, hasOverdriveCoils: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rts_command_center', 'rts_plasma_turret', 'rts_barracks_bunker', 'rts_resource_refinery'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alliance_steel', 'hazard_ochre', 'vanguard_olive'], 'alliance_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasCoolingTower = options.hasCoolingTower !== undefined ? Boolean(options.hasCoolingTower) : true;
    const hasOverdriveCoils = options.hasOverdriveCoils !== undefined ? Boolean(options.hasOverdriveCoils) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasCoolingTower, hasOverdriveCoils, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alliance_steel: { armor: '#4C647D', frame: '#343B44', concrete: '#6A717B', rotor: '#C4D0DC', trim: '#D4A24C', glow: '#00E5FF' },
        hazard_ochre: { armor: '#C98A2E', frame: '#363A42', concrete: '#666B73', rotor: '#B8C4D0', trim: '#E2B44F', glow: '#FF9E2C' },
        vanguard_olive: { armor: '#4B6348', frame: '#32383A', concrete: '#696E6C', rotor: '#B6C2CC', trim: '#C99A49', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.alliance_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const deckH = 0.34 * S;
    const hullH = 1.12 * S;
    const deckBaseY = plinthH - 0.02 * S;
    const hullBaseY = deckBaseY + deckH - 0.02 * S;
    const hullTopY = hullBaseY + hullH;
    const rotorY = hullTopY + 0.44 * S;
    const coreY = rotorY + 0.14 * S;
    const crownY = rotorY + 0.86 * S;

    const L = strictLayout({
        S,
        plinthW: 3.80 * S, plinthH, plinthD: 3.80 * S,
        deckW: 3.16 * S, deckH, deckD: 3.16 * S, deckBaseY,
        hullW: 2.38 * S, hullH, hullD: 2.38 * S, hullBaseY, hullTopY,
        hullTaper: 0.92,
        rotorY, coreY, crownY,
        rRotorSweep: 0.72 * S,
        rCore: 0.24 * S,
        rGlass: 0.36 * S,
        rPylon: 1.06 * S,
        rFlange: 0.17 * S,
        rGauge: 0.13 * S,
        bladeCount,
        hasCoolingTower,
        hasOverdriveCoils
    });

    const matConcrete = makeMat('mat_gen_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_gen_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.36, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_gen_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matRotor = makeMat('mat_gen_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_gen_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_gen_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_gen_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.9, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alliance_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gen_armor) matByName.mat_gen_armor.color.set(p.armor);
        if (matByName.mat_gen_frame) matByName.mat_gen_frame.color.set(p.frame);
        if (matByName.mat_gen_concrete) matByName.mat_gen_concrete.color.set(p.concrete);
        if (matByName.mat_gen_rotor) matByName.mat_gen_rotor.color.set(p.rotor);
        if (matByName.mat_gen_trim) matByName.mat_gen_trim.color.set(p.trim);
        if (matByName.mat_gen_core) {
            matByName.mat_gen_core.color.set(g);
            setDayEmissive(matByName.mat_gen_core, g, 0.45);
            setNightEmissive(matByName.mat_gen_core, g, 1.65);
        }
    });

    // Primary Massing: Concrete Plinth, Stepped Armored Deck & Tapered Reactor Hull
    const plinth = markNamedPart(makeMesh('gen_concrete_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.22 * S, 0.42 * S, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bumper = makeMesh(`gen_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matFrame);
            bumper.position.set(sx * (L.plinthW * 0.5 - 0.26 * S), L.plinthH + 0.08 * S, sz * (L.plinthD * 0.5 - 0.26 * S));
            animGroup.add(bumper);
        }
    }
    bumperGeo.dispose();

    const deck = markNamedPart(makeMesh('gen_armored_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.06 * S, 2, 2.5, 0.94)), matFrame));
    deck.position.set(0, L.deckBaseY + L.deckH * 0.5, 0);
    animGroup.add(deck);

    const hull = markNamedPart(makeMesh('gen_reactor_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.07 * S, 2, 2.5, L.hullTaper)), matArmor));
    hull.position.set(0, L.hullBaseY + L.hullH * 0.5, 0);
    animGroup.add(hull);

    // Upper Turbine Well Collar (Watertight Lathe)
    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.98 * S, 0],
        [1.02 * S, 0.06 * S],
        [0.94 * S, 0.16 * S],
        [0.78 * S, 0.16 * S],
        [0.74 * S, 0.04 * S],
        [0, 0.04 * S]
    ], 24);
    const wellCollar = markNamedPart(makeMesh('gen_turbine_collar', collarGeo, matFrame));
    wellCollar.position.set(0, L.hullTopY - 0.02 * S, 0);
    animGroup.add(wellCollar);
    collarGeo.dispose();

    // Rotary Turbine Assembly (Zeroed Pivot, Radial-Y AO, Centered at Local [0, 0, 0])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.44 * S],
        [0.24 * S, -0.44 * S],
        [0.28 * S, -0.22 * S],
        [0.34 * S, -0.14 * S],
        [0.34 * S, 0.06 * S],
        [0.22 * S, 0.12 * S],
        [0, 0.12 * S]
    ], 18);
    rotorPivot.add(markNamedPart(makeMesh('gen_rotor_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const flywheelGeo = new THREE.TorusGeometry(0.66 * S, 0.044 * S, 10, 28);
    flywheelGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('gen_rotor_flywheel', flywheelGeo, matRotor));
    flywheelGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.11 * S, 0.18 * S, 0.022 * S, 2, 2.5));
    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const blade = makeMesh(`gen_rotor_blade_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * 0.46 * S, -0.02 * S, Math.sin(ang) * 0.46 * S);
        blade.rotation.set(0, -ang, 0);
        blade.rotateX(0.38);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // Glowing Energy Core Pivot (Counter-Rotating Inner Plasma Crystal)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.8 }
    }));

    const coreGeo = makeLatheProfile([
        [0, -0.22 * S],
        [0.14 * S, -0.18 * S],
        [L.rCore, 0],
        [0.16 * S, 0.24 * S],
        [0.08 * S, 0.38 * S],
        [0, 0.42 * S]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('gen_plasma_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    const coreBandGeo = new THREE.TorusGeometry(L.rCore + 0.028 * S, 0.018 * S, 8, 20);
    coreBandGeo.rotateX(Math.PI * 0.5);
    for (const [bi, by] of [[1, -0.06 * S], [2, 0.14 * S]]) {
        const band = makeMesh(`gen_core_band_${bi}`, coreBandGeo, matTrim);
        band.position.set(0, by, 0);
        corePivot.add(band);
    }
    coreBandGeo.dispose();

    // Containment Glass Cylinder (Static, FrontSide, depthWrite: false)
    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rGlass, 0],
        [L.rGlass, 0.64 * S],
        [L.rGlass * 0.88, 0.72 * S],
        [0, 0.72 * S]
    ], 20);
    const containmentGlass = makeMesh('gen_containment_glass', glassGeo, matGlass, false);
    containmentGlass.position.set(0, L.rotorY + 0.06 * S, 0);
    animGroup.add(containmentGlass);
    glassGeo.dispose();

    // 4 Diagonal Armored Containment Pylons & Top Crown Ring (Strict Clearance > rRotorSweep)
    const crownGeo = new THREE.TorusGeometry(0.54 * S, 0.075 * S, 10, 24);
    crownGeo.rotateX(Math.PI * 0.5);
    const crownRing = markNamedPart(makeMesh('gen_containment_crown', crownGeo, matFrame));
    crownRing.position.set(0, L.crownY, 0);
    animGroup.add(crownRing);
    crownGeo.dispose();

    const crownCapGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.50 * S, 0.05 * S], [0.42 * S, 0.10 * S], [0, 0.10 * S]
    ], 18);
    const crownCap = makeMesh('gen_crown_cap', crownCapGeo, matArmor);
    crownCap.position.set(0, L.crownY + 0.02 * S, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 1.05 * S, 0.36 * S, 0.04 * S, 2, 2.5, 0.86));
    const coilSleeveGeo = makeLatheProfile([[0, -0.07 * S], [0.095 * S, -0.07 * S], [0.095 * S, 0.07 * S], [0, 0.07 * S]], 12);
    for (let p = 0; p < 4; p++) {
        const ang = Math.PI * 0.25 + p * Math.PI * 0.5;
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const px = cx * L.rPylon;
        const pz = cz * L.rPylon;

        const pylon = makeMesh(`gen_pylon_${p + 1}`, pylonBaseGeo, matArmor);
        pylon.position.set(px, L.hullTopY + 0.38 * S, pz);
        pylon.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pylon);

        makeStrutBetween(
            `gen_pylon_arm_${p + 1}`,
            [cx * (L.rPylon - 0.04 * S), L.hullTopY + 0.84 * S, cz * (L.rPylon - 0.04 * S)],
            [cx * 0.50 * S, L.crownY, cz * 0.50 * S],
            [0.075 * S, 0.060 * S],
            matFrame,
            { parent: animGroup, embed: 0.04 * S }
        );

        if (L.hasOverdriveCoils) {
            const coilPts = [
                [cx * (L.rPylon + 0.08 * S), L.hullTopY + 0.18 * S, cz * (L.rPylon + 0.08 * S)],
                [cx * (L.rPylon + 0.22 * S), L.hullTopY + 0.62 * S, cz * (L.rPylon + 0.22 * S)],
                [cx * 0.82 * S, L.crownY + 0.18 * S, cz * 0.82 * S],
                [cx * 0.36 * S, L.crownY + 0.12 * S, cz * 0.36 * S]
            ];
            const coilGeo = makeTaperedTube(coilPts, [0.048 * S, 0.056 * S, 0.052 * S, 0.042 * S], 14, 10, { capEnds: true });
            animGroup.add(makeMesh(`gen_overdrive_coil_${p + 1}`, coilGeo, matTrim));
            coilGeo.dispose();

            const sleeve = makeMesh(`gen_coil_clamp_${p + 1}`, coilSleeveGeo, matFrame);
            sleeve.position.set(cx * (L.rPylon + 0.20 * S), L.hullTopY + 0.62 * S, cz * (L.rPylon + 0.20 * S));
            animGroup.add(sleeve);
        }
    }
    pylonBaseGeo.dispose();
    coilSleeveGeo.dispose();

    let roofTopY = L.crownY + 0.12 * S;
    if (L.hasOverdriveCoils) {
        const spireGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.20 * S, 0.10 * S], [0.10 * S, 0.32 * S], [0.05 * S, 0.54 * S], [0, 0.56 * S]
        ], 14);
        const spire = markNamedPart(makeMesh('gen_overdrive_spire', spireGeo, matTrim));
        spire.position.set(0, L.crownY + 0.08 * S, 0);
        animGroup.add(spire);
        spireGeo.dispose();

        const tipOrb = makeMesh('gen_spire_beacon', new THREE.SphereGeometry(0.085 * S, 12, 10), matCore, false);
        tipOrb.position.set(0, L.crownY + 0.64 * S, 0);
        animGroup.add(tipOrb);
        roofTopY = L.crownY + 0.72 * S;
    }

    // Front (+Z) Recessed Control Hatch, 512px Tactical Decal, Entry Grate & Circular Pressure Gauge
    const hatchH = 0.82 * S;
    const hatchD = 0.22 * S;
    const hatchRecess = 0.11 * S;
    const hatchBotY = L.hullBaseY + 0.14 * S;
    const zWallAtHatchBot = L.hullD * 0.5 * (1 - (1 - L.hullTaper) * ((hatchBotY - L.hullBaseY) / L.hullH));
    const hatchCenterZ = zWallAtHatchBot + hatchRecess + 0.015 * S;

    const controlHatch = markNamedPart(makeMesh(
        'gen_control_hatch',
        makeRecessedPanel(0.98 * S, hatchH, hatchD, 0.09 * S, hatchRecess, 0.02 * S),
        matFrame
    ));
    controlHatch.position.set(0, hatchBotY + hatchH * 0.5, hatchCenterZ);
    animGroup.add(controlHatch);

    const matConsoleDecal = makeCanvasDecal('mat_gen_console_ui', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: '#121821', primaryColor: glowHex, accentColor: pal.trim
        });
        ctx2d.fillStyle = '#1B2430';
        ctx2d.fillRect(w * 0.08, h * 0.68, w * 0.84, h * 0.22);
        ctx2d.fillStyle = pal.trim;
        for (let s = 0; s < 6; s++) {
            ctx2d.fillRect(w * (0.10 + s * 0.135), h * 0.72, w * 0.075, h * 0.14);
        }
        ctx2d.fillStyle = '#E8F4FF';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PWR-01', w * 0.5, h * 0.44, w * 0.78);
    }, {
        width: 512, height: 512, roughness: 0.24, metalness: 0.10, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('gen_console_screen', controlHatch, matConsoleDecal, [0.72 * S, 0.56 * S], {
        face: '+z', insideRecess: true, recessDepth: hatchRecess, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const entryStep = makeMesh('gen_front_grate', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.12 * S, 0.52 * S, 0.024 * S, 2, 2.5)), matFrame);
    entryStep.position.set(0, L.plinthH + 0.04 * S, L.deckD * 0.5 + 0.06 * S);
    animGroup.add(entryStep);

    // Front-Right Circular Pressure Dial (Watertight Lathe Cap + Circular Clipped Decal)
    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge + 0.025 * S, 0], [L.rGauge + 0.025 * S, 0.09 * S], [L.rGauge, 0.11 * S], [0, 0.11 * S]
    ], 18);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('gen_pressure_dial_housing', gaugeGeo, matTrim);
    gaugeHousing.position.set(-0.76 * S, L.hullBaseY + 0.72 * S, zWallAtHatchBot + 0.02 * S);
    animGroup.add(gaugeHousing);
    gaugeGeo.dispose();

    const matDial = makeCanvasDecal('mat_gen_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE6F0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE6F0';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MW', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('gen_pressure_dial_face', gaugeHousing, matDial, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear (-Z) Heat-Sink Radiator Fins & Coolant Manifold (Back-3/4 Polish)
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S, 0.075 * S, 0.24 * S, 0.018 * S, 1, 2.5));
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`gen_rear_radiator_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.hullBaseY + 0.22 * S + f * 0.22 * S, -(L.hullD * 0.5 + 0.04 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const manifoldGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.92 * S], [0, 0.92 * S]], 12);
    for (const sgn of [-1, 1]) {
        const mf = makeMesh(`gen_rear_manifold_${sgn > 0 ? 'l' : 'r'}`, manifoldGeo, matTrim);
        mf.position.set(sgn * 0.56 * S, L.hullBaseY + 0.10 * S, -(L.hullD * 0.5 + 0.14 * S));
        animGroup.add(mf);
    }
    manifoldGeo.dispose();

    // Side Power Conduit Flanges (Mapped to port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange + 0.05 * S, 0], [L.rFlange + 0.05 * S, 0.05 * S],
        [L.rFlange, 0.05 * S], [L.rFlange, 0.24 * S], [L.rFlange + 0.04 * S, 0.24 * S],
        [L.rFlange + 0.04 * S, 0.29 * S], [0, 0.29 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`gen_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.hullW * 0.48), L.hullBaseY + 0.44 * S, 0.48 * S);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Hero Asymmetric Sub-Assemblies (Clamped Strictly Inside Plinth Bounds, Outside Rotor Sweep)
    if (L.hasCoolingTower) {
        // Left (+X) Transformer & Dual Capacitor Insulator Bank
        const txX = 1.38 * S;
        const txZ = -0.32 * S;
        const txBox = markNamedPart(makeMesh('gen_transformer_bank', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.86 * S, 1.04 * S, 0.05 * S, 2, 2.5, 0.93)), matArmor));
        txBox.position.set(txX, L.plinthH + 0.41 * S, txZ);
        animGroup.add(txBox);

        const capGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.14 * S, 0.08 * S], [0.09 * S, 0.12 * S],
            [0.14 * S, 0.18 * S], [0.09 * S, 0.24 * S], [0.14 * S, 0.30 * S],
            [0.09 * S, 0.36 * S], [0.11 * S, 0.44 * S], [0, 0.44 * S]
        ], 14);
        for (const [ci, dz] of [[1, -0.24 * S], [2, 0.24 * S]]) {
            const cap = makeMesh(`gen_capacitor_coil_${ci}`, capGeo, matTrim);
            cap.position.set(txX, L.plinthH + 0.82 * S, txZ + dz);
            animGroup.add(cap);

            const busGeo = makeTaperedTube([
                [txX, L.plinthH + 1.24 * S, txZ + dz],
                [txX - 0.18 * S, L.plinthH + 1.38 * S, txZ + dz],
                [L.hullW * 0.45, L.hullBaseY + 0.86 * S, txZ + dz]
            ], 0.036 * S, 10, 8, { capEnds: true });
            animGroup.add(makeMesh(`gen_power_busbar_${ci}`, busGeo, matFrame));
            busGeo.dispose();
        }
        capGeo.dispose();

        // Right (-X) Cooling Exhaust Stack & Status Beacon Mast
        const exX = -1.38 * S;
        const exZ = -0.44 * S;
        const exhaustBase = markNamedPart(makeMesh('gen_exhaust_stack', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 1.48 * S, 0.62 * S, 0.05 * S, 2, 2.5, 0.88)), matFrame));
        exhaustBase.position.set(exX, L.plinthH + 0.72 * S, exZ);
        animGroup.add(exhaustBase);

        const exhaustHood = makeMesh('gen_exhaust_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.24 * S, 0.72 * S, 0.04 * S, 2, 2.5)), matArmor);
        exhaustHood.position.set(exX, L.plinthH + 1.52 * S, exZ);
        animGroup.add(exhaustHood);

        makeStrutBetween(
            'gen_exhaust_duct',
            [exX + 0.22 * S, L.plinthH + 0.94 * S, exZ],
            [-L.hullW * 0.45, L.hullBaseY + 0.68 * S, exZ],
            0.12 * S,
            matFrame,
            { parent: animGroup, embed: 0.04 * S }
        );

        const mastPos = [exX - 0.12 * S, L.plinthH + 1.62 * S, exZ - 0.16 * S];
        makeStrutBetween('gen_beacon_mast', mastPos, [mastPos[0], mastPos[1] + 0.46 * S, mastPos[2]], 0.026 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
        const beaconOrb = makeMesh('gen_status_beacon', new THREE.SphereGeometry(0.072 * S, 10, 8), matCore, false);
        beaconOrb.position.set(mastPos[0], mastPos[1] + 0.50 * S, mastPos[2]);
        animGroup.add(beaconOrb);
    }

    // Standard Sockets (Building Baseline Lock + Rotary Conduit Ports)
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [-(L.hullW * 0.48 + 0.29 * S), L.hullBaseY + 0.44 * S, 0.48 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.hullW * 0.48 + 0.29 * S, L.hullBaseY + 0.44 * S, 0.48 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    // Analytical Colliders
    addAutoCollider(animGroup, { name: 'col_gen_structure', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rotorPivot, { name: 'col_gen_rotor', type: 'capsule', axis: 'y', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}