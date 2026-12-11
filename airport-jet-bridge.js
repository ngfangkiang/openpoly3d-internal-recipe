// Asset: airport_jet_bridge | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Articulated passenger boarding bridge with rotunda slew pivot, telescoping tunnel, drive bogie & docking cab.
// Pivot: bottom-center | Rig: rotary_mechanism (16C_precision_machinery)

export const meta = {
    id: 'airport_jet_bridge',
    name: 'Airport Jet Bridge',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'telescoping_bridge', 'pipe_ports'],
    sceneTags: ['airport', 'jet_bridge', 'aerobridge', 'aviation', 'terminal', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'airline_white', options: ['airline_white', 'titanium_glass', 'apron_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extendAmount: { type: 'number', group: 'proportion', default: 0.4, min: 0.0, max: 1.0, step: 0.1 },
        windowStyle: { type: 'select', group: 'structure', default: 'panoramic', options: ['panoramic', 'corrugated'] },
        hasServiceStairs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'International Glass Gate', values: { colorway: 'airline_white', accentColor: '', extendAmount: 0.4, windowStyle: 'panoramic', hasServiceStairs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Retracted Apron Bridge', values: { colorway: 'apron_amber', accentColor: '', extendAmount: 0.0, windowStyle: 'corrugated', hasServiceStairs: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Full-Span Widebody Gate', values: { colorway: 'titanium_glass', accentColor: '', extendAmount: 1.0, windowStyle: 'panoramic', hasServiceStairs: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Docking Operations', values: { colorway: 'airline_white', accentColor: '#00E5FF', extendAmount: 0.6, windowStyle: 'panoramic', hasServiceStairs: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cargo Ribbed Aerobridge', values: { colorway: 'apron_amber', accentColor: '#FF9E2C', extendAmount: 0.7, windowStyle: 'corrugated', hasServiceStairs: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['airport_pushback_tug', 'airport_baggage_loader', 'airport_control_tower', 'airport_fuel_bowser'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        buildVehicleWheel, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['airline_white', 'titanium_glass', 'apron_amber'], 'airline_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.4);
    const windowStyle = pick(options.windowStyle, ['panoramic', 'corrugated'], 'panoramic');
    const hasServiceStairs = options.hasServiceStairs !== undefined ? Boolean(options.hasServiceStairs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, extendAmount, windowStyle, hasServiceStairs, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        airline_white: { body: '#E8EEF4', trim: '#394350', stripe: '#2F6FD6', hazard: '#E8A825', metal: '#B8C4D0', glow: '#FF9E2C' },
        titanium_glass: { body: '#B8C2CC', trim: '#2E3642', stripe: '#00A3C4', hazard: '#E59A20', metal: '#DCE4EC', glow: '#00E5FF' },
        apron_amber: { body: '#D9DCE0', trim: '#343A44', stripe: '#D96B27', hazard: '#F0B429', metal: '#A6B2BE', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.airline_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rotZ: -3.20 * S,
        deckY: 2.65 * S,
        tunnelH: 1.95 * S,
        rRotunda: 1.16 * S,
        tunALen: 3.40 * S,
        tunAW: 1.88 * S,
        tunBLen: 3.45 * S,
        tunBW: 1.66 * S,
        tunBH: 1.79 * S,
        maxSlide: 1.55 * S,
        extendOffset: 1.55 * S * extendAmount,
        bogieZ: 1.42 * S,
        rWheel: 0.42 * S,
        tireW: 0.28 * S,
        colHalfX: 0.96 * S,
        cabZ: 2.38 * S,
        rCab: 1.04 * S
    });

    const matBody = makeMat('mat_jb_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.34, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_jb_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_jb_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_jb_rotor', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matStripe = makeMat('mat_jb_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.40, metalness: 0.10
    });
    const matHazard = makeMat('mat_jb_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.42, metalness: 0.08
    });
    const matRubber = makeMat('mat_jb_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTire = makeMat('mat_jb_tire', 'secondary_trim', {
        color: '#22262C', roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_jb_rim', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matConcrete = makeMat('mat_jb_concrete', 'stone_mineral', {
        color: '#6A717B', roughness: 0.90, metalness: 0.02
    });
    const matGlass = makeMat('mat_jb_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_jb_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCabinGlow = makeMat('mat_jb_cabin_glow', 'emissive_core', {
        color: '#FFF2D6', roughness: 0.18, metalness: 0.05,
        emissive: '#FFE4B5', emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: '#FFE4B5', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFE4B5', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.airline_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_jb_body) matByName.mat_jb_body.color.set(p.body);
        if (matByName.mat_jb_trim) matByName.mat_jb_trim.color.set(p.trim);
        if (matByName.mat_jb_stripe) matByName.mat_jb_stripe.color.set(p.stripe);
        if (matByName.mat_jb_hazard) matByName.mat_jb_hazard.color.set(p.hazard);
        if (matByName.mat_jb_metal) matByName.mat_jb_metal.color.set(p.metal);
        if (matByName.mat_jb_rotor) matByName.mat_jb_rotor.color.set(p.metal);
        if (matByName.mat_jb_beacon) {
            matByName.mat_jb_beacon.color.set(g);
            setDayEmissive(matByName.mat_jb_beacon, g, 0.30);
            setNightEmissive(matByName.mat_jb_beacon, g, 1.65);
        }
        if (matByName.mat_jb_cabin_glow) {
            setDayEmissive(matByName.mat_jb_cabin_glow, '#FFE4B5', 0.12);
            setNightEmissive(matByName.mat_jb_cabin_glow, '#FFE4B5', 1.15);
        }
    });

    const matGateSign = makeCanvasDecal('mat_jb_gate_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, 0, w, h * 0.22);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, h * 0.82, w, h * 0.18);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 72px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GATE B12', w * 0.5, h * 0.54, w * 0.86);
    }, {
        width: 512, height: 192,
        dayEmissive: '#DCE8F5', dayEmissiveIntensity: 0.12,
        nightEmissive: '#DCE8F5', nightEmissiveIntensity: 0.75
    });

    const matHazardStripe = makeCanvasDecal('mat_jb_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E8A825';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1D2128';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 32, 0);
            ctx2d.lineTo(i + 32 - h, h);
            ctx2d.lineTo(i - h, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 128, roughness: 0.48 });

    const matDockDisplay = makeCanvasDecal('mat_jb_dock_hud', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.font = 'bold 48px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DOCK READY', w * 0.5, h * 0.36, w * 0.82);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 36px monospace';
        ctx2d.fillText('A350 / B787', w * 0.5, h * 0.72, w * 0.82);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    // ---- 1. Static Terminal Pedestal & Rear Vestibule ----
    const baseGroup = makeGroup('rotunda_static_base');
    animGroup.add(baseGroup);

    const plinth = markNamedPart(makeMesh('jb_pedestal_plinth', makeRoundedBox(2.20 * S, 0.34 * S, 2.20 * S, 0.05 * S, 2, 2.5), matConcrete));
    plinth.position.set(0, 0.17 * S, L.rotZ);
    baseGroup.add(plinth);

    const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.30 * S], [0.78 * S, 0.30 * S], [0.78 * S, 0.46 * S],
        [0.58 * S, 0.56 * S], [0.54 * S, 2.22 * S],
        [0.84 * S, 2.34 * S], [0.88 * S, 2.52 * S], [0, 2.52 * S]
    ], 18));
    const pedCol = markNamedPart(makeMesh('jb_rotunda_column', colGeo, matTrim));
    pedCol.position.set(0, 0, L.rotZ);
    baseGroup.add(pedCol);
    colGeo.dispose();

    const gussetGeo = makeRoundedBox(0.14 * S, 0.74 * S, 0.34 * S, 0.02 * S, 1, 2.4);
    for (let gi = 0; gi < 4; gi++) {
        const ang = gi * Math.PI * 0.5 + Math.PI * 0.25;
        const gus = makeMesh(`jb_column_gusset_${gi + 1}`, gussetGeo, matMetal);
        gus.position.set(Math.sin(ang) * 0.66 * S, 0.66 * S, L.rotZ + Math.cos(ang) * 0.66 * S);
        gus.rotation.y = ang;
        baseGroup.add(gus);
    }
    gussetGeo.dispose();

    const pwrBox = makeMesh('jb_hydraulic_power_pack', makeRoundedBox(0.52 * S, 0.68 * S, 0.44 * S, 0.03 * S, 2, 2.5), matHazard);
    pwrBox.position.set(-0.68 * S, 1.18 * S, L.rotZ - 0.18 * S);
    baseGroup.add(pwrBox);

    const vestBody = markNamedPart(makeMesh('jb_terminal_vestibule', makeRoundedBox(1.86 * S, L.tunnelH + 0.16 * S, 1.05 * S, 0.05 * S, 2, 2.5), matBody));
    vestBody.position.set(0, L.deckY + L.tunnelH * 0.5, L.rotZ - 1.28 * S);
    baseGroup.add(vestBody);

    const vestDoor = makeMesh('jb_terminal_portal', makeRecessedPanel(1.26 * S, 1.56 * S, 0.34 * S, 0.14 * S, 0.22 * S, 0.03 * S, { upAxis: '-z' }), matTrim);
    vestDoor.position.set(0, L.deckY + L.tunnelH * 0.48, L.rotZ - 1.72 * S);
    baseGroup.add(vestDoor);

    const vestCollar = makeMesh('jb_terminal_collar', makeRoundedBox(1.96 * S, L.tunnelH + 0.24 * S, 0.16 * S, 0.03 * S, 1, 2.5), matRubber);
    vestCollar.position.set(0, L.deckY + L.tunnelH * 0.5, L.rotZ - 1.78 * S);
    baseGroup.add(vestCollar);

    // ---- 2. Rotunda Slew Pivot & Tunnel A ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.deckY, L.rotZ], {
        role: 'rotunda_slew', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-45, 45] }
    }));

    const rotDrumGeo = makeLatheProfile([
        [0, -0.18 * S], [L.rRotunda, -0.18 * S], [L.rRotunda, 0.32 * S],
        [L.rRotunda - 0.08 * S, 0.36 * S], [L.rRotunda - 0.08 * S, L.tunnelH - 0.24 * S],
        [L.rRotunda, L.tunnelH - 0.20 * S], [L.rRotunda, L.tunnelH + 0.22 * S], [0, L.tunnelH + 0.22 * S]
    ], 22);
    turretYawPivot.add(markNamedPart(makeMesh('jb_rotunda_drum', rotDrumGeo, matBody)));
    rotDrumGeo.dispose();

    const rotGlassGeo = new THREE.CylinderGeometry(L.rRotunda - 0.01 * S, L.rRotunda - 0.01 * S, L.tunnelH - 0.62 * S, 22, 1, true);
    const rotGlass = makeMesh('jb_rotunda_glass', rotGlassGeo, matGlass, false);
    rotGlass.position.set(0, L.tunnelH * 0.5 + 0.04 * S, 0);
    turretYawPivot.add(rotGlass);
    rotGlassGeo.dispose();

    const rotRingGeo = makeLatheProfile([[L.rRotunda - 0.04 * S, 0], [L.rRotunda + 0.06 * S, 0], [L.rRotunda + 0.06 * S, 0.14 * S], [L.rRotunda - 0.04 * S, 0.14 * S]], 22);
    const rotRingBot = makeMesh('jb_rotunda_ring_bot', rotRingGeo, matTrim);
    rotRingBot.position.set(0, -0.16 * S, 0);
    const rotRingTop = makeMesh('jb_rotunda_ring_top', rotRingGeo, matTrim);
    rotRingTop.position.set(0, L.tunnelH + 0.08 * S, 0);
    turretYawPivot.add(rotRingBot, rotRingTop);
    rotRingGeo.dispose();

    // Roof HVAC Unit + Spinning Cooling Fan (rotor_pivot)
    const hvacY = L.tunnelH + 0.20 * S;
    const hvacBox = markNamedPart(makeMesh('jb_roof_hvac_unit', makeRoundedBox(1.18 * S, 0.42 * S, 1.18 * S, 0.05 * S, 2, 2.5), matTrim));
    hvacBox.position.set(0, hvacY + 0.21 * S, 0);
    turretYawPivot.add(hvacBox);

    const shroudGeo = makeLatheProfile([
        [0.34 * S, 0], [0.44 * S, 0], [0.44 * S, 0.14 * S], [0.36 * S, 0.14 * S], [0.36 * S, 0.02 * S], [0.34 * S, 0.02 * S]
    ], 18);
    const fanShroud = makeMesh('jb_hvac_fan_shroud', shroudGeo, matMetal);
    fanShroud.position.set(0, hvacY + 0.40 * S, 0);
    turretYawPivot.add(fanShroud);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, hvacY + 0.47 * S, 0], {
        role: 'hvac_fan', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([[0, -0.05 * S], [0.11 * S, -0.05 * S], [0.11 * S, 0.05 * S], [0, 0.05 * S]], 12);
    rotorPivot.add(makeMesh('jb_hvac_fan_hub', fanHubGeo, matTrim));
    fanHubGeo.dispose();
    const bladeGeo = makeRoundedBox(0.28 * S, 0.022 * S, 0.095 * S, 0.008 * S, 1, 2.5);
    for (let bi = 0; bi < 5; bi++) {
        const ang = (bi / 5) * Math.PI * 2;
        const blade = makeMesh(`jb_hvac_blade_${bi + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * 0.20 * S, 0, Math.sin(ang) * 0.20 * S);
        blade.rotation.set(0.26, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // Tunnel A (Outer Fixed Section)
    const tunAZ = 2.42 * S;
    const tunAFloor = markNamedPart(makeMesh('jb_tunnel_a_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.tunAW, 0.26 * S, L.tunALen, 0.04 * S, 2, 2.5)), matTrim));
    tunAFloor.position.set(0, -0.11 * S, tunAZ);
    const tunARoof = markNamedPart(makeMesh('jb_tunnel_a_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.tunAW, 0.22 * S, L.tunALen, 0.04 * S, 2, 2.5)), matBody));
    tunARoof.position.set(0, L.tunnelH + 0.09 * S, tunAZ);
    const tunAGlow = makeMesh('jb_tunnel_a_ceiling_light', makeRoundedBox(0.42 * S, 0.05 * S, L.tunALen - 0.40 * S, 0.015 * S, 1, 2.4), matCabinGlow, false);
    tunAGlow.position.set(0, L.tunnelH - 0.04 * S, tunAZ);
    turretYawPivot.add(tunAFloor, tunARoof, tunAGlow);

    // Tunnel A Side Walls (Panoramic vs Corrugated)
    const buildTunnelWalls = (parentNode, prefix, halfW, wallH, segLen, zCenter, isPanoramic, addDecals) => {
        const wallX = halfW - 0.06 * S;
        if (isPanoramic) {
            const sillGeo = makeRoundedBox(0.11 * S, 0.56 * S, segLen - 0.08 * S, 0.02 * S, 1, 2.5);
            const hdrGeo = makeRoundedBox(0.11 * S, 0.28 * S, segLen - 0.08 * S, 0.02 * S, 1, 2.5);
            const glassGeo = makeRoundedBox(0.04 * S, wallH - 0.80 * S, segLen - 0.24 * S, 0.008 * S, 1, 2.4);
            const postGeo = makeRoundedBox(0.13 * S, wallH, 0.11 * S, 0.02 * S, 1, 2.5);
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const sill = makeMesh(`${prefix}_sill_${tag}`, sillGeo, matBody);
                sill.position.set(sgn * wallX, 0.28 * S, zCenter);
                const hdr = makeMesh(`${prefix}_header_${tag}`, hdrGeo, matBody);
                hdr.position.set(sgn * wallX, wallH - 0.14 * S, zCenter);
                const glass = makeMesh(`${prefix}_glass_${tag}`, glassGeo, matGlass, false);
                glass.position.set(sgn * (wallX - 0.01 * S), 0.56 * S + (wallH - 0.84 * S) * 0.5, zCenter);
                parentNode.add(sill, hdr, glass);
                for (let pi = 0; pi < 4; pi++) {
                    const pz = zCenter - segLen * 0.45 + (pi / 3) * (segLen * 0.90);
                    const post = makeMesh(`${prefix}_mullion_${tag}_${pi + 1}`, postGeo, matTrim);
                    post.position.set(sgn * (wallX + 0.01 * S), wallH * 0.5, pz);
                    parentNode.add(post);
                }
                if (addDecals) {
                    mountSurfaceDecal(`${prefix}_sign_${tag}`, sill, matGateSign, [1.22 * S, 0.44 * S], {
                        face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.006 * S, parent: parentNode
                    });
                }
            }
            sillGeo.dispose(); hdrGeo.dispose(); glassGeo.dispose(); postGeo.dispose();
        } else {
            const wallGeo = makeRoundedBox(0.11 * S, wallH, segLen - 0.08 * S, 0.02 * S, 1, 2.5);
            const ribGeo = makeRoundedBox(0.05 * S, wallH - 0.14 * S, 0.08 * S, 0.012 * S, 1, 2.4);
            const stripeGeo = makeRoundedBox(0.04 * S, 0.22 * S, segLen - 0.16 * S, 0.01 * S, 1, 2.4);
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                const wall = makeMesh(`${prefix}_wall_${tag}`, wallGeo, matBody);
                wall.position.set(sgn * wallX, wallH * 0.5, zCenter);
                const stripe = makeMesh(`${prefix}_stripe_${tag}`, stripeGeo, matStripe);
                stripe.position.set(sgn * (wallX + 0.05 * S), 0.52 * S, zCenter);
                parentNode.add(wall, stripe);
                for (let ri = 0; ri < 5; ri++) {
                    const rz = zCenter - segLen * 0.42 + (ri / 4) * (segLen * 0.84);
                    const rib = makeMesh(`${prefix}_rib_${tag}_${ri + 1}`, ribGeo, matTrim);
                    rib.position.set(sgn * (wallX + 0.055 * S), wallH * 0.5, rz);
                    parentNode.add(rib);
                }
                if (addDecals) {
                    mountSurfaceDecal(`${prefix}_sign_${tag}`, wall, matGateSign, [1.28 * S, 0.46 * S], {
                        face: sgn > 0 ? '+x' : '-x', offsetUV: [0, 0.34 * S], surfaceOffset: 0.008 * S, parent: parentNode
                    });
                }
            }
            wallGeo.dispose(); ribGeo.dispose(); stripeGeo.dispose();
        }
    };

    buildTunnelWalls(turretYawPivot, 'jb_tun_a', L.tunAW * 0.5, L.tunnelH, L.tunALen, tunAZ, windowStyle === 'panoramic', true);

    // Under-belly Pre-Conditioned Air (PCA) Duct & Roof Cable Tray on Tunnel A
    const pcaDuctGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, L.tunALen - 0.45 * S], [0, L.tunALen - 0.45 * S]], 12);
    pcaDuctGeo.rotateX(Math.PI * 0.5);
    const pcaDuct = makeMesh('jb_pca_air_duct', pcaDuctGeo, matHazard);
    pcaDuct.position.set(-0.46 * S, -0.36 * S, tunAZ - (L.tunALen - 0.45 * S) * 0.5);
    turretYawPivot.add(pcaDuct);
    pcaDuctGeo.dispose();

    const roofTrayA = makeMesh('jb_roof_cable_tray_a', makeRoundedBox(0.32 * S, 0.08 * S, L.tunALen - 0.30 * S, 0.015 * S, 1, 2.4), matMetal);
    roofTrayA.position.set(0.42 * S, L.tunnelH + 0.24 * S, tunAZ);
    turretYawPivot.add(roofTrayA);

    const sealCollarA = makeMesh('jb_telescope_seal_collar', makeRoundedBox(L.tunAW + 0.08 * S, L.tunnelH + 0.34 * S, 0.14 * S, 0.03 * S, 1, 2.5), matRubber);
    sealCollarA.position.set(0, L.tunnelH * 0.5, tunAZ + L.tunALen * 0.5 - 0.02 * S);
    turretYawPivot.add(sealCollarA);

    // ---- 3. Telescoping Inner Tunnel B (prismatic_slide) ----
    const tunnelExtendPivot = markNamedPart(mountPivotAtLocal('tunnel_extend_pivot', turretYawPivot, [0, 0, 3.82 * S], {
        role: 'telescoping_tunnel', kind: 'prismatic_slide', order: 'XYZ',
        axes: ['z'], limitsMeters: { z: [0, L.maxSlide] }, defaultOpenRatio: extendAmount
    }));
    const tunnelOffset = makeOffsetGroup(tunnelExtendPivot, 'tunnel_extend_offset', [0, 0, 0], [0, 0, L.extendOffset]);

    const tunBZ = 0.65 * S;
    const tunBFloor = markNamedPart(makeMesh('jb_tunnel_b_floor', bakeConvexEdgeHighlight(makeRoundedBox(L.tunBW, 0.22 * S, L.tunBLen, 0.035 * S, 2, 2.5)), matTrim));
    tunBFloor.position.set(0, -0.05 * S, tunBZ);
    const tunBRoof = markNamedPart(makeMesh('jb_tunnel_b_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.tunBW, 0.18 * S, L.tunBLen, 0.035 * S, 2, 2.5)), matBody));
    tunBRoof.position.set(0, L.tunBH + 0.11 * S, tunBZ);
    const tunBGlow = makeMesh('jb_tunnel_b_ceiling_light', makeRoundedBox(0.36 * S, 0.045 * S, L.tunBLen - 0.50 * S, 0.012 * S, 1, 2.4), matCabinGlow, false);
    tunBGlow.position.set(0, L.tunBH, tunBZ);
    tunnelOffset.add(tunBFloor, tunBRoof, tunBGlow);

    buildTunnelWalls(tunnelOffset, 'jb_tun_b', L.tunBW * 0.5, L.tunBH, L.tunBLen, tunBZ, windowStyle === 'panoramic', false);

    // ---- 4. Elevating Lift Columns & Twin-Wheel Drive Bogie ----
    const bogieGroup = makeGroup('jb_drive_bogie_group');
    tunnelOffset.add(bogieGroup);

    const yoke = markNamedPart(makeMesh('jb_lift_yoke_beam', bakeConvexEdgeHighlight(makeRoundedBox(2.26 * S, 0.26 * S, 0.58 * S, 0.04 * S, 2, 2.5)), matTrim));
    yoke.position.set(0, -0.24 * S, L.bogieZ);
    bogieGroup.add(yoke);

    const axleY = -L.deckY + L.rWheel;
    const outerColGeo = makeLatheProfile([[0, -1.18 * S], [0.17 * S, -1.18 * S], [0.17 * S, 0.02 * S], [0, 0.02 * S]], 14);
    const innerRodGeo = makeLatheProfile([[0, axleY], [0.115 * S, axleY], [0.115 * S, -1.08 * S], [0, -1.08 * S]], 12);
    const bootGeo = makeLatheProfile([[0.12 * S, -1.26 * S], [0.19 * S, -1.20 * S], [0.12 * S, -1.14 * S], [0.19 * S, -1.08 * S]], 12);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const colOuter = makeMesh(`jb_lift_col_outer_${tag}`, outerColGeo, matBody);
        colOuter.position.set(sgn * L.colHalfX, -0.18 * S, L.bogieZ);
        const colRod = makeMesh(`jb_lift_col_rod_${tag}`, innerRodGeo, matMetal);
        colRod.position.set(sgn * L.colHalfX, 0, L.bogieZ);
        const colBoot = makeMesh(`jb_lift_col_boot_${tag}`, bootGeo, matRubber);
        colBoot.position.set(sgn * L.colHalfX, 0, L.bogieZ);
        bogieGroup.add(colOuter, colRod, colBoot);

        makeStrutBetween(`jb_lift_brace_${tag}`, [sgn * L.colHalfX, -0.96 * S, L.bogieZ], [sgn * 0.52 * S, -0.22 * S, L.bogieZ - 0.56 * S], 0.045 * S, matTrim, { embed: 0.03 * S, parent: bogieGroup });
    }
    outerColGeo.dispose(); innerRodGeo.dispose(); bootGeo.dispose();

    const bogieBeam = markNamedPart(makeMesh('jb_bogie_axle_beam', bakeConvexEdgeHighlight(makeRoundedBox(2.14 * S, 0.28 * S, 0.54 * S, 0.04 * S, 2, 2.5)), matTrim));
    bogieBeam.position.set(0, axleY + 0.04 * S, L.bogieZ);
    bogieGroup.add(bogieBeam);

    const motorBox = makeMesh('jb_bogie_drive_motor', makeRoundedBox(0.68 * S, 0.38 * S, 0.62 * S, 0.05 * S, 2, 2.5), matHazard);
    motorBox.position.set(0, axleY + 0.22 * S, L.bogieZ);
    bogieGroup.add(motorBox);

    const bumperGeo = makeRoundedBox(2.26 * S, 0.16 * S, 0.12 * S, 0.025 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const bTag = sz > 0 ? 'f' : 'b';
        const bumper = makeMesh(`jb_bogie_bumper_${bTag}`, bumperGeo, matHazard);
        bumper.position.set(0, axleY - 0.06 * S, L.bogieZ + sz * 0.34 * S);
        bogieGroup.add(bumper);
        mountSurfaceDecal(`jb_bogie_hazard_${bTag}`, bumper, matHazardStripe, [2.10 * S, 0.12 * S], {
            face: sz > 0 ? '+z' : '-z', surfaceOffset: 0.006 * S, parent: bogieGroup
        });
    }
    bumperGeo.dispose();

    const strobeGeo = new THREE.SphereGeometry(0.068 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const strobe = makeMesh(`jb_bogie_strobe_${sgn > 0 ? 'l' : 'r'}`, strobeGeo, matBeacon, false);
        strobe.position.set(sgn * 0.72 * S, axleY + 0.22 * S, L.bogieZ + 0.22 * S);
        bogieGroup.add(strobe);
    }
    strobeGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, bogieGroup, [sgn * (L.colHalfX + 0.18 * S), axleY, L.bogieZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        buildVehicleWheel(`jb_bogie_wheel_${side}`, wPivot, {
            scale: S, wheelRadius: L.rWheel, tireWidth: L.tireW, side, spokeCount: 6
        }, { tire: matTire, rim: matRim, rotor: matMetal, caliper: matHazard });
    }

    // ---- 5. Optional External Apron Service Stairs ----
    if (hasServiceStairs) {
        const stairX = 1.56 * S;
        const topZ = 1.98 * S;
        const botZ = -0.28 * S;
        const stairTopY = 0.02 * S;
        const stairBotY = -L.deckY + 0.06 * S;

        const landing = markNamedPart(makeMesh('jb_service_stair_landing', makeRoundedBox(1.12 * S, 0.12 * S, 0.72 * S, 0.025 * S, 1, 2.5), matTrim));
        landing.position.set(1.30 * S, stairTopY - 0.06 * S, topZ);
        tunnelOffset.add(landing);

        const footPad = makeMesh('jb_service_stair_pad', makeRoundedBox(0.76 * S, 0.08 * S, 0.42 * S, 0.02 * S, 1, 2.4), matConcrete);
        footPad.position.set(stairX, -L.deckY + 0.04 * S, botZ - 0.10 * S);
        tunnelOffset.add(footPad);

        for (const sxOff of [-0.28 * S, 0.28 * S]) {
            const sTag = sxOff > 0 ? 'out' : 'in';
            makeStrutBetween(`jb_stair_stringer_${sTag}`, [stairX + sxOff, stairTopY - 0.04 * S, topZ - 0.28 * S], [stairX + sxOff, stairBotY, botZ], 0.042 * S, matTrim, { embed: 0.03 * S, parent: tunnelOffset });
            makeStrutBetween(`jb_stair_rail_${sTag}`, [stairX + sxOff, stairTopY + 0.78 * S, topZ - 0.28 * S], [stairX + sxOff, stairBotY + 0.78 * S, botZ], 0.028 * S, matHazard, { embed: 0.02 * S, parent: tunnelOffset });
            makeStrutBetween(`jb_stair_post_top_${sTag}`, [stairX + sxOff, stairTopY - 0.02 * S, topZ - 0.28 * S], [stairX + sxOff, stairTopY + 0.78 * S, topZ - 0.28 * S], 0.026 * S, matHazard, { embed: 0.02 * S, parent: tunnelOffset });
            makeStrutBetween(`jb_stair_post_bot_${sTag}`, [stairX + sxOff, stairBotY - 0.02 * S, botZ], [stairX + sxOff, stairBotY + 0.78 * S, botZ], 0.026 * S, matHazard, { embed: 0.02 * S, parent: tunnelOffset });
        }

        const stepGeo = makeRoundedBox(0.56 * S, 0.055 * S, 0.24 * S, 0.012 * S, 1, 2.4);
        const stepCount = 9;
        for (let si = 0; si < stepCount; si++) {
            const t = (si + 0.5) / stepCount;
            const step = makeMesh(`jb_stair_step_${si + 1}`, stepGeo, matMetal);
            step.position.set(stairX, stairTopY + (stairBotY - stairTopY) * t, (topZ - 0.30 * S) + (botZ - (topZ - 0.30 * S)) * t);
            tunnelOffset.add(step);
        }
        stepGeo.dispose();
    }

    // ---- 6. Aircraft Docking Cab & Pleated Accordion Canopy ----
    const cabYawPivot = markNamedPart(mountPivotAtLocal('cab_yaw_pivot', tunnelOffset, [0, 0, L.cabZ], {
        role: 'docking_cab_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-30, 30] }
    }));

    const cabFloorGeo = makeLatheProfile([[0, -0.14 * S], [L.rCab, -0.14 * S], [L.rCab, 0.14 * S], [0, 0.14 * S]], 20);
    cabYawPivot.add(markNamedPart(makeMesh('jb_cab_turntable', cabFloorGeo, matTrim)));
    cabFloorGeo.dispose();

    const cabShell = markNamedPart(makeMesh('jb_docking_cab_body', bakeConvexEdgeHighlight(makeRoundedBox(1.88 * S, L.tunBH + 0.24 * S, 1.06 * S, 0.08 * S, 2, 2.5)), matBody));
    cabShell.position.set(0, L.tunBH * 0.5 + 0.04 * S, 0.18 * S);
    cabYawPivot.add(cabShell);

    const cabDoor = makeMesh('jb_docking_doorway', makeRecessedPanel(1.24 * S, 1.56 * S, 0.34 * S, 0.12 * S, 0.24 * S, 0.03 * S, { upAxis: '+z' }), matTrim);
    cabDoor.position.set(0, L.tunBH * 0.48, 0.64 * S);
    cabYawPivot.add(cabDoor);

    // Operator Control Pod & Telemetry Screen (+X side of cab)
    const opPod = markNamedPart(makeMesh('jb_operator_console_pod', makeRoundedBox(0.54 * S, 1.38 * S, 0.72 * S, 0.06 * S, 2, 2.5), matTrim));
    opPod.position.set(0.98 * S, 0.86 * S, 0.24 * S);
    cabYawPivot.add(opPod);

    const opGlass = makeMesh('jb_operator_window', makeRoundedBox(0.46 * S, 0.56 * S, 0.08 * S, 0.02 * S, 1, 2.4), matGlass, false);
    opGlass.position.set(0.98 * S, 1.18 * S, 0.59 * S);
    cabYawPivot.add(opGlass);

    mountSurfaceDecal('jb_docking_hud_screen', opPod, matDockDisplay, [0.42 * S, 0.22 * S], {
        face: '+x', offsetUV: [0, 0.24 * S], surfaceOffset: 0.008 * S, parent: cabYawPivot
    });

    // Accordion Rubber Canopy Bellows (4 pleated ribs)
    const ribTopGeo = makeRoundedBox(1.76 * S, 0.18 * S, 0.14 * S, 0.04 * S, 1, 2.4);
    const ribSideGeo = makeRoundedBox(0.18 * S, L.tunBH + 0.14 * S, 0.14 * S, 0.04 * S, 1, 2.4);
    for (let bi = 0; bi < 4; bi++) {
        const bz = 0.76 * S + bi * 0.19 * S;
        const ribTop = makeMesh(`jb_canopy_rib_top_${bi + 1}`, ribTopGeo, matRubber);
        ribTop.position.set(0, L.tunBH + 0.06 * S, bz);
        cabYawPivot.add(ribTop);
        for (const sgn of [-1, 1]) {
            const ribSide = makeMesh(`jb_canopy_rib_${sgn > 0 ? 'l' : 'r'}_${bi + 1}`, ribSideGeo, matRubber);
            ribSide.position.set(sgn * 0.80 * S, L.tunBH * 0.5 + 0.04 * S, bz);
            cabYawPivot.add(ribSide);
        }
    }
    ribTopGeo.dispose(); ribSideGeo.dispose();

    // Cab Brow Floodlights & Laser Alignment Beacon
    const lampGeo = makeRoundedBox(0.24 * S, 0.12 * S, 0.12 * S, 0.02 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const lamp = makeMesh(`jb_cab_floodlight_${sgn > 0 ? 'l' : 'r'}`, lampGeo, matBeacon, false);
        lamp.position.set(sgn * 0.52 * S, L.tunBH + 0.22 * S, 0.74 * S);
        cabYawPivot.add(lamp);
    }
    lampGeo.dispose();

    const cabBeacon = makeMesh('jb_cab_roof_beacon', new THREE.SphereGeometry(0.08 * S, 10, 8), matBeacon, false);
    cabBeacon.position.set(0, L.tunBH + 0.28 * S, 0.20 * S);
    cabYawPivot.add(cabBeacon);

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [0, L.deckY + L.tunnelH * 0.5, L.rotZ - 1.84 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', cabYawPivot, [0, L.tunBH * 0.5, 1.44 * S], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_rotunda_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_bridge_tunnel', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(bogieGroup, { name: 'col_drive_bogie', type: 'box', parentNode: tunnelOffset, layer: 'mechanism' });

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