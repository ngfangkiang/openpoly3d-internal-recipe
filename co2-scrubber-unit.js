// Asset: co2_scrubber_unit | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'co2_scrubber_unit',
    name: 'Carbon Dioxide Scrubber',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'life_support'],
    sceneTags: ['co2_scrubber', 'life_support', 'space_station', 'air_filter', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_amber', 'deep_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        canisterCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasExhaustStack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Life Support', values: { colorway: 'orbital_white', accentColor: '', bladeCount: 6, canisterCount: 3, hasExhaustStack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Cell Module', values: { colorway: 'industrial_amber', accentColor: '', bladeCount: 4, canisterCount: 2, hasExhaustStack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 4-Cell Scrubber', values: { colorway: 'deep_navy', accentColor: '', bladeCount: 8, canisterCount: 4, hasExhaustStack: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Cycle', values: { colorway: 'orbital_white', accentColor: '#00E5FF', bladeCount: 8, canisterCount: 3, hasExhaustStack: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Profile 4-Cell Bank', values: { colorway: 'industrial_amber', accentColor: '#3FB950', bladeCount: 6, canisterCount: 4, hasExhaustStack: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['oxygen_generator_rack', 'hydroponics_bay_unit', 'cryo_coolant_manifold', 'airlock_pressure_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeGroup,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_amber', 'deep_navy'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const canisterCount = clampInt(options.canisterCount, 2, 4, 3);
    const hasExhaustStack = options.hasExhaustStack !== undefined ? Boolean(options.hasExhaustStack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, canisterCount, hasExhaustStack, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE4EC', frame: '#3A414A', steel: '#B8C4D0', deck: '#252A32', glow: '#00E5FF', core: '#3FB950' },
        industrial_amber: { hull: '#D4A24C', frame: '#343A42', steel: '#C2CCD6', deck: '#22262D', glow: '#FF9E2C', core: '#56A846' },
        deep_navy: { hull: '#385273', frame: '#2B313B', steel: '#B8C4D0', deck: '#1E232B', glow: '#00E5FF', core: '#38D9A9' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.48 * S,
        baseH: 0.16 * S,
        baseD: 0.96 * S,
        plenumW: 1.28 * S,
        plenumH: 0.68 * S,
        plenumD: 0.64 * S,
        plenumZ: -0.06 * S,
        plenumTopY: 0.84 * S,
        intakeX: -0.24 * S,
        axleY: 0.50 * S,
        rShroud: 0.255 * S,
        rRotor: 0.205 * S,
        consoleX: 0.34 * S,
        consoleY: 0.58 * S,
        gaugeX: 0.34 * S,
        gaugeY: 0.33 * S,
        rGauge: 0.095 * S,
        canisterH: 0.56 * S,
        rCanister: (canisterCount >= 4 ? 0.092 : 0.108) * S,
        canisterSpanX: (canisterCount >= 4 ? 0.78 : canisterCount === 3 ? 0.64 : 0.42) * S,
        headerY: 1.44 * S,
        headerH: 0.12 * S,
        pillarX: 0.54 * S,
        portX: 0.80 * S,
        portY: 0.50 * S,
        rValve: 0.135 * S
    });

    const matDeck = makeMat('mat_co2_deck', 'stone_mineral', { color: pal.deck, roughness: 0.88, metalness: 0.04, microKind: 'rubber' });
    const matHull = makeMat('mat_co2_hull', 'primary_surface', { color: pal.hull, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_co2_frame', 'secondary_trim', { color: pal.frame, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.80, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_co2_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRotor = makeMat('mat_co2_rotor', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matValve = makeMat('mat_co2_valve', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matGlass = makeMat('mat_co2_glass', 'glass_clear', {
        color: '#9EE2F8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_co2_core', 'emissive_core', {
        color: pal.core, roughness: 0.18, metalness: 0.08,
        emissive: pal.core, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22, nightEmissive: pal.core, nightEmissiveIntensity: 0.95
    });
    const matBeacon = makeMat('mat_co2_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_co2_hull) matByName.mat_co2_hull.color.set(p.hull);
        if (matByName.mat_co2_frame) matByName.mat_co2_frame.color.set(p.frame);
        if (matByName.mat_co2_steel) matByName.mat_co2_steel.color.set(p.steel);
        if (matByName.mat_co2_rotor) matByName.mat_co2_rotor.color.set(p.steel);
        if (matByName.mat_co2_core) {
            matByName.mat_co2_core.color.set(p.core);
            setDayEmissive(matByName.mat_co2_core, p.core, 0.22);
            setNightEmissive(matByName.mat_co2_core, p.core, 0.95);
        }
        if (matByName.mat_co2_beacon) {
            matByName.mat_co2_beacon.color.set(g);
            setDayEmissive(matByName.mat_co2_beacon, g, 0.30);
            setNightEmissive(matByName.mat_co2_beacon, g, 1.55);
        }
    });

    const plenumGroup = makeGroup('scrubber_plenum_group');
    animGroup.add(plenumGroup);

    const baseSlab = markNamedPart(makeMesh('scrubber_deck_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5), matDeck));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    plenumGroup.add(baseSlab);

    const padGeo = makeRoundedBox(0.20 * S, 0.045 * S, 0.18 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.024 * S], [0.020 * S, 0.032 * S], [0, 0.032 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`scrubber_anchor_pad_${tag}`, padGeo, matFrame);
            pad.position.set(sx * (L.baseW * 0.41), L.baseH + 0.014 * S, sz * (L.baseD * 0.37));
            plenumGroup.add(pad);
            const bolt = makeMesh(`scrubber_anchor_bolt_${tag}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.030 * S, sz * (L.baseD * 0.37));
            plenumGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const bumperGeo = makeRoundedBox(L.baseW * 0.84, 0.055 * S, 0.045 * S, 0.012 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
        const bumper = makeMesh(`scrubber_bumper_${sz > 0 ? 'front' : 'rear'}`, bumperGeo, matFrame);
        bumper.position.set(0, L.baseH * 0.52, sz * (L.baseD * 0.5 + 0.01 * S));
        plenumGroup.add(bumper);
    }
    bumperGeo.dispose();

    const plenumMesh = markNamedPart(makeMesh('scrubber_main_plenum', bakeConvexEdgeHighlight(makeRoundedBox(L.plenumW, L.plenumH, L.plenumD, 0.04 * S, 2, 2.55)), matHull));
    plenumMesh.position.set(0, L.baseH + L.plenumH * 0.5 - 0.01 * S, L.plenumZ);
    plenumGroup.add(plenumMesh);

    const skirtMesh = makeMesh('scrubber_plenum_skirt', makeRoundedBox(L.plenumW + 0.04 * S, 0.07 * S, L.plenumD + 0.04 * S, 0.016 * S, 1, 2.5), matFrame);
    skirtMesh.position.set(0, L.baseH + 0.03 * S, L.plenumZ);
    plenumGroup.add(skirtMesh);

    const shroudFrontZ = L.plenumZ + L.plenumD * 0.5 - 0.02 * S;
    const shroudGeo = makeLatheProfile([
        [L.rShroud * 0.82, 0],
        [L.rShroud * 1.06, 0],
        [L.rShroud * 1.06, 0.05 * S],
        [L.rShroud * 0.98, 0.14 * S],
        [L.rShroud * 0.86, 0.16 * S],
        [L.rShroud * 0.82, 0.14 * S],
        [L.rShroud * 0.82, 0.02 * S]
    ], lodSeg(20, 14));
    shroudGeo.rotateX(Math.PI * 0.5);
    const shroudMesh = markNamedPart(makeMesh('scrubber_intake_shroud', bakeConvexEdgeHighlight(shroudGeo), matFrame));
    shroudMesh.position.set(L.intakeX, L.axleY, shroudFrontZ);
    plenumGroup.add(shroudMesh);
    shroudGeo.dispose();

    const lugGeo = makeRoundedBox(0.05 * S, 0.05 * S, 0.06 * S, 0.01 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const lug = makeMesh(`scrubber_shroud_lug_${i + 1}`, lugGeo, matSteel);
        lug.position.set(
            L.intakeX + Math.cos(ang) * (L.rShroud * 1.01),
            L.axleY + Math.sin(ang) * (L.rShroud * 1.01),
            shroudFrontZ + 0.035 * S
        );
        lug.rotation.z = ang;
        plenumGroup.add(lug);
    }
    lugGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.intakeX, L.axleY, shroudFrontZ + 0.075 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const noseGeo = makeLatheProfile([
        [0, -0.055 * S],
        [0.068 * S, -0.055 * S],
        [0.068 * S, 0.02 * S],
        [0.044 * S, 0.065 * S],
        [0, 0.078 * S]
    ], lodSeg(14, 10));
    noseGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('scrubber_rotor_hub', noseGeo, matRotor)));
    noseGeo.dispose();

    const bladeGeo = makeRoundedBox(0.064 * S, L.rRotor * 0.84, 0.016 * S, 0.005 * S, 1, 2.4);
    for (let b = 0; b < bladeCount; b++) {
        const armGrp = makeGroup(`scrubber_blade_arm_${b + 1}`);
        armGrp.rotation.z = (b / bladeCount) * Math.PI * 2;
        const blade = makeMesh(`scrubber_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(0, L.rRotor * 0.49, 0);
        blade.rotation.y = 0.42;
        armGrp.add(blade);
        rotorPivot.add(armGrp);
    }
    bladeGeo.dispose();

    const consoleBezel = markNamedPart(makeMesh('scrubber_telemetry_bezel', makeRecessedPanel(0.42 * S, 0.24 * S, 0.055 * S, 0.028 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }), matFrame));
    consoleBezel.position.set(L.consoleX, L.consoleY, L.plenumZ + L.plenumD * 0.5 + 0.012 * S);
    plenumGroup.add(consoleBezel);

    const matScreen = makeCanvasDecal('mat_co2_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D151F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('CO2 SCRUBBER', 26, 56, w - 52);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('0.04% CO2', 26, 126, w - 52);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('O2 PURITY 99.4%  [OK]', 26, 174, w - 52);
        const bars = [0.78, 0.86, 0.92, 0.84, 0.95, 0.88];
        for (let i = 0; i < bars.length; i++) {
            const bx = 28 + i * 74;
            const bh = Math.round(bars[i] * 38);
            ctx2d.fillStyle = i === 4 ? glowHex : '#3FB950';
            ctx2d.fillRect(bx, h - 24 - bh, 54, bh);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('scrubber_telemetry_screen', consoleBezel, matScreen, [0.35 * S, 0.175 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.004 * S, parent: plenumGroup
    });

    const gaugeGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge, 0.045 * S],
        [L.rGauge * 0.88, 0.056 * S],
        [0, 0.056 * S]
    ], lodSeg(18, 12));
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('scrubber_pressure_gauge', gaugeGeo, matSteel));
    gaugeBody.position.set(L.gaugeX, L.gaugeY, L.plenumZ + L.plenumD * 0.5 - 0.01 * S);
    plenumGroup.add(gaugeBody);
    gaugeGeo.dispose();

    const matGauge = makeCanvasDecal('mat_co2_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.8, Math.PI * 1.65); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 1.68, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kPa', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    const dialD = L.rGauge * 0.88 * 2 * 0.88;
    mountSurfaceDecal('scrubber_gauge_dial', gaugeBody, matGauge, [dialD, dialD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: plenumGroup
    });

    const rearBay = makeMesh('scrubber_rear_radiator_bay', makeRecessedPanel(0.84 * S, 0.44 * S, 0.06 * S, 0.04 * S, 0.025 * S, 0.008 * S, { upAxis: '-z' }), matFrame);
    rearBay.position.set(0, L.baseH + L.plenumH * 0.5, L.plenumZ - L.plenumD * 0.5 - 0.015 * S);
    plenumGroup.add(rearBay);

    const finGeo = makeRoundedBox(0.74 * S, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`scrubber_rear_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(0, L.baseH + 0.19 * S + f * 0.10 * S, L.plenumZ - L.plenumD * 0.5 - 0.032 * S);
        plenumGroup.add(fin);
    }
    finGeo.dispose();

    const matRearStencil = makeCanvasDecal('mat_co2_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242933';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(0, 0, w, 24);
        ctx2d.fillRect(0, h - 24, w, 24);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LiOH CARTRIDGE BAY', w * 0.5, h * 0.58, w - 32);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('scrubber_rear_warning', plenumMesh, matRearStencil, [0.36 * S, 0.12 * S], {
        face: '-z', offsetUV: [0, 0.27 * S], surfaceOffset: 0.005 * S, parent: plenumGroup
    });

    const bypassGeo = makeTaperedTube([
        [-L.plenumW * 0.5 + 0.02 * S, L.baseH + 0.18 * S, L.plenumZ + 0.14 * S],
        [-L.plenumW * 0.5 - 0.09 * S, L.baseH + 0.22 * S, L.plenumZ + 0.14 * S],
        [-L.plenumW * 0.5 - 0.09 * S, L.baseH + 0.56 * S, L.plenumZ + 0.14 * S],
        [-L.plenumW * 0.5 + 0.02 * S, L.baseH + 0.60 * S, L.plenumZ + 0.14 * S]
    ], 0.028 * S, 14, 8);
    plenumGroup.add(makeMesh('scrubber_bypass_conduit', bypassGeo, matSteel));
    bypassGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.036 * S],
        [0.105 * S, 0.036 * S],
        [0.105 * S, 0.16 * S],
        [0.135 * S, 0.16 * S],
        [0.135 * S, 0.195 * S],
        [0, 0.195 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`scrubber_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.plenumW * 0.5 - 0.03 * S), L.portY, L.plenumZ);
        plenumGroup.add(port);
    }
    flangeGeo.dispose();

    const canisterGroup = makeGroup('scrubber_canister_bank');
    animGroup.add(canisterGroup);

    const headerBeam = markNamedPart(makeMesh('scrubber_upper_manifold', bakeConvexEdgeHighlight(makeRoundedBox(L.plenumW * 0.96, L.headerH, 0.42 * S, 0.03 * S, 2, 2.5)), matHull));
    headerBeam.position.set(0, L.headerY, L.plenumZ);
    canisterGroup.add(headerBeam);

    const hatchPanel = makeMesh('scrubber_top_hatch', makeRecessedPanel(0.46 * S, 0.035 * S, 0.24 * S, 0.03 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' }), matFrame);
    hatchPanel.position.set(-0.18 * S, L.headerY + L.headerH * 0.5 + 0.006 * S, L.plenumZ);
    canisterGroup.add(hatchPanel);

    const pillarGeo = makeRoundedBox(0.11 * S, L.canisterH + 0.10 * S, 0.34 * S, 0.02 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const pillar = makeMesh(`scrubber_frame_pillar_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matFrame);
        pillar.position.set(sx * L.pillarX, L.plenumTopY + L.canisterH * 0.5, L.plenumZ);
        canisterGroup.add(pillar);
    }
    pillarGeo.dispose();

    const seatGeo = makeLatheProfile([
        [0, 0],
        [L.rCanister * 1.18, 0],
        [L.rCanister * 1.18, 0.05 * S],
        [L.rCanister * 1.04, 0.08 * S],
        [0, 0.08 * S]
    ], lodSeg(14, 10));
    const coreGeo = makeLatheProfile([
        [0, 0.06 * S],
        [L.rCanister * 0.64, 0.06 * S],
        [L.rCanister * 0.68, L.canisterH * 0.5],
        [L.rCanister * 0.64, L.canisterH - 0.06 * S],
        [0, L.canisterH - 0.06 * S]
    ], lodSeg(12, 8));
    const glassGeo = makeLatheProfile([
        [0, 0.06 * S],
        [L.rCanister, 0.06 * S],
        [L.rCanister, L.canisterH - 0.06 * S],
        [0, L.canisterH - 0.06 * S]
    ], lodSeg(16, 12));
    const capGeo = makeLatheProfile([
        [0, 0],
        [L.rCanister * 1.14, 0],
        [L.rCanister * 1.14, 0.055 * S],
        [L.rCanister * 0.92, 0.075 * S],
        [0, 0.075 * S]
    ], lodSeg(14, 10));
    const latchGeo = makeRoundedBox(L.rCanister * 1.3, 0.028 * S, 0.032 * S, 0.008 * S, 1, 2.4);

    for (let c = 0; c < canisterCount; c++) {
        const u = canisterCount > 1 ? (c / (canisterCount - 1)) - 0.5 : 0;
        const cx = u * L.canisterSpanX;
        const baseC = L.plenumTopY - 0.02 * S;
        const seat = makeMesh(`scrubber_canister_seat_${c + 1}`, seatGeo, matSteel);
        seat.position.set(cx, baseC, L.plenumZ);
        const core = makeMesh(`scrubber_canister_core_${c + 1}`, coreGeo, matCore);
        core.position.set(cx, baseC, L.plenumZ);
        const glass = makeMesh(`scrubber_canister_glass_${c + 1}`, glassGeo, matGlass, false);
        glass.position.set(cx, baseC, L.plenumZ);
        const cap = makeMesh(`scrubber_canister_cap_${c + 1}`, capGeo, matFrame);
        cap.position.set(cx, baseC + L.canisterH - 0.07 * S, L.plenumZ);
        const latch = makeMesh(`scrubber_canister_latch_${c + 1}`, latchGeo, matSteel);
        latch.position.set(cx, baseC + L.canisterH * 0.5, L.plenumZ + L.rCanister + 0.015 * S);
        canisterGroup.add(seat, core, glass, cap, latch);
    }
    seatGeo.dispose();
    coreGeo.dispose();
    glassGeo.dispose();
    capGeo.dispose();
    latchGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-0.50 * S, L.headerY + L.headerH * 0.5 - 0.01 * S, L.plenumZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const beaconBase = makeMesh('scrubber_beacon_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.035 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]], 12), matFrame);
    const beaconDome = markNamedPart(makeMesh('scrubber_status_beacon', new THREE.SphereGeometry(0.054 * S, 12, 8), matBeacon, false));
    beaconDome.position.set(0, 0.072 * S, 0);
    corePivot.add(beaconBase, beaconDome);

    if (hasExhaustStack) {
        const exhaustGroup = makeGroup('scrubber_exhaust_stack');
        animGroup.add(exhaustGroup);

        const stackGeo = makeLatheProfile([
            [0, 0],
            [0.14 * S, 0],
            [0.14 * S, 0.04 * S],
            [0.095 * S, 0.06 * S],
            [0.095 * S, 0.30 * S],
            [0.125 * S, 0.33 * S],
            [0.125 * S, 0.38 * S],
            [0, 0.38 * S]
        ], lodSeg(16, 12));
        const stackMesh = markNamedPart(makeMesh('scrubber_o2_exhaust', bakeConvexEdgeHighlight(stackGeo), matSteel));
        stackMesh.position.set(0.32 * S, L.headerY + L.headerH * 0.5 - 0.01 * S, L.plenumZ);
        exhaustGroup.add(stackMesh);
        stackGeo.dispose();

        const ductGeo = makeTaperedTube([
            [0.32 * S, L.headerY + L.headerH * 0.5 + 0.16 * S, L.plenumZ],
            [0.44 * S, L.headerY + L.headerH * 0.5 + 0.16 * S, L.plenumZ - 0.12 * S],
            [0.44 * S, L.plenumTopY - 0.02 * S, L.plenumZ - 0.18 * S]
        ], 0.036 * S, 12, 8);
        exhaustGroup.add(makeMesh('scrubber_exhaust_return_pipe', ductGeo, matFrame));
        ductGeo.dispose();

        const stemMesh = makeMesh('scrubber_valve_stem', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.10 * S], [0, 0.10 * S]], 10), matSteel);
        stemMesh.position.set(0.32 * S, L.headerY + L.headerH * 0.5 + 0.35 * S, L.plenumZ);
        exhaustGroup.add(stemMesh);

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0.32 * S, L.headerY + L.headerH * 0.5 + 0.44 * S, L.plenumZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 8, 16);
        rimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('scrubber_valve_rim', rimGeo, matValve)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.95, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('scrubber_valve_spoke_1', spokeGeo, matFrame);
        const sp2 = makeMesh('scrubber_valve_spoke_2', spokeGeo, matFrame);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();

        addAutoCollider(exhaustGroup, { name: 'col_scrubber_exhaust', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    } else {
        const blankPlate = makeMesh('scrubber_exhaust_blank_cap', makeLatheProfile([[0, 0], [0.135 * S, 0], [0.135 * S, 0.035 * S], [0, 0.035 * S]], 12), matFrame);
        blankPlate.position.set(0.32 * S, L.headerY + L.headerH * 0.5 - 0.005 * S, L.plenumZ);
        canisterGroup.add(blankPlate);
    }

    addSocket('port_a', animGroup, [-L.portX, L.portY, L.plenumZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.plenumZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plenumGroup, { name: 'col_scrubber_plenum', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(canisterGroup, { name: 'col_scrubber_canisters', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}