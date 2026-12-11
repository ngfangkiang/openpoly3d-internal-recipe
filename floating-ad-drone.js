// Asset: floating_ad_drone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'floating_ad_drone',
    name: 'Floating Ad Drone',
    pack: 'space_pack',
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
    affordances: ['rotary_machinery', 'hover_drone', 'illuminated_signage', 'customizable_colorway'],
    sceneTags: ['drone', 'billboard', 'hologram', 'cyberpunk', 'scifi', 'signage', 'hover', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    socketDescriptions: {
        thruster_fx_1: 'Left ducted-fan downward hover thruster exhaust emitter',
        thruster_fx_2: 'Right ducted-fan downward hover thruster exhaust emitter',
        top_stack: 'Top billboard roof rail mount for beacons or status VFX',
        port_a: 'Rear chassis charging and data docking port'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'cyber_cyan',
            options: ['cyber_cyan', 'solar_amber', 'crimson_metro']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        bladeCount: {
            type: 'number',
            group: 'proportion',
            default: 6,
            min: 4,
            max: 8,
            step: 2
        },
        screenWidth: {
            type: 'number',
            group: 'proportion',
            default: 1.28,
            min: 1.04,
            max: 1.56,
            step: 0.08
        },
        hasHoloFin: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Cyber Cyan Broadcast Drone',
            values: { colorway: 'cyber_cyan', accentColor: '', bladeCount: 6, screenWidth: 1.28, hasHoloFin: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Blade Courier Sign',
            values: { colorway: 'solar_amber', accentColor: '', bladeCount: 4, screenWidth: 1.04, hasHoloFin: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Blade Wide Billboard',
            values: { colorway: 'crimson_metro', accentColor: '', bladeCount: 8, screenWidth: 1.56, hasHoloFin: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Neon Promo Hover',
            values: { colorway: 'cyber_cyan', accentColor: '#FF3B6B', bladeCount: 6, screenWidth: 1.36, hasHoloFin: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Sleek Solar Unit',
            values: { colorway: 'solar_amber', accentColor: '#00E5FF', bladeCount: 8, screenWidth: 1.20, hasHoloFin: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'neon_charging_dock',
        'holo_street_kiosk',
        'cyber_delivery_drone',
        'orbital_relay_beacon'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cyber_cyan', 'solar_amber', 'crimson_metro'], 'cyber_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const screenWidth = clamp(options.screenWidth, 1.04, 1.56, 1.28);
    const hasHoloFin = options.hasHoloFin !== undefined ? Boolean(options.hasHoloFin) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, screenWidth, hasHoloFin, nightMode, scale: S });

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
        cyber_cyan: {
            chassis: '#DCE4EE', trim: '#2E3642', rotor: '#D4A24C', rubber: '#22262E',
            glow: '#00E5FF', adBg: '#0E182B', adTitle: 'NEON SKY', adSub: '24/7 HOLO PROMO'
        },
        solar_amber: {
            chassis: '#E8DFD0', trim: '#383C44', rotor: '#B8C4D0', rubber: '#25282E',
            glow: '#FF9E2C', adBg: '#24180E', adTitle: 'SOLAR CO', adSub: 'EXPRESS AIR AD'
        },
        crimson_metro: {
            chassis: '#C93B4B', trim: '#2A303B', rotor: '#E2B456', rubber: '#1E2229',
            glow: '#FF3B6B', adBg: '#1D0E1A', adTitle: 'METRO GO', adSub: 'LIVE CITY FEED'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cyber_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rSkid = 0.028 * S;
    const skidX = 0.34 * S;
    const skidL = 0.72 * S;
    const chassisW = 0.76 * S;
    const chassisH = 0.32 * S;
    const chassisD = 0.56 * S;
    const chassisY = 0.38 * S;
    const screenW = screenWidth * S;
    const screenH = 0.68 * S;
    const screenD = 0.16 * S;
    const neckH = 0.16 * S;
    const screenY = chassisY + chassisH * 0.5 + neckH + screenH * 0.5;
    const screenTopY = screenY + screenH * 0.5;
    const rDuct = 0.25 * S;
    const ductH = 0.13 * S;
    const rotorX = Math.max(chassisW * 0.5, screenW * 0.5) + rDuct + 0.07 * S;
    const rotorY = chassisY + 0.08 * S;
    const rHub = 0.056 * S;
    const rCore = 0.13 * S;
    const rLens = 0.068 * S;
    const rStrobe = 0.032 * S;
    const rDish = 0.085 * S;

    const L = strictLayout({
        S, rSkid, skidX, skidL,
        chassisW, chassisH, chassisD, chassisY,
        screenW, screenH, screenD, neckH, screenY, screenTopY,
        rDuct, ductH, rotorX, rotorY, rHub, rCore, rLens, rStrobe, rDish,
        bladeCount, hasHoloFin
    });

    const matChassis = makeMat('mat_drone_chassis', 'primary_surface', {
        color: pal.chassis,
        roughness: 0.40,
        metalness: 0.44,
        hdrMetalness: 0.78,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_drone_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.44,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matRotor = makeMat('mat_drone_rotor', 'metal_hardware', {
        color: pal.rotor,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_drone_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drone_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.30,
        depthWrite: false
    });
    const matGlow = makeMat('mat_drone_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matAdFront = makeCanvasDecal('mat_drone_ad_front', (ctx2d, w, h) => {
        const grad = ctx2d.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, pal.adBg);
        grad.addColorStop(1, '#1A2B48');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);

        ctx2d.fillStyle = glowHex;
        ctx2d.globalAlpha = 0.16;
        for (let y = 26; y < h - 24; y += 16) {
            ctx2d.fillRect(22, y, w - 44, 4);
        }
        ctx2d.globalAlpha = 1.0;

        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(92, h * 0.5, 44, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.adBg;
        ctx2d.beginPath();
        ctx2d.moveTo(78, h * 0.5 - 20);
        ctx2d.lineTo(114, h * 0.5);
        ctx2d.lineTo(78, h * 0.5 + 20);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.adTitle, 158, h * 0.40, w - 188);

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText(pal.adSub, 158, h * 0.68, w - 188);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.18,
        metalness: 0.06,
        emissive: '#FFFFFF',
        emissiveIntensity: nightMode ? 1.15 : 0.28,
        dayEmissive: '#FFFFFF',
        dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFFFFF',
        nightEmissiveIntensity: 1.15
    });

    const matBackStencil = makeCanvasDecal('mat_drone_back_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232832';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93C';
        for (let x = -h; x < w + h; x += 28) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 14, 0);
            ctx2d.lineTo(x - 6, 22);
            ctx2d.lineTo(x - 20, 22);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#6B7686';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(8, 28, w - 16, h - 36);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('UNIT AD-09', w * 0.5, h * 0.50, w - 36);
        ctx2d.fillStyle = '#E5A93C';
        ctx2d.font = 'bold 16px monospace';
        ctx2d.fillText('KEEP CLEAR OF ROTORS', w * 0.5, h * 0.76, w - 36);
    }, { width: 256, height: 128, transparent: false, roughness: 0.58, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cyber_cyan;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_chassis) matByName.mat_drone_chassis.color.set(p.chassis);
        if (matByName.mat_drone_trim) matByName.mat_drone_trim.color.set(p.trim);
        if (matByName.mat_drone_rotor) matByName.mat_drone_rotor.color.set(p.rotor);
        if (matByName.mat_drone_rubber) matByName.mat_drone_rubber.color.set(p.rubber);
        if (matByName.mat_drone_glow) {
            matByName.mat_drone_glow.color.set(gHex);
            setDayEmissive(matByName.mat_drone_glow, gHex, 0.28);
            setNightEmissive(matByName.mat_drone_glow, gHex, 1.55);
        }
        if (matByName.mat_drone_ad_front) {
            setDayEmissive(matByName.mat_drone_ad_front, '#FFFFFF', 0.28);
            setNightEmissive(matByName.mat_drone_ad_front, '#FFFFFF', 1.15);
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'hover_float',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['y'],
        limitsMeters: { y: [-0.06 * S, 0.10 * S] },
        idleMotion: { bobAmpMeters: 0.055 * S, bobHz: 0.85 }
    }));

    // Landing skids resting at y = 0 + angled struts into chassis
    const skidFootGeo = makeRoundedBox(0.082 * S, 0.044 * S, 0.12 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.skidX;
        const skidPts = [
            [sx, L.rSkid + 0.06 * S, -L.skidL * 0.54],
            [sx, L.rSkid + 0.004 * S, -L.skidL * 0.40],
            [sx, L.rSkid + 0.004 * S, L.skidL * 0.40],
            [sx, L.rSkid + 0.07 * S, L.skidL * 0.56]
        ];
        const skidGeo = makeTaperedTube(skidPts, L.rSkid, 14, 8, { capEnds: true });
        const skidMesh = markNamedPart(makeMesh(`drone_skid_${side}`, skidGeo, matTrim));
        floatPivot.add(skidMesh);
        skidGeo.dispose();

        for (const sz of [-1, 1]) {
            const pad = makeMesh(`drone_skid_pad_${side}_${sz > 0 ? 'f' : 'b'}`, skidFootGeo, matRubber);
            pad.position.set(sx, 0.022 * S, sz * L.skidL * 0.30);
            floatPivot.add(pad);

            makeStrutBetween(
                `drone_skid_strut_${side}_${sz > 0 ? 'f' : 'b'}`,
                [sx, L.rSkid + 0.012 * S, sz * L.skidL * 0.24],
                [sgn * (L.chassisW * 0.34), L.chassisY - L.chassisH * 0.36, sz * (L.chassisD * 0.28)],
                [0.020 * S, 0.024 * S],
                matTrim,
                { embed: 0.018 * S, radialSeg: 8, parent: floatPivot }
            );
        }
    }
    skidFootGeo.dispose();

    // Main lower avionics chassis
    const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.055 * S, 2, 2.45, 0.94));
    const chassisMesh = markNamedPart(makeMesh('drone_chassis_hull', chassisGeo, matChassis));
    chassisMesh.position.set(0, L.chassisY, 0);
    floatPivot.add(chassisMesh);
    chassisGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW + 0.036 * S, 0.062 * S, L.chassisD + 0.036 * S, 0.018 * S, 2, 2.5));
    const bumperMesh = makeMesh('drone_chassis_bumper', bumperGeo, matRubber);
    bumperMesh.position.set(0, L.chassisY - L.chassisH * 0.24, 0);
    floatPivot.add(bumperMesh);
    bumperGeo.dispose();

    // Front recessed optic sensor bay
    const opticBayGeo = makeRecessedPanel(0.32 * S, 0.16 * S, 0.065 * S, 0.028 * S, 0.024 * S, 0.010 * S, { upAxis: '+z' });
    const opticBay = markNamedPart(makeMesh('drone_optic_bay', opticBayGeo, matTrim));
    opticBay.position.set(0, L.chassisY + 0.03 * S, L.chassisD * 0.5 + 0.012 * S);
    floatPivot.add(opticBay);
    opticBayGeo.dispose();

    const lensGeo = makeLatheProfile([[0, 0], [L.rLens, 0], [L.rLens * 0.92, 0.032 * S], [0, 0.042 * S]], 14);
    lensGeo.rotateX(Math.PI * 0.5);
    const lensMesh = makeMesh('drone_lidar_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, L.chassisY + 0.03 * S, L.chassisD * 0.5 + 0.018 * S);
    floatPivot.add(lensMesh);
    lensGeo.dispose();

    const opticRingGeo = new THREE.TorusGeometry(L.rLens * 1.04, 0.010 * S, 8, 16);
    const opticRing = makeMesh('drone_optic_ring', opticRingGeo, matGlow, false);
    opticRing.position.set(0, L.chassisY + 0.03 * S, L.chassisD * 0.5 + 0.034 * S);
    floatPivot.add(opticRing);
    opticRingGeo.dispose();

    // Rear chassis heat-sink fins & docking port collar
    const rearFinGeo = makeRoundedBox(0.46 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`drone_rear_fin_${i + 1}`, rearFinGeo, matTrim);
        fin.position.set(0, L.chassisY - 0.07 * S + i * 0.048 * S, -L.chassisD * 0.5 - 0.014 * S);
        floatPivot.add(fin);
    }
    rearFinGeo.dispose();

    // Belly anti-grav repulsor core under core_pivot
    const bellyRingGeo = makeLatheProfile([
        [0, 0], [L.rCore * 1.32, 0], [L.rCore * 1.32, 0.036 * S],
        [L.rCore * 1.06, 0.058 * S], [0, 0.058 * S]
    ], 14);
    bellyRingGeo.rotateX(Math.PI);
    const bellyHousing = makeMesh('drone_repulsor_housing', bellyRingGeo, matTrim);
    bellyHousing.position.set(0, L.chassisY - L.chassisH * 0.46, 0);
    floatPivot.add(bellyHousing);
    bellyRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, L.chassisY - L.chassisH * 0.5 - 0.028 * S, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGlowGeo = makeLatheProfile([[0, -0.018 * S], [L.rCore, -0.018 * S], [L.rCore * 0.78, 0.018 * S], [0, 0.018 * S]], 14);
    corePivot.add(markNamedPart(makeMesh('drone_repulsor_core', coreGlowGeo, matGlow, false)));
    coreGlowGeo.dispose();

    // Twin neck pylons supporting the main billboard
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, L.neckH + 0.06 * S, 0.14 * S, 0.018 * S, 1, 2.5));
    const collarGeo = makeRoundedBox(0.132 * S, 0.036 * S, 0.172 * S, 0.010 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const px = sgn * Math.min(L.chassisW * 0.28, L.screenW * 0.24);
        const pylon = makeMesh(`drone_neck_pylon_${side}`, pylonGeo, matTrim);
        pylon.position.set(px, L.chassisY + L.chassisH * 0.5 + L.neckH * 0.5, 0);
        floatPivot.add(pylon);

        const collar = makeMesh(`drone_neck_collar_${side}`, collarGeo, matRotor);
        collar.position.set(px, L.chassisY + L.chassisH * 0.5 + 0.02 * S, 0);
        floatPivot.add(collar);
    }
    pylonGeo.dispose();
    collarGeo.dispose();

    // Main recessed billboard housing + front ad display + glass
    const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.screenW, L.screenH, L.screenD, 0.068 * S, 0.036 * S, 0.016 * S, { upAxis: '+z' }));
    const frameMesh = markNamedPart(makeMesh('drone_billboard_frame', frameGeo, matChassis));
    frameMesh.position.set(0, L.screenY, 0);
    floatPivot.add(frameMesh);
    frameGeo.dispose();

    const innerW = L.screenW - 0.146 * S;
    const innerH = L.screenH - 0.146 * S;
    const screenBackingGeo = makeRoundedBox(innerW, innerH, 0.016 * S, 0.004 * S, 1, 2.5);
    const screenBacking = markNamedPart(makeMesh('drone_screen_backing', screenBackingGeo, matTrim));
    screenBacking.position.set(0, L.screenY, L.screenD * 0.5 - 0.028 * S);
    floatPivot.add(screenBacking);
    screenBackingGeo.dispose();

    mountSurfaceDecal('drone_ad_display_front', screenBacking, matAdFront, [innerW - 0.012 * S, innerH - 0.012 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: floatPivot
    });

    const glassGeo = makeRoundedBox(innerW + 0.004 * S, innerH + 0.004 * S, 0.008 * S, 0.002 * S, 1, 2.5);
    const glassPane = makeMesh('drone_screen_glass', glassGeo, matGlass, false);
    glassPane.position.set(0, L.screenY, L.screenD * 0.5 - 0.006 * S);
    floatPivot.add(glassPane);
    glassGeo.dispose();

    // Top rain visor brow + twin status strobes + grab rail
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW + 0.05 * S, 0.044 * S, L.screenD + 0.08 * S, 0.012 * S, 1, 2.5));
    const browMesh = markNamedPart(makeMesh('drone_top_brow', browGeo, matTrim));
    browMesh.position.set(0, L.screenTopY + 0.016 * S, 0.028 * S);
    floatPivot.add(browMesh);
    browGeo.dispose();

    const strobeGeo = new THREE.SphereGeometry(L.rStrobe, 10, 8);
    for (const sgn of [-1, 1]) {
        const strobe = makeMesh(`drone_top_strobe_${sgn > 0 ? 'l' : 'r'}`, strobeGeo, matGlow, false);
        strobe.position.set(sgn * (L.screenW * 0.40), L.screenTopY + 0.052 * S, 0.015 * S);
        floatPivot.add(strobe);
    }
    strobeGeo.dispose();

    const railPts = [
        [-L.screenW * 0.24, L.screenTopY + 0.02 * S, -0.02 * S],
        [-L.screenW * 0.22, L.screenTopY + 0.085 * S, -0.02 * S],
        [L.screenW * 0.22, L.screenTopY + 0.085 * S, -0.02 * S],
        [L.screenW * 0.24, L.screenTopY + 0.02 * S, -0.02 * S]
    ];
    const railGeo = makeTaperedTube(railPts, 0.015 * S, 12, 8, { capEnds: true });
    floatPivot.add(makeMesh('drone_top_rail', railGeo, matRotor));
    railGeo.dispose();

    // Back-3/4 service panel + rivets + stencil + braided power conduits
    const backPanelW = L.screenW * 0.62;
    const backPanelH = L.screenH * 0.64;
    const backPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(backPanelW, backPanelH, 0.036 * S, 0.010 * S, 1, 2.5));
    const backPanel = markNamedPart(makeMesh('drone_back_service_panel', backPanelGeo, matTrim));
    backPanel.position.set(0, L.screenY, -L.screenD * 0.5 - 0.010 * S);
    floatPivot.add(backPanel);
    backPanelGeo.dispose();

    mountSurfaceDecal('drone_back_stencil_decal', backPanel, matBackStencil, [backPanelW * 0.80, backPanelH * 0.64], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        parent: floatPivot
    });

    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rv = makeMesh(`drone_back_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matRotor);
            rv.position.set(sx * (backPanelW * 0.43), L.screenY + sy * (backPanelH * 0.41), -L.screenD * 0.5 - 0.028 * S);
            floatPivot.add(rv);
        }
    }
    rivetGeo.dispose();

    for (const sgn of [-1, 1]) {
        const cx = sgn * 0.18 * S;
        const conduitPts = [
            [cx, L.chassisY + L.chassisH * 0.28, -L.chassisD * 0.42],
            [cx * 1.15, L.chassisY + L.chassisH * 0.58, -L.chassisD * 0.48],
            [cx * 1.05, L.screenY - L.screenH * 0.22, -L.screenD * 0.5 - 0.01 * S]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, 0.018 * S, 10, 8, { capEnds: true });
        floatPivot.add(makeMesh(`drone_power_conduit_${sgn > 0 ? 'l' : 'r'}`, conduitGeo, matRubber));
        conduitGeo.dispose();
    }

    // Twin lateral ducted-fan nacelles + counter-rotating rotor pivots (aoAxis: 'radial_y')
    const ductProfile = [
        [L.rDuct * 0.86, -L.ductH * 0.5],
        [L.rDuct, -L.ductH * 0.42],
        [L.rDuct * 1.04, 0],
        [L.rDuct, L.ductH * 0.42],
        [L.rDuct * 0.86, L.ductH * 0.5],
        [L.rDuct * 0.82, L.ductH * 0.32],
        [L.rDuct * 0.82, -L.ductH * 0.32],
        [L.rDuct * 0.86, -L.ductH * 0.5]
    ];
    const ductGeo = makeLatheProfile(ductProfile, 22);
    const hubGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rHub, -0.036 * S], [L.rHub, 0.028 * S], [L.rHub * 0.55, 0.058 * S], [0, 0.068 * S]
    ], 12);
    const bladeLen = L.rDuct * 0.78 - L.rHub * 0.5;
    const bladeGeo = makeRoundedBox(bladeLen, 0.010 * S, 0.048 * S, 0.003 * S, 1, 2.5);
    const thrusterRingGeo = new THREE.TorusGeometry(L.rDuct * 0.84, 0.011 * S, 8, 20);
    thrusterRingGeo.rotateX(Math.PI * 0.5);

    const rotorPivots = {};
    for (const sgn of [1, -1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.rotorX;
        const boomStart = sgn * (L.chassisW * 0.44);
        const boomEnd = sgn * (L.rotorX - L.rDuct * 0.90);
        const boomLen = Math.abs(boomEnd - boomStart) + 0.06 * S;
        const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(boomLen, 0.095 * S, 0.13 * S, 0.018 * S, 1, 2.5));
        const boomMesh = makeMesh(`drone_rotor_boom_${side}`, boomGeo, matTrim);
        boomMesh.position.set((boomStart + boomEnd) * 0.5, L.rotorY, 0);
        floatPivot.add(boomMesh);
        boomGeo.dispose();

        const ductMesh = markNamedPart(makeMesh(`drone_rotor_duct_${side}`, ductGeo, matTrim));
        ductMesh.position.set(rx, L.rotorY, 0);
        floatPivot.add(ductMesh);

        const thrusterRing = makeMesh(`drone_thruster_ring_${side}`, thrusterRingGeo, matGlow, false);
        thrusterRing.position.set(rx, L.rotorY - L.ductH * 0.44, 0);
        floatPivot.add(thrusterRing);

        for (let st = 0; st < 4; st++) {
            const ang = (st * Math.PI) * 0.5 + Math.PI * 0.25;
            makeStrutBetween(
                `drone_duct_stator_${side}_${st + 1}`,
                [rx + Math.cos(ang) * L.rHub * 0.65, L.rotorY - 0.022 * S, Math.sin(ang) * L.rHub * 0.65],
                [rx + Math.cos(ang) * L.rDuct * 0.88, L.rotorY - 0.022 * S, Math.sin(ang) * L.rDuct * 0.88],
                0.012 * S,
                matTrim,
                { embed: 0.012 * S, radialSeg: 6, parent: floatPivot }
            );
        }

        const pivotName = sgn > 0 ? 'rotor_pivot' : 'rotor_r_pivot';
        const rPivot = markNamedPart(mountPivotAtLocal(pivotName, floatPivot, [rx, L.rotorY, 0], {
            role: 'rotor_spin',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: sgn * 120, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        rotorPivots[side] = rPivot;

        rPivot.add(makeMesh(`drone_rotor_hub_${side}`, hubGeo, matRotor));
        for (let b = 0; b < L.bladeCount; b++) {
            const bAng = (b / L.bladeCount) * Math.PI * 2;
            const blade = makeMesh(`drone_rotor_blade_${side}_${b + 1}`, bladeGeo, matRotor);
            const rMid = L.rHub * 0.72 + bladeLen * 0.5;
            blade.position.set(Math.cos(bAng) * rMid, 0.006 * S, Math.sin(bAng) * rMid);
            blade.rotation.set(sgn * 0.26, -bAng, 0);
            rPivot.add(blade);
        }
    }
    ductGeo.dispose();
    hubGeo.dispose();
    bladeGeo.dispose();
    thrusterRingGeo.dispose();

    // Optional asymmetric broadcast antenna mast, speaker horn & top holo-fin crest
    if (L.hasHoloFin) {
        const antX = -L.screenW * 0.36;
        const antBaseGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.040 * S, 0.048 * S], [0, 0.048 * S]], 10);
        const antBase = makeMesh('drone_antenna_base', antBaseGeo, matTrim);
        antBase.position.set(antX, L.screenTopY + 0.032 * S, -0.01 * S);
        floatPivot.add(antBase);
        antBaseGeo.dispose();

        const antMastGeo = makeTaperedTube(
            [[antX, L.screenTopY + 0.06 * S, -0.01 * S], [antX - 0.03 * S, L.screenTopY + 0.34 * S, -0.03 * S]],
            [0.016 * S, 0.008 * S], 8, 8, { capEnds: true }
        );
        floatPivot.add(markNamedPart(makeMesh('drone_antenna_mast', antMastGeo, matRotor)));
        antMastGeo.dispose();

        const antTip = makeMesh('drone_antenna_beacon', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
        antTip.position.set(antX - 0.03 * S, L.screenTopY + 0.355 * S, -0.03 * S);
        floatPivot.add(antTip);

        const dishGeo = makeLatheProfile([[0, 0], [L.rDish, 0.024 * S], [L.rDish * 0.92, 0.034 * S], [0, 0.012 * S]], 14);
        dishGeo.rotateX(Math.PI * 0.38);
        const dishMesh = makeMesh('drone_relay_dish', dishGeo, matChassis);
        dishMesh.position.set(antX - 0.015 * S, L.screenTopY + 0.21 * S, 0.012 * S);
        floatPivot.add(dishMesh);
        dishGeo.dispose();

        const hornGeo = makeLatheProfile([
            [0, 0], [0.040 * S, 0], [0.048 * S, 0.055 * S], [0.092 * S, 0.115 * S], [0.076 * S, 0.120 * S], [0, 0.075 * S]
        ], 12);
        hornGeo.rotateX(Math.PI * 0.5);
        const hornMesh = markNamedPart(makeMesh('drone_speaker_horn', hornGeo, matTrim));
        hornMesh.position.set(L.screenW * 0.34, L.screenTopY + 0.078 * S, 0.01 * S);
        floatPivot.add(hornMesh);
        hornGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.15 * S, 0.26 * S, 0.008 * S, 1, 2.5, 0.72));
        const finMesh = makeMesh('drone_holo_fin', finGeo, matChassis);
        finMesh.position.set(0.08 * S, L.screenTopY + 0.10 * S, -0.02 * S);
        floatPivot.add(finMesh);
        finGeo.dispose();

        const finStripGeo = makeRoundedBox(0.042 * S, 0.022 * S, 0.19 * S, 0.005 * S, 1, 2.5);
        const finStrip = makeMesh('drone_holo_fin_strip', finStripGeo, matGlow, false);
        finStrip.position.set(0.08 * S, L.screenTopY + 0.15 * S, -0.02 * S);
        floatPivot.add(finStrip);
        finStripGeo.dispose();
    }

    // Standard sockets & analytical colliders
    addSocket('thruster_fx_1', floatPivot, [L.rotorX, L.rotorY - L.ductH * 0.52, 0], [0, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', floatPivot, [-L.rotorX, L.rotorY - L.ductH * 0.52, 0], [0, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('top_stack', floatPivot, [0, L.screenTopY + 0.085 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('port_a', floatPivot, [0, L.chassisY, -L.chassisD * 0.5 - 0.02 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([chassisMesh, frameMesh], { name: 'col_drone_body', type: 'box', parentNode: floatPivot, layer: 'mechanism' });
    addAutoCollider(rotorPivots.l, { name: 'col_drone_rotor_l', type: 'box', parentNode: rotorPivots.l, layer: 'mechanism' });
    addAutoCollider(rotorPivots.r, { name: 'col_drone_rotor_r', type: 'box', parentNode: rotorPivots.r, layer: 'mechanism' });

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