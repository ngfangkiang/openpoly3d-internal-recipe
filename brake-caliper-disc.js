// Asset: brake_caliper_disc | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Performance 6-Piston Monoblock Brake Caliper & Ventilated Floating Disc Rotor on Knuckle Stand

export const meta = {
    id: 'brake_caliper_disc',
    name: 'Performance Brake Caliper Disc',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['brake', 'caliper', 'disc', 'rotor', 'automotive', 'racing', 'machinery', 'garage'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'track_crimson', options: ['track_crimson', 'ceramic_gold', 'stealth_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pistonCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        rotorStyle: { type: 'select', group: 'structure', default: 'drilled_slotted', options: ['drilled_slotted', 'slotted_only', 'carbon_ceramic'] },
        hasBraidedLine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Track Crimson 6-Piston',
            values: { colorway: 'track_crimson', accentColor: '', pistonCount: 6, rotorStyle: 'drilled_slotted', hasBraidedLine: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Piston Street',
            values: { colorway: 'stealth_cobalt', accentColor: '', pistonCount: 4, rotorStyle: 'slotted_only', hasBraidedLine: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Endurance 8-Piston Ceramic',
            values: { colorway: 'ceramic_gold', accentColor: '', pistonCount: 8, rotorStyle: 'carbon_ceramic', hasBraidedLine: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Thermal Telemetry',
            values: { colorway: 'track_crimson', accentColor: '#FF5A1F', pistonCount: 8, rotorStyle: 'drilled_slotted', hasBraidedLine: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Carbon-Ceramic Rotor',
            values: { colorway: 'ceramic_gold', accentColor: '#00E5FF', pistonCount: 6, rotorStyle: 'carbon_ceramic', hasBraidedLine: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['twin_turbo_v8_block', 'coilover_suspension_strut', 'racing_wheel_slick_tire', 'hydraulic_pit_jack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['track_crimson', 'ceramic_gold', 'stealth_cobalt'], 'track_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pistonCount = clampInt(options.pistonCount, 4, 8, 6);
    const rotorStyle = pick(options.rotorStyle, ['drilled_slotted', 'slotted_only', 'carbon_ceramic'], 'drilled_slotted');
    const hasBraidedLine = options.hasBraidedLine !== undefined ? Boolean(options.hasBraidedLine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pistonCount, rotorStyle, hasBraidedLine, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        track_crimson: { caliper: '#C92A37', hat: '#2F3640', bobbin: '#D4A24C', knuckle: '#4A525E', base: '#23272F', pad: '#333842', glow: '#FF5A1F' },
        ceramic_gold: { caliper: '#D49B2A', hat: '#282E38', bobbin: '#B8C4D0', knuckle: '#3F4754', base: '#22262E', pad: '#2C313A', glow: '#FFB830' },
        stealth_cobalt: { caliper: '#2A5EC9', hat: '#262C36', bobbin: '#D4A24C', knuckle: '#46505C', base: '#1E232B', pad: '#323844', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.track_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isCeramic = rotorStyle === 'carbon_ceramic';
    const pistonsPerSide = Math.round(pistonCount * 0.5);
    const calArcHalfDeg = pistonsPerSide === 2 ? 29 : (pistonsPerSide === 4 ? 45 : 37);

    const L = strictLayout({
        S,
        baseW: 0.78 * S,
        baseH: 0.095 * S,
        baseD: 0.52 * S,
        axleY: 0.54 * S,
        rotorZ: 0.06 * S,
        knuckleZ: -0.11 * S,
        rRotor: 0.36 * S,
        rRotorInner: 0.205 * S,
        rHat: 0.195 * S,
        rHub: 0.088 * S,
        rBoltCircle: 0.132 * S,
        rBobbinRing: 0.204 * S,
        rBobbin: 0.014 * S,
        rStud: 0.014 * S,
        rAxle: 0.046 * S,
        discFaceThick: 0.018 * S,
        vaneGap: 0.018 * S,
        rotorHalfThick: 0.027 * S,
        padThick: 0.018 * S,
        padGap: 0.008 * S,
        calCheekThick: 0.044 * S,
        calInnerR: 0.218 * S,
        calOuterR: 0.415 * S,
        calCenterDeg: 10,
        calArcHalfDeg,
        pistonsPerSide,
        rPiston: (pistonsPerSide === 4 ? 0.025 : 0.030) * S,
        vaneCount: 16,
        bobbinCount: rotorStyle === 'slotted_only' ? 8 : 10
    });

    const matBase = makeMat('mat_brake_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matKnuckle = makeMat('mat_brake_knuckle', 'metal_hardware', {
        color: pal.knuckle, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matCaliper = makeMat('mat_brake_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.32, hdrMetalness: 0.58, clearcoat: 0.55, clearcoatRoughness: 0.18
    });
    const matRotor = makeMat('mat_brake_rotor', 'metal_hardware', {
        color: isCeramic ? '#3B4048' : '#C2CCD6',
        roughness: isCeramic ? 0.46 : 0.20,
        metalness: isCeramic ? 0.28 : 0.58,
        hdrMetalness: isCeramic ? 0.48 : 0.92,
        microKind: isCeramic ? 'carbon_weave' : 'metal',
        aoAxis: 'radial_z'
    });
    const matVane = makeMat('mat_brake_vane', 'secondary_trim', {
        color: '#4E5662', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_z'
    });
    const matHat = makeMat('mat_brake_hat', 'secondary_trim', {
        color: pal.hat, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_z'
    });
    const matHardware = makeMat('mat_brake_hardware', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matStaticSteel = makeMat('mat_brake_static_steel', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBobbin = makeMat('mat_brake_bobbins', 'metal_hardware', {
        color: pal.bobbin, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_brake_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPad = makeMat('mat_brake_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.72, metalness: 0.12
    });
    const matGlow = makeMat('mat_brake_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.track_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brake_caliper) matByName.mat_brake_caliper.color.set(p.caliper);
        if (matByName.mat_brake_hat) matByName.mat_brake_hat.color.set(p.hat);
        if (matByName.mat_brake_bobbins) matByName.mat_brake_bobbins.color.set(p.bobbin);
        if (matByName.mat_brake_knuckle) matByName.mat_brake_knuckle.color.set(p.knuckle);
        if (matByName.mat_brake_glow) {
            matByName.mat_brake_glow.color.set(g);
            setDayEmissive(matByName.mat_brake_glow, g, 0.25);
            setNightEmissive(matByName.mat_brake_glow, g, 1.55);
        }
    });

    // 1. Display / Test-Bench Base & Upright Steering Knuckle Carrier
    const basePlinth = markNamedPart(makeMesh(
        'brake_bench_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, roleProfile.smoothness)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, -0.02 * S);
    animGroup.add(basePlinth);

    const baseBoltGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S], [0.016 * S, 0.022 * S], [0, 0.022 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`brake_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, baseBoltGeo, matStaticSteel);
            bolt.position.set(sx * L.baseW * 0.41, L.baseH - 0.004 * S, -0.02 * S + sz * L.baseD * 0.37);
            animGroup.add(bolt);
        }
    }
    baseBoltGeo.dispose();

    const knucklePts = [
        [-0.14 * S, -0.45 * S], [0.16 * S, -0.45 * S], [0.22 * S, -0.18 * S],
        [0.24 * S, 0.14 * S], [0.11 * S, 0.25 * S], [-0.11 * S, 0.25 * S],
        [-0.18 * S, 0.06 * S], [-0.16 * S, -0.22 * S]
    ];
    const knuckleBody = markNamedPart(makeMesh(
        'brake_knuckle_carrier',
        bakeConvexEdgeHighlight(makeBeveledExtrude(knucklePts, 0.11 * S, 0.014 * S, { axis: 'z', bevelSegments: 2 })),
        matKnuckle
    ));
    knuckleBody.position.set(0, L.axleY, L.knuckleZ);
    animGroup.add(knuckleBody);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `brake_knuckle_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.26 * S, L.baseH - 0.01 * S, -0.08 * S],
            [sgn * 0.11 * S, L.axleY - 0.12 * S, L.knuckleZ],
            [0.032 * S, 0.026 * S],
            matKnuckle,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const clevisGeo = makeRoundedBox(0.11 * S, 0.075 * S, 0.095 * S, 0.014 * S, 2, 2.4);
    const upperClevis = makeMesh('brake_knuckle_upper_clevis', clevisGeo, matKnuckle);
    upperClevis.position.set(0, L.axleY + 0.25 * S, L.knuckleZ);
    const lowerClevis = makeMesh('brake_knuckle_lower_clevis', clevisGeo, matKnuckle);
    lowerClevis.position.set(-0.02 * S, L.baseH + 0.065 * S, L.knuckleZ - 0.04 * S);
    animGroup.add(upperClevis, lowerClevis);
    clevisGeo.dispose();

    const spindleGeo = makeLatheProfile([
        [0, -0.19 * S], [0.068 * S, -0.19 * S], [0.068 * S, -0.05 * S],
        [L.rAxle, -0.05 * S], [L.rAxle, 0.12 * S], [0.032 * S, 0.14 * S], [0, 0.14 * S]
    ], lodSeg(18, 12));
    spindleGeo.rotateX(Math.PI * 0.5);
    const spindleMesh = markNamedPart(makeMesh('brake_spindle_axle', spindleGeo, matStaticSteel));
    spindleMesh.position.set(0, L.axleY, L.rotorZ - 0.02 * S);
    animGroup.add(spindleMesh);
    spindleGeo.dispose();

    // 2. Rotating Floating Ventilated Disc Rotor Assembly (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'rotor_spin',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringSegs = lodSeg(32, 20);
    const outerCircle = [];
    const innerHole = [];
    for (let i = 0; i < ringSegs; i++) {
        const aOuter = (i / ringSegs) * Math.PI * 2;
        outerCircle.push([Math.cos(aOuter) * L.rRotor, Math.sin(aOuter) * L.rRotor]);
        const aInner = -(i / ringSegs) * Math.PI * 2;
        innerHole.push([Math.cos(aInner) * L.rRotorInner, Math.sin(aInner) * L.rRotorInner]);
    }
    const discFaceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerCircle, L.discFaceThick, 0.004 * S, {
        axis: 'z', bevelSegments: 1, holes: [innerHole]
    }));
    const frontDisc = markNamedPart(makeMesh('brake_rotor_face_front', discFaceGeo, matRotor));
    frontDisc.position.set(0, 0, (L.vaneGap + L.discFaceThick) * 0.5);
    const rearDisc = markNamedPart(makeMesh('brake_rotor_face_rear', discFaceGeo, matRotor));
    rearDisc.position.set(0, 0, -(L.vaneGap + L.discFaceThick) * 0.5);
    rotorPivot.add(frontDisc, rearDisc);
    discFaceGeo.dispose();

    const matRotorDecal = makeCanvasDecal('mat_brake_rotor_face_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.49;
        const rIn = w * 0.295;
        ctx2d.clearRect(0, 0, w, h);
        // Subtle concentric turned-steel grain
        for (let r = rIn; r < rMax; r += 5) {
            ctx2d.strokeStyle = isCeramic ? 'rgba(20,24,28,0.22)' : 'rgba(255,255,255,0.16)';
            ctx2d.lineWidth = 1.6;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        // Machined radial slots
        const slotCount = 8;
        ctx2d.strokeStyle = isCeramic ? '#14171D' : '#262C34';
        ctx2d.lineWidth = 7;
        ctx2d.lineCap = 'round';
        for (let i = 0; i < slotCount; i++) {
            const a0 = (i / slotCount) * Math.PI * 2;
            const a1 = a0 + 0.24;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a0) * (rIn + 14), cy + Math.sin(a0) * (rIn + 14));
            ctx2d.lineTo(cx + Math.cos(a1) * (rMax - 12), cy + Math.sin(a1) * (rMax - 12));
            ctx2d.stroke();
        }
        // Cross-drilled ventilation holes
        if (rotorStyle !== 'slotted_only') {
            ctx2d.fillStyle = '#13171E';
            for (let i = 0; i < slotCount; i++) {
                const aBase = ((i + 0.5) / slotCount) * Math.PI * 2;
                for (let j = 0; j < 3; j++) {
                    const frac = 0.22 + j * 0.28;
                    const rr = rIn + 14 + (rMax - rIn - 28) * frac;
                    const aa = aBase + j * 0.085;
                    ctx2d.beginPath();
                    ctx2d.arc(cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr, 6.2, 0, Math.PI * 2);
                    ctx2d.fill();
                }
            }
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: isCeramic ? 0.48 : 0.24, metalness: isCeramic ? 0.22 : 0.50 });

    const decalDiam = L.rRotor * 1.92;
    mountSurfaceDecal('brake_rotor_decal_front', frontDisc, matRotorDecal, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rotorPivot
    });
    mountSurfaceDecal('brake_rotor_decal_rear', rearDisc, matRotorDecal, [decalDiam, decalDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rotorPivot
    });

    const vaneGeo = makeRoundedBox(0.135 * S, 0.016 * S, L.vaneGap + 0.008 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < L.vaneCount; i++) {
        const a = (i / L.vaneCount) * Math.PI * 2;
        const rMid = (L.rRotor + L.rRotorInner) * 0.5;
        const vane = makeMesh(`brake_rotor_vane_${i + 1}`, vaneGeo, matVane);
        vane.position.set(Math.cos(a) * rMid, Math.sin(a) * rMid, 0);
        vane.rotation.z = a + 0.28;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    const hatGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rHat, -0.028 * S], [L.rHat, 0.018 * S],
        [L.rHat * 0.86, 0.028 * S], [L.rHat * 0.82, 0.068 * S],
        [L.rHub * 1.15, 0.072 * S], [L.rHub, 0.088 * S], [0, 0.088 * S]
    ], lodSeg(24, 16));
    hatGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('brake_rotor_center_hat', hatGeo, matHat)));
    hatGeo.dispose();

    const dustCapGeo = makeLatheProfile([
        [0, 0.075 * S], [L.rAxle * 1.05, 0.075 * S], [L.rAxle * 0.92, 0.115 * S], [0, 0.12 * S]
    ], 14);
    dustCapGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('brake_hub_dust_cap', dustCapGeo, matHardware));
    dustCapGeo.dispose();

    const bobbinGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rBobbin, -0.032 * S], [L.rBobbin, 0.032 * S], [0, 0.032 * S]
    ], 10);
    bobbinGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < L.bobbinCount; i++) {
        const a = (i / L.bobbinCount) * Math.PI * 2;
        const bob = makeMesh(`brake_floating_bobbin_${i + 1}`, bobbinGeo, matBobbin);
        bob.position.set(Math.cos(a) * L.rBobbinRing, Math.sin(a) * L.rBobbinRing, 0);
        rotorPivot.add(bob);
    }
    bobbinGeo.dispose();

    const studGeo = makeLatheProfile([
        [0, 0], [L.rStud * 1.35, 0], [L.rStud * 1.35, 0.014 * S],
        [L.rStud, 0.018 * S], [L.rStud, 0.046 * S], [L.rStud * 0.72, 0.052 * S], [0, 0.052 * S]
    ], 6);
    studGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + Math.PI * 0.1;
        const stud = makeMesh(`brake_lug_stud_${i + 1}`, studGeo, matHardware);
        stud.position.set(Math.cos(a) * L.rBoltCircle, Math.sin(a) * L.rBoltCircle, 0.064 * S);
        rotorPivot.add(stud);
    }
    studGeo.dispose();

    // 3. Monoblock Brake Caliper Assembly (Mounted asymmetrically at 2-to-4 o'clock on +X side)
    const makeArcSectorPts = (rIn, rOut, degStart, degEnd, steps) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const a = THREE.MathUtils.degToRad(degStart + (degEnd - degStart) * (i / steps));
            pts.push([Math.cos(a) * rOut, Math.sin(a) * rOut]);
        }
        for (let i = steps; i >= 0; i--) {
            const a = THREE.MathUtils.degToRad(degStart + (degEnd - degStart) * (i / steps));
            pts.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
        }
        return pts;
    };

    const deg0 = L.calCenterDeg - L.calArcHalfDeg;
    const deg1 = L.calCenterDeg + L.calArcHalfDeg;
    const calZOffset = L.rotorHalfThick + L.padGap + L.padThick + L.calCheekThick * 0.5;
    const padZOffset = L.rotorHalfThick + L.padGap + L.padThick * 0.5;

    const cheekPts = makeArcSectorPts(L.calInnerR, L.calOuterR, deg0, deg1, 10);
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.calCheekThick, 0.011 * S, { axis: 'z', bevelSegments: 2 }));
    const calOuterCheek = markNamedPart(makeMesh('brake_caliper_outer_cheek', cheekGeo, matCaliper));
    calOuterCheek.position.set(0, L.axleY, L.rotorZ + calZOffset);
    const calInnerCheek = markNamedPart(makeMesh('brake_caliper_inner_cheek', cheekGeo, matCaliper));
    calInnerCheek.position.set(0, L.axleY, L.rotorZ - calZOffset);
    animGroup.add(calOuterCheek, calInnerCheek);
    cheekGeo.dispose();

    // Sculpted outer bridge arches spanning over the rotor perimeter (leaving an open center pad inspection window)
    const bridgeSpanZ = (calZOffset + L.calCheekThick * 0.35) * 2;
    const bridgeEndPtsTop = makeArcSectorPts(L.rRotor + 0.014 * S, L.calOuterR + 0.014 * S, L.calCenterDeg + 12, deg1 + 2, 5);
    const bridgeEndPtsBot = makeArcSectorPts(L.rRotor + 0.014 * S, L.calOuterR + 0.014 * S, deg0 - 2, L.calCenterDeg - 12, 5);
    const bridgeTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bridgeEndPtsTop, bridgeSpanZ, 0.009 * S, { axis: 'z', bevelSegments: 2 }));
    const bridgeBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bridgeEndPtsBot, bridgeSpanZ, 0.009 * S, { axis: 'z', bevelSegments: 2 }));
    const calBridgeTop = markNamedPart(makeMesh('brake_caliper_bridge_top', bridgeTopGeo, matCaliper));
    calBridgeTop.position.set(0, L.axleY, L.rotorZ);
    const calBridgeBot = markNamedPart(makeMesh('brake_caliper_bridge_bot', bridgeBotGeo, matCaliper));
    calBridgeBot.position.set(0, L.axleY, L.rotorZ);
    animGroup.add(calBridgeTop, calBridgeBot);
    bridgeTopGeo.dispose();
    bridgeBotGeo.dispose();

    // Brake Pads inside the caliper jaws (clear of spinning rotor by L.padGap)
    const padPts = makeArcSectorPts(L.calInnerR + 0.018 * S, L.rRotor - 0.008 * S, deg0 + 7, deg1 - 7, 8);
    const padGeo = makeBeveledExtrude(padPts, L.padThick, 0.004 * S, { axis: 'z', bevelSegments: 1 });
    const padFront = markNamedPart(makeMesh('brake_pad_front', padGeo, matPad));
    padFront.position.set(0, L.axleY, L.rotorZ + padZOffset);
    const padRear = markNamedPart(makeMesh('brake_pad_rear', padGeo, matPad));
    padRear.position.set(0, L.axleY, L.rotorZ - padZOffset);
    animGroup.add(padFront, padRear);
    padGeo.dispose();

    // Anti-rattle pad retaining pins & center bridge tie bolts visible in top-down window
    for (const angDeg of [L.calCenterDeg - 9, L.calCenterDeg + 9]) {
        const a = THREE.MathUtils.degToRad(angDeg);
        const rPin = L.rRotor + 0.024 * S;
        makeStrutBetween(
            `brake_pad_pin_${angDeg > 0 ? 'top' : 'bot'}`,
            [Math.cos(a) * rPin, L.axleY + Math.sin(a) * rPin, L.rotorZ - calZOffset],
            [Math.cos(a) * rPin, L.axleY + Math.sin(a) * rPin, L.rotorZ + calZOffset],
            0.008 * S,
            matStaticSteel,
            { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Anti-rattle stainless spring clip across the pad window
    const clipAng = THREE.MathUtils.degToRad(L.calCenterDeg);
    const springClip = makeMesh('brake_pad_spring_clip', makeRoundedBox(0.018 * S, 0.11 * S, 0.068 * S, 0.004 * S, 1, 2.4), matStaticSteel);
    springClip.position.set(Math.cos(clipAng) * (L.rRotor + 0.026 * S), L.axleY + Math.sin(clipAng) * (L.rRotor + 0.026 * S), L.rotorZ);
    springClip.rotation.z = clipAng;
    animGroup.add(springClip);

    // Machined Piston Caps (mirrored on front +Z and rear -Z caliper cheeks)
    const pistonCapGeo = makeLatheProfile([
        [0, 0], [L.rPiston, 0], [L.rPiston, 0.012 * S], [L.rPiston * 0.78, 0.017 * S], [0, 0.017 * S]
    ], 12);
    pistonCapGeo.rotateX(Math.PI * 0.5);
    const rPistonArc = (L.calInnerR + L.calOuterR) * 0.50;
    for (let i = 0; i < L.pistonsPerSide; i++) {
        const frac = L.pistonsPerSide === 1 ? 0.5 : i / (L.pistonsPerSide - 1);
        const aDeg = (deg0 + 13) + (deg1 - deg0 - 26) * frac;
        const a = THREE.MathUtils.degToRad(aDeg);
        const px = Math.cos(a) * rPistonArc;
        const py = L.axleY + Math.sin(a) * rPistonArc;
        const capF = makeMesh(`brake_piston_cap_f_${i + 1}`, pistonCapGeo, matStaticSteel);
        capF.position.set(px, py, L.rotorZ + calZOffset + L.calCheekThick * 0.44);
        const capR = makeMesh(`brake_piston_cap_r_${i + 1}`, pistonCapGeo, matStaticSteel);
        capR.rotation.y = Math.PI;
        capR.position.set(px, py, L.rotorZ - calZOffset - L.calCheekThick * 0.44);
        animGroup.add(capF, capR);
    }
    pistonCapGeo.dispose();

    // Caliper-to-Knuckle Radial Mounting Brackets (zero floating gap)
    for (const aDeg of [deg0 + 12, deg1 - 12]) {
        const a = THREE.MathUtils.degToRad(aDeg);
        makeStrutBetween(
            `brake_caliper_mount_${aDeg > 0 ? 'top' : 'bot'}`,
            [Math.cos(a) * (L.calInnerR + 0.03 * S), L.axleY + Math.sin(a) * (L.calInnerR + 0.03 * S), L.rotorZ - calZOffset],
            [Math.cos(a) * 0.16 * S, L.axleY + Math.sin(a) * 0.16 * S, L.knuckleZ + 0.02 * S],
            [0.026 * S, 0.028 * S],
            matKnuckle,
            { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // Caliper Outer Branding Plaque & Racing Spec Decal
    const plaqueAng = THREE.MathUtils.degToRad(L.calCenterDeg);
    const plaqueHost = makeMesh('brake_caliper_brand_plate', makeRoundedBox(0.068 * S, 0.165 * S, 0.014 * S, 0.004 * S, 1, 2.4), matCaliper);
    plaqueHost.position.set(
        Math.cos(plaqueAng) * (rPistonArc + 0.048 * S),
        L.axleY + Math.sin(plaqueAng) * (rPistonArc + 0.048 * S),
        L.rotorZ + calZOffset + L.calCheekThick * 0.5 + 0.004 * S
    );
    plaqueHost.rotation.z = plaqueAng;
    animGroup.add(plaqueHost);

    const matCaliperLogo = makeCanvasDecal('mat_brake_caliper_logo', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.save();
        ctx2d.translate(w * 0.5, h * 0.5);
        ctx2d.rotate(-Math.PI * 0.5);
        ctx2d.fillStyle = '#F6F8FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`APEX-${pistonCount}`, 0, -4, h * 0.84);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(-h * 0.34, 30, h * 0.68, 10);
        ctx2d.restore();
    }, { width: 128, height: 256, roughness: 0.28, metalness: 0.15 });
    mountSurfaceDecal('brake_caliper_logo_decal', plaqueHost, matCaliperLogo, [0.056 * S, 0.148 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Hydraulic Brass Crossover Pipe (bottom of caliper) & Top Bleeder Screw
    const botA = THREE.MathUtils.degToRad(deg0 - 1);
    const rPipe = L.rRotor + 0.048 * S;
    const bx = Math.cos(botA) * rPipe;
    const by = L.axleY + Math.sin(botA) * rPipe;
    const crossoverPts = [
        [bx, by, L.rotorZ - calZOffset],
        [bx + 0.025 * S, by - 0.032 * S, L.rotorZ - calZOffset * 0.5],
        [bx + 0.025 * S, by - 0.032 * S, L.rotorZ + calZOffset * 0.5],
        [bx, by, L.rotorZ + calZOffset]
    ];
    animGroup.add(markNamedPart(makeMesh('brake_crossover_pipe', makeTaperedTube(crossoverPts, 0.009 * S, 16, 8), matBrass)));

    const topA = THREE.MathUtils.degToRad(deg1 - 3);
    const bleederGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.024 * S], [0.009 * S, 0.042 * S], [0, 0.046 * S]], 8);
    const bleeder = makeMesh('brake_bleeder_nipple', bleederGeo, matBrass);
    bleeder.position.set(Math.cos(topA) * (L.calOuterR - 0.01 * S), L.axleY + Math.sin(topA) * (L.calOuterR - 0.01 * S), L.rotorZ + calZOffset * 0.42);
    bleeder.rotation.z = topA - Math.PI * 0.5;
    animGroup.add(bleeder);
    bleederGeo.dispose();

    // 4. Thermal Telemetry Sensor Pod (localized emissive LED <= 5% surface area)
    const sensorPod = makeMesh('brake_thermal_sensor_pod', makeRoundedBox(0.088 * S, 0.058 * S, 0.068 * S, 0.010 * S, 1, 2.4), matKnuckle);
    sensorPod.position.set(-0.08 * S, L.axleY + 0.285 * S, L.knuckleZ + 0.01 * S);
    animGroup.add(sensorPod);
    const sensorLed = markNamedPart(makeMesh('brake_thermal_led', new THREE.SphereGeometry(0.020 * S, 10, 8), matGlow, false));
    sensorLed.position.set(-0.08 * S, L.axleY + 0.318 * S, L.knuckleZ + 0.022 * S);
    animGroup.add(sensorLed);

    // 5. Optional Braided Stainless Hydraulic Line & Pressure Manifold (structure knob)
    if (hasBraidedLine) {
        const manifold = markNamedPart(makeMesh(
            'brake_hydraulic_manifold',
            bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.135 * S, 0.095 * S, 0.014 * S, 2, 2.45)),
            matKnuckle
        ));
        manifold.position.set(-0.28 * S, L.baseH + 0.095 * S, -0.08 * S);
        animGroup.add(manifold);

        const banjoGeo = makeLatheProfile([[0, -0.018 * S], [0.022 * S, -0.018 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]], 8);
        banjoGeo.rotateX(Math.PI * 0.5);
        const banjo = makeMesh('brake_banjo_fitting', banjoGeo, matBrass);
        const hoseStartA = THREE.MathUtils.degToRad(L.calCenterDeg + 20);
        const hx0 = Math.cos(hoseStartA) * (L.calInnerR + 0.07 * S);
        const hy0 = L.axleY + Math.sin(hoseStartA) * (L.calInnerR + 0.07 * S);
        banjo.position.set(hx0, hy0, L.rotorZ - calZOffset - L.calCheekThick * 0.5);
        animGroup.add(banjo);
        banjoGeo.dispose();

        const hosePts = [
            [hx0, hy0, L.rotorZ - calZOffset - L.calCheekThick * 0.5],
            [hx0 * 0.72, hy0 + 0.04 * S, L.knuckleZ - 0.11 * S],
            [-0.14 * S, L.axleY + 0.08 * S, L.knuckleZ - 0.13 * S],
            [-0.26 * S, L.baseH + 0.24 * S, -0.14 * S],
            [-0.28 * S, L.baseH + 0.145 * S, -0.08 * S]
        ];
        animGroup.add(markNamedPart(makeMesh('brake_braided_hose', makeTaperedTube(hosePts, 0.012 * S, 22, 8), matStaticSteel)));

        const gaugeBezelGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.046 * S, 0.022 * S], [0.040 * S, 0.026 * S], [0, 0.026 * S]
        ], 16);
        gaugeBezelGeo.rotateX(Math.PI * 0.5);
        const gaugeBezel = makeMesh('brake_pressure_gauge_bezel', gaugeBezelGeo, matBrass);
        gaugeBezel.position.set(-0.28 * S, L.baseH + 0.10 * S, -0.032 * S);
        animGroup.add(gaugeBezel);
        gaugeBezelGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_brake_pressure_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141820';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 11;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.76, h * 0.30);
            ctx2d.stroke();
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('brake_pressure_gauge_dial', gaugeBezel, matGaugeDial, [0.072 * S, 0.072 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.34 * S, L.baseH + 0.095 * S, -0.08 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.axleY, L.knuckleZ - 0.06 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(basePlinth, { name: 'col_brake_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([rotorPivot, calOuterCheek, calInnerCheek], { name: 'col_brake_rotor_caliper', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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