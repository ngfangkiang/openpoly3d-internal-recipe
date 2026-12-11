// Asset: twin_gate_teleporter | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'twin_gate_teleporter',
    name: 'Twin Gate Teleporter',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'teleporter_gate'],
    sceneTags: ['teleporter', 'portal', 'gate', 'scifi', 'space', 'machinery', 'quantum'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_brass', 'void_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chevronCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasBridgeArch: { type: 'boolean', group: 'structure', default: true },
        hasControlConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Dual Gate',
            values: { colorway: 'orbital_white', accentColor: '', chevronCount: 8, hasBridgeArch: true, hasControlConsole: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open-Top Pair',
            values: { colorway: 'industrial_brass', accentColor: '', chevronCount: 6, hasBridgeArch: false, hasControlConsole: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 12-Chevron Array',
            values: { colorway: 'void_cobalt', accentColor: '', chevronCount: 12, hasBridgeArch: true, hasControlConsole: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Link',
            values: { colorway: 'void_cobalt', accentColor: '#00E5FF', chevronCount: 10, hasBridgeArch: true, hasControlConsole: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Brass Split-Arch Relay',
            values: { colorway: 'industrial_brass', accentColor: '#FF9E2C', chevronCount: 8, hasBridgeArch: false, hasControlConsole: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['quantum_power_conduit', 'orbital_cargo_crane', 'subspace_relay_beacon', 'cryo_stasis_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_brass', 'void_cobalt'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chevronCount = clampInt(options.chevronCount, 6, 12, 8);
    const hasBridgeArch = options.hasBridgeArch !== undefined ? Boolean(options.hasBridgeArch) : true;
    const hasControlConsole = options.hasControlConsole !== undefined ? Boolean(options.hasControlConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chevronCount, hasBridgeArch, hasControlConsole, nightMode, scale: S });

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
        orbital_white: { hull: '#DCE4EC', frame: '#3A414A', ring: '#B8C4D0', base: '#282E38', glass: '#8FD3F4', glow: '#00E5FF' },
        industrial_brass: { hull: '#525964', frame: '#333942', ring: '#D4A24C', base: '#252932', glass: '#FFD180', glow: '#FF9E2C' },
        void_cobalt: { hull: '#2F4D7A', frame: '#262D3B', ring: '#C4D0DE', base: '#1E232C', glass: '#90CAF9', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        chevronCount,
        hasBridgeArch,
        hasControlConsole,
        baseW: 2.86 * S,
        baseH: 0.16 * S,
        baseD: 1.24 * S,
        deckW: 2.70 * S,
        deckH: 0.06 * S,
        deckD: 1.08 * S,
        deckTopY: 0.22 * S,
        gateOffsetX: 0.72 * S,
        ringCenterY: 0.86 * S,
        rRing: 0.43 * S,
        rStator: 0.54 * S,
        rCore: 0.095 * S,
        rTank: 0.125 * S,
        coreY: 0.86 * S,
        coreZ: -0.04 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matBase = makeMat('mat_gate_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matHousing = makeMat('mat_gate_housing', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.42, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_gate_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matRing = makeMat('mat_gate_ring', 'metal_hardware', {
        color: pal.ring, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRotorY = makeMat('mat_gate_rotor_y', 'metal_hardware', {
        color: pal.ring, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_gate_portal', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_gate_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_base) matByName.mat_gate_base.color.set(p.base);
        if (matByName.mat_gate_housing) matByName.mat_gate_housing.color.set(p.hull);
        if (matByName.mat_gate_frame) matByName.mat_gate_frame.color.set(p.frame);
        if (matByName.mat_gate_ring) matByName.mat_gate_ring.color.set(p.ring);
        if (matByName.mat_gate_rotor_y) matByName.mat_gate_rotor_y.color.set(p.ring);
        if (matByName.mat_gate_portal) matByName.mat_gate_portal.color.set(p.glass);
        if (matByName.mat_gate_beacon) {
            matByName.mat_gate_beacon.color.set(g);
            setDayEmissive(matByName.mat_gate_beacon, g, 0.30);
            setNightEmissive(matByName.mat_gate_beacon, g, 1.55);
        }
    });

    const baseGroup = makeGroup('teleporter_dais_group');
    animGroup.add(baseGroup);

    const baseSlab = markNamedPart(makeMesh(
        'gate_dais_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, smooth)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(baseSlab);

    const upperDeck = markNamedPart(makeMesh(
        'gate_upper_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH + 0.012 * S, L.deckD, 0.022 * S, 2, smooth)),
        matFrame
    ));
    upperDeck.position.set(0, L.baseH + L.deckH * 0.5 - 0.006 * S, 0);
    baseGroup.add(upperDeck);

    const matStencil = makeCanvasDecal('mat_gate_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1A1F28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B84C';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(8 + i * 16, 12, 8, h - 24);
            ctx2d.fillRect(w - 16 - i * 16, 12, 8, h - 24);
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TWIN-GATE 01/02', w * 0.5, h * 0.5, w * 0.56);
    }, { width: 512, height: 128, roughness: 0.65, metalness: 0.08 });
    mountSurfaceDecal('gate_front_stencil', baseSlab, matStencil, [0.84 * S, 0.11 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: baseGroup
    });

    const stepLowerGeo = makeRoundedBox(0.56 * S, 0.08 * S, 0.20 * S, 0.014 * S, 1, smooth);
    const stepUpperGeo = makeRoundedBox(0.50 * S, 0.14 * S, 0.13 * S, 0.014 * S, 1, smooth);
    const padRingGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.36 * S, 0.016 * S], [0.31 * S, 0.026 * S], [0, 0.026 * S]
    ], 20);
    for (const sx of [-1, 1]) {
        const tag = sx < 0 ? 'l' : 'r';
        const gx = sx * L.gateOffsetX;
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const st1 = makeMesh(`gate_step_lo_${tag}_${zTag}`, stepLowerGeo, matBase);
            st1.position.set(gx, 0.04 * S, sz * (L.baseD * 0.5 + 0.08 * S));
            const st2 = makeMesh(`gate_step_hi_${tag}_${zTag}`, stepUpperGeo, matFrame);
            st2.position.set(gx, 0.07 * S, sz * (L.baseD * 0.5 - 0.01 * S));
            baseGroup.add(st1, st2);
        }
        const pad = makeMesh(`gate_floor_pad_${tag}`, padRingGeo, matHousing);
        pad.position.set(gx, L.deckTopY - 0.006 * S, 0);
        baseGroup.add(pad);
    }
    stepLowerGeo.dispose();
    stepUpperGeo.dispose();
    padRingGeo.dispose();

    const boltGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.009 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`gate_anchor_bolt_${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matRotorY);
            bolt.position.set(sx * (L.baseW * 0.44), L.deckTopY + 0.010 * S, sz * (L.baseD * 0.39));
            baseGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.035 * S], [0.082 * S, 0.035 * S], [0.082 * S, 0.15 * S], [0, 0.15 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`gate_pipe_port_${sx < 0 ? 'a' : 'b'}`, flangeGeo, matFrame);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.baseW * 0.5 - 0.01 * S), L.baseH * 0.62, 0);
        baseGroup.add(port);
    }
    flangeGeo.dispose();

    const statorTorusGeo = new THREE.TorusGeometry(L.rStator, 0.058 * S, 10, 28);
    const statorTrimGeo = new THREE.TorusGeometry(L.rStator + 0.038 * S, 0.020 * S, 8, 28);
    const innerRingGeo = new THREE.TorusGeometry(L.rRing, 0.036 * S, 10, 24);
    const portalDiscGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rRing - 0.03 * S, -0.008 * S], [L.rRing - 0.03 * S, 0.008 * S], [0, 0.008 * S]
    ], 20);
    portalDiscGeo.rotateX(Math.PI * 0.5);
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.44 * S, 0.24 * S, 0.022 * S, 2, smooth, 0.84));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.20 * S, 0.020 * S, 2, smooth));
    const finGeo = makeRoundedBox(0.16 * S, 0.032 * S, 0.075 * S, 0.008 * S, 1, 2.5);
    const chevGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.085 * S, 0.095 * S, 0.010 * S, 1, smooth));
    const chevTipGeo = makeRoundedBox(0.028 * S, 0.036 * S, 0.104 * S, 0.006 * S, 1, 2.4);

    const gateGroups = [];
    for (const sx of [-1, 1]) {
        const tag = sx < 0 ? 'l' : 'r';
        const gx = sx * L.gateOffsetX;
        const gateGrp = makeGroup(`twin_gate_${tag}_group`);
        animGroup.add(gateGrp);
        gateGroups.push(gateGrp);

        const stator = markNamedPart(makeMesh(`gate_stator_arch_${tag}`, statorTorusGeo, matHousing));
        stator.position.set(gx, L.ringCenterY, 0);
        const statorTrim = makeMesh(`gate_stator_trim_${tag}`, statorTrimGeo, matFrame);
        statorTrim.position.set(gx, L.ringCenterY, 0);
        gateGrp.add(stator, statorTrim);

        for (const legSide of [-1, 1]) {
            const legTag = legSide < 0 ? 'in' : 'out';
            const pylon = makeMesh(`gate_pylon_${tag}_${legTag}`, pylonGeo, matHousing);
            pylon.position.set(gx + legSide * 0.46 * S, L.deckTopY + 0.19 * S, 0);
            pylon.rotation.z = legSide * 0.18;
            gateGrp.add(pylon);

            for (let f = 0; f < 3; f++) {
                const fin = makeMesh(`gate_rear_fin_${tag}_${legTag}_${f + 1}`, finGeo, matFrame);
                fin.position.set(gx + legSide * 0.46 * S, L.deckTopY + 0.11 * S + f * 0.095 * S, -0.13 * S);
                gateGrp.add(fin);
            }
        }

        const keystone = markNamedPart(makeMesh(`gate_keystone_${tag}`, keystoneGeo, matFrame));
        keystone.position.set(gx, L.ringCenterY + L.rStator + 0.04 * S, 0);
        gateGrp.add(keystone);

        const portalLens = makeMesh(`gate_portal_lens_${tag}`, portalDiscGeo, matGlass, false);
        portalLens.position.set(gx, L.ringCenterY, 0);
        gateGrp.add(portalLens);

        const pivotName = sx < 0 ? 'ring_inner_pivot' : 'ring_outer_pivot';
        const spinRpm = sx < 0 ? 16 : -16;
        const ringPivot = markNamedPart(mountPivotAtLocal(pivotName, gateGrp, [gx, L.ringCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        ringPivot.add(markNamedPart(makeMesh(`gate_spin_ring_${tag}`, innerRingGeo, matRing)));

        for (let i = 0; i < L.chevronCount; i++) {
            const ang = (i / L.chevronCount) * Math.PI * 2;
            const cx = Math.cos(ang) * (L.rRing + 0.025 * S);
            const cy = Math.sin(ang) * (L.rRing + 0.025 * S);
            const chev = makeMesh(`gate_chevron_${tag}_${i + 1}`, chevGeo, matRing);
            chev.position.set(cx, cy, 0);
            chev.rotation.z = ang - Math.PI * 0.5;
            ringPivot.add(chev);

            const tip = makeMesh(`gate_chevron_glow_${tag}_${i + 1}`, chevTipGeo, matGlow, false);
            tip.position.set(Math.cos(ang) * (L.rRing + 0.012 * S), Math.sin(ang) * (L.rRing + 0.012 * S), 0);
            tip.rotation.z = ang - Math.PI * 0.5;
            ringPivot.add(tip);
        }
    }
    statorTorusGeo.dispose();
    statorTrimGeo.dispose();
    innerRingGeo.dispose();
    portalDiscGeo.dispose();
    pylonGeo.dispose();
    keystoneGeo.dispose();
    finGeo.dispose();
    chevGeo.dispose();
    chevTipGeo.dispose();

    const spinePedestal = markNamedPart(makeMesh(
        'gate_sync_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.36 * S, 0.28 * S, 0.024 * S, 2, smooth, 0.85)),
        matHousing
    ));
    spinePedestal.position.set(0, L.deckTopY + 0.16 * S, L.coreZ);
    animGroup.add(spinePedestal);

    const emitterCup = makeMesh(
        'gate_core_emitter_cup',
        makeLatheProfile([[0, 0], [0.095 * S, 0], [0.115 * S, 0.045 * S], [0.065 * S, 0.08 * S], [0, 0.08 * S]], 14),
        matFrame
    );
    emitterCup.position.set(0, L.deckTopY + 0.33 * S, L.coreZ);
    animGroup.add(emitterCup);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.028 * S, bobHz: 0.85 }
    }));

    const gimbalGeo = new THREE.TorusGeometry(L.rCore + 0.032 * S, 0.015 * S, 8, 20);
    const gimbalA = makeMesh('gate_core_gimbal_a', gimbalGeo, matRotorY);
    const gimbalB = makeMesh('gate_core_gimbal_b', gimbalGeo, matRotorY);
    gimbalB.rotation.y = Math.PI * 0.5;
    gimbalGeo.dispose();

    const crystalGeo = makeLatheProfile([
        [0, -L.rCore * 1.15],
        [L.rCore * 0.68, -L.rCore * 0.35],
        [L.rCore * 0.78, 0],
        [L.rCore * 0.68, L.rCore * 0.35],
        [0, L.rCore * 1.15]
    ], 8);
    const coreCrystal = markNamedPart(makeMesh('gate_quantum_core', crystalGeo, matGlow, false));
    coreCrystal.userData.allowFloat = true;
    crystalGeo.dispose();
    corePivot.add(gimbalA, gimbalB, coreCrystal);

    if (L.hasBridgeArch) {
        const bridgeBeam = markNamedPart(makeMesh(
            'gate_overhead_bridge',
            bakeConvexEdgeHighlight(makeRoundedBox(1.74 * S, 0.14 * S, 0.24 * S, 0.024 * S, 2, smooth)),
            matHousing
        ));
        bridgeBeam.position.set(0, L.ringCenterY + L.rStator + 0.14 * S, 0);
        animGroup.add(bridgeBeam);

        const bridgeBay = makeMesh(
            'gate_bridge_recess_bay',
            makeRecessedPanel(0.86 * S, 0.09 * S, 0.05 * S, 0.018 * S, 0.024 * S, 0.008 * S, { face: '+z' }),
            matFrame
        );
        bridgeBay.position.set(0, L.ringCenterY + L.rStator + 0.14 * S, 0.11 * S);
        animGroup.add(bridgeBay);

        const conduitPtsL = [
            [-L.gateOffsetX, L.ringCenterY + L.rStator + 0.08 * S, -0.05 * S],
            [-L.gateOffsetX * 0.55, L.ringCenterY + L.rStator + 0.26 * S, -0.05 * S],
            [-0.14 * S, L.ringCenterY + L.rStator + 0.22 * S, -0.05 * S]
        ];
        const conduitPtsR = [
            [L.gateOffsetX, L.ringCenterY + L.rStator + 0.08 * S, -0.05 * S],
            [L.gateOffsetX * 0.55, L.ringCenterY + L.rStator + 0.26 * S, -0.05 * S],
            [0.14 * S, L.ringCenterY + L.rStator + 0.22 * S, -0.05 * S]
        ];
        animGroup.add(
            makeMesh('gate_bridge_conduit_l', makeTaperedTube(conduitPtsL, 0.026 * S, 12, 8), matFrame),
            makeMesh('gate_bridge_conduit_r', makeTaperedTube(conduitPtsR, 0.026 * S, 12, 8), matFrame)
        );

        const capCollar = makeMesh(
            'gate_top_beacon_collar',
            makeLatheProfile([[0, 0], [0.12 * S, 0], [0.10 * S, 0.06 * S], [0.065 * S, 0.09 * S], [0, 0.09 * S]], 12),
            matFrame
        );
        capCollar.position.set(0, L.ringCenterY + L.rStator + 0.20 * S, 0);
        const topBeacon = makeMesh('gate_top_status_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matGlow, false);
        topBeacon.position.set(0, L.ringCenterY + L.rStator + 0.30 * S, 0);
        animGroup.add(capCollar, topBeacon);

        const upperEmitter = makeMesh(
            'gate_core_upper_emitter',
            makeLatheProfile([[0, 0], [0.075 * S, 0], [0.095 * S, 0.06 * S], [0.06 * S, 0.14 * S], [0, 0.14 * S]], 12),
            matFrame
        );
        upperEmitter.rotation.x = Math.PI;
        upperEmitter.position.set(0, L.ringCenterY + L.rStator + 0.08 * S, L.coreZ);
        animGroup.add(upperEmitter);
    }

    if (L.hasControlConsole) {
        const consoleGrp = makeGroup('gate_telemetry_console');
        consoleGrp.position.set(1.16 * S, L.deckTopY - 0.01 * S, 0.36 * S);
        consoleGrp.rotation.y = -0.32;
        animGroup.add(consoleGrp);

        const consolePed = markNamedPart(makeMesh(
            'gate_console_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.56 * S, 0.22 * S, 0.022 * S, 2, smooth, 0.86)),
            matHousing
        ));
        consolePed.position.set(0, 0.28 * S, 0);
        consoleGrp.add(consolePed);

        const consoleHead = makeMesh(
            'gate_console_head',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.24 * S, 0.16 * S, 0.020 * S, 2, smooth)),
            matFrame
        );
        consoleHead.position.set(0, 0.62 * S, 0.02 * S);
        consoleHead.rotation.x = -0.34;
        consoleGrp.add(consoleHead);

        const matScreen = makeCanvasDecal('mat_gate_console_ui', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0B1622';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.beginPath(); ctx2d.arc(w * 0.28, h * 0.48, h * 0.26, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.beginPath(); ctx2d.arc(w * 0.72, h * 0.48, h * 0.26, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = 4;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.39, h * 0.48); ctx2d.lineTo(w * 0.61, h * 0.48); ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('LINK SYNC 99.8%', w * 0.5, h * 0.88, w * 0.86);
        }, {
            width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.06,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.25
        });
        mountSurfaceDecal('gate_console_screen', consoleHead, matScreen, [0.32 * S, 0.17 * S], {
            face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: consoleGrp
        });

        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank, 0], [L.rTank, 0.44 * S], [L.rTank * 0.90, 0.48 * S], [0, 0.48 * S]
        ], 16);
        const coolantTank = markNamedPart(makeMesh('gate_coolant_tank', tankGeo, matHousing));
        coolantTank.position.set(-1.14 * S, L.deckTopY - 0.01 * S, -0.34 * S);
        animGroup.add(coolantTank);
        tankGeo.dispose();

        const matGauge = makeCanvasDecal('mat_gate_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.30); ctx2d.stroke();
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15
        });
        mountSurfaceDecal('gate_tank_gauge', coolantTank, matGauge, [L.rTank * 1.50, L.rTank * 1.50], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        const relayMast = makeMesh(
            'gate_relay_mast',
            makeLatheProfile([[0, 0], [0.042 * S, 0], [0.028 * S, 0.85 * S], [0.018 * S, 1.34 * S], [0, 1.34 * S]], 10),
            matFrame
        );
        relayMast.position.set(-1.24 * S, L.deckTopY - 0.01 * S, -0.34 * S);
        const relayTip = makeMesh('gate_relay_tip', new THREE.SphereGeometry(0.036 * S, 8, 8), matGlow, false);
        relayTip.position.set(-1.24 * S, L.deckTopY + 1.34 * S, -0.34 * S);
        animGroup.add(relayMast, relayTip);
    }

    addSocket('port_a', animGroup, [-L.baseW * 0.5 - 0.14 * S, L.baseH * 0.62, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.5 + 0.14 * S, L.baseH * 0.62, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_teleporter_dais', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gateGroups[0], { name: 'col_gate_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gateGroups[1], { name: 'col_gate_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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