// Asset: factory_valve | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'factory_valve',
    name: 'Factory Pipeline Gate Valve',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['factory', 'valve', 'pipeline', 'industrial', 'machinery', 'pressure_gauge', 'gate_valve'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_iron', options: ['crimson_iron', 'hazard_amber', 'brass_steam'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spokeCount: { type: 'number', group: 'proportion', default: 5, min: 3, max: 6, step: 1 },
        flangeBolts: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasPressureGauge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Gate Valve', values: { colorway: 'crimson_iron', accentColor: '', spokeCount: 5, flangeBolts: 6, hasPressureGauge: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Utility Valve', values: { colorway: 'hazard_amber', accentColor: '', spokeCount: 3, flangeBolts: 4, hasPressureGauge: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Steam Valve', values: { colorway: 'brass_steam', accentColor: '', spokeCount: 6, flangeBolts: 8, hasPressureGauge: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Valve', values: { colorway: 'crimson_iron', accentColor: '#00E5FF', spokeCount: 4, flangeBolts: 6, hasPressureGauge: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Inline Valve', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', spokeCount: 6, flangeBolts: 4, hasPressureGauge: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['factory_pipe_junction', 'factory_pressure_boiler', 'factory_steam_manifold', 'factory_control_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_iron', 'hazard_amber', 'brass_steam'], 'crimson_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spokeCount = clampInt(options.spokeCount, 3, 6, 5);
    const flangeBolts = clampInt(options.flangeBolts, 4, 8, 6);
    const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spokeCount, flangeBolts, hasPressureGauge, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_iron: { body: '#3A414A', wheel: '#C93B4B', brass: '#D4A24C', steel: '#B8C4D0', base: '#2B3038', rubber: '#22262C', glow: '#FF9E2C' },
        hazard_amber: { body: '#454D59', wheel: '#E09B2D', brass: '#C8A658', steel: '#C2CDD8', base: '#272C34', rubber: '#1F2329', glow: '#00E5FF' },
        brass_steam: { body: '#2F4844', wheel: '#B84A39', brass: '#DFB15B', steel: '#D0D8E0', base: '#2A2D30', rubber: '#23201E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        baseW: 1.08 * S,
        baseH: 0.14 * S,
        baseD: 0.68 * S,
        pipeY: 0.48 * S,
        rPipe: 0.125 * S,
        rFlange: 0.23 * S,
        portX: 0.56 * S,
        rChamber: 0.24 * S,
        bonnetBaseY: 0.69 * S,
        bonnetTopY: 0.94 * S,
        glandTopY: 1.05 * S,
        wheelY: 1.22 * S,
        rWheel: 0.34 * S,
        rWheelTube: 0.036 * S,
        rGauge: 0.105 * S,
        gaugeX: 0.34 * S,
        gaugeY: 0.92 * S,
        gaugeZ: 0.16 * S,
        spokeCount,
        flangeBolts,
        hasPressureGauge
    });

    const matBase = makeMat('mat_valve_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_valve_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matBody = makeMat('mat_valve_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matWheel = makeMat('mat_valve_wheel', 'secondary_trim', {
        color: pal.wheel, roughness: 0.34, metalness: 0.26, hdrMetalness: 0.52,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_valve_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrassSpin = makeMat('mat_valve_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_valve_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_valve_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_valve_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlateDecal = makeCanvasDecal('mat_valve_plate_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E09B2D';
        ctx2d.fillRect(0, h - 42, w, 42);
        ctx2d.fillStyle = '#1E232B';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h);
            ctx2d.lineTo(i * 44 + 22, h);
            ctx2d.lineTo(i * 44 + 42, h - 42);
            ctx2d.lineTo(i * 44 + 20, h - 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 60);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('VALVE-04', w * 0.5, 76, w - 44);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('MAX 18 BAR', w * 0.5, 118, w - 44);
    }, { width: 256, height: 192, roughness: 0.44, metalness: 0.18 });

    const matGaugeDecal = makeCanvasDecal('mat_valve_gauge_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#252932';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, -Math.PI * 0.35, Math.PI * 0.22);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx2d.strokeStyle = '#252932';
            ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.30, cy + Math.sin(ang) * w * 0.30);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.39, cy + Math.sin(ang) * w * 0.39);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#252932';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + 56, w * 0.55);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.27, cy - h * 0.16);
        ctx2d.stroke();
        ctx2d.fillStyle = '#252932';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_valve_body) matByName.mat_valve_body.color.set(p.body);
        if (matByName.mat_valve_wheel) matByName.mat_valve_wheel.color.set(p.wheel);
        if (matByName.mat_valve_brass) matByName.mat_valve_brass.color.set(p.brass);
        if (matByName.mat_valve_brass_spin) matByName.mat_valve_brass_spin.color.set(p.brass);
        if (matByName.mat_valve_steel) matByName.mat_valve_steel.color.set(p.steel);
        if (matByName.mat_valve_base) matByName.mat_valve_base.color.set(p.base);
        if (matByName.mat_valve_beacon) {
            matByName.mat_valve_beacon.color.set(g);
            setDayEmissive(matByName.mat_valve_beacon, g, 0.28);
            setNightEmissive(matByName.mat_valve_beacon, g, 1.55);
        }
        if (matByName.mat_valve_gauge_decal) {
            setDayEmissive(matByName.mat_valve_gauge_decal, g, 0.12);
            setNightEmissive(matByName.mat_valve_gauge_decal, g, 0.95);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'valve_concrete_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, L.smooth, 0.96)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S], [0.022 * S, 0.028 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
    ], 6);
    for (const [ix, sx] of [-1, 1].entries()) {
        for (const [iz, sz] of [-1, 1].entries()) {
            const bolt = makeMesh(`valve_base_bolt_${ix * 2 + iz + 1}`, anchorBoltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH - 0.008 * S, sz * (L.baseD * 0.36));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.pipeY - L.baseH - 0.04 * S, 0.32 * S, 0.022 * S, 2, L.smooth, 0.88));
    const padGeo = makeRoundedBox(0.16 * S, 0.055 * S, 0.28 * S, 0.014 * S, 2, 2.3);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const saddle = markNamedPart(makeMesh(`valve_saddle_${tag}`, saddleGeo, matBody));
        saddle.position.set(sgn * 0.34 * S, L.baseH + (L.pipeY - L.baseH - 0.04 * S) * 0.5 - 0.01 * S, 0);
        animGroup.add(saddle);
        const pad = makeMesh(`valve_saddle_pad_${tag}`, padGeo, matRubber);
        pad.position.set(sgn * 0.34 * S, L.pipeY - L.rPipe - 0.008 * S, 0);
        animGroup.add(pad);
    }
    saddleGeo.dispose();
    padGeo.dispose();

    const chamberGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.22 * S],
        [0.14 * S, -0.22 * S],
        [0.21 * S, -0.15 * S],
        [L.rChamber, -0.04 * S],
        [L.rChamber, 0.06 * S],
        [0.20 * S, 0.16 * S],
        [0.15 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 16));
    const chamber = markNamedPart(makeMesh('valve_chamber_core', chamberGeo, matBody));
    chamber.position.set(0, L.pipeY, 0);
    animGroup.add(chamber);

    const bodyRibGeo = makeRoundedBox(0.32 * S, 0.16 * S, 0.065 * S, 0.016 * S, 2, L.smooth);
    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`valve_body_rib_${sgn > 0 ? 'f' : 'b'}`, bodyRibGeo, matBody);
        rib.position.set(0, L.pipeY, sgn * (L.rChamber - 0.018 * S));
        animGroup.add(rib);
    }
    bodyRibGeo.dispose();

    const pipeSpigotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPipe * 1.12, 0],
        [L.rPipe * 1.12, 0.10 * S],
        [L.rPipe, 0.14 * S],
        [L.rPipe, 0.30 * S],
        [L.rFlange, 0.30 * S],
        [L.rFlange, 0.37 * S],
        [L.rPipe * 0.86, 0.37 * S],
        [L.rPipe * 0.86, 0.39 * S],
        [0, 0.39 * S]
    ], 16));
    const gasketGeo = new THREE.TorusGeometry(L.rPipe * 1.04, 0.018 * S, 8, 18);
    gasketGeo.rotateY(Math.PI * 0.5);
    const flangeBoltGeo = makeLatheProfile([
        [0, -0.055 * S], [0.022 * S, -0.055 * S], [0.022 * S, 0.055 * S], [0, 0.055 * S]
    ], 6);
    flangeBoltGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spigot = markNamedPart(makeMesh(`valve_pipe_flange_${tag}`, pipeSpigotGeo, matBody));
        spigot.rotation.z = -sgn * Math.PI * 0.5;
        spigot.position.set(sgn * 0.17 * S, L.pipeY, 0);
        animGroup.add(spigot);

        const gasket = makeMesh(`valve_flange_gasket_${tag}`, gasketGeo, matRubber);
        gasket.position.set(sgn * 0.465 * S, L.pipeY, 0);
        animGroup.add(gasket);

        const rBoltRing = L.rFlange - 0.036 * S;
        for (let b = 0; b < L.flangeBolts; b++) {
            const ang = (b / L.flangeBolts) * Math.PI * 2 + Math.PI / L.flangeBolts;
            const fBolt = makeMesh(`valve_flange_bolt_${tag}_${b + 1}`, flangeBoltGeo, matSteel);
            fBolt.position.set(
                sgn * 0.505 * S,
                L.pipeY + Math.cos(ang) * rBoltRing,
                Math.sin(ang) * rBoltRing
            );
            animGroup.add(fBolt);
        }
    }
    pipeSpigotGeo.dispose();
    gasketGeo.dispose();
    flangeBoltGeo.dispose();

    const frontPlate = markNamedPart(makeMesh(
        'valve_front_plate',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.24 * S, 0.18 * S, 0.042 * S, 0.016 * S, 0.010 * S, 0.008 * S, { face: '+z' })),
        matBody
    ));
    frontPlate.position.set(0, L.pipeY, L.rChamber + 0.012 * S);
    animGroup.add(frontPlate);
    mountSurfaceDecal('valve_nameplate_decal', frontPlate, matPlateDecal, [0.19 * S, 0.135 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const backHatch = markNamedPart(makeMesh(
        'valve_back_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.20 * S, 0.045 * S, 0.016 * S, 2, L.smooth)),
        matBody
    ));
    backHatch.position.set(0, L.pipeY, -(L.rChamber + 0.014 * S));
    animGroup.add(backHatch);

    const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    for (const [rxIdx, rx] of [-1, 1].entries()) {
        for (const [ryIdx, ry] of [-1, 1].entries()) {
            const riv = makeMesh(`valve_hatch_rivet_${rxIdx * 2 + ryIdx + 1}`, rivetGeo, matBrass);
            riv.position.set(rx * 0.072 * S, L.pipeY + ry * 0.064 * S, -(L.rChamber + 0.036 * S));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const drainCock = makeMesh(
        'valve_drain_cock',
        makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.055 * S], [0.034 * S, 0.065 * S], [0.018 * S, 0.085 * S], [0, 0.085 * S]], 8),
        matBrass
    );
    drainCock.rotation.x = -Math.PI * 0.5;
    drainCock.position.set(0, L.pipeY - 0.015 * S, -(L.rChamber + 0.03 * S));
    animGroup.add(drainCock);

    const bonnetFlange = markNamedPart(makeMesh(
        'valve_bonnet_flange',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.19 * S, 0], [0.19 * S, 0.048 * S], [0.145 * S, 0.054 * S],
            [0.12 * S, 0.14 * S], [0.105 * S, 0.25 * S], [0, 0.25 * S]
        ], 14)),
        matBody
    ));
    bonnetFlange.position.set(0, L.bonnetBaseY, 0);
    animGroup.add(bonnetFlange);

    const bonnetStudGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const stud = makeMesh(`valve_bonnet_stud_${i + 1}`, bonnetStudGeo, matBrass);
        stud.position.set(Math.cos(ang) * 0.158 * S, L.bonnetBaseY + 0.042 * S, Math.sin(ang) * 0.158 * S);
        animGroup.add(stud);
    }
    bonnetStudGeo.dispose();

    const glandPts = [];
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        glandPts.push([Math.cos(a) * 0.095 * S, Math.sin(a) * 0.095 * S]);
    }
    const glandNut = markNamedPart(makeMesh(
        'valve_gland_nut',
        bakeConvexEdgeHighlight(makeBeveledExtrude(glandPts, 0.095 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 })),
        matBrass
    ));
    glandNut.position.set(0, L.bonnetTopY + 0.042 * S, 0);
    animGroup.add(glandNut);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `valve_yoke_pillar_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.125 * S, L.bonnetBaseY + 0.04 * S, 0],
            [sgn * 0.075 * S, L.glandTopY - 0.01 * S, 0],
            [0.022 * S, 0.018 * S],
            matSteel,
            { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const stemProfile = [[0, 0], [0.034 * S, 0]];
    const stemH = (L.wheelY - L.bonnetTopY) + 0.06 * S;
    for (let t = 0; t < 7; t++) {
        const y0 = (t / 7) * stemH;
        const yMid = ((t + 0.5) / 7) * stemH;
        const y1 = ((t + 1) / 7) * stemH;
        stemProfile.push([0.038 * S, y0], [0.029 * S, yMid], [0.038 * S, y1]);
    }
    stemProfile.push([0, stemH]);
    const stemMesh = markNamedPart(makeMesh('valve_threaded_stem', makeLatheProfile(stemProfile, 12), matSteel));
    stemMesh.position.set(0, L.bonnetTopY - 0.02 * S, 0);
    animGroup.add(stemMesh);

    const wheelPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.wheelY, 0], {
        role: 'valve_wheel', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rimGeo = new THREE.TorusGeometry(L.rWheel, L.rWheelTube, 10, 24);
    rimGeo.rotateX(Math.PI * 0.5);
    wheelPivot.add(markNamedPart(makeMesh('valve_wheel_rim', rimGeo, matWheel)));
    rimGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.055 * S], [0.078 * S, -0.055 * S], [0.088 * S, -0.02 * S],
        [0.088 * S, 0.035 * S], [0.065 * S, 0.055 * S], [0, 0.055 * S]
    ], 14);
    wheelPivot.add(markNamedPart(makeMesh('valve_wheel_hub', hubGeo, matWheel)));
    hubGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0.048 * S], [0.044 * S, 0.048 * S], [0.044 * S, 0.082 * S], [0.026 * S, 0.098 * S], [0, 0.098 * S]
    ], 6);
    wheelPivot.add(makeMesh('valve_wheel_cap_nut', capGeo, matBrassSpin));
    capGeo.dispose();

    const spokeLen = L.rWheel - 0.05 * S;
    const spokeGeo = makeRoundedBox(spokeLen, 0.034 * S, 0.036 * S, 0.010 * S, 1, 2.4);
    const gripNubGeo = makeRoundedBox(0.042 * S, 0.054 * S, 0.062 * S, 0.014 * S, 1, 2.2);
    for (let s = 0; s < L.spokeCount; s++) {
        const ang = (s / L.spokeCount) * Math.PI * 2;
        const spoke = makeMesh(`valve_wheel_spoke_${s + 1}`, spokeGeo, matWheel);
        spoke.rotation.y = ang;
        spoke.position.set(Math.cos(ang) * (spokeLen * 0.5 + 0.03 * S), 0, -Math.sin(ang) * (spokeLen * 0.5 + 0.03 * S));
        wheelPivot.add(spoke);

        const nub = makeMesh(`valve_wheel_grip_${s + 1}`, gripNubGeo, matWheel);
        nub.rotation.y = ang;
        nub.position.set(Math.cos(ang) * (L.rWheel + 0.018 * S), 0, -Math.sin(ang) * (L.rWheel + 0.018 * S));
        wheelPivot.add(nub);
    }
    spokeGeo.dispose();
    gripNubGeo.dispose();

    if (L.hasPressureGauge) {
        const siphonGeo = makeTaperedTube([
            [0.14 * S, L.pipeY + 0.14 * S, 0.08 * S],
            [0.27 * S, L.pipeY + 0.20 * S, 0.14 * S],
            [L.gaugeX, L.gaugeY - L.rGauge - 0.03 * S, L.gaugeZ],
            [L.gaugeX, L.gaugeY - L.rGauge + 0.015 * S, L.gaugeZ]
        ], [0.024 * S, 0.020 * S, 0.019 * S, 0.022 * S], 14, 8);
        animGroup.add(markNamedPart(makeMesh('valve_gauge_siphon', siphonGeo, matBrass)));

        const dialBodyGeo = makeLatheProfile([
            [0, -0.035 * S], [L.rGauge * 0.94, -0.035 * S], [L.rGauge, -0.02 * S],
            [L.rGauge, 0.028 * S], [L.rGauge * 0.92, 0.036 * S], [0, 0.036 * S]
        ], 18);
        dialBodyGeo.rotateX(Math.PI * 0.5);
        const dialBody = markNamedPart(makeMesh('valve_pressure_gauge', dialBodyGeo, matBrass));
        dialBody.position.set(L.gaugeX, L.gaugeY, L.gaugeZ);
        animGroup.add(dialBody);

        const dialDiam = L.rGauge * 1.66;
        mountSurfaceDecal('valve_gauge_face', dialBody, matGaugeDecal, [dialDiam, dialDiam], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const gaugeLens = makeMesh('valve_gauge_glass', new THREE.CylinderGeometry(L.rGauge * 0.86, L.rGauge * 0.86, 0.008 * S, 16), matGlass, false);
        gaugeLens.rotation.x = Math.PI * 0.5;
        gaugeLens.position.set(L.gaugeX, L.gaugeY, L.gaugeZ + 0.044 * S);
        animGroup.add(gaugeLens);

        const beaconStem = makeMesh(
            'valve_beacon_stem',
            makeLatheProfile([[0, 0], [0.045 * S, 0], [0.038 * S, 0.05 * S], [0.052 * S, 0.075 * S], [0, 0.075 * S]], 10),
            matBrass
        );
        beaconStem.position.set(-0.26 * S, L.pipeY + 0.14 * S, 0.11 * S);
        const beaconDome = markNamedPart(makeMesh('valve_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false));
        beaconDome.position.set(-0.26 * S, L.pipeY + 0.24 * S, 0.11 * S);
        animGroup.add(beaconStem, beaconDome);

        const bypassGeo = makeTaperedTube([
            [-0.36 * S, L.pipeY + 0.04 * S, -0.09 * S],
            [-0.28 * S, L.pipeY + 0.15 * S, -0.27 * S],
            [0, L.pipeY + 0.18 * S, -0.31 * S],
            [0.28 * S, L.pipeY + 0.15 * S, -0.27 * S],
            [0.36 * S, L.pipeY + 0.04 * S, -0.09 * S]
        ], 0.022 * S, 16, 8);
        animGroup.add(markNamedPart(makeMesh('valve_rear_bypass_pipe', bypassGeo, matBrass)));
    }

    addSocket('port_a', animGroup, [-L.portX, L.pipeY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.pipeY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_valve_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(wheelPivot, { name: 'col_valve_wheel', type: 'box', parentNode: wheelPivot, layer: 'mechanism' });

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