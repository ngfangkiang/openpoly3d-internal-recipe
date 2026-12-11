// Asset: urban_treadmill | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (folding deck + tilting console + soft-drop hydraulic piston)
// 60-30-10 Urban Industrial PBR with 512px Telemetry HUD, Rear Service Panel & Night Accent Lighting

export const meta = {
    id: 'urban_treadmill',
    name: 'Urban Treadmill',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cardio_treadmill', 'foldable_deck', 'tilting_console', 'cup_holder'],
    sceneTags: ['treadmill', 'gym', 'fitness', 'urban', 'cardio', 'equipment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'urban_matte', options: ['urban_matte', 'studio_chalk', 'cyber_volt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.45, max: 1.85, step: 0.10 },
        hasSideRails: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Urban Matte Runner',
            values: { colorway: 'urban_matte', accentColor: '', deckLength: 1.65, hasSideRails: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Folded Compact Pad',
            values: { colorway: 'studio_chalk', accentColor: '', deckLength: 1.45, hasSideRails: false, foldAmount: 0.8, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Pro Marathon Deck',
            values: { colorway: 'urban_matte', accentColor: '#00E5FF', deckLength: 1.85, hasSideRails: true, foldAmount: 0.0, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Studio Sprint',
            values: { colorway: 'cyber_volt', accentColor: '#00E5FF', deckLength: 1.65, hasSideRails: true, foldAmount: 0.0, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Minimalist Open Frame',
            values: { colorway: 'studio_chalk', accentColor: '#FF9E2C', deckLength: 1.55, hasSideRails: false, foldAmount: 0.0, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['urban_rowing_machine', 'smart_spin_bike', 'studio_kettlebell_rack', 'gym_recovery_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['urban_matte', 'studio_chalk', 'cyber_volt'], 'urban_matte');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckLength = clamp(options.deckLength, 1.45, 1.85, 1.65);
    const hasSideRails = options.hasSideRails !== undefined ? Boolean(options.hasSideRails) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckLength, hasSideRails, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        urban_matte: { frame: '#2E343E', cowl: '#3E4652', belt: '#242830', grip: '#1E2229', metal: '#B8C4D0', accent: '#E64B3C', glow: '#FF9E2C' },
        studio_chalk: { frame: '#D6DCE3', cowl: '#EEF2F6', belt: '#2D323A', grip: '#3A414A', metal: '#9AA7B4', accent: '#2F6FD6', glow: '#00E5FF' },
        cyber_volt: { frame: '#232832', cowl: '#303846', belt: '#1B1F26', grip: '#252B34', metal: '#B4C2CE', accent: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.urban_matte;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = deckLength * S;
    const hoodD = 0.34 * S;
    const deckLen = totalLen - hoodD - 0.05 * S;
    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        totalLen,
        hoodW: 0.78 * S,
        hoodH: 0.175 * S,
        hoodD,
        hoodZ: -totalLen * 0.5 + hoodD * 0.5,
        hoodFrontZ: -totalLen * 0.5 + hoodD,
        baseRailW: 0.058 * S,
        baseRailH: 0.052 * S,
        baseRailD: 0.76 * S,
        footH: 0.024 * S,
        deckW: 0.68 * S,
        deckThick: 0.072 * S,
        deckLen,
        deckHingeY: 0.096 * S,
        deckHingeZ: -totalLen * 0.5 + hoodD + 0.032 * S,
        beltW: 0.50 * S,
        footRailW: 0.082 * S,
        uprightX: 0.405 * S,
        uprightTopY: 1.14 * S,
        uprightBotZ: -totalLen * 0.5 + 0.14 * S,
        uprightTopZ: -totalLen * 0.5 + 0.30 * S,
        consoleW: 0.80 * S,
        consoleH: 0.25 * S,
        consoleD: 0.095 * S,
        consoleY: 1.15 * S,
        consoleZ: -totalLen * 0.5 + 0.32 * S,
        rFoot: 0.026 * S,
        rCaster: 0.032 * S,
        rRoller: 0.028 * S,
        rPin: 0.015 * S,
        foldRad: foldAmount * (68 * Math.PI / 180),
        hasSideRails
    });

    const matFrame = makeMat('mat_treadmill_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.40, hdrMetalness: 0.78, microKind: 'metal', weathering: 'subtle'
    });
    const matCowl = makeMat('mat_treadmill_cowl', 'secondary_trim', {
        color: pal.cowl, roughness: 0.48, metalness: 0.08, weathering: 'subtle'
    });
    const matBelt = makeMat('mat_treadmill_belt', 'secondary_trim', {
        color: pal.belt, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_treadmill_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_treadmill_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_treadmill_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.72
    });
    const matGlass = makeMat('mat_treadmill_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.26, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_treadmill_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_treadmill_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D131D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E2D42';
        ctx.lineWidth = 3;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('URBAN RUN // STUDIO PRO', 24, 38, w - 48);

        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 74px sans-serif';
        ctx.fillText('10.8', 24, 126, 195);
        ctx.fillStyle = '#8FA4BC';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('KM/H', 24, 154, 120);

        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('4.5%', 240, 106, 115);
        ctx.fillStyle = '#8FA4BC';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('INCLINE', 240, 130, 115);

        ctx.fillStyle = '#FF3B6B';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('142', 378, 106, 110);
        ctx.fillStyle = '#8FA4BC';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('BPM', 378, 130, 110);

        const bars = [0.35, 0.50, 0.65, 0.80, 0.92, 0.78, 0.86, 0.96, 0.72, 0.60, 0.84, 0.90];
        for (let i = 0; i < bars.length; i++) {
            const bx = 26 + i * 38;
            const bh = Math.round(bars[i] * 58);
            ctx.fillStyle = i >= 7 && i <= 9 ? '#FF9E2C' : '#00E5FF';
            ctx.fillRect(bx, h - 24 - bh, 26, bh);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matBeltDecal = makeCanvasDecal('mat_treadmill_belt_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(214, 224, 236, 0.34)';
        ctx.lineWidth = 6;
        ctx.setLineDash([22, 18]);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 28);
        ctx.lineTo(w * 0.5, h - 28);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.strokeStyle = 'rgba(255, 158, 44, 0.55)';
        ctx.lineWidth = 8;
        for (let i = 0; i < 4; i++) {
            const cy = 96 + i * 110;
            ctx.beginPath();
            ctx.moveTo(w * 0.28, cy + 28);
            ctx.lineTo(w * 0.5, cy);
            ctx.lineTo(w * 0.72, cy + 28);
            ctx.stroke();
        }
    }, { width: 256, height: 512, transparent: true, roughness: 0.86, metalness: 0.02 });

    const matHoodBadge = makeCanvasDecal('mat_treadmill_hood_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 28, 36, 0.78)';
        ctx.fillRect(8, 12, w - 16, h - 24);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 16, w - 24, h - 32);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('URBAN // 01', 26, 76, w - 52);
    }, { width: 256, height: 128, transparent: true, roughness: 0.45, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.urban_matte;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_treadmill_frame) matByName.mat_treadmill_frame.color.set(p.frame);
        if (matByName.mat_treadmill_cowl) matByName.mat_treadmill_cowl.color.set(p.cowl);
        if (matByName.mat_treadmill_belt) matByName.mat_treadmill_belt.color.set(p.belt);
        if (matByName.mat_treadmill_grip) matByName.mat_treadmill_grip.color.set(p.grip);
        if (matByName.mat_treadmill_metal) matByName.mat_treadmill_metal.color.set(p.metal);
        if (matByName.mat_treadmill_accent) matByName.mat_treadmill_accent.color.set(p.accent);
        if (matByName.mat_treadmill_glow) {
            matByName.mat_treadmill_glow.color.set(g);
            setDayEmissive(matByName.mat_treadmill_glow, g, 0.30);
            setNightEmissive(matByName.mat_treadmill_glow, g, 1.55);
        }
        if (matByName.mat_treadmill_screen) {
            setDayEmissive(matByName.mat_treadmill_screen, '#FFFFFF', 0.35);
            setNightEmissive(matByName.mat_treadmill_screen, '#FFFFFF', 1.15);
        }
    });

    // 1. Static Floor Base Frame, Leveling Feet, Transport Wheels & Motor Hood
    const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH], [0, L.footH]], 10);
    const casterGeo = makeLatheProfile([[0, -0.014 * S], [L.rCaster, -0.014 * S], [L.rCaster, 0.014 * S], [0, 0.014 * S]], 12);
    casterGeo.rotateZ(-Math.PI * 0.5);

    const baseRailZ = L.hoodZ + 0.16 * S;
    const baseRailY = L.footH + L.baseRailH * 0.5 - 0.004 * S;
    const frameMeshes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`treadmill_base_rail_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.baseRailW, L.baseRailH, L.baseRailD, 0.012 * S, 2, L.smooth)), matFrame));
        rail.position.set(sgn * L.uprightX, baseRailY, baseRailZ);
        animGroup.add(rail);
        frameMeshes.push(rail);

        for (const [fzTag, fz] of [['front', baseRailZ - L.baseRailD * 0.42], ['mid', baseRailZ + L.baseRailD * 0.42]]) {
            const foot = makeMesh(`treadmill_base_foot_${tag}_${fzTag}`, footGeo, matGrip);
            foot.position.set(sgn * L.uprightX, 0, fz);
            animGroup.add(foot);
        }

        const caster = makeMesh(`treadmill_caster_${tag}`, casterGeo, matGrip);
        caster.position.set(sgn * (L.uprightX - 0.045 * S), L.rCaster + 0.004 * S, -L.totalLen * 0.5 + 0.03 * S);
        const casterHub = makeMesh(`treadmill_caster_hub_${tag}`, makeRoundedBox(0.036 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5), matMetal);
        casterHub.position.copy(caster.position);
        animGroup.add(caster, casterHub);
    }
    footGeo.dispose();
    casterGeo.dispose();

    const baseCrossFront = makeMesh('treadmill_base_cross_front', makeRoundedBox(L.uprightX * 2.0, L.baseRailH * 0.85, 0.062 * S, 0.010 * S, 2, L.smooth), matFrame);
    baseCrossFront.position.set(0, baseRailY, L.hoodZ - 0.06 * S);
    const baseCrossRear = makeMesh('treadmill_base_cross_rear', makeRoundedBox(L.uprightX * 2.0, L.baseRailH * 0.85, 0.056 * S, 0.010 * S, 2, L.smooth), matFrame);
    baseCrossRear.position.set(0, baseRailY, L.hoodFrontZ - 0.01 * S);
    animGroup.add(baseCrossFront, baseCrossRear);

    const motorHood = markNamedPart(makeMesh('treadmill_motor_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.026 * S, 2, 2.35, 0.92)), matCowl));
    motorHood.position.set(0, L.footH + L.hoodH * 0.5 + 0.018 * S, L.hoodZ);
    animGroup.add(motorHood);
    frameMeshes.push(motorHood);

    const hoodVentBay = makeMesh('treadmill_hood_vent_bay', makeRecessedPanel(L.hoodW * 0.62, 0.022 * S, L.hoodD * 0.42, 0.018 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' }), matFrame);
    hoodVentBay.position.set(0, L.footH + L.hoodH + 0.016 * S, L.hoodZ - 0.03 * S);
    animGroup.add(hoodVentBay);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`treadmill_hood_louver_${i}`, makeRoundedBox(L.hoodW * 0.54, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.6), matMetal);
        louver.position.set(0, L.footH + L.hoodH + 0.016 * S, L.hoodZ - 0.075 * S + i * 0.030 * S);
        louver.rotation.x = 0.25;
        animGroup.add(louver);
    }

    mountSurfaceDecal('treadmill_hood_badge_decal', motorHood, matHoodBadge, [0.22 * S, 0.09 * S], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -0.095 * S], conformToSurface: 'auto'
    });

    // Rear (-Z) Service Panel, Power Switch & IEC Inlet for Back-3/4 Polish
    const rearPanel = markNamedPart(makeMesh('treadmill_rear_service_panel', makeRecessedPanel(0.32 * S, 0.088 * S, 0.028 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' }), matFrame));
    rearPanel.position.set(0, L.footH + L.hoodH * 0.48 + 0.018 * S, -L.totalLen * 0.5 + 0.010 * S);
    const powerSwitch = makeMesh('treadmill_power_switch', makeRoundedBox(0.032 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.5), matAccent);
    powerSwitch.position.set(-0.08 * S, rearPanel.position.y, -L.totalLen * 0.5 + 0.002 * S);
    const powerInlet = makeMesh('treadmill_power_inlet', makeRoundedBox(0.044 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGrip);
    powerInlet.position.set(0.06 * S, rearPanel.position.y, -L.totalLen * 0.5 + 0.004 * S);
    const rearAccentBar = makeMesh('treadmill_rear_led_strip', makeRoundedBox(L.hoodW * 0.56, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow);
    rearAccentBar.position.set(0, L.footH + L.hoodH * 0.82 + 0.016 * S, -L.totalLen * 0.5 + 0.012 * S);
    animGroup.add(rearPanel, powerSwitch, powerInlet, rearAccentBar);

    // Hinge Clevis Brackets & Axle Pin
    const pinGeo = makeLatheProfile([[0, -0.04 * S], [L.rPin, -0.04 * S], [L.rPin, 0.04 * S], [0, 0.04 * S]], 10);
    pinGeo.rotateZ(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const clevis = makeMesh(`treadmill_hinge_clevis_${tag}`, makeRoundedBox(0.036 * S, 0.064 * S, 0.088 * S, 0.008 * S, 1, 2.6), matFrame);
        clevis.position.set(sgn * (L.deckW * 0.5 + 0.018 * S), L.deckHingeY, L.deckHingeZ - 0.024 * S);
        const pin = makeMesh(`treadmill_hinge_pin_${tag}`, pinGeo, matMetal);
        pin.position.set(sgn * (L.deckW * 0.5 + 0.018 * S), L.deckHingeY, L.deckHingeZ);
        animGroup.add(clevis, pin);
    }
    pinGeo.dispose();

    // 2. Articulated Folding Running Deck (deck_pivot -> deck_fold_offset)
    const deckPivot = markNamedPart(mountPivotAtLocal('deck_pivot', animGroup, [0, L.deckHingeY, L.deckHingeZ], {
        role: 'fold_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-68, 0] }, defaultOpenRatio: foldAmount
    }));
    const deckOff = makeOffsetGroup(deckPivot, 'deck_fold_offset', { rot: [-L.foldRad, 0, 0] });

    const deckFrame = markNamedPart(makeMesh('treadmill_deck_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckLen, 0.016 * S, 2, L.smooth)), matFrame));
    deckFrame.position.set(0, 0, L.deckLen * 0.5);
    deckOff.add(deckFrame);

    const beltMesh = markNamedPart(makeMesh('treadmill_belt_surface', makeRoundedBox(L.beltW, 0.016 * S, L.deckLen - 0.06 * S, 0.006 * S, 2, 2.5), matBelt));
    beltMesh.position.set(0, L.deckThick * 0.5 + 0.004 * S, L.deckLen * 0.5);
    deckOff.add(beltMesh);

    mountSurfaceDecal('treadmill_belt_chevron_decal', beltMesh, matBeltDecal, [L.beltW * 0.84, (L.deckLen - 0.14 * S) * 0.84], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: deckOff
    });

    const shockPadH = L.deckHingeY - L.deckThick * 0.5;
    const shockGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.026 * S, shockPadH * 0.5], [0.030 * S, shockPadH], [0, shockPadH]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const footRail = makeMesh(`treadmill_footrail_${tag}`, makeRoundedBox(L.footRailW, 0.018 * S, L.deckLen - 0.04 * S, 0.006 * S, 2, 2.5), matGrip);
        footRail.position.set(sgn * (L.deckW * 0.5 - L.footRailW * 0.5), L.deckThick * 0.5 + 0.005 * S, L.deckLen * 0.5);

        const deckLed = makeMesh(`treadmill_deck_led_${tag}`, makeRoundedBox(0.012 * S, 0.014 * S, L.deckLen * 0.78, 0.004 * S, 1, 2.6), matGlow);
        deckLed.position.set(sgn * (L.deckW * 0.5 + 0.003 * S), 0, L.deckLen * 0.52);

        const endCap = makeMesh(`treadmill_rear_endcap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.deckThick * 1.06, 0.068 * S, 0.014 * S, 2, 2.4)), matCowl);
        endCap.position.set(sgn * (L.deckW * 0.5 - 0.042 * S), 0, L.deckLen + 0.018 * S);

        const shockMid = makeMesh(`treadmill_shock_mid_${tag}`, shockGeo, matAccent);
        shockMid.position.set(sgn * (L.deckW * 0.5 - 0.055 * S), -L.deckHingeY, L.deckLen * 0.44);
        const shockRear = makeMesh(`treadmill_shock_rear_${tag}`, shockGeo, matGrip);
        shockRear.position.set(sgn * (L.deckW * 0.5 - 0.055 * S), -L.deckHingeY, L.deckLen * 0.88);
        deckOff.add(footRail, deckLed, endCap, shockMid, shockRear);
    }
    shockGeo.dispose();

    const rollerGeo = makeLatheProfile([[0, -L.beltW * 0.5], [L.rRoller, -L.beltW * 0.5], [L.rRoller, L.beltW * 0.5], [0, L.beltW * 0.5]], 12);
    rollerGeo.rotateZ(-Math.PI * 0.5);
    const rollerRear = markNamedPart(makeMesh('treadmill_roller_rear', rollerGeo, matMetal));
    rollerRear.position.set(0, 0.004 * S, L.deckLen + 0.006 * S);
    const rollerFront = makeMesh('treadmill_roller_front', rollerGeo, matMetal);
    rollerFront.position.set(0, 0.004 * S, 0.025 * S);
    deckOff.add(rollerRear, rollerFront);
    rollerGeo.dispose();

    // Soft-Drop Hydraulic Folding Strut (coupled between stationary base and folding deck)
    buildTelescopingPiston(
        'deck_fold_piston',
        animGroup, [0, baseRailY + 0.012 * S, L.hoodFrontZ - 0.01 * S],
        deckOff, [0, -L.deckThick * 0.35, L.deckLen * 0.34],
        [0.020 * S, 0.012 * S],
        { cylinder: matFrame, rod: matMetal },
        { embed: 0.012 * S, maxStrokeRatio: 2.3 }
    );

    // 3. Twin Swept Uprights, Crossbar & Structural Side Handrails
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ux = sgn * L.uprightX;
        const uprightPts = [
            [ux, baseRailY + 0.01 * S, L.uprightBotZ],
            [ux, 0.52 * S, L.uprightBotZ + 0.09 * S],
            [ux, L.uprightTopY, L.uprightTopZ]
        ];
        const uprightMesh = markNamedPart(makeMesh(`treadmill_upright_${tag}`, makeTaperedTube(uprightPts, [0.036 * S, 0.032 * S, 0.028 * S], 12, 8, { profile: 'rect', aspect: 1.45, normalHint: [0, 0, 1] }), matFrame));
        const gusset = makeMesh(`treadmill_upright_gusset_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.14 * S, 0.13 * S, 0.012 * S, 2, L.smooth)), matCowl);
        gusset.position.set(ux, baseRailY + 0.075 * S, L.uprightBotZ + 0.01 * S);
        const capBolt = makeMesh(`treadmill_upright_bolt_${tag}`, makeRoundedBox(0.080 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5), matMetal);
        capBolt.position.set(ux, baseRailY + 0.08 * S, L.uprightBotZ + 0.01 * S);
        animGroup.add(uprightMesh, gusset, capBolt);
        frameMeshes.push(uprightMesh);

        if (L.hasSideRails) {
            const railPts = [
                [ux, 0.94 * S, L.uprightTopZ - 0.02 * S],
                [ux, 0.95 * S, L.uprightTopZ + 0.24 * S],
                [ux, 0.91 * S, L.uprightTopZ + 0.48 * S]
            ];
            const handRail = markNamedPart(makeMesh(`treadmill_handrail_${tag}`, makeTaperedTube(railPts, [0.024 * S, 0.023 * S, 0.020 * S], 12, 10), matGrip));
            const pulsePlate = makeMesh(`treadmill_pulse_sensor_${tag}`, makeRoundedBox(0.030 * S, 0.018 * S, 0.12 * S, 0.006 * S, 1, 2.5), matMetal);
            pulsePlate.position.set(ux, 0.962 * S, L.uprightTopZ + 0.28 * S);
            animGroup.add(handRail, pulsePlate);
            makeStrutBetween(`treadmill_handrail_brace_${tag}`, [ux, 0.72 * S, L.uprightBotZ + 0.12 * S], [ux, 0.92 * S, L.uprightTopZ + 0.34 * S], 0.014 * S, matFrame, { parent: animGroup, embed: 0.014 * S });
        }
    }

    // Asymmetric Hero Accent: Hydration Bottle Caddy on Right Upright (-X) & Towel Hook on Left (+X)
    if (L.hasSideRails) {
        const caddyX = -L.uprightX - 0.056 * S;
        const caddyY = 0.80 * S;
        const caddyZ = L.uprightTopZ - 0.01 * S;
        const caddyArm = makeMesh('treadmill_caddy_arm', makeRoundedBox(0.065 * S, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.5), matFrame);
        caddyArm.position.set(-L.uprightX - 0.025 * S, caddyY, caddyZ);
        const caddyCup = markNamedPart(makeMesh('treadmill_bottle_caddy', makeRecessedPanel(0.095 * S, 0.125 * S, 0.095 * S, 0.012 * S, 0.105 * S, 0.006 * S, { upAxis: '+y' }), matCowl));
        caddyCup.position.set(caddyX, caddyY, caddyZ);
        const bottleGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.036 * S, 0.15 * S], [0.024 * S, 0.185 * S], [0.024 * S, 0.215 * S], [0, 0.215 * S]], 12);
        const bottle = makeMesh('treadmill_water_bottle', bottleGeo, matAccent);
        bottle.position.set(caddyX, caddyY - 0.045 * S, caddyZ);
        bottle.rotation.z = 0.04;
        animGroup.add(caddyArm, caddyCup, bottle);
        bottleGeo.dispose();

        const towelHook = makeMesh('treadmill_towel_hook', makeRoundedBox(0.052 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5), matMetal);
        towelHook.position.set(L.uprightX + 0.032 * S, 0.84 * S, L.uprightTopZ - 0.02 * S);
        animGroup.add(towelHook);
    }

    const upperCrossbar = makeMesh('treadmill_upper_crossbar', makeRoundedBox(L.uprightX * 2.04, 0.048 * S, 0.056 * S, 0.012 * S, 2, L.smooth), matFrame);
    upperCrossbar.position.set(0, L.uprightTopY, L.uprightTopZ);
    animGroup.add(upperCrossbar);

    // 4. Tilting Telemetry Console (console_pivot)
    const consolePivot = markNamedPart(mountPivotAtLocal('console_pivot', animGroup, [0, L.consoleY, L.consoleZ], {
        role: 'tilt_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-18, 22] }
    }));
    const consoleOff = makeOffsetGroup(consolePivot, 'console_tilt_offset', { rot: [-0.42, 0, 0] });

    const consoleShell = markNamedPart(makeMesh('treadmill_console_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.022 * S, 2, 2.45)), matCowl));
    consoleShell.position.set(0, 0, 0);
    consoleOff.add(consoleShell);
    frameMeshes.push(consoleShell);

    const screenBezel = makeMesh('treadmill_screen_bezel', makeRecessedPanel(L.consoleW * 0.58, L.consoleH * 0.72, 0.024 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }), matFrame);
    screenBezel.position.set(0, 0.014 * S, L.consoleD * 0.5 + 0.004 * S);
    const screenPanel = markNamedPart(makeMesh('treadmill_screen_panel', makeRoundedBox(L.consoleW * 0.52, L.consoleH * 0.58, 0.008 * S, 0.002 * S, 1, 2.6), matScreen, false));
    screenPanel.position.set(0, 0.014 * S, L.consoleD * 0.5 + 0.006 * S);
    const screenGlass = makeMesh('treadmill_screen_glass', makeRoundedBox(L.consoleW * 0.53, L.consoleH * 0.60, 0.004 * S, 0.002 * S, 1, 2.6), matGlass, false);
    screenGlass.position.set(0, 0.014 * S, L.consoleD * 0.5 + 0.013 * S);
    consoleOff.add(screenBezel, screenPanel, screenGlass);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pocket = makeMesh(`treadmill_console_pocket_${tag}`, makeRecessedPanel(0.115 * S, 0.056 * S, 0.064 * S, 0.010 * S, 0.042 * S, 0.004 * S, { upAxis: '+y' }), matFrame);
        pocket.position.set(sgn * (L.consoleW * 0.38), -0.055 * S, L.consoleD * 0.5 + 0.020 * S);
        const btn = makeMesh(`treadmill_quick_btn_${tag}`, makeRoundedBox(0.052 * S, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.5), matMetal);
        btn.position.set(sgn * (L.consoleW * 0.37), 0.045 * S, L.consoleD * 0.5 + 0.008 * S);
        consoleOff.add(pocket, btn);
    }

    const safetyKey = markNamedPart(makeMesh('treadmill_safety_key', makeRoundedBox(0.042 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.4), matAccent));
    safetyKey.position.set(0, -L.consoleH * 0.37, L.consoleD * 0.5 + 0.010 * S);
    const consoleLed = makeMesh('treadmill_console_led', makeRoundedBox(L.consoleW * 0.44, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow);
    consoleLed.position.set(0, L.consoleH * 0.45, L.consoleD * 0.5 + 0.006 * S);
    const tabletLip = makeMesh('treadmill_tablet_lip', makeRoundedBox(0.26 * S, 0.016 * S, 0.032 * S, 0.004 * S, 1, 2.6), matMetal);
    tabletLip.position.set(0, L.consoleH * 0.5 + 0.006 * S, 0.010 * S);
    const consoleBackPlate = makeMesh('treadmill_console_back_plate', makeRecessedPanel(L.consoleW * 0.52, L.consoleH * 0.54, 0.018 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }), matFrame);
    consoleBackPlate.position.set(0, 0, -L.consoleD * 0.5 - 0.004 * S);
    consoleOff.add(safetyKey, consoleLed, tabletLip, consoleBackPlate);

    // 5. Sockets & Analytical Colliders
    addSocket('tabletop_center', consoleOff, [0, L.consoleH * 0.52, 0.012 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('cup_slot', consoleOff, [L.consoleW * 0.38, -0.04 * S, L.consoleD * 0.5 + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', deckOff, [0, L.deckThick * 0.5 + 0.012 * S, L.deckLen * 0.5], [0, 0, 0], { accepts: ['character_foot_ik', 'prop_small'] });

    addAutoCollider(frameMeshes, { name: 'col_treadmill_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(deckOff, { name: 'col_treadmill_deck', type: 'box', parentNode: deckOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}