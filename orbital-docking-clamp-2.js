// Asset: orbital_docking_clamp | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Concentric dual-ring orbital docking interface with articulated hydraulic clamp jaws and optional umbilical gantry.

export const meta = {
    id: 'orbital_docking_clamp',
    name: 'Orbital Docking Clamp',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'docking_interface'],
    sceneTags: ['orbital', 'docking', 'clamp', 'space_station', 'airlock', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_hazard', 'deep_space_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clampCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        clampSpread: { type: 'number', group: 'proportion', default: 0.2, min: 0.0, max: 1.0, step: 0.1 },
        hasUmbilicalGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Standard',
            values: { colorway: 'orbital_white', accentColor: '', clampCount: 4, clampSpread: 0.2, hasUmbilicalGantry: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 3-Jaw Lock',
            values: { colorway: 'deep_space_titanium', accentColor: '', clampCount: 3, clampSpread: 0.0, hasUmbilicalGantry: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Jaw Hazard Bay',
            values: { colorway: 'industrial_hazard', accentColor: '', clampCount: 6, clampSpread: 0.4, hasUmbilicalGantry: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Beacon',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', clampCount: 4, clampSpread: 0.5, hasUmbilicalGantry: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open 5-Jaw Capture Ring',
            values: { colorway: 'industrial_hazard', accentColor: '#FF9E2C', clampCount: 5, clampSpread: 0.8, hasUmbilicalGantry: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_solar_array_mast', 'cryo_fuel_umbilical_manifold', 'airlock_bulkhead_hatch', 'station_rcs_thruster_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_hazard', 'deep_space_titanium'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clampCount = clampInt(options.clampCount, 3, 6, 4);
    const clampSpread = clamp(options.clampSpread, 0.0, 1.0, 0.2);
    const hasUmbilicalGantry = options.hasUmbilicalGantry !== undefined ? Boolean(options.hasUmbilicalGantry) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clampCount, clampSpread, hasUmbilicalGantry, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: {
            hull: '#DCE4EC', frame: '#3A414A', lockRing: '#D4A24C', innerRing: '#B8C4D0',
            base: '#252A32', rubber: '#22262E', glow: '#00E5FF'
        },
        industrial_hazard: {
            hull: '#D99B26', frame: '#343A42', lockRing: '#B8C4D0', innerRing: '#D4A24C',
            base: '#20242B', rubber: '#1F2329', glow: '#FF9E2C'
        },
        deep_space_titanium: {
            hull: '#586372', frame: '#2E343D', lockRing: '#B8C4D0', innerRing: '#9AA8B8',
            base: '#1E2228', rubber: '#1B1E24', glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        clampCount,
        clampSpread,
        hasUmbilicalGantry,
        baseW: 1.56 * S,
        baseH: 0.18 * S,
        baseD: 1.56 * S,
        rBulkhead: 0.56 * S,
        rUpperCollar: 0.55 * S,
        rLockGear: 0.65 * S,
        rInnerRing: 0.44 * S,
        rHatch: 0.34 * S,
        rJawMount: 0.55 * S,
        rGauge: 0.105 * S,
        portY: 0.31 * S,
        ringY: 0.43 * S,
        upperCollarY: 0.56 * S,
        jawHingeY: 0.69 * S,
        innerRingY: 0.75 * S,
        hatchTopY: 0.80 * S,
        jawLen: 0.42 * S,
        spreadRad: clampSpread * 0.62
    });

    const matBase = makeMat('mat_dock_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matRubber = makeMat('mat_dock_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matHull = makeMat('mat_dock_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.44,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_dock_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matLockRing = makeMat('mat_dock_lock_ring', 'metal_hardware', {
        color: pal.lockRing, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matInnerRing = makeMat('mat_dock_inner_ring', 'metal_hardware', {
        color: pal.innerRing, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_dock_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBeacon = makeMat('mat_dock_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_hull) matByName.mat_dock_hull.color.set(p.hull);
        if (matByName.mat_dock_frame) matByName.mat_dock_frame.color.set(p.frame);
        if (matByName.mat_dock_lock_ring) matByName.mat_dock_lock_ring.color.set(p.lockRing);
        if (matByName.mat_dock_inner_ring) matByName.mat_dock_inner_ring.color.set(p.innerRing);
        if (matByName.mat_dock_base) matByName.mat_dock_base.color.set(p.base);
        if (matByName.mat_dock_beacon) {
            matByName.mat_dock_beacon.color.set(g);
            setDayEmissive(matByName.mat_dock_beacon, g, 0.30);
            setNightEmissive(matByName.mat_dock_beacon, g, 1.55);
        }
    });

    // 1. Octagonal Deck Plinth & Corner Anchor Feet
    const octPts = [];
    const octR = L.baseW * 0.52;
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * octR, Math.sin(a) * octR]);
    }
    const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.024 * S, { axis: 'y', bevelSegments: 2 }));
    const basePlinth = markNamedPart(makeMesh('dock_base_plinth', baseGeo, matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);
    baseGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.09 * S, 0.26 * S, 0.02 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.028 * S], [0.022 * S, 0.038 * S], [0, 0.038 * S]], 8);
    for (const [idx, angDeg] of [45, 135, 225, 315].entries()) {
        const rad = (angDeg * Math.PI) / 180;
        const fx = Math.sin(rad) * 0.68 * S;
        const fz = Math.cos(rad) * 0.68 * S;
        const foot = makeMesh(`dock_anchor_foot_${idx + 1}`, footGeo, matFrame);
        foot.position.set(fx, L.baseH + 0.025 * S, fz);
        foot.rotation.y = rad;
        animGroup.add(foot);
        const bolt = makeMesh(`dock_anchor_bolt_${idx + 1}`, boltGeo, matChrome);
        bolt.position.set(fx, L.baseH + 0.064 * S, fz);
        animGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    // 2. Pressurized Bulkhead Drum & Upper Clamp Collar
    const drumGeo = makeLatheProfile([
        [0, L.baseH - 0.02 * S],
        [L.rBulkhead + 0.06 * S, L.baseH - 0.02 * S],
        [L.rBulkhead + 0.06 * S, L.baseH + 0.07 * S],
        [L.rBulkhead, L.baseH + 0.12 * S],
        [L.rBulkhead, L.ringY - 0.055 * S],
        [L.rBulkhead - 0.08 * S, L.ringY - 0.055 * S],
        [L.rBulkhead - 0.08 * S, L.ringY + 0.055 * S],
        [L.rUpperCollar, L.ringY + 0.075 * S],
        [L.rUpperCollar, L.jawHingeY + 0.03 * S],
        [L.rUpperCollar - 0.06 * S, L.jawHingeY + 0.055 * S],
        [0, L.jawHingeY + 0.055 * S]
    ], 24);
    const bulkheadDrum = markNamedPart(makeMesh('dock_bulkhead_drum', drumGeo, matHull));
    animGroup.add(bulkheadDrum);
    drumGeo.dispose();

    // 4 Structural Buttress Ribs anchoring bulkhead to deck plinth
    const ribPts = [
        [0, 0],
        [0.24 * S, 0],
        [0.20 * S, 0.08 * S],
        [0.08 * S, 0.20 * S],
        [0, 0.22 * S]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.09 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    for (const [idx, angDeg] of [45, 135, 225, 315].entries()) {
        const rad = (angDeg * Math.PI) / 180;
        const rib = makeMesh(`dock_buttress_rib_${idx + 1}`, ribGeo, matFrame);
        rib.position.set(Math.sin(rad) * (L.rBulkhead - 0.03 * S), L.baseH - 0.01 * S, Math.cos(rad) * (L.rBulkhead - 0.03 * S));
        rib.rotation.y = rad;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 3. Front Telemetry Console Bay (+Z) & Rear Thermal Radiator Bay (-Z)
    const frontBayGeo = makeRecessedPanel(0.42 * S, 0.24 * S, 0.16 * S, 0.032 * S, 0.028 * S, 0.012 * S, { upAxis: '+z' });
    const frontBay = markNamedPart(makeMesh('dock_telemetry_bay', frontBayGeo, matFrame));
    frontBay.position.set(0, L.portY, L.rBulkhead + 0.04 * S);
    animGroup.add(frontBay);
    frontBayGeo.dispose();

    const matTelemetryHud = makeCanvasDecal('mat_dock_telemetry_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121821';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('DOCK-04 LOCK', 32, 74, w - 64);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('SEAL: 101.3 kPa', 32, 124, w - 64);
        for (let b = 0; b < 6; b++) {
            ctx2d.fillStyle = b < 4 ? glowHex : '#3A4452';
            ctx2d.fillRect(32 + b * 74, 154, 56, 60);
        }
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('dock_telemetry_screen', frontBay, matTelemetryHud, [0.33 * S, 0.16 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const rearBayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.15 * S, 0.024 * S, 2, 2.5));
    const rearBay = markNamedPart(makeMesh('dock_thermal_housing', rearBayGeo, matFrame));
    rearBay.position.set(0, L.portY, -(L.rBulkhead + 0.035 * S));
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const finGeo = makeRoundedBox(0.38 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`dock_radiator_fin_${f + 1}`, finGeo, matChrome);
        fin.position.set(0, L.portY - 0.075 * S + f * 0.05 * S, -(L.rBulkhead + 0.115 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 4. Side Cryogenic / Fuel Pipe Manifold Flanges (-X & +X)
    const flangeGeo = makeLatheProfile([
        [0.085 * S, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.036 * S],
        [0.115 * S, 0.036 * S],
        [0.115 * S, 0.19 * S],
        [0.15 * S, 0.19 * S],
        [0.15 * S, 0.23 * S],
        [0.085 * S, 0.23 * S],
        [0.085 * S, 0]
    ], 16);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`dock_pipe_port_${sgn < 0 ? 'a' : 'b'}`, flangeGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rBulkhead - 0.02 * S), L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // 5. Concentric Outer Rotary Locking Ring (`ring_outer_pivot`)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(24, L.rLockGear, L.rLockGear * 0.89, 0.48),
        0.075 * S, 0.01 * S, { axis: 'y', bevelSegments: 1 }
    ));
    ringOuterPivot.add(markNamedPart(makeMesh('dock_slew_lock_gear', cogGeo, matLockRing)));
    cogGeo.dispose();

    const lugGeo = makeRoundedBox(0.085 * S, 0.092 * S, 0.095 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const lug = makeMesh(`dock_lock_lug_${i + 1}`, lugGeo, matFrame);
        lug.position.set(Math.sin(a) * (L.rLockGear - 0.05 * S), 0, Math.cos(a) * (L.rLockGear - 0.05 * S));
        lug.rotation.y = a;
        ringOuterPivot.add(lug);
    }
    lugGeo.dispose();

    // 6. Counter-Rotating Inner Capture Iris Ring (`ring_inner_pivot`) & Central Hatch Reticle
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.innerRingY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerCollarGeo = makeLatheProfile([
        [L.rInnerRing - 0.065 * S, -0.025 * S],
        [L.rInnerRing + 0.025 * S, -0.025 * S],
        [L.rInnerRing + 0.035 * S, 0.022 * S],
        [L.rInnerRing - 0.045 * S, 0.042 * S],
        [L.rInnerRing - 0.065 * S, 0.025 * S],
        [L.rInnerRing - 0.065 * S, -0.025 * S]
    ], 24);
    ringInnerPivot.add(markNamedPart(makeMesh('dock_capture_iris_ring', innerCollarGeo, matInnerRing)));
    innerCollarGeo.dispose();

    const guideGlowGeo = new THREE.TorusGeometry(L.rInnerRing - 0.02 * S, 0.012 * S, 8, 28);
    guideGlowGeo.rotateX(Math.PI * 0.5);
    const guideGlow = makeMesh('dock_guide_glow_ring', guideGlowGeo, matBeacon, false);
    guideGlow.position.set(0, 0.036 * S, 0);
    ringInnerPivot.add(guideGlow);
    guideGlowGeo.dispose();

    const tabGeo = makeRoundedBox(0.055 * S, 0.034 * S, 0.09 * S, 0.008 * S, 1, 2.5);
    for (let t = 0; t < 6; t++) {
        const a = (t * Math.PI * 2) / 6;
        const tab = makeMesh(`dock_iris_tab_${t + 1}`, tabGeo, matFrame);
        tab.position.set(Math.sin(a) * (L.rInnerRing - 0.015 * S), 0.044 * S, Math.cos(a) * (L.rInnerRing - 0.015 * S));
        tab.rotation.y = a;
        ringInnerPivot.add(tab);
    }
    tabGeo.dispose();

    const hatchGeo = makeLatheProfile([
        [0, L.jawHingeY + 0.02 * S],
        [L.rHatch + 0.03 * S, L.jawHingeY + 0.02 * S],
        [L.rHatch + 0.03 * S, L.hatchTopY - 0.02 * S],
        [L.rHatch, L.hatchTopY],
        [0, L.hatchTopY]
    ], 24);
    const hatchCap = markNamedPart(makeMesh('dock_central_hatch', hatchGeo, matHull));
    animGroup.add(hatchCap);
    hatchGeo.dispose();

    const matHatchReticle = makeCanvasDecal('mat_dock_hatch_reticle', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#242A34';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.24, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx - w * 0.36, cy); ctx2d.lineTo(cx + w * 0.36, cy);
        ctx2d.moveTo(cx, cy - h * 0.36); ctx2d.lineTo(cx, cy + h * 0.36);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ALIGN', cx, cy - h * 0.28, w * 0.4);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    const reticleDiameter = L.rHatch * 1.72;
    mountSurfaceDecal('dock_hatch_reticle', hatchCap, matHatchReticle, [reticleDiameter, reticleDiameter], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 7. Articulated Radial Clamp Jaws (`clamp_1..N_pivot`) + Telescoping Hydraulic Pistons
    const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.13 * S, 0.016 * S, 2, 2.5));
    const pinGeo = makeLatheProfile([[0, -0.082 * S], [0.022 * S, -0.082 * S], [0.022 * S, 0.082 * S], [0, 0.082 * S]], 10);
    pinGeo.rotateZ(Math.PI * 0.5);

    const jawProfilePts = [
        [-0.045 * S, -0.02 * S],
        [0.065 * S, -0.02 * S],
        [0.095 * S, 0.18 * S],
        [0.045 * S, L.jawLen],
        [-0.095 * S, L.jawLen + 0.03 * S],
        [-0.125 * S, L.jawLen - 0.04 * S],
        [-0.035 * S, L.jawLen - 0.09 * S],
        [-0.045 * S, 0.14 * S]
    ];
    const jawArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawProfilePts, 0.088 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    const padGeo = makeRoundedBox(0.08 * S, 0.11 * S, 0.034 * S, 0.008 * S, 1, 2.5);
    const tipLedGeo = makeRoundedBox(0.052 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5);

    for (let i = 0; i < L.clampCount; i++) {
        const theta = (i * Math.PI * 2) / L.clampCount + (Math.PI / 4);
        const mountGrp = makeGroup(`dock_clamp_mount_${i + 1}`);
        mountGrp.position.set(Math.sin(theta) * L.rJawMount, L.jawHingeY, Math.cos(theta) * L.rJawMount);
        mountGrp.rotation.y = theta;
        animGroup.add(mountGrp);

        const clevis = makeMesh(`dock_clamp_clevis_${i + 1}`, clevisGeo, matFrame);
        clevis.position.set(0, -0.02 * S, -0.02 * S);
        mountGrp.add(clevis);

        const pin = makeMesh(`dock_clamp_pin_${i + 1}`, pinGeo, matChrome);
        mountGrp.add(pin);

        const jawPivot = mountPivotAtLocal(`clamp_${i + 1}_pivot`, mountGrp, [0, 0, 0], {
            role: 'clamp_jaw', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 55] }
        });
        if (i === 0) markNamedPart(jawPivot);

        const jawOffset = makeOffsetGroup(jawPivot, `clamp_${i + 1}_offset`, { rot: [L.spreadRad, 0, 0] });
        const jawMesh = makeMesh(`dock_clamp_jaw_${i + 1}`, jawArmGeo, matHull);
        if (i === 0) markNamedPart(jawMesh);
        jawOffset.add(jawMesh);

        const bumperPad = makeMesh(`dock_clamp_pad_${i + 1}`, padGeo, matRubber);
        bumperPad.position.set(0, L.jawLen - 0.065 * S, -0.072 * S);
        bumperPad.rotation.x = 0.25;
        jawOffset.add(bumperPad);

        const tipLed = makeMesh(`dock_clamp_led_${i + 1}`, tipLedGeo, matBeacon, false);
        tipLed.position.set(0, L.jawLen - 0.02 * S, 0.062 * S);
        jawOffset.add(tipLed);

        buildTelescopingPiston(
            `clamp_piston_${i + 1}`,
            mountGrp, [0, -0.14 * S, 0.065 * S],
            jawOffset, [0, 0.21 * S, 0.082 * S],
            [0.022 * S, 0.013 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.012 * S, maxStrokeRatio: 1.75 }
        );
    }
    clevisGeo.dispose();
    pinGeo.dispose();
    jawArmGeo.dispose();
    padGeo.dispose();
    tipLedGeo.dispose();

    // 8. Optional Asymmetric Umbilical Gantry, Pressure Gauge & Beacon (`hasUmbilicalGantry`)
    if (L.hasUmbilicalGantry) {
        const gx = -0.82 * S;
        const gz = -0.44 * S;

        const deckExtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, L.baseH * 0.85, 0.34 * S, 0.022 * S, 2, 2.5));
        const deckExt = makeMesh('dock_gantry_plinth', deckExtGeo, matBase);
        deckExt.position.set(gx + 0.08 * S, L.baseH * 0.425, gz + 0.04 * S);
        animGroup.add(deckExt);
        deckExtGeo.dispose();

        const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.68 * S, 0.18 * S, 0.024 * S, 2, 2.5));
        const pylon = markNamedPart(makeMesh('dock_umbilical_gantry', pylonGeo, matFrame));
        pylon.position.set(gx, L.baseH * 0.8 + 0.33 * S, gz);
        animGroup.add(pylon);
        pylonGeo.dispose();

        const capBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.22 * S, 0.022 * S, 2, 2.5));
        const capBox = makeMesh('dock_gantry_junction', capBoxGeo, matHull);
        capBox.position.set(gx, L.baseH * 0.8 + 0.68 * S, gz);
        animGroup.add(capBox);
        capBoxGeo.dispose();

        const hoseGeo = makeTaperedTube([
            [gx + 0.06 * S, L.baseH * 0.8 + 0.66 * S, gz + 0.04 * S],
            [gx + 0.22 * S, L.baseH * 0.8 + 0.56 * S, gz + 0.14 * S],
            [gx + 0.32 * S, L.portY + 0.06 * S, gz + 0.24 * S],
            [-L.rBulkhead * 0.72, L.portY, -L.rBulkhead * 0.52]
        ], 0.036 * S, 16, 10, { profile: 'round' });
        const hose = markNamedPart(makeMesh('dock_umbilical_hose', hoseGeo, matRubber));
        animGroup.add(hose);
        hoseGeo.dispose();

        const gaugePodGeo = makeLatheProfile([
            [0, -0.05 * S],
            [L.rGauge, -0.05 * S],
            [L.rGauge + 0.012 * S, 0.02 * S],
            [L.rGauge, 0.05 * S],
            [0, 0.05 * S]
        ], 16);
        gaugePodGeo.rotateX(Math.PI * 0.5);
        const gaugePod = makeMesh('dock_seal_gauge_pod', gaugePodGeo, matChrome);
        gaugePod.position.set(gx, L.baseH * 0.8 + 0.42 * S, gz + 0.11 * S);
        animGroup.add(gaugePod);
        gaugePodGeo.dispose();

        const matSealGauge = makeCanvasDecal('mat_dock_seal_gauge', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.fillStyle = '#141922';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.26, cy - h * 0.22); ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('PSI', cx, cy + h * 0.26, w * 0.4);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('dock_seal_gauge_face', gaugePod, matSealGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.032 * S], [0.05 * S, 0.048 * S], [0, 0.048 * S]], 12);
        const beaconBase = makeMesh('dock_beacon_base', beaconBaseGeo, matFrame);
        beaconBase.position.set(gx, L.baseH * 0.8 + 0.755 * S, gz);
        animGroup.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconDome = markNamedPart(makeMesh('dock_status_beacon', new THREE.SphereGeometry(0.056 * S, 12, 8), matBeacon, false));
        beaconDome.position.set(gx, L.baseH * 0.8 + 0.825 * S, gz);
        animGroup.add(beaconDome);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rBulkhead + 0.21 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rBulkhead + 0.21 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.hatchTopY, 0], [0, 0, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider([basePlinth, bulkheadDrum], { name: 'col_dock_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([ringOuterPivot, ringInnerPivot, hatchCap], { name: 'col_dock_ring', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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