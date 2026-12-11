// Asset: space_base_fuel_tank | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'space_base_fuel_tank',
    name: 'Space Base Fuel Tank',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'fuel_storage'],
    sceneTags: ['space', 'fuel_tank', 'cryogenic', 'propellant', 'scifi', 'machinery', 'colony'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'cryo_cobalt', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankHeight: { type: 'number', group: 'proportion', default: 2.3, min: 1.8, max: 2.9, step: 0.1 },
        ringCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasServiceGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Silo',
            values: { colorway: 'orbital_white', accentColor: '', tankHeight: 2.3, ringCount: 2, hasServiceGantry: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost Cell',
            values: { colorway: 'cryo_cobalt', accentColor: '', tankHeight: 1.8, ringCount: 1, hasServiceGantry: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Colony Reserve',
            values: { colorway: 'hazard_amber', accentColor: '', tankHeight: 2.9, ringCount: 3, hasServiceGantry: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Cryo-Vent Active',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', tankHeight: 2.4, ringCount: 2, hasServiceGantry: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Reinforced Cryo Stack',
            values: { colorway: 'cryo_cobalt', accentColor: '#FF9E2C', tankHeight: 2.6, ringCount: 3, hasServiceGantry: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['space_base_solar_array', 'space_base_oxygen_scrubber', 'space_base_comm_relay', 'space_base_cargo_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'cryo_cobalt', 'hazard_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankHeight = clamp(options.tankHeight, 1.8, 2.9, 2.3);
    const ringCount = clampInt(options.ringCount, 1, 3, 2);
    const hasServiceGantry = options.hasServiceGantry !== undefined ? Boolean(options.hasServiceGantry) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tankHeight, ringCount, hasServiceGantry, nightMode, scale: S });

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
        orbital_white: { shell: '#E4EAF0', frame: '#3A4350', trim: '#D97B29', chrome: '#C8D3DF', pad: '#2C313A', glow: '#00E5FF' },
        cryo_cobalt: { shell: '#2F6FD6', frame: '#2E3644', trim: '#E8EEF5', chrome: '#C2CEDB', pad: '#252A33', glow: '#38F2FF' },
        hazard_amber: { shell: '#D88C28', frame: '#323842', trim: '#232830', chrome: '#BCC7D4', pad: '#282C34', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const padH = 0.16 * S;
    const cradleH = 0.44 * S;
    const tankBotY = padH + cradleH;
    const tankH = tankHeight * S;
    const domeH = 0.34 * S;
    const cylBotY = tankBotY + domeH;
    const cylTopY = tankBotY + tankH - domeH;
    const tankTopY = tankBotY + tankH;

    const L = strictLayout({
        S,
        padH,
        rPad: 1.06 * S,
        cradleH,
        tankBotY,
        tankH,
        domeH,
        cylBotY,
        cylTopY,
        tankMidY: (cylBotY + cylTopY) * 0.5,
        tankTopY,
        rTank: 0.64 * S,
        portY: padH + 0.38 * S,
        portX: 0.98 * S,
        rotorY: tankTopY + 0.24 * S,
        rRotor: 0.25 * S,
        valveY: cylBotY + (cylTopY - cylBotY) * 0.22,
        valveZ: 0.88 * S,
        rValve: 0.15 * S,
        rGauge: 0.105 * S,
        ringCount,
        hasServiceGantry
    });

    const matShell = makeMat('mat_tank_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.36,
        metalness: 0.16,
        hdrMetalness: 0.28,
        hdrClearcoat: 0.35,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_tank_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.50,
        hdrMetalness: 0.82
    });
    const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.44,
        metalness: 0.20,
        hdrMetalness: 0.38
    });
    const matChrome = makeMat('mat_tank_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_tank_rotor', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matValve = makeMat('mat_tank_valve', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.26,
        metalness: 0.52,
        hdrMetalness: 0.86,
        aoAxis: 'radial_z'
    });
    const matPad = makeMat('mat_tank_pad', 'stone_mineral', {
        color: pal.pad,
        roughness: 0.88,
        metalness: 0.04
    });
    const matRubber = makeMat('mat_tank_rubber', 'secondary_trim', {
        color: '#22262E',
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#9BE0FF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.40,
        depthWrite: false
    });
    const matGlow = makeMat('mat_tank_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tank_shell) matByName.mat_tank_shell.color.set(p.shell);
        if (matByName.mat_tank_frame) matByName.mat_tank_frame.color.set(p.frame);
        if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
        if (matByName.mat_tank_chrome) matByName.mat_tank_chrome.color.set(p.chrome);
        if (matByName.mat_tank_rotor) matByName.mat_tank_rotor.color.set(p.chrome);
        if (matByName.mat_tank_valve) matByName.mat_tank_valve.color.set(p.trim);
        if (matByName.mat_tank_pad) matByName.mat_tank_pad.color.set(p.pad);
        if (matByName.mat_tank_glow) {
            matByName.mat_tank_glow.color.set(g);
            setDayEmissive(matByName.mat_tank_glow, g, 0.32);
            setNightEmissive(matByName.mat_tank_glow, g, 1.55);
        }
    });

    // 1. Reinforced Landing Plinth & Corner Anchor Shoes
    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rPad, 0],
        [L.rPad, L.padH * 0.58],
        [L.rPad * 0.93, L.padH],
        [0, L.padH]
    ], lodSeg(16, 12));
    const basePad = markNamedPart(makeMesh('tank_base_pad', padGeo, matPad));
    animGroup.add(basePad);
    padGeo.dispose();

    const plinthRingGeo = makeLatheProfile([
        [0, L.padH - 0.01 * S],
        [L.rPad * 0.62, L.padH - 0.01 * S],
        [L.rPad * 0.62, L.padH + 0.05 * S],
        [L.rPad * 0.56, L.padH + 0.07 * S],
        [0, L.padH + 0.07 * S]
    ], lodSeg(16, 12));
    animGroup.add(makeMesh('tank_sump_plinth', plinthRingGeo, matFrame));
    plinthRingGeo.dispose();

    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.11 * S, 0.28 * S, 0.022 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.03 * S], [0.024 * S, 0.04 * S], [0, 0.04 * S]], 8);
    const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.22 * S, 0.025 * S, 2, 2.45));
    const shockGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.095 * S, 0.035 * S], [0.088 * S, 0.07 * S], [0, 0.07 * S]], 10);

    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const footDist = L.rPad * 0.78;
        const shoe = makeMesh(`tank_anchor_shoe_${i + 1}`, shoeGeo, matFrame);
        shoe.position.set(cx * footDist, L.padH + 0.045 * S, cz * footDist);
        shoe.rotation.y = -ang + Math.PI * 0.25;
        animGroup.add(shoe);

        const bolt = makeMesh(`tank_anchor_bolt_${i + 1}`, boltGeo, matChrome);
        bolt.position.set(cx * (footDist + 0.07 * S), L.padH + 0.09 * S, cz * (footDist + 0.07 * S));
        animGroup.add(bolt);

        const legStart = [cx * footDist, L.padH + 0.08 * S, cz * footDist];
        const legEnd = [cx * (L.rTank * 0.92), L.cylBotY + 0.08 * S, cz * (L.rTank * 0.92)];
        makeStrutBetween(`tank_support_leg_${i + 1}`, legStart, legEnd, [0.072 * S, 0.062 * S], matFrame, { embed: 0.025 * S, radialSeg: 10, parent: animGroup });

        const shock = makeMesh(`tank_leg_shock_${i + 1}`, shockGeo, matRubber);
        shock.position.set(cx * (footDist * 0.94), L.padH + 0.18 * S, cz * (footDist * 0.94));
        animGroup.add(shock);

        const knee = makeMesh(`tank_leg_bracket_${i + 1}`, kneeGeo, matTrim);
        knee.position.set(cx * (L.rTank * 0.96), L.cylBotY + 0.09 * S, cz * (L.rTank * 0.96));
        knee.rotation.y = -ang;
        animGroup.add(knee);

        const braceEnd = [cx * (L.rPad * 0.42), L.padH + 0.05 * S, cz * (L.rPad * 0.42)];
        const braceMid = [cx * (footDist * 0.88), L.padH + 0.34 * S, cz * (footDist * 0.88)];
        makeStrutBetween(`tank_cross_brace_${i + 1}`, braceEnd, braceMid, 0.032 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    }
    shoeGeo.dispose();
    boltGeo.dispose();
    kneeGeo.dispose();
    shockGeo.dispose();

    // 2. Primary Cryogenic Pressure Vessel (Watertight Lathe Capsule)
    const hullProfile = [
        [0, L.tankBotY - 0.08 * S],
        [0.24 * S, L.tankBotY - 0.08 * S],
        [0.26 * S, L.tankBotY + 0.02 * S],
        [L.rTank * 0.68, L.tankBotY + L.domeH * 0.28],
        [L.rTank * 0.92, L.tankBotY + L.domeH * 0.66],
        [L.rTank, L.cylBotY],
        [L.rTank, L.cylTopY],
        [L.rTank * 0.92, L.tankTopY - L.domeH * 0.66],
        [L.rTank * 0.68, L.tankTopY - L.domeH * 0.28],
        [0.34 * S, L.tankTopY - 0.02 * S],
        [0.34 * S, L.tankTopY + 0.06 * S],
        [0, L.tankTopY + 0.06 * S]
    ];
    const vesselGeo = makeLatheProfile(hullProfile, lodSeg(24, 16));
    const pressureVessel = markNamedPart(makeMesh('tank_pressure_vessel', vesselGeo, matShell));
    animGroup.add(pressureVessel);
    vesselGeo.dispose();

    // Bottom cryo sump housing bridging vessel to plinth
    const sumpGeo = makeLatheProfile([
        [0, L.padH + 0.04 * S],
        [0.28 * S, L.padH + 0.04 * S],
        [0.30 * S, L.portY - 0.08 * S],
        [0.30 * S, L.portY + 0.14 * S],
        [0.22 * S, L.tankBotY + 0.02 * S],
        [0, L.tankBotY + 0.02 * S]
    ], lodSeg(16, 12));
    const sumpMesh = markNamedPart(makeMesh('tank_lower_sump', sumpGeo, matFrame));
    animGroup.add(sumpMesh);
    sumpGeo.dispose();

    // 3. Structural Girth Bands & Clamp Lugs (Driven by ringCount)
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.10 * S, 0.08 * S, 0.015 * S, 1, 2.5));
    const cylSpan = L.cylTopY - L.cylBotY;
    for (let r = 0; r < L.ringCount; r++) {
        const frac = (r + 1) / (L.ringCount + 1);
        const ry = L.cylBotY + cylSpan * frac;
        const ringGeo = new THREE.TorusGeometry(L.rTank + 0.016 * S, 0.032 * S, 8, lodSeg(24, 16));
        ringGeo.rotateX(Math.PI * 0.5);
        const ringMesh = markNamedPart(makeMesh(`tank_girth_band_${r + 1}`, ringGeo, r === 0 ? matTrim : matFrame));
        ringMesh.position.set(0, ry, 0);
        animGroup.add(ringMesh);
        ringGeo.dispose();

        for (const aIdx of [0, 1, 2, 3]) {
            const ang = (Math.PI * 0.25) + aIdx * (Math.PI * 0.5);
            const lug = makeMesh(`tank_band_clamp_${r + 1}_${aIdx + 1}`, clampGeo, matChrome);
            lug.position.set(Math.cos(ang) * (L.rTank + 0.035 * S), ry, Math.sin(ang) * (L.rTank + 0.035 * S));
            lug.rotation.y = -ang;
            animGroup.add(lug);
        }
    }
    clampGeo.dispose();

    // 4. Front (+Z) Recessed Sight-Glass Fuel Gauge Column & Hazard Stencil
    const sightH = Math.min(cylSpan * 0.64, 1.02 * S);
    const sightY = L.cylTopY - sightH * 0.52;
    const sightFrameGeo = makeRecessedPanel(0.22 * S, sightH, 0.12 * S, 0.034 * S, 0.055 * S, 0.012 * S, { face: '+z' });
    const sightFrame = markNamedPart(makeMesh('tank_sight_glass_frame', sightFrameGeo, matFrame));
    sightFrame.position.set(0, sightY, L.rTank + 0.025 * S);
    animGroup.add(sightFrame);
    sightFrameGeo.dispose();

    const fuelCoreGeo = makeRoundedBox(0.11 * S, sightH * 0.78, 0.036 * S, 0.012 * S, 2, 2.3);
    const fuelCore = markNamedPart(makeMesh('tank_fuel_level_core', fuelCoreGeo, matGlow, false));
    fuelCore.position.set(0, sightY - sightH * 0.05, L.rTank + 0.052 * S);
    animGroup.add(fuelCore);
    fuelCoreGeo.dispose();

    const sightGlassGeo = makeRoundedBox(0.14 * S, sightH * 0.86, 0.016 * S, 0.005 * S, 1, 2.2);
    const sightGlass = makeMesh('tank_sight_glass_pane', sightGlassGeo, matGlass, false);
    sightGlass.position.set(0, sightY, L.rTank + 0.078 * S);
    animGroup.add(sightGlass);
    sightGlassGeo.dispose();

    const tickGeo = makeRoundedBox(0.19 * S, 0.022 * S, 0.028 * S, 0.005 * S, 1, 2.5);
    for (let t = -1; t <= 1; t++) {
        const tick = makeMesh(`tank_sight_guard_${t + 2}`, tickGeo, matChrome);
        tick.position.set(0, sightY + t * (sightH * 0.24), L.rTank + 0.088 * S);
        animGroup.add(tick);
    }
    tickGeo.dispose();

    // Front identification stencil decal on upper hull left of sight-glass
    const matStencil = makeCanvasDecal('mat_tank_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(8, 8, w - 16, h - 16);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(24, 24, w - 48, 34);
        ctx2d.fillStyle = '#181C24';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CRYO PROPELLANT', w * 0.5, 42, w - 64);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.fillText('LH2-04', w * 0.5, h * 0.62, w - 60);
        ctx2d.fillStyle = '#9BE0FF';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('PRESSURE 240 BAR', w * 0.5, h * 0.84, w - 60);
    }, { width: 256, height: 192, transparent: false });

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.045 * S, 0.012 * S, 2, 2.5));
    const frontPlaque = markNamedPart(makeMesh('tank_id_plaque', plaqueGeo, matFrame));
    frontPlaque.position.set(-0.34 * S, L.cylTopY - 0.20 * S, L.rTank * 0.84 + 0.035 * S);
    frontPlaque.rotation.y = -0.46;
    animGroup.add(frontPlaque);
    plaqueGeo.dispose();
    mountSurfaceDecal('tank_hazard_stencil', frontPlaque, matStencil, [0.27 * S, 0.18 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: frontPlaque
    });

    // 5. Front Lower Manifold Block, Circular Pressure Dial & Interactive Valve Wheel (gear_pivot)
    const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.28 * S, 0.24 * S, 0.025 * S, 2, 2.5));
    const frontManifold = markNamedPart(makeMesh('tank_front_manifold', manifoldGeo, matFrame));
    frontManifold.position.set(0, L.valveY, L.rTank + 0.04 * S);
    animGroup.add(frontManifold);
    manifoldGeo.dispose();

    const dialGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge, 0.045 * S],
        [L.rGauge * 0.88, 0.055 * S],
        [0, 0.055 * S]
    ], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('tank_pressure_gauge_housing', dialGeo, matChrome));
    gaugeHousing.position.set(-0.26 * S, L.valveY + 0.04 * S, L.rTank + 0.12 * S);
    animGroup.add(gaugeHousing);
    dialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_tank_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.55);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });
    const dialDiam = L.rGauge * 2 * 0.84;
    mountSurfaceDecal('tank_pressure_gauge_face', gaugeHousing, matGauge, [dialDiam, dialDiam], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Valve stem connecting manifold to gear_pivot
    makeStrutBetween('tank_valve_stem', [0, L.valveY, L.rTank + 0.12 * S], [0, L.valveY, L.valveZ], 0.036 * S, matChrome, { embed: 0.015 * S, radialSeg: 10, parent: animGroup });

    const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.valveY, L.valveZ], {
        role: 'valve_wheel',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.024 * S, 8, 16);
    valvePivot.add(markNamedPart(makeMesh('tank_valve_rim', vRimGeo, matValve)));
    vRimGeo.dispose();
    const vHubGeo = makeLatheProfile([[0, -0.035 * S], [0.052 * S, -0.035 * S], [0.052 * S, 0.035 * S], [0, 0.035 * S]], 10);
    vHubGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(makeMesh('tank_valve_hub', vHubGeo, matChrome));
    vHubGeo.dispose();
    const vSpokeGeo = makeRoundedBox(L.rValve * 1.92, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const vSp1 = makeMesh('tank_valve_spoke_1', vSpokeGeo, matValve);
    const vSp2 = makeMesh('tank_valve_spoke_2', vSpokeGeo, matValve);
    vSp2.rotation.z = Math.PI * 0.5;
    valvePivot.add(vSp1, vSp2);
    vSpokeGeo.dispose();

    // 6. Top Cryo-Vent Turbine Shroud, Spinning Impeller (rotor_pivot) & Status Beacon
    const shroudGeo = makeLatheProfile([
        [L.rRotor + 0.045 * S, -0.09 * S],
        [L.rRotor + 0.095 * S, -0.09 * S],
        [L.rRotor + 0.095 * S, 0.11 * S],
        [L.rRotor + 0.045 * S, 0.11 * S],
        [L.rRotor + 0.045 * S, -0.09 * S]
    ], lodSeg(20, 14));
    const ventShroud = markNamedPart(makeMesh('tank_vent_shroud', shroudGeo, matFrame));
    ventShroud.position.set(0, L.rotorY, 0);
    animGroup.add(ventShroud);
    shroudGeo.dispose();

    for (let s = 0; s < 4; s++) {
        const ang = s * Math.PI * 0.5 + Math.PI * 0.25;
        const pA = [Math.cos(ang) * 0.30 * S, L.tankTopY + 0.02 * S, Math.sin(ang) * 0.30 * S];
        const pB = [Math.cos(ang) * (L.rRotor + 0.07 * S), L.rotorY - 0.06 * S, Math.sin(ang) * (L.rRotor + 0.07 * S)];
        makeStrutBetween(`tank_shroud_strut_${s + 1}`, pA, pB, 0.024 * S, matChrome, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
    }

    // Center drive shaft connecting tank top collar to rotor_pivot
    makeStrutBetween('tank_rotor_shaft', [0, L.tankTopY + 0.02 * S, 0], [0, L.rotorY, 0], 0.055 * S, matChrome, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rHubGeo = makeLatheProfile([[0, -0.05 * S], [0.085 * S, -0.05 * S], [0.085 * S, 0.055 * S], [0.05 * S, 0.085 * S], [0, 0.085 * S]], 12);
    rotorPivot.add(markNamedPart(makeMesh('tank_rotor_hub', rHubGeo, matRotor)));
    rHubGeo.dispose();

    const bladeGeo = makeRoundedBox(L.rRotor * 0.72, 0.016 * S, 0.078 * S, 0.005 * S, 1, 2.4);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`tank_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        const rad = L.rRotor * 0.56;
        blade.position.set(Math.cos(ang) * rad, 0, Math.sin(ang) * rad);
        blade.rotation.set(0.32, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // Asymmetric Top Status Beacon Mast (strictly outside rotor_pivot sweep radius)
    const beaconX = -0.44 * S;
    const beaconZ = -0.22 * S;
    makeStrutBetween('tank_beacon_mast', [beaconX * 0.85, L.tankTopY - 0.14 * S, beaconZ * 0.85], [beaconX, L.rotorY + 0.12 * S, beaconZ], 0.022 * S, matFrame, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.04 * S], [0.045 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const beaconBase = makeMesh('tank_beacon_base', beaconBaseGeo, matChrome);
    beaconBase.position.set(beaconX, L.rotorY + 0.10 * S, beaconZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = new THREE.SphereGeometry(0.052 * S, 12, 10);
    const beaconDome = markNamedPart(makeMesh('tank_status_beacon', beaconDomeGeo, matGlow, false));
    beaconDome.position.set(beaconX, L.rotorY + 0.18 * S, beaconZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    // 7. Left & Right Flanged Cryo-Transfer Pipe Manifolds (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0.08 * S, 0],
        [0.165 * S, 0],
        [0.165 * S, 0.045 * S],
        [0.125 * S, 0.045 * S],
        [0.125 * S, 0.13 * S],
        [0.08 * S, 0.13 * S]
    ], 14);
    const bellowsGeo = makeLatheProfile([
        [0.095 * S, 0],
        [0.128 * S, 0.025 * S],
        [0.105 * S, 0.055 * S],
        [0.128 * S, 0.085 * S],
        [0.095 * S, 0.11 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'a' : 'b';
        const pipePts = [
            [sgn * 0.24 * S, L.portY + 0.04 * S, 0],
            [sgn * 0.56 * S, L.portY, 0],
            [sgn * (L.portX - 0.10 * S), L.portY, 0]
        ];
        const pipeGeo = makeTaperedTube(pipePts, 0.095 * S, 12, 12);
        animGroup.add(markNamedPart(makeMesh(`tank_transfer_pipe_${tag}`, pipeGeo, matChrome)));
        pipeGeo.dispose();

        const bellows = makeMesh(`tank_pipe_bellows_${tag}`, bellowsGeo, matRubber);
        bellows.rotation.z = -sgn * Math.PI * 0.5;
        bellows.position.set(sgn * 0.54 * S, L.portY, 0);
        animGroup.add(bellows);

        const flange = markNamedPart(makeMesh(`tank_pipe_flange_${tag}`, flangeGeo, matFrame));
        flange.rotation.z = sgn * Math.PI * 0.5;
        flange.position.set(sgn * L.portX, L.portY, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();
    bellowsGeo.dispose();

    // 8. Back (-Z) Thermal Radiator Stack & Cryo-Bypass Conduit (4-View Polish)
    const rearRackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.84 * S, 0.14 * S, 0.02 * S, 2, 2.5));
    const rearRack = markNamedPart(makeMesh('tank_rear_radiator_box', rearRackGeo, matFrame));
    rearRack.position.set(0, L.tankMidY, -(L.rTank + 0.03 * S));
    animGroup.add(rearRack);
    rearRackGeo.dispose();

    const finGeo = makeRoundedBox(0.48 * S, 0.028 * S, 0.08 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`tank_rear_fin_${f + 1}`, finGeo, matChrome);
        fin.position.set(0, L.tankMidY - 0.28 * S + f * 0.14 * S, -(L.rTank + 0.11 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const bypassPts = [
        [0.24 * S, L.tankTopY - 0.12 * S, -0.34 * S],
        [0.34 * S, L.cylTopY - 0.04 * S, -(L.rTank + 0.08 * S)],
        [0.34 * S, L.cylBotY + 0.04 * S, -(L.rTank + 0.08 * S)],
        [0.20 * S, L.portY + 0.08 * S, -0.22 * S]
    ];
    const bypassGeo = makeTaperedTube(bypassPts, 0.038 * S, 18, 10);
    animGroup.add(markNamedPart(makeMesh('tank_rear_bypass_pipe', bypassGeo, matTrim)));
    bypassGeo.dispose();

    // 9. Optional Asymmetric Side Service Gantry & Diagnostic Terminal (hasServiceGantry)
    if (L.hasServiceGantry) {
        const ladderAng = 0.58;
        const lCos = Math.cos(ladderAng);
        const lSin = Math.sin(ladderAng);
        const ladR = L.rTank + 0.13 * S;
        const railSpread = 0.14 * S;
        const ladBotY = L.padH + 0.02 * S;
        const ladTopY = L.cylTopY + 0.16 * S;

        for (const sgn of [-1, 1]) {
            const tx = -lSin * sgn * railSpread;
            const tz = lCos * sgn * railSpread;
            const pBot = [lCos * ladR + tx, ladBotY, lSin * ladR + tz];
            const pTop = [lCos * ladR + tx, ladTopY, lSin * ladR + tz];
            makeStrutBetween(`tank_ladder_rail_${sgn > 0 ? 'l' : 'r'}`, pBot, pTop, 0.020 * S, matTrim, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
        }

        const rungCount = clampInt(Math.round((ladTopY - ladBotY) / (0.34 * S)), 4, 7, 5);
        for (let i = 0; i < rungCount; i++) {
            const ry = ladBotY + 0.22 * S + i * ((ladTopY - ladBotY - 0.36 * S) / Math.max(1, rungCount - 1));
            const pA = [lCos * ladR - lSin * railSpread, ry, lSin * ladR + lCos * railSpread];
            const pB = [lCos * ladR + lSin * railSpread, ry, lSin * ladR - lCos * railSpread];
            makeStrutBetween(`tank_ladder_rung_${i + 1}`, pA, pB, 0.015 * S, matChrome, { embed: 0.015 * S, radialSeg: 6, parent: animGroup });
        }

        // Upper and lower ladder standoff brackets anchored into hull
        for (const [bIdx, by] of [L.cylBotY + 0.12 * S, L.cylTopY - 0.10 * S].entries()) {
            const pIn = [lCos * (L.rTank - 0.02 * S), by, lSin * (L.rTank - 0.02 * S)];
            const pOut = [lCos * ladR, by, lSin * ladR];
            makeStrutBetween(`tank_ladder_standoff_${bIdx + 1}`, pIn, pOut, 0.022 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
        }

        // Side diagnostic telemetry box + glowing status screen
        const termGeo = makeRecessedPanel(0.30 * S, 0.24 * S, 0.14 * S, 0.03 * S, 0.04 * S, 0.012 * S, { face: '+z' });
        const termBox = markNamedPart(makeMesh('tank_telemetry_console', termGeo, matFrame));
        termBox.position.set(0.56 * S, L.padH + 0.86 * S, 0.56 * S);
        termBox.rotation.y = Math.PI * 0.25;
        animGroup.add(termBox);
        termGeo.dispose();

        makeStrutBetween('tank_console_mount', [0.42 * S, L.padH + 0.82 * S, 0.42 * S], [0.54 * S, L.padH + 0.84 * S, 0.54 * S], 0.032 * S, matFrame, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });

        const matScreen = makeCanvasDecal('mat_tank_telemetry_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1721';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('FUEL: 86%', 24, 52, w - 48);
            ctx2d.fillStyle = '#3FB950';
            ctx2d.fillRect(24, 72, (w - 48) * 0.86, 28);
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 20px sans-serif';
            ctx2d.fillText('TEMP: -252 C', 24, 134, w - 48);
            ctx2d.fillText('VENT: NOMINAL', 24, 168, w - 48);
        }, {
            width: 256,
            height: 192,
            transparent: false,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.35,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.35
        });
        mountSurfaceDecal('tank_telemetry_display', termBox, matScreen, [0.22 * S, 0.16 * S], {
            face: '+z',
            insideRecess: true,
            recessDepth: 0.036 * S,
            surfaceOffset: 0.0045 * S,
            parent: termBox
        });
    }

    // 10. Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(basePad, { name: 'col_tank_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([pressureVessel, ventShroud], { name: 'col_tank_vessel', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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