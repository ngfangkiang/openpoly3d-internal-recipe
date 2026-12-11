// Asset: rocket_decoupler_ring | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Blueprint: Stepped interstage ring + rotary Marmon clamp & inner spline gear + umbilical manifold + optional ullage pods & heat baffle
export const meta = {
    id: 'rocket_decoupler_ring',
    name: 'Rocket Decoupler Ring',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'stage_separator'],
    sceneTags: ['rocket', 'decoupler', 'interstage', 'space', 'aerospace', 'machinery', 'ring'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'agency_hazard', 'deep_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clampCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasUllageBoosters: { type: 'boolean', group: 'structure', default: true },
        hasHeatBaffle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Standard', values: { colorway: 'orbital_white', accentColor: '', clampCount: 6, hasUllageBoosters: true, hasHeatBaffle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Latch Adapter', values: { colorway: 'deep_titanium', accentColor: '', clampCount: 4, hasUllageBoosters: false, hasHeatBaffle: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Latch Interstage', values: { colorway: 'agency_hazard', accentColor: '', clampCount: 8, hasUllageBoosters: true, hasHeatBaffle: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Armed Launch Ring', values: { colorway: 'orbital_white', accentColor: '#00E5FF', clampCount: 6, hasUllageBoosters: true, hasHeatBaffle: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hot-Stage Baffle Ring', values: { colorway: 'agency_hazard', accentColor: '#FF9E2C', clampCount: 8, hasUllageBoosters: false, hasHeatBaffle: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_docking_collar', 'cryogenic_fuel_manifold', 'rocket_gimbal_thruster', 'satellite_solar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'agency_hazard', 'deep_titanium'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clampCount = clampInt(options.clampCount, 4, 8, 6);
    const hasUllageBoosters = options.hasUllageBoosters !== undefined ? Boolean(options.hasUllageBoosters) : true;
    const hasHeatBaffle = options.hasHeatBaffle !== undefined ? Boolean(options.hasHeatBaffle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clampCount, hasUllageBoosters, hasHeatBaffle, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#E4EAF0', trim: '#3A414A', clamp: '#C8D2DC', accent: '#E05A2B', rubber: '#262A32', glow: '#00E5FF' },
        agency_hazard: { hull: '#D8DEE6', trim: '#2E343E', clamp: '#D4A24C', accent: '#F29F24', rubber: '#23272F', glow: '#FF9E2C' },
        deep_titanium: { hull: '#5A6472', trim: '#282E38', clamp: '#B8C4D0', accent: '#2F6FD6', rubber: '#1F232A', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBaseFlange: 0.90 * S,
        rOuterHull: 0.82 * S,
        rInnerBore: 0.62 * S,
        rGasketOuter: 0.805 * S,
        rGasketInner: 0.635 * S,
        rUpperFlange: 0.86 * S,
        rClampOuter: 0.885 * S,
        rClampInner: 0.79 * S,
        rGearOuter: 0.64 * S,
        rGearHole: 0.50 * S,
        rBaffleTop: 0.44 * S,
        rUllageMount: 0.86 * S,
        lowerH: 0.34 * S,
        gasketH: 0.055 * S,
        clampY: 0.368 * S,
        upperBotY: 0.395 * S,
        totalH: 0.68 * S,
        gearY: 0.31 * S,
        umbilicalR: 0.96 * S,
        umbilicalY: 0.19 * S,
        gaugeR: 0.085 * S
    });

    const matHull = makeMat('mat_decoupler_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matDarkTrim = makeMat('mat_decoupler_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.42, hdrMetalness: 0.72,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matClamp = makeMat('mat_decoupler_clamp', 'metal_hardware', {
        color: pal.clamp, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matInnerGear = makeMat('mat_decoupler_gear', 'metal_hardware', {
        color: pal.clamp, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matAccent = makeMat('mat_decoupler_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.36, metalness: 0.18, hdrMetalness: 0.32,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_decoupler_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_decoupler_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matTelemetry = makeCanvasDecal('mat_decoupler_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(18, 18, w - 36, 42);
        ctx2d.fillStyle = '#141922';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('STAGE SEP // PYRO', w * 0.5, 48, w - 52);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('ARMED  OK', w * 0.5, 110, w - 52);
        ctx2d.strokeStyle = '#6B7A8C';
        ctx2d.lineWidth = 4;
        for (let i = 0; i < 4; i++) {
            const bx = 34 + i * 52;
            ctx2d.fillStyle = i < 3 ? glowHex : '#2D3644';
            ctx2d.fillRect(bx, 136, 36, 36);
            ctx2d.strokeRect(bx, 136, 36, 36);
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('RING-16C  M-CLAMP', w * 0.5, 212, w - 48);
    }, {
        width: 256, height: 256,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_decoupler_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E05A2B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.15, Math.PI * 0.35);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_decoupler_hull) matByName.mat_decoupler_hull.color.set(p.hull);
        if (matByName.mat_decoupler_trim) matByName.mat_decoupler_trim.color.set(p.trim);
        if (matByName.mat_decoupler_clamp) matByName.mat_decoupler_clamp.color.set(p.clamp);
        if (matByName.mat_decoupler_gear) matByName.mat_decoupler_gear.color.set(p.clamp);
        if (matByName.mat_decoupler_accent) matByName.mat_decoupler_accent.color.set(p.accent);
        if (matByName.mat_decoupler_rubber) matByName.mat_decoupler_rubber.color.set(p.rubber);
        if (matByName.mat_decoupler_beacon) {
            matByName.mat_decoupler_beacon.color.set(g);
            setDayEmissive(matByName.mat_decoupler_beacon, g, 0.30);
            setNightEmissive(matByName.mat_decoupler_beacon, g, 1.55);
        }
        if (matByName.mat_decoupler_telemetry) {
            setDayEmissive(matByName.mat_decoupler_telemetry, g, 0.22);
            setNightEmissive(matByName.mat_decoupler_telemetry, g, 1.15);
        }
        if (matByName.mat_decoupler_gauge) {
            setDayEmissive(matByName.mat_decoupler_gauge, g, 0.20);
            setNightEmissive(matByName.mat_decoupler_gauge, g, 1.10);
        }
    });

    const ringSegs = lodSeg(32, 18);

    // 1. Primary Lower Interstage Ring (watertight hollow lathe profile)
    const lowerProfile = [
        [L.rInnerBore, 0],
        [L.rBaseFlange, 0],
        [L.rBaseFlange, 0.065 * S],
        [L.rOuterHull, 0.095 * S],
        [L.rOuterHull, L.lowerH],
        [L.rInnerBore, L.lowerH],
        [L.rInnerBore, 0]
    ];
    const lowerRing = markNamedPart(makeMesh('decoupler_lower_ring', makeLatheProfile(lowerProfile, ringSegs), matHull));
    animGroup.add(lowerRing);

    // 2. Elastomer Vibration-Isolation Gasket Ring (inset radially for zero Z-fighting)
    const gasketProfile = [
        [L.rGasketInner, L.lowerH - 0.008 * S],
        [L.rGasketOuter, L.lowerH - 0.008 * S],
        [L.rGasketOuter, L.upperBotY + 0.008 * S],
        [L.rGasketInner, L.upperBotY + 0.008 * S],
        [L.rGasketInner, L.lowerH - 0.008 * S]
    ];
    const gasketRing = markNamedPart(makeMesh('decoupler_rubber_gasket', makeLatheProfile(gasketProfile, ringSegs), matRubber));
    animGroup.add(gasketRing);

    // 3. Upper Stage Mounting Collar & Stepped Lip
    const upperProfile = [
        [L.rInnerBore + 0.015 * S, L.upperBotY],
        [L.rOuterHull - 0.01 * S, L.upperBotY],
        [L.rOuterHull - 0.01 * S, L.totalH - 0.085 * S],
        [L.rUpperFlange, L.totalH - 0.065 * S],
        [L.rUpperFlange, L.totalH],
        [L.rInnerBore + 0.025 * S, L.totalH],
        [L.rInnerBore + 0.015 * S, L.totalH - 0.06 * S],
        [L.rInnerBore + 0.015 * S, L.upperBotY]
    ];
    const upperRing = markNamedPart(makeMesh('decoupler_upper_collar', makeLatheProfile(upperProfile, ringSegs), matHull));
    animGroup.add(upperRing);

    // 4. Inner Structural Liner Band (dark metallic contrast inside bore)
    const innerLinerProfile = [
        [L.rInnerBore - 0.018 * S, 0.04 * S],
        [L.rInnerBore + 0.012 * S, 0.04 * S],
        [L.rInnerBore + 0.012 * S, L.totalH - 0.06 * S],
        [L.rInnerBore - 0.018 * S, L.totalH - 0.06 * S],
        [L.rInnerBore - 0.018 * S, 0.04 * S]
    ];
    const innerLiner = makeMesh('decoupler_inner_liner', makeLatheProfile(innerLinerProfile, ringSegs), matDarkTrim);
    animGroup.add(innerLiner);

    // 5. External Vertical Stiffener Ribs around Lower & Upper Collars
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.22 * S, 0.085 * S, 0.012 * S, 1, 2.5));
    const upperRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.16 * S, 0.075 * S, 0.010 * S, 1, 2.5));
    for (let i = 0; i < clampCount; i++) {
        const ang = (i / clampCount) * Math.PI * 2 + Math.PI / clampCount;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const lowRib = makeMesh(`decoupler_lower_rib_${i + 1}`, ribGeo, matDarkTrim);
        lowRib.position.set(s * (L.rOuterHull + 0.015 * S), 0.19 * S, c * (L.rOuterHull + 0.015 * S));
        lowRib.rotation.y = ang;
        animGroup.add(lowRib);

        const upRib = makeMesh(`decoupler_upper_rib_${i + 1}`, upperRibGeo, matDarkTrim);
        upRib.position.set(s * (L.rOuterHull + 0.004 * S), L.upperBotY + 0.145 * S, c * (L.rOuterHull + 0.004 * S));
        upRib.rotation.y = ang;
        animGroup.add(upRib);
    }
    ribGeo.dispose();
    upperRibGeo.dispose();

    // 6. Chunky Top & Bottom Flange Hex Bolts (strong top-down & 3/4 silhouette read)
    const boltGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.022 * S], [0.020 * S, 0.030 * S], [0, 0.030 * S]
    ], 6);
    const boltCount = 8;
    for (let b = 0; b < boltCount; b++) {
        const ang = (b / boltCount) * Math.PI * 2 + Math.PI / boltCount;
        const s = Math.sin(ang);
        const c = Math.cos(ang);
        const topBolt = makeMesh(`decoupler_top_bolt_${b + 1}`, boltGeo, matClamp);
        topBolt.position.set(s * (L.rUpperFlange - 0.048 * S), L.totalH - 0.006 * S, c * (L.rUpperFlange - 0.048 * S));
        animGroup.add(topBolt);

        const botBolt = makeMesh(`decoupler_base_bolt_${b + 1}`, boltGeo, matClamp);
        botBolt.position.set(s * (L.rBaseFlange - 0.045 * S), 0.058 * S, c * (L.rBaseFlange - 0.045 * S));
        animGroup.add(botBolt);
    }
    boltGeo.dispose();

    // 7. Rotary Outer Marmon-Clamp Locking Ring (ring_outer_pivot, radial_y AO)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.clampY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const clampProfile = [
        [L.rClampInner, -0.042 * S],
        [L.rClampOuter - 0.015 * S, -0.042 * S],
        [L.rClampOuter, -0.022 * S],
        [L.rClampOuter, 0.022 * S],
        [L.rClampOuter - 0.015 * S, 0.042 * S],
        [L.rClampInner, 0.042 * S],
        [L.rClampInner, -0.042 * S]
    ];
    const marmonBand = markNamedPart(makeMesh('decoupler_marmon_clamp_ring', makeLatheProfile(clampProfile, ringSegs), matClamp));
    ringOuterPivot.add(marmonBand);

    const latchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.095 * S, 0.016 * S, 2, 2.5));
    const latchClipGeo = makeRoundedBox(0.08 * S, 0.055 * S, 0.045 * S, 0.010 * S, 1, 2.5);
    const ledGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (let i = 0; i < clampCount; i++) {
        const ang = (i / clampCount) * Math.PI * 2;
        const s = Math.sin(ang);
        const c = Math.cos(ang);
        const latch = makeMesh(`decoupler_pyro_latch_${i + 1}`, latchBodyGeo, matClamp);
        latch.position.set(s * (L.rClampOuter + 0.012 * S), 0, c * (L.rClampOuter + 0.012 * S));
        latch.rotation.y = ang;
        ringOuterPivot.add(latch);

        const clip = makeMesh(`decoupler_latch_guard_${i + 1}`, latchClipGeo, matAccent);
        clip.position.set(s * (L.rClampOuter + 0.052 * S), 0, c * (L.rClampOuter + 0.052 * S));
        clip.rotation.y = ang;
        ringOuterPivot.add(clip);

        const led = makeMesh(`decoupler_pyro_led_${i + 1}`, ledGeo, matGlow, false);
        led.position.set(s * (L.rClampOuter + 0.068 * S), 0.036 * S, c * (L.rClampOuter + 0.068 * S));
        ringOuterPivot.add(led);
    }
    latchBodyGeo.dispose();
    latchClipGeo.dispose();
    ledGeo.dispose();

    // 8. Counter-Rotating Inner Spline Coupling Gear (ring_inner_pivot, radial_y AO)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.gearY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const holeSegs = lodSeg(24, 14);
    const gearHolePts = [];
    for (let h = 0; h < holeSegs; h++) {
        const a = (h / holeSegs) * Math.PI * 2;
        gearHolePts.push([Math.cos(a) * L.rGearHole, Math.sin(a) * L.rGearHole]);
    }
    const innerGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rGearOuter, L.rGearOuter * 0.90, 0.45),
        0.075 * S, 0.010 * S, { axis: 'y', bevelSegments: 1, holes: [gearHolePts] }
    ));
    const innerGear = markNamedPart(makeMesh('decoupler_inner_spline_gear', innerGearGeo, matInnerGear));
    ringInnerPivot.add(innerGear);
    innerGearGeo.dispose();

    // 9. Hero Asymmetry #1: Front-Right (+Z/+X) Umbilical Telemetry Box & Cryo Manifold (clear of rotary clamp)
    const umbAng = 0.28;
    const umbSin = Math.sin(umbAng);
    const umbCos = Math.cos(umbAng);
    const umbBox = markNamedPart(makeMesh(
        'decoupler_umbilical_box',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.32 * S, 0.24 * S, 0.16 * S, 0.028 * S, 0.018 * S, 0.012 * S, { face: '+z' })),
        matDarkTrim
    ));
    umbBox.position.set(umbSin * L.umbilicalR, L.umbilicalY, umbCos * L.umbilicalR);
    umbBox.rotation.y = umbAng;
    animGroup.add(umbBox);

    mountSurfaceDecal('decoupler_telemetry_decal', umbBox, matTelemetry, [0.22 * S, 0.15 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.005 * S, parent: umbBox
    });

    // Bridge umbilical box solidly to lower ring
    makeStrutBetween(
        'decoupler_umbilical_bridge',
        [umbSin * (L.rOuterHull - 0.03 * S), L.umbilicalY, umbCos * (L.rOuterHull - 0.03 * S)],
        [umbSin * (L.umbilicalR - 0.04 * S), L.umbilicalY, umbCos * (L.umbilicalR - 0.04 * S)],
        0.075 * S, matDarkTrim, { radialSeg: 8, parent: animGroup }
    );

    // Cryo-Disconnect Dual Pipe Ports (port_a & port_b) on Front-Left (-X/+Z) lower skirt
    const cryoAng = -0.46;
    const cryoSin = Math.sin(cryoAng);
    const cryoCos = Math.cos(cryoAng);
    const manifoldPos = [cryoSin * (L.rOuterHull + 0.09 * S), L.umbilicalY, cryoCos * (L.rOuterHull + 0.09 * S)];
    const cryoManifold = markNamedPart(makeMesh(
        'decoupler_cryo_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, 0.16 * S, 0.022 * S, 2, 2.5)),
        matDarkTrim
    ));
    cryoManifold.position.set(manifoldPos[0], manifoldPos[1], manifoldPos[2]);
    cryoManifold.rotation.y = cryoAng;
    animGroup.add(cryoManifold);

    const pipeFlangeGeo = makeLatheProfile([
        [0.035 * S, 0], [0.068 * S, 0], [0.068 * S, 0.028 * S],
        [0.052 * S, 0.028 * S], [0.052 * S, 0.11 * S], [0.035 * S, 0.11 * S], [0.035 * S, 0]
    ], 12);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`decoupler_pipe_port_${sgn < 0 ? 'a' : 'b'}`, pipeFlangeGeo, matClamp);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * 0.10 * S, 0, 0);
        cryoManifold.add(portMesh);
    }
    pipeFlangeGeo.dispose();

    // Circular Pressure Gauge Dial on Cryo Manifold front (+Z face)
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.gaugeR, 0], [L.gaugeR, 0.042 * S], [0, 0.042 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('decoupler_gauge_housing', gaugeBodyGeo, matClamp);
    gaugeHousing.position.set(0, 0, 0.072 * S);
    cryoManifold.add(gaugeHousing);
    gaugeBodyGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.gaugeR * 0.94, 0.011 * S, 8, 16);
    const gaugeRim = makeMesh('decoupler_gauge_rim', gaugeRimGeo, matAccent);
    gaugeRim.position.set(0, 0, 0.114 * S);
    cryoManifold.add(gaugeRim);
    gaugeRimGeo.dispose();

    mountSurfaceDecal('decoupler_gauge_dial', gaugeHousing, matGauge, [L.gaugeR * 1.72, L.gaugeR * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: cryoManifold
    });

    // 10. Hero Asymmetry #2: Safety Interlock Status Beacon Mast on Upper Collar (-X/+Z)
    const mastAng = -0.82;
    const mastSin = Math.sin(mastAng);
    const mastCos = Math.cos(mastAng);
    const mastR = L.rUpperFlange - 0.035 * S;
    const beaconBase = makeMesh('decoupler_beacon_base', makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.045 * S], [0.042 * S, 0.07 * S], [0, 0.07 * S]
    ], 10), matDarkTrim);
    beaconBase.position.set(mastSin * mastR, L.totalH - 0.008 * S, mastCos * mastR);
    animGroup.add(beaconBase);

    const statusBeacon = markNamedPart(makeMesh('decoupler_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false));
    statusBeacon.position.set(mastSin * mastR, L.totalH + 0.082 * S, mastCos * mastR);
    animGroup.add(statusBeacon);

    // 11. Back-3/4 Detail: Rear Pyrotechnic Bus Junction & Twin Armored Conduits (-Z)
    const rearBox = markNamedPart(makeMesh(
        'decoupler_rear_junction',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.20 * S, 0.12 * S, 0.020 * S, 2, 2.5)),
        matDarkTrim
    ));
    rearBox.position.set(0, L.umbilicalY, -(L.rOuterHull + 0.045 * S));
    animGroup.add(rearBox);

    for (const sgn of [-1, 1]) {
        const cAng = Math.PI + sgn * 0.32;
        makeStrutBetween(
            `decoupler_rear_conduit_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.12 * S, L.umbilicalY, -(L.rOuterHull + 0.05 * S)],
            [Math.sin(cAng) * (L.rOuterHull + 0.02 * S), L.umbilicalY - 0.04 * S, Math.cos(cAng) * (L.rOuterHull + 0.02 * S)],
            0.024 * S, matRubber, { radialSeg: 8, parent: animGroup }
        );
    }

    // 12. Structure Knob #1: Canted Solid-Fuel Separation Ullage Boosters
    if (hasUllageBoosters) {
        const podGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.058 * S, 0.03 * S],
            [0.058 * S, 0.18 * S], [0.036 * S, 0.23 * S], [0, 0.24 * S]
        ], 12);
        const nozzleGeo = makeLatheProfile([
            [0.024 * S, 0], [0.052 * S, 0], [0.036 * S, 0.065 * S], [0.024 * S, 0.065 * S], [0.024 * S, 0]
        ], 12);
        const bracketGeo = makeRoundedBox(0.085 * S, 0.075 * S, 0.11 * S, 0.012 * S, 1, 2.5);
        const boosterAngles = [Math.PI * 0.34, Math.PI * 0.72, -Math.PI * 0.72, -Math.PI * 0.34];
        for (let u = 0; u < boosterAngles.length; u++) {
            const ang = boosterAngles[u];
            const s = Math.sin(ang);
            const c = Math.cos(ang);
            const podHost = K.makeGroup(`decoupler_ullage_host_${u + 1}`);
            podHost.position.set(s * L.rUllageMount, 0.17 * S, c * L.rUllageMount);
            podHost.rotation.y = ang;
            animGroup.add(podHost);

            const bracket = makeMesh(`decoupler_ullage_bracket_${u + 1}`, bracketGeo, matDarkTrim);
            bracket.position.set(0, 0, -0.025 * S);
            podHost.add(bracket);

            const pod = markNamedPart(makeMesh(`decoupler_ullage_pod_${u + 1}`, podGeo, matAccent));
            pod.position.set(0, -0.06 * S, 0.045 * S);
            pod.rotation.x = 0.26;
            podHost.add(pod);

            const nozzle = makeMesh(`decoupler_ullage_nozzle_${u + 1}`, nozzleGeo, matDarkTrim);
            nozzle.position.set(0, -0.065 * S, 0);
            pod.add(nozzle);
        }
        podGeo.dispose();
        nozzleGeo.dispose();
        bracketGeo.dispose();
    }

    // 13. Structure Knob #2: Hot-Stage Inner Thermal Blast-Deflector Baffle
    if (hasHeatBaffle) {
        const baffleProfile = [
            [L.rBaffleTop, 0.24 * S],
            [L.rInnerBore + 0.012 * S, 0.08 * S],
            [L.rInnerBore + 0.012 * S, 0.13 * S],
            [L.rBaffleTop + 0.03 * S, 0.275 * S],
            [L.rBaffleTop, 0.24 * S]
        ];
        const baffleCone = markNamedPart(makeMesh('decoupler_heat_baffle_cone', makeLatheProfile(baffleProfile, ringSegs), matDarkTrim));
        animGroup.add(baffleCone);

        const vaneGeo = makeRoundedBox(0.028 * S, 0.15 * S, 0.18 * S, 0.006 * S, 1, 2.5);
        for (let v = 0; v < 6; v++) {
            const ang = (v / 6) * Math.PI * 2;
            const s = Math.sin(ang);
            const c = Math.cos(ang);
            const vane = makeMesh(`decoupler_baffle_vane_${v + 1}`, vaneGeo, matClamp);
            vane.position.set(s * (L.rBaffleTop + 0.085 * S), 0.19 * S, c * (L.rBaffleTop + 0.085 * S));
            vane.rotation.y = ang;
            animGroup.add(vane);
        }
        vaneGeo.dispose();
    }

    // 14. Standard Hardware Sockets & Analytical Physics Collider
    addSocket('port_a', cryoManifold, [-0.21 * S, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', cryoManifold, [0.21 * S, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_decoupler_ring', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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