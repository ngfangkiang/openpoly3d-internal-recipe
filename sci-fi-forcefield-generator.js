// Asset: sci_fi_forcefield_generator | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery (rotary_mechanism) | 1:1 Physical Meters
// Zero-dependency modular recipe; compile via scripts/pack.mjs

export const meta = {
    id: 'sci_fi_forcefield_generator',
    name: 'Sci-Fi Forcefield Generator',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'energy_core', 'pipe_ports', 'forcefield_emitter'],
    sceneTags: ['scifi', 'forcefield', 'generator', 'shield', 'machinery', 'space', 'energy', 'emitter'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_slate', 'titan_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        emitterPylons: { type: 'number', group: 'proportion', default: 3, min: 3, max: 6, step: 1 },
        hasFieldDome: { type: 'boolean', group: 'structure', default: true },
        hasControlConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Aegis Standard',
            values: { colorway: 'orbital_white', accentColor: '', emitterPylons: 3, hasFieldDome: true, hasControlConsole: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Relay',
            values: { colorway: 'tactical_slate', accentColor: '', emitterPylons: 3, hasFieldDome: false, hasControlConsole: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Pylon Citadel Core',
            values: { colorway: 'titan_brass', accentColor: '', emitterPylons: 6, hasFieldDome: true, hasControlConsole: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Overdrive',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', emitterPylons: 4, hasFieldDome: true, hasControlConsole: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tactical 5-Pylon Emitter',
            values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', emitterPylons: 5, hasFieldDome: true, hasControlConsole: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['sci_fi_plasma_conduit', 'sci_fi_cryo_pod', 'sci_fi_defense_turret', 'sci_fi_power_relay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'titan_brass'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const emitterPylons = clampInt(options.emitterPylons, 3, 6, 3);
    const hasFieldDome = options.hasFieldDome !== undefined ? Boolean(options.hasFieldDome) : true;
    const hasControlConsole = options.hasControlConsole !== undefined ? Boolean(options.hasControlConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, emitterPylons, hasFieldDome, hasControlConsole, nightMode, scale: S });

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
        orbital_white: { armor: '#DCE4EC', frame: '#3A414A', metal: '#B8C4D0', rubber: '#252932', glow: '#00E5FF', glass: '#8FD3F4' },
        tactical_slate: { armor: '#4E5866', frame: '#2E333B', metal: '#9AA7B4', rubber: '#1E2229', glow: '#FF9E2C', glass: '#9ACCE8' },
        titan_brass: { armor: '#3B4854', frame: '#2B313A', metal: '#D4A24C', rubber: '#22262D', glow: '#FF3B6B', glass: '#8FD3F4' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        emitterPylons,
        hasFieldDome,
        hasControlConsole,
        rBase: 0.72 * S,
        baseH: 0.16 * S,
        rDeck: 0.60 * S,
        deckH: 0.10 * S,
        rDrum: 0.44 * S,
        drumH: 0.34 * S,
        portY: 0.42 * S,
        rGlass: 0.25 * S,
        chamberBotY: 0.58 * S,
        chamberTopY: 1.32 * S,
        coreY: 0.95 * S,
        rCore: 0.14 * S,
        rInnerRing: 0.34 * S,
        rPylonOrbit: 0.48 * S,
        capBotY: 1.30 * S,
        crownY: 1.54 * S,
        rCrown: 0.36 * S,
        domeRingY: 1.72 * S,
        rOuterRing: 0.48 * S,
        topSocketY: (hasFieldDome ? 1.92 : 1.70) * S,
        rDial: 0.085 * S
    });

    const matRubber = makeMat('mat_ffg_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_ffg_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.32, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_ffg_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matMetal = makeMat('mat_ffg_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorMetal = makeMat('mat_ffg_rotor_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRotorFrame = makeMat('mat_ffg_rotor_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_ffg_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_ffg_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_ffg_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ffg_armor) matByName.mat_ffg_armor.color.set(p.armor);
        if (matByName.mat_ffg_frame) matByName.mat_ffg_frame.color.set(p.frame);
        if (matByName.mat_ffg_rotor_frame) matByName.mat_ffg_rotor_frame.color.set(p.frame);
        if (matByName.mat_ffg_metal) matByName.mat_ffg_metal.color.set(p.metal);
        if (matByName.mat_ffg_rotor_metal) matByName.mat_ffg_rotor_metal.color.set(p.metal);
        if (matByName.mat_ffg_rubber) matByName.mat_ffg_rubber.color.set(p.rubber);
        if (matByName.mat_ffg_glass) matByName.mat_ffg_glass.color.set(p.glass);
        if (matByName.mat_ffg_core) {
            matByName.mat_ffg_core.color.set(g);
            setDayEmissive(matByName.mat_ffg_core, g, 0.45);
            setNightEmissive(matByName.mat_ffg_core, g, 1.65);
        }
        if (matByName.mat_ffg_beacon) {
            matByName.mat_ffg_beacon.color.set(g);
            setDayEmissive(matByName.mat_ffg_beacon, g, 0.30);
            setNightEmissive(matByName.mat_ffg_beacon, g, 1.50);
        }
    });

    const makeOctPoints = (rad) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const ang = (i + 0.5) * (Math.PI / 4);
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPoints(L.rBase), L.baseH, 0.022 * S, { axis: 'y', bevelSegments: 2 }));
    const basePlinth = markNamedPart(makeMesh('ffg_base_plinth', baseGeo, matRubber));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);
    baseGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPoints(L.rDeck), L.deckH, 0.018 * S, { axis: 'y', bevelSegments: 2 }));
    const deckCollar = markNamedPart(makeMesh('ffg_deck_collar', deckGeo, matArmor));
    deckCollar.position.set(0, L.baseH + L.deckH * 0.5 - 0.012 * S, 0);
    animGroup.add(deckCollar);
    deckGeo.dispose();

    const footGeo = makeRoundedBox(0.24 * S, 0.09 * S, 0.22 * S, 0.020 * S, 2, roleProfile.smoothness);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.028 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const cx = Math.cos(ang) * (L.rBase * 0.90);
        const cz = Math.sin(ang) * (L.rBase * 0.90);
        const pad = makeMesh(`ffg_anchor_pad_${i + 1}`, footGeo, matFrame);
        pad.position.set(cx, 0.045 * S, cz);
        pad.rotation.y = -ang;
        animGroup.add(pad);

        const bolt = makeMesh(`ffg_anchor_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(cx, 0.082 * S, cz);
        animGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDrum * 1.04, 0],
        [L.rDrum * 1.04, 0.05 * S],
        [L.rDrum, 0.08 * S],
        [L.rDrum * 0.96, L.drumH - 0.06 * S],
        [L.rDrum * 0.84, L.drumH],
        [0, L.drumH]
    ], 20));
    const lowerDrum = markNamedPart(makeMesh('ffg_lower_drum', drumGeo, matArmor));
    lowerDrum.position.set(0, L.baseH + L.deckH - 0.02 * S, 0);
    animGroup.add(lowerDrum);
    drumGeo.dispose();

    const frontBulkheadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.24 * S, 0.14 * S, 0.020 * S, 2, 2.5));
    const frontBulkhead = markNamedPart(makeMesh('ffg_front_bulkhead', frontBulkheadGeo, matFrame));
    frontBulkhead.position.set(0, L.baseH + L.deckH + 0.13 * S, L.rDrum * 0.88);
    animGroup.add(frontBulkhead);
    frontBulkheadGeo.dispose();

    const matStencil = makeCanvasDecal('mat_ffg_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#F5B82E';
        ctx2d.fillRect(16, 18, w - 32, 30);
        ctx2d.fillStyle = '#181C24';
        for (let x = -30; x < w; x += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 18);
            ctx2d.lineTo(x + 18, 18);
            ctx2d.lineTo(x + 6, 48);
            ctx2d.lineTo(x - 12, 48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HV FIELD GEN', w * 0.5, h * 0.62, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('CLASS IV · 12.4 GW', w * 0.5, h * 0.84, w - 36);
    }, { width: 256, height: 160, roughness: 0.45, metalness: 0.05 });
    mountSurfaceDecal('ffg_hazard_stencil', frontBulkhead, matStencil, [0.30 * S, 0.18 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    const chamberH = L.chamberTopY - L.chamberBotY;
    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rGlass, 0],
        [L.rGlass, chamberH],
        [0, chamberH]
    ], 20);
    const glassChamber = markNamedPart(makeMesh('ffg_containment_glass', glassGeo, matGlass, false));
    glassChamber.position.set(0, L.chamberBotY, 0);
    animGroup.add(glassChamber);
    glassGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.04 * S],
        [0.115 * S, 0.04 * S],
        [0.115 * S, 0.19 * S],
        [0.140 * S, 0.19 * S],
        [0.140 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`ffg_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rDrum * 0.88), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCrown * 0.92, 0],
        [L.rCrown * 1.06, 0.06 * S],
        [L.rCrown * 1.04, 0.14 * S],
        [L.rCrown * 0.82, 0.21 * S],
        [0, 0.21 * S]
    ], 20));
    const upperCap = markNamedPart(makeMesh('ffg_upper_cap', capGeo, matArmor));
    upperCap.position.set(0, L.capBotY, 0);
    animGroup.add(upperCap);
    capGeo.dispose();

    const pylonMountGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.18 * S, 0.018 * S, 2, 2.5);
    const pylonCapGeo = makeRoundedBox(0.12 * S, 0.11 * S, 0.16 * S, 0.016 * S, 2, 2.5);
    const pylonTubeGeo = makeTaperedTube([
        [0, 0.44 * S, 0.42 * S],
        [0, 0.72 * S, L.rPylonOrbit + 0.05 * S],
        [0, 1.12 * S, L.rPylonOrbit + 0.03 * S],
        [0, 1.38 * S, 0.34 * S]
    ], [0.052 * S, 0.044 * S, 0.042 * S, 0.036 * S], { tubularSeg: 14, radialSeg: 8, profile: 'rect', squareness: 0.75, normalHint: [0, 0, 1] });

    for (let i = 0; i < L.emitterPylons; i++) {
        const ang = (i / L.emitterPylons) * Math.PI * 2 + Math.PI / L.emitterPylons;
        const pGroup = new THREE.Group();
        pGroup.rotation.y = ang;

        const arm = makeMesh(`ffg_pylon_rib_${i + 1}`, pylonTubeGeo, matFrame);
        const foot = makeMesh(`ffg_pylon_foot_${i + 1}`, pylonMountGeo, matArmor);
        foot.position.set(0, 0.42 * S, 0.42 * S);
        const head = makeMesh(`ffg_pylon_head_${i + 1}`, pylonCapGeo, matMetal);
        head.position.set(0, 1.38 * S, 0.35 * S);

        pGroup.add(arm, foot, head);
        animGroup.add(pGroup);
    }
    pylonMountGeo.dispose();
    pylonCapGeo.dispose();
    pylonTubeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.85 }
    }));
    const crystalRaw = new THREE.OctahedronGeometry(L.rCore, 0);
    crystalRaw.scale(0.85, 1.75, 0.85);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(crystalRaw));
    const coreCrystal = markNamedPart(makeMesh('ffg_plasma_crystal', crystalGeo, matCore, false));
    corePivot.add(coreCrystal);
    crystalGeo.dispose();

    const coreBandGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.022 * S, 8, 16);
    coreBandGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('ffg_core_equator_band', coreBandGeo, matRotorMetal));
    coreBandGeo.dispose();

    const innerRingPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerRingGeo = new THREE.TorusGeometry(L.rInnerRing, 0.028 * S, 8, 24);
    innerRingGeo.rotateX(Math.PI * 0.5);
    innerRingPivot.add(markNamedPart(makeMesh('ffg_inner_emitter_ring', innerRingGeo, matRotorMetal)));
    innerRingGeo.dispose();

    const innerFinGeo = makeRoundedBox(0.045 * S, 0.14 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const fin = makeMesh(`ffg_inner_fin_${i + 1}`, innerFinGeo, matRotorFrame);
        fin.position.set(Math.sin(ang) * L.rInnerRing, 0, Math.cos(ang) * L.rInnerRing);
        fin.rotation.y = ang;
        innerRingPivot.add(fin);
    }
    innerFinGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.crownY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crownHubGeo = makeLatheProfile([
        [0, -0.05 * S],
        [0.14 * S, -0.05 * S],
        [0.16 * S, 0.02 * S],
        [0.10 * S, 0.11 * S],
        [0, 0.11 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('ffg_crown_hub', crownHubGeo, matRotorFrame)));
    crownHubGeo.dispose();

    const crownRingGeo = new THREE.TorusGeometry(L.rCrown * 0.84, 0.026 * S, 8, 22);
    crownRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('ffg_crown_rotor_ring', crownRingGeo, matRotorMetal));
    crownRingGeo.dispose();

    const vaneGeo = makeRoundedBox(0.28 * S, 0.04 * S, 0.06 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const vane = makeMesh(`ffg_crown_vane_${i + 1}`, vaneGeo, matRotorMetal);
        vane.position.set(Math.cos(ang) * (L.rCrown * 0.44), 0.01 * S, Math.sin(ang) * (L.rCrown * 0.44));
        vane.rotation.y = -ang;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    if (L.hasFieldDome) {
        const outerRingPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.domeRingY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const outerTorusGeo = new THREE.TorusGeometry(L.rOuterRing, 0.032 * S, 10, 28);
        outerTorusGeo.rotateX(Math.PI * 0.5);
        outerRingPivot.add(markNamedPart(makeMesh('ffg_outer_gyro_ring', outerTorusGeo, matRotorMetal)));
        outerTorusGeo.dispose();

        const nodeGeo = makeRoundedBox(0.08 * S, 0.09 * S, 0.11 * S, 0.012 * S, 1, 2.5);
        const tipGeo = new THREE.SphereGeometry(0.034 * S, 8, 6);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            const bx = Math.sin(ang) * L.rOuterRing;
            const bz = Math.cos(ang) * L.rOuterRing;
            const node = makeMesh(`ffg_gyro_nodule_${i + 1}`, nodeGeo, matRotorFrame);
            node.position.set(bx, 0, bz);
            node.rotation.y = ang;
            const tip = makeMesh(`ffg_gyro_emitter_${i + 1}`, tipGeo, matCore, false);
            tip.position.set(Math.sin(ang) * (L.rOuterRing - 0.065 * S), 0.015 * S, Math.cos(ang) * (L.rOuterRing - 0.065 * S));
            outerRingPivot.add(node, tip);
        }
        nodeGeo.dispose();
        tipGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, 0.09 * S],
            [0.24 * S, 0.07 * S],
            [0.36 * S, 0.02 * S],
            [0.38 * S, -0.01 * S],
            [0, -0.01 * S]
        ], 20);
        const fieldLens = makeMesh('ffg_emitter_lens_dome', lensGeo, matGlass, false);
        fieldLens.position.set(0, 0.03 * S, 0);
        outerRingPivot.add(fieldLens);
        lensGeo.dispose();
    }

    const radHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.36 * S, 0.18 * S, 0.024 * S, 2, 2.5));
    const rearRadiator = markNamedPart(makeMesh('ffg_rear_radiator', radHousingGeo, matFrame));
    rearRadiator.position.set(-0.14 * S, L.baseH + L.deckH + 0.18 * S, -L.rDrum * 0.96);
    animGroup.add(rearRadiator);
    radHousingGeo.dispose();

    const finGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.06 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`ffg_cool_fin_${f + 1}`, finGeo, matMetal);
        fin.position.set(-0.14 * S, L.baseH + L.deckH + 0.08 * S + f * 0.068 * S, -L.rDrum * 0.96 - 0.10 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const hoseGeo = makeTaperedTube([
        [-0.30 * S, L.baseH + L.deckH + 0.24 * S, -L.rDrum * 0.96],
        [-0.44 * S, L.baseH + L.deckH + 0.18 * S, -L.rDrum * 0.72],
        [-0.36 * S, L.baseH + 0.06 * S, -L.rDrum * 0.45]
    ], [0.028 * S, 0.028 * S, 0.032 * S], { tubularSeg: 12, radialSeg: 8 });
    animGroup.add(makeMesh('ffg_coolant_hose', hoseGeo, matRubber));
    hoseGeo.dispose();

    const dialGeo = makeLatheProfile([
        [0, 0],
        [L.rDial, 0],
        [L.rDial, 0.05 * S],
        [L.rDial * 0.88, 0.06 * S],
        [0, 0.06 * S]
    ], 16);
    const dialBody = markNamedPart(makeMesh('ffg_pressure_dial', dialGeo, matMetal));
    dialBody.rotation.x = -Math.PI * 0.5;
    dialBody.position.set(0.24 * S, L.baseH + L.deckH + 0.22 * S, -L.rDrum * 0.88);
    animGroup.add(dialBody);
    dialGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_ffg_dial_face', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.15, Math.PI * 0.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.26);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    const dialFaceD = L.rDial * 2 * 0.84;
    mountSurfaceDecal('ffg_pressure_dial_decal', dialBody, matDialDecal, [dialFaceD, dialFaceD], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.055 * S, 0.04 * S], [0.04 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const beaconBase = makeMesh('ffg_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(-0.34 * S, L.baseH + L.deckH + 0.31 * S, 0.24 * S);
    const beaconDome = makeMesh('ffg_status_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matBeacon, false);
    beaconDome.position.set(-0.34 * S, L.baseH + L.deckH + 0.38 * S, 0.24 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    let consoleGroup = null;
    if (L.hasControlConsole) {
        const consolePivot = markNamedPart(mountPivotAtLocal('console_pivot', animGroup, [0.56 * S, L.baseH - 0.01 * S, 0.48 * S], {
            role: 'auxiliary_console', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-20, 20] }
        }));
        consoleGroup = makeOffsetGroup(consolePivot, 'console_offset', { rot: [0, 0.62, 0] });

        const pedGeo = makeRoundedBox(0.18 * S, 0.56 * S, 0.16 * S, 0.022 * S, 2, 2.5);
        const ped = makeMesh('ffg_console_pedestal', pedGeo, matFrame);
        ped.position.set(0, 0.28 * S, 0);
        consoleGroup.add(ped);
        pedGeo.dispose();

        const headGeo = makeRecessedPanel(0.38 * S, 0.26 * S, 0.12 * S, 0.032 * S, 0.024 * S, 0.014 * S, { face: '+z' });
        const head = markNamedPart(makeMesh('ffg_console_head', headGeo, matArmor));
        head.position.set(0, 0.58 * S, 0.02 * S);
        head.rotation.x = -0.45;
        consoleGroup.add(head);
        headGeo.dispose();

        const matScreen = makeCanvasDecal('mat_ffg_console_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1724';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 4;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 42px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('SHIELD 98%', 34, 78, w - 68);
            ctx2d.fillStyle = '#9FE8FF';
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('HARMONICS LOCKED', 34, 122, w - 68);
            for (let b = 0; b < 8; b++) {
                const bh = 42 + ((b * 29) % 72);
                ctx2d.fillStyle = b > 5 ? '#FF9E2C' : glowHex;
                ctx2d.fillRect(36 + b * 54, h - 42 - bh, 38, bh);
            }
        }, {
            width: 512, height: 320, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('ffg_console_screen_decal', head, matScreen, [0.30 * S, 0.19 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.004 * S, parent: consoleGroup
        });

        const cableGeo = makeTaperedTube([
            [0.50 * S, L.baseH + 0.08 * S, 0.42 * S],
            [0.36 * S, L.baseH + 0.03 * S, 0.38 * S],
            [0.24 * S, L.baseH + 0.12 * S, 0.30 * S]
        ], [0.030 * S, 0.028 * S, 0.032 * S], { tubularSeg: 10, radialSeg: 8 });
        animGroup.add(makeMesh('ffg_console_conduit', cableGeo, matRubber));
        cableGeo.dispose();
    }

    addSocket('port_a', animGroup, [-(L.rDrum * 0.88 + 0.22 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rDrum * 0.88 + 0.22 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', animGroup, [0, L.topSocketY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });

    addAutoCollider([basePlinth, deckCollar, lowerDrum], { name: 'col_ffg_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([glassChamber, upperCap, rotorPivot], { name: 'col_ffg_column', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    if (consoleGroup) {
        addAutoCollider(consoleGroup, { name: 'col_ffg_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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