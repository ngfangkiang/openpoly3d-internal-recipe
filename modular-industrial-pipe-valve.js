// Asset: modular_industrial_pipe_valve | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Standard flanged modular pipe valve (OD = 0.25m, Z-axis ports, OS&Y rising stem + rotary handwheel)

export const meta = {
    id: 'modular_industrial_pipe_valve',
    name: 'Modular Industrial Pipe Valve',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'modular_flange'],
    sceneTags: ['pipe', 'valve', 'industrial', 'factory', 'machinery', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_iron', options: ['industrial_iron', 'hazard_yellow', 'steampunk_brass', 'cryo_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spokeCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasPressureGauge: { type: 'boolean', group: 'structure', default: true },
        hasBypassConduit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Gate Valve', values: { colorway: 'industrial_iron', accentColor: '', spokeCount: 4, hasPressureGauge: true, hasBypassConduit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Valve', values: { colorway: 'cryo_steel', accentColor: '', spokeCount: 3, hasPressureGauge: false, hasBypassConduit: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Manifold', values: { colorway: 'hazard_yellow', accentColor: '', spokeCount: 6, hasPressureGauge: true, hasBypassConduit: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Active Valve', values: { colorway: 'industrial_iron', accentColor: '#00E5FF', spokeCount: 5, hasPressureGauge: true, hasBypassConduit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Brass Steam Valve', values: { colorway: 'steampunk_brass', accentColor: '#FF9E2C', spokeCount: 4, hasPressureGauge: true, hasBypassConduit: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['modular_pipe_elbow_90', 'modular_pipe_t_junction', 'industrial_pressure_tank', 'factory_steam_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_iron', 'hazard_yellow', 'steampunk_brass', 'cryo_steel'], 'industrial_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spokeCount = clampInt(options.spokeCount, 3, 6, 4);
    const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
    const hasBypassConduit = options.hasBypassConduit !== undefined ? Boolean(options.hasBypassConduit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spokeCount, hasPressureGauge, hasBypassConduit, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_iron: { body: '#3C444F', pipe: '#525B67', wheel: '#C93B4B', brass: '#D4A24C', rubber: '#23272E', glow: '#FF9E2C' },
        hazard_yellow: { body: '#D99B26', pipe: '#434A54', wheel: '#2E333B', brass: '#B8C4D0', rubber: '#22262C', glow: '#FF3B6B' },
        steampunk_brass: { body: '#6B4831', pipe: '#4A3A32', wheel: '#D4A24C', brass: '#E2B86B', rubber: '#2A2320', glow: '#FF9E2C' },
        cryo_steel: { body: '#8A9AA8', pipe: '#B8C4D0', wheel: '#2F6FD6', brass: '#C7D2DC', rubber: '#27303A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pipeLen: 1.00 * S,
        halfLen: 0.50 * S,
        rPipe: 0.125 * S,
        rBore: 0.084 * S,
        rFlange: 0.215 * S,
        flangeThick: 0.048 * S,
        rBoltRing: 0.174 * S,
        rChamber: 0.195 * S,
        chamberLen: 0.38 * S,
        bonnetY: 0.205 * S,
        rBonnet: 0.145 * S,
        yokeTopY: 0.515 * S,
        wheelY: 0.585 * S,
        rWheel: 0.245 * S,
        rStem: 0.028 * S,
        rGauge: 0.094 * S,
        gaugeX: 0.255 * S,
        gaugeY: 0.175 * S,
        gaugeZ: 0.065 * S,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matBody = makeMat('mat_valve_body', 'metal_hardware', {
        color: pal.body, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matPipe = makeMat('mat_valve_pipe', 'metal_hardware', {
        color: pal.pipe, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_valve_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWheel = makeMat('mat_valve_wheel', 'primary_surface', {
        color: pal.wheel, roughness: 0.32, metalness: 0.28, hdrMetalness: 0.55,
        aoAxis: 'radial_y'
    });
    const matBrassSpin = makeMat('mat_valve_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_valve_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_valve_glass', 'glass_clear', {
        color: '#A9DFF7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matBeacon = makeMat('mat_valve_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_valve_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F6F3E8';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#252A32';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.35, -Math.PI * 0.18, Math.PI * 0.24);
        ctx2d.stroke();
        for (let t = 0; t <= 10; t++) {
            const ang = Math.PI * 0.75 + (t / 10) * Math.PI * 1.5;
            const rIn = t % 2 === 0 ? w * 0.28 : w * 0.32;
            const rOut = w * 0.39;
            ctx2d.strokeStyle = t >= 8 ? '#C93B4B' : '#252A32';
            ctx2d.lineWidth = t % 2 === 0 ? 5 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
            ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#252A32';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + w * 0.25, w * 0.45);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - w * 0.08, cy + h * 0.05);
        ctx2d.lineTo(cx + w * 0.27, cy - h * 0.17);
        ctx2d.stroke();
        ctx2d.fillStyle = '#252A32';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.04,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matSpecDecal = makeCanvasDecal('mat_valve_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D2229';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DN250 · PN40', w * 0.5, h * 0.42, w * 0.82);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('FLOW  >>>', w * 0.5, h * 0.74, w * 0.78);
    }, { width: 256, height: 128, transparent: false, roughness: 0.36, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_valve_body) matByName.mat_valve_body.color.set(p.body);
        if (matByName.mat_valve_pipe) matByName.mat_valve_pipe.color.set(p.pipe);
        if (matByName.mat_valve_wheel) matByName.mat_valve_wheel.color.set(p.wheel);
        if (matByName.mat_valve_brass) matByName.mat_valve_brass.color.set(p.brass);
        if (matByName.mat_valve_brass_spin) matByName.mat_valve_brass_spin.color.set(p.brass);
        if (matByName.mat_valve_rubber) matByName.mat_valve_rubber.color.set(p.rubber);
        if (matByName.mat_valve_beacon) {
            matByName.mat_valve_beacon.color.set(g);
            setDayEmissive(matByName.mat_valve_beacon, g, 0.28);
            setNightEmissive(matByName.mat_valve_beacon, g, 1.55);
        }
        if (matByName.mat_valve_gauge_decal) {
            setDayEmissive(matByName.mat_valve_gauge_decal, '#FFF6E5', 0.08);
            setNightEmissive(matByName.mat_valve_gauge_decal, g, 0.65);
        }
    });

    // 1. Primary Pipe Spool (watertight lathe along Z, recessed bores at both ports)
    const spoolGeo = makeLatheProfile([
        [0, -L.halfLen + 0.030 * S],
        [L.rBore, -L.halfLen + 0.030 * S],
        [L.rBore, -L.halfLen],
        [L.rPipe, -L.halfLen],
        [L.rPipe, -L.halfLen + 0.14 * S],
        [L.rPipe * 1.07, -L.halfLen + 0.17 * S],
        [L.rPipe * 1.07, L.halfLen - 0.17 * S],
        [L.rPipe, L.halfLen - 0.14 * S],
        [L.rPipe, L.halfLen],
        [L.rBore, L.halfLen],
        [L.rBore, L.halfLen - 0.030 * S],
        [0, L.halfLen - 0.030 * S]
    ], 20);
    spoolGeo.rotateX(Math.PI * 0.5);
    const pipeSpool = markNamedPart(makeMesh('pipe_spool_body', spoolGeo, matPipe));
    animGroup.add(pipeSpool);
    spoolGeo.dispose();

    // 2. Central Cast Valve Chamber & Reinforcing Belly Ribs
    const chamberGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rChamber * 1.96, L.rChamber * 2.08, L.chamberLen, 0.048 * S, 2, L.smoothness));
    const valveChamber = markNamedPart(makeMesh('valve_globe_chamber', chamberGeo, matBody));
    animGroup.add(valveChamber);
    chamberGeo.dispose();

    const ribGeo = makeRoundedBox(L.rChamber * 2.08, L.rChamber * 1.72, 0.042 * S, 0.012 * S, 1, 2.5);
    for (const [idx, rz] of [[-0.115 * S], [0.115 * S]].map((v, i) => [i + 1, v[0]])) {
        const rib = makeMesh(`valve_belly_rib_${idx}`, ribGeo, matBody);
        rib.position.set(0, -0.012 * S, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Bottom sump drain plug
    const drainGeo = makeLatheProfile([
        [0, -0.042 * S], [0.048 * S, -0.042 * S], [0.052 * S, -0.018 * S],
        [0.068 * S, -0.018 * S], [0.068 * S, 0.016 * S], [0, 0.016 * S]
    ], 6);
    const drainPlug = makeMesh('valve_drain_plug', drainGeo, matBrass);
    drainPlug.position.set(0, -L.rChamber * 1.02, 0);
    animGroup.add(drainPlug);
    drainGeo.dispose();

    // 3. Mating Pipe Flanges, Matte Rubber Expansion Collars & 12 Flange Bolts
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPipe * 0.92, -L.flangeThick * 0.5],
        [L.rFlange - 0.008 * S, -L.flangeThick * 0.5],
        [L.rFlange, -L.flangeThick * 0.36],
        [L.rFlange, L.flangeThick * 0.36],
        [L.rFlange - 0.008 * S, L.flangeThick * 0.5],
        [L.rPipe * 0.92, L.flangeThick * 0.5]
    ], 20));
    flangeGeo.rotateX(Math.PI * 0.5);

    const gasketGeo = makeLatheProfile([
        [L.rPipe * 0.96, -0.016 * S],
        [L.rPipe + 0.036 * S, -0.016 * S],
        [L.rPipe + 0.038 * S, 0],
        [L.rPipe + 0.036 * S, 0.016 * S],
        [L.rPipe * 0.96, 0.016 * S]
    ], 18);
    gasketGeo.rotateX(Math.PI * 0.5);

    const boltGeo = makeLatheProfile([
        [0, -0.038 * S], [0.018 * S, -0.038 * S], [0.020 * S, -0.018 * S],
        [0.014 * S, -0.018 * S], [0.014 * S, 0.018 * S],
        [0.020 * S, 0.018 * S], [0.018 * S, 0.038 * S], [0, 0.038 * S]
    ], 6);
    boltGeo.rotateX(Math.PI * 0.5);

    const flangeA = markNamedPart(makeMesh('flange_ring_a', flangeGeo, matPipe));
    flangeA.position.set(0, 0, -L.halfLen + L.flangeThick * 0.5);
    const flangeB = markNamedPart(makeMesh('flange_ring_b', flangeGeo, matPipe));
    flangeB.position.set(0, 0, L.halfLen - L.flangeThick * 0.5);
    animGroup.add(flangeA, flangeB);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'a' : 'b';
        const zFlange = sgn * (L.halfLen - L.flangeThick * 0.5);
        const gasket = makeMesh(`flange_gasket_${tag}`, gasketGeo, matRubber);
        gasket.position.set(0, 0, sgn * (L.halfLen - L.flangeThick - 0.014 * S));
        animGroup.add(gasket);

        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2 + Math.PI / 6;
            const bolt = makeMesh(`flange_bolt_${tag}_${b + 1}`, boltGeo, matBrass);
            bolt.position.set(Math.cos(ang) * L.rBoltRing, Math.sin(ang) * L.rBoltRing, zFlange);
            animGroup.add(bolt);
        }
    }
    flangeGeo.dispose();
    gasketGeo.dispose();
    boltGeo.dispose();

    // 4. Cast Flow-Direction Arrow Badges & Industrial Nameplate Decal
    const arrowPts = [
        [-0.065 * S, -0.014 * S], [0.012 * S, -0.014 * S], [0.012 * S, -0.034 * S],
        [0.068 * S, 0], [0.012 * S, 0.034 * S], [0.012 * S, 0.014 * S], [-0.065 * S, 0.014 * S]
    ];
    const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.003 * S }));
    const arrowL = makeMesh('valve_flow_arrow_l', arrowGeo, matBrass);
    arrowL.position.set(L.rChamber * 0.99, 0.088 * S, -0.06 * S);
    const arrowR = makeMesh('valve_flow_arrow_r', arrowGeo, matBrass);
    arrowR.position.set(-L.rChamber * 0.99, 0.088 * S, 0.0);
    animGroup.add(arrowL, arrowR);
    arrowGeo.dispose();

    const specPlate = markNamedPart(makeMesh('valve_spec_plate', makeRoundedBox(0.018 * S, 0.092 * S, 0.175 * S, 0.005 * S, 1, 2.5), matPipe));
    specPlate.position.set(L.rChamber * 0.99, -0.055 * S, -0.02 * S);
    animGroup.add(specPlate);
    mountSurfaceDecal('valve_spec_decal', specPlate, matSpecDecal, [0.156 * S, 0.076 * S], {
        face: '+x', surfaceOffset: 0.004 * S, parent: animGroup
    });

    // 5. Bolted Bonnet Collar, Packing Gland & Twin OS&Y Yoke Pillars
    const bonnetCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBonnet, 0], [L.rBonnet, 0.046 * S],
        [L.rBonnet * 0.72, 0.058 * S], [L.rBonnet * 0.72, 0.105 * S], [0, 0.105 * S]
    ], 18));
    const bonnetCollar = markNamedPart(makeMesh('bonnet_collar', bonnetCollarGeo, matBody));
    bonnetCollar.position.set(0, L.bonnetY - 0.016 * S, 0);
    animGroup.add(bonnetCollar);
    bonnetCollarGeo.dispose();

    const bonnetBoltGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.024 * S], [0, 0.024 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const bBolt = makeMesh(`bonnet_bolt_${i + 1}`, bonnetBoltGeo, matBrass);
        bBolt.position.set(Math.cos(ang) * (L.rBonnet * 0.82), L.bonnetY + 0.026 * S, Math.sin(ang) * (L.rBonnet * 0.82));
        animGroup.add(bBolt);
    }
    bonnetBoltGeo.dispose();

    const glandGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.048 * S],
        [0.052 * S, 0.056 * S], [0.052 * S, 0.098 * S],
        [0.064 * S, 0.102 * S], [0.064 * S, 0.132 * S], [0, 0.132 * S]
    ], 8);
    const glandTower = markNamedPart(makeMesh('bonnet_gland_tower', glandGeo, matBrass));
    glandTower.position.set(0, L.bonnetY + 0.075 * S, 0);
    animGroup.add(glandTower);
    glandGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pillar = makeStrutBetween(
            `yoke_pillar_${tag}`,
            [sgn * 0.105 * S, L.bonnetY + 0.02 * S, 0],
            [sgn * 0.078 * S, L.yokeTopY, 0],
            [0.024 * S, 0.020 * S],
            matBody,
            { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
        );
        markNamedPart(pillar);
    }

    const yokeBridge = markNamedPart(makeMesh('yoke_bridge', bakeConvexEdgeHighlight(makeRoundedBox(0.215 * S, 0.058 * S, 0.088 * S, 0.016 * S, 2, 2.5)), matBody));
    yokeBridge.position.set(0, L.yokeTopY, 0);
    animGroup.add(yokeBridge);

    // 6. Rising Threaded Stem (Prismatic Slide) & Rotary Handwheel (rotor_pivot)
    const stemPivot = markNamedPart(mountPivotAtLocal('stem_pivot', animGroup, [0, L.bonnetY + 0.18 * S, 0], {
        role: 'valve_stem', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 0.10 * S] }
    }));
    const stemGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rStem, -0.02 * S], [L.rStem, 0.275 * S],
        [L.rStem * 0.72, 0.295 * S], [0, 0.295 * S]
    ], 12);
    const stemMesh = markNamedPart(makeMesh('valve_stem_screw', stemGeo, matBrass));
    stemPivot.add(stemMesh);
    stemGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.wheelY, 0], {
        role: 'valve_wheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.026 * S, 10, 24);
    rimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('valve_wheel_rim', rimGeo, matWheel)));
    rimGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.036 * S], [0.056 * S, -0.036 * S], [0.056 * S, 0.028 * S],
        [0.038 * S, 0.034 * S], [0.038 * S, 0.056 * S], [0, 0.056 * S]
    ], 12);
    rotorPivot.add(markNamedPart(makeMesh('valve_wheel_hub', hubGeo, matBrassSpin)));
    hubGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rWheel - 0.025 * S, 0.024 * S, 0.026 * S, 0.007 * S, 1, 2.5);
    for (let s = 0; s < spokeCount; s++) {
        const ang = (s / spokeCount) * Math.PI * 2;
        const spoke = makeMesh(`valve_wheel_spoke_${s + 1}`, spokeGeo, matWheel);
        spoke.position.set(Math.cos(ang) * (L.rWheel * 0.5), 0, Math.sin(ang) * (L.rWheel * 0.5));
        spoke.rotation.y = -ang;
        rotorPivot.add(spoke);
    }
    spokeGeo.dispose();

    // 7. Optional Side Pressure Gauge Assembly (strictly below rotor_pivot sweep)
    if (hasPressureGauge) {
        const gaugeStem = makeStrutBetween(
            'gauge_stem_elbow',
            [L.rChamber * 0.85, 0.095 * S, L.gaugeZ],
            [L.gaugeX, L.gaugeY - L.rGauge * 0.82, L.gaugeZ],
            [0.024 * S, 0.020 * S],
            matBrass,
            { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
        );
        markNamedPart(gaugeStem);

        const drumGeo = makeLatheProfile([
            [0, -0.034 * S], [L.rGauge * 0.96, -0.034 * S], [L.rGauge, -0.024 * S],
            [L.rGauge, 0.028 * S], [L.rGauge * 0.94, 0.034 * S], [0, 0.034 * S]
        ], 20);
        drumGeo.rotateX(Math.PI * 0.5);
        const gaugeDrum = markNamedPart(makeMesh('gauge_body_drum', drumGeo, matBrass));
        gaugeDrum.position.set(L.gaugeX, L.gaugeY, L.gaugeZ);
        animGroup.add(gaugeDrum);
        drumGeo.dispose();

        const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.93, 0.012 * S, 8, 20);
        const gaugeBezel = makeMesh('gauge_bezel_ring', bezelGeo, matBody);
        gaugeBezel.position.set(L.gaugeX, L.gaugeY, L.gaugeZ + 0.034 * S);
        animGroup.add(gaugeBezel);
        bezelGeo.dispose();

        const dialDiam = L.rGauge * 2 * 0.84;
        mountSurfaceDecal('gauge_face_decal', gaugeDrum, matGaugeDecal, [dialDiam, dialDiam], {
            face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
        });

        const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.86, L.rGauge * 0.86, 0.006 * S, 18);
        lensGeo.rotateX(Math.PI * 0.5);
        const gaugeLens = makeMesh('gauge_glass_lens', lensGeo, matGlass, false);
        gaugeLens.position.set(L.gaugeX, L.gaugeY, L.gaugeZ + 0.042 * S);
        animGroup.add(gaugeLens);
        lensGeo.dispose();
    }

    // 8. Optional Asymmetric Bypass Pressure-Equalizer Conduit & Status Beacon (-X side)
    if (hasBypassConduit) {
        const bypassPts = [
            [-L.rPipe * 0.82, -0.04 * S, -0.34 * S],
            [-0.255 * S, -0.04 * S, -0.31 * S],
            [-0.275 * S, -0.02 * S, -0.14 * S],
            [-0.275 * S, -0.02 * S, 0.14 * S],
            [-0.255 * S, -0.04 * S, 0.31 * S],
            [-L.rPipe * 0.82, -0.04 * S, 0.34 * S]
        ];
        const bypassGeo = makeTaperedTube(bypassPts, 0.022 * S, 24, 10, { capEnds: true });
        const bypassTube = markNamedPart(makeMesh('bypass_conduit_tube', bypassGeo, matBrass));
        animGroup.add(bypassTube);
        bypassGeo.dispose();

        const collarGeo = makeLatheProfile([[0, -0.022 * S], [0.038 * S, -0.022 * S], [0.038 * S, 0.022 * S], [0, 0.022 * S]], 8);
        collarGeo.rotateZ(Math.PI * 0.5);
        for (const [tag, cz] of [['a', -0.34 * S], ['b', 0.34 * S]]) {
            const collar = makeMesh(`bypass_collar_${tag}`, collarGeo, matBody);
            collar.position.set(-L.rPipe * 1.02, -0.04 * S, cz);
            animGroup.add(collar);
        }
        collarGeo.dispose();

        const beaconPedGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.045 * S], [0.032 * S, 0.056 * S], [0, 0.056 * S]], 10);
        const beaconPed = makeMesh('bypass_beacon_base', beaconPedGeo, matBody);
        beaconPed.position.set(-0.275 * S, -0.012 * S, -0.14 * S);
        const beaconDome = markNamedPart(makeMesh('bypass_status_beacon', new THREE.SphereGeometry(0.034 * S, 10, 8), matBeacon, false));
        beaconDome.position.set(-0.275 * S, 0.058 * S, -0.14 * S);
        animGroup.add(beaconPed, beaconDome);
        beaconPedGeo.dispose();
    }

    // 9. Pipe Port Sockets & Analytical Mechanism Colliders
    addSocket('port_a', animGroup, [0, 0, -L.halfLen], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('port_b', animGroup, [0, 0, L.halfLen], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });

    addAutoCollider([pipeSpool, valveChamber, flangeA, flangeB], {
        name: 'col_valve_pipe_body', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider([yokeBridge, rotorPivot], {
        name: 'col_valve_yoke_wheel', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'locked', rigMetrics: {}
    });
}