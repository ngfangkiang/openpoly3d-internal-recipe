// Asset: stage_decoupler | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Aerospace interstage separation ring with rotary pyrotechnic lock collar, pneumatic pushers, and umbilical quick-disconnect.

export const meta = {
    id: 'stage_decoupler',
    name: 'Stage Decoupler',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'stage_separation'],
    sceneTags: ['space', 'rocket', 'decoupler', 'interstage', 'aerospace', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_proto', 'lunar_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clampCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasUmbilicalModule: { type: 'boolean', group: 'structure', default: true },
        decoupleState: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Interstage',
            values: { colorway: 'orbital_white', accentColor: '', clampCount: 6, hasUmbilicalModule: true, decoupleState: 0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Clamp Proto',
            values: { colorway: 'titanium_proto', accentColor: '', clampCount: 4, hasUmbilicalModule: false, decoupleState: 0, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Heavy 8-Clamp Lunar',
            values: { colorway: 'lunar_gold', accentColor: '', clampCount: 8, hasUmbilicalModule: true, decoupleState: 0.25, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Separation Active',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', clampCount: 6, hasUmbilicalModule: true, decoupleState: 1.0, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped 8-Clamp Ring',
            values: { colorway: 'titanium_proto', accentColor: '#FF9E2C', clampCount: 8, hasUmbilicalModule: false, decoupleState: 0.5, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_fuel_tank', 'rocket_engine_bell', 'launch_umbilical_tower', 'payload_fairing_cone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_proto', 'lunar_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clampCount = clampInt(options.clampCount, 4, 8, 6);
    const hasUmbilicalModule = options.hasUmbilicalModule !== undefined ? Boolean(options.hasUmbilicalModule) : true;
    const decoupleState = clamp(options.decoupleState, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, clampCount, hasUmbilicalModule, decoupleState, nightMode, scale: S });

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
        orbital_white: { hull: '#E8EDF2', frame: '#363E4A', lock: '#D4A24C', rubber: '#22262E', stripe: '#E88B28', glow: '#00E5FF' },
        titanium_proto: { hull: '#788494', frame: '#2E343E', lock: '#B8C4D0', rubber: '#1F232A', stripe: '#D94B3D', glow: '#FF9E2C' },
        lunar_gold: { hull: '#D8B254', frame: '#343A46', lock: '#E6EEF5', rubber: '#23262E', stripe: '#2F6FD6', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        clampCount,
        hasUmbilicalModule: hasUmbilicalModule ? 1 : 0,
        rOuter: 0.96 * S,
        rInner: 0.66 * S,
        rMidOuter: 0.90 * S,
        rLockOuter: 0.85 * S,
        rLockInner: 0.72 * S,
        rCore: 0.24 * S,
        rFlange: 0.14 * S,
        rBeacon: 0.052 * S,
        gasketH: 0.055 * S,
        lowerH: 0.34 * S,
        lockH: 0.12 * S,
        upperH: 0.26 * S,
        lockY: 0.435 * S,
        upperBaseY: 0.51 * S,
        maxLift: 0.26 * S,
        decoupleLift: decoupleState * 0.26 * S,
        portY: 0.22 * S,
        umbW: 0.34 * S,
        umbH: 0.44 * S,
        umbD: 0.28 * S
    });

    const matHull = makeMat('mat_dec_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_dec_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matLock = makeMat('mat_dec_lock_ring', 'metal_hardware', {
        color: pal.lock, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_dec_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_dec_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matStripe = makeMat('mat_dec_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.48, metalness: 0.08
    });
    const matGlow = makeMat('mat_dec_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHazard = makeCanvasDecal('mat_dec_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i + 22 - h * 0.45, h);
            ctx2d.lineTo(i - h * 0.45, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(24, h * 0.24, w - 48, h * 0.52);
        ctx2d.strokeStyle = '#E8EDF2';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(24, h * 0.24, w - 48, h * 0.52);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STAGE SEP // PYRO', w * 0.5, h * 0.5, w - 68);
    }, { width: 512, height: 160, roughness: 0.44, metalness: 0.10 });

    const matGauge = makeCanvasDecal('mat_dec_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.3, Math.PI * 0.15);
        ctx2d.stroke();
        for (let k = 0; k < 9; k++) {
            const a = -Math.PI * 1.2 + (k / 8) * Math.PI * 1.4;
            ctx2d.strokeStyle = '#C8D4E0';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.26, h * 0.5 + Math.sin(a) * w * 0.26);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.36, h * 0.5 + Math.sin(a) * w * 0.36);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.42);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dec_hull) matByName.mat_dec_hull.color.set(p.hull);
        if (matByName.mat_dec_frame) matByName.mat_dec_frame.color.set(p.frame);
        if (matByName.mat_dec_lock_ring) matByName.mat_dec_lock_ring.color.set(p.lock);
        if (matByName.mat_dec_rubber) matByName.mat_dec_rubber.color.set(p.rubber);
        if (matByName.mat_dec_stripe) matByName.mat_dec_stripe.color.set(p.stripe);
        if (matByName.mat_dec_beacon) {
            matByName.mat_dec_beacon.color.set(g);
            setDayEmissive(matByName.mat_dec_beacon, g, 0.32);
            setNightEmissive(matByName.mat_dec_beacon, g, 1.65);
        }
        if (matByName.mat_dec_gauge) {
            setDayEmissive(matByName.mat_dec_gauge, g, 0.22);
            setNightEmissive(matByName.mat_dec_gauge, g, 1.20);
        }
    });

    const ringSeg = lodSeg(32, 18);

    // Primary: Lower rubber vibration gasket & aerospace interstage base ring
    const gasketGeo = makeLatheProfile([
        [L.rInner + 0.02 * S, 0],
        [L.rOuter + 0.025 * S, 0],
        [L.rOuter + 0.025 * S, L.gasketH],
        [L.rInner + 0.02 * S, L.gasketH],
        [L.rInner + 0.02 * S, 0]
    ], ringSeg);
    const gasketMesh = markNamedPart(makeMesh('dec_base_gasket', gasketGeo, matRubber));
    animGroup.add(gasketMesh);
    gasketGeo.dispose();

    const lowerRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner, L.gasketH - 0.008 * S],
        [L.rOuter, L.gasketH - 0.008 * S],
        [L.rOuter, L.gasketH + 0.075 * S],
        [L.rMidOuter, L.gasketH + 0.105 * S],
        [L.rMidOuter, L.gasketH + L.lowerH - 0.03 * S],
        [L.rInner + 0.04 * S, L.gasketH + L.lowerH - 0.03 * S],
        [L.rInner, L.gasketH + L.lowerH - 0.07 * S],
        [L.rInner, L.gasketH - 0.008 * S]
    ], ringSeg));
    const lowerRing = markNamedPart(makeMesh('dec_lower_interstage', lowerRingGeo, matHull));
    animGroup.add(lowerRing);
    lowerRingGeo.dispose();

    const accentBandGeo = makeLatheProfile([
        [L.rMidOuter - 0.01 * S, L.gasketH + 0.14 * S],
        [L.rMidOuter + 0.014 * S, L.gasketH + 0.14 * S],
        [L.rMidOuter + 0.014 * S, L.gasketH + 0.21 * S],
        [L.rMidOuter - 0.01 * S, L.gasketH + 0.21 * S],
        [L.rMidOuter - 0.01 * S, L.gasketH + 0.14 * S]
    ], ringSeg);
    animGroup.add(makeMesh('dec_lower_accent_band', accentBandGeo, matStripe));
    accentBandGeo.dispose();

    // Central Internal Truss & Energy Core (top-down detail + mandatory core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.gasketH + 0.19 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.10 * S],
        [L.rCore, -0.10 * S],
        [L.rCore + 0.03 * S, -0.04 * S],
        [L.rCore + 0.03 * S, 0.05 * S],
        [L.rCore * 0.78, 0.10 * S],
        [0, 0.10 * S]
    ], lodSeg(18, 10)));
    corePivot.add(markNamedPart(makeMesh('dec_pyro_bus_hub', coreHubGeo, matFrame)));
    coreHubGeo.dispose();

    const coreGlowRingGeo = new THREE.TorusGeometry(L.rCore * 0.62, 0.022 * S, 8, lodSeg(18, 12));
    coreGlowRingGeo.rotateX(Math.PI * 0.5);
    const coreGlowRing = makeMesh('dec_core_glow_ring', coreGlowRingGeo, matGlow, false);
    coreGlowRing.position.set(0, 0.102 * S, 0);
    corePivot.add(coreGlowRing);
    coreGlowRingGeo.dispose();

    const coreCapGeo = makeLatheProfile([[0, 0.08 * S], [0.08 * S, 0.08 * S], [0.06 * S, 0.13 * S], [0, 0.13 * S]], 12);
    corePivot.add(makeMesh('dec_core_cap', coreCapGeo, matChrome));
    coreCapGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const pIn = [Math.cos(ang) * (L.rCore * 0.92), L.gasketH + 0.18 * S, Math.sin(ang) * (L.rCore * 0.92)];
        const pOut = [Math.cos(ang) * (L.rInner + 0.03 * S), L.gasketH + 0.16 * S, Math.sin(ang) * (L.rInner + 0.03 * S)];
        makeStrutBetween(`dec_inner_truss_${i + 1}`, pIn, pOut, [0.042 * S, 0.048 * S], matFrame, { embed: 0.02 * S, parent: animGroup });
        const pOutTop = [Math.cos(ang) * (L.rInner + 0.03 * S), L.gasketH + 0.27 * S, Math.sin(ang) * (L.rInner + 0.03 * S)];
        makeStrutBetween(`dec_inner_brace_${i + 1}`, pIn, pOutTop, [0.024 * S, 0.028 * S], matChrome, { embed: 0.018 * S, parent: animGroup });
    }

    // Rotary Pyrotechnic Locking Ring (mandatory rotary_mechanism pivot, centered at [0,0,0], aoAxis: 'radial_y')
    const lockPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.lockY, 0], {
        role: 'rotary_lock_collar', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const lockOuterPts = makeCogPoints(16, L.rLockOuter, L.rLockOuter - 0.055 * S, 0.44);
    const lockHolePts = [];
    const holeSegs = lodSeg(24, 14);
    for (let i = 0; i < holeSegs; i++) {
        const a = (i / holeSegs) * Math.PI * 2;
        lockHolePts.push([Math.cos(a) * L.rLockInner, Math.sin(a) * L.rLockInner]);
    }
    const lockCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockOuterPts, L.lockH, 0.012 * S, {
        axis: 'y', bevelSegments: 1, holes: [lockHolePts]
    }));
    lockPivot.add(markNamedPart(makeMesh('dec_rotary_lock_gear', lockCogGeo, matLock)));
    lockCogGeo.dispose();

    const lockInnerCollarGeo = makeLatheProfile([
        [L.rLockInner - 0.03 * S, -L.lockH * 0.42],
        [L.rLockInner + 0.015 * S, -L.lockH * 0.42],
        [L.rLockInner + 0.015 * S, L.lockH * 0.42],
        [L.rLockInner - 0.03 * S, L.lockH * 0.42],
        [L.rLockInner - 0.03 * S, -L.lockH * 0.42]
    ], ringSeg);
    lockPivot.add(makeMesh('dec_lock_inner_sleeve', lockInnerCollarGeo, matFrame));
    lockInnerCollarGeo.dispose();

    // Upper Separation Stage Ring (prismatic_slide along +Y; preview lift sunk into makeOffsetGroup)
    const upperStagePivot = markNamedPart(mountPivotAtLocal('upper_stage_pivot', animGroup, [0, L.upperBaseY, 0], {
        role: 'stage_separation_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.maxLift] }, defaultOpenRatio: decoupleState
    }));
    const upperStageOffset = makeOffsetGroup(upperStagePivot, 'upper_stage_offset', { rot: [0, 0, 0], pos: [0, L.decoupleLift, 0] });

    const upperRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner + 0.015 * S, 0],
        [L.rMidOuter - 0.01 * S, 0],
        [L.rMidOuter - 0.01 * S, L.upperH * 0.56],
        [L.rOuter - 0.015 * S, L.upperH * 0.72],
        [L.rOuter - 0.015 * S, L.upperH],
        [L.rInner + 0.015 * S, L.upperH],
        [L.rInner + 0.015 * S, 0]
    ], ringSeg));
    const upperRing = markNamedPart(makeMesh('dec_upper_separation_ring', upperRingGeo, matHull));
    upperStageOffset.add(upperRing);
    upperRingGeo.dispose();

    const topSealGeo = makeLatheProfile([
        [L.rInner + 0.06 * S, L.upperH - 0.004 * S],
        [L.rOuter - 0.05 * S, L.upperH - 0.004 * S],
        [L.rOuter - 0.05 * S, L.upperH + 0.032 * S],
        [L.rInner + 0.06 * S, L.upperH + 0.032 * S],
        [L.rInner + 0.06 * S, L.upperH - 0.004 * S]
    ], ringSeg);
    upperStageOffset.add(makeMesh('dec_upper_docking_seal', topSealGeo, matFrame));
    topSealGeo.dispose();

    // Radial Pyrotechnic Clamps, Pneumatic Pushers & Top Bolts (driven by clampCount)
    const clampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.24 * S, 0.17 * S, 0.022 * S, 2, 2.45));
    const clampCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.15 * S, 0.018 * S, 2, 2.45));
    const pyroCanGeo = makeLatheProfile([[0, -0.055 * S], [0.036 * S, -0.055 * S], [0.042 * S, 0.045 * S], [0.024 * S, 0.062 * S], [0, 0.062 * S]], 10);
    const pistonBarrelGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.16 * S], [0.028 * S, 0.175 * S], [0, 0.175 * S]], 10);
    const pistonRodH = 0.16 * S + L.decoupleLift;
    const pistonRodGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, pistonRodH], [0, pistonRodH]], 10);
    const topBoltGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.008 * S, 1, 2.6);
    const ledGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);

    for (let i = 0; i < L.clampCount; i++) {
        const ang = (i / L.clampCount) * Math.PI * 2 + Math.PI / L.clampCount;
        const rClamp = L.rMidOuter + 0.045 * S;
        const cx = Math.cos(ang) * rClamp;
        const cz = Math.sin(ang) * rClamp;
        const rotY = -ang + Math.PI * 0.5;

        const baseClamp = makeMesh(`dec_clamp_base_${i + 1}`, clampBaseGeo, matFrame);
        baseClamp.position.set(cx, L.gasketH + 0.18 * S, cz);
        baseClamp.rotation.y = rotY;
        animGroup.add(baseClamp);

        const barrel = makeMesh(`dec_pusher_barrel_${i + 1}`, pistonBarrelGeo, matFrame);
        barrel.position.set(cx, L.gasketH + 0.27 * S, cz);
        animGroup.add(barrel);

        const rod = makeMesh(`dec_pusher_rod_${i + 1}`, pistonRodGeo, matChrome);
        rod.position.set(cx, L.gasketH + 0.36 * S, cz);
        animGroup.add(rod);

        const canX = Math.cos(ang) * (rClamp + 0.088 * S);
        const canZ = Math.sin(ang) * (rClamp + 0.088 * S);
        const pyroCan = makeMesh(`dec_pyro_charge_${i + 1}`, pyroCanGeo, matStripe);
        pyroCan.position.set(canX, L.gasketH + 0.18 * S, canZ);
        animGroup.add(pyroCan);

        const led = makeMesh(`dec_clamp_led_${i + 1}`, ledGeo, matGlow, false);
        led.position.set(canX, L.gasketH + 0.245 * S, canZ);
        animGroup.add(led);

        const catchLug = makeMesh(`dec_clamp_catch_${i + 1}`, clampCatchGeo, matFrame);
        catchLug.position.set(cx, L.upperH * 0.42, cz);
        catchLug.rotation.y = rotY;
        upperStageOffset.add(catchLug);

        const topBolt = makeMesh(`dec_top_flange_bolt_${i + 1}`, topBoltGeo, matChrome);
        topBolt.position.set(Math.cos(ang) * (L.rMidOuter - 0.06 * S), L.upperH + 0.036 * S, Math.sin(ang) * (L.rMidOuter - 0.06 * S));
        upperStageOffset.add(topBolt);
    }
    clampBaseGeo.dispose();
    clampCatchGeo.dispose();
    pyroCanGeo.dispose();
    pistonBarrelGeo.dispose();
    pistonRodGeo.dispose();
    topBoltGeo.dispose();
    ledGeo.dispose();

    // Front (+Z) & Rear (-Z) Fairing Stencil Plates + Rear Igniter Manifold (back_34 detail)
    const frontPlate = markNamedPart(makeMesh('dec_front_stencil_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.18 * S, 0.08 * S, 0.016 * S, 2, 2.5)), matFrame));
    frontPlate.position.set(0, L.gasketH + 0.19 * S, L.rMidOuter + 0.025 * S);
    animGroup.add(frontPlate);
    mountSurfaceDecal('dec_front_hazard_decal', frontPlate, matHazard, [0.40 * S, 0.125 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    const rearManifold = markNamedPart(makeMesh('dec_rear_igniter_manifold', makeRecessedPanel(0.48 * S, 0.24 * S, 0.14 * S, 0.038 * S, 0.045 * S, 0.014 * S, { upAxis: '-z' }), matFrame));
    rearManifold.position.set(0, L.gasketH + 0.20 * S, -(L.rMidOuter + 0.045 * S));
    animGroup.add(rearManifold);
    mountSurfaceDecal('dec_rear_hazard_decal', rearManifold, matHazard, [0.36 * S, 0.11 * S], { face: '-z', insideRecess: true, recessDepth: 0.042 * S, surfaceOffset: 0.005 * S, parent: animGroup });

    for (const sgn of [-1, 1]) {
        const hosePts = [
            [sgn * 0.20 * S, L.gasketH + 0.24 * S, -(L.rMidOuter + 0.05 * S)],
            [sgn * 0.34 * S, L.gasketH + 0.26 * S, -(L.rMidOuter + 0.09 * S)],
            [sgn * 0.42 * S, L.gasketH + 0.17 * S, -(L.rMidOuter - 0.04 * S)]
        ];
        const hoseGeo = makeTaperedTube(hosePts, [0.022 * S, 0.020 * S, 0.022 * S], 12, 8);
        animGroup.add(makeMesh(`dec_rear_jumper_hose_${sgn > 0 ? 'l' : 'r'}`, hoseGeo, matRubber));
        hoseGeo.dispose();
    }

    // Twin Cryogenic Pipe Flanges (port_a on -X, port_b on +X for rotary_mechanism socket contract)
    const flangeGeo = makeLatheProfile([
        [0.08 * S, 0],
        [L.rFlange, 0],
        [L.rFlange, 0.036 * S],
        [0.105 * S, 0.036 * S],
        [0.105 * S, 0.18 * S],
        [0.08 * S, 0.18 * S],
        [0.08 * S, 0]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`dec_cryo_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rMidOuter + 0.14 * S), L.portY, 0);
        animGroup.add(portMesh);
        const portCollar = makeMesh(`dec_cryo_collar_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.115 * S, 0.016 * S, 8, 14), matChrome);
        portCollar.rotation.y = Math.PI * 0.5;
        portCollar.position.set(sgn * (L.rMidOuter + 0.11 * S), L.portY, 0);
        animGroup.add(portCollar);
    }
    flangeGeo.dispose();

    // Macro Asymmetric Umbilical Quick-Disconnect Module (strictly outside 360-deg lock-ring sweep)
    if (hasUmbilicalModule) {
        const umbX = L.rOuter + L.umbW * 0.36;
        const umbZ = 0.36 * S;
        const umbY = L.gasketH + L.umbH * 0.5 + 0.02 * S;

        const umbBox = markNamedPart(makeMesh('dec_umbilical_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.umbW, L.umbH, L.umbD, 0.028 * S, 2, 2.45)), matHull));
        umbBox.position.set(umbX, umbY, umbZ);
        animGroup.add(umbBox);

        makeStrutBetween('dec_umbilical_bridge_bot', [L.rMidOuter - 0.04 * S, L.gasketH + 0.11 * S, umbZ], [umbX - L.umbW * 0.35, L.gasketH + 0.11 * S, umbZ], 0.048 * S, matFrame, { embed: 0.025 * S, parent: animGroup });
        makeStrutBetween('dec_umbilical_bridge_top', [L.rMidOuter - 0.04 * S, L.gasketH + 0.30 * S, umbZ], [umbX - L.umbW * 0.35, L.gasketH + 0.30 * S, umbZ], 0.042 * S, matFrame, { embed: 0.025 * S, parent: animGroup });

        const gaugeDialGeo = makeLatheProfile([[0, 0], [0.098 * S, 0], [0.098 * S, 0.032 * S], [0.088 * S, 0.038 * S], [0, 0.038 * S]], 16);
        gaugeDialGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = makeMesh('dec_gauge_housing', gaugeDialGeo, matFrame);
        gaugeHousing.position.set(umbX, umbY + 0.05 * S, umbZ + L.umbD * 0.5 - 0.008 * S);
        animGroup.add(gaugeHousing);
        gaugeDialGeo.dispose();

        mountSurfaceDecal('dec_pressure_gauge', gaugeHousing, matGauge, [0.155 * S, 0.155 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const gaugeBezel = makeMesh('dec_gauge_bezel', new THREE.TorusGeometry(0.088 * S, 0.012 * S, 8, 16), matChrome);
        gaugeBezel.position.set(umbX, umbY + 0.05 * S, umbZ + L.umbD * 0.5 + 0.030 * S);
        animGroup.add(gaugeBezel);

        const beaconBase = makeMesh('dec_umbilical_beacon_base', makeLatheProfile([[0.068 * S, 0], [0.068 * S, 0.038 * S], [0.050 * S, 0.056 * S], [0, 0.056 * S]], 10), matFrame);
        beaconBase.position.set(umbX + 0.06 * S, umbY + L.umbH * 0.5 - 0.008 * S, umbZ);
        const beaconLens = makeMesh('dec_umbilical_status_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false);
        beaconLens.position.set(umbX + 0.06 * S, umbY + L.umbH * 0.5 + 0.055 * S, umbZ);
        animGroup.add(beaconBase, beaconLens);

        const antMast = makeStrutBetween('dec_telemetry_antenna', [umbX - 0.07 * S, umbY + L.umbH * 0.5 - 0.02 * S, umbZ - 0.05 * S], [umbX - 0.07 * S, umbY + L.umbH * 0.5 + 0.34 * S, umbZ - 0.05 * S], [0.016 * S, 0.008 * S], matChrome, { embed: 0.02 * S, parent: animGroup });
        const antTip = makeMesh('dec_antenna_tip', new THREE.SphereGeometry(0.020 * S, 8, 6), matGlow, false);
        antTip.position.set(umbX - 0.07 * S, umbY + L.umbH * 0.5 + 0.345 * S, umbZ - 0.05 * S);
        animGroup.add(antMast, antTip);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rMidOuter + 0.14 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rMidOuter + 0.14 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', upperStageOffset, [0, L.upperH + 0.032 * S, 0], [0, 0, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider([gasketMesh, lowerRing, frontPlate, rearManifold], { name: 'col_decoupler_lower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(upperStageOffset, { name: 'col_decoupler_upper', type: 'box', parentNode: upperStageOffset, layer: 'mechanism' });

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