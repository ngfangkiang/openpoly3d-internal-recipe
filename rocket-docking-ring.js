// Asset: rocket_docking_ring | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Orbital IDSS-style spacecraft docking ring with rotating soft-capture collar, canted guide petals, inner hatch dogging wheel & optical LiDAR pod.
export const meta = {
    id: 'rocket_docking_ring',
    name: 'Rocket Docking Ring',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['space', 'rocket', 'docking', 'ring', 'airlock', 'orbital', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_slate', 'deep_space_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        petalCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasSensorPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White IDSS', values: { colorway: 'orbital_white', accentColor: '', petalCount: 4, hasSensorPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Petal Adapter', values: { colorway: 'titanium_slate', accentColor: '', petalCount: 3, hasSensorPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 6-Petal Station Port', values: { colorway: 'deep_space_gold', accentColor: '', petalCount: 6, hasSensorPod: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Orbital Approach', values: { colorway: 'orbital_white', accentColor: '#00E5FF', petalCount: 4, hasSensorPod: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean 5-Petal Titanium', values: { colorway: 'titanium_slate', accentColor: '#FF9E2C', petalCount: 5, hasSensorPod: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_solar_array', 'space_capsule_hatch', 'rocket_booster_nozzle', 'lunar_habitat_airlock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_slate', 'deep_space_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const petalCount = clampInt(options.petalCount, 3, 6, 4);
    const hasSensorPod = options.hasSensorPod !== undefined ? Boolean(options.hasSensorPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, petalCount, hasSensorPod, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { shroud: '#E6ECF2', frame: '#3A424E', metal: '#B8C4D0', foil: '#D4A24C', seal: '#262B33', glow: '#00E5FF' },
        titanium_slate: { shroud: '#5C6776', frame: '#2E343E', metal: '#CFD8E2', foil: '#C98A3E', seal: '#1F242B', glow: '#FF9E2C' },
        deep_space_gold: { shroud: '#D8DEE6', frame: '#333A46', metal: '#C4CFD9', foil: '#E0AE42', seal: '#232830', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        petalCount,
        hasSensorPod,
        baseW: 1.56 * S,
        baseH: 0.20 * S,
        baseD: 0.92 * S,
        ringY: 1.08 * S,
        shroudHalfD: 0.30 * S,
        rShroudOuter: 0.82 * S,
        rTunnel: 0.56 * S,
        rSeal: 0.68 * S,
        rCaptureOuter: 0.76 * S,
        rCaptureInner: 0.57 * S,
        rCaptureMid: 0.665 * S,
        frontRingZ: 0.36 * S,
        hatchZ: 0.04 * S,
        rWheel: 0.17 * S,
        rGauge: 0.095 * S,
        portX: 0.98 * S,
        portY: 0.86 * S,
        portZ: -0.14 * S
    });

    const matShroud = makeMat('mat_dock_shroud', 'primary_surface', {
        color: pal.shroud, roughness: 0.54, metalness: 0.08, hdrMetalness: 0.20, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_dock_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matRingMetal = makeMat('mat_dock_ring_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRingTrim = makeMat('mat_dock_ring_trim', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82, aoAxis: 'radial_z'
    });
    const matFoil = makeMat('mat_dock_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matSeal = makeMat('mat_dock_seal', 'stone_mineral', {
        color: pal.seal, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_dock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_shroud) matByName.mat_dock_shroud.color.set(p.shroud);
        if (matByName.mat_dock_frame) matByName.mat_dock_frame.color.set(p.frame);
        if (matByName.mat_dock_ring_metal) matByName.mat_dock_ring_metal.color.set(p.metal);
        if (matByName.mat_dock_ring_trim) matByName.mat_dock_ring_trim.color.set(p.frame);
        if (matByName.mat_dock_foil) matByName.mat_dock_foil.color.set(p.foil);
        if (matByName.mat_dock_seal) matByName.mat_dock_seal.color.set(p.seal);
        if (matByName.mat_dock_glow) {
            matByName.mat_dock_glow.color.set(g);
            setDayEmissive(matByName.mat_dock_glow, g, 0.35);
            setNightEmissive(matByName.mat_dock_glow, g, 1.65);
        }
    });

    // 1. Heavy Ground/Bulkhead Cradle Base
    const baseSlab = markNamedPart(makeMesh(
        'dock_cradle_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5)),
        matSeal
    ));
    baseSlab.position.set(0, L.baseH * 0.5, -0.04 * S);
    animGroup.add(baseSlab);

    const cradleKeel = makeMesh(
        'dock_cradle_keel',
        makeRoundedBox(0.54 * S, 0.16 * S, 0.56 * S, 0.02 * S, 2, 2.5),
        matFrame
    );
    cradleKeel.position.set(0, L.baseH + 0.06 * S, -0.04 * S);
    animGroup.add(cradleKeel);

    const bolsterPts = [
        [-0.22 * S, 0], [0.22 * S, 0], [0.16 * S, 0.54 * S], [-0.12 * S, 0.44 * S]
    ];
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bolsterPts, 0.56 * S, 0.018 * S, { axis: 'z', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const bolster = markNamedPart(makeMesh(`dock_cradle_bolster_${sgn > 0 ? 'l' : 'r'}`, bolsterGeo, matFrame));
        bolster.position.set(sgn * 0.54 * S, L.baseH - 0.02 * S, -0.04 * S);
        if (sgn < 0) bolster.rotation.y = Math.PI;
        animGroup.add(bolster);
    }
    bolsterGeo.dispose();

    const boltGeo = makeRoundedBox(0.062 * S, 0.042 * S, 0.062 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`dock_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matRingMetal);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.018 * S, -0.04 * S + sz * (L.baseD * 0.38));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Main Outer Thermal Shroud, Pressure Tunnel & Aft Bulkhead
    const shroudGeo = makeLatheProfile([
        [L.rTunnel, -L.shroudHalfD],
        [L.rShroudOuter - 0.04 * S, -L.shroudHalfD],
        [L.rShroudOuter, -L.shroudHalfD + 0.05 * S],
        [L.rShroudOuter, L.shroudHalfD - 0.06 * S],
        [L.rShroudOuter - 0.04 * S, L.shroudHalfD],
        [L.rTunnel, L.shroudHalfD],
        [L.rTunnel, -L.shroudHalfD]
    ], 32);
    shroudGeo.rotateX(Math.PI * 0.5);
    const outerShroud = markNamedPart(makeMesh('dock_outer_shroud', bakeConvexEdgeHighlight(shroudGeo), matShroud));
    outerShroud.position.set(0, L.ringY, 0);
    animGroup.add(outerShroud);

    const linerGeo = makeLatheProfile([
        [L.rTunnel - 0.035 * S, -L.shroudHalfD + 0.02 * S],
        [L.rTunnel + 0.012 * S, -L.shroudHalfD + 0.02 * S],
        [L.rTunnel + 0.012 * S, L.shroudHalfD - 0.02 * S],
        [L.rTunnel - 0.035 * S, L.shroudHalfD - 0.02 * S],
        [L.rTunnel - 0.035 * S, -L.shroudHalfD + 0.02 * S]
    ], 28);
    linerGeo.rotateX(Math.PI * 0.5);
    const tunnelLiner = makeMesh('dock_inner_tunnel_liner', linerGeo, matFrame);
    tunnelLiner.position.set(0, L.ringY, 0);
    animGroup.add(tunnelLiner);

    const foilBandGeo = makeLatheProfile([
        [L.rShroudOuter - 0.005 * S, -0.09 * S],
        [L.rShroudOuter + 0.016 * S, -0.08 * S],
        [L.rShroudOuter + 0.016 * S, 0.08 * S],
        [L.rShroudOuter - 0.005 * S, 0.09 * S],
        [L.rShroudOuter - 0.005 * S, -0.09 * S]
    ], 32);
    foilBandGeo.rotateX(Math.PI * 0.5);
    const foilBand = markNamedPart(makeMesh('dock_thermal_foil_band', foilBandGeo, matFoil));
    foilBand.position.set(0, L.ringY, -0.02 * S);
    animGroup.add(foilBand);

    const gasketGeo = new THREE.TorusGeometry(L.rSeal, 0.028 * S, 10, 32);
    const gasket = makeMesh('dock_pressure_gasket', gasketGeo, matSeal);
    gasket.position.set(0, L.ringY, L.shroudHalfD + 0.006 * S);
    animGroup.add(gasket);

    const aftBulkheadGeo = makeLatheProfile([
        [0, -0.10 * S],
        [L.rTunnel + 0.04 * S, -0.10 * S],
        [L.rTunnel + 0.04 * S, 0.04 * S],
        [0, 0.06 * S]
    ], 24);
    aftBulkheadGeo.rotateX(Math.PI * 0.5);
    const aftBulkhead = markNamedPart(makeMesh('dock_aft_bulkhead', aftBulkheadGeo, matFrame));
    aftBulkhead.position.set(0, L.ringY, -0.20 * S);
    animGroup.add(aftBulkhead);

    const hatchGeo = makeLatheProfile([
        [0, -0.05 * S],
        [L.rTunnel - 0.03 * S, -0.05 * S],
        [L.rTunnel - 0.03 * S, 0.03 * S],
        [L.rTunnel - 0.07 * S, 0.06 * S],
        [0, 0.08 * S]
    ], 28);
    hatchGeo.rotateX(Math.PI * 0.5);
    const pressureHatch = markNamedPart(makeMesh('dock_pressure_hatch', bakeConvexEdgeHighlight(hatchGeo), matShroud));
    pressureHatch.position.set(0, L.ringY, L.hatchZ);
    animGroup.add(pressureHatch);

    const portRimGeo = new THREE.TorusGeometry(0.10 * S, 0.018 * S, 8, 18);
    const portRim = makeMesh('dock_hatch_viewport_rim', portRimGeo, matFrame);
    portRim.position.set(0, L.ringY + 0.25 * S, L.hatchZ + 0.068 * S);
    const portBackGeo = makeLatheProfile([[0, -0.012 * S], [0.095 * S, -0.012 * S], [0.095 * S, 0.008 * S], [0, 0.008 * S]], 16);
    portBackGeo.rotateX(Math.PI * 0.5);
    const portBack = makeMesh('dock_hatch_viewport_back', portBackGeo, matSeal);
    portBack.position.set(0, L.ringY + 0.25 * S, L.hatchZ + 0.052 * S);
    const portGlassGeo = makeLatheProfile([[0, -0.006 * S], [0.092 * S, -0.006 * S], [0.092 * S, 0.010 * S], [0, 0.012 * S]], 16);
    portGlassGeo.rotateX(Math.PI * 0.5);
    const portGlass = makeMesh('dock_hatch_viewport_glass', portGlassGeo, matGlass, false);
    portGlass.position.set(0, L.ringY + 0.25 * S, L.hatchZ + 0.072 * S);
    animGroup.add(portRim, portBack, portGlass);

    // 3. Back-3/4 Detail: Aft Gusset Ribs, Recessed Telemetry Panel & Twin Flanged Pipe Ports
    const gussetGeo = makeRoundedBox(0.065 * S, 0.24 * S, 0.11 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const gusset = makeMesh(`dock_aft_gusset_${i + 1}`, gussetGeo, matFrame);
        gusset.position.set(
            Math.cos(ang) * (L.rTunnel + 0.11 * S),
            L.ringY + Math.sin(ang) * (L.rTunnel + 0.11 * S),
            -L.shroudHalfD - 0.025 * S
        );
        gusset.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    const aftPanel = markNamedPart(makeMesh(
        'dock_aft_telemetry_box',
        makeRecessedPanel(0.46 * S, 0.30 * S, 0.08 * S, 0.042 * S, 0.028 * S, 0.012 * S, { upAxis: '-z' }),
        matFrame
    ));
    aftPanel.position.set(0, L.ringY, -L.shroudHalfD - 0.03 * S);
    animGroup.add(aftPanel);

    const matTelemetry = makeCanvasDecal('mat_dock_telemetry_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('IDSS PORT 01', 26, 52, w - 52);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = '20px monospace';
        ctx2d.fillText('PRESSURE: 101.3 kPa', 26, 98, w - 52);
        ctx2d.fillText('SEAL: NOMINAL', 26, 132, w - 52);
        for (let b = 0; b < 5; b++) {
            ctx2d.fillStyle = b < 4 ? glowHex : '#3A424E';
            ctx2d.fillRect(26 + b * 44, 162, 34, 24);
        }
    }, {
        width: 256, height: 210, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('dock_aft_telemetry_decal', aftPanel, matTelemetry, [0.35 * S, 0.20 * S], {
        face: '-z', insideRecess: true, recessDepth: 0.028 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
        [0.08 * S, 0], [0.145 * S, 0], [0.145 * S, 0.04 * S],
        [0.115 * S, 0.04 * S], [0.115 * S, 0.22 * S], [0.08 * S, 0.22 * S], [0.08 * S, 0]
    ], 16);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`dock_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rShroudOuter - 0.04 * S), L.portY, L.portZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 4. Front Bolster Circular Pressure Gauge & Alignment Target (Unobstructed +Z Caps)
    const gaugeCapGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rGauge + 0.015 * S, -0.04 * S],
        [L.rGauge + 0.015 * S, 0.04 * S], [L.rGauge, 0.05 * S], [0, 0.05 * S]
    ], 20);
    gaugeCapGeo.rotateX(Math.PI * 0.5);
    const gaugePod = markNamedPart(makeMesh('dock_front_gauge_housing', gaugeCapGeo, matFrame));
    gaugePod.position.set(-0.54 * S, L.baseH + 0.16 * S, 0.26 * S);
    animGroup.add(gaugePod);

    const matPressureDial = makeCanvasDecal('mat_dock_pressure_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#151A22';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.24, cy - h * 0.20); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('dock_pressure_gauge_decal', gaugePod, matPressureDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 5. Top-Down Detail: Dorsal Nameplate & Strobe Beacon
    const topPlate = makeMesh('dock_dorsal_plate', makeRoundedBox(0.38 * S, 0.04 * S, 0.22 * S, 0.01 * S, 1, 2.5), matFrame);
    topPlate.position.set(0, L.ringY + L.rShroudOuter + 0.01 * S, 0.04 * S);
    animGroup.add(topPlate);

    const matTopStencil = makeCanvasDecal('mat_dock_top_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('DOCK-01', 26, 68, w - 52);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(26, 86, w - 52, 14);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('dock_top_stencil_decal', topPlate, matTopStencil, [0.32 * S, 0.16 * S], {
        face: '+y', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const beaconBase = makeMesh(
        'dock_dorsal_beacon_base',
        makeLatheProfile([[0, 0], [0.08 * S, 0], [0.08 * S, 0.04 * S], [0.055 * S, 0.065 * S], [0, 0.065 * S]], 12),
        matFrame
    );
    beaconBase.position.set(0, L.ringY + L.rShroudOuter - 0.01 * S, -0.16 * S);
    const beaconDome = markNamedPart(makeMesh('dock_dorsal_beacon', new THREE.SphereGeometry(0.058 * S, 12, 8), matGlow, false));
    beaconDome.position.set(0, L.ringY + L.rShroudOuter + 0.06 * S, -0.16 * S);
    animGroup.add(beaconBase, beaconDome);

    // 6. Rotating Soft-Capture Docking Ring (ring_outer_pivot, Z-axis concentric, radial_z AO)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringY, L.frontRingZ], {
        role: 'docking_capture_ring', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const captureNeckGeo = makeLatheProfile([
        [L.rCaptureInner, -0.10 * S],
        [L.rCaptureOuter - 0.06 * S, -0.10 * S],
        [L.rCaptureOuter - 0.06 * S, 0.04 * S],
        [L.rCaptureInner, 0.04 * S],
        [L.rCaptureInner, -0.10 * S]
    ], 28);
    captureNeckGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(makeMesh('dock_capture_neck', captureNeckGeo, matRingTrim));

    const holePts = [];
    for (let h = 0; h < 24; h++) {
        const a = (h / 24) * Math.PI * 2;
        holePts.push([Math.cos(a) * L.rCaptureInner, Math.sin(a) * L.rCaptureInner]);
    }
    const cogCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(24, L.rCaptureOuter, L.rCaptureOuter * 0.91, 0.44),
        0.09 * S, 0.012 * S, { axis: 'z', bevelSegments: 1, holes: [holePts] }
    ));
    ringOuterPivot.add(markNamedPart(makeMesh('dock_capture_gear_collar', cogCollarGeo, matRingMetal)));

    const faceRingGeo = makeLatheProfile([
        [L.rCaptureInner + 0.01 * S, 0.03 * S],
        [L.rCaptureOuter - 0.04 * S, 0.03 * S],
        [L.rCaptureOuter - 0.06 * S, 0.095 * S],
        [L.rCaptureInner + 0.03 * S, 0.095 * S],
        [L.rCaptureInner + 0.01 * S, 0.03 * S]
    ], 32);
    faceRingGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(markNamedPart(makeMesh('dock_capture_face_ring', faceRingGeo, matRingMetal)));

    const petalPts = [
        [-0.17 * S, 0], [0.17 * S, 0], [0.11 * S, 0.25 * S], [-0.11 * S, 0.25 * S]
    ];
    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.042 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    const bumperGeo = makeRoundedBox(0.20 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const clevisGeo = makeRoundedBox(0.22 * S, 0.065 * S, 0.075 * S, 0.012 * S, 1, 2.5);
    const latchGeo = makeRoundedBox(0.095 * S, 0.068 * S, 0.085 * S, 0.014 * S, 1, 2.5);

    for (let i = 0; i < L.petalCount; i++) {
        const thetaPetal = (i / L.petalCount) * Math.PI * 2 + Math.PI / L.petalCount;
        const pGroup = new THREE.Group();
        pGroup.name = `dock_petal_mount_${i + 1}`;
        pGroup.rotation.z = thetaPetal;

        const clevis = makeMesh(`dock_petal_clevis_${i + 1}`, clevisGeo, matRingTrim);
        clevis.position.set(0, L.rCaptureMid, 0.08 * S);
        pGroup.add(clevis);

        const blade = markNamedPart(makeMesh(`dock_guide_petal_${i + 1}`, petalGeo, matRingMetal));
        blade.position.set(0, L.rCaptureMid - 0.01 * S, 0.09 * S);
        blade.rotation.x = 1.18;
        pGroup.add(blade);

        const bumper = makeMesh(`dock_petal_bumper_${i + 1}`, bumperGeo, matRingTrim);
        bumper.position.set(0, L.rCaptureMid - 0.045 * S, 0.19 * S);
        bumper.rotation.x = 1.18;
        pGroup.add(bumper);
        ringOuterPivot.add(pGroup);

        const thetaLatch = (i / L.petalCount) * Math.PI * 2;
        const latch = makeMesh(`dock_capture_latch_${i + 1}`, latchGeo, matFoil);
        latch.position.set(Math.cos(thetaLatch) * L.rCaptureMid, Math.sin(thetaLatch) * L.rCaptureMid, 0.105 * S);
        latch.rotation.z = thetaLatch;
        ringOuterPivot.add(latch);
    }
    petalGeo.dispose();
    bumperGeo.dispose();
    clevisGeo.dispose();
    latchGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
    for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2;
        const led = makeMesh(`dock_ring_led_${k + 1}`, ledGeo, matGlow, false);
        led.position.set(Math.cos(a) * (L.rCaptureOuter - 0.08 * S), Math.sin(a) * (L.rCaptureOuter - 0.08 * S), 0.105 * S);
        ringOuterPivot.add(led);
    }
    ledGeo.dispose();

    // 7. Rotating Inner Hatch Dogging Handwheel (ring_inner_pivot, concentric Z-axis)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.ringY, L.hatchZ + 0.10 * S], {
        role: 'hatch_dogging_wheel', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const wheelRim = markNamedPart(makeMesh('dock_hatch_wheel_rim', new THREE.TorusGeometry(L.rWheel, 0.022 * S, 8, 22), matRingMetal));
    const wheelHubGeo = makeLatheProfile([[0, -0.09 * S], [0.052 * S, -0.09 * S], [0.052 * S, 0.04 * S], [0, 0.048 * S]], 12);
    wheelHubGeo.rotateX(Math.PI * 0.5);
    const wheelHub = makeMesh('dock_hatch_wheel_hub', wheelHubGeo, matFoil);
    ringInnerPivot.add(wheelRim, wheelHub);

    const spokeGeo = makeRoundedBox(0.026 * S, L.rWheel * 0.96, 0.024 * S, 0.006 * S, 1, 2.5);
    for (let sp = 0; sp < 3; sp++) {
        const ang = (sp / 3) * Math.PI * 2;
        const spoke = makeMesh(`dock_hatch_wheel_spoke_${sp + 1}`, spokeGeo, matRingTrim);
        spoke.position.set(Math.cos(ang) * (L.rWheel * 0.48), Math.sin(ang) * (L.rWheel * 0.48), 0);
        spoke.rotation.z = ang - Math.PI * 0.5;
        ringInnerPivot.add(spoke);
    }
    spokeGeo.dispose();

    // 8. Macro Asymmetric Sensor Pod, EVA Handrail & Umbilical Conduit (Structure Knob)
    if (L.hasSensorPod) {
        const arm = makeMesh('dock_lidar_arm', makeRoundedBox(0.26 * S, 0.10 * S, 0.12 * S, 0.018 * S, 1, 2.5), matFrame);
        arm.position.set(L.rShroudOuter + 0.06 * S, L.ringY + 0.34 * S, -0.14 * S);
        animGroup.add(arm);

        const pod = markNamedPart(makeMesh(
            'dock_lidar_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.30 * S, 0.028 * S, 2, 2.5)),
            matShroud
        ));
        pod.position.set(L.rShroudOuter + 0.22 * S, L.ringY + 0.36 * S, -0.10 * S);
        animGroup.add(pod);

        const hoodGeo = makeLatheProfile([
            [0.055 * S, 0], [0.085 * S, 0], [0.095 * S, 0.08 * S], [0.065 * S, 0.08 * S], [0.055 * S, 0]
        ], 16);
        hoodGeo.rotateX(Math.PI * 0.5);
        const lidarHood = makeMesh('dock_lidar_hood', hoodGeo, matFrame);
        lidarHood.position.set(L.rShroudOuter + 0.22 * S, L.ringY + 0.36 * S, 0.04 * S);
        const lidarCore = makeMesh('dock_lidar_reticle', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false);
        lidarCore.position.set(L.rShroudOuter + 0.22 * S, L.ringY + 0.36 * S, 0.06 * S);
        const lidarLens = makeMesh('dock_lidar_lens', new THREE.SphereGeometry(0.060 * S, 12, 8), matGlass, false);
        lidarLens.position.set(L.rShroudOuter + 0.22 * S, L.ringY + 0.36 * S, 0.072 * S);
        animGroup.add(lidarHood, lidarCore, lidarLens);

        const railBar = makeMesh('dock_eva_handrail_bar', makeRoundedBox(0.68 * S, 0.032 * S, 0.032 * S, 0.010 * S, 1, 2.5), matFoil);
        railBar.position.set(0, L.ringY + L.rShroudOuter + 0.14 * S, -0.24 * S);
        animGroup.add(railBar);

        const stanchionGeo = makeRoundedBox(0.038 * S, 0.18 * S, 0.038 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const st = makeMesh(`dock_eva_stanchion_${sx > 0 ? 'l' : 'r'}`, stanchionGeo, matFrame);
            st.position.set(sx * 0.28 * S, L.ringY + L.rShroudOuter + 0.05 * S, -0.24 * S);
            animGroup.add(st);
        }
        stanchionGeo.dispose();

        const manifold = makeMesh('dock_umbilical_manifold', makeRoundedBox(0.18 * S, 0.22 * S, 0.20 * S, 0.022 * S, 1, 2.5), matFrame);
        manifold.position.set(-(L.rShroudOuter + 0.04 * S), L.ringY - 0.42 * S, -0.14 * S);
        animGroup.add(manifold);

        const hoseGeo = makeTaperedTube([
            [-(L.rShroudOuter + 0.08 * S), L.ringY - 0.42 * S, -0.14 * S],
            [-(L.rShroudOuter + 0.16 * S), L.baseH + 0.32 * S, -0.14 * S],
            [-0.72 * S, L.baseH + 0.10 * S, -0.14 * S],
            [-0.64 * S, L.baseH - 0.02 * S, -0.14 * S]
        ], 0.036 * S, 14, 10, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh('dock_umbilical_hose', hoseGeo, matSeal));
    }

    addSocket('port_a', animGroup, [-L.portX, L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_docking_ring_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(baseSlab, { name: 'col_docking_cradle_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}