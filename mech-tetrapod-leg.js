// Asset: mech_tetrapod_leg | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: rotary_mechanism (4-leg articulated tetrapod + waist slew turntable)
// Features: 4x buildMechanicalLeg + buildTelescopingPiston knee actuators, optional hover pods & knee shields, 512px unit decals.

export const meta = {
    id: 'mech_tetrapod_leg',
    name: 'Mech Tetrapod Leg',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'articulated_walker', 'rotating_turret', 'heavy_locomotion'],
    sceneTags: ['mech', 'tetrapod', 'walker', 'quadruped_mech', 'scifi', 'military', 'armored'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heavy_gunmetal', options: ['heavy_gunmetal', 'desert_siege', 'arctic_vanguard', 'crimson_valkyrie'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stanceWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasHoverPods: { type: 'boolean', group: 'structure', default: true },
        hasKneeShields: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heavy Tetrapod',
            values: { colorway: 'heavy_gunmetal', accentColor: '', stanceWidth: 1.0, hasHoverPods: true, hasKneeShields: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Recon Legs',
            values: { colorway: 'desert_siege', accentColor: '', stanceWidth: 0.85, hasHoverPods: false, hasKneeShields: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Fortress Quad Base',
            values: { colorway: 'crimson_valkyrie', accentColor: '', stanceWidth: 1.2, hasHoverPods: true, hasKneeShields: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Hover Mode',
            values: { colorway: 'arctic_vanguard', accentColor: '#00E5FF', stanceWidth: 1.05, hasHoverPods: true, hasKneeShields: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Siege Anchored Stance',
            values: { colorway: 'desert_siege', accentColor: '#FF9E2C', stanceWidth: 1.15, hasHoverPods: false, hasKneeShields: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mech_upper_torso_core', 'mech_railgun_arm', 'mech_hangar_gantry', 'scifi_energy_cell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        buildMechanicalLeg, buildTelescopingPiston, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heavy_gunmetal', 'desert_siege', 'arctic_vanguard', 'crimson_valkyrie'], 'heavy_gunmetal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stanceWidth = clamp(options.stanceWidth, 0.85, 1.2, 1.0);
    const hasHoverPods = options.hasHoverPods !== undefined ? Boolean(options.hasHoverPods) : true;
    const hasKneeShields = options.hasKneeShields !== undefined ? Boolean(options.hasKneeShields) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stanceWidth, hasHoverPods, hasKneeShields, nightMode, scale: S });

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
        heavy_gunmetal: { armor: '#4E5866', alt: '#373F4A', frame: '#252A32', chrome: '#C2CEDB', rubber: '#22262C', glow: '#FF9E2C' },
        desert_siege: { armor: '#B89B72', alt: '#7D6A4E', frame: '#32353B', chrome: '#C9B382', rubber: '#262421', glow: '#FF7A1A' },
        arctic_vanguard: { armor: '#DCE5EE', alt: '#7D8E9E', frame: '#2E3640', chrome: '#CFDCE8', rubber: '#252B33', glow: '#00E5FF' },
        crimson_valkyrie: { armor: '#AD313B', alt: '#424752', frame: '#22262E', chrome: '#D4A24C', rubber: '#1F2228', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.heavy_gunmetal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stanceWidth,
        hipY: 1.12 * S,
        pelvisW: 1.12 * S,
        pelvisH: 0.44 * S,
        pelvisD: 1.22 * S,
        deckW: 0.94 * S,
        deckH: 0.14 * S,
        deckD: 1.02 * S,
        rCoxa: 0.64 * S,
        rKnee: 1.22 * S * stanceWidth,
        rFoot: 1.62 * S * stanceWidth,
        kneeY: 0.36 * S,
        footSoleH: 0.07 * S,
        footPadY: -1.12 * S + 0.10 * S,
        rSlew: 0.42 * S,
        turretY: 0.38 * S,
        rBarrel: 0.058 * S,
        barrelLen: 0.78 * S,
        rThruster: 0.11 * S
    });

    const matArmor = makeMat('mat_tetrapod_armor', 'primary_surface', {
        color: pal.armor,
        roughness: clamp(roleProfile.roughnessLadder?.armorOrPaint ?? 0.26, 0.22, 0.30, 0.26),
        metalness: 0.24,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matArmorAlt = makeMat('mat_tetrapod_armor_alt', 'secondary_trim', {
        color: pal.alt,
        roughness: 0.34,
        metalness: 0.18,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matFrame = makeMat('mat_tetrapod_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: clamp(roleProfile.roughnessLadder?.innerFrame ?? 0.44, 0.40, 0.48, 0.44),
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_tetrapod_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: clamp(roleProfile.roughnessLadder?.chromePiston ?? 0.18, 0.16, 0.24, 0.18),
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_tetrapod_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_tetrapod_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDecalGlacis = makeCanvasDecal('mat_tetrapod_decal_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8EEF5';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#FF9E2C';
        for (let i = 0; i < 6; i++) {
            const x0 = 42 + i * 74;
            ctx.beginPath();
            ctx.moveTo(x0, h - 78);
            ctx.lineTo(x0 + 36, h - 78);
            ctx.lineTo(x0 + 54, h - 42);
            ctx.lineTo(x0 + 18, h - 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 110px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TP-04', w * 0.5, h * 0.36, w - 96);
        ctx.font = 'bold 42px monospace';
        ctx.fillStyle = '#D4DCE6';
        ctx.fillText('QUAD-DRIVE', w * 0.5, h * 0.62, w - 96);
    }, { size: 512, roughness: 0.42, metalness: 0.08 });

    const matDecalRing = makeCanvasDecal('mat_tetrapod_decal_ring', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B33';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#8FA0B2';
        ctx.lineWidth = 6;
        for (let i = 0; i < 12; i++) {
            const a = (i * Math.PI) / 6;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.31, cy + Math.sin(a) * w * 0.31);
            ctx.lineTo(cx + Math.cos(a) * w * 0.39, cy + Math.sin(a) * w * 0.39);
            ctx.stroke();
        }
        ctx.fillStyle = '#EBF2F8';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TORSO LOCK', cx, cy - 26, w * 0.56);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 40px monospace';
        ctx.fillText('4X-QUAD', cx, cy + 34, w * 0.52);
    }, { size: 512, clipCircle: true, roughness: 0.36, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heavy_gunmetal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tetrapod_armor) matByName.mat_tetrapod_armor.color.set(p.armor);
        if (matByName.mat_tetrapod_armor_alt) matByName.mat_tetrapod_armor_alt.color.set(p.alt);
        if (matByName.mat_tetrapod_frame) matByName.mat_tetrapod_frame.color.set(p.frame);
        if (matByName.mat_tetrapod_chrome) matByName.mat_tetrapod_chrome.color.set(p.chrome);
        if (matByName.mat_tetrapod_rubber) matByName.mat_tetrapod_rubber.color.set(p.rubber);
        if (matByName.mat_tetrapod_glow) {
            matByName.mat_tetrapod_glow.color.set(g);
            setDayEmissive(matByName.mat_tetrapod_glow, g, 0.35);
            setNightEmissive(matByName.mat_tetrapod_glow, g, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-15, 15], z: [-12, 12] }
    }));

    const pelvisCore = markNamedPart(makeMesh(
        'pelvis_core_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW, L.pelvisH, L.pelvisD, 0.06 * S, 2, 2.55)),
        matArmor
    ));
    chassisPivot.add(pelvisCore);

    const upperDeck = makeMesh(
        'pelvis_upper_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.55)),
        matArmorAlt
    );
    upperDeck.position.set(0, L.pelvisH * 0.5 + L.deckH * 0.32, 0);
    chassisPivot.add(upperDeck);

    const underPan = makeMesh(
        'pelvis_belly_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW * 0.78, 0.12 * S, L.pelvisD * 0.82, 0.03 * S, 2, 2.5)),
        matFrame
    );
    underPan.position.set(0, -L.pelvisH * 0.5 - 0.03 * S, 0);
    chassisPivot.add(underPan);

    const frontCodpiece = markNamedPart(makeMesh(
        'front_pelvic_glacis',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 0.24 * S, 0.04 * S, 2, 2.55, 0.82)),
        matArmorAlt
    ));
    frontCodpiece.position.set(0, -0.05 * S, L.pelvisD * 0.5 + 0.06 * S);
    chassisPivot.add(frontCodpiece);

    const frontSensorBay = makeMesh(
        'front_lidar_bay',
        makeRecessedPanel(0.36 * S, 0.11 * S, 0.09 * S, 0.02 * S, 0.04 * S, 0.008 * S),
        matFrame
    );
    frontSensorBay.position.set(0, 0.14 * S, L.pelvisD * 0.5 + 0.01 * S);
    chassisPivot.add(frontSensorBay);

    const frontSensorStrip = makeMesh(
        'front_lidar_optic',
        makeRoundedBox(0.28 * S, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.5),
        matGlow,
        false
    );
    frontSensorStrip.position.set(0, 0.14 * S, L.pelvisD * 0.5 + 0.045 * S);
    chassisPivot.add(frontSensorStrip);

    mountSurfaceDecal('decal_front_glacis', frontCodpiece, matDecalGlacis, [0.34 * S, 0.22 * S], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const rearReactor = markNamedPart(makeMesh(
        'rear_reactor_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.38 * S, 0.32 * S, 0.045 * S, 2, 2.55)),
        matArmorAlt
    ));
    rearReactor.position.set(0, 0.01 * S, -L.pelvisD * 0.5 - 0.12 * S);
    chassisPivot.add(rearReactor);

    const rearLouvers = makeMesh(
        'rear_exhaust_louvers',
        makeRecessedPanel(0.56 * S, 0.16 * S, 0.08 * S, 0.022 * S, 0.035 * S, 0.008 * S),
        matFrame
    );
    rearLouvers.rotation.y = Math.PI;
    rearLouvers.position.set(0, 0.08 * S, -L.pelvisD * 0.5 - 0.27 * S);
    chassisPivot.add(rearLouvers);

    const nozzleProfile = [
        [0, 0],
        [L.rThruster * 0.65, 0],
        [L.rThruster * 0.85, 0.05 * S],
        [L.rThruster, 0.18 * S],
        [L.rThruster * 0.72, 0.18 * S],
        [0, 0.12 * S]
    ];
    for (const [idx, sgn] of [-1, 1].entries()) {
        const bell = makeMesh(`rear_vernier_bell_${idx + 1}`, makeLatheProfile(nozzleProfile, 14), matFrame);
        bell.rotation.x = -Math.PI * 0.5;
        bell.position.set(sgn * 0.22 * S, -0.09 * S, -L.pelvisD * 0.5 - 0.24 * S);
        chassisPivot.add(bell);

        const core = makeMesh(
            `rear_vernier_core_${idx + 1}`,
            makeLatheProfile([[0, 0], [L.rThruster * 0.52, 0], [L.rThruster * 0.42, 0.06 * S], [0, 0.06 * S]], 12),
            matGlow,
            false
        );
        core.rotation.x = -Math.PI * 0.5;
        core.position.set(sgn * 0.22 * S, -0.09 * S, -L.pelvisD * 0.5 - 0.34 * S);
        chassisPivot.add(core);
    }

    const accumTank = makeMesh(
        'asym_hydraulic_accumulator',
        makeLatheProfile([[0, -0.22 * S], [0.095 * S, -0.22 * S], [0.105 * S, -0.17 * S], [0.105 * S, 0.17 * S], [0.095 * S, 0.22 * S], [0, 0.22 * S]], 12),
        matChrome
    );
    accumTank.rotation.x = Math.PI * 0.5;
    accumTank.position.set(L.pelvisW * 0.5 + 0.08 * S, -0.04 * S, -0.04 * S);
    chassisPivot.add(accumTank);

    const accumConduit = makeMesh(
        'asym_hydraulic_hose',
        makeTaperedTube([
            [L.pelvisW * 0.5 + 0.08 * S, -0.04 * S, -0.24 * S],
            [L.pelvisW * 0.5 + 0.06 * S, -0.10 * S, -0.44 * S],
            [0.34 * S, -0.08 * S, -L.pelvisD * 0.5 - 0.12 * S]
        ], 0.026 * S, 10, 8),
        matRubber
    );
    chassisPivot.add(accumConduit);

    const commsBox = makeMesh(
        'asym_telemetry_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.20 * S, 0.34 * S, 0.025 * S, 2, 2.55)),
        matFrame
    );
    commsBox.position.set(-L.pelvisW * 0.5 - 0.05 * S, -0.02 * S, 0.02 * S);
    chassisPivot.add(commsBox);

    const commsLed = makeMesh(
        'asym_telemetry_led',
        makeRoundedBox(0.03 * S, 0.04 * S, 0.12 * S, 0.006 * S, 1, 2.4),
        matGlow,
        false
    );
    commsLed.position.set(-L.pelvisW * 0.5 - 0.12 * S, 0.04 * S, 0.02 * S);
    chassisPivot.add(commsLed);

    let sampleLegLen = 1.25 * S;
    const legConfigs = [
        ['l', 1, 48],
        ['l', 2, 132],
        ['r', 1, -48],
        ['r', 2, -132]
    ];

    const legColliders = [];
    for (const [side, idx, degA] of legConfigs) {
        const rad = (degA * Math.PI) / 180;
        const sx = Math.sin(rad);
        const cz = Math.cos(rad);
        const tag = `${side}${idx}`;

        const leg = buildMechanicalLeg(`leg_${tag}`, chassisPivot, {
            coxaPos: [sx * L.rCoxa, -0.05 * S, cz * L.rCoxa],
            kneePos: [sx * L.rKnee, L.kneeY, cz * L.rKnee],
            footPos: [sx * L.rFoot, L.footPadY, cz * L.rFoot]
        });
        sampleLegLen = leg.legLength;

        const coxaDrum = makeMesh(
            `coxa_drum_${tag}`,
            makeLatheProfile([[0, -0.11 * S], [0.11 * S, -0.11 * S], [0.125 * S, -0.07 * S], [0.125 * S, 0.07 * S], [0.11 * S, 0.11 * S], [0, 0.11 * S]], 12),
            matFrame
        );
        coxaDrum.rotation.z = Math.PI * 0.5;
        const coxaYoke = makeMesh(
            `coxa_yoke_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.26 * S, 0.035 * S, 2, 2.55)),
            matArmorAlt
        );
        coxaYoke.position.set(0, 0.03 * S, 0.02 * S);
        leg.coxaPivot.add(coxaDrum, coxaYoke);

        for (const strutX of [-0.055 * S, 0.055 * S]) {
            makeStrutBetween(
                `femur_strut_${tag}_${strutX > 0 ? 'a' : 'b'}`,
                [strutX, 0, 0],
                [strutX, leg.femurEndLocal[1], leg.femurEndLocal[2]],
                [0.044 * S, 0.038 * S],
                matFrame,
                { parent: leg.femurHost }
            );
        }

        const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
        const femurCowl = makeMesh(
            `femur_cowl_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.18 * S, leg.femurLength * 0.76, 0.035 * S, 2, 2.55)),
            matArmor
        );
        femurCowl.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.055 * S, leg.femurEndLocal[2] * 0.5);
        femurCowl.rotation.x = femurPitch;
        leg.femurHost.add(femurCowl);

        if (hasHoverPods) {
            const podSide = side === 'l' ? 1 : -1;
            const hoverPod = makeMesh(
                `hover_pod_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.20 * S, 0.34 * S, 0.03 * S, 2, 2.55)),
                matArmorAlt
            );
            hoverPod.position.set(podSide * 0.16 * S, leg.femurEndLocal[1] * 0.52 - 0.02 * S, leg.femurEndLocal[2] * 0.52);
            hoverPod.rotation.x = femurPitch;
            leg.femurHost.add(hoverPod);

            const hoverNozzle = makeMesh(
                `hover_nozzle_${tag}`,
                makeLatheProfile([[0, 0], [0.068 * S, 0], [0.082 * S, -0.09 * S], [0.058 * S, -0.09 * S], [0, -0.05 * S]], 10),
                matFrame
            );
            hoverNozzle.position.set(podSide * 0.16 * S, leg.femurEndLocal[1] * 0.52 - 0.10 * S, leg.femurEndLocal[2] * 0.52);
            leg.femurHost.add(hoverNozzle);

            const hoverCore = makeMesh(
                `hover_glow_${tag}`,
                makeLatheProfile([[0, 0], [0.045 * S, 0], [0.036 * S, -0.04 * S], [0, -0.04 * S]], 10),
                matGlow,
                false
            );
            hoverCore.position.set(podSide * 0.16 * S, leg.femurEndLocal[1] * 0.52 - 0.16 * S, leg.femurEndLocal[2] * 0.52);
            leg.femurHost.add(hoverCore);
        }

        const kneeDrum = makeMesh(
            `knee_drum_${tag}`,
            makeLatheProfile([[0, -0.13 * S], [0.11 * S, -0.13 * S], [0.125 * S, -0.09 * S], [0.125 * S, 0.09 * S], [0.11 * S, 0.13 * S], [0, 0.13 * S]], 12),
            matFrame
        );
        kneeDrum.rotation.z = Math.PI * 0.5;
        const kneeCap = makeMesh(
            `knee_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.24 * S, 0.04 * S, 2, 2.55)),
            matArmor
        );
        kneeCap.position.set(0, 0.05 * S, 0.04 * S);
        leg.kneePivot.add(kneeDrum, kneeCap);

        if (hasKneeShields) {
            const shield = makeMesh(
                `knee_shield_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.10 * S, 0.03 * S, 2, 2.55, 0.85)),
                matArmorAlt
            );
            shield.position.set(0, 0.07 * S, 0.17 * S);
            shield.rotation.x = -0.16;
            leg.kneePivot.add(shield);

            for (const eraX of [-0.07 * S, 0.07 * S]) {
                const era = makeMesh(
                    `knee_era_${tag}_${eraX > 0 ? 'a' : 'b'}`,
                    bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.11 * S, 0.045 * S, 0.012 * S, 1, 2.5)),
                    matArmor
                );
                era.position.set(eraX, 0.05 * S, 0.22 * S);
                era.rotation.x = -0.16;
                leg.kneePivot.add(era);
            }

            const shieldLed = makeMesh(
                `knee_led_${tag}`,
                makeRoundedBox(0.08 * S, 0.028 * S, 0.03 * S, 0.005 * S, 1, 2.4),
                matGlow,
                false
            );
            shieldLed.position.set(0, 0.18 * S, 0.20 * S);
            shieldLed.rotation.x = -0.16;
            leg.kneePivot.add(shieldLed);
        }

        makeStrutBetween(`tibia_strut_${tag}`, [0, 0, 0], leg.footEndLocal, [0.082 * S, 0.062 * S], matFrame, { parent: leg.kneePivot });

        const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
        const tibiaGreave = makeMesh(
            `tibia_greave_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, leg.tibiaLength * 0.58, 0.18 * S, 0.032 * S, 2, 2.55, 1.15)),
            matArmor
        );
        tibiaGreave.position.set(leg.footEndLocal[0] * 0.48, leg.footEndLocal[1] * 0.48, leg.footEndLocal[2] * 0.48 + 0.06 * S);
        tibiaGreave.rotation.x = -tibiaTilt;

        const calfFin = makeMesh(
            `tibia_calf_fin_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, leg.tibiaLength * 0.42, 0.14 * S, 0.02 * S, 2, 2.55)),
            matArmorAlt
        );
        calfFin.position.set(leg.footEndLocal[0] * 0.42, leg.footEndLocal[1] * 0.42, leg.footEndLocal[2] * 0.42 - 0.08 * S);
        calfFin.rotation.x = -tibiaTilt;

        const fx = leg.footEndLocal[0];
        const fy = leg.footEndLocal[1];
        const fz = leg.footEndLocal[2];

        const ankleBlock = makeMesh(
            `ankle_block_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.28 * S, 0.03 * S, 2, 2.5)),
            matFrame
        );
        ankleBlock.position.set(fx, fy + 0.01 * S, fz);

        const rubberSole = makeMesh(
            `foot_sole_${tag}`,
            makeRoundedBox(0.30 * S, L.footSoleH, 0.38 * S, 0.018 * S, 2, 2.4),
            matRubber
        );
        rubberSole.position.set(fx, fy - 0.065 * S, fz + 0.02 * S);

        const toeL = makeMesh(
            `foot_toe_a_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.19 * S, 0.02 * S, 2, 2.5)),
            matArmor
        );
        toeL.position.set(fx + 0.085 * S, fy - 0.04 * S, fz + 0.17 * S);
        toeL.rotation.y = 0.18;

        const toeR = makeMesh(
            `foot_toe_b_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.19 * S, 0.02 * S, 2, 2.5)),
            matArmor
        );
        toeR.position.set(fx - 0.085 * S, fy - 0.04 * S, fz + 0.17 * S);
        toeR.rotation.y = -0.18;

        const heelSpur = makeMesh(
            `foot_heel_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.08 * S, 0.16 * S, 0.02 * S, 2, 2.5)),
            matArmorAlt
        );
        heelSpur.position.set(fx, fy - 0.042 * S, fz - 0.15 * S);

        leg.kneePivot.add(tibiaGreave, calfFin, ankleBlock, rubberSole, toeL, toeR, heelSpur);

        buildTelescopingPiston(
            `knee_piston_${tag}`,
            leg.femurHost,
            [0, leg.femurEndLocal[1] * 0.44 - 0.09 * S, leg.femurEndLocal[2] * 0.44],
            leg.kneePivot,
            [0, leg.footEndLocal[1] * 0.36, leg.footEndLocal[2] * 0.36],
            [0.04 * S, 0.024 * S],
            { cylinder: matFrame, rod: matChrome }
        );

        legColliders.push({ tag, node: leg.kneePivot });
    }

    const slewRing = makeMesh(
        'waist_slew_ring',
        makeLatheProfile([
            [0, 0],
            [L.rSlew, 0],
            [L.rSlew, 0.055 * S],
            [L.rSlew * 0.88, 0.095 * S],
            [0, 0.095 * S]
        ], 20),
        matFrame
    );
    slewRing.position.set(0, L.pelvisH * 0.5 + L.deckH * 0.72, 0);
    chassisPivot.add(slewRing);

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const waistBase = markNamedPart(makeMesh(
        'waist_turntable_housing',
        makeLatheProfile([
            [0, 0],
            [L.rSlew * 0.94, 0],
            [L.rSlew * 0.98, 0.06 * S],
            [L.rSlew * 0.86, 0.16 * S],
            [0, 0.16 * S]
        ], 20),
        matArmor
    ));
    turretYaw.add(waistBase);

    const couplingPlate = makeMesh(
        'waist_coupling_plate',
        makeLatheProfile([[0, 0], [L.rSlew * 0.64, 0], [L.rSlew * 0.64, 0.045 * S], [0, 0.045 * S]], 16),
        matFrame
    );
    couplingPlate.position.set(0, 0.155 * S, 0);
    turretYaw.add(couplingPlate);

    mountSurfaceDecal('decal_waist_coupling', couplingPlate, matDecalRing, [L.rSlew * 1.08, L.rSlew * 1.08], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2 + Math.PI / 4;
        const lug = makeMesh(
            `waist_lock_lug_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.08 * S, 0.14 * S, 0.018 * S, 1, 2.5)),
            matChrome
        );
        lug.position.set(Math.sin(a) * L.rSlew * 0.72, 0.18 * S, Math.cos(a) * L.rSlew * 0.72);
        lug.rotation.y = a;
        turretYaw.add(lug);
    }

    const opticPod = makeMesh(
        'waist_optic_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.24 * S, 0.025 * S, 2, 2.55)),
        matArmorAlt
    );
    opticPod.position.set(L.rSlew * 0.74, 0.12 * S, 0.14 * S);
    const opticLens = makeMesh(
        'waist_optic_lens',
        makeRoundedBox(0.11 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.4),
        matGlow,
        false
    );
    opticLens.position.set(L.rSlew * 0.74, 0.12 * S, 0.26 * S);
    turretYaw.add(opticPod, opticLens);

    const gunCradle = makeMesh(
        'coax_gun_cradle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.24 * S, 0.025 * S, 2, 2.55)),
        matFrame
    );
    gunCradle.position.set(-L.rSlew * 0.78, 0.12 * S, 0.10 * S);
    turretYaw.add(gunCradle);

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [-L.rSlew * 0.78, 0.14 * S, 0.20 * S], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 6] }
    }));

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-0.14 * S, 0] }
    }));

    const receiver = makeMesh(
        'coax_receiver',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.28 * S, 0.024 * S, 2, 2.55)),
        matArmorAlt
    );
    receiver.position.set(0, 0, 0.10 * S);
    recoilPivot.add(receiver);

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel, 0],
        [L.rBarrel * 0.78, L.barrelLen * 0.85],
        [L.rBarrel * 1.05, L.barrelLen * 0.88],
        [L.rBarrel * 1.05, L.barrelLen],
        [0, L.barrelLen]
    ], 12);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = makeMesh('coax_autocannon_barrel', barrelGeo, matChrome);
    barrelMesh.position.set(0, 0, 0.18 * S);
    recoilPivot.add(barrelMesh);

    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.18 * S + L.barrelLen + 0.03 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('top_stack', turretYaw, [0, 0.205 * S, 0], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });
    addSocket('thruster_fx_1', chassisPivot, [-0.22 * S, -0.09 * S, -L.pelvisD * 0.5 - 0.42 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [0.22 * S, -0.09 * S, -L.pelvisD * 0.5 - 0.42 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(chassisPivot, { name: 'col_tetrapod_chassis', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretYaw, { name: 'col_waist_turntable', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    for (const item of legColliders) {
        addAutoCollider(item.node, { name: `col_leg_${item.tag}`, type: 'box', parentNode: item.node, layer: 'mechanism' });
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
        rigMetrics: {
            legLength: Number(sampleLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            stridePhaseCount: 4
        }
    });
}