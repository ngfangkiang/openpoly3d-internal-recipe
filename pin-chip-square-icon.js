// Asset: pin_chip_square_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'pin_chip_square_icon',
    name: 'Pin Chip Square Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'chip', 'microchip', 'cpu', 'hardware', 'tech', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silicon_cobalt', options: ['silicon_cobalt', 'obsidian_gold', 'ceramic_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.20, min: 0.14, max: 0.28, step: 0.02 },
        pinsPerSide: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Silicon Cobalt CPU',
            values: { colorway: 'silicon_cobalt', accentColor: '', extrudeDepth: 0.20, pinsPerSide: 4, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim 12-Pin Ceramic',
            values: { colorway: 'ceramic_mint', accentColor: '', extrudeDepth: 0.14, pinsPerSide: 3, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Flagship 20-Pin Gold',
            values: { colorway: 'obsidian_gold', accentColor: '', extrudeDepth: 0.28, pinsPerSide: 5, hasOrbitRing: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Telemetry Core',
            values: { colorway: 'silicon_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.20, pinsPerSide: 5, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Obsidian Die',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', extrudeDepth: 0.24, pinsPerSide: 4, hasOrbitRing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cloud_server_cube_icon', 'circuit_gear_badge_icon', 'shield_lock_square_icon', 'quantum_core_cube_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeFaceted, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silicon_cobalt', 'obsidian_gold', 'ceramic_mint'], 'silicon_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.28, 0.20);
    const pinsPerSide = clampInt(options.pinsPerSide, 3, 5, 4);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, pinsPerSide, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        silicon_cobalt: { body: '#2B3444', bezel: '#C4D0DE', pins: '#D4A24C', plinth: '#1E232C', glow: '#00E5FF' },
        obsidian_gold: { body: '#232428', bezel: '#3A414A', pins: '#E0B052', plinth: '#1A1816', glow: '#FF9E2C' },
        ceramic_mint: { body: '#E6F1ED', bezel: '#3B8C5A', pins: '#B8C4D0', plinth: '#242E34', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.silicon_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const chipSize = 0.64 * S;
    const pinLen = 0.095 * S;
    const plinthH = 0.15 * S;
    const chipY = plinthH + 0.175 * S + chipSize * 0.5;
    const chipD = extrudeDepth * S;

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH,
        plinthD: 0.58 * S,
        chipSize,
        chipD,
        chipY,
        pinLen,
        pinW: (pinsPerSide >= 5 ? 0.044 : 0.054) * S,
        pinD: Math.min(0.068 * S, chipD * 0.42),
        pinsPerSide,
        rRing: 0.52 * S,
        rNode: 0.032 * S,
        rStud: 0.018 * S
    });

    const matBody = makeMat('mat_chip_body', 'primary_surface', {
        color: pal.body, roughness: 0.38, metalness: 0.12, hdrClearcoat: 0.55, microKind: 'panel_lines'
    });
    const matBezel = makeMat('mat_chip_bezel', 'secondary_trim', {
        color: pal.bezel, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.88
    });
    const matPins = makeMat('mat_chip_pins', 'metal_hardware', {
        color: pal.pins, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_chip_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_chip_glass', 'glass_clear', {
        color: '#9BE4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_chip_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silicon_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chip_body) matByName.mat_chip_body.color.set(p.body);
        if (matByName.mat_chip_bezel) matByName.mat_chip_bezel.color.set(p.bezel);
        if (matByName.mat_chip_pins) matByName.mat_chip_pins.color.set(p.pins);
        if (matByName.mat_chip_plinth) matByName.mat_chip_plinth.color.set(p.plinth);
        if (matByName.mat_chip_glow) {
            matByName.mat_chip_glow.color.set(g);
            setDayEmissive(matByName.mat_chip_glow, g, 0.38);
            setNightEmissive(matByName.mat_chip_glow, g, 1.55);
        }
    });

    // 1. Plinth Base & Front Spec Plaque
    const plinth = markNamedPart(makeMesh('chip_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthDeck = makeMesh('chip_plinth_deck', makeRoundedBox(L.plinthW * 0.86, 0.024 * S, L.plinthD * 0.82, 0.012 * S, 2, roleProfile.smoothness), matBezel);
    plinthDeck.position.set(0, L.plinthH + 0.004 * S, 0);
    animGroup.add(plinthDeck);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`chip_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPins);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh('chip_plaque_bezel', makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6), matBezel));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const totalPins = L.pinsPerSide * 4;
    const matPlaque = makeCanvasDecal('mat_chip_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F141D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(46, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F4F8FC';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`CPU // QFN-${totalPins}`, 82, h * 0.48, w - 110);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(82, h * 0.72, w * 0.46, 10);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('chip_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.066 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 2. Rear Cantilever Stand (leaves all bottom IC pins completely unobstructed)
    const rearArmZ = -L.chipD * 0.5 - 0.085 * S;
    const baseMount = makeMesh('chip_stand_base_collar', makeRoundedBox(0.20 * S, 0.044 * S, 0.16 * S, 0.014 * S, 2, roleProfile.smoothness), matBezel);
    baseMount.position.set(0, L.plinthH + 0.022 * S, rearArmZ);
    animGroup.add(baseMount);

    const rearBoss = markNamedPart(makeMesh('chip_rear_mount_boss', makeRoundedBox(0.20 * S, 0.16 * S, 0.08 * S, 0.018 * S, 2, roleProfile.smoothness), matBezel));
    rearBoss.position.set(0, L.chipY - 0.10 * S, -L.chipD * 0.5 - 0.024 * S);
    animGroup.add(rearBoss);

    makeStrutBetween('chip_stand_riser', [0, L.plinthH + 0.02 * S, rearArmZ], [0, L.chipY - 0.10 * S, rearArmZ + 0.02 * S], [0.052 * S, 0.044 * S], matBezel, {
        embed: 0.02 * S, radialSeg: 10, parent: animGroup
    });
    makeStrutBetween('chip_stand_bridge', [0, L.chipY - 0.10 * S, rearArmZ + 0.015 * S], [0, L.chipY - 0.10 * S, -L.chipD * 0.5 + 0.01 * S], [0.042 * S, 0.042 * S], matBezel, {
        embed: 0.018 * S, radialSeg: 10, parent: animGroup
    });

    // 3. Primary Square Chip Body (3-Layer Sandwich: Carrier -> Recess -> Circuit Plate -> Core Die)
    const chipOuter = markNamedPart(makeMesh('chip_outer_carrier', makeRoundedBox(L.chipSize, L.chipSize, L.chipD, 0.072 * S, 3, 2.6), matBody));
    chipOuter.position.set(0, L.chipY, 0);
    animGroup.add(chipOuter);

    const chipFrontBezel = markNamedPart(makeMesh('chip_front_recess', makeRecessedPanel(L.chipSize * 0.80, L.chipSize * 0.80, 0.048 * S, 0.042 * S, 0.032 * S, 0.008 * S), matBezel));
    chipFrontBezel.position.set(0, L.chipY, L.chipD * 0.5 - 0.012 * S);
    animGroup.add(chipFrontBezel);

    const circuitPlate = makeMesh('chip_circuit_plate', makeRoundedBox(L.chipSize * 0.64, L.chipSize * 0.64, 0.022 * S, 0.014 * S, 2, 2.5), matPlinth);
    circuitPlate.position.set(0, L.chipY, L.chipD * 0.5 - 0.004 * S);
    animGroup.add(circuitPlate);

    const matCircuitDecal = makeCanvasDecal('mat_chip_circuit_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const step = 44;
        for (let i = -2; i <= 2; i++) {
            const off = i * step;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + off, 26);
            ctx2d.lineTo(cx + off, cy - 84);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(cx + off, h - 26);
            ctx2d.lineTo(cx + off, cy + 84);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(26, cy + off);
            ctx2d.lineTo(cx - 84, cy + off);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(w - 26, cy + off);
            ctx2d.lineTo(cx + 84, cy + off);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.moveTo(42, 42);
        ctx2d.lineTo(86, 42);
        ctx2d.lineTo(42, 86);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 512, height: 512, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('chip_circuit_traces', circuitPlate, matCircuitDecal, [L.chipSize * 0.58, L.chipSize * 0.58], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Central Silicon Die Frame + Animated Energy Core + Optical Glass Cover
    const dieFrame = markNamedPart(makeMesh('chip_die_frame', makeRecessedPanel(L.chipSize * 0.38, L.chipSize * 0.38, 0.036 * S, 0.028 * S, 0.022 * S, 0.006 * S), matPins));
    dieFrame.position.set(0, L.chipY, L.chipD * 0.5 + 0.012 * S);
    animGroup.add(dieFrame);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chipY, L.chipD * 0.5 + 0.026 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
    }));
    const dieGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.125 * S, 0.125 * S, 0.036 * S, 0.018 * S, 2, 2.4)));
    const coreDie = makeMesh('chip_core_die', dieGeo, matGlow, false);
    corePivot.add(coreDie);

    const dieGlass = makeMesh('chip_die_glass', makeRoundedBox(L.chipSize * 0.32, L.chipSize * 0.32, 0.012 * S, 0.005 * S, 2, 2.4), matGlass, false);
    dieGlass.position.set(0, L.chipY, L.chipD * 0.5 + 0.046 * S);
    animGroup.add(dieGlass);

    // Pin-1 Asymmetric Orientation Marker (top-left corner) + 4 Corner Fasteners
    const pin1Marker = markNamedPart(makeMesh('chip_pin1_marker', new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.018 * S, 12), matPins));
    pin1Marker.rotation.x = Math.PI * 0.5;
    pin1Marker.position.set(-L.chipSize * 0.33, L.chipY + L.chipSize * 0.33, L.chipD * 0.5 + 0.012 * S);
    animGroup.add(pin1Marker);

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`chip_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matPins);
            stud.position.set(sx * (L.chipSize * 0.42), L.chipY + sy * (L.chipSize * 0.42), L.chipD * 0.5 + 0.004 * S);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // 4. Four-Sided Sculpted Metallic Lead Pins (12 / 16 / 20 pins via pinsPerSide)
    const pinSpan = L.chipSize * 0.62;
    const pinStep = L.pinsPerSide > 1 ? pinSpan / (L.pinsPerSide - 1) : 0;
    const pinEmbed = 0.026 * S;
    const hPinGeo = makeRoundedBox(L.pinLen + pinEmbed, L.pinW, L.pinD, 0.010 * S, 2, 2.5);
    const vPinGeo = makeRoundedBox(L.pinW, L.pinLen + pinEmbed, L.pinD, 0.010 * S, 2, 2.5);
    const hPinOffset = L.chipSize * 0.5 + (L.pinLen - pinEmbed) * 0.5;
    const vPinOffset = L.chipSize * 0.5 + (L.pinLen - pinEmbed) * 0.5;

    for (let i = 0; i < L.pinsPerSide; i++) {
        const t = -pinSpan * 0.5 + i * pinStep;
        const idx = i + 1;

        const pinL = makeMesh(`chip_pin_left_${idx}`, hPinGeo, matPins);
        pinL.position.set(-hPinOffset, L.chipY + t, 0);
        const pinR = makeMesh(`chip_pin_right_${idx}`, hPinGeo, matPins);
        pinR.position.set(hPinOffset, L.chipY + t, 0);
        const pinT = makeMesh(`chip_pin_top_${idx}`, vPinGeo, matPins);
        pinT.position.set(t, L.chipY + vPinOffset, 0);
        const pinB = makeMesh(`chip_pin_bottom_${idx}`, vPinGeo, matPins);
        pinB.position.set(t, L.chipY - vPinOffset, 0);
        animGroup.add(pinL, pinR, pinT, pinB);
    }
    hPinGeo.dispose();
    vPinGeo.dispose();

    // 5. Rear Heatsink Bay & Cooling Fins (BACK 3/4 Polish)
    const rearBay = makeMesh('chip_rear_heatsink_bay', makeRecessedPanel(L.chipSize * 0.68, L.chipSize * 0.44, 0.042 * S, 0.032 * S, 0.026 * S, 0.006 * S), matPlinth);
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.chipY + 0.08 * S, -L.chipD * 0.5 + 0.012 * S);
    animGroup.add(rearBay);

    const finGeo = makeRoundedBox(L.chipSize * 0.54, 0.022 * S, 0.030 * S, 0.006 * S, 2, 2.4);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`chip_rear_fin_${f + 1}`, finGeo, matPins);
        fin.position.set(0, L.chipY + (0.02 + f * 0.062) * S, -L.chipD * 0.5 - 0.006 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 6. Optional Orbiting Telemetry Ring & Data Nodes
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.chipY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringTiltGroup = new THREE.Group();
        ringTiltGroup.name = 'chip_orbit_tilt_offset';
        ringTiltGroup.rotation.set(0.42, 0, -0.26);
        ringPivot.add(ringTiltGroup);

        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.017 * S, 8, 28);
        const ringMesh = makeMesh('chip_orbit_ring', ringGeo, matBezel);
        ringTiltGroup.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rNode, 0)));
        for (const [idx, ang] of [0.35, Math.PI + 0.35].entries()) {
            const nodeMesh = makeMesh(`chip_orbit_node_${idx + 1}`, nodeGeo, matGlow, false);
            nodeMesh.position.set(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0);
            ringTiltGroup.add(nodeMesh);
        }
        nodeGeo.dispose();
    }

    // 7. Standard Socket & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.chipY + L.chipSize * 0.5 + L.pinLen + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_pin_chip_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}