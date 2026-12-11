// Asset: rocket_shroud_half | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Ogive payload fairing half-shell on ground-support cradle with separation latches, acoustic blankets & rotary telemetry drive.

export const meta = {
    id: 'rocket_shroud_half',
    name: 'Rocket Shroud Half',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'payload_bay'],
    sceneTags: ['rocket', 'fairing', 'shroud', 'space', 'aerospace', 'orbital', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'carbon_stealth', 'lunar_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        latchPairs: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasThrusterPods: { type: 'boolean', group: 'structure', default: true },
        hasRecoveryBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Fairing', values: { colorway: 'orbital_white', accentColor: '', latchPairs: 3, hasThrusterPods: true, hasRecoveryBeacon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Carbon Shell', values: { colorway: 'carbon_stealth', accentColor: '', latchPairs: 2, hasThrusterPods: false, hasRecoveryBeacon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Lunar Fairing', values: { colorway: 'lunar_orange', accentColor: '', latchPairs: 4, hasThrusterPods: true, hasRecoveryBeacon: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Launch Bay', values: { colorway: 'orbital_white', accentColor: '#00E5FF', latchPairs: 3, hasThrusterPods: true, hasRecoveryBeacon: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stealth Beacon Rig', values: { colorway: 'carbon_stealth', accentColor: '#FF9E2C', latchPairs: 4, hasThrusterPods: false, hasRecoveryBeacon: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['orbital_booster_stage', 'satellite_payload_bus', 'launch_umbilical_tower', 'spaceport_cryo_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'carbon_stealth', 'lunar_orange'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const latchPairs = clampInt(options.latchPairs, 2, 4, 3);
    const hasThrusterPods = options.hasThrusterPods !== undefined ? Boolean(options.hasThrusterPods) : true;
    const hasRecoveryBeacon = options.hasRecoveryBeacon !== undefined ? Boolean(options.hasRecoveryBeacon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, latchPairs, hasThrusterPods, hasRecoveryBeacon, nightMode, scale: S });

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
        orbital_white: { shell: '#EEF5FB', thermal: '#2E333B', acoustic: '#D8C7A8', cradle: '#3A414A', metal: '#B8C4D0', gear: '#D4A24C', pad: '#252932', stripe: '#2F6FD6', glow: '#00E5FF' },
        carbon_stealth: { shell: '#3E4652', thermal: '#23272F', acoustic: '#8B929C', cradle: '#2C323B', metal: '#A6B4C2', gear: '#D4A24C', pad: '#1D2128', stripe: '#FF9E2C', glow: '#FF9E2C' },
        lunar_orange: { shell: '#E27A3F', thermal: '#2C3038', acoustic: '#EADAC0', cradle: '#3B424C', metal: '#C6D0DA', gear: '#E0B25A', pad: '#252A32', stripe: '#EEF5FB', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        latchPairs,
        baseW: 1.72 * S,
        baseH: 0.18 * S,
        baseD: 1.18 * S,
        shroudBaseY: 0.28 * S,
        shroudZ: 0.12 * S,
        rOut: 0.62 * S,
        wallT: 0.075 * S,
        rIn: 0.545 * S,
        cylH: 1.28 * S,
        noseH: 1.08 * S,
        totalShroudH: 2.36 * S,
        rGear: 0.165 * S,
        rBezel: 0.115 * S,
        driveX: 0.58 * S,
        driveY: 0.42 * S,
        driveZ: 0.36 * S,
        mastX: -0.68 * S,
        mastZ: -0.24 * S,
        mastH: 1.56 * S
    });

    const matShell = makeMat('mat_shroud_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.44, metalness: 0.06,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matThermal = makeMat('mat_shroud_thermal', 'secondary_trim', {
        color: pal.thermal, roughness: 0.54, metalness: 0.14,
        microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matAcoustic = makeMat('mat_shroud_acoustic', 'cloth_accent', {
        color: pal.acoustic, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matCradle = makeMat('mat_shroud_cradle', 'metal_hardware', {
        color: pal.cradle, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matHardware = makeMat('mat_shroud_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGear = makeMat('mat_shroud_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_shroud_rotor', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matPad = makeMat('mat_shroud_pad', 'stone_mineral', {
        color: pal.pad, roughness: 0.88, metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_shroud_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_shroud_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const a = -Math.PI * 1.15 + (i / 7) * Math.PI * 1.3;
            ctx2d.strokeStyle = i >= 6 ? '#FF3B6B' : '#8FD3F4';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.29, h * 0.5 + Math.sin(a) * w * 0.29);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * w * 0.37);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.5);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_shroud_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(16, 20, w - 32, 30);
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(16, 62, w - 32, 96);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(20, 66, w - 40, 88);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FAIRING-01A', w * 0.5, 122, w - 64);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(16, 174, w - 32, 22);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shroud_shell) matByName.mat_shroud_shell.color.set(p.shell);
        if (matByName.mat_shroud_thermal) matByName.mat_shroud_thermal.color.set(p.thermal);
        if (matByName.mat_shroud_acoustic) matByName.mat_shroud_acoustic.color.set(p.acoustic);
        if (matByName.mat_shroud_cradle) matByName.mat_shroud_cradle.color.set(p.cradle);
        if (matByName.mat_shroud_hardware) matByName.mat_shroud_hardware.color.set(p.metal);
        if (matByName.mat_shroud_gear) matByName.mat_shroud_gear.color.set(p.gear);
        if (matByName.mat_shroud_rotor) matByName.mat_shroud_rotor.color.set(p.metal);
        if (matByName.mat_shroud_pad) matByName.mat_shroud_pad.color.set(p.pad);
        if (matByName.mat_shroud_beacon) {
            matByName.mat_shroud_beacon.color.set(g);
            setDayEmissive(matByName.mat_shroud_beacon, g, 0.28);
            setNightEmissive(matByName.mat_shroud_beacon, g, 1.55);
        }
        if (matByName.mat_shroud_gauge) {
            setDayEmissive(matByName.mat_shroud_gauge, g, 0.20);
            setNightEmissive(matByName.mat_shroud_gauge, g, 1.15);
        }
    });

    // Helper functions inside buildAsset scope for half-ring ogive profiles
    const evalFairingRadii = (yLocal) => {
        if (yLocal <= L.cylH) {
            return { ro: L.rOut, ri: L.rIn };
        }
        const v = Math.min(1, Math.max(0, (yLocal - L.cylH) / L.noseH));
        const vc = v * 0.965;
        const factor = Math.pow(Math.max(0.02, 1 - vc * vc), 0.56);
        const ro = L.rOut * factor;
        const thick = L.wallT * (0.62 + 0.38 * (1 - v));
        const ri = Math.max(ro - thick, ro * 0.44);
        return { ro, ri };
    };

    const makeHalfRingProfile = (ro, ri, arcSteps) => {
        const pts = [];
        for (let i = 0; i <= arcSteps; i++) {
            const a = Math.PI + (i / arcSteps) * Math.PI;
            pts.push([Math.cos(a) * ro, Math.sin(a) * ro]);
        }
        for (let i = arcSteps; i >= 0; i--) {
            const a = Math.PI + (i / arcSteps) * Math.PI;
            pts.push([Math.cos(a) * ri, Math.sin(a) * ri]);
        }
        return pts;
    };

    const makeSolidHalfDomeProfile = (ro, arcSteps) => {
        const pts = [];
        for (let i = 0; i <= arcSteps; i++) {
            const a = Math.PI + (i / arcSteps) * Math.PI;
            pts.push([Math.cos(a) * ro, Math.sin(a) * ro]);
        }
        for (let i = arcSteps; i >= 0; i--) {
            const t = i / arcSteps;
            pts.push([(-1 + 2 * t) * ro * 0.96, 0]);
        }
        return pts;
    };

    // 1. Heavy Ground-Support Cradle Base & Saddle
    const basePlinth = markNamedPart(makeMesh(
        'shroud_cradle_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.55)),
        matPad
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const cradleDeck = markNamedPart(makeMesh(
        'shroud_cradle_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.88, 0.10 * S, L.baseD * 0.80, 0.024 * S, 2, 2.5)),
        matCradle
    ));
    cradleDeck.position.set(0, L.baseH + 0.04 * S, -0.02 * S);
    animGroup.add(cradleDeck);

    // 4 Corner Anchor Bolts
    const boltGeo = makeRoundedBox(0.062 * S, 0.04 * S, 0.062 * S, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`shroud_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.018 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Lower Separation Ring Flange (Semi-Annular Base Collar)
    const arcSegs = lodSeg(14, 10);
    const ringPath = [[0, L.shroudBaseY - 0.04 * S, L.shroudZ], [0, L.shroudBaseY + 0.09 * S, L.shroudZ]];
    const ringStations = [
        { t: 0, profile: makeHalfRingProfile(L.rOut + 0.055 * S, L.rIn - 0.025 * S, arcSegs) },
        { t: 1, profile: makeHalfRingProfile(L.rOut + 0.042 * S, L.rIn - 0.020 * S, arcSegs) }
    ];
    const baseRingGeo = bakeConvexEdgeHighlight(makeLoftSurface(ringPath, ringStations, {
        tubularSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false
    }));
    const baseRing = markNamedPart(makeMesh('shroud_base_ring', baseRingGeo, matHardware));
    animGroup.add(baseRing);

    // Structural Support Struts bridging Cradle Deck to Lower Separation Ring
    const strutSpecs = [
        { name: 'shroud_stanchion_l', a: [0.68 * S, L.baseH + 0.07 * S, 0.10 * S], b: [L.rOut - 0.02 * S, L.shroudBaseY + 0.05 * S, L.shroudZ - 0.02 * S] },
        { name: 'shroud_stanchion_r', a: [-0.68 * S, L.baseH + 0.07 * S, 0.10 * S], b: [-(L.rOut - 0.02 * S), L.shroudBaseY + 0.05 * S, L.shroudZ - 0.02 * S] },
        { name: 'shroud_stanchion_bl', a: [0.46 * S, L.baseH + 0.07 * S, -0.38 * S], b: [0.40 * S, L.shroudBaseY + 0.36 * S, L.shroudZ - 0.42 * S] },
        { name: 'shroud_stanchion_br', a: [-0.46 * S, L.baseH + 0.07 * S, -0.38 * S], b: [-0.40 * S, L.shroudBaseY + 0.36 * S, L.shroudZ - 0.42 * S] }
    ];
    for (const st of strutSpecs) {
        makeStrutBetween(st.name, st.a, st.b, [0.048 * S, 0.036 * S], matCradle, { embed: 0.03 * S, radialSeg: 8, parent: animGroup });
    }

    // 3. Primary Ogive Fairing Half-Shell (Double-Walled Watertight Loft)
    const stationYs = [0, 0.25, 0.55, 0.90, 1.28, 1.46, 1.66, 1.86, 2.04, 2.20, 2.36].map((v) => v * S);
    const shellPath = stationYs.map((yLocal) => [0, L.shroudBaseY + yLocal, L.shroudZ]);
    const shellStations = stationYs.map((yLocal, idx) => {
        const { ro, ri } = evalFairingRadii(yLocal);
        return { t: idx / (stationYs.length - 1), profile: makeHalfRingProfile(ro, ri, arcSegs) };
    });
    const shellGeo = makeLoftSurface(shellPath, shellStations, {
        tubularSeg: lodSeg(22, 14),
        normalHint: [1, 0, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: false
    });
    const shroudShell = markNamedPart(makeMesh('shroud_fairing_shell', shellGeo, matShell));
    animGroup.add(shroudShell);

    // 4. Dark Carbon-Carbon Thermal Nosecap Half-Dome
    const capBaseY = L.shroudBaseY + L.totalShroudH - 0.025 * S;
    const { ro: rCapBase } = evalFairingRadii(L.totalShroudH);
    const capPath = [
        [0, capBaseY, L.shroudZ],
        [0, capBaseY + 0.055 * S, L.shroudZ],
        [0, capBaseY + 0.115 * S, L.shroudZ],
        [0, capBaseY + 0.155 * S, L.shroudZ]
    ];
    const capStations = [
        { t: 0.0, profile: makeSolidHalfDomeProfile(rCapBase + 0.010 * S, arcSegs) },
        { t: 0.36, profile: makeSolidHalfDomeProfile(rCapBase * 0.86, arcSegs) },
        { t: 0.74, profile: makeSolidHalfDomeProfile(rCapBase * 0.52, arcSegs) },
        { t: 1.0, profile: makeSolidHalfDomeProfile(rCapBase * 0.14, arcSegs) }
    ];
    const capGeo = makeLoftSurface(capPath, capStations, {
        tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const noseCap = markNamedPart(makeMesh('shroud_nose_cap', capGeo, matThermal));
    animGroup.add(noseCap);

    // Exterior Equatorial Thermal Trim Band
    const bandY = L.shroudBaseY + L.cylH;
    const bandPts = [];
    for (let i = 0; i <= 14; i++) {
        const a = Math.PI + (i / 14) * Math.PI;
        bandPts.push([Math.cos(a) * (L.rOut + 0.008 * S), bandY, L.shroudZ + Math.sin(a) * (L.rOut + 0.008 * S)]);
    }
    const bandGeo = makeTaperedTube(bandPts, 0.022 * S, 16, 8, { profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0] });
    animGroup.add(markNamedPart(makeMesh('shroud_thermal_band', bandGeo, matThermal)));

    // 5. Vertical Separation Flange Rails & Pneumatic Separation Latches (Structure Knob: latchPairs)
    const railH = L.cylH - 0.04 * S;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.022 * S, railH, 0.044 * S, 0.008 * S, 2, 2.5));
    const latchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.105 * S, 0.068 * S, 0.014 * S, 2, 2.5));
    const latchPinGeo = makeLatheProfile([[0, -0.024 * S], [0.020 * S, -0.024 * S], [0.020 * S, 0.024 * S], [0, 0.024 * S]], 10);
    latchPinGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const railX = sgn * (L.rOut - L.wallT * 0.5);
        const rail = markNamedPart(makeMesh(`shroud_flange_rail_${sideTag}`, railGeo, matHardware));
        rail.position.set(railX, L.shroudBaseY + 0.05 * S + railH * 0.5, L.shroudZ + 0.016 * S);
        animGroup.add(rail);

        for (let k = 0; k < L.latchPairs; k++) {
            const frac = (k + 0.5) / L.latchPairs;
            const ly = L.shroudBaseY + 0.14 * S + frac * (L.cylH - 0.22 * S);
            const latch = makeMesh(`shroud_sep_latch_${sideTag}_${k + 1}`, latchBodyGeo, matCradle);
            latch.position.set(railX + sgn * 0.016 * S, ly, L.shroudZ + 0.044 * S);
            const pin = makeMesh(`shroud_sep_pin_${sideTag}_${k + 1}`, latchPinGeo, matGear);
            pin.position.set(railX + sgn * 0.016 * S, ly, L.shroudZ + 0.074 * S);
            animGroup.add(latch, pin);
        }
    }
    railGeo.dispose();
    latchBodyGeo.dispose();
    latchPinGeo.dispose();

    // 6. Internal Isogrid Structural Ring Ribs & Quilted Acoustic Blankets (Hero Interior Detail)
    const ribHeights = [0.42 * S, 0.86 * S, 1.32 * S, 1.74 * S];
    for (let r = 0; r < ribHeights.length; r++) {
        const yLoc = ribHeights[r];
        const { ri } = evalFairingRadii(yLoc);
        const rRib = ri - 0.012 * S;
        const ribPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = Math.PI + (0.06 + (i / 12) * 0.88) * Math.PI;
            ribPts.push([Math.cos(a) * rRib, L.shroudBaseY + yLoc, L.shroudZ + Math.sin(a) * rRib]);
        }
        const ribGeo = makeTaperedTube(ribPts, 0.022 * S, 14, 6, { profile: 'rect', aspect: 1.4, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`shroud_inner_rib_${r + 1}`, ribGeo, matHardware));
    }

    const blanketBays = [
        { y0: 0.14 * S, y1: 0.37 * S },
        { y0: 0.47 * S, y1: 0.81 * S },
        { y0: 0.91 * S, y1: 1.26 * S }
    ];
    for (let b = 0; b < blanketBays.length; b++) {
        const bay = blanketBays[b];
        const yMid = (bay.y0 + bay.y1) * 0.5;
        const { ri } = evalFairingRadii(yMid);
        const rOutPad = ri + 0.006 * S;
        const rInPad = ri - 0.024 * S;
        const padPts = [];
        const pSteps = 10;
        for (let i = 0; i <= pSteps; i++) {
            const a = Math.PI + (0.10 + (i / pSteps) * 0.80) * Math.PI;
            padPts.push([Math.cos(a) * rOutPad, Math.sin(a) * rOutPad]);
        }
        for (let i = pSteps; i >= 0; i--) {
            const a = Math.PI + (0.10 + (i / pSteps) * 0.80) * Math.PI;
            padPts.push([Math.cos(a) * rInPad, Math.sin(a) * rInPad]);
        }
        const padGeo = makeLoftSurface(
            [[0, L.shroudBaseY + bay.y0, L.shroudZ], [0, L.shroudBaseY + bay.y1, L.shroudZ]],
            [{ t: 0, profile: padPts }, { t: 1, profile: padPts }],
            { tubularSeg: 2, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
        );
        animGroup.add(markNamedPart(makeMesh(`shroud_acoustic_blanket_${b + 1}`, padGeo, matAcoustic)));
    }

    // 7. Optional Exterior Cold-Gas Attitude Thruster Pods (Structure Knob: hasThrusterPods, Back-3/4 Polish)
    if (hasThrusterPods) {
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.32 * S, 0.14 * S, 0.028 * S, 2, 2.4));
        const nozGeo = makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.022 * S, 0.03 * S], [0.044 * S, 0.085 * S], [0.034 * S, 0.085 * S], [0, 0.025 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const ang = sgn > 0 ? Math.PI * 1.72 : Math.PI * 1.28;
            const px = Math.cos(ang) * (L.rOut - 0.01 * S);
            const pz = L.shroudZ + Math.sin(ang) * (L.rOut - 0.01 * S);
            const py = L.shroudBaseY + 0.96 * S;
            const pod = markNamedPart(makeMesh(`shroud_thruster_pod_${sideTag}`, podGeo, matCradle));
            pod.position.set(px, py, pz);
            pod.rotation.y = -ang + Math.PI * 0.5;
            const nozUp = makeMesh(`shroud_thruster_noz_up_${sideTag}`, nozGeo, matThermal);
            nozUp.position.set(px + Math.cos(ang) * 0.045 * S, py + 0.15 * S, pz + Math.sin(ang) * 0.045 * S);
            const nozDn = makeMesh(`shroud_thruster_noz_dn_${sideTag}`, nozGeo, matThermal);
            nozDn.position.set(px + Math.cos(ang) * 0.045 * S, py - 0.15 * S, pz + Math.sin(ang) * 0.045 * S);
            nozDn.rotation.x = Math.PI;
            animGroup.add(pod, nozUp, nozDn);
        }
        podGeo.dispose();
        nozGeo.dispose();
    }

    // 8. Side Pneumatic Drive Gearbox & Rotary Gear (`gear_pivot` — Radial-Z AO)
    const driveHousing = markNamedPart(makeMesh(
        'shroud_drive_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.36 * S, 0.32 * S, 0.028 * S, 2, 2.5)),
        matCradle
    ));
    driveHousing.position.set(L.driveX, L.driveY, L.driveZ - 0.08 * S);
    animGroup.add(driveHousing);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.driveX, L.driveY, L.driveZ + 0.115 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.068 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('shroud_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const hubGeo = makeLatheProfile([[0, -0.05 * S], [0.058 * S, -0.05 * S], [0.058 * S, 0.05 * S], [0, 0.05 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('shroud_gear_hub', hubGeo, matHardware));
    hubGeo.dispose();

    // 9. Front-Left Telemetry Console, Pressure Gauge & Exterior Stencil Plaque
    const consoleBox = markNamedPart(makeMesh(
        'shroud_telemetry_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.34 * S, 0.28 * S, 0.026 * S, 2, 2.5)),
        matCradle
    ));
    consoleBox.position.set(-0.56 * S, L.driveY - 0.01 * S, 0.30 * S);
    animGroup.add(consoleBox);

    const gaugeCapGeo = makeLatheProfile([
        [0, 0], [L.rBezel, 0], [L.rBezel, 0.032 * S], [L.rBezel * 0.88, 0.040 * S], [0, 0.040 * S]
    ], 16);
    gaugeCapGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('shroud_gauge_bezel', gaugeCapGeo, matHardware);
    gaugeHousing.position.set(-0.56 * S, L.driveY + 0.01 * S, 0.43 * S);
    animGroup.add(gaugeHousing);
    gaugeCapGeo.dispose();

    mountSurfaceDecal('shroud_pressure_gauge', gaugeHousing, matGauge, [L.rBezel * 1.62, L.rBezel * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear Exterior Identification Plaque + Stencil Decal (Back-3/4 Polish)
    const rearPlaque = makeMesh(
        'shroud_rear_plaque',
        makeRoundedBox(0.56 * S, 0.28 * S, 0.036 * S, 0.010 * S, 1, 2.6),
        matThermal
    );
    rearPlaque.position.set(0, L.shroudBaseY + 0.68 * S, L.shroudZ - L.rOut - 0.008 * S);
    animGroup.add(rearPlaque);
    mountSurfaceDecal('shroud_mission_stencil', rearPlaque, matStencil, [0.50 * S, 0.24 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 10. Umbilical Cryo/Pneumatic Pipe Flanges L/R
    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0], [0.125 * S, 0], [0.125 * S, 0.032 * S], [0.095 * S, 0.032 * S], [0.095 * S, 0.14 * S], [0.065 * S, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`shroud_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHardware);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.baseW * 0.43), L.baseH + 0.06 * S, -0.18 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 11. Status Beacons on Cradle Corners (Localized Night Accent)
    const beaconBaseGeo = makeLatheProfile([[0.055 * S, 0], [0.055 * S, 0.03 * S], [0.040 * S, 0.045 * S], [0, 0.045 * S]], 10);
    const beaconBulbGeo = new THREE.SphereGeometry(0.046 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const bx = sgn * 0.57 * S;
        const by = L.driveY + 0.17 * S;
        const bz = sgn > 0 ? L.driveZ - 0.08 * S : 0.30 * S;
        const bBase = makeMesh(`shroud_beacon_base_${sgn > 0 ? 'l' : 'r'}`, beaconBaseGeo, matCradle);
        bBase.position.set(bx, by, bz);
        const bBulb = makeMesh(`shroud_status_beacon_${sgn > 0 ? 'l' : 'r'}`, beaconBulbGeo, matGlow, false);
        bBulb.position.set(bx, by + 0.052 * S, bz);
        animGroup.add(bBase, bBulb);
    }
    beaconBaseGeo.dispose();
    beaconBulbGeo.dispose();

    // 12. Optional Recovery Telemetry Beacon Mast (`rotor_pivot` — Radial-Y AO, Clear of Shroud Sweep)
    if (hasRecoveryBeacon) {
        makeStrutBetween(
            'shroud_beacon_mast',
            [L.mastX, L.baseH + 0.04 * S, L.mastZ],
            [L.mastX, L.baseH + L.mastH, L.mastZ],
            [0.042 * S, 0.030 * S],
            matCradle,
            { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
        );
        makeStrutBetween(
            'shroud_mast_brace',
            [L.mastX + 0.18 * S, L.baseH + 0.06 * S, L.mastZ + 0.12 * S],
            [L.mastX, L.baseH + 0.52 * S, L.mastZ],
            0.022 * S,
            matHardware,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.mastX, L.baseH + L.mastH + 0.02 * S, L.mastZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const rotorHub = makeMesh('shroud_rotor_hub', makeLatheProfile([[0, -0.04 * S], [0.065 * S, -0.04 * S], [0.065 * S, 0.06 * S], [0, 0.06 * S]], 12), matRotor);
        const vaneGeo = makeRoundedBox(0.28 * S, 0.055 * S, 0.022 * S, 0.006 * S, 1, 2.5);
        const vane = makeMesh('shroud_radar_vane', vaneGeo, matRotor);
        vane.position.set(0, 0.02 * S, 0);
        const topDome = makeMesh('shroud_rotor_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
        topDome.position.set(0, 0.082 * S, 0);
        rotorPivot.add(rotorHub, vane, topDome);
        vaneGeo.dispose();
    }

    // 13. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.baseW * 0.43 + 0.14 * S), L.baseH + 0.06 * S, -0.18 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.43 + 0.14 * S, L.baseH + 0.06 * S, -0.18 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('interior_socket', animGroup, [0, L.shroudBaseY + 0.56 * S, L.shroudZ - 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([basePlinth, cradleDeck, driveHousing, consoleBox], { name: 'col_shroud_cradle', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([shroudShell, noseCap, baseRing], { name: 'col_shroud_shell', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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