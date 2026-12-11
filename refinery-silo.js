// Asset: refinery_silo | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Industrial refinery silo with overhead rotary exhaust turbine, flanged crossover condenser tank, recessed telemetry cabinet, circular pressure gauge, optional catwalk & front valve manifold.

export const meta = {
    id: 'refinery_silo',
    name: 'Industrial Refinery Silo',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'industrial_storage'],
    sceneTags: ['refinery', 'silo', 'tank', 'factory', 'industrial', 'machinery', 'pipes'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_steel', options: ['hazard_steel', 'factory_brass', 'petro_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        siloHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasCatwalk: { type: 'boolean', group: 'structure', default: true },
        hasValveManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Steel Refinery', values: { colorway: 'hazard_steel', accentColor: '', siloHeight: 1.0, hasCatwalk: true, hasValveManifold: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Storage Silo', values: { colorway: 'petro_teal', accentColor: '', siloHeight: 0.75, hasCatwalk: false, hasValveManifold: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Brass Tower', values: { colorway: 'factory_brass', accentColor: '', siloHeight: 1.25, hasCatwalk: true, hasValveManifold: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Active', values: { colorway: 'hazard_steel', accentColor: '#FF9E2C', siloHeight: 1.05, hasCatwalk: true, hasValveManifold: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Petro Catwalk Silo', values: { colorway: 'petro_teal', accentColor: '#00E5FF', siloHeight: 1.15, hasCatwalk: true, hasValveManifold: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['industrial_pipe_junction', 'chemical_storage_tank', 'factory_exhaust_stack', 'overhead_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_steel', 'factory_brass', 'petro_teal'], 'hazard_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const siloHeight = clamp(options.siloHeight, 0.75, 1.25, 1.0);
    const hasCatwalk = options.hasCatwalk !== undefined ? Boolean(options.hasCatwalk) : true;
    const hasValveManifold = options.hasValveManifold !== undefined ? Boolean(options.hasValveManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, siloHeight, hasCatwalk, hasValveManifold, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_steel: { body: '#6D7784', frame: '#363D47', hardware: '#D4A24C', stripe: '#E0A025', concrete: '#555C66', glow: '#FF9E2C' },
        factory_brass: { body: '#8D7B68', frame: '#3A3532', hardware: '#D8A648', stripe: '#C94A38', concrete: '#50555E', glow: '#FF7B29' },
        petro_teal: { body: '#3C6E71', frame: '#2B3740', hardware: '#B8C4D0', stripe: '#E8B030', concrete: '#4E5660', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const pedTopY = plinthH + 0.16 * S;
    const tankBotY = pedTopY + 0.24 * S;
    const tankH = 1.95 * S * siloHeight;
    const tankTopY = tankBotY + tankH;
    const domeTopY = tankTopY + 0.34 * S;

    const L = strictLayout({
        S,
        plinthW: 2.96 * S,
        plinthH,
        plinthD: 2.18 * S,
        pedTopY,
        rTank: 0.76 * S,
        tankBotY,
        tankH,
        tankTopY,
        domeTopY,
        rRotor: 0.28 * S,
        rotorY: domeTopY + 0.11 * S,
        rAux: 0.26 * S,
        auxX: 1.08 * S,
        auxZ: -0.18 * S,
        auxH: 1.32 * S * siloHeight,
        portY: pedTopY + 0.34 * S,
        valveY: plinthH + 0.38 * S,
        valveZ: 0.76 * S + 0.46 * S,
        rValve: 0.17 * S,
        rGauge: 0.105 * S
    });

    const matConcrete = makeMat('mat_silo_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matBody = makeMat('mat_silo_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.65,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_silo_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matHardware = makeMat('mat_silo_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_silo_rotor', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matStripe = makeMat('mat_silo_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.48, metalness: 0.16
    });
    const matGlass = makeMat('mat_silo_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_silo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCtrlDecal = makeCanvasDecal('mat_silo_ctrl_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E27';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w, h * 0.18);
        ctx2d.fillStyle = '#181E27';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 56, 0);
            ctx2d.lineTo(i * 56 + 26, 0);
            ctx2d.lineTo(i * 56 - 4, h * 0.18);
            ctx2d.lineTo(i * 56 - 30, h * 0.18);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SILO-04 // UNIT', 28, h * 0.36, w - 56);
        ctx2d.fillStyle = '#25303F';
        ctx2d.fillRect(28, h * 0.44, w - 56, h * 0.26);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(42, h * 0.50, (w - 84) * 0.72, h * 0.14);
        ctx2d.fillStyle = '#9BA8B8';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('PRESSURE: NOMINAL', 28, h * 0.86, w - 56);
    }, {
        width: 512, height: 384, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_silo_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F4EFE4';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#252B34';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const ang = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 6 ? '#D63A3A' : '#252B34';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.28, cy + Math.sin(ang) * h * 0.28);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.38, cy + Math.sin(ang) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#D63A3A';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.20);
        ctx2d.stroke();
        ctx2d.fillStyle = '#252B34';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFF2D6', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_silo_concrete) matByName.mat_silo_concrete.color.set(p.concrete);
        if (matByName.mat_silo_body) matByName.mat_silo_body.color.set(p.body);
        if (matByName.mat_silo_frame) matByName.mat_silo_frame.color.set(p.frame);
        if (matByName.mat_silo_hardware) matByName.mat_silo_hardware.color.set(p.hardware);
        if (matByName.mat_silo_rotor) matByName.mat_silo_rotor.color.set(p.hardware);
        if (matByName.mat_silo_stripe) matByName.mat_silo_stripe.color.set(p.stripe);
        if (matByName.mat_silo_glow) {
            matByName.mat_silo_glow.color.set(g);
            setDayEmissive(matByName.mat_silo_glow, g, 0.28);
            setNightEmissive(matByName.mat_silo_glow, g, 1.55);
        }
        if (matByName.mat_silo_ctrl_decal) {
            setDayEmissive(matByName.mat_silo_ctrl_decal, g, 0.22);
            setNightEmissive(matByName.mat_silo_ctrl_decal, g, 1.15);
        }
    });

    const plinth = markNamedPart(makeMesh('silo_concrete_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 2, 2.45)), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const pedGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rTank + 0.16 * S, L.plinthH - 0.02 * S],
        [L.rTank + 0.16 * S, L.plinthH + 0.08 * S],
        [L.rTank + 0.11 * S, L.pedTopY],
        [0, L.pedTopY]
    ], 24);
    const pedestal = markNamedPart(makeMesh('silo_pedestal_ring', pedGeo, matConcrete));
    animGroup.add(pedestal);
    pedGeo.dispose();

    const anchorGeo = makeRoundedBox(0.11 * S, 0.07 * S, 0.11 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const anchor = makeMesh(`silo_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matHardware);
            anchor.position.set(sx * (L.plinthW * 0.44), L.plinthH + 0.025 * S, sz * (L.plinthD * 0.42));
            animGroup.add(anchor);
        }
    }
    anchorGeo.dispose();

    const tankGeo = makeLatheProfile([
        [0, L.pedTopY - 0.04 * S],
        [L.rTank * 0.56, L.pedTopY - 0.04 * S],
        [L.rTank * 0.60, L.pedTopY + 0.04 * S],
        [L.rTank, L.tankBotY],
        [L.rTank, L.tankTopY],
        [L.rTank * 0.96, L.tankTopY + 0.08 * S],
        [L.rTank * 0.78, L.tankTopY + 0.22 * S],
        [L.rTank * 0.46, L.domeTopY - 0.03 * S],
        [0, L.domeTopY]
    ], 28);
    const mainTank = markNamedPart(makeMesh('silo_main_tank', tankGeo, matBody));
    animGroup.add(mainTank);
    tankGeo.dispose();

    const bandGeo = makeLatheProfile([
        [L.rTank - 0.02 * S, -0.048 * S],
        [L.rTank + 0.042 * S, -0.048 * S],
        [L.rTank + 0.048 * S, -0.024 * S],
        [L.rTank + 0.048 * S, 0.024 * S],
        [L.rTank + 0.042 * S, 0.048 * S],
        [L.rTank - 0.02 * S, 0.048 * S]
    ], 28);
    const bandFracs = [0.14, 0.52, 0.88];
    for (let i = 0; i < bandFracs.length; i++) {
        const band = makeMesh(`silo_flange_band_${i + 1}`, bandGeo, i === 1 ? matStripe : matFrame);
        band.position.set(0, L.tankBotY + L.tankH * bandFracs[i], 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const pierGeo = makeRoundedBox(0.18 * S, L.tankBotY - L.plinthH + 0.28 * S, 0.24 * S, 0.024 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const px = Math.cos(ang) * (L.rTank + 0.02 * S);
        const pz = Math.sin(ang) * (L.rTank + 0.02 * S);
        const pier = makeMesh(`silo_buttress_pier_${i + 1}`, pierGeo, matFrame);
        pier.position.set(px, L.plinthH + (L.tankBotY - L.plinthH + 0.28 * S) * 0.5 - 0.02 * S, pz);
        pier.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(pier);

        const footX = Math.cos(ang) * (L.rTank + 0.24 * S);
        const footZ = Math.sin(ang) * (L.rTank + 0.24 * S);
        const topX = Math.cos(ang) * (L.rTank - 0.04 * S);
        const topZ = Math.sin(ang) * (L.rTank - 0.04 * S);
        makeStrutBetween(`silo_buttress_strut_${i + 1}`, [footX, L.plinthH, footZ], [topX, L.tankBotY + 0.16 * S, topZ], 0.042 * S, matFrame, { embed: 0.03 * S, parent: animGroup });
    }
    pierGeo.dispose();

    const shroudGeo = makeLatheProfile([
        [L.rRotor + 0.02 * S, L.domeTopY - 0.06 * S],
        [L.rRotor + 0.08 * S, L.domeTopY - 0.06 * S],
        [L.rRotor + 0.08 * S, L.domeTopY + 0.22 * S],
        [L.rRotor + 0.02 * S, L.domeTopY + 0.22 * S],
        [L.rRotor + 0.02 * S, L.domeTopY - 0.06 * S]
    ], 22);
    const turbineShroud = markNamedPart(makeMesh('silo_turbine_shroud', shroudGeo, matFrame));
    animGroup.add(turbineShroud);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'turbine_rotor', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.07 * S], [0.095 * S, -0.07 * S], [0.095 * S, 0.06 * S], [0.055 * S, 0.10 * S], [0, 0.10 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('silo_rotor_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.08 * S, 0.022 * S, L.rRotor - 0.05 * S, 0.006 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`silo_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        const rMid = 0.06 * S + (L.rRotor - 0.05 * S) * 0.5;
        blade.position.set(Math.sin(ang) * rMid, 0.01 * S, Math.cos(ang) * rMid);
        blade.rotation.set(0, ang, 0.36);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const beaconMastX = 0.52 * S;
    const beaconMastZ = -0.44 * S;
    const beaconMast = makeMesh('silo_beacon_mast', makeRoundedBox(0.055 * S, 0.56 * S, 0.055 * S, 0.010 * S, 1, 2.5), matFrame);
    beaconMast.position.set(beaconMastX, L.tankTopY + 0.24 * S, beaconMastZ);
    const beaconBase = makeMesh('silo_beacon_base', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.04 * S], [0.055 * S, 0.06 * S], [0, 0.06 * S]], 12), matFrame);
    beaconBase.position.set(beaconMastX, L.tankTopY + 0.50 * S, beaconMastZ);
    const beaconDome = markNamedPart(makeMesh('silo_aviation_beacon', new THREE.SphereGeometry(0.068 * S, 12, 10), matGlow, false));
    beaconDome.position.set(beaconMastX, L.tankTopY + 0.58 * S, beaconMastZ);
    animGroup.add(beaconMast, beaconBase, beaconDome);

    const auxCradle = makeMesh('silo_aux_cradle', makeRoundedBox(0.58 * S, 0.24 * S, 0.58 * S, 0.025 * S, 2, 2.5), matFrame);
    auxCradle.position.set(L.auxX, L.plinthH + 0.11 * S, L.auxZ);
    animGroup.add(auxCradle);

    const auxTankGeo = makeLatheProfile([
        [0, L.plinthH + 0.20 * S],
        [L.rAux, L.plinthH + 0.28 * S],
        [L.rAux, L.plinthH + 0.28 * S + L.auxH],
        [L.rAux * 0.72, L.plinthH + 0.42 * S + L.auxH],
        [0, L.plinthH + 0.48 * S + L.auxH]
    ], 20);
    const auxTank = markNamedPart(makeMesh('silo_aux_condenser', auxTankGeo, matBody));
    auxTank.position.set(L.auxX, 0, L.auxZ);
    animGroup.add(auxTank);
    auxTankGeo.dispose();

    const auxBandGeo = makeLatheProfile([
        [L.rAux - 0.015 * S, -0.032 * S],
        [L.rAux + 0.026 * S, -0.032 * S],
        [L.rAux + 0.026 * S, 0.032 * S],
        [L.rAux - 0.015 * S, 0.032 * S]
    ], 20);
    const auxBand = makeMesh('silo_aux_band', auxBandGeo, matStripe);
    auxBand.position.set(L.auxX, L.plinthH + 0.28 * S + L.auxH * 0.55, L.auxZ);
    animGroup.add(auxBand);
    auxBandGeo.dispose();

    const topPipeY = L.plinthH + 0.28 * S + L.auxH * 0.85;
    const crossPipeTop = makeMesh('silo_crossover_pipe_top', makeTaperedTube([
        [L.rTank - 0.06 * S, topPipeY + 0.14 * S, L.auxZ],
        [L.rTank + 0.12 * S, topPipeY + 0.14 * S, L.auxZ],
        [L.auxX, topPipeY + 0.14 * S, L.auxZ],
        [L.auxX, topPipeY - 0.08 * S, L.auxZ]
    ], 0.065 * S, 16, 10), matFrame);
    const crossPipeLow = makeMesh('silo_crossover_pipe_low', makeTaperedTube([
        [L.rTank - 0.06 * S, L.portY + 0.20 * S, L.auxZ],
        [L.auxX - L.rAux + 0.06 * S, L.portY + 0.20 * S, L.auxZ]
    ], 0.065 * S, 10, 10), matFrame);
    animGroup.add(crossPipeTop, crossPipeLow);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S], [0.115 * S, 0.045 * S],
        [0.115 * S, 0.24 * S], [0.155 * S, 0.24 * S], [0.155 * S, 0.28 * S], [0, 0.28 * S]
    ], 16);
    const portA = markNamedPart(makeMesh('silo_pipe_port_a', flangeGeo, matFrame));
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(-(L.rTank - 0.04 * S), L.portY, 0);
    const portB = markNamedPart(makeMesh('silo_pipe_port_b', flangeGeo, matFrame));
    portB.rotation.z = -Math.PI * 0.5;
    portB.position.set(L.auxX + L.rAux - 0.04 * S, L.portY, L.auxZ);
    animGroup.add(portA, portB);
    flangeGeo.dispose();

    const ctrlY = L.tankBotY + 0.42 * S;
    const ctrlBox = markNamedPart(makeMesh('silo_control_cabinet', bakeConvexEdgeHighlight(makeRecessedPanel(0.56 * S, 0.46 * S, 0.24 * S, 0.045 * S, 0.038 * S, 0.012 * S)), matFrame));
    ctrlBox.position.set(0, ctrlY, L.rTank + 0.09 * S);
    animGroup.add(ctrlBox);
    mountSurfaceDecal('silo_control_screen', ctrlBox, matCtrlDecal, [0.43 * S, 0.33 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.038 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeX = -0.36 * S;
    const gaugeY = ctrlY + 0.36 * S;
    const gaugeZ = L.rTank + 0.14 * S;
    makeStrutBetween('silo_gauge_stem', [gaugeX * 0.85, gaugeY, L.rTank - 0.08 * S], [gaugeX, gaugeY, gaugeZ - 0.03 * S], 0.032 * S, matFrame, { embed: 0.02 * S, parent: animGroup });
    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rGauge, -0.045 * S], [L.rGauge + 0.012 * S, 0.025 * S],
        [L.rGauge, 0.042 * S], [0, 0.042 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('silo_pressure_gauge_body', gaugeBodyGeo, matHardware));
    gaugeBody.position.set(gaugeX, gaugeY, gaugeZ);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();
    mountSurfaceDecal('silo_pressure_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.78, L.rGauge * 1.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const sightX = 0.40 * S;
    const sightZ = L.rTank + 0.08 * S;
    const sightH = L.tankH * 0.52;
    const sightY = L.tankBotY + L.tankH * 0.54;
    const sightGlass = makeMesh('silo_sight_glass', new THREE.CylinderGeometry(0.052 * S, 0.052 * S, sightH, 12), matGlass, false);
    sightGlass.position.set(sightX, sightY, sightZ);
    const sightFluid = makeMesh('silo_sight_fluid', new THREE.CylinderGeometry(0.034 * S, 0.034 * S, sightH * 0.72, 10), matGlow, false);
    sightFluid.position.set(sightX, sightY - sightH * 0.12, sightZ);
    const capGeo = makeRoundedBox(0.14 * S, 0.08 * S, 0.22 * S, 0.015 * S, 1, 2.5);
    const sightCapTop = makeMesh('silo_sight_cap_top', capGeo, matFrame);
    sightCapTop.position.set(sightX, sightY + sightH * 0.5, sightZ - 0.05 * S);
    const sightCapBot = makeMesh('silo_sight_cap_bot', capGeo, matFrame);
    sightCapBot.position.set(sightX, sightY - sightH * 0.5, sightZ - 0.05 * S);
    animGroup.add(sightGlass, sightFluid, sightCapTop, sightCapBot);
    capGeo.dispose();

    const rearHatch = markNamedPart(makeMesh('silo_rear_hatch', bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.56 * S, 0.18 * S, 0.045 * S, 0.036 * S, 0.012 * S, { face: '-z' })), matFrame));
    rearHatch.position.set(0, L.tankBotY + 0.48 * S, -(L.rTank + 0.06 * S));
    animGroup.add(rearHatch);

    const finGeo = makeRoundedBox(0.54 * S, 0.038 * S, 0.14 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`silo_rear_fin_${f + 1}`, finGeo, matHardware);
        fin.position.set(0, L.tankBotY + 0.96 * S + f * 0.16 * S, -(L.rTank + 0.04 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    if (hasValveManifold) {
        const manPipe = makeMesh('silo_manifold_pipe', makeTaperedTube([
            [0, L.plinthH - 0.02 * S, L.rTank + 0.30 * S],
            [0, L.valveY, L.rTank + 0.30 * S],
            [0, L.valveY, L.rTank - 0.10 * S]
        ], 0.068 * S, 14, 10), matFrame);
        const manCollar = makeMesh('silo_manifold_collar', makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.12 * S, 0.05 * S], [0, 0.05 * S]
        ], 14), matHardware);
        manCollar.position.set(0, L.plinthH - 0.01 * S, L.rTank + 0.30 * S);
        const valveStem = makeMesh('silo_valve_stem', new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.16 * S, 10), matFrame);
        valveStem.rotation.x = Math.PI * 0.5;
        valveStem.position.set(0, L.valveY, L.rTank + 0.38 * S);
        animGroup.add(manPipe, manCollar, valveStem);

        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.valveY, L.valveZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rValve, 0.024 * S, 8, 18);
        valvePivot.add(markNamedPart(makeMesh('silo_valve_rim', rimGeo, matHardware)));
        rimGeo.dispose();
        const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5);
        const sp1 = makeMesh('silo_valve_spoke_1', spokeGeo, matFrame);
        const sp2 = makeMesh('silo_valve_spoke_2', spokeGeo, matFrame);
        sp2.rotation.z = Math.PI * 0.5;
        const valveNut = makeMesh('silo_valve_nut', makeRoundedBox(0.062 * S, 0.062 * S, 0.052 * S, 0.012 * S, 1, 2.5), matHardware);
        valvePivot.add(sp1, sp2, valveNut);
        spokeGeo.dispose();
    }

    if (hasCatwalk) {
        const deckY = L.tankTopY - 0.14 * S;
        const rDeckIn = L.rTank - 0.03 * S;
        const rDeckOut = L.rTank + 0.34 * S;
        const deckPts = [];
        const arcSegs = 12;
        for (let i = 0; i <= arcSegs; i++) {
            const a = Math.PI * 0.45 + (i / arcSegs) * Math.PI * 1.10;
            deckPts.push([Math.cos(a) * rDeckOut, Math.sin(a) * rDeckOut]);
        }
        for (let i = arcSegs; i >= 0; i--) {
            const a = Math.PI * 0.45 + (i / arcSegs) * Math.PI * 1.10;
            deckPts.push([Math.cos(a) * rDeckIn, Math.sin(a) * rDeckIn]);
        }
        const catwalkDeck = markNamedPart(makeMesh('silo_catwalk_deck', makeRoundedBox(0.42 * S, 0.06 * S, 1.38 * S, 0.014 * S, 1, 2.4), matFrame));
        catwalkDeck.position.set(-(L.rTank + 0.18 * S), deckY, 0);
        animGroup.add(catwalkDeck);

        for (const sz of [-0.52 * S, 0, 0.52 * S]) {
            makeStrutBetween(`silo_catwalk_brace_${sz < 0 ? 'b' : sz > 0 ? 'f' : 'm'}`,
                [-(L.rTank - 0.04 * S), deckY - 0.34 * S, sz],
                [-(L.rTank + 0.34 * S), deckY - 0.01 * S, sz],
                0.026 * S, matFrame, { embed: 0.02 * S, parent: animGroup });
        }

        const railX = -(L.rTank + 0.36 * S);
        const postGeo = makeRoundedBox(0.036 * S, 0.42 * S, 0.036 * S, 0.008 * S, 1, 2.5);
        for (const sz of [-0.64 * S, -0.22 * S, 0.22 * S, 0.64 * S]) {
            const post = makeMesh(`silo_rail_post_${sz.toFixed(2).replace(/[^0-9]/g, '')}`, postGeo, matStripe);
            post.position.set(railX, deckY + 0.21 * S, sz);
            animGroup.add(post);
        }
        postGeo.dispose();

        const topRail = makeMesh('silo_rail_top', makeRoundedBox(0.032 * S, 0.032 * S, 1.32 * S, 0.008 * S, 1, 2.5), matStripe);
        topRail.position.set(railX, deckY + 0.40 * S, 0);
        const midRail = makeMesh('silo_rail_mid', makeRoundedBox(0.026 * S, 0.026 * S, 1.32 * S, 0.006 * S, 1, 2.5), matFrame);
        midRail.position.set(railX, deckY + 0.22 * S, 0);
        animGroup.add(topRail, midRail);

        const ladX = -(L.rTank + 0.16 * S);
        const ladH = deckY - L.plinthH;
        const ladRailGeo = makeRoundedBox(0.034 * S, ladH + 0.14 * S, 0.034 * S, 0.008 * S, 1, 2.5);
        for (const sz of [0.50 * S, 0.78 * S]) {
            const lr = makeMesh(`silo_ladder_rail_${sz > 0.6 * S ? 'f' : 'b'}`, ladRailGeo, matFrame);
            lr.position.set(ladX, L.plinthH + ladH * 0.5 + 0.05 * S, sz);
            animGroup.add(lr);
        }
        ladRailGeo.dispose();

        const rungCount = 7;
        const rungGeo = makeRoundedBox(0.028 * S, 0.026 * S, 0.28 * S, 0.006 * S, 1, 2.5);
        for (let r = 0; r < rungCount; r++) {
            const ry = L.plinthH + 0.24 * S + (r / (rungCount - 1)) * (ladH - 0.36 * S);
            const rung = makeMesh(`silo_ladder_rung_${r + 1}`, rungGeo, matHardware);
            rung.position.set(ladX, ry, 0.64 * S);
            animGroup.add(rung);
        }
        rungGeo.dispose();
        void deckPts;
    }

    addSocket('port_a', animGroup, [-(L.rTank + 0.24 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.auxX + L.rAux + 0.24 * S, L.portY, L.auxZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, pedestal], { name: 'col_silo_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([mainTank, turbineShroud], { name: 'col_silo_tank', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([auxTank, auxCradle], { name: 'col_silo_aux', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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