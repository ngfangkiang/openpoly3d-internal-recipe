// Asset: hoverboard | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Repulsor Hoverboard: Dual counter-rotating anti-gravity turbines, clearcoat aero deck, magnetic bindings & plasma boost pods.
// Rig: rotary_mechanism (float_pivot -> rotor_pivot / ring_outer_pivot / core_pivot / spoiler_pivot) · 1:1 physical space.

export const meta = {
    id: 'hoverboard',
    name: 'Repulsor Hoverboard',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hover_transport', 'rideable_board'],
    sceneTags: ['hoverboard', 'scifi', 'repulsor', 'cyberpunk', 'space', 'thruster', 'board'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'retro_magenta', options: ['retro_magenta', 'cyber_cyan', 'titanium_racing'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckLength: { type: 'number', group: 'proportion', default: 1.08, min: 0.88, max: 1.28, step: 0.05 },
        hasTailThrusters: { type: 'boolean', group: 'structure', default: true },
        hasFootStraps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Retro Magenta Hero',
            values: { colorway: 'retro_magenta', accentColor: '', deckLength: 1.08, hasTailThrusters: true, hasFootStraps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Street Cruiser',
            values: { colorway: 'cyber_cyan', accentColor: '', deckLength: 0.88, hasTailThrusters: false, hasFootStraps: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Long-Deck Pro Racer',
            values: { colorway: 'titanium_racing', accentColor: '', deckLength: 1.28, hasTailThrusters: true, hasFootStraps: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Neon Overdrive',
            values: { colorway: 'retro_magenta', accentColor: '#00E5FF', deckLength: 1.13, hasTailThrusters: true, hasFootStraps: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Freestyle Boost Deck',
            values: { colorway: 'cyber_cyan', accentColor: '#FF9E2C', deckLength: 1.18, hasTailThrusters: true, hasFootStraps: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['hover_charging_dock', 'plasma_booster_pack', 'cyber_racer_helmet', 'repulsor_gate_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['retro_magenta', 'cyber_cyan', 'titanium_racing'], 'retro_magenta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckLength = clamp(options.deckLength, 0.88, 1.28, 1.08);
    const hasTailThrusters = options.hasTailThrusters !== undefined ? Boolean(options.hasTailThrusters) : true;
    const hasFootStraps = options.hasFootStraps !== undefined ? Boolean(options.hasFootStraps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, deckLength, hasTailThrusters, hasFootStraps, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        retro_magenta: {
            deck: '#E03C78', trim: '#2B303A', hardware: '#D4A24C', rotor: '#C4CED9',
            grip: '#1E222B', stripe: '#FFF6E5', glow: '#00E5FF', brake: '#FF3B6B'
        },
        cyber_cyan: {
            deck: '#236AD4', trim: '#222732', hardware: '#B8C4D0', rotor: '#D8E2EC',
            grip: '#191D24', stripe: '#00E5FF', glow: '#FF3B6B', brake: '#FF9E2C'
        },
        titanium_racing: {
            deck: '#E4EAF0', trim: '#2E3440', hardware: '#D4A24C', rotor: '#B8C4D0',
            grip: '#20252E', stripe: '#C93B4B', glow: '#00E5FF', brake: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.retro_magenta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deckL: deckLength * S,
        deckW: 0.34 * S,
        deckH: 0.056 * S,
        deckY: 0.135 * S,
        rPad: 0.118 * S,
        padH: 0.072 * S,
        padZ: deckLength * 0.285 * S,
        rRotor: 0.088 * S,
        rCore: 0.044 * S,
        stanceFrontZ: deckLength * 0.20 * S,
        stanceRearZ: -deckLength * 0.21 * S,
        rCanister: 0.032 * S,
        canisterLen: 0.22 * S,
        rNozzle: 0.046 * S,
        thrusterX: 0.105 * S,
        hasTailThrusters: hasTailThrusters ? 1 : 0,
        hasFootStraps: hasFootStraps ? 1 : 0
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matDeck = makeMat('mat_hb_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.30, metalness: 0.12,
        clearcoat: 0.45, clearcoatRoughness: 0.18,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_hb_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_hb_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_hb_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matGrip = makeMat('mat_hb_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matStrap = makeMat('mat_hb_strap', 'cloth_accent', {
        color: pal.trim, roughness: 0.72, metalness: 0.04,
        microKind: 'leather'
    });
    const matGlow = makeMat('mat_hb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matBrake = makeMat('mat_hb_brake', 'emissive_core', {
        color: pal.brake, roughness: 0.14, metalness: 0.08,
        emissive: pal.brake, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.brake, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.brake, nightEmissiveIntensity: 1.45
    });
    const matLens = makeMat('mat_hb_lens', 'glass_clear', {
        color: '#9EE6FF', roughness: 0.08, metalness: 0.15,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });

    registerMaterialEffect(matGlow, { pulseHz: 1.2, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.retro_magenta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hb_deck) matByName.mat_hb_deck.color.set(p.deck);
        if (matByName.mat_hb_trim) matByName.mat_hb_trim.color.set(p.trim);
        if (matByName.mat_hb_hardware) matByName.mat_hb_hardware.color.set(p.hardware);
        if (matByName.mat_hb_rotor) matByName.mat_hb_rotor.color.set(p.rotor);
        if (matByName.mat_hb_grip) matByName.mat_hb_grip.color.set(p.grip);
        if (matByName.mat_hb_strap) matByName.mat_hb_strap.color.set(p.trim);
        if (matByName.mat_hb_glow) {
            matByName.mat_hb_glow.color.set(g);
            setDayEmissive(matByName.mat_hb_glow, g, 0.35);
            setNightEmissive(matByName.mat_hb_glow, g, 1.65);
        }
        if (matByName.mat_hb_brake) {
            matByName.mat_hb_brake.color.set(p.brake);
            setDayEmissive(matByName.mat_hb_brake, p.brake, 0.28);
            setNightEmissive(matByName.mat_hb_brake, p.brake, 1.45);
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.deckY, 0], {
        role: 'hover_float', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.032 * S, bobHz: 0.85 }
    }));

    const halfL = L.deckL * 0.5;
    const halfW = L.deckW * 0.5;
    const deckPts = [
        [0, halfL],
        [halfW * 0.62, halfL * 0.86],
        [halfW * 0.96, halfL * 0.52],
        [halfW, halfL * 0.14],
        [halfW * 0.90, -halfL * 0.18],
        [halfW * 0.96, -halfL * 0.56],
        [halfW * 0.72, -halfL * 0.90],
        [0, -halfL],
        [-halfW * 0.72, -halfL * 0.90],
        [-halfW * 0.96, -halfL * 0.56],
        [-halfW * 0.90, -halfL * 0.18],
        [-halfW, halfL * 0.14],
        [-halfW * 0.96, halfL * 0.52],
        [-halfW * 0.62, halfL * 0.86]
    ];
    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deckPts, L.deckH, 0.012 * S, {
        axis: 'y', cornerRadius: 0.028 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const deckMain = markNamedPart(makeMesh('hb_main_deck', deckGeo, matDeck));
    floatPivot.add(deckMain);
    deckGeo.dispose();

    const matLivery = makeCanvasDecal('mat_hb_livery_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.06);
        ctx2d.lineTo(w * 0.80, h * 0.24);
        ctx2d.lineTo(w * 0.80, h * 0.34);
        ctx2d.lineTo(w * 0.50, h * 0.16);
        ctx2d.lineTo(w * 0.20, h * 0.34);
        ctx2d.lineTo(w * 0.20, h * 0.24);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.46, h * 0.22, w * 0.08, h * 0.54);

        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(w * 0.14, h * 0.38, w * 0.72, h * 0.24);

        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.16, h * 0.40, w * 0.68, h * 0.20);

        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HVR-01', w * 0.50, h * 0.48, w * 0.60);

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('REPULSOR DRIVE', w * 0.50, h * 0.56, w * 0.60);
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.08 });
    mountSurfaceDecal('hb_deck_livery', deckMain, matLivery, [L.deckW * 0.72, L.deckL * 0.58], {
        face: '+y', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: floatPivot
    });

    const noseKickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.66, L.deckH * 0.72, 0.15 * S, 0.014 * S, 2, smoothVal));
    const noseKick = markNamedPart(makeMesh('hb_nose_kicktail', noseKickGeo, matDeck));
    noseKick.position.set(0, L.deckH * 0.36, halfL - 0.04 * S);
    noseKick.rotation.x = -0.26;
    floatPivot.add(noseKick);
    noseKickGeo.dispose();

    const tailKickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.72, L.deckH * 0.72, 0.14 * S, 0.014 * S, 2, smoothVal));
    const tailKick = markNamedPart(makeMesh('hb_tail_kicktail', tailKickGeo, matDeck));
    tailKick.position.set(0, L.deckH * 0.32, -halfL + 0.04 * S);
    tailKick.rotation.x = 0.22;
    floatPivot.add(tailKick);
    tailKickGeo.dispose();

    const bumperCurve = [
        [-halfW * 0.68, L.deckH * 0.06, halfL * 0.80],
        [-halfW * 0.45, L.deckH * 0.14, halfL * 0.98],
        [0, L.deckH * 0.20, halfL * 1.04],
        [halfW * 0.45, L.deckH * 0.14, halfL * 0.98],
        [halfW * 0.68, L.deckH * 0.06, halfL * 0.80]
    ];
    const noseBumper = markNamedPart(makeMesh('hb_nose_bumper', makeTaperedTube(bumperCurve, 0.018 * S, lodSeg(16, 10), 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matTrim));
    floatPivot.add(noseBumper);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railCurve = [
            [sgn * halfW * 0.96, 0, halfL * 0.56],
            [sgn * (halfW + 0.012 * S), 0, halfL * 0.14],
            [sgn * (halfW * 0.92 + 0.012 * S), 0, -halfL * 0.18],
            [sgn * (halfW * 0.96 + 0.010 * S), 0, -halfL * 0.56]
        ];
        const sideRail = markNamedPart(makeMesh(`hb_side_rail_${tag}`, makeTaperedTube(railCurve, 0.017 * S, lodSeg(14, 8), 8, { profile: 'rect', aspect: 1.2, normalHint: [0, 1, 0] }), matTrim));
        floatPivot.add(sideRail);

        const headHousing = makeMesh(`hb_headlight_pod_${tag}`, makeRoundedBox(0.056 * S, 0.032 * S, 0.064 * S, 0.008 * S, 1, 2.5), matTrim);
        headHousing.position.set(sgn * 0.074 * S, L.deckH * 0.26, halfL * 0.92);
        headHousing.rotation.x = -0.18;
        floatPivot.add(headHousing);

        const headGlow = makeMesh(`hb_headlight_core_${tag}`, makeRoundedBox(0.040 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.4), matGlow, false);
        headGlow.position.set(sgn * 0.074 * S, L.deckH * 0.26, halfL * 0.95);
        floatPivot.add(headGlow);

        const headLens = makeMesh(`hb_headlight_lens_${tag}`, makeRoundedBox(0.046 * S, 0.024 * S, 0.012 * S, 0.005 * S, 1, 2.4), matLens, false);
        headLens.position.set(sgn * 0.074 * S, L.deckH * 0.26, halfL * 0.962);
        floatPivot.add(headLens);
    }

    const hudBezel = markNamedPart(makeMesh('hb_hud_bezel', makeRecessedPanel(0.11 * S, 0.020 * S, 0.068 * S, 0.010 * S, 0.007 * S, 0.004 * S, { upAxis: '+y' }), matTrim));
    hudBezel.position.set(0, L.deckH * 0.52, halfL * 0.66);
    hudBezel.rotation.x = -0.14;
    floatPivot.add(hudBezel);

    const matHudScreen = makeCanvasDecal('mat_hb_hud_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B121C';
        ctx2d.fillRect(0, 0, w, h);
        for (let b = 0; b < 5; b++) {
            ctx2d.fillStyle = b < 4 ? glowHex : '#2D3846';
            ctx2d.fillRect(16 + b * 28, h * 0.22, 20, h * 0.56);
        }
        ctx2d.fillStyle = '#E8F7FF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'right';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('98%', w - 14, h * 0.52, w * 0.40);
    }, {
        width: 256, height: 128, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('hb_hud_screen', hudBezel, matHudScreen, [0.088 * S, 0.046 * S], {
        face: '+y', insideRecess: true, recessDepth: 0.004 * S, surfaceOffset: 0.003 * S, parent: floatPivot
    });

    const tailLightBar = markNamedPart(makeMesh('hb_taillight_bar', makeRoundedBox(L.deckW * 0.58, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrake, false));
    tailLightBar.position.set(0, L.deckH * 0.28, -halfL * 0.96);
    floatPivot.add(tailLightBar);

    const keelSpine = markNamedPart(makeMesh('hb_underbelly_keel', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, L.deckL * 0.62, 0.012 * S, 2, smoothVal)), matTrim));
    keelSpine.position.set(0, -L.deckH * 0.58, 0);
    floatPivot.add(keelSpine);

    const shroudGeo = makeLatheProfile([
        [0, 0],
        [L.rPad * 0.72, 0],
        [L.rPad * 0.96, 0.012 * S],
        [L.rPad, L.padH * 0.42],
        [L.rPad * 0.94, L.padH],
        [L.rPad * 0.78, L.padH],
        [L.rPad * 0.78, L.padH * 0.36],
        [0, L.padH * 0.36]
    ], lodSeg(20, 14));
    const glowRingGeo = new THREE.TorusGeometry(L.rPad * 0.84, 0.011 * S, 8, lodSeg(20, 14));
    glowRingGeo.rotateX(Math.PI * 0.5);
    const rotorHubGeo = makeLatheProfile([
        [0, -0.020 * S], [0.032 * S, -0.020 * S], [0.036 * S, 0], [0.030 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const rotorRimGeo = new THREE.TorusGeometry(L.rRotor, 0.010 * S, 8, lodSeg(18, 12));
    rotorRimGeo.rotateX(Math.PI * 0.5);
    const bladeGeo = makeRoundedBox(L.rRotor * 0.74, 0.008 * S, 0.024 * S, 0.003 * S, 1, 2.4);

    const padConfigs = [
        { tag: 'front', z: L.padZ, pivotName: 'rotor_pivot', rpm: 165 },
        { tag: 'rear', z: -L.padZ, pivotName: 'ring_outer_pivot', rpm: -165 }
    ];
    for (const cfg of padConfigs) {
        const housing = markNamedPart(makeMesh(`hb_repulsor_housing_${cfg.tag}`, shroudGeo, matTrim));
        housing.position.set(0, -L.deckH * 0.46 - L.padH, cfg.z);
        floatPivot.add(housing);

        const glowRing = makeMesh(`hb_repulsor_glow_${cfg.tag}`, glowRingGeo, matGlow, false);
        glowRing.position.set(0, -L.deckH * 0.46 - L.padH + 0.012 * S, cfg.z);
        floatPivot.add(glowRing);

        const rotorPivot = markNamedPart(mountPivotAtLocal(cfg.pivotName, floatPivot, [0, -L.deckH * 0.46 - L.padH * 0.62, cfg.z], {
            role: 'repulsor_turbine', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: cfg.rpm, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        rotorPivot.add(makeMesh(`hb_rotor_hub_${cfg.tag}`, rotorHubGeo, matHardware));
        rotorPivot.add(makeMesh(`hb_rotor_rim_${cfg.tag}`, rotorRimGeo, matRotor));
        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2;
            const blade = makeMesh(`hb_rotor_blade_${cfg.tag}_${b + 1}`, bladeGeo, matRotor);
            blade.position.set(Math.cos(ang) * L.rRotor * 0.50, 0, Math.sin(ang) * L.rRotor * 0.50);
            blade.rotation.y = -ang;
            blade.rotation.x = cfg.rpm > 0 ? 0.34 : -0.34;
            rotorPivot.add(blade);
        }
    }
    shroudGeo.dispose();
    glowRingGeo.dispose();
    rotorHubGeo.dispose();
    rotorRimGeo.dispose();
    bladeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, -L.deckH * 0.88, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 45, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = makeLatheProfile([
        [0, -L.rCore * 0.72],
        [L.rCore * 0.76, -L.rCore * 0.32],
        [L.rCore, 0],
        [L.rCore * 0.76, L.rCore * 0.32],
        [0, L.rCore * 0.72]
    ], 10);
    corePivot.add(markNamedPart(makeMesh('hb_energy_core', coreGeo, matGlow, false)));
    coreGeo.dispose();

    const coreDomeGeo = new THREE.SphereGeometry(L.rCore * 1.18, 12, 10);
    corePivot.add(makeMesh('hb_core_lens', coreDomeGeo, matLens, false));
    coreDomeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rCore * 1.28, 0.008 * S, 6, 16);
    cageRingGeo.rotateX(Math.PI * 0.5);
    const cageRing = makeMesh('hb_core_cage_ring', cageRingGeo, matHardware);
    cageRing.position.set(0, -L.deckH * 0.88, 0);
    floatPivot.add(cageRing);
    cageRingGeo.dispose();

    const canisterGeo = makeLatheProfile([
        [0, -L.canisterLen * 0.5],
        [L.rCanister, -L.canisterLen * 0.5],
        [L.rCanister, L.canisterLen * 0.5],
        [0, L.canisterLen * 0.5]
    ], 14);
    canisterGeo.rotateX(Math.PI * 0.5);
    const canister = markNamedPart(makeMesh('hb_plasma_canister_l', canisterGeo, matHardware));
    canister.position.set(halfW + L.rCanister * 0.58, -0.006 * S, -0.04 * S);
    floatPivot.add(canister);
    canisterGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0], [L.rCanister * 1.12, 0], [L.rCanister * 1.12, 0.022 * S], [L.rCanister * 0.92, 0.030 * S], [0, 0.030 * S]
    ], 12);
    capGeo.rotateX(Math.PI * 0.5);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`hb_canister_cap_${sz > 0 ? 'f' : 'b'}`, capGeo, matTrim);
        cap.position.set(halfW + L.rCanister * 0.58, -0.006 * S, -0.04 * S + sz * (L.canisterLen * 0.48));
        if (sz < 0) cap.rotation.y = Math.PI;
        floatPivot.add(cap);
    }
    capGeo.dispose();

    const matDial = makeCanvasDecal('mat_hb_charge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, Math.PI * 0.75, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('hb_canister_gauge', canister, matDial, [L.rCanister * 1.72, L.rCanister * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.034 * S, parent: floatPivot
    });

    const conduitPts = [
        [halfW + L.rCanister * 0.42, -0.006 * S, -0.04 * S - L.canisterLen * 0.46],
        [halfW + 0.026 * S, -0.022 * S, -L.padZ * 0.72],
        [halfW * 0.68, -0.036 * S, -L.padZ * 0.92]
    ];
    const conduit = makeMesh('hb_plasma_conduit_l', makeTaperedTube(conduitPts, 0.010 * S, 10, 8), matGlow, false);
    floatPivot.add(conduit);

    makeStrutBetween('hb_canister_clamp_f', [halfW * 0.82, 0, 0.03 * S], [halfW + L.rCanister * 0.48, -0.006 * S, 0.03 * S], 0.011 * S, matTrim, { embed: 0.015 * S, parent: floatPivot });
    makeStrutBetween('hb_canister_clamp_b', [halfW * 0.82, 0, -0.11 * S], [halfW + L.rCanister * 0.48, -0.006 * S, -0.11 * S], 0.011 * S, matTrim, { embed: 0.015 * S, parent: floatPivot });

    const antennaFin = markNamedPart(makeMesh('hb_telemetry_antenna_r', makeRoundedBox(0.014 * S, 0.095 * S, 0.036 * S, 0.004 * S, 1, 2.5), matHardware));
    antennaFin.position.set(-halfW * 0.86, L.deckH * 0.86, -halfL * 0.62);
    antennaFin.rotation.x = -0.34;
    antennaFin.rotation.z = 0.16;
    floatPivot.add(antennaFin);

    const boltGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`hb_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(sx * halfW * 0.68, L.deckH * 0.54, sz * halfL * 0.60);
            floatPivot.add(bolt);
        }
    }
    boltGeo.dispose();

    if (hasFootStraps) {
        const padGeo = makeRoundedBox(L.deckW * 0.72, 0.014 * S, 0.14 * S, 0.006 * S, 1, 2.4);
        const bracketGeo = makeRoundedBox(0.024 * S, 0.026 * S, 0.044 * S, 0.005 * S, 1, 2.5);
        const buckleGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.5);
        const stances = [
            { tag: 'front', z: L.stanceFrontZ, yaw: 0.22 },
            { tag: 'rear', z: L.stanceRearZ, yaw: -0.14 }
        ];
        for (const st of stances) {
            const gPad = markNamedPart(makeMesh(`hb_grip_pad_${st.tag}`, padGeo, matGrip));
            gPad.position.set(0, L.deckH * 0.5 + 0.008 * S, st.z);
            gPad.rotation.y = st.yaw;
            floatPivot.add(gPad);

            const strapPts = [
                [-halfW * 0.64, L.deckH * 0.42, 0],
                [-halfW * 0.44, L.deckH * 0.5 + 0.068 * S, 0],
                [0, L.deckH * 0.5 + 0.088 * S, 0],
                [halfW * 0.44, L.deckH * 0.5 + 0.068 * S, 0],
                [halfW * 0.64, L.deckH * 0.42, 0]
            ];
            const strapMesh = markNamedPart(makeMesh(`hb_foot_strap_${st.tag}`, makeTaperedTube(strapPts, 0.016 * S, 12, 8, { profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1] }), matStrap));
            strapMesh.position.set(0, 0, st.z);
            strapMesh.rotation.y = st.yaw;
            floatPivot.add(strapMesh);

            for (const sx of [-1, 1]) {
                const brk = makeMesh(`hb_strap_anchor_${st.tag}_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matHardware);
                brk.position.set(sx * halfW * 0.64 * Math.cos(st.yaw), L.deckH * 0.56, st.z - sx * halfW * 0.64 * Math.sin(st.yaw));
                brk.rotation.y = st.yaw;
                floatPivot.add(brk);
            }
            const buckle = makeMesh(`hb_strap_buckle_${st.tag}`, buckleGeo, matHardware);
            buckle.position.set(0, L.deckH * 0.5 + 0.094 * S, st.z);
            buckle.rotation.y = st.yaw;
            floatPivot.add(buckle);
        }
        padGeo.dispose();
        bracketGeo.dispose();
        buckleGeo.dispose();
    }

    if (hasTailThrusters) {
        const nozzleGeo = makeLatheProfile([
            [0, 0],
            [L.rNozzle * 0.78, 0],
            [L.rNozzle, 0.04 * S],
            [L.rNozzle * 0.94, 0.14 * S],
            [L.rNozzle * 0.72, 0.19 * S],
            [0, 0.19 * S]
        ], 14);
        nozzleGeo.rotateX(Math.PI * 0.5);
        const exhaustCoreGeo = makeLatheProfile([
            [0, 0], [L.rNozzle * 0.68, 0], [L.rNozzle * 0.62, 0.025 * S], [0, 0.025 * S]
        ], 12);
        exhaustCoreGeo.rotateX(Math.PI * 0.5);
        const collarGeo = new THREE.TorusGeometry(L.rNozzle * 0.98, 0.009 * S, 6, 16);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const podZ = -halfL * 0.94;
            const pod = markNamedPart(makeMesh(`hb_thruster_pod_${tag}`, nozzleGeo, matTrim));
            pod.position.set(sgn * L.thrusterX, -0.008 * S, podZ - 0.12 * S);
            floatPivot.add(pod);

            const collar = makeMesh(`hb_thruster_collar_${tag}`, collarGeo, matHardware);
            collar.position.set(sgn * L.thrusterX, -0.008 * S, podZ - 0.05 * S);
            floatPivot.add(collar);

            const exCore = makeMesh(`hb_thruster_core_${tag}`, exhaustCoreGeo, matGlow, false);
            exCore.position.set(sgn * L.thrusterX, -0.008 * S, podZ - 0.132 * S);
            floatPivot.add(exCore);

            const wingPts = [
                [sgn * halfW * 0.84, L.deckH * 0.10, -halfL * 0.66],
                [sgn * (halfW + 0.085 * S), L.deckH * 0.92, -halfL * 0.88]
            ];
            const wingGeo = makeLoftSurface(wingPts, [
                { t: 0, profile: 'airfoil', thickness: 0.018 * S, chord: 0.16 * S },
                { t: 1, profile: 'airfoil', thickness: 0.010 * S, chord: 0.08 * S }
            ], { tubularSeg: 6, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
            const winglet = markNamedPart(makeMesh(`hb_tail_winglet_${tag}`, wingGeo, matDeck));
            floatPivot.add(winglet);
            wingGeo.dispose();
        }
        nozzleGeo.dispose();
        exhaustCoreGeo.dispose();
        collarGeo.dispose();

        const spoilerPivot = markNamedPart(mountPivotAtLocal('spoiler_pivot', floatPivot, [0, L.deckH * 0.54, -halfL * 0.88], {
            role: 'air_brake', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
        }));
        const spoilerOffset = makeOffsetGroup(spoilerPivot, 'spoiler_offset', { rot: [-0.20, 0, 0] });
        const spoilerBlade = markNamedPart(makeMesh('hb_air_brake_flap', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.56, 0.014 * S, 0.072 * S, 0.004 * S, 1, 2.5)), matHardware));
        spoilerBlade.position.set(0, 0, -0.032 * S);
        spoilerOffset.add(spoilerBlade);
    }

    addSocket('rider_foot_l', floatPivot, [0, L.deckH * 0.5 + 0.018 * S, L.stanceFrontZ], [0, 0, 0], { accepts: ['character_foot_ik', 'character_rider'] });
    addSocket('rider_foot_r', floatPivot, [0, L.deckH * 0.5 + 0.018 * S, L.stanceRearZ], [0, 0, 0], { accepts: ['character_foot_ik', 'character_rider'] });
    addSocket('thruster_fx_1', floatPivot, [0, -L.deckH * 0.46 - L.padH, L.padZ], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', floatPivot, [0, -L.deckH * 0.46 - L.padH, -L.padZ], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    if (hasTailThrusters) {
        addSocket('thruster_fx_3', floatPivot, [L.thrusterX, -0.008 * S, -halfL * 0.94 - 0.135 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
        addSocket('thruster_fx_4', floatPivot, [-L.thrusterX, -0.008 * S, -halfL * 0.94 - 0.135 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }

    addAutoCollider(deckMain, { name: 'col_hoverboard_deck', type: 'box', parentNode: floatPivot, layer: 'mechanism' });
    addAutoCollider(floatPivot, { name: 'col_hoverboard_envelope', type: 'box', parentNode: floatPivot, layer: 'mechanism' });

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