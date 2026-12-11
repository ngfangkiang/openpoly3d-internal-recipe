// Asset: underground_water_main | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy ductile cast-iron municipal water main manifold on concrete utility trench bed,
// bolted end flanges, rotary gate-valve handwheel, circular pressure gauge, telemetry beacon & bypass loop.

export const meta = {
    id: 'underground_water_main',
    name: 'Underground Water Main',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'utility_valve'],
    sceneTags: ['water_main', 'pipe', 'valve', 'underground', 'utility', 'industrial', 'factory', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'municipal_blue', options: ['municipal_blue', 'cast_iron_brass', 'industrial_hazard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flangeBolts: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        spokeCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasBypassLine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Municipal Main Valve', values: { colorway: 'municipal_blue', accentColor: '', flangeBolts: 8, spokeCount: 4, hasBypassLine: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Iron Segment', values: { colorway: 'cast_iron_brass', accentColor: '', flangeBolts: 6, spokeCount: 3, hasBypassLine: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 12-Bolt Manifold', values: { colorway: 'industrial_hazard', accentColor: '', flangeBolts: 12, spokeCount: 6, hasBypassLine: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Flow Telemetry', values: { colorway: 'municipal_blue', accentColor: '#00E5FF', flangeBolts: 8, spokeCount: 5, hasBypassLine: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Cast-Iron Trunk', values: { colorway: 'cast_iron_brass', accentColor: '#FF9E2C', flangeBolts: 10, spokeCount: 4, hasBypassLine: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['utility_manhole_vault', 'industrial_water_pump_unit', 'municipal_fire_hydrant', 'storm_drain_culvert_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['municipal_blue', 'cast_iron_brass', 'industrial_hazard'], 'municipal_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flangeBolts = clampInt(options.flangeBolts, 6, 12, 8);
    const spokeCount = clampInt(options.spokeCount, 3, 6, 4);
    const hasBypassLine = options.hasBypassLine !== undefined ? Boolean(options.hasBypassLine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, flangeBolts, spokeCount, hasBypassLine, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        municipal_blue: { pipe: '#2E5B88', iron: '#3A414A', brass: '#D4A24C', wheel: '#C93B4B', concrete: '#7A828E', rubber: '#262A30', glow: '#00E5FF' },
        cast_iron_brass: { pipe: '#3E4652', iron: '#2C323B', brass: '#D8A852', wheel: '#D4A24C', concrete: '#767B84', rubber: '#22262C', glow: '#FF9E2C' },
        industrial_hazard: { pipe: '#4A5260', iron: '#323842', brass: '#C8D2DC', wheel: '#E09F2D', concrete: '#6E747E', rubber: '#24282E', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.municipal_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.52 * S,
        baseH: 0.16 * S,
        baseD: 0.96 * S,
        axleY: 0.58 * S,
        rPipe: 0.22 * S,
        rFlange: 0.31 * S,
        pipeHalfL: 0.86 * S,
        saddleX: 0.46 * S,
        bonnetW: 0.38 * S,
        bonnetH: 0.46 * S,
        bonnetD: 0.38 * S,
        valveWheelY: 1.42 * S,
        rWheel: 0.24 * S,
        rGauge: 0.095 * S,
        rBypass: 0.042 * S,
        flangeBolts,
        spokeCount
    });

    const matConcrete = makeMat('mat_wm_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_wm_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
    });
    const matPipe = makeMat('mat_wm_pipe', 'primary_surface', {
        color: pal.pipe, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_wm_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_wm_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWheel = makeMat('mat_wm_wheel', 'metal_hardware', {
        color: pal.wheel, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_wm_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_wm_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.municipal_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wm_pipe) matByName.mat_wm_pipe.color.set(p.pipe);
        if (matByName.mat_wm_iron) matByName.mat_wm_iron.color.set(p.iron);
        if (matByName.mat_wm_brass) matByName.mat_wm_brass.color.set(p.brass);
        if (matByName.mat_wm_wheel) matByName.mat_wm_wheel.color.set(p.wheel);
        if (matByName.mat_wm_concrete) matByName.mat_wm_concrete.color.set(p.concrete);
        if (matByName.mat_wm_beacon) {
            matByName.mat_wm_beacon.color.set(g);
            setDayEmissive(matByName.mat_wm_beacon, g, 0.25);
            setNightEmissive(matByName.mat_wm_beacon, g, 1.55);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'wm_concrete_trench_bed',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.5)),
        matConcrete
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const sumpLipGeo = makeRoundedBox(L.baseW - 0.14 * S, 0.024 * S, 0.12 * S, 0.008 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const curb = makeMesh(`wm_trench_curb_${sz > 0 ? 'f' : 'b'}`, sumpLipGeo, matConcrete);
        curb.position.set(0, L.baseH + 0.008 * S, sz * (L.baseD * 0.5 - 0.09 * S));
        animGroup.add(curb);
    }
    sumpLipGeo.dispose();

    const anchorBoltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.022 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`wm_base_anchor_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.014 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    const saddlePts = [];
    const sBotY = L.baseH - 0.02 * S;
    const sTopY = L.axleY - 0.02 * S;
    saddlePts.push([-0.34 * S, sBotY], [0.34 * S, sBotY], [0.29 * S, sTopY]);
    for (let i = 0; i <= 8; i++) {
        const ang = (i / 8) * Math.PI;
        const u = Math.cos(ang) * (L.rPipe + 0.008 * S);
        const v = L.axleY - Math.sin(ang) * (L.rPipe - 0.012 * S);
        saddlePts.push([u, Math.min(sTopY, v)]);
    }
    saddlePts.push([-0.29 * S, sTopY]);
    const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, 0.18 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S }));

    const strapPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = -0.18 + (i / 10) * (Math.PI + 0.36);
        strapPts.push([0, L.axleY + Math.sin(ang) * (L.rPipe + 0.014 * S), Math.cos(ang) * (L.rPipe + 0.014 * S)]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.018 * S, 16, 8, { profile: 'strap', aspect: 1.8, normalHint: [1, 0, 0] });

    const buttressGeo = makeRoundedBox(0.14 * S, 0.22 * S, 0.14 * S, 0.016 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const saddle = markNamedPart(makeMesh(`wm_pipe_saddle_${tag}`, saddleGeo, matConcrete));
        saddle.position.set(sgn * L.saddleX, 0, 0);
        animGroup.add(saddle);

        const strap = markNamedPart(makeMesh(`wm_saddle_strap_${tag}`, strapGeo, matIron));
        strap.position.set(sgn * L.saddleX, 0, 0);
        animGroup.add(strap);

        const buttress = makeMesh(`wm_rear_buttress_${tag}`, buttressGeo, matConcrete);
        buttress.position.set(sgn * L.saddleX, L.baseH + 0.09 * S, -0.34 * S);
        animGroup.add(buttress);
    }
    saddleGeo.dispose();
    strapGeo.dispose();
    buttressGeo.dispose();

    const pL = L.pipeHalfL;
    const rP = L.rPipe;
    const rF = L.rFlange;
    const rBore = rP * 0.72;
    const pipeProfile = [
        [0, -pL + 0.14 * S], [rBore, -pL + 0.14 * S], [rBore, -pL],
        [rF, -pL], [rF, -pL + 0.065 * S], [rP + 0.032 * S, -pL + 0.085 * S],
        [rP, -pL + 0.12 * S], [rP, -0.34 * S], [rP + 0.022 * S, -0.32 * S],
        [rP + 0.022 * S, -0.27 * S], [rP, -0.25 * S], [rP, 0.25 * S],
        [rP + 0.022 * S, 0.27 * S], [rP + 0.022 * S, 0.32 * S], [rP, 0.34 * S],
        [rP, pL - 0.12 * S], [rP + 0.032 * S, pL - 0.085 * S], [rF, pL - 0.065 * S],
        [rF, pL], [rBore, pL], [rBore, pL - 0.14 * S], [0, pL - 0.14 * S]
    ];
    const trunkGeo = makeLatheProfile(pipeProfile, 22);
    const trunkPipe = markNamedPart(makeMesh('wm_main_trunk_pipe', trunkGeo, matPipe));
    trunkPipe.rotation.z = -Math.PI * 0.5;
    trunkPipe.position.set(0, L.axleY, 0);
    animGroup.add(trunkPipe);
    trunkGeo.dispose();

    const gasketGeo = makeLatheProfile([[rBore + 0.008 * S, 0], [rF - 0.012 * S, 0], [rF - 0.012 * S, 0.014 * S], [rBore + 0.008 * S, 0.014 * S], [rBore + 0.008 * S, 0]], 20);
    const flangeBoltGeo = makeLatheProfile([[0, -0.048 * S], [0.022 * S, -0.048 * S], [0.022 * S, 0.048 * S], [0, 0.048 * S]], 6);
    const boltRingR = (rP + rF) * 0.52;
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const gasket = makeMesh(`wm_flange_gasket_${sideTag}`, gasketGeo, matRubber);
        gasket.rotation.z = -sgn * Math.PI * 0.5;
        gasket.position.set(sgn * (pL - 0.004 * S), L.axleY, 0);
        animGroup.add(gasket);

        for (let b = 0; b < L.flangeBolts; b++) {
            const ang = (b / L.flangeBolts) * Math.PI * 2;
            const fb = makeMesh(`wm_flange_bolt_${sideTag}_${b + 1}`, flangeBoltGeo, matBrass);
            fb.rotation.z = -Math.PI * 0.5;
            fb.position.set(
                sgn * (pL - 0.032 * S),
                L.axleY + Math.cos(ang) * boltRingR,
                Math.sin(ang) * boltRingR
            );
            animGroup.add(fb);
        }
    }
    gasketGeo.dispose();
    flangeBoltGeo.dispose();

    const bonnetBody = markNamedPart(makeMesh(
        'wm_valve_bonnet_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bonnetW, L.bonnetH, L.bonnetD, 0.032 * S, 2, 2.5)),
        matPipe
    ));
    bonnetBody.position.set(0, L.axleY + 0.17 * S, 0);
    animGroup.add(bonnetBody);

    const bonnetFlange = markNamedPart(makeMesh(
        'wm_valve_bonnet_flange',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bonnetW + 0.08 * S, 0.072 * S, L.bonnetD + 0.08 * S, 0.016 * S, 2, 2.55)),
        matIron
    ));
    bonnetFlange.position.set(0, L.axleY + 0.41 * S, 0);
    animGroup.add(bonnetFlange);

    const bBoltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.030 * S], [0, 0.030 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bb = makeMesh(`wm_bonnet_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bBoltGeo, matBrass);
            bb.position.set(sx * (L.bonnetW * 0.48), L.axleY + 0.44 * S, sz * (L.bonnetD * 0.48));
            animGroup.add(bb);
        }
    }
    bBoltGeo.dispose();

    const neckGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.04 * S],
        [0.095 * S, 0.12 * S], [0.085 * S, 0.22 * S], [0, 0.22 * S]
    ], 14);
    const bonnetNeck = markNamedPart(makeMesh('wm_valve_bonnet_neck', neckGeo, matIron));
    bonnetNeck.position.set(0, L.axleY + 0.44 * S, 0);
    animGroup.add(bonnetNeck);
    neckGeo.dispose();

    const glandGeo = makeLatheProfile([[0, 0], [0.074 * S, 0], [0.074 * S, 0.068 * S], [0.056 * S, 0.082 * S], [0, 0.082 * S]], 6);
    const glandNut = markNamedPart(makeMesh('wm_packing_gland_nut', glandGeo, matBrass));
    glandNut.position.set(0, L.axleY + 0.65 * S, 0);
    animGroup.add(glandNut);
    glandGeo.dispose();

    const stemH = L.valveWheelY - (L.axleY + 0.70 * S) + 0.04 * S;
    const stemGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, stemH], [0.024 * S, stemH + 0.015 * S], [0, stemH + 0.015 * S]], 12);
    const valveStem = markNamedPart(makeMesh('wm_valve_stem', stemGeo, matBrass));
    valveStem.position.set(0, L.axleY + 0.70 * S, 0);
    animGroup.add(valveStem);
    stemGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveWheelY, 0], {
        role: 'valve_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.026 * S, 10, 22);
    wheelRimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('wm_handwheel_rim', wheelRimGeo, matWheel)));
    wheelRimGeo.dispose();

    const wheelHubGeo = makeLatheProfile([[0, -0.038 * S], [0.058 * S, -0.038 * S], [0.058 * S, 0.038 * S], [0.042 * S, 0.052 * S], [0, 0.052 * S]], 12);
    rotorPivot.add(markNamedPart(makeMesh('wm_handwheel_hub', wheelHubGeo, matBrass)));
    wheelHubGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rWheel - 0.02 * S, 0.026 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i / L.spokeCount) * Math.PI * 2;
        const sp = makeMesh(`wm_handwheel_spoke_${i + 1}`, spokeGeo, matWheel);
        sp.position.set(Math.cos(ang) * (L.rWheel * 0.5), 0, Math.sin(ang) * (L.rWheel * 0.5));
        sp.rotation.y = -ang;
        rotorPivot.add(sp);
    }
    spokeGeo.dispose();

    const plaque = makeMesh('wm_bonnet_nameplate', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.12 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matIron);
    plaque.position.set(0, L.axleY + 0.21 * S, L.bonnetD * 0.5 + 0.008 * S);
    animGroup.add(plaque);

    const matStencil = makeCanvasDecal('mat_wm_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('WATER MAIN', w * 0.5, h * 0.36, w - 44);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('DN300 · 16 BAR >>', w * 0.5, h * 0.70, w - 44);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('wm_stencil_decal', plaque, matStencil, [0.27 * S, 0.10 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugePos = [-0.30 * S, L.axleY + L.rPipe + 0.16 * S, L.rPipe * 0.80];
    makeStrutBetween(
        'wm_gauge_riser',
        [-0.30 * S, L.axleY + L.rPipe * 0.52, L.rPipe * 0.56],
        [gaugePos[0], gaugePos[1] - L.rGauge * 0.65, gaugePos[2]],
        0.022 * S, matBrass, { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    );
    const gaugeGeo = makeLatheProfile([
        [0, -0.044 * S], [L.rGauge * 0.90, -0.044 * S], [L.rGauge, -0.028 * S],
        [L.rGauge, 0.036 * S], [L.rGauge * 0.86, 0.045 * S], [0, 0.045 * S]
    ], 18);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('wm_pressure_gauge_casing', gaugeGeo, matBrass));
    gaugeBody.position.set(gaugePos[0], gaugePos[1], gaugePos[2]);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_wm_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#F7F3E8';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#252A34';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.43, Math.PI * 0.78, Math.PI * 2.22); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.43, Math.PI * 1.85, Math.PI * 2.22); ctx2d.stroke();
        ctx2d.fillStyle = '#252A34';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, h * 0.76, w * 0.46);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#252A34';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('wm_pressure_dial_decal', gaugeBody, matGaugeDial, [0.145 * S, 0.145 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.80, L.rGauge * 0.80, 0.008 * S, 16);
    lensGeo.rotateX(Math.PI * 0.5);
    const gaugeLens = makeMesh('wm_gauge_glass_lens', lensGeo, matGlass, false);
    gaugeLens.position.set(gaugePos[0], gaugePos[1], gaugePos[2] + 0.052 * S);
    animGroup.add(gaugeLens);
    lensGeo.dispose();

    const teleBox = markNamedPart(makeMesh(
        'wm_telemetry_sensor_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.22 * S, 0.18 * S, 0.018 * S, 2, 2.5)),
        matIron
    ));
    teleBox.position.set(0.46 * S, L.baseH + 0.105 * S, 0.32 * S);
    animGroup.add(teleBox);

    const beaconBase = makeMesh('wm_beacon_base', makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.032 * S], [0.042 * S, 0.046 * S], [0, 0.046 * S]], 10), matBrass);
    beaconBase.position.set(0.46 * S, L.baseH + 0.21 * S, 0.32 * S);
    const beaconDome = markNamedPart(makeMesh('wm_status_beacon', new THREE.SphereGeometry(0.048 * S, 12, 10), matGlow, false));
    beaconDome.position.set(0.46 * S, L.baseH + 0.265 * S, 0.32 * S);
    animGroup.add(beaconBase, beaconDome);

    const cablePts = [
        [0.36 * S, L.baseH + 0.14 * S, 0.28 * S],
        [0.24 * S, L.baseH + 0.22 * S, 0.24 * S],
        [0.14 * S, L.axleY + 0.04 * S, 0.18 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.016 * S, 14, 8);
    animGroup.add(makeMesh('wm_telemetry_conduit', cableGeo, matRubber));
    cableGeo.dispose();

    const bleedGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.04 * S], [0.028 * S, 0.04 * S], [0.028 * S, 0.12 * S], [0, 0.12 * S]], 10);
    bleedGeo.rotateX(-Math.PI * 0.5);
    const bleedSpigot = makeMesh('wm_rear_bleed_spigot', bleedGeo, matBrass);
    bleedSpigot.position.set(0, L.axleY - 0.02 * S, -L.bonnetD * 0.5 + 0.01 * S);
    animGroup.add(bleedSpigot);
    bleedGeo.dispose();

    if (hasBypassLine) {
        const bpZ = -(L.rPipe + 0.14 * S);
        const bypassPts = [
            [-0.36 * S, L.axleY + 0.03 * S, -(L.rPipe - 0.02 * S)],
            [-0.36 * S, L.axleY + 0.06 * S, bpZ],
            [0, L.axleY + 0.10 * S, bpZ - 0.02 * S],
            [0.36 * S, L.axleY + 0.06 * S, bpZ],
            [0.36 * S, L.axleY + 0.03 * S, -(L.rPipe - 0.02 * S)]
        ];
        const bypassGeo = makeTaperedTube(bypassPts, L.rBypass, 22, 10);
        animGroup.add(markNamedPart(makeMesh('wm_rear_bypass_pipe', bypassGeo, matBrass)));
        bypassGeo.dispose();

        const collarGeo = makeLatheProfile([[0, 0], [L.rBypass * 1.65, 0], [L.rBypass * 1.65, 0.042 * S], [0, 0.042 * S]], 10);
        collarGeo.rotateX(-Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const collar = makeMesh(`wm_bypass_collar_${sgn > 0 ? 'l' : 'r'}`, collarGeo, matIron);
            collar.position.set(sgn * 0.36 * S, L.axleY + 0.04 * S, -(L.rPipe - 0.01 * S));
            animGroup.add(collar);
        }
        collarGeo.dispose();

        const standH = 0.36 * S;
        const standGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.056 * S, 0.05 * S],
            [0.044 * S, 0.06 * S], [0.044 * S, standH - 0.09 * S],
            [0.072 * S, standH - 0.07 * S], [0.072 * S, standH - 0.02 * S],
            [0.048 * S, standH], [0, standH]
        ], 14);
        const airRelease = markNamedPart(makeMesh('wm_air_release_standpipe', standGeo, matIron));
        airRelease.position.set(0.36 * S, L.axleY + 0.04 * S, bpZ);
        animGroup.add(airRelease);
        standGeo.dispose();

        const lever = makeMesh('wm_bypass_isolation_lever', makeRoundedBox(0.14 * S, 0.024 * S, 0.028 * S, 0.008 * S, 1, 2.5), matWheel);
        lever.position.set(0.42 * S, L.axleY + 0.20 * S, bpZ);
        animGroup.add(lever);
    }

    addSocket('port_a', animGroup, [-L.pipeHalfL, L.axleY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pipeHalfL, L.axleY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_water_main_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}