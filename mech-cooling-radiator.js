// Asset: mech_cooling_radiator | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Heavy mech hangar thermal radiator with pitched axial fan, fin stack, and optional surge tank.

export const meta = {
    id: 'mech_cooling_radiator',
    name: 'Mech Cooling Radiator',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.25,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'pipe_ports', 'thermal_radiator'],
    sceneTags: ['mech', 'radiator', 'cooling', 'industrial', 'machinery', 'hangar', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'hangar_steel',
            options: ['hangar_steel', 'hazard_amber', 'cryo_cobalt']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 7, min: 5, max: 11, step: 2 },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasExpansionTank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hangar Steel Radiator',
            values: { colorway: 'hangar_steel', accentColor: '', finCount: 7, bladeCount: 6, hasExpansionTank: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cryo Core',
            values: { colorway: 'cryo_cobalt', accentColor: '', finCount: 5, bladeCount: 4, hasExpansionTank: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Titan Cooler',
            values: { colorway: 'hazard_amber', accentColor: '', finCount: 11, bladeCount: 8, hasExpansionTank: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Overclock Mode',
            values: { colorway: 'hangar_steel', accentColor: '#00E5FF', finCount: 9, bladeCount: 6, hasExpansionTank: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped Hazard Unit',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', finCount: 9, bladeCount: 5, hasExpansionTank: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mech_hydraulic_gantry', 'mech_coolant_manifold', 'mech_reactor_capacitor', 'mech_diagnostic_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hangar_steel', 'hazard_amber', 'cryo_cobalt'], 'hangar_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 5, 11, 7);
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasExpansionTank = options.hasExpansionTank !== undefined ? Boolean(options.hasExpansionTank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, bladeCount, hasExpansionTank, nightMode, scale: S });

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
        hangar_steel: {
            housing: '#4A5462',
            dark: '#2A303A',
            fin: '#BCC6D2',
            rotor: '#D4A24C',
            base: '#23272F',
            glow: '#00E5FF'
        },
        hazard_amber: {
            housing: '#C87D28',
            dark: '#2D323B',
            fin: '#C4CCD4',
            rotor: '#3A414A',
            base: '#22262D',
            glow: '#FF9E2C'
        },
        cryo_cobalt: {
            housing: '#2F5E96',
            dark: '#232B38',
            fin: '#D2DCE6',
            rotor: '#88C4E8',
            base: '#1F242D',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hangar_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.16 * S;
    const dripH = 0.05 * S;
    const botHeaderH = 0.22 * S;
    const coreH = 0.96 * S;
    const topHeaderH = 0.20 * S;
    const botHeaderY = baseH + dripH + botHeaderH * 0.5 - 0.015 * S;
    const coreBotY = baseH + dripH + botHeaderH - 0.03 * S;
    const coreCenterY = coreBotY + coreH * 0.5;
    const topHeaderY = coreBotY + coreH + topHeaderH * 0.5 - 0.02 * S;
    const topHeaderTopY = topHeaderY + topHeaderH * 0.5;

    const L = strictLayout({
        S,
        finCount,
        bladeCount,
        hasExpansionTank,
        baseW: 1.54 * S,
        baseH,
        baseD: 0.92 * S,
        dripW: 1.40 * S,
        dripH,
        dripD: 0.78 * S,
        coreW: 1.14 * S,
        coreH,
        coreD: 0.44 * S,
        coreZ: -0.04 * S,
        coreBotY,
        coreCenterY,
        botHeaderW: 1.26 * S,
        botHeaderH,
        botHeaderD: 0.54 * S,
        botHeaderY,
        topHeaderW: 1.24 * S,
        topHeaderH,
        topHeaderD: 0.52 * S,
        topHeaderY,
        topHeaderTopY,
        cheekW: 0.13 * S,
        cheekH: coreH + 0.08 * S,
        cheekD: 0.50 * S,
        cheekX: 0.61 * S,
        rShroudIn: 0.37 * S,
        rShroudOut: 0.43 * S,
        rFan: 0.345 * S,
        rHub: 0.095 * S,
        fanZ: -0.04 * S + 0.22 * S + 0.075 * S,
        rTank: 0.145 * S,
        tankH: 0.72 * S,
        tankX: -0.82 * S,
        tankY: coreBotY + 0.42 * S,
        rValve: 0.125 * S,
        rGauge: 0.085 * S,
        portX: 0.80 * S,
        portY: botHeaderY + 0.02 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_rad_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matHousing = makeMat('mat_rad_housing', 'primary_surface', {
        color: pal.housing,
        roughness: 0.42,
        metalness: 0.36,
        hdrMetalness: 0.66,
        microKind: 'panel_lines'
    });
    const matDark = makeMat('mat_rad_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.56,
        metalness: 0.42,
        hdrMetalness: 0.74,
        microKind: 'metal'
    });
    const matFin = makeMat('mat_rad_fin', 'metal_hardware', {
        color: pal.fin,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_rad_rotor', 'metal_hardware', {
        color: pal.rotor,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matValve = makeMat('mat_rad_valve', 'metal_hardware', {
        color: pal.rotor,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_rad_glass', 'glass_clear', {
        color: '#9EE4FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matGlow = makeMat('mat_rad_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_rad_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h);
            ctx2d.lineTo(i * 44 + 22, h);
            ctx2d.lineTo(i * 44 + 44, h - 28);
            ctx2d.lineTo(i * 44 + 22, h - 28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(8, 8, w - 16, h - 42);
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('COOLANT RADIATOR // MK-IV', w * 0.5, 46, w - 36);
    }, { width: 512, height: 128, roughness: 0.48, metalness: 0.12 });

    const matTelemetry = makeCanvasDecal('mat_rad_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('CORE: 64.2 C', 24, 52, w - 48);
        ctx2d.fillStyle = '#B8D8F0';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('FLOW: 420 L/M', 24, 92, w - 48);
        const bars = [0.55, 0.72, 0.64, 0.86, 0.78, 0.92, 0.68];
        for (let i = 0; i < bars.length; i++) {
            const bh = bars[i] * 86;
            ctx2d.fillStyle = i === 5 ? '#FF9E2C' : glowHex;
            ctx2d.fillRect(26 + i * 32, h - 24 - bh, 22, bh);
        }
    }, {
        width: 256,
        height: 224,
        transparent: false,
        roughness: 0.18,
        metalness: 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.30,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_rad_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.28, cy - h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF4FA';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + h * 0.28, w * 0.5);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.20,
        metalness: 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.10,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hangar_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rad_housing) matByName.mat_rad_housing.color.set(p.housing);
        if (matByName.mat_rad_dark) matByName.mat_rad_dark.color.set(p.dark);
        if (matByName.mat_rad_fin) matByName.mat_rad_fin.color.set(p.fin);
        if (matByName.mat_rad_rotor) matByName.mat_rad_rotor.color.set(p.rotor);
        if (matByName.mat_rad_valve) matByName.mat_rad_valve.color.set(p.rotor);
        if (matByName.mat_rad_base) matByName.mat_rad_base.color.set(p.base);
        if (matByName.mat_rad_glow) {
            matByName.mat_rad_glow.color.set(g);
            setDayEmissive(matByName.mat_rad_glow, g, 0.32);
            setNightEmissive(matByName.mat_rad_glow, g, 1.55);
        }
    });

    // 1. Anchored Skid Base & Drip Pan
    const baseSlab = markNamedPart(makeMesh('rad_skid_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, L.smooth), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const dripPan = markNamedPart(makeMesh('rad_drip_pan', makeRoundedBox(L.dripW, L.dripH, L.dripD, 0.016 * S, 2, L.smooth), matDark));
    dripPan.position.set(0, L.baseH + L.dripH * 0.5 - 0.01 * S, L.coreZ);
    animGroup.add(dripPan);

    const padGeo = makeRoundedBox(0.20 * S, 0.05 * S, 0.20 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.055 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const footPad = makeMesh(`rad_foot_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matDark);
            footPad.position.set(sx * (L.baseW * 0.41), L.baseH + 0.015 * S, sz * (L.baseD * 0.37));
            const anchorBolt = makeMesh(`rad_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matFin);
            anchorBolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.048 * S, sz * (L.baseD * 0.37));
            animGroup.add(footPad, anchorBolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Radiator Core, Armored Headers & Side Cheeks
    const coreBlock = markNamedPart(makeMesh('rad_thermal_core', makeRoundedBox(L.coreW, L.coreH, L.coreD, 0.024 * S, 2, L.smooth), matDark));
    coreBlock.position.set(0, L.coreCenterY, L.coreZ);
    animGroup.add(coreBlock);

    const botHeader = markNamedPart(makeMesh('rad_lower_header', bakeConvexEdgeHighlight(makeRoundedBox(L.botHeaderW, L.botHeaderH, L.botHeaderD, 0.032 * S, 2, L.smooth)), matHousing));
    botHeader.position.set(0, L.botHeaderY, L.coreZ);
    animGroup.add(botHeader);

    const topHeader = markNamedPart(makeMesh('rad_upper_header', bakeConvexEdgeHighlight(makeRoundedBox(L.topHeaderW, L.topHeaderH, L.topHeaderD, 0.032 * S, 2, L.smooth)), matHousing));
    topHeader.position.set(0, L.topHeaderY, L.coreZ);
    animGroup.add(topHeader);

    mountSurfaceDecal('rad_hazard_stencil', botHeader, matStencil, [0.76 * S, 0.16 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, L.cheekH, L.cheekD, 0.022 * S, 2, L.smooth));
    const gussetGeo = makeRoundedBox(0.16 * S, 0.12 * S, 0.56 * S, 0.016 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`rad_armor_cheek_${tag}`, cheekGeo, matHousing));
        cheek.position.set(sgn * L.cheekX, L.coreCenterY, L.coreZ);
        animGroup.add(cheek);

        const gussetTop = makeMesh(`rad_gusset_top_${tag}`, gussetGeo, matDark);
        gussetTop.position.set(sgn * (L.cheekX + 0.01 * S), L.coreBotY + L.coreH - 0.05 * S, L.coreZ);
        const gussetBot = makeMesh(`rad_gusset_bot_${tag}`, gussetGeo, matDark);
        gussetBot.position.set(sgn * (L.cheekX + 0.01 * S), L.coreBotY + 0.05 * S, L.coreZ);
        animGroup.add(gussetTop, gussetBot);
    }
    cheekGeo.dispose();
    gussetGeo.dispose();

    // 3. Front Circular Fan Shroud, Spinning Axial Rotor & Protective Spider Guard
    const shroudGeo = makeLatheProfile([
        [L.rShroudIn, -0.025 * S],
        [L.rShroudOut, -0.025 * S],
        [L.rShroudOut + 0.035 * S, 0.02 * S],
        [L.rShroudOut, 0.135 * S],
        [L.rShroudIn + 0.018 * S, 0.155 * S],
        [L.rShroudIn, 0.125 * S],
        [L.rShroudIn, -0.025 * S]
    ], 24);
    shroudGeo.rotateX(Math.PI * 0.5);
    const shroudMesh = markNamedPart(makeMesh('rad_fan_shroud', bakeConvexEdgeHighlight(shroudGeo), matHousing));
    shroudMesh.position.set(0, L.coreCenterY, L.coreZ + L.coreD * 0.5);
    animGroup.add(shroudMesh);

    const shroudTrimGeo = makeLatheProfile([
        [L.rShroudIn + 0.008 * S, 0.138 * S],
        [L.rShroudOut + 0.01 * S, 0.138 * S],
        [L.rShroudOut + 0.01 * S, 0.158 * S],
        [L.rShroudIn + 0.008 * S, 0.158 * S],
        [L.rShroudIn + 0.008 * S, 0.138 * S]
    ], 24);
    shroudTrimGeo.rotateX(Math.PI * 0.5);
    const shroudTrim = makeMesh('rad_shroud_ring', shroudTrimGeo, matFin);
    shroudTrim.position.set(0, L.coreCenterY, L.coreZ + L.coreD * 0.5);
    animGroup.add(shroudTrim);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.coreCenterY, L.fanZ], {
        role: 'cooling_fan',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.07 * S],
        [L.rHub, -0.07 * S],
        [L.rHub, 0.03 * S],
        [L.rHub * 0.78, 0.065 * S],
        [0, 0.072 * S]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('rad_fan_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladePts = [
        [L.rHub * 0.72, -0.045 * S],
        [L.rFan * 0.58, -0.072 * S],
        [L.rFan, -0.056 * S],
        [L.rFan, 0.064 * S],
        [L.rFan * 0.52, 0.068 * S],
        [L.rHub * 0.72, 0.042 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < L.bladeCount; i++) {
        const ang = (i / L.bladeCount) * Math.PI * 2;
        const blade = makeMesh(`rad_fan_blade_${i + 1}`, bladeGeo, matRotor);
        blade.rotation.order = 'ZXY';
        blade.rotation.x = 0.42;
        blade.rotation.z = ang;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const guardZ = L.coreZ + L.coreD * 0.5 + 0.145 * S;
    const guardRingGeo = new THREE.TorusGeometry(L.rShroudIn * 0.68, 0.010 * S, 8, 20);
    const guardRing = makeMesh('rad_guard_ring', guardRingGeo, matDark);
    guardRing.position.set(0, L.coreCenterY, guardZ);
    animGroup.add(guardRing);
    guardRingGeo.dispose();

    for (let g = 0; g < 4; g++) {
        const a = g * Math.PI * 0.5 + Math.PI * 0.25;
        const pA = [Math.cos(a) * L.rHub * 0.5, L.coreCenterY + Math.sin(a) * L.rHub * 0.5, guardZ];
        const pB = [Math.cos(a) * (L.rShroudIn + 0.02 * S), L.coreCenterY + Math.sin(a) * (L.rShroudIn + 0.02 * S), guardZ];
        makeStrutBetween(`rad_guard_strut_${g + 1}`, pA, pB, 0.011 * S, matDark, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
    }
    const guardCenterCap = makeMesh('rad_guard_center', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.048 * S, 0.024 * S], [0, 0.028 * S]], 12), matFin);
    guardCenterCap.rotation.x = Math.PI * 0.5;
    guardCenterCap.position.set(0, L.coreCenterY, guardZ - 0.012 * S);
    animGroup.add(guardCenterCap);

    // 4. Stacked Rear Heat-Sink Fins & Localized Thermal Glow Core (Back-3/4 Polish)
    const finSpanH = L.coreH - 0.14 * S;
    const finStep = L.finCount > 1 ? finSpanH / (L.finCount - 1) : 0;
    const rearFinGeo = makeRoundedBox(L.coreW - 0.10 * S, 0.026 * S, 0.10 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < L.finCount; f++) {
        const fy = L.coreBotY + 0.07 * S + f * finStep;
        const fin = makeMesh(`rad_rear_fin_${f + 1}`, rearFinGeo, matFin);
        fin.position.set(0, fy, L.coreZ - L.coreD * 0.5 - 0.032 * S);
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    const rearSpineGeo = makeRoundedBox(0.065 * S, L.coreH - 0.08 * S, 0.11 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-0.30 * S, 0.30 * S]) {
        const spine = makeMesh(`rad_rear_spine_${sx > 0 ? 'l' : 'r'}`, rearSpineGeo, matHousing);
        spine.position.set(sx, L.coreCenterY, L.coreZ - L.coreD * 0.5 - 0.036 * S);
        animGroup.add(spine);
    }
    rearSpineGeo.dispose();

    const thermalBarGeo = makeRoundedBox(0.032 * S, L.coreH - 0.24 * S, 0.04 * S, 0.008 * S, 1, 2.4);
    for (const sx of [-0.14 * S, 0.14 * S]) {
        const bar = makeMesh(`rad_thermal_glow_bar_${sx > 0 ? 'l' : 'r'}`, thermalBarGeo, matGlow, false);
        bar.position.set(sx, L.coreCenterY, L.coreZ - L.coreD * 0.5 - 0.005 * S);
        animGroup.add(bar);
    }
    thermalBarGeo.dispose();

    // 5. Top Exhaust Louver Hood, Lifting Lugs & Status Beacon (Top-Down Polish)
    const exhaustHood = markNamedPart(makeMesh('rad_top_exhaust_hood', makeRoundedBox(0.76 * S, 0.09 * S, 0.34 * S, 0.018 * S, 2, L.smooth), matDark));
    exhaustHood.position.set(0, L.topHeaderTopY + 0.035 * S, L.coreZ);
    animGroup.add(exhaustHood);

    const slatGeo = makeRoundedBox(0.66 * S, 0.018 * S, 0.048 * S, 0.004 * S, 1, 2.5);
    for (let s = 0; s < 4; s++) {
        const slat = makeMesh(`rad_top_slat_${s + 1}`, slatGeo, matFin);
        slat.position.set(0, L.topHeaderTopY + 0.072 * S, L.coreZ - 0.105 * S + s * 0.07 * S);
        slat.rotation.x = 0.28;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const lugPts = [[-0.06 * S, 0], [0.06 * S, 0], [0.045 * S, 0.10 * S], [-0.045 * S, 0.10 * S]];
    const lugHole = [[-0.022 * S, 0.038 * S], [0.022 * S, 0.038 * S], [0.022 * S, 0.075 * S], [-0.022 * S, 0.075 * S]];
    const lugGeo = makeBeveledExtrude(lugPts, 0.036 * S, 0.006 * S, { axis: 'z', bevelSegments: 1, holes: [lugHole] });
    for (const sgn of [-1, 1]) {
        const lug = makeMesh(`rad_lifting_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matFin);
        lug.position.set(sgn * 0.48 * S, L.topHeaderTopY - 0.01 * S, L.coreZ);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const beaconPed = makeMesh('rad_beacon_pedestal', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.045 * S], [0.048 * S, 0.062 * S], [0, 0.062 * S]], 12), matDark);
    beaconPed.position.set(0.46 * S, L.topHeaderTopY - 0.01 * S, L.coreZ + 0.14 * S);
    const beaconDome = makeMesh('rad_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 10), matGlow, false);
    beaconDome.position.set(0.46 * S, L.topHeaderTopY + 0.078 * S, L.coreZ + 0.14 * S);
    animGroup.add(beaconPed, beaconDome);

    // 6. Standard Side Coolant Pipe Flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0.082 * S, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.038 * S],
        [0.118 * S, 0.038 * S],
        [0.118 * S, 0.165 * S],
        [0.082 * S, 0.165 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const flange = markNamedPart(makeMesh(`rad_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFin));
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.botHeaderW * 0.5 - 0.01 * S), L.portY, L.coreZ);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // 7. Left-Side Telemetry Control Box & Analog Pressure Gauge
    const ctrlBox = markNamedPart(makeMesh('rad_control_box', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.32 * S, 0.018 * S, 2, L.smooth)), matDark));
    ctrlBox.position.set(L.cheekX + L.cheekW * 0.5 + 0.055 * S, L.coreCenterY + 0.14 * S, L.coreZ);
    animGroup.add(ctrlBox);

    mountSurfaceDecal('rad_telemetry_screen', ctrlBox, matTelemetry, [0.24 * S, 0.22 * S], {
        face: '+x',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const gaugeHousingGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge * 1.04, 0.055 * S],
        [L.rGauge * 0.94, 0.068 * S],
        [0, 0.068 * S]
    ], 18);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('rad_gauge_housing', gaugeHousingGeo, matFin));
    gaugeHousing.position.set(L.cheekX + L.cheekW * 0.5 + 0.045 * S, L.coreCenterY - 0.14 * S, L.coreZ + 0.10 * S);
    animGroup.add(gaugeHousing);

    mountSurfaceDecal('rad_pressure_gauge', gaugeHousing, matGauge, [L.rGauge * 1.66, L.rGauge * 1.66], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 8. Optional Asymmetric Coolant Expansion Surge Tank, Sight Glass & Relief Valve (Structure Knob)
    let tankMesh = null;
    if (L.hasExpansionTank) {
        const tankGeo = makeLatheProfile([
            [0, -L.tankH * 0.5],
            [L.rTank * 0.85, -L.tankH * 0.5],
            [L.rTank, -L.tankH * 0.42],
            [L.rTank, L.tankH * 0.42],
            [L.rTank * 0.84, L.tankH * 0.5],
            [0, L.tankH * 0.5]
        ], 18);
        tankMesh = markNamedPart(makeMesh('rad_expansion_tank', bakeConvexEdgeHighlight(tankGeo), matHousing));
        tankMesh.position.set(L.tankX, L.tankY, L.coreZ);
        animGroup.add(tankMesh);

        const strapGeo = makeRoundedBox(0.24 * S, 0.052 * S, L.rTank * 2.15, 0.012 * S, 1, 2.5);
        for (const dy of [-0.18 * S, 0.18 * S]) {
            const strap = makeMesh(`rad_tank_strap_${dy > 0 ? 'top' : 'bot'}`, strapGeo, matDark);
            strap.position.set(L.tankX + 0.11 * S, L.tankY + dy, L.coreZ);
            animGroup.add(strap);
        }
        strapGeo.dispose();

        const sightFluid = makeMesh('rad_sight_fluid', makeLatheProfile([[0, -0.18 * S], [0.022 * S, -0.18 * S], [0.022 * S, 0.14 * S], [0, 0.14 * S]], 10), matGlow, false);
        sightFluid.position.set(L.tankX, L.tankY, L.coreZ + L.rTank + 0.012 * S);
        const sightGlass = makeMesh('rad_sight_glass', makeLatheProfile([[0, -0.21 * S], [0.036 * S, -0.21 * S], [0.036 * S, 0.21 * S], [0, 0.21 * S]], 12), matGlass, false);
        sightGlass.position.set(L.tankX, L.tankY, L.coreZ + L.rTank + 0.012 * S);
        animGroup.add(sightFluid, sightGlass);

        const bypassPts = [
            [L.tankX, L.tankY + L.tankH * 0.42, L.coreZ],
            [L.tankX, L.topHeaderY + 0.01 * S, L.coreZ],
            [-L.topHeaderW * 0.5 + 0.04 * S, L.topHeaderY, L.coreZ]
        ];
        const bypassPipe = markNamedPart(makeMesh('rad_bypass_pipe', makeTaperedTube(bypassPts, 0.038 * S, 14, 10), matFin));
        animGroup.add(bypassPipe);

        const valveStem = makeMesh('rad_valve_stem', makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.11 * S], [0, 0.11 * S]], 10), matDark);
        valveStem.position.set(L.tankX, L.tankY + L.tankH * 0.5 - 0.015 * S, L.coreZ);
        animGroup.add(valveStem);

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [L.tankX, L.tankY + L.tankH * 0.5 + 0.095 * S, L.coreZ], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        }));
        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.019 * S, 8, 16);
        valveRimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('rad_valve_rim', valveRimGeo, matValve));
        valveRimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('rad_valve_spoke_1', spokeGeo, matValve);
        const sp2 = makeMesh('rad_valve_spoke_2', spokeGeo, matValve);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, L.coreZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.coreZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_exhaust_fx', animGroup, [0, L.topHeaderTopY + 0.08 * S, L.coreZ], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider([baseSlab, coreBlock, topHeader, botHeader, shroudMesh], {
        name: 'col_radiator_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'mechanism'
    });
    if (tankMesh) {
        addAutoCollider(tankMesh, {
            name: 'col_expansion_tank',
            type: 'capsule',
            axis: 'y',
            parentNode: animGroup,
            layer: 'mechanism'
        });
    }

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