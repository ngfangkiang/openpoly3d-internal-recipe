// Asset: forcefield_pylon | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Massing: Stepped armored anchor plinth -> glass plasma containment core -> rotating field emitter rings & crown

export const meta = {
    id: 'forcefield_pylon',
    name: 'Forcefield Pylon',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'energy_emitter', 'pipe_ports'],
    sceneTags: ['scifi', 'space', 'forcefield', 'pylon', 'shield', 'energy', 'generator', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'vanguard_slate', 'solar_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasShieldCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Shield Pylon', values: { colorway: 'orbital_white', accentColor: '', finCount: 4, hasShieldCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Fin Relay', values: { colorway: 'vanguard_slate', accentColor: '', finCount: 3, hasShieldCrown: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 6-Fin Bastion', values: { colorway: 'solar_brass', accentColor: '', finCount: 6, hasShieldCrown: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Overdrive Field', values: { colorway: 'orbital_white', accentColor: '#00E5FF', finCount: 4, hasShieldCrown: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: '5-Fin Low-Profile Emitter', values: { colorway: 'vanguard_slate', accentColor: '#FF3B6B', finCount: 5, hasShieldCrown: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['plasma_power_conduit', 'orbital_radar_relay', 'cryo_containment_pod', 'hover_cargo_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeFaceted, makeShockwaveRingGeo, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'vanguard_slate', 'solar_brass'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 3, 6, 4);
    const hasShieldCrown = options.hasShieldCrown !== undefined ? Boolean(options.hasShieldCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, hasShieldCrown, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { armor: '#DCE4EC', trim: '#3A414A', metal: '#B8C4D0', base: '#252932', glow: '#00E5FF' },
        vanguard_slate: { armor: '#4E5868', trim: '#2A303A', metal: '#C6CFD8', base: '#1E222A', glow: '#FF9E2C' },
        solar_brass: { armor: '#C8A878', trim: '#383E48', metal: '#D4A24C', base: '#242830', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        finCount,
        rPad: 0.64 * S,
        padH: 0.14 * S,
        rPlinthBot: 0.54 * S,
        rPlinthTop: 0.42 * S,
        plinthH: 0.44 * S,
        collarBotY: 0.58 * S,
        coreBotY: 0.66 * S,
        coreTopY: 1.72 * S,
        coreMidY: 1.19 * S,
        rGlass: 0.23 * S,
        rCoreCrystal: 0.115 * S,
        rCollar: 0.36 * S,
        collarTopY: 1.74 * S,
        rotorY: 1.38 * S,
        rRotorInner: 0.39 * S,
        rRotorOuter: 0.48 * S,
        capTopY: 2.02 * S,
        upperRingY: 2.12 * S,
        rUpperRing: 0.31 * S,
        crownTopY: 2.42 * S,
        portY: 0.36 * S,
        portX: 0.58 * S
    });

    const matBasePad = makeMat('mat_pylon_base_pad', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_pylon_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.32,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_pylon_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.46, hdrMetalness: 0.78,
        weathering: roleProfile.weatheringPreset
    });
    const matMetal = makeMat('mat_pylon_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMetalRotary = makeMat('mat_pylon_metal_rotary', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_pylon_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matEnergy = makeMat('mat_pylon_energy', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matFieldHalo = makeMat('mat_pylon_field_halo', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        transparent: true, opacity: nightMode ? 0.62 : 0.38, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    registerMaterialEffect(matEnergy, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.25] });

    const matConsoleScreen = makeCanvasDecal('mat_pylon_console_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FIELD ACTIVE', w * 0.5, 58, w - 44);
        for (let b = 0; b < 5; b++) {
            const barH = 32 + b * 14;
            ctx2d.fillStyle = b < 4 ? glowHex : '#FF9E2C';
            ctx2d.fillRect(36 + b * 38, h - 38 - barH, 24, barH);
        }
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matTopDial = makeCanvasDecal('mat_pylon_top_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222C';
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
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pylon_base_pad) matByName.mat_pylon_base_pad.color.set(p.base);
        if (matByName.mat_pylon_armor) matByName.mat_pylon_armor.color.set(p.armor);
        if (matByName.mat_pylon_trim) matByName.mat_pylon_trim.color.set(p.trim);
        if (matByName.mat_pylon_metal) matByName.mat_pylon_metal.color.set(p.metal);
        if (matByName.mat_pylon_metal_rotary) matByName.mat_pylon_metal_rotary.color.set(p.metal);
        if (matByName.mat_pylon_energy) {
            matByName.mat_pylon_energy.color.set(g);
            setDayEmissive(matByName.mat_pylon_energy, g, 0.38);
            setNightEmissive(matByName.mat_pylon_energy, g, 1.65);
        }
        if (matByName.mat_pylon_field_halo) {
            matByName.mat_pylon_field_halo.color.set(g);
            matByName.mat_pylon_field_halo.opacity = applied.nightMode ? 0.62 : 0.38;
            setDayEmissive(matByName.mat_pylon_field_halo, g, 0.35);
            setNightEmissive(matByName.mat_pylon_field_halo, g, 1.45);
        }
        if (matByName.mat_pylon_console_screen) {
            setDayEmissive(matByName.mat_pylon_console_screen, g, 0.32);
            setNightEmissive(matByName.mat_pylon_console_screen, g, 1.35);
        }
        if (matByName.mat_pylon_top_dial) {
            setDayEmissive(matByName.mat_pylon_top_dial, g, 0.28);
            setNightEmissive(matByName.mat_pylon_top_dial, g, 1.30);
        }
    });

    // 1. Stepped Foundation Pad & Armored Anchor Plinth
    const segOct = lodSeg(16, 12);
    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rPad, 0],
        [L.rPad, L.padH * 0.72],
        [L.rPad * 0.92, L.padH],
        [0, L.padH]
    ], segOct);
    const basePad = markNamedPart(makeMesh('pylon_base_pad', padGeo, matBasePad));
    animGroup.add(basePad);

    const plinthGeo = makeLatheProfile([
        [0, L.padH - 0.015 * S],
        [L.rPlinthBot, L.padH - 0.015 * S],
        [L.rPlinthBot, L.padH + 0.12 * S],
        [L.rPlinthTop, L.collarBotY],
        [0, L.collarBotY]
    ], segOct);
    const plinthMesh = markNamedPart(makeMesh('pylon_plinth_core', bakeConvexEdgeHighlight(plinthGeo), matArmor));
    animGroup.add(plinthMesh);

    const collarBotGeo = makeLatheProfile([
        [0, L.collarBotY - 0.02 * S],
        [L.rCollar, L.collarBotY - 0.02 * S],
        [L.rCollar, L.coreBotY],
        [L.rGlass + 0.06 * S, L.coreBotY + 0.03 * S],
        [0, L.coreBotY + 0.03 * S]
    ], segOct);
    const collarBot = markNamedPart(makeMesh('pylon_collar_bot', collarBotGeo, matTrim));
    animGroup.add(collarBot);

    const collarTopGeo = makeLatheProfile([
        [0, L.coreTopY - 0.02 * S],
        [L.rGlass + 0.06 * S, L.coreTopY - 0.02 * S],
        [L.rCollar, L.collarTopY + 0.02 * S],
        [L.rCollar, L.collarTopY + 0.11 * S],
        [0, L.collarTopY + 0.11 * S]
    ], segOct);
    const collarTop = markNamedPart(makeMesh('pylon_collar_top', collarTopGeo, matTrim));
    animGroup.add(collarTop);

    // 2. Front (+Z) Recessed Telemetry Console & Rear (-Z) Capacitor Pack (Asymmetric Hero Detail)
    const consoleHousing = markNamedPart(makeMesh(
        'pylon_console_housing',
        makeRecessedPanel(0.32 * S, 0.28 * S, 0.14 * S, 0.032 * S, 0.028 * S, 0.010 * S, { upAxis: '+z' }),
        matTrim
    ));
    consoleHousing.position.set(0, L.padH + 0.22 * S, L.rPlinthTop + 0.06 * S);
    animGroup.add(consoleHousing);

    mountSurfaceDecal('pylon_console_decal', consoleHousing, matConsoleScreen, [0.23 * S, 0.19 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const consoleLed = makeMesh('pylon_console_led', makeRoundedBox(0.06 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5), matEnergy, false);
    consoleLed.position.set(0.09 * S, L.padH + 0.37 * S, L.rPlinthTop + 0.105 * S);
    animGroup.add(consoleLed);

    const rearCap = markNamedPart(makeMesh(
        'pylon_rear_capacitor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.38 * S, 0.22 * S, 0.032 * S, 2, 2.5)),
        matTrim
    ));
    rearCap.position.set(0, L.padH + 0.21 * S, -(L.rPlinthTop + 0.08 * S));
    animGroup.add(rearCap);

    const heatFinGeo = makeRoundedBox(0.28 * S, 0.024 * S, 0.065 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`pylon_rear_heatfin_${f + 1}`, heatFinGeo, matMetal);
        fin.position.set(0, L.padH + 0.11 * S + f * 0.095 * S, -(L.rPlinthTop + 0.195 * S));
        animGroup.add(fin);
    }
    heatFinGeo.dispose();

    const rearConduit = makeStrutBetween(
        'pylon_rear_conduit',
        [0.11 * S, L.padH + 0.36 * S, -(L.rPlinthTop + 0.06 * S)],
        [0.09 * S, L.collarBotY + 0.02 * S, -(L.rCollar - 0.05 * S)],
        0.028 * S, matMetal, { embed: 0.02 * S, parent: animGroup }
    );
    markNamedPart(rearConduit);

    // 3. Side (±X) Flanged Power Intake Ports (Sockets: port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.035 * S],
        [0.095 * S, 0.035 * S],
        [0.095 * S, 0.14 * S],
        [0.115 * S, 0.14 * S],
        [0.115 * S, 0.175 * S],
        [0, 0.175 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`pylon_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPlinthTop - 0.015 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 4. Radial Buttress Clamps, Anchor Bolts & Swept Armored Emitter Ribs (finCount)
    const ribPts = [
        [0.0, 0.0],
        [0.13 * S, 0.04 * S],
        [0.16 * S, 0.34 * S],
        [0.12 * S, 0.96 * S],
        [0.07 * S, 1.18 * S],
        [0.0, 1.14 * S]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.068 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    const clampGeo = makeRoundedBox(0.16 * S, 0.13 * S, 0.15 * S, 0.02 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.052 * S, 0.034 * S, 0.052 * S, 0.008 * S, 1, 2.5);
    const tipCapGeo = makeRoundedBox(0.08 * S, 0.055 * S, 0.085 * S, 0.012 * S, 1, 2.5);

    const startAng = Math.PI / finCount;
    for (let i = 0; i < finCount; i++) {
        const ang = startAng + (i * Math.PI * 2) / finCount;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);

        const clampFoot = makeMesh(`pylon_foot_clamp_${i + 1}`, clampGeo, matTrim);
        clampFoot.position.set(cosA * (L.rPad - 0.09 * S), L.padH + 0.05 * S, sinA * (L.rPad - 0.09 * S));
        clampFoot.rotation.y = -ang;
        animGroup.add(clampFoot);

        const anchorBolt = makeMesh(`pylon_anchor_bolt_${i + 1}`, boltGeo, matMetal);
        anchorBolt.position.set(cosA * (L.rPad - 0.05 * S), L.padH + 0.122 * S, sinA * (L.rPad - 0.05 * S));
        anchorBolt.rotation.y = -ang;
        animGroup.add(anchorBolt);

        makeStrutBetween(
            `pylon_buttress_strut_${i + 1}`,
            [cosA * (L.rPad - 0.11 * S), L.padH + 0.09 * S, sinA * (L.rPad - 0.11 * S)],
            [cosA * (L.rCollar - 0.03 * S), L.collarBotY + 0.02 * S, sinA * (L.rCollar - 0.03 * S)],
            [0.034 * S, 0.026 * S], matMetal, { embed: 0.022 * S, parent: animGroup }
        );

        const rib = makeMesh(`pylon_emitter_rib_${i + 1}`, ribGeo, matArmor);
        rib.position.set(cosA * (L.rGlass + 0.02 * S), L.coreBotY - 0.02 * S, sinA * (L.rGlass + 0.02 * S));
        rib.rotation.y = -ang;
        animGroup.add(rib);

        const tipCap = makeMesh(`pylon_rib_cap_${i + 1}`, tipCapGeo, matTrim);
        tipCap.position.set(cosA * (L.rGlass + 0.08 * S), L.collarTopY + 0.07 * S, sinA * (L.rGlass + 0.08 * S));
        tipCap.rotation.y = -ang;
        animGroup.add(tipCap);
    }
    ribGeo.dispose();
    clampGeo.dispose();
    boltGeo.dispose();
    tipCapGeo.dispose();

    // 5. Glass Containment Column & Standard `core_pivot` Energy Crystal
    const glassGeo = makeLatheProfile([
        [0, L.coreBotY],
        [L.rGlass, L.coreBotY],
        [L.rGlass, L.coreTopY],
        [0, L.coreTopY]
    ], lodSeg(18, 12));
    const glassCol = markNamedPart(makeMesh('pylon_core_glass', glassGeo, matGlass, false));
    animGroup.add(glassCol);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreMidY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.8 }
    }));

    const crystalProfile = makeLatheProfile([
        [0, -0.42 * S],
        [L.rCoreCrystal * 0.68, -0.22 * S],
        [L.rCoreCrystal, 0],
        [L.rCoreCrystal * 0.68, 0.22 * S],
        [0, 0.42 * S]
    ], 6);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(crystalProfile));
    const coreCrystal = markNamedPart(makeMesh('pylon_core_crystal', crystalGeo, matEnergy, false));
    corePivot.add(coreCrystal);

    const coreRingGeo = new THREE.TorusGeometry(L.rCoreCrystal * 1.42, 0.015 * S, 6, 14);
    coreRingGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const cr = makeMesh(`pylon_core_ring_${sgn > 0 ? 'top' : 'bot'}`, coreRingGeo, matEnergy, false);
        cr.position.y = sgn * 0.24 * S;
        corePivot.add(cr);
    }
    coreRingGeo.dispose();

    // 6. Primary Spinning Field Emitter Ring (`rotor_pivot`, aoAxis: 'radial_y')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorRingGeo = new THREE.TorusGeometry(L.rRotorOuter, 0.038 * S, 8, lodSeg(24, 16));
    rotorRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('pylon_rotor_ring', rotorRingGeo, matMetalRotary)));
    rotorRingGeo.dispose();

    const podGeo = makeRoundedBox(0.11 * S, 0.088 * S, 0.11 * S, 0.018 * S, 2, 2.5);
    const podLensGeo = makeRoundedBox(0.052 * S, 0.042 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) * 0.5;
        const cx = Math.cos(a);
        const cz = Math.sin(a);
        const pod = makeMesh(`pylon_rotor_pod_${k + 1}`, podGeo, matMetalRotary);
        pod.position.set(cx * L.rRotorOuter, 0, cz * L.rRotorOuter);
        pod.rotation.y = -a;
        rotorPivot.add(pod);

        const lens = makeMesh(`pylon_rotor_lens_${k + 1}`, podLensGeo, matEnergy, false);
        lens.position.set(cx * (L.rRotorOuter + 0.052 * S), 0, cz * (L.rRotorOuter + 0.052 * S));
        lens.rotation.y = -a + Math.PI * 0.5;
        rotorPivot.add(lens);
    }
    podGeo.dispose();
    podLensGeo.dispose();

    // 7. Upper Emitter Cap & Optional Shield Crown (`hasShieldCrown` structure knob)
    const capGeo = makeLatheProfile([
        [0, L.collarTopY + 0.09 * S],
        [L.rCollar * 0.96, L.collarTopY + 0.09 * S],
        [L.rCollar * 0.86, L.capTopY - 0.04 * S],
        [L.rCollar * 0.70, L.capTopY],
        [0, L.capTopY]
    ], segOct);
    const capMesh = markNamedPart(makeMesh('pylon_cap_dome', bakeConvexEdgeHighlight(capGeo), matArmor));
    animGroup.add(capMesh);

    mountSurfaceDecal('pylon_top_aperture_decal', capMesh, matTopDial, [L.rCollar * 1.16, L.rCollar * 1.16], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    if (hasShieldCrown) {
        const spireGeo = makeLatheProfile([
            [0, L.capTopY - 0.02 * S],
            [0.14 * S, L.capTopY - 0.02 * S],
            [0.09 * S, L.crownTopY - 0.08 * S],
            [0.045 * S, L.crownTopY],
            [0, L.crownTopY]
        ], lodSeg(12, 8));
        const spireMesh = markNamedPart(makeMesh('pylon_crown_spire', spireGeo, matTrim));
        animGroup.add(spireMesh);

        const upperPivot = markNamedPart(mountPivotAtLocal('ring_upper_pivot', animGroup, [0, L.upperRingY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -32, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const upperRingGeo = new THREE.TorusGeometry(L.rUpperRing, 0.026 * S, 8, lodSeg(20, 14));
        upperRingGeo.rotateX(Math.PI * 0.5);
        upperPivot.add(markNamedPart(makeMesh('pylon_upper_ring', upperRingGeo, matMetalRotary)));
        upperRingGeo.dispose();

        const prongGeo = makeRoundedBox(0.055 * S, 0.16 * S, 0.055 * S, 0.012 * S, 1, 2.5);
        for (let p = 0; p < 3; p++) {
            const pa = (p * Math.PI * 2) / 3;
            const prong = makeMesh(`pylon_crown_prong_${p + 1}`, prongGeo, matMetalRotary);
            prong.position.set(Math.cos(pa) * L.rUpperRing, 0.055 * S, Math.sin(pa) * L.rUpperRing);
            prong.rotation.y = -pa;
            upperPivot.add(prong);
        }
        prongGeo.dispose();

        const haloGeo = makeShockwaveRingGeo(0.18 * S, 0.27 * S, 0.03 * S, { radialSeg: 20, ringSeg: 2, waveCount: 6, waveAmp: 0.008 * S });
        const haloMesh = markNamedPart(makeMesh('pylon_field_halo', haloGeo, matFieldHalo, false));
        haloMesh.position.set(0, L.crownTopY + 0.06 * S, 0);
        haloMesh.userData.allowFloat = true;
        animGroup.add(haloMesh);
    } else {
        const beaconGeo = new THREE.SphereGeometry(0.085 * S, 12, 8);
        const beaconMesh = markNamedPart(makeMesh('pylon_apex_beacon', beaconGeo, matEnergy, false));
        beaconMesh.position.set(0, L.capTopY + 0.045 * S, 0);
        animGroup.add(beaconMesh);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_emitter', animGroup, [0, hasShieldCrown ? L.crownTopY : L.capTopY + 0.09 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });

    addAutoCollider([basePad, plinthMesh, consoleHousing, rearCap], { name: 'col_pylon_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([glassCol, collarTop, capMesh], { name: 'col_pylon_tower', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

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