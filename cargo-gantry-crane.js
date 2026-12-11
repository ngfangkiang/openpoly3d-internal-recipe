// Asset: cargo_gantry_crane | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Features: A-frame portal gantry, rail bogies, sliding trolley, spinning hoist drum & cable reel, optional cab & ISO container

export const meta = {
    id: 'cargo_gantry_crane',
    name: 'Cargo Gantry Crane',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'overhead_hoist', 'pipe_ports'],
    sceneTags: ['crane', 'gantry', 'cargo', 'port', 'container', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'port_amber', options: ['port_amber', 'maritime_crimson', 'harbor_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spanWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasOperatorCab: { type: 'boolean', group: 'structure', default: true },
        hasCargoContainer: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Port Amber Loaded',
            values: { colorway: 'port_amber', accentColor: '', spanWidth: 1.0, hasOperatorCab: true, hasCargoContainer: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Unloaded Frame',
            values: { colorway: 'harbor_cobalt', accentColor: '', spanWidth: 0.85, hasOperatorCab: false, hasCargoContainer: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Wide Span Heavy Lifter',
            values: { colorway: 'maritime_crimson', accentColor: '', spanWidth: 1.2, hasOperatorCab: true, hasCargoContainer: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Operations',
            values: { colorway: 'port_amber', accentColor: '#00E5FF', spanWidth: 1.05, hasOperatorCab: true, hasCargoContainer: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Ready Spreader',
            values: { colorway: 'maritime_crimson', accentColor: '#FF9E2C', spanWidth: 1.1, hasOperatorCab: true, hasCargoContainer: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['shipping_container_40ft', 'port_reach_stacker', 'dockside_bollard_rack', 'harbor_control_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['port_amber', 'maritime_crimson', 'harbor_cobalt'], 'port_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spanWidth = clamp(options.spanWidth, 0.85, 1.2, 1.0);
    const hasOperatorCab = options.hasOperatorCab !== undefined ? Boolean(options.hasOperatorCab) : true;
    const hasCargoContainer = options.hasCargoContainer !== undefined ? Boolean(options.hasCargoContainer) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spanWidth, hasOperatorCab, hasCargoContainer, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        port_amber: { primary: '#E59A1A', trim: '#2E3540', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#22262E', container: '#276887', glow: '#FF9E2C' },
        maritime_crimson: { primary: '#C43A3B', trim: '#2C323C', metal: '#C2CCD6', brass: '#D8A852', rubber: '#20242C', container: '#2D6A4F', glow: '#FF5A36' },
        harbor_cobalt: { primary: '#2B64B8', trim: '#323A46', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#232830', container: '#B8542C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.port_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = 1.95 * spanWidth * S;
    const L = strictLayout({
        S,
        halfSpan,
        bridgeLen: (halfSpan * 2) + 0.96 * S,
        sillLen: 2.08 * S,
        sillW: 0.34 * S,
        sillH: 0.28 * S,
        sillY: 0.34 * S,
        rWheel: 0.14 * S,
        wheelZ: 0.68 * S,
        legFootZ: 0.78 * S,
        legTopZ: 0.34 * S,
        bridgeY: 3.12 * S,
        girderH: 0.34 * S,
        girderW: 0.20 * S,
        girderZ: 0.34 * S,
        railTopY: 3.32 * S,
        trolleyW: 0.96 * S,
        trolleyD: 0.92 * S,
        trolleyTravel: Math.max(0.45 * S, halfSpan - 0.72 * S),
        rDrum: 0.16 * S,
        rReel: 0.24 * S,
        rSheave: 0.085 * S,
        spreaderY: -1.18 * S,
        spreaderW: 1.56 * S,
        spreaderD: 0.68 * S,
        spreaderH: 0.15 * S,
        contW: 1.62 * S,
        contH: 0.76 * S,
        contD: 0.72 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matPaint = makeMat('mat_crane_paint', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.26, hdrMetalness: 0.46,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matDarkSteel = makeMat('mat_crane_steel', 'secondary_trim', {
        color: pal.trim, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'metal', weathering: 'subtle'
    });
    const matMachined = makeMat('mat_crane_machined', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDrumX = makeMat('mat_crane_drum_x', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matWheelX = makeMat('mat_crane_wheel_x', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_crane_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matContainer = makeMat('mat_crane_container', 'cloth_accent', {
        color: pal.container, roughness: 0.54, metalness: 0.20, hdrMetalness: 0.36,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_crane_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.port_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_paint) matByName.mat_crane_paint.color.set(p.primary);
        if (matByName.mat_crane_steel) matByName.mat_crane_steel.color.set(p.trim);
        if (matByName.mat_crane_drum_x) matByName.mat_crane_drum_x.color.set(p.brass);
        if (matByName.mat_crane_container) matByName.mat_crane_container.color.set(p.container);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(g);
            setDayEmissive(matByName.mat_crane_beacon, g, 0.28);
            setNightEmissive(matByName.mat_crane_beacon, g, 1.55);
        }
    });

    const matStencilBridge = makeCanvasDecal('mat_crane_bridge_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        const stripeW = 28;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h);
            ctx2d.lineTo(sx + stripeW, h);
            ctx2d.lineTo(sx + stripeW + h * 0.45, 0);
            ctx2d.lineTo(sx + h * 0.45, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.12, h * 0.14, w * 0.76, h * 0.72);
        ctx2d.strokeStyle = '#F2B705';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.12, h * 0.14, w * 0.76, h * 0.72);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GANTRY-04 · 40T MAX', w * 0.5, h * 0.52, w * 0.70);
    }, { width: 512, height: 128, roughness: 0.48 });

    const matGaugeDial = makeCanvasDecal('mat_crane_load_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 0.85, Math.PI * 1.75);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, Math.PI * 1.75, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });

    const matHazardStripe = makeCanvasDecal('mat_crane_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A1E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        for (let sx = -h; sx < w + h; sx += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h);
            ctx2d.lineTo(sx + 24, h);
            ctx2d.lineTo(sx + 24 + h * 0.6, 0);
            ctx2d.lineTo(sx + h * 0.6, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 64, roughness: 0.50 });

    const matContainerLabel = makeCanvasDecal('mat_crane_cont_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18222C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OP3D CARGO', w * 0.5, h * 0.42, w * 0.84);
        ctx2d.fillStyle = '#F2B705';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('40FT · 30.5T', w * 0.5, h * 0.74, w * 0.80);
    }, { width: 512, height: 192, roughness: 0.52 });

    // --- 1. Rail Bogie Sills, Flanged Rail Wheels & A-Frame Portal Legs ---
    const wheelGeo = makeLatheProfile([
        [0, -0.075 * S], [L.rWheel * 1.12, -0.075 * S], [L.rWheel * 1.12, -0.052 * S],
        [L.rWheel, -0.048 * S], [L.rWheel, 0.048 * S],
        [L.rWheel * 1.12, 0.052 * S], [L.rWheel * 1.12, 0.075 * S], [0, 0.075 * S]
    ], 16);
    wheelGeo.rotateZ(Math.PI * 0.5);

    const railPadGeo = makeRoundedBox(0.38 * S, 0.06 * S, L.sillLen + 0.24 * S, 0.014 * S, 2, 2.4);
    const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sillW, L.sillH, L.sillLen, 0.032 * S, 2, L.smooth));
    const bogieBoxGeo = makeRoundedBox(L.sillW + 0.06 * S, 0.20 * S, 0.44 * S, 0.022 * S, 2, 2.4);
    const bumperGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.11 * S, 0.025 * S, 2, 2.3);
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 1.06 * S, 0.026 * S, 2, L.smooth));

    const leftLegNodes = [];
    const rightLegNodes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.halfSpan;
        const sideArr = sgn > 0 ? leftLegNodes : rightLegNodes;

        const railPad = makeMesh(`gantry_rail_tie_${tag}`, railPadGeo, matRubber);
        railPad.position.set(sx, 0.03 * S, 0);
        animGroup.add(railPad);
        sideArr.push(railPad);

        const railBar = makeMesh(`gantry_rail_bar_${tag}`, makeRoundedBox(0.10 * S, 0.05 * S, L.sillLen + 0.18 * S, 0.01 * S, 1, 2.5), matMachined);
        railBar.position.set(sx, 0.075 * S, 0);
        animGroup.add(railBar);

        const sill = markNamedPart(makeMesh(`gantry_sill_${tag}`, sillGeo, matDarkSteel));
        sill.position.set(sx, L.sillY, 0);
        animGroup.add(sill);
        sideArr.push(sill);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const bogie = makeMesh(`gantry_bogie_${tag}_${zTag}`, bogieBoxGeo, matPaint);
            bogie.position.set(sx, L.sillY - 0.12 * S, sz * L.wheelZ);
            animGroup.add(bogie);

            const wh = makeMesh(`gantry_bogie_wheel_${tag}_${zTag}`, wheelGeo, matWheelX);
            wh.position.set(sx, 0.095 * S + L.rWheel * 0.72, sz * L.wheelZ);
            animGroup.add(wh);

            const bumper = makeMesh(`gantry_bumper_${tag}_${zTag}`, bumperGeo, matRubber);
            bumper.position.set(sx, L.sillY - 0.02 * S, sz * (L.sillLen * 0.5 + 0.045 * S));
            animGroup.add(bumper);
        }

        const legF = markNamedPart(makeStrutBetween(
            `gantry_leg_${tag}_f`,
            [sx, L.sillY + 0.10 * S, L.legFootZ],
            [sx, L.bridgeY - 0.10 * S, L.legTopZ],
            [0.105 * S, 0.095 * S], matPaint, { embed: 0.04 * S, radialSeg: 10, parent: animGroup }
        ));
        const legB = markNamedPart(makeStrutBetween(
            `gantry_leg_${tag}_b`,
            [sx, L.sillY + 0.10 * S, -L.legFootZ],
            [sx, L.bridgeY - 0.10 * S, -L.legTopZ],
            [0.105 * S, 0.095 * S], matPaint, { embed: 0.04 * S, radialSeg: 10, parent: animGroup }
        ));
        sideArr.push(legF, legB);

        const midY = (L.sillY + L.bridgeY) * 0.52;
        const midZ = (L.legFootZ + L.legTopZ) * 0.5;
        makeStrutBetween(
            `gantry_tie_mid_${tag}`,
            [sx, midY, -midZ], [sx, midY, midZ],
            0.058 * S, matDarkSteel, { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `gantry_diag_a_${tag}`,
            [sx + 0.012 * S, L.sillY + 0.22 * S, -L.legFootZ * 0.90],
            [sx + 0.012 * S, midY, midZ * 0.96],
            0.036 * S, matDarkSteel, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `gantry_diag_b_${tag}`,
            [sx - 0.012 * S, L.sillY + 0.22 * S, L.legFootZ * 0.90],
            [sx - 0.012 * S, midY, -midZ * 0.96],
            0.036 * S, matDarkSteel, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );

        const saddle = makeMesh(`gantry_saddle_${tag}`, saddleGeo, matDarkSteel);
        saddle.position.set(sx, L.bridgeY - 0.12 * S, 0);
        animGroup.add(saddle);
        sideArr.push(saddle);
    }
    wheelGeo.dispose();
    railPadGeo.dispose();
    sillGeo.dispose();
    bogieBoxGeo.dispose();
    bumperGeo.dispose();
    saddleGeo.dispose();

    // --- 2. Asymmetric Industrial Detail: Left Electrical Cabinet & Right Motorized Cable Reel ---
    const elecBox = markNamedPart(makeMesh(
        'gantry_elec_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.54 * S, 0.62 * S, 0.025 * S, 2, 2.4)),
        matDarkSteel
    ));
    elecBox.position.set(L.halfSpan + 0.24 * S, L.sillY + 0.28 * S, 0);
    animGroup.add(elecBox);
    leftLegNodes.push(elecBox);

    const elecRecess = makeMesh(
        'gantry_elec_panel',
        makeRecessedPanel(0.06 * S, 0.36 * S, 0.44 * S, 0.04 * S, 0.025 * S, 0.008 * S, { upAxis: '+x' }),
        matPaint
    );
    elecRecess.position.set(L.halfSpan + 0.405 * S, L.sillY + 0.28 * S, 0);
    animGroup.add(elecRecess);

    const gaugeBezel = makeMesh(
        'gantry_load_gauge_bezel',
        makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.035 * S], [0, 0.035 * S]], 16),
        matMachined
    );
    gaugeBezel.rotation.z = -Math.PI * 0.5;
    gaugeBezel.position.set(L.halfSpan + 0.40 * S, L.sillY + 0.34 * S, 0.10 * S);
    animGroup.add(gaugeBezel);
    mountSurfaceDecal('gantry_load_gauge_face', gaugeBezel, matGaugeDial, [0.16 * S, 0.16 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    makeStrutBetween(
        'gantry_power_conduit',
        [L.halfSpan + 0.22 * S, L.sillY + 0.52 * S, -0.18 * S],
        [L.halfSpan + 0.14 * S, L.bridgeY - 0.18 * S, -L.legTopZ * 0.8],
        0.026 * S, matRubber, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );

    const reelBracket = makeMesh(
        'gantry_reel_bracket',
        makeRoundedBox(0.26 * S, 0.38 * S, 0.38 * S, 0.02 * S, 2, 2.4),
        matDarkSteel
    );
    reelBracket.position.set(-L.halfSpan - 0.18 * S, L.sillY + 0.24 * S, 0);
    animGroup.add(reelBracket);
    rightLegNodes.push(reelBracket);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-L.halfSpan - 0.34 * S, L.sillY + 0.28 * S, 0], {
        role: 'cable_reel', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const reelGeo = makeLatheProfile([
        [0, -0.11 * S], [L.rReel, -0.11 * S], [L.rReel, -0.08 * S],
        [L.rReel * 0.62, -0.075 * S], [L.rReel * 0.62, 0.075 * S],
        [L.rReel, 0.08 * S], [L.rReel, 0.11 * S], [0, 0.11 * S]
    ], 18);
    reelGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('gantry_cable_reel_drum', reelGeo, matDrumX)));
    reelGeo.dispose();

    const reelCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rReel * 0.72, L.rReel * 0.56, 0.45), 0.045 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    const reelCog = makeMesh('gantry_cable_reel_gear', reelCogGeo, matWheelX);
    reelCog.position.set(0.11 * S, 0, 0);
    gearPivot.add(reelCog);
    reelCogGeo.dispose();

    // --- 3. Twin Box-Girder Overhead Bridge, Rails, Stiffeners & Rear Service Catwalk ---
    const bridgeNodes = [];
    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeLen, L.girderH, L.girderW, 0.026 * S, 2, L.smooth));
    const bridgeRailGeo = makeRoundedBox(L.bridgeLen - 0.18 * S, 0.055 * S, 0.075 * S, 0.010 * S, 1, 2.5);
    const endStopGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.16 * S, 0.018 * S, 2, 2.4);

    let frontGirderMesh = null;
    let rearGirderMesh = null;
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const gMesh = markNamedPart(makeMesh(`gantry_bridge_girder_${zTag}`, girderGeo, matPaint));
        gMesh.position.set(0, L.bridgeY + 0.08 * S, sz * L.girderZ);
        animGroup.add(gMesh);
        bridgeNodes.push(gMesh);
        if (sz > 0) frontGirderMesh = gMesh;
        else rearGirderMesh = gMesh;

        const rMesh = makeMesh(`gantry_bridge_rail_${zTag}`, bridgeRailGeo, matMachined);
        rMesh.position.set(0, L.bridgeY + 0.27 * S, sz * L.girderZ);
        animGroup.add(rMesh);

        for (const sx of [-1, 1]) {
            const stop = makeMesh(`gantry_rail_stop_${zTag}_${sx > 0 ? 'l' : 'r'}`, endStopGeo, matRubber);
            stop.position.set(sx * (L.bridgeLen * 0.5 - 0.08 * S), L.bridgeY + 0.30 * S, sz * L.girderZ);
            animGroup.add(stop);
        }
    }
    girderGeo.dispose();
    bridgeRailGeo.dispose();
    endStopGeo.dispose();

    if (frontGirderMesh) {
        mountSurfaceDecal('gantry_bridge_stencil_f', frontGirderMesh, matStencilBridge, [1.45 * S, 0.24 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    if (rearGirderMesh) {
        mountSurfaceDecal('gantry_bridge_stencil_b', rearGirderMesh, matStencilBridge, [1.45 * S, 0.24 * S], {
            face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const tieEndGeo = makeRoundedBox(0.22 * S, 0.28 * S, L.girderZ * 2 + 0.14 * S, 0.022 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const tieEnd = makeMesh(`gantry_bridge_endcap_${sx > 0 ? 'l' : 'r'}`, tieEndGeo, matDarkSteel);
        tieEnd.position.set(sx * (L.bridgeLen * 0.5 - 0.06 * S), L.bridgeY + 0.08 * S, 0);
        animGroup.add(tieEnd);
    }
    tieEndGeo.dispose();

    const catwalkZ = -L.girderZ - 0.24 * S;
    const catwalkDeck = markNamedPart(makeMesh(
        'gantry_catwalk_deck',
        makeRoundedBox(L.bridgeLen - 0.22 * S, 0.055 * S, 0.28 * S, 0.012 * S, 1, 2.5),
        matDarkSteel
    ));
    catwalkDeck.position.set(0, L.bridgeY + 0.18 * S, catwalkZ);
    animGroup.add(catwalkDeck);
    bridgeNodes.push(catwalkDeck);

    const railPostGeo = makeRoundedBox(0.032 * S, 0.34 * S, 0.032 * S, 0.006 * S, 1, 2.5);
    const postCount = 5;
    const postSpan = L.bridgeLen - 0.44 * S;
    for (let i = 0; i < postCount; i++) {
        const px = -postSpan * 0.5 + (postSpan * i) / (postCount - 1);
        const post = makeMesh(`gantry_catwalk_post_${i + 1}`, railPostGeo, matPaint);
        post.position.set(px, L.bridgeY + 0.37 * S, catwalkZ - 0.12 * S);
        animGroup.add(post);
    }
    railPostGeo.dispose();

    const handrailTop = makeMesh('gantry_catwalk_rail_top', makeRoundedBox(postSpan + 0.04 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5), matPaint);
    handrailTop.position.set(0, L.bridgeY + 0.53 * S, catwalkZ - 0.12 * S);
    const handrailMid = makeMesh('gantry_catwalk_rail_mid', makeRoundedBox(postSpan + 0.04 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.5), matPaint);
    handrailMid.position.set(0, L.bridgeY + 0.38 * S, catwalkZ - 0.12 * S);
    animGroup.add(handrailTop, handrailMid);

    // Roof safety beacons on both outer bridge ends (localized emissive <= 10%)
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.07 * S, 0], [0.065 * S, 0.04 * S], [0.048 * S, 0.06 * S], [0, 0.06 * S]], 12);
    const beaconBulbGeo = new THREE.SphereGeometry(0.056 * S, 12, 10);
    for (const sx of [-1, 1]) {
        const bTag = sx > 0 ? 'l' : 'r';
        const bBase = makeMesh(`gantry_beacon_base_${bTag}`, beaconBaseGeo, matDarkSteel);
        bBase.position.set(sx * (L.bridgeLen * 0.5 - 0.10 * S), L.bridgeY + 0.22 * S, L.girderZ);
        const bBulb = makeMesh(`gantry_beacon_bulb_${bTag}`, beaconBulbGeo, matGlow, false);
        bBulb.position.set(sx * (L.bridgeLen * 0.5 - 0.10 * S), L.bridgeY + 0.30 * S, L.girderZ);
        animGroup.add(bBase, bBulb);
    }
    beaconBaseGeo.dispose();
    beaconBulbGeo.dispose();

    // --- 4. Sliding Overhead Trolley (`trolley_pivot`) & Spinning Winch Drum (`rotor_pivot`) ---
    const trolleyPivot = markNamedPart(mountPivotAtLocal('trolley_pivot', animGroup, [0, L.railTopY, 0], {
        role: 'trolley_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['x'],
        limitsMeters: { x: [-L.trolleyTravel, L.trolleyTravel] }, defaultOpenRatio: 0
    }));

    const trolleyFrame = markNamedPart(makeMesh(
        'gantry_trolley_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trolleyW, 0.16 * S, L.trolleyD, 0.024 * S, 2, L.smooth)),
        matDarkSteel
    ));
    trolleyFrame.position.set(0, 0.08 * S, 0);
    trolleyPivot.add(trolleyFrame);

    const trolleyWheelGeo = makeLatheProfile([
        [0, -0.04 * S], [0.075 * S, -0.04 * S], [0.075 * S, 0.04 * S], [0, 0.04 * S]
    ], 12);
    trolleyWheelGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tw = makeMesh(`gantry_trolley_wheel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trolleyWheelGeo, matMachined);
            tw.position.set(sx * 0.36 * S, 0.01 * S, sz * L.girderZ);
            trolleyPivot.add(tw);
        }
    }
    trolleyWheelGeo.dispose();

    const motorHood = makeMesh(
        'gantry_winch_motor',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.30 * S, 0.36 * S, 0.03 * S, 2, 2.4)),
        matPaint
    );
    motorHood.position.set(0.32 * S, 0.28 * S, -0.14 * S);
    trolleyPivot.add(motorHood);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', trolleyPivot, [-0.08 * S, 0.30 * S, 0], {
        role: 'winch_drum', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumGeo = makeLatheProfile([
        [0, -0.24 * S], [L.rDrum * 1.18, -0.24 * S], [L.rDrum * 1.18, -0.20 * S],
        [L.rDrum, -0.19 * S], [L.rDrum, 0.19 * S],
        [L.rDrum * 1.18, 0.20 * S], [L.rDrum * 1.18, 0.24 * S], [0, 0.24 * S]
    ], 18);
    drumGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('gantry_winch_drum', drumGeo, matDrumX)));
    drumGeo.dispose();

    const winchCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(14, L.rDrum * 1.32, L.rDrum * 1.06, 0.46), 0.04 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    const winchGear = makeMesh('gantry_winch_gear', winchCogGeo, matWheelX);
    winchGear.position.set(0.24 * S, 0, 0);
    rotorPivot.add(winchGear);
    winchCogGeo.dispose();

    const drumStandGeo = makeRoundedBox(0.06 * S, 0.24 * S, 0.24 * S, 0.012 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const st = makeMesh(`gantry_winch_stand_${sx > 0 ? 'l' : 'r'}`, drumStandGeo, matDarkSteel);
        st.position.set(-0.08 * S + sx * 0.27 * S, 0.24 * S, 0);
        trolleyPivot.add(st);
    }
    drumStandGeo.dispose();

    // --- 5. Optional Underslung Panoramic Operator Cab (`hasOperatorCab`) ---
    if (hasOperatorCab) {
        const cabX = 0.24 * S;
        const cabY = -0.58 * S;
        const cabZ = 0.58 * S;

        makeStrutBetween('gantry_cab_hanger_l', [cabX + 0.16 * S, 0.02 * S, 0.34 * S], [cabX + 0.16 * S, cabY + 0.24 * S, cabZ - 0.08 * S], 0.036 * S, matDarkSteel, { embed: 0.03 * S, radialSeg: 8, parent: trolleyPivot });
        makeStrutBetween('gantry_cab_hanger_r', [cabX - 0.16 * S, 0.02 * S, 0.34 * S], [cabX - 0.16 * S, cabY + 0.24 * S, cabZ - 0.08 * S], 0.036 * S, matDarkSteel, { embed: 0.03 * S, radialSeg: 8, parent: trolleyPivot });

        const cabBody = markNamedPart(makeMesh(
            'gantry_operator_cab',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.54 * S, 0.62 * S, 0.045 * S, 2, 2.35)),
            matPaint
        ));
        cabBody.position.set(cabX, cabY, cabZ);
        trolleyPivot.add(cabBody);

        const cabFrontWin = makeMesh('gantry_cab_window_f', makeRoundedBox(0.46 * S, 0.32 * S, 0.04 * S, 0.014 * S, 1, 2.4), matGlass, false);
        cabFrontWin.position.set(cabX, cabY + 0.02 * S, cabZ + 0.305 * S);
        trolleyPivot.add(cabFrontWin);

        for (const sx of [-1, 1]) {
            const sideWin = makeMesh(`gantry_cab_window_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.04 * S, 0.28 * S, 0.42 * S, 0.012 * S, 1, 2.4), matGlass, false);
            sideWin.position.set(cabX + sx * 0.275 * S, cabY + 0.03 * S, cabZ + 0.04 * S);
            trolleyPivot.add(sideWin);
        }

        const cabHvac = makeMesh('gantry_cab_hvac', makeRoundedBox(0.32 * S, 0.12 * S, 0.26 * S, 0.018 * S, 2, 2.4), matDarkSteel);
        cabHvac.position.set(cabX, cabY + 0.31 * S, cabZ - 0.12 * S);
        trolleyPivot.add(cabHvac);

        const cabLamp = makeMesh('gantry_cab_worklight', makeRoundedBox(0.14 * S, 0.055 * S, 0.045 * S, 0.010 * S, 1, 2.4), matGlow, false);
        cabLamp.position.set(cabX, cabY - 0.22 * S, cabZ + 0.31 * S);
        trolleyPivot.add(cabLamp);
    }

    // --- 6. Hoist Cables, Twist-Lock Spreader (`hoist_pivot`) & Optional Cargo Container ---
    const hoistPivot = markNamedPart(mountPivotAtLocal('hoist_pivot', trolleyPivot, [0, L.spreaderY, 0], {
        role: 'hoist_lift', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.75 * S, 0.50 * S] }, defaultOpenRatio: 0
    }));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `gantry_hoist_cable_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * 0.26 * S, -L.spreaderY + 0.06 * S, sz * 0.18 * S],
                [sx * 0.42 * S, L.spreaderH * 0.5, sz * 0.22 * S],
                0.015 * S, matMachined, { embed: 0.02 * S, radialSeg: 6, parent: hoistPivot }
            );
        }
    }

    const spreaderBeam = markNamedPart(makeMesh(
        'gantry_spreader_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spreaderW, L.spreaderH, L.spreaderD, 0.022 * S, 2, L.smooth)),
        matPaint
    ));
    hoistPivot.add(spreaderBeam);

    mountSurfaceDecal('gantry_spreader_hazard_f', spreaderBeam, matHazardStripe, [L.spreaderW * 0.84, L.spreaderH * 0.68], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: hoistPivot
    });
    mountSurfaceDecal('gantry_spreader_hazard_b', spreaderBeam, matHazardStripe, [L.spreaderW * 0.84, L.spreaderH * 0.68], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: hoistPivot
    });

    const twistLockGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.016 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tl = makeMesh(`gantry_twistlock_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, twistLockGeo, matDarkSteel);
            tl.position.set(sx * (L.spreaderW * 0.47), -L.spreaderH * 0.42, sz * (L.spreaderD * 0.45));
            hoistPivot.add(tl);
        }
    }
    twistLockGeo.dispose();

    const lockLedGeo = new THREE.SphereGeometry(0.032 * S, 8, 8);
    for (const sx of [-1, 1]) {
        const led = makeMesh(`gantry_spreader_led_${sx > 0 ? 'l' : 'r'}`, lockLedGeo, matGlow, false);
        led.position.set(sx * (L.spreaderW * 0.36), L.spreaderH * 0.56, L.spreaderD * 0.38);
        hoistPivot.add(led);
    }
    lockLedGeo.dispose();

    if (hasCargoContainer) {
        const contY = -(L.spreaderH * 0.5 + L.contH * 0.5 + 0.015 * S);
        const contBody = markNamedPart(makeMesh(
            'gantry_cargo_container',
            bakeConvexEdgeHighlight(makeRoundedBox(L.contW, L.contH, L.contD, 0.022 * S, 2, 2.45)),
            matContainer
        ));
        contBody.position.set(0, contY, 0);
        hoistPivot.add(contBody);

        const ribGeo = makeRoundedBox(0.042 * S, L.contH - 0.10 * S, 0.026 * S, 0.006 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            for (let r = -3; r <= 3; r++) {
                if (r === 0 || r === -1 || r === 1) continue;
                const rib = makeMesh(`gantry_cont_rib_${zTag}_${r + 4}`, ribGeo, matContainer);
                rib.position.set(r * 0.20 * S, contY, sz * (L.contD * 0.5 + 0.010 * S));
                hoistPivot.add(rib);
            }
        }
        ribGeo.dispose();

        const doorEnd = makeMesh(
            'gantry_cont_end_doors',
            makeRecessedPanel(0.05 * S, L.contH - 0.08 * S, L.contD - 0.08 * S, 0.045 * S, 0.022 * S, 0.008 * S, { upAxis: '+x' }),
            matDarkSteel
        );
        doorEnd.position.set(L.contW * 0.5 + 0.012 * S, contY, 0);
        hoistPivot.add(doorEnd);

        mountSurfaceDecal('gantry_cont_label_f', contBody, matContainerLabel, [0.56 * S, 0.24 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: hoistPivot
        });
        mountSurfaceDecal('gantry_cont_label_b', contBody, matContainerLabel, [0.56 * S, 0.24 * S], {
            face: '-z', surfaceOffset: 0.006 * S, parent: hoistPivot
        });
    }

    // --- 7. Sockets & Analytical Colliders ---
    addSocket('port_a', animGroup, [L.halfSpan + 0.42 * S, L.sillY + 0.14 * S, -0.18 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.halfSpan - 0.34 * S, L.sillY + 0.14 * S, -0.18 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('cargo_hook', hoistPivot, [0, -L.spreaderH * 0.55, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(leftLegNodes, { name: 'col_gantry_leg_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rightLegNodes, { name: 'col_gantry_leg_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(bridgeNodes, { name: 'col_gantry_bridge', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(hoistPivot, { name: 'col_gantry_spreader', type: 'box', parentNode: hoistPivot, layer: 'mechanism' });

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