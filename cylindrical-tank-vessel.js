// Asset: cylindrical_tank_vessel | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'cylindrical_tank_vessel',
    name: 'Cylindrical Tank Vessel',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'pressure_vessel'],
    sceneTags: ['tank', 'vessel', 'cylinder', 'factory', 'machinery', 'industrial', 'pressure'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_steel', options: ['industrial_steel', 'hazard_amber', 'cryo_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankAspect: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.30, step: 0.05 },
        hasAccessLadder: { type: 'boolean', group: 'structure', default: true },
        hasSideManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Industrial Steel Vessel',
            values: { colorway: 'industrial_steel', accentColor: '', tankAspect: 1.0, hasAccessLadder: true, hasSideManifold: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Buffer Tank',
            values: { colorway: 'hazard_amber', accentColor: '', tankAspect: 0.85, hasAccessLadder: false, hasSideManifold: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tall Cryo Pressure Tank',
            values: { colorway: 'cryo_white', accentColor: '', tankAspect: 1.25, hasAccessLadder: true, hasSideManifold: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Vessel',
            values: { colorway: 'industrial_steel', accentColor: '#00E5FF', tankAspect: 1.05, hasAccessLadder: true, hasSideManifold: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hazard Chemical Vessel',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', tankAspect: 0.95, hasAccessLadder: true, hasSideManifold: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['industrial_pipe_manifold', 'pressure_boiler_unit', 'chemical_storage_silo', 'factory_pump_skid'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_steel', 'hazard_amber', 'cryo_white'], 'industrial_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankAspect = clamp(options.tankAspect, 0.85, 1.30, 1.0);
    const hasAccessLadder = options.hasAccessLadder !== undefined ? Boolean(options.hasAccessLadder) : true;
    const hasSideManifold = options.hasSideManifold !== undefined ? Boolean(options.hasSideManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tankAspect, hasAccessLadder, hasSideManifold, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_steel: { shell: '#6F7D8C', frame: '#363D47', brass: '#D4A24C', base: '#464C56', stripe: '#E09F3E', glow: '#00E5FF' },
        hazard_amber: { shell: '#D98E2B', frame: '#2E333B', brass: '#B8C4D0', base: '#3E434D', stripe: '#22262E', glow: '#FF9E2C' },
        cryo_white: { shell: '#DCE5EE', frame: '#3B4859', brass: '#C8A85A', base: '#4D5560', stripe: '#2F6FD6', glow: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.16 * S;
    const railH = 0.08 * S;
    const legClearY = baseH + railH + 0.34 * S;
    const rTank = 0.52 * S;
    const domeH = 0.24 * S;
    const barrelH = 1.18 * S * tankAspect;
    const tankBotY = legClearY;
    const barrelBotY = tankBotY + domeH;
    const barrelTopY = barrelBotY + barrelH;
    const tankTopY = barrelTopY + domeH;

    const L = strictLayout({
        S,
        tankAspect,
        hasAccessLadder,
        hasSideManifold,
        baseW: 1.48 * S,
        baseH,
        baseD: 1.32 * S,
        railH,
        rTank,
        domeH,
        barrelH,
        tankBotY,
        barrelBotY,
        barrelTopY,
        tankTopY,
        portY: barrelBotY + barrelH * 0.34,
        manwayY: barrelBotY + barrelH * 0.42,
        rManway: 0.21 * S,
        rGauge: 0.115 * S,
        rRotor: 0.21 * S,
        rValve: 0.145 * S,
        topRotorY: tankTopY + 0.19 * S
    });

    const matBase = makeMat('mat_tank_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matShell = makeMat('mat_tank_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.42, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_tank_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_tank_rotor', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matValve = makeMat('mat_tank_valve', 'metal_hardware', {
        color: pal.stripe, roughness: 0.24, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#9BE3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tank_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tank_base) matByName.mat_tank_base.color.set(p.base);
        if (matByName.mat_tank_shell) matByName.mat_tank_shell.color.set(p.shell);
        if (matByName.mat_tank_frame) matByName.mat_tank_frame.color.set(p.frame);
        if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
        if (matByName.mat_tank_rotor) matByName.mat_tank_rotor.color.set(p.brass);
        if (matByName.mat_tank_valve) matByName.mat_tank_valve.color.set(p.stripe);
        if (matByName.mat_tank_glow) {
            matByName.mat_tank_glow.color.set(g);
            setDayEmissive(matByName.mat_tank_glow, g, 0.32);
            setNightEmissive(matByName.mat_tank_glow, g, 1.55);
        }
    });

    const basePlinth = markNamedPart(makeMesh(
        'vessel_skid_base',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.railH, L.baseD * 0.86, 0.016 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`vessel_skid_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matFrame);
        rail.position.set(sx * 0.44 * S, L.baseH + L.railH * 0.5 - 0.008 * S, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const anchorPadGeo = makeRoundedBox(0.14 * S, 0.026 * S, 0.14 * S, 0.008 * S, 1, 2.5);
    const anchorBoltGeo = makeRoundedBox(0.048 * S, 0.032 * S, 0.048 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * (L.baseW * 0.42);
            const pz = sz * (L.baseD * 0.40);
            const pad = makeMesh(`vessel_anchor_pad_${tag}`, anchorPadGeo, matFrame);
            pad.position.set(px, L.baseH + 0.008 * S, pz);
            const bolt = makeMesh(`vessel_anchor_bolt_${tag}`, anchorBoltGeo, matBrass);
            bolt.position.set(px, L.baseH + 0.028 * S, pz);
            animGroup.add(pad, bolt);
        }
    }
    anchorPadGeo.dispose();
    anchorBoltGeo.dispose();

    const footPadGeo = makeRoundedBox(0.18 * S, 0.036 * S, 0.18 * S, 0.01 * S, 1, 2.5);
    const legAngs = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (let i = 0; i < 4; i++) {
        const a = legAngs[i];
        const cx = Math.cos(a);
        const cz = Math.sin(a);
        const footX = cx * 0.54 * S;
        const footZ = cz * 0.52 * S;
        const topX = cx * (L.rTank * 0.84);
        const topZ = cz * (L.rTank * 0.84);
        const footY = L.baseH + L.railH * 0.75;
        const topY = L.barrelBotY + 0.06 * S;

        const pad = makeMesh(`vessel_leg_pad_${i + 1}`, footPadGeo, matFrame);
        pad.position.set(footX, L.baseH + L.railH * 0.65, footZ);
        animGroup.add(pad);

        makeStrutBetween(
            `vessel_support_leg_${i + 1}`,
            [footX, footY, footZ],
            [topX, topY, topZ],
            [0.056 * S, 0.048 * S],
            matFrame,
            { embed: 0.028 * S, radialSeg: 10, parent: animGroup }
        );
    }
    footPadGeo.dispose();

    const tankProfile = [
        [0, L.tankBotY],
        [L.rTank * 0.34, L.tankBotY + L.domeH * 0.06],
        [L.rTank * 0.68, L.tankBotY + L.domeH * 0.26],
        [L.rTank * 0.92, L.tankBotY + L.domeH * 0.62],
        [L.rTank, L.barrelBotY],
        [L.rTank, L.barrelTopY],
        [L.rTank * 0.92, L.barrelTopY + L.domeH * 0.38],
        [L.rTank * 0.68, L.barrelTopY + L.domeH * 0.74],
        [L.rTank * 0.34, L.tankTopY - L.domeH * 0.06],
        [0, L.tankTopY]
    ];
    const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile(tankProfile, lodSeg(28, 16), null, 48));
    const mainTank = markNamedPart(makeMesh('vessel_main_tank', tankGeo, matShell));
    animGroup.add(mainTank);
    tankGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.018 * S, 8, lodSeg(28, 16));
    bandGeo.rotateX(Math.PI * 0.5);
    const bandFracs = [0.06, 0.52, 0.94];
    for (let b = 0; b < bandFracs.length; b++) {
        const band = makeMesh(`vessel_girth_ring_${b + 1}`, bandGeo, matFrame);
        band.position.set(0, L.barrelBotY + L.barrelH * bandFracs[b], 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const manwayNeckGeo = makeLatheProfile([
        [0, 0],
        [L.rManway * 0.86, 0],
        [L.rManway * 0.86, 0.13 * S],
        [L.rManway * 1.06, 0.13 * S],
        [L.rManway * 1.06, 0.175 * S],
        [0, 0.175 * S]
    ], lodSeg(18, 12));
    manwayNeckGeo.rotateX(Math.PI * 0.5);
    const manwayNeck = markNamedPart(makeMesh('vessel_manway_neck', manwayNeckGeo, matFrame));
    manwayNeck.position.set(0, L.manwayY, L.rTank - 0.05 * S);
    animGroup.add(manwayNeck);
    manwayNeckGeo.dispose();

    const manwayCoverGeo = makeLatheProfile([
        [0, 0],
        [L.rManway * 1.02, 0],
        [L.rManway * 1.02, 0.032 * S],
        [L.rManway * 0.72, 0.062 * S],
        [0, 0.072 * S]
    ], lodSeg(18, 12));
    manwayCoverGeo.rotateX(Math.PI * 0.5);
    const manwayCover = markNamedPart(makeMesh('vessel_manway_cover', manwayCoverGeo, matShell));
    manwayCover.position.set(0, L.manwayY, L.rTank + 0.118 * S);
    animGroup.add(manwayCover);
    manwayCoverGeo.dispose();

    const mwBoltGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const rBolt = L.rManway * 0.90;
        const mb = makeMesh(`vessel_manway_bolt_${i + 1}`, mwBoltGeo, matBrass);
        mb.position.set(Math.cos(a) * rBolt, L.manwayY + Math.sin(a) * rBolt, L.rTank + 0.146 * S);
        animGroup.add(mb);
    }
    mwBoltGeo.dispose();

    const specDecalMat = makeCanvasDecal('mat_vessel_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w, 34);
        ctx2d.fillRect(0, h - 34, w, 34);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 42, w - 24, h - 84);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PV-104', w * 0.5, h * 0.49, w - 48);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('MAX 12 BAR · ISO-9001', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.35 });
    mountSurfaceDecal('vessel_spec_plate', mainTank, specDecalMat, [0.46 * S, 0.23 * S], {
        face: '+z',
        offsetUV: [0, (L.barrelBotY + L.barrelH * 0.76) - (L.tankBotY + L.tankTopY) * 0.5],
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const sightX = 0.33 * S;
    const sightZ = L.rTank * 0.88 + 0.085 * S;
    const sightBotY = L.barrelBotY + L.barrelH * 0.22;
    const sightTopY = L.barrelBotY + L.barrelH * 0.82;
    const sightLen = sightTopY - sightBotY;

    for (const [tag, sy] of [['bot', sightBotY], ['top', sightTopY]]) {
        makeStrutBetween(
            `vessel_sight_tap_${tag}`,
            [sightX * 0.78, sy, L.rTank * 0.72],
            [sightX, sy, sightZ],
            0.028 * S,
            matBrass,
            { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
    }
    const sightGlassGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, sightLen], [0, sightLen]
    ], 12);
    const sightGlass = markNamedPart(makeMesh('vessel_sight_glass', sightGlassGeo, matGlass, false));
    sightGlass.position.set(sightX, sightBotY, sightZ);
    animGroup.add(sightGlass);
    sightGlassGeo.dispose();

    const fluidH = sightLen * 0.68;
    const fluidGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, fluidH], [0, fluidH]
    ], 10);
    const sightFluid = makeMesh('vessel_sight_fluid', fluidGeo, matGlow, false);
    sightFluid.position.set(sightX, sightBotY + 0.015 * S, sightZ);
    animGroup.add(sightFluid);
    fluidGeo.dispose();

    const sightGuardGeo = makeRoundedBox(0.016 * S, sightLen + 0.04 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const bar = makeMesh(`vessel_sight_guard_${sgn > 0 ? 'l' : 'r'}`, sightGuardGeo, matFrame);
        bar.position.set(sightX + sgn * 0.052 * S, (sightBotY + sightTopY) * 0.5, sightZ);
        animGroup.add(bar);
    }
    sightGuardGeo.dispose();

    const gaugeX = -0.30 * S;
    const gaugeY = L.barrelBotY + L.barrelH * 0.72;
    const gaugeZ = L.rTank * 0.88 + 0.075 * S;
    makeStrutBetween(
        'vessel_gauge_stem',
        [gaugeX * 0.76, gaugeY, L.rTank * 0.68],
        [gaugeX, gaugeY, gaugeZ],
        0.026 * S,
        matBrass,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
    const gaugeHousingGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rGauge * 0.96, -0.04 * S],
        [L.rGauge * 0.96, 0.045 * S],
        [0, 0.045 * S]
    ], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('vessel_gauge_housing', gaugeHousingGeo, matFrame));
    gaugeHousing.position.set(gaugeX, gaugeY, gaugeZ);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.015 * S, 8, 16);
    const gaugeRim = makeMesh('vessel_gauge_bezel', gaugeRimGeo, matBrass);
    gaugeRim.position.set(gaugeX, gaugeY, gaugeZ + 0.044 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_vessel_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, Math.PI * 1.9, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.75, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.6);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('vessel_pressure_gauge', gaugeHousing, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.14 * S],
        [0.165 * S, 0.14 * S],
        [0.165 * S, 0.185 * S],
        [0.092 * S, 0.185 * S],
        [0.092 * S, 0.155 * S],
        [0, 0.155 * S]
    ], 16);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`vessel_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rTank - 0.04 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const topNozzleGeo = makeLatheProfile([
        [0, -0.04 * S],
        [0.16 * S, -0.04 * S],
        [0.16 * S, 0.09 * S],
        [0.19 * S, 0.09 * S],
        [0.19 * S, 0.13 * S],
        [0.075 * S, 0.13 * S],
        [0.075 * S, 0.19 * S],
        [0, 0.19 * S]
    ], 16);
    const topNozzle = markNamedPart(makeMesh('vessel_top_nozzle', topNozzleGeo, matFrame));
    topNozzle.position.set(0, L.tankTopY - 0.015 * S, 0);
    animGroup.add(topNozzle);
    topNozzleGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.topRotorY, 0], {
        role: 'agitator_wheel', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, -0.045 * S], [0.065 * S, -0.045 * S], [0.058 * S, 0.055 * S], [0, 0.065 * S]
    ], 12);
    rotorPivot.add(makeMesh('vessel_rotor_hub', rotorHubGeo, matRotor));
    rotorHubGeo.dispose();

    const rotorRimGeo = new THREE.TorusGeometry(L.rRotor, 0.024 * S, 8, 18);
    rotorRimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('vessel_rotor_rim', rotorRimGeo, matRotor)));
    rotorRimGeo.dispose();

    const rotorSpokeGeo = makeRoundedBox(L.rRotor * 1.92, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5);
    const rSpoke1 = makeMesh('vessel_rotor_spoke_1', rotorSpokeGeo, matRotor);
    const rSpoke2 = makeMesh('vessel_rotor_spoke_2', rotorSpokeGeo, matRotor);
    rSpoke2.rotation.y = Math.PI * 0.5;
    rotorPivot.add(rSpoke1, rSpoke2);
    rotorSpokeGeo.dispose();

    const beaconX = 0.34 * S;
    const beaconZ = 0.08 * S;
    const beaconY = L.barrelTopY + L.domeH * 0.62;
    const beaconBaseGeo = makeLatheProfile([
        [0, -0.04 * S], [0.068 * S, -0.04 * S], [0.068 * S, 0.055 * S], [0.048 * S, 0.075 * S], [0, 0.075 * S]
    ], 12);
    const beaconBase = makeMesh('vessel_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(beaconX, beaconY, beaconZ);
    const beaconDome = markNamedPart(makeMesh('vessel_status_beacon', new THREE.SphereGeometry(0.056 * S, 12, 8), matGlow, false));
    beaconDome.position.set(beaconX, beaconY + 0.095 * S, beaconZ);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    const reliefGeo = makeLatheProfile([
        [0, -0.04 * S], [0.055 * S, -0.04 * S], [0.055 * S, 0.11 * S],
        [0.078 * S, 0.11 * S], [0.078 * S, 0.15 * S], [0.042 * S, 0.19 * S], [0, 0.19 * S]
    ], 12);
    const reliefValve = makeMesh('vessel_relief_stack', reliefGeo, matBrass);
    reliefValve.position.set(-0.34 * S, L.barrelTopY + L.domeH * 0.62, -0.06 * S);
    animGroup.add(reliefValve);
    reliefGeo.dispose();

    const rearBox = markNamedPart(makeMesh(
        'vessel_rear_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, 0.14 * S, 0.02 * S, 2, 2.5)),
        matFrame
    ));
    rearBox.position.set(-0.08 * S, L.barrelBotY + L.barrelH * 0.46, -(L.rTank + 0.03 * S));
    animGroup.add(rearBox);

    const rearRibGeo = makeRoundedBox(0.036 * S, L.barrelH * 0.72, 0.055 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`vessel_rear_stiffener_${sx > 0 ? 'l' : 'r'}`, rearRibGeo, matFrame);
        rib.position.set(sx * 0.24 * S, L.barrelBotY + L.barrelH * 0.50, -(L.rTank * 0.92));
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    if (hasSideManifold) {
        const pipeX = -(L.rTank + 0.17 * S);
        const pipeBotY = L.barrelBotY + L.barrelH * 0.20;
        const pipeTopY = L.barrelBotY + L.barrelH * 0.80;
        const pipePts = [
            [-(L.rTank - 0.04 * S), pipeBotY, 0.12 * S],
            [pipeX, pipeBotY, 0.12 * S],
            [pipeX, (pipeBotY + pipeTopY) * 0.5, 0.12 * S],
            [pipeX, pipeTopY, 0.12 * S],
            [-(L.rTank - 0.04 * S), pipeTopY, 0.12 * S]
        ];
        const bypassGeo = makeTaperedTube(pipePts, 0.042 * S, 20, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('vessel_bypass_pipe', bypassGeo, matFrame)));
        bypassGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [pipeX, (pipeBotY + pipeTopY) * 0.5, 0.25 * S], {
            role: 'bypass_valve', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const vStemGeo = makeLatheProfile([
            [0, -0.13 * S], [0.026 * S, -0.13 * S], [0.026 * S, 0.02 * S], [0, 0.02 * S]
        ], 10);
        vStemGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('vessel_valve_stem', vStemGeo, matBrass));
        vStemGeo.dispose();

        const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 8, 16);
        valvePivot.add(markNamedPart(makeMesh('vessel_valve_wheel', vRimGeo, matValve)));
        vRimGeo.dispose();

        const vSpokeGeo = makeRoundedBox(L.rValve * 1.9, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
        const vs1 = makeMesh('vessel_valve_spoke_1', vSpokeGeo, matValve);
        const vs2 = makeMesh('vessel_valve_spoke_2', vSpokeGeo, matValve);
        vs2.rotation.z = Math.PI * 0.5;
        valvePivot.add(vs1, vs2);
        vSpokeGeo.dispose();
    }

    if (hasAccessLadder) {
        const ladX = 0.34 * S;
        const ladZ = -(L.rTank * 0.86 + 0.13 * S);
        const ladBotY = L.baseH + 0.02 * S;
        const ladTopY = L.barrelTopY + 0.12 * S;
        const ladH = ladTopY - ladBotY;

        const stileGeo = makeRoundedBox(0.028 * S, ladH, 0.028 * S, 0.006 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const stile = makeMesh(`vessel_ladder_stile_${sx > 0 ? 'l' : 'r'}`, stileGeo, matBrass);
            stile.position.set(ladX + sx * 0.14 * S, ladBotY + ladH * 0.5, ladZ);
            animGroup.add(stile);
        }
        stileGeo.dispose();

        const rungCount = 6;
        const rungGeo = makeRoundedBox(0.28 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
        for (let r = 0; r < rungCount; r++) {
            const ry = ladBotY + 0.16 * S + (r / (rungCount - 1)) * (ladH - 0.30 * S);
            const rung = makeMesh(`vessel_ladder_rung_${r + 1}`, rungGeo, matFrame);
            rung.position.set(ladX, ry, ladZ);
            animGroup.add(rung);
        }
        rungGeo.dispose();

        for (let k = 0; k < 2; k++) {
            const by = L.barrelBotY + L.barrelH * (k === 0 ? 0.24 : 0.78);
            makeStrutBetween(
                `vessel_ladder_bracket_${k + 1}`,
                [ladX, by, -(L.rTank * 0.72)],
                [ladX, by, ladZ],
                0.020 * S,
                matFrame,
                { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    addSocket('port_a', animGroup, [-(L.rTank + 0.145 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rTank + 0.145 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(basePlinth, { name: 'col_vessel_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(mainTank, { name: 'col_vessel_tank', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });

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