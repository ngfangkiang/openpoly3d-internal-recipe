// Asset: military_searchlight | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Blueprint: Cruciform outrigger pedestal -> 360deg slew yoke -> tilting parabolic searchlight drum + optional louver guard & rear power pack

export const meta = {
    id: 'military_searchlight',
    name: 'Military Searchlight',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'searchlight_beam'],
    sceneTags: ['military', 'searchlight', 'spotlight', 'turret', 'defense', 'tactical', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'urban_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drumScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasProtectiveGrille: { type: 'boolean', group: 'structure', default: true },
        hasPowerPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Tactical Unit',
            values: { colorway: 'olive_drab', accentColor: '', drumScale: 1.0, hasProtectiveGrille: true, hasPowerPack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Spotter',
            values: { colorway: 'urban_slate', accentColor: '', drumScale: 0.85, hasProtectiveGrille: false, hasPowerPack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Desert Anti-Air',
            values: { colorway: 'desert_tan', accentColor: '', drumScale: 1.2, hasProtectiveGrille: true, hasPowerPack: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Patrol Beam',
            values: { colorway: 'olive_drab', accentColor: '#FFF0B8', drumScale: 1.05, hasProtectiveGrille: true, hasPowerPack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Lens Urban Array',
            values: { colorway: 'urban_slate', accentColor: '#00E5FF', drumScale: 0.95, hasProtectiveGrille: false, hasPowerPack: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['military_radar_dish', 'military_field_generator', 'military_aa_turret', 'military_watchtower_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'urban_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drumScale = clamp(options.drumScale, 0.82, 1.22, 1.0);
    const hasProtectiveGrille = options.hasProtectiveGrille !== undefined ? Boolean(options.hasProtectiveGrille) : true;
    const hasPowerPack = options.hasPowerPack !== undefined ? Boolean(options.hasPowerPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, drumScale, hasProtectiveGrille, hasPowerPack, nightMode, scale: S });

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
        olive_drab: { armor: '#4B5842', frame: '#2E343B', trim: '#D4A24C', rubber: '#22262B', glow: '#FFE599', stencil: '#E6D690' },
        desert_tan: { armor: '#A68E68', frame: '#3A3834', trim: '#C89B4B', rubber: '#262422', glow: '#FFD479', stencil: '#2B2823' },
        urban_slate: { armor: '#495462', frame: '#262C34', trim: '#B8C4D0', rubber: '#1F2329', glow: '#8FD3F4', stencil: '#DCE6F0' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDrum = 0.42 * drumScale * S;
    const drumDepth = 0.62 * drumScale * S;
    const L = strictLayout({
        S,
        drumScale,
        padH: 0.06 * S,
        legReach: 0.84 * S,
        legH: 0.14 * S,
        pedestalH: 0.54 * S,
        rPedestal: 0.36 * S,
        pedestalPortY: 0.28 * S,
        slewY: 0.62 * S,
        rSlew: 0.39 * S,
        deckH: 0.10 * S,
        yokeHalfW: rDrum + 0.11 * S,
        yokeArmW: 0.085 * S,
        trunnionRelY: 0.10 * S + rDrum + 0.26 * S,
        rDrum,
        rLens: rDrum * 0.84,
        drumDepth,
        drumHalfD: drumDepth * 0.5,
        rFoot: 0.13 * S,
        rHandwheel: 0.16 * S,
        rScope: 0.048 * S,
        rBeacon: 0.044 * S,
        hasProtectiveGrille,
        hasPowerPack
    });

    const matArmor = makeMat('mat_sl_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.46,
        metalness: 0.24,
        hdrMetalness: 0.42,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_sl_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.40,
        metalness: 0.50,
        hdrMetalness: 0.82,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_sl_brass', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matHandwheel = makeMat('mat_sl_handwheel', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matReflector = makeMat('mat_sl_reflector', 'metal_hardware', {
        color: '#DCE6F0',
        roughness: 0.16,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_sl_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_sl_glass', 'glass_clear', {
        color: '#CFEFFF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sl_emitter', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_sl_beacon', 'emissive_core', {
        color: '#FF5A36',
        roughness: 0.14,
        metalness: 0.08,
        emissive: '#FF5A36',
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: '#FF5A36',
        dayEmissiveIntensity: 0.25,
        nightEmissive: '#FF5A36',
        nightEmissiveIntensity: 1.45
    });

    const matStencil = makeCanvasDecal('mat_sl_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stencil;
        ctx2d.fillRect(18, 22, w - 36, 10);
        ctx2d.fillRect(18, h - 32, w - 36, 10);
        ctx2d.font = 'bold 92px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SL-60', w * 0.5, h * 0.48, w - 44);
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('AIR DEF UNIT', w * 0.5, h * 0.76, w - 44);
    }, { width: 256, height: 192, roughness: 0.55, metalness: 0.05 });

    const matGauge = makeCanvasDecal('mat_sl_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.strokeStyle = i === 0 || i === 4 ? '#FF9E2C' : '#DCE6F0';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE6F0';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AZIMUTH', w * 0.5, h * 0.74, w * 0.52);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.2
    });

    const matRearPlate = makeCanvasDecal('mat_sl_rear_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2329';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6D690';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('60 INCH ARC', w * 0.5, h * 0.36, w - 36);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.68, w - 36);
    }, { width: 256, height: 160, roughness: 0.44, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sl_armor) matByName.mat_sl_armor.color.set(p.armor);
        if (matByName.mat_sl_frame) matByName.mat_sl_frame.color.set(p.frame);
        if (matByName.mat_sl_brass) matByName.mat_sl_brass.color.set(p.trim);
        if (matByName.mat_sl_handwheel) matByName.mat_sl_handwheel.color.set(p.trim);
        if (matByName.mat_sl_rubber) matByName.mat_sl_rubber.color.set(p.rubber);
        if (matByName.mat_sl_emitter) {
            matByName.mat_sl_emitter.color.set(g);
            setDayEmissive(matByName.mat_sl_emitter, g, 0.35);
            setNightEmissive(matByName.mat_sl_emitter, g, 1.85);
        }
        if (matByName.mat_sl_gauge) {
            setDayEmissive(matByName.mat_sl_gauge, g, 0.22);
            setNightEmissive(matByName.mat_sl_gauge, g, 1.2);
        }
    });

    // ---- 1. Static Cruciform Outrigger Base & Armored Pedestal ----
    const baseGroup = makeGroup('sl_static_base');
    animGroup.add(baseGroup);

    const pedSeg = lodSeg(18, 12);
    const pedestalGeo = makeLatheProfile([
        [0, 0.04 * S],
        [L.rPedestal * 1.18, 0.04 * S],
        [L.rPedestal * 1.18, 0.14 * S],
        [L.rPedestal * 1.02, 0.18 * S],
        [L.rPedestal * 0.94, L.pedestalH - 0.06 * S],
        [L.rPedestal * 1.08, L.pedestalH - 0.04 * S],
        [L.rPedestal * 1.08, L.slewY],
        [0, L.slewY]
    ], pedSeg);
    const pedestalMesh = markNamedPart(makeMesh('sl_pedestal_column', pedestalGeo, matArmor));
    baseGroup.add(pedestalMesh);
    pedestalGeo.dispose();

    const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.06 * S, 0.014 * S, 2, 2.5));
    const frontPlaque = makeMesh('sl_pedestal_front_plaque', frontPlaqueGeo, matFrame);
    frontPlaque.position.set(0, 0.34 * S, L.rPedestal * 0.96);
    baseGroup.add(frontPlaque);
    frontPlaqueGeo.dispose();
    mountSurfaceDecal('sl_stencil_decal', frontPlaque, matStencil, [0.26 * S, 0.19 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: baseGroup
    });

    const outriggerBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.legH, L.legReach - L.rPedestal * 0.62, 0.022 * S, 2, 2.5));
    const footPadGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot, L.padH * 0.72],
        [L.rFoot * 0.78, L.padH],
        [0, L.padH]
    ], lodSeg(14, 10));
    const jackScrewGeo = makeLatheProfile([
        [0, L.padH * 0.8],
        [0.042 * S, L.padH * 0.8],
        [0.042 * S, L.legH + 0.11 * S],
        [0.068 * S, L.legH + 0.11 * S],
        [0.068 * S, L.legH + 0.15 * S],
        [0, L.legH + 0.15 * S]
    ], 10);
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const legPivot = makeGroup(`sl_outrigger_${i + 1}`);
        legPivot.rotation.y = ang;
        baseGroup.add(legPivot);

        const beam = makeMesh(`sl_outrigger_beam_${i + 1}`, outriggerBeamGeo, matFrame);
        beam.position.set(0, L.padH + L.legH * 0.42, L.rPedestal * 0.72 + (L.legReach - L.rPedestal * 0.62) * 0.5 - 0.05 * S);
        legPivot.add(beam);

        const gusset = makeStrutBetween(
            `sl_outrigger_gusset_${i + 1}`,
            [0, L.pedestalH * 0.78, L.rPedestal * 0.88],
            [0, L.padH + L.legH * 0.82, L.legReach * 0.72],
            [0.032 * S, 0.028 * S],
            matArmor,
            { embed: 0.02 * S, radialSeg: 8, parent: legPivot }
        );
        legPivot.add(gusset);

        const pad = makeMesh(`sl_foot_pad_${i + 1}`, footPadGeo, matRubber);
        pad.position.set(0, 0, L.legReach);
        legPivot.add(pad);

        const jack = makeMesh(`sl_leveling_jack_${i + 1}`, jackScrewGeo, matBrass);
        jack.position.set(0, 0, L.legReach);
        legPivot.add(jack);
    }
    outriggerBeamGeo.dispose();
    footPadGeo.dispose();
    jackScrewGeo.dispose();

    const powerFlangeGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.035 * S],
        [0.075 * S, 0.035 * S],
        [0.075 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 12);
    const powerPort = markNamedPart(makeMesh('sl_power_intake_flange', powerFlangeGeo, matFrame));
    powerPort.rotation.x = -Math.PI * 0.5;
    powerPort.position.set(0, L.pedestalPortY, -L.rPedestal * 0.92);
    baseGroup.add(powerPort);
    powerFlangeGeo.dispose();

    // ---- 2. Rotating Azimuth Turntable & Yoke Cradle (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(22, L.rSlew, L.rSlew * 0.87, 0.48), 0.065 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    slewGearGeo.rotateX(Math.PI * 0.5);
    const slewGear = markNamedPart(makeMesh('sl_slew_gear_ring', slewGearGeo, matBrass));
    slewGear.position.set(0, 0.025 * S, 0);
    turretYaw.add(slewGear);
    slewGearGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, 0.045 * S],
        [L.rSlew * 1.12, 0.045 * S],
        [L.rSlew * 1.16, 0.07 * S],
        [L.rSlew * 1.08, L.deckH + 0.04 * S],
        [0, L.deckH + 0.04 * S]
    ], pedSeg);
    const deckMesh = markNamedPart(makeMesh('sl_turntable_deck', deckGeo, matArmor));
    turretYaw.add(deckMesh);
    deckGeo.dispose();

    const yokeCrossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + L.yokeArmW, 0.11 * S, 0.24 * S, 0.02 * S, 2, 2.5));
    const yokeCrossbar = makeMesh('sl_yoke_crossbar', yokeCrossbarGeo, matFrame);
    yokeCrossbar.position.set(0, L.deckH + 0.055 * S, 0);
    turretYaw.add(yokeCrossbar);
    yokeCrossbarGeo.dispose();

    const yokeProfile = [
        [-0.12 * S, 0],
        [0.12 * S, 0],
        [0.085 * S, L.trunnionRelY - L.deckH + 0.04 * S],
        [-0.085 * S, L.trunnionRelY - L.deckH + 0.04 * S]
    ];
    const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeProfile, L.yokeArmW, 0.014 * S, { axis: 'x', cornerRadius: 0.02 * S, bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([
        [0, -0.055 * S],
        [0.095 * S, -0.055 * S],
        [0.095 * S, 0.045 * S],
        [0.068 * S, 0.068 * S],
        [0, 0.068 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`sl_yoke_arm_${tag}`, yokeArmGeo, matArmor));
        arm.position.set(sgn * L.yokeHalfW, L.deckH + 0.02 * S, 0);
        turretYaw.add(arm);

        const cap = makeMesh(`sl_trunnion_housing_${tag}`, trunnionCapGeo, matFrame);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + L.yokeArmW * 0.36), L.trunnionRelY, 0);
        turretYaw.add(cap);

        const brace = makeStrutBetween(
            `sl_yoke_inner_brace_${tag}`,
            [sgn * (L.yokeHalfW - 0.14 * S), L.deckH + 0.08 * S, 0],
            [sgn * (L.yokeHalfW - 0.02 * S), L.deckH + 0.30 * S, 0],
            [0.026 * S, 0.024 * S],
            matFrame,
            { embed: 0.02 * S, radialSeg: 8, parent: turretYaw }
        );
        turretYaw.add(brace);
    }
    yokeArmGeo.dispose();
    trunnionCapGeo.dispose();

    // Operator Azimuth Control Box + Circular Gauge (Hero Asymmetry on Right Yoke -X)
    const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.20 * S, 0.018 * S, 2, 2.5));
    const ctrlBox = markNamedPart(makeMesh('sl_operator_control_box', ctrlBoxGeo, matFrame));
    ctrlBox.position.set(-(L.yokeHalfW + L.yokeArmW * 0.78), L.deckH + 0.36 * S, 0.05 * S);
    turretYaw.add(ctrlBox);
    ctrlBoxGeo.dispose();

    const gaugeDialGeo = makeLatheProfile([
        [0, 0],
        [0.078 * S, 0],
        [0.078 * S, 0.026 * S],
        [0.068 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 16);
    const gaugeDial = makeMesh('sl_azimuth_gauge_housing', gaugeDialGeo, matBrass);
    gaugeDial.rotation.z = Math.PI * 0.5;
    gaugeDial.position.set(-(L.yokeHalfW + L.yokeArmW * 0.78 + 0.065 * S), L.deckH + 0.38 * S, 0.05 * S);
    turretYaw.add(gaugeDial);
    gaugeDialGeo.dispose();
    mountSurfaceDecal('sl_azimuth_gauge_face', gaugeDial, matGauge, [0.122 * S, 0.122 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    // Optional Rear Auxiliary Power Pack & Elevation Handwheel
    if (L.hasPowerPack) {
        const packW = 0.42 * S;
        const packH = 0.30 * S;
        const packD = 0.24 * S;
        const packZ = -(L.rSlew * 0.82 + packD * 0.35);
        const packY = L.deckH + packH * 0.5 + 0.03 * S;
        const powerPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(packW, packH, packD, 0.024 * S, 2, 2.5));
        const powerPack = markNamedPart(makeMesh('sl_rear_power_pack', powerPackGeo, matArmor));
        powerPack.position.set(0, packY, packZ);
        turretYaw.add(powerPack);
        powerPackGeo.dispose();

        const ventPanelGeo = makeRecessedPanel(packW * 0.72, packH * 0.56, 0.036 * S, 0.024 * S, 0.018 * S, 0.008 * S, { face: '-z' });
        const ventPanel = makeMesh('sl_power_vent_recess', ventPanelGeo, matFrame);
        ventPanel.position.set(0, packY, packZ - packD * 0.5 - 0.008 * S);
        turretYaw.add(ventPanel);
        ventPanelGeo.dispose();

        const finGeo = makeRoundedBox(packW * 0.62, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.5);
        for (let f = 0; f < 3; f++) {
            const fin = makeMesh(`sl_power_fin_${f + 1}`, finGeo, matBrass);
            fin.position.set(0, packY - 0.05 * S + f * 0.05 * S, packZ - packD * 0.5 - 0.012 * S);
            turretYaw.add(fin);
        }
        finGeo.dispose();

        const cablePts = [
            [0.14 * S, packY + packH * 0.35, packZ + packD * 0.2],
            [0.24 * S, packY + packH * 0.52, packZ + packD * 0.55],
            [L.yokeHalfW * 0.88, L.deckH + 0.32 * S, -0.06 * S],
            [L.yokeHalfW * 0.94, L.trunnionRelY - 0.08 * S, -0.02 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, 0.024 * S, 14, 8);
        turretYaw.add(makeMesh('sl_armored_power_cable', cableGeo, matRubber));
        cableGeo.dispose();

        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.03 * S], [0.042 * S, 0.045 * S], [0, 0.045 * S]], 10);
        const beaconBase = makeMesh('sl_warning_beacon_base', beaconBaseGeo, matFrame);
        beaconBase.position.set(-packW * 0.32, packY + packH * 0.48, packZ);
        const beaconDome = makeMesh('sl_warning_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matBeacon, false);
        beaconDome.position.set(-packW * 0.32, packY + packH * 0.48 + 0.055 * S, packZ);
        turretYaw.add(beaconBase, beaconDome);
        beaconBaseGeo.dispose();

        const wheelPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [-(L.yokeHalfW + L.yokeArmW * 0.95), L.trunnionRelY, 0], {
            role: 'elevation_handwheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rHandwheel, 0.018 * S, 8, 18);
        rimGeo.rotateY(Math.PI * 0.5);
        wheelPivot.add(makeMesh('sl_handwheel_rim', rimGeo, matHandwheel));
        rimGeo.dispose();
        const spokeGeo = makeRoundedBox(0.02 * S, L.rHandwheel * 1.92, 0.022 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('sl_handwheel_spoke_1', spokeGeo, matFrame);
        const sp2 = makeMesh('sl_handwheel_spoke_2', spokeGeo, matFrame);
        sp2.rotation.x = Math.PI * 0.5;
        const crankKnob = makeMesh('sl_handwheel_crank', makeRoundedBox(0.075 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.5), matRubber);
        crankKnob.position.set(-0.04 * S, L.rHandwheel * 0.85, 0);
        wheelPivot.add(sp1, sp2, crankKnob);
        spokeGeo.dispose();
    }

    // ---- 3. Tilting Searchlight Drum Assembly (barrel_pitch_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionRelY, 0], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-68, 18] }
    }));
    const lampTiltOffset = makeOffsetGroup(barrelPitch, 'lamp_tilt_offset', { rot: [-0.36, 0, 0] });

    const drumSeg = lodSeg(24, 14);
    const drumOuterGeo = makeLatheProfile([
        [0, -L.drumHalfD - 0.10 * S],
        [L.rDrum * 0.58, -L.drumHalfD - 0.08 * S],
        [L.rDrum * 0.92, -L.drumHalfD + 0.02 * S],
        [L.rDrum, -L.drumHalfD + 0.09 * S],
        [L.rDrum, L.drumHalfD - 0.08 * S],
        [L.rDrum * 1.08, L.drumHalfD - 0.06 * S],
        [L.rDrum * 1.08, L.drumHalfD + 0.02 * S],
        [L.rLens, L.drumHalfD + 0.02 * S],
        [L.rLens, L.drumHalfD - 0.09 * S],
        [0, L.drumHalfD - 0.14 * S]
    ], drumSeg);
    drumOuterGeo.rotateX(Math.PI * 0.5);
    const drumOuter = markNamedPart(makeMesh('sl_lamp_drum_housing', drumOuterGeo, matArmor));
    lampTiltOffset.add(drumOuter);
    drumOuterGeo.dispose();

    const reflectorGeo = makeLatheProfile([
        [0, L.drumHalfD - 0.19 * S],
        [L.rLens * 0.54, L.drumHalfD - 0.16 * S],
        [L.rLens * 0.96, L.drumHalfD - 0.05 * S],
        [L.rLens * 0.96, L.drumHalfD - 0.04 * S],
        [0, L.drumHalfD - 0.18 * S]
    ], drumSeg);
    reflectorGeo.rotateX(Math.PI * 0.5);
    lampTiltOffset.add(makeMesh('sl_parabolic_reflector', reflectorGeo, matReflector));
    reflectorGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rDrum + 0.012 * S, 0.022 * S, 8, drumSeg);
    for (const bz of [-L.drumHalfD * 0.45, L.drumHalfD * 0.35]) {
        const band = makeMesh(`sl_drum_rib_${bz > 0 ? 'f' : 'b'}`, bandGeo, matFrame);
        band.position.set(0, 0, bz);
        lampTiltOffset.add(band);
    }
    bandGeo.dispose();

    const trunnionShaftGeo = makeLatheProfile([
        [0, -(L.yokeHalfW + 0.02 * S)],
        [0.052 * S, -(L.yokeHalfW + 0.02 * S)],
        [0.052 * S, L.yokeHalfW + 0.02 * S],
        [0, L.yokeHalfW + 0.02 * S]
    ], 12);
    trunnionShaftGeo.rotateZ(Math.PI * 0.5);
    lampTiltOffset.add(makeMesh('sl_trunnion_axle', trunnionShaftGeo, matFrame));
    trunnionShaftGeo.dispose();

    // Central Arc Emitter Core (core_pivot) + Spider Struts
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lampTiltOffset, [0, 0, L.drumHalfD - 0.10 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const emitterBulb = makeMesh('sl_arc_emitter_core', new THREE.SphereGeometry(L.rLens * 0.24, 12, 10), matGlow, false);
    const emitterCap = makeMesh('sl_arc_emitter_collar', makeLatheProfile([[0, -0.06 * S], [L.rLens * 0.18, -0.06 * S], [L.rLens * 0.16, 0.01 * S], [0, 0.01 * S]], 10), matBrass);
    emitterCap.rotation.x = Math.PI * 0.5;
    corePivot.add(emitterBulb, emitterCap);

    for (let s = 0; s < 3; s++) {
        const a = (s / 3) * Math.PI * 2 + Math.PI * 0.5;
        const strut = makeStrutBetween(
            `sl_emitter_spider_${s + 1}`,
            [0, 0, L.drumHalfD - 0.10 * S],
            [Math.cos(a) * L.rLens * 0.96, Math.sin(a) * L.rLens * 0.96, L.drumHalfD - 0.05 * S],
            [0.014 * S, 0.014 * S],
            matFrame,
            { embed: 0.015 * S, radialSeg: 6, parent: lampTiltOffset }
        );
        lampTiltOffset.add(strut);
    }

    // Convex Fresnel Lens + 6 Perimeter Bezel Latches
    const lensGeo = makeLatheProfile([
        [0, L.drumHalfD - 0.03 * S],
        [L.rLens * 0.98, L.drumHalfD - 0.03 * S],
        [L.rLens * 0.98, L.drumHalfD - 0.015 * S],
        [L.rLens * 0.55, L.drumHalfD + 0.025 * S],
        [0, L.drumHalfD + 0.042 * S]
    ], drumSeg);
    lensGeo.rotateX(Math.PI * 0.5);
    const lensMesh = markNamedPart(makeMesh('sl_fresnel_lens', lensGeo, matGlass, false));
    lampTiltOffset.add(lensMesh);
    lensGeo.dispose();

    const latchGeo = makeRoundedBox(0.045 * S, 0.07 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    for (let c = 0; c < 6; c++) {
        const a = (c / 6) * Math.PI * 2;
        const latch = makeMesh(`sl_bezel_latch_${c + 1}`, latchGeo, matBrass);
        latch.position.set(Math.cos(a) * (L.rDrum * 1.07), Math.sin(a) * (L.rDrum * 1.07), L.drumHalfD - 0.02 * S);
        latch.rotation.z = a;
        lampTiltOffset.add(latch);
    }
    latchGeo.dispose();

    // Top Heat-Vent Chimney + Back Inspection Hatch (Top-Down & Back-3/4 Polish)
    const chimneyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.12 * S, 0.26 * S, 0.02 * S, 2, 2.5));
    const chimney = markNamedPart(makeMesh('sl_top_vent_chimney', chimneyGeo, matFrame));
    chimney.position.set(0, L.rDrum + 0.035 * S, -0.02 * S);
    lampTiltOffset.add(chimney);
    chimneyGeo.dispose();

    const slatGeo = makeRoundedBox(0.24 * S, 0.018 * S, 0.036 * S, 0.004 * S, 1, 2.5);
    for (let v = 0; v < 3; v++) {
        const slat = makeMesh(`sl_vent_slat_${v + 1}`, slatGeo, matBrass);
        slat.position.set(0, L.rDrum + 0.095 * S, -0.09 * S + v * 0.07 * S);
        slat.rotation.x = 0.25;
        lampTiltOffset.add(slat);
    }
    slatGeo.dispose();

    const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.20 * S, 0.06 * S, 0.016 * S, 2, 2.5));
    const rearHatch = markNamedPart(makeMesh('sl_rear_service_hatch', rearHatchGeo, matFrame));
    rearHatch.position.set(0, 0, -(L.drumHalfD + 0.09 * S));
    lampTiltOffset.add(rearHatch);
    rearHatchGeo.dispose();
    mountSurfaceDecal('sl_rear_spec_plate', rearHatch, matRearPlate, [0.22 * S, 0.14 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: lampTiltOffset
    });

    const handlePts = [
        [-0.08 * S, -0.14 * S, -(L.drumHalfD + 0.08 * S)],
        [-0.08 * S, -0.14 * S, -(L.drumHalfD + 0.15 * S)],
        [0.08 * S, -0.14 * S, -(L.drumHalfD + 0.15 * S)],
        [0.08 * S, -0.14 * S, -(L.drumHalfD + 0.08 * S)]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.014 * S, 10, 6);
    lampTiltOffset.add(makeMesh('sl_rear_aim_handle', handleGeo, matBrass));
    handleGeo.dispose();

    // Asymmetric Left-Flank Optical Target-Finder Scope (+X, +Y)
    const scopeX = L.rDrum * 0.86;
    const scopeY = L.rDrum * 0.64;
    const scopeGeo = makeLatheProfile([
        [0, -0.16 * S],
        [L.rScope * 0.85, -0.16 * S],
        [L.rScope * 0.85, 0.10 * S],
        [L.rScope * 1.15, 0.12 * S],
        [L.rScope * 1.15, 0.20 * S],
        [0, 0.20 * S]
    ], 12);
    scopeGeo.rotateX(Math.PI * 0.5);
    const scopeMesh = markNamedPart(makeMesh('sl_target_finder_scope', scopeGeo, matFrame));
    scopeMesh.position.set(scopeX, scopeY, 0.04 * S);
    lampTiltOffset.add(scopeMesh);
    scopeGeo.dispose();

    const scopeLens = makeMesh('sl_scope_front_lens', new THREE.SphereGeometry(L.rScope * 0.92, 10, 8), matGlass, false);
    scopeLens.scale.set(1, 1, 0.35);
    scopeLens.position.set(scopeX, scopeY, 0.24 * S);
    lampTiltOffset.add(scopeLens);

    for (const sz of [-0.06 * S, 0.10 * S]) {
        const bracket = makeStrutBetween(
            `sl_scope_mount_${sz > 0 ? 'f' : 'b'}`,
            [L.rDrum * 0.62, L.rDrum * 0.52, sz],
            [scopeX, scopeY, sz],
            [0.018 * S, 0.018 * S],
            matBrass,
            { embed: 0.018 * S, radialSeg: 6, parent: lampTiltOffset }
        );
        lampTiltOffset.add(bracket);
    }

    // Optional Armored Protective Louver Grille & Top Roll-Bar Guard
    if (L.hasProtectiveGrille) {
        const guardRingGeo = new THREE.TorusGeometry(L.rLens * 1.03, 0.022 * S, 8, drumSeg);
        const guardRing = markNamedPart(makeMesh('sl_front_guard_ring', guardRingGeo, matFrame));
        guardRing.position.set(0, 0, L.drumHalfD + 0.055 * S);
        lampTiltOffset.add(guardRing);
        guardRingGeo.dispose();

        const louverCount = 4;
        for (let i = 0; i < louverCount; i++) {
            const frac = (i / (louverCount - 1)) * 2 - 1;
            const ly = frac * L.rLens * 0.68;
            const chord = Math.sqrt(Math.max(0.02, L.rLens * L.rLens * 1.04 - ly * ly)) * 2;
            const louverGeo = makeRoundedBox(chord, 0.02 * S, 0.044 * S, 0.005 * S, 1, 2.5);
            const louver = makeMesh(`sl_front_louver_${i + 1}`, louverGeo, matArmor);
            louver.position.set(0, ly, L.drumHalfD + 0.055 * S);
            louver.rotation.x = 0.18;
            lampTiltOffset.add(louver);
            louverGeo.dispose();
        }

        const crossBarGeo = makeRoundedBox(0.02 * S, L.rLens * 1.98, 0.024 * S, 0.005 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const bar = makeMesh(`sl_front_crossbar_${sx > 0 ? 'l' : 'r'}`, crossBarGeo, matFrame);
            bar.position.set(sx * L.rLens * 0.34, 0, L.drumHalfD + 0.072 * S);
            lampTiltOffset.add(bar);
        }
        crossBarGeo.dispose();

        const rollBarPts = [
            [-0.17 * S, L.rDrum - 0.02 * S, 0.10 * S],
            [-0.17 * S, L.rDrum + 0.15 * S, 0.10 * S],
            [0.17 * S, L.rDrum + 0.15 * S, 0.10 * S],
            [0.17 * S, L.rDrum - 0.02 * S, 0.10 * S]
        ];
        const rollBarGeo = makeTaperedTube(rollBarPts, 0.016 * S, 12, 8);
        lampTiltOffset.add(makeMesh('sl_top_rollbar_guard', rollBarGeo, matFrame));
        rollBarGeo.dispose();
    }

    // ---- 4. Sockets & Colliders ----
    addSocket('turret_muzzle', lampTiltOffset, [0, 0, L.drumHalfD + (L.hasProtectiveGrille ? 0.095 : 0.055) * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('port_a', animGroup, [0, L.pedestalPortY, -(L.rPedestal * 0.92 + 0.14 * S)], [0, Math.PI, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider(baseGroup, { name: 'col_searchlight_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_searchlight_yoke', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(lampTiltOffset, { name: 'col_searchlight_drum', type: 'box', parentNode: lampTiltOffset, layer: 'mechanism' });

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