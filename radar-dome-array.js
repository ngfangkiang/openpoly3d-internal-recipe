// Asset: radar_dome_array | Pack: space_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'radar_dome_array',
    name: 'Radar Dome Array',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_scanner', 'pipe_ports'],
    sceneTags: ['radar', 'radome', 'dish', 'array', 'space', 'telemetry', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_slate', 'arctic_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 },
        receiverCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasAuxDome: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Array',
            values: { colorway: 'orbital_white', accentColor: '', pedestalHeight: 1.0, receiverCount: 4, hasAuxDome: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Relay Dome',
            values: { colorway: 'tactical_slate', accentColor: '', pedestalHeight: 0.8, receiverCount: 2, hasAuxDome: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Space Array',
            values: { colorway: 'arctic_orange', accentColor: '', pedestalHeight: 1.25, receiverCount: 6, hasAuxDome: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Sweep',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', pedestalHeight: 1.05, receiverCount: 4, hasAuxDome: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Solo High-Tower Scanner',
            values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', pedestalHeight: 1.15, receiverCount: 5, hasAuxDome: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['deep_space_comm_relay', 'orbital_solar_array', 'planetary_sensor_beacon', 'fusion_cooling_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'arctic_orange'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pedestalHeight = clamp(options.pedestalHeight, 0.8, 1.3, 1.0);
    const receiverCount = clampInt(options.receiverCount, 2, 6, 4);
    const hasAuxDome = options.hasAuxDome !== undefined ? Boolean(options.hasAuxDome) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pedestalHeight, receiverCount, hasAuxDome, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { dome: '#E4EAF0', housing: '#38414C', trim: '#D4A24C', dish: '#F2F6FA', base: '#272C34', glow: '#00E5FF' },
        tactical_slate: { dome: '#6C7886', housing: '#2D343E', trim: '#B8C4D0', dish: '#8A96A4', base: '#20252C', glow: '#FF9E2C' },
        arctic_orange: { dome: '#E8ECEF', housing: '#333B46', trim: '#E06D2B', dish: '#F5F7FA', base: '#252B33', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.20 * S;
    const plinthH = 0.14 * S;
    const pedH = 0.68 * pedestalHeight * S;
    const rPedestal = 0.62 * S;
    const rDome = 0.56 * S;
    const domeCenterY = baseH + plinthH + pedH + 0.16 * S;
    const slewY = domeCenterY + rDome * 0.84;

    const L = strictLayout({
        S,
        pedestalHeight,
        receiverCount,
        hasAuxDome,
        baseW: 1.72 * S,
        baseH,
        baseD: 1.56 * S,
        plinthW: 1.48 * S,
        plinthH,
        plinthD: 1.34 * S,
        pedH,
        rPedestal,
        rDome,
        domeCenterY,
        slewY,
        rSlew: 0.25 * S,
        trunnionH: 0.26 * S,
        rDish: 0.52 * S,
        feedZ: 0.40 * S,
        portX: 0.86 * S,
        portY: baseH + plinthH + pedH * 0.42,
        rFan: 0.16 * S,
        auxX: -1.04 * S,
        auxZ: -0.18 * S,
        rAuxDome: 0.28 * S
    });

    const matBase = makeMat('mat_radar_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_radar_housing', 'metal_hardware', {
        color: pal.housing,
        roughness: 0.40,
        metalness: 0.50,
        hdrMetalness: 0.84,
        microKind: 'panel_lines'
    });
    const matDome = makeMat('mat_radar_dome', 'primary_surface', {
        color: pal.dome,
        roughness: 0.54,
        metalness: 0.05,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_radar_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRotor = makeMat('mat_radar_rotor', 'metal_hardware', {
        color: pal.housing,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matDish = makeMat('mat_radar_dish', 'primary_surface', {
        color: pal.dish,
        roughness: 0.34,
        metalness: 0.18,
        hdrMetalness: 0.42,
        aoAxis: 'radial_y'
    });
    const matBrassRotor = makeMat('mat_radar_brass_rotor', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matFan = makeMat('mat_radar_fan', 'metal_hardware', {
        color: '#B8C4D0',
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_radar_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.58,
        depthWrite: false
    });
    const matGlow = makeMat('mat_radar_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_base) matByName.mat_radar_base.color.set(p.base);
        if (matByName.mat_radar_housing) matByName.mat_radar_housing.color.set(p.housing);
        if (matByName.mat_radar_dome) matByName.mat_radar_dome.color.set(p.dome);
        if (matByName.mat_radar_trim) matByName.mat_radar_trim.color.set(p.trim);
        if (matByName.mat_radar_rotor) matByName.mat_radar_rotor.color.set(p.housing);
        if (matByName.mat_radar_dish) matByName.mat_radar_dish.color.set(p.dish);
        if (matByName.mat_radar_brass_rotor) matByName.mat_radar_brass_rotor.color.set(p.trim);
        if (matByName.mat_radar_glow) {
            matByName.mat_radar_glow.color.set(g);
            setDayEmissive(matByName.mat_radar_glow, g, 0.30);
            setNightEmissive(matByName.mat_radar_glow, g, 1.55);
        }
    });

    const baseSlab = markNamedPart(makeMesh('radar_base_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.5)), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const upperPlinth = markNamedPart(makeMesh('radar_upper_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.03 * S, 2, 2.55)), matHousing));
    upperPlinth.position.set(0, L.baseH + L.plinthH * 0.5 - 0.01 * S, 0);
    animGroup.add(upperPlinth);

    const boltGeo = makeRoundedBox(0.065 * S, 0.045 * S, 0.065 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`radar_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.014 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const pedY0 = L.baseH + L.plinthH - 0.02 * S;
    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.06, 0],
        [L.rPedestal * 1.06, 0.08 * S],
        [L.rPedestal * 0.96, 0.14 * S],
        [L.rPedestal * 0.92, L.pedH - 0.10 * S],
        [L.rPedestal * 1.02, L.pedH - 0.04 * S],
        [L.rPedestal * 1.02, L.pedH + 0.08 * S],
        [L.rPedestal * 0.88, L.pedH + 0.12 * S],
        [0, L.pedH + 0.12 * S]
    ], 18);
    const pedestal = markNamedPart(makeMesh('radar_pedestal_bunker', bakeConvexEdgeHighlight(pedGeo), matHousing));
    pedestal.position.set(0, pedY0, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const collarRingGeo = new THREE.TorusGeometry(L.rPedestal * 0.99, 0.028 * S, 8, 24);
    collarRingGeo.rotateX(Math.PI * 0.5);
    const collarRing = makeMesh('radar_pedestal_collar', collarRingGeo, matTrim);
    collarRing.position.set(0, pedY0 + L.pedH + 0.04 * S, 0);
    animGroup.add(collarRing);
    collarRingGeo.dispose();

    const domeRawGeo = new THREE.IcosahedronGeometry(L.rDome, 1);
    const domeGeo = bakeConvexEdgeHighlight(makeFaceted(domeRawGeo, true));
    const mainRadome = markNamedPart(makeMesh('radar_geodesic_dome', domeGeo, matDome));
    mainRadome.position.set(0, L.domeCenterY, 0);
    animGroup.add(mainRadome);

    const domeEquatorGeo = new THREE.TorusGeometry(L.rDome * 0.96, 0.024 * S, 8, 24);
    domeEquatorGeo.rotateX(Math.PI * 0.5);
    const domeEquator = makeMesh('radar_dome_equator_band', domeEquatorGeo, matTrim);
    domeEquator.position.set(0, L.domeCenterY, 0);
    animGroup.add(domeEquator);
    domeEquatorGeo.dispose();

    const podBoxGeo = makeRoundedBox(0.16 * S, 0.18 * S, 0.14 * S, 0.024 * S, 2, 2.5);
    const podLensGeo = new THREE.SphereGeometry(0.045 * S, 10, 8);
    for (let i = 0; i < L.receiverCount; i++) {
        const ang = (i / L.receiverCount) * Math.PI * 2 + Math.PI * 0.25;
        const rPod = L.rPedestal * 0.95;
        const px = Math.sin(ang) * rPod;
        const pz = Math.cos(ang) * rPod;
        const pod = makeMesh(`radar_transceiver_pod_${i + 1}`, podBoxGeo, matHousing);
        pod.position.set(px, pedY0 + L.pedH * 0.62, pz);
        pod.rotation.y = ang;
        animGroup.add(pod);

        const lens = makeMesh(`radar_transceiver_lens_${i + 1}`, podLensGeo, matGlow, false);
        lens.position.set(Math.sin(ang) * (rPod + 0.065 * S), pedY0 + L.pedH * 0.62, Math.cos(ang) * (rPod + 0.065 * S));
        animGroup.add(lens);
    }
    podBoxGeo.dispose();
    podLensGeo.dispose();

    const consoleHousing = markNamedPart(makeMesh('radar_front_console', makeRecessedPanel(0.42 * S, 0.36 * S, 0.20 * S, 0.04 * S, 0.03 * S, 0.015 * S, { face: '+z' }), matHousing));
    consoleHousing.position.set(0, pedY0 + L.pedH * 0.44, L.rPedestal * 0.96);
    animGroup.add(consoleHousing);

    const matScope = makeCanvasDecal('mat_radar_scope_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1720';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        for (const rFrac of [0.18, 0.32, 0.44]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * rFrac, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - w * 0.44, cy);
        ctx2d.lineTo(cx + w * 0.44, cy);
        ctx2d.moveTo(cx, cy - h * 0.44);
        ctx2d.lineTo(cx, cy + h * 0.44);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, w * 0.42, -0.85, -0.25);
        ctx2d.closePath();
        ctx2d.globalAlpha = 0.35;
        ctx2d.fill();
        ctx2d.globalAlpha = 1.0;
        ctx2d.beginPath();
        ctx2d.arc(cx + w * 0.20, cy - h * 0.14, 7, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('radar_ppi_scope', consoleHousing, matScope, [0.22 * S, 0.22 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        insideRecess: true,
        recessDepth: 0.025 * S,
        parent: animGroup
    });

    const scopeBezelGeo = new THREE.TorusGeometry(0.118 * S, 0.014 * S, 8, 18);
    const scopeBezel = makeMesh('radar_scope_bezel', scopeBezelGeo, matTrim);
    scopeBezel.position.set(0, pedY0 + L.pedH * 0.44, L.rPedestal * 0.96 + 0.088 * S);
    animGroup.add(scopeBezel);
    scopeBezelGeo.dispose();

    const matStencil = makeCanvasDecal('mat_radar_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E09F3E';
        for (let sx = -h; sx < w + h; sx += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 16, 0);
            ctx2d.lineTo(sx - 6, 26);
            ctx2d.lineTo(sx - 22, 26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E4EAF0';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARRAY-07', w * 0.5, h * 0.66, w * 0.88);
    }, { width: 256, height: 128, transparent: false, roughness: 0.62 });
    mountSurfaceDecal('radar_front_stencil', baseSlab, matStencil, [0.56 * S, 0.14 * S], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const rearUnit = markNamedPart(makeMesh('radar_rear_cooling_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.44 * S, 0.24 * S, 0.03 * S, 2, 2.5)), matHousing));
    rearUnit.position.set(0, pedY0 + L.pedH * 0.44, -L.rPedestal * 0.94);
    animGroup.add(rearUnit);

    const finGeo = makeRoundedBox(0.028 * S, 0.34 * S, 0.06 * S, 0.006 * S, 1, 2.5);
    for (let f = -1; f <= 1; f++) {
        const fin = makeMesh(`radar_rear_fin_${f + 2}`, finGeo, matTrim);
        fin.position.set(f * 0.20 * S, pedY0 + L.pedH * 0.44, -L.rPedestal * 0.94 - 0.12 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const fanPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, pedY0 + L.pedH * 0.44, -L.rPedestal * 0.94 - 0.135 * S], {
        role: 'cooling_fan',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([[0, -0.02 * S], [0.045 * S, -0.02 * S], [0.045 * S, 0.025 * S], [0, 0.03 * S]], 10);
    fanHubGeo.rotateX(Math.PI * 0.5);
    fanPivot.add(makeMesh('radar_cooling_fan_hub', fanHubGeo, matFan));
    fanHubGeo.dispose();
    const bladeGeo = makeRoundedBox(0.045 * S, L.rFan * 0.92, 0.016 * S, 0.004 * S, 1, 2.4);
    for (let b = 0; b < 4; b++) {
        const blade = makeMesh(`radar_cooling_blade_${b + 1}`, bladeGeo, matFan);
        const a = (b / 4) * Math.PI * 2;
        blade.position.set(Math.cos(a) * L.rFan * 0.46, Math.sin(a) * L.rFan * 0.46, 0);
        blade.rotation.z = a + Math.PI * 0.5;
        blade.rotation.x = 0.28;
        fanPivot.add(blade);
    }
    bladeGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.04 * S],
        [0.105 * S, 0.04 * S],
        [0.105 * S, 0.24 * S],
        [0.14 * S, 0.24 * S],
        [0.14 * S, 0.28 * S],
        [0, 0.28 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`radar_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedestal * 0.92), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const powerBox = makeMesh('radar_asym_transformer', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.38 * S, 0.26 * S, 0.025 * S, 2, 2.5)), matHousing);
    powerBox.position.set(0.60 * S, L.baseH + L.plinthH + 0.17 * S, -0.44 * S);
    animGroup.add(powerBox);
    const powerCoilGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.16 * S], [0, 0.16 * S]], 10);
    for (const sx of [-0.06 * S, 0.06 * S]) {
        const coil = makeMesh(`radar_transformer_coil_${sx > 0 ? 'l' : 'r'}`, powerCoilGeo, matTrim);
        coil.position.set(0.60 * S + sx, L.baseH + L.plinthH + 0.35 * S, -0.44 * S);
        animGroup.add(coil);
    }
    powerCoilGeo.dispose();

    const auxNodes = [];
    if (L.hasAuxDome) {
        const auxPlinth = markNamedPart(makeMesh('radar_aux_plinth', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.16 * S, 0.58 * S, 0.028 * S, 2, 2.5)), matBase));
        auxPlinth.position.set(L.auxX, 0.08 * S, L.auxZ);
        animGroup.add(auxPlinth);
        auxNodes.push(auxPlinth);

        const auxPedGeo = makeLatheProfile([
            [0, 0],
            [0.24 * S, 0],
            [0.22 * S, 0.36 * S],
            [0.26 * S, 0.40 * S],
            [0, 0.40 * S]
        ], 14);
        const auxPed = makeMesh('radar_aux_pedestal', auxPedGeo, matHousing);
        auxPed.position.set(L.auxX, 0.14 * S, L.auxZ);
        animGroup.add(auxPed);
        auxNodes.push(auxPed);
        auxPedGeo.dispose();

        const auxDomeRaw = new THREE.IcosahedronGeometry(L.rAuxDome, 1);
        const auxDomeGeo = bakeConvexEdgeHighlight(makeFaceted(auxDomeRaw, true));
        const auxDome = markNamedPart(makeMesh('radar_aux_dome', auxDomeGeo, matDome));
        auxDome.position.set(L.auxX, 0.64 * S, L.auxZ);
        animGroup.add(auxDome);
        auxNodes.push(auxDome);

        const auxSpire = makeStrutBetween('radar_aux_telemetry_mast', [L.auxX, 0.86 * S, L.auxZ], [L.auxX, 1.24 * S, L.auxZ], [0.026 * S, 0.012 * S], matTrim, { embed: 0.03 * S, parent: animGroup });
        auxNodes.push(auxSpire);
        const auxBeacon = makeMesh('radar_aux_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
        auxBeacon.position.set(L.auxX, 1.25 * S, L.auxZ);
        animGroup.add(auxBeacon);
        auxNodes.push(auxBeacon);

        const bridgePipe = makeStrutBetween('radar_aux_waveguide_bridge', [L.auxX + 0.18 * S, 0.34 * S, L.auxZ], [-L.rPedestal * 0.82, 0.34 * S, L.auxZ], [0.048 * S, 0.048 * S], matTrim, { embed: 0.04 * S, parent: animGroup });
        auxNodes.push(bridgePipe);
    }

    const slewCollarGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rSlew * 1.18, -0.06 * S],
        [L.rSlew * 1.18, 0.04 * S],
        [L.rSlew * 1.04, 0.07 * S],
        [0, 0.07 * S]
    ], 18);
    const slewCollar = makeMesh('radar_slew_collar', slewCollarGeo, matHousing);
    slewCollar.position.set(0, L.slewY - 0.02 * S, 0);
    animGroup.add(slewCollar);
    slewCollarGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const yawDrumGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rSlew, -0.02 * S],
        [L.rSlew, 0.12 * S],
        [L.rSlew * 0.86, 0.16 * S],
        [0, 0.16 * S]
    ], 18);
    turretYaw.add(makeMesh('radar_turret_drum', bakeConvexEdgeHighlight(yawDrumGeo), matRotor));
    yawDrumGeo.dispose();

    const yawGlowRingGeo = new THREE.TorusGeometry(L.rSlew * 0.94, 0.016 * S, 8, 22);
    yawGlowRingGeo.rotateX(Math.PI * 0.5);
    const yawGlowRing = makeMesh('radar_turret_pulse_ring', yawGlowRingGeo, matGlow, false);
    yawGlowRing.position.set(0, 0.09 * S, 0);
    turretYaw.add(yawGlowRing);
    yawGlowRingGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.28 * S, 0.18 * S, 0.018 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`radar_yoke_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matRotor);
        cheek.position.set(sgn * 0.18 * S, 0.19 * S, 0);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    const counterweight = makeMesh('radar_turret_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.16 * S, 0.02 * S, 2, 2.5)), matBrassRotor);
    counterweight.position.set(0, 0.14 * S, -0.18 * S);
    turretYaw.add(counterweight);

    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionH, 0], {
        role: 'radar_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 10] }
    }));

    const dishOffset = makeOffsetGroup(pitchPivot, 'radar_dish_tilt_offset', { rot: [-0.26, 0, 0] });

    const axleHubGeo = makeLatheProfile([[0, -0.24 * S], [0.068 * S, -0.24 * S], [0.068 * S, 0.24 * S], [0, 0.24 * S]], 12);
    axleHubGeo.rotateZ(Math.PI * 0.5);
    dishOffset.add(makeMesh('radar_pitch_trunnion', axleHubGeo, matBrassRotor));
    axleHubGeo.dispose();

    const dishBackBox = makeMesh('radar_dish_actuator_box', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.20 * S, 0.20 * S, 0.025 * S, 2, 2.5)), matRotor);
    dishBackBox.position.set(0, 0, -0.06 * S);
    dishOffset.add(dishBackBox);

    const dishProfile = [
        [0, -0.03 * S],
        [0.14 * S, -0.02 * S],
        [0.32 * S, 0.03 * S],
        [L.rDish, 0.14 * S],
        [L.rDish, 0.18 * S],
        [L.rDish * 0.94, 0.18 * S],
        [0.30 * S, 0.075 * S],
        [0.12 * S, 0.03 * S],
        [0, 0.02 * S]
    ];
    const dishGeo = makeLatheProfile(dishProfile, 24);
    dishGeo.rotateX(Math.PI * 0.5);
    const mainDish = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matDish));
    mainDish.position.set(0, 0, 0.04 * S);
    dishOffset.add(mainDish);
    dishGeo.dispose();

    const dishRimGeo = new THREE.TorusGeometry(L.rDish * 0.98, 0.020 * S, 8, 24);
    const dishRim = makeMesh('radar_dish_rim', dishRimGeo, matBrassRotor);
    dishRim.position.set(0, 0, 0.205 * S);
    dishOffset.add(dishRim);
    dishRimGeo.dispose();

    const feedPos = [0, 0, L.feedZ];
    for (let s = 0; s < 3; s++) {
        const a = (s / 3) * Math.PI * 2 + Math.PI * 0.5;
        const pStart = [Math.cos(a) * L.rDish * 0.82, Math.sin(a) * L.rDish * 0.82, 0.15 * S];
        makeStrutBetween(`radar_feed_strut_${s + 1}`, pStart, feedPos, [0.016 * S, 0.012 * S], matRotor, { embed: 0.02 * S, parent: dishOffset });
    }

    const feedHornGeo = makeLatheProfile([
        [0, -0.06 * S],
        [0.065 * S, -0.06 * S],
        [0.052 * S, 0.04 * S],
        [0.080 * S, 0.08 * S],
        [0, 0.08 * S]
    ], 14);
    feedHornGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('radar_feed_horn', feedHornGeo, matBrassRotor));
    feedHorn.position.set(0, 0, L.feedZ);
    dishOffset.add(feedHorn);
    feedHornGeo.dispose();

    const feedCore = makeMesh('radar_emitter_core', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false);
    feedCore.position.set(0, 0, L.feedZ + 0.065 * S);
    dishOffset.add(feedCore);

    const feedDome = makeMesh('radar_emitter_lens', new THREE.SphereGeometry(0.062 * S, 12, 10), matGlass, false);
    feedDome.position.set(0, 0, L.feedZ + 0.065 * S);
    dishOffset.add(feedDome);

    const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.08 * S, 0.05 * S, 0.012 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const dipoleWing = makeMesh(`radar_dipole_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matRotor);
        dipoleWing.position.set(sgn * (L.rDish + 0.08 * S), 0, 0.14 * S);
        dishOffset.add(dipoleWing);
    }
    wingGeo.dispose();

    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishOffset, [0, 0, L.feedZ + 0.09 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([baseSlab, upperPlinth, pedestal], { name: 'col_radar_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(mainRadome, { name: 'col_radar_dome', type: 'sphere', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_radar_array', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    if (L.hasAuxDome && auxNodes.length > 0) {
        addAutoCollider(auxNodes, { name: 'col_radar_aux', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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