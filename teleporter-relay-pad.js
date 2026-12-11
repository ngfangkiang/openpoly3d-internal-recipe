// Asset: teleporter_relay_pad | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Sci-Fi Quantum Teleporter Relay Pad with counter-rotating emitter rings, radial pylons, overhead arch & telemetry console

export const meta = {
    id: 'teleporter_relay_pad',
    name: 'Teleporter Relay Pad',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'teleport_pad'],
    sceneTags: ['teleporter', 'relay', 'pad', 'scifi', 'space', 'portal', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'deep_titanium', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasOverheadArch: { type: 'boolean', group: 'structure', default: true },
        hasControlConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Relay',
            values: { colorway: 'orbital_white', accentColor: '', pylonCount: 4, hasOverheadArch: true, hasControlConsole: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Pad',
            values: { colorway: 'deep_titanium', accentColor: '', pylonCount: 3, hasOverheadArch: false, hasControlConsole: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Pylon Array',
            values: { colorway: 'hazard_amber', accentColor: '', pylonCount: 6, hasOverheadArch: true, hasControlConsole: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Active Portal',
            values: { colorway: 'deep_titanium', accentColor: '#00E5FF', pylonCount: 4, hasOverheadArch: true, hasControlConsole: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Deck Terminal',
            values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', pylonCount: 5, hasOverheadArch: false, hasControlConsole: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['quantum_power_conduit', 'orbital_sensor_array', 'cryo_stasis_pod', 'cargo_airlock_bulkhead'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'deep_titanium', 'hazard_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
    const hasControlConsole = options.hasControlConsole !== undefined ? Boolean(options.hasControlConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pylonCount, hasOverheadArch, hasControlConsole, nightMode, scale: S });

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
        orbital_white: { hull: '#DCE4EC', frame: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', base: '#252932', glow: '#00E5FF' },
        deep_titanium: { hull: '#4A5568', frame: '#282E38', steel: '#9AA8B8', brass: '#C9973E', base: '#1C2028', glow: '#38BDF8' },
        hazard_amber: { hull: '#D98A2B', frame: '#323842', steel: '#B8C4D0', brass: '#E0B45C', base: '#242830', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pylonCount,
        rBase: 1.24 * S,
        baseH: 0.14 * S,
        rDeck: 1.08 * S,
        deckY: 0.24 * S,
        rOuterRing: 0.72 * S,
        rInnerRing: 0.46 * S,
        rCore: 0.22 * S,
        rPylon: 0.94 * S,
        pylonH: 0.86 * S,
        manifoldZ: -1.04 * S,
        manifoldW: 0.76 * S,
        manifoldH: 0.54 * S,
        manifoldD: 0.36 * S,
        portY: 0.44 * S,
        archTopY: 2.24 * S,
        consoleX: -1.36 * S,
        consoleZ: 0.44 * S,
        consoleH: 1.06 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_pad_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matHull = makeMat('mat_pad_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.48, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_pad_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matRotorSteel = makeMat('mat_pad_rotor_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_pad_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_pad_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_hull) matByName.mat_pad_hull.color.set(p.hull);
        if (matByName.mat_pad_frame) matByName.mat_pad_frame.color.set(p.frame);
        if (matByName.mat_pad_rotor_steel) matByName.mat_pad_rotor_steel.color.set(p.steel);
        if (matByName.mat_pad_brass) matByName.mat_pad_brass.color.set(p.brass);
        if (matByName.mat_pad_base) matByName.mat_pad_base.color.set(p.base);
        if (matByName.mat_pad_emissive) {
            matByName.mat_pad_emissive.color.set(g);
            setDayEmissive(matByName.mat_pad_emissive, g, 0.32);
            setNightEmissive(matByName.mat_pad_emissive, g, 1.55);
        }
    });

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rBase, Math.sin(a) * L.rBase]);
    }
    const basePlinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.022 * S, { axis: 'y', bevelSegments: 2 }));
    const basePlinth = markNamedPart(makeMesh('pad_base_plinth', basePlinthGeo, matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const deckProfile = [
        [0, 0],
        [L.rDeck, 0],
        [L.rDeck, 0.065 * S],
        [L.rDeck * 0.94, 0.11 * S],
        [L.rOuterRing + 0.065 * S, 0.11 * S],
        [L.rOuterRing + 0.045 * S, 0.075 * S],
        [0, 0.075 * S]
    ];
    const upperDeckGeo = bakeConvexEdgeHighlight(makeLatheProfile(deckProfile, 28));
    const upperDeck = markNamedPart(makeMesh('pad_upper_deck', upperDeckGeo, matHull));
    upperDeck.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(upperDeck);
    upperDeckGeo.dispose();

    const rampMesh = markNamedPart(makeMesh('pad_entry_ramp', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.12 * S, 0.54 * S, 0.022 * S, 2, L.smoothness)), matFrame));
    rampMesh.position.set(0, 0.095 * S, L.rDeck + 0.06 * S);
    rampMesh.rotation.x = 0.24;
    animGroup.add(rampMesh);

    const treadGeo = makeRoundedBox(0.68 * S, 0.018 * S, 0.048 * S, 0.006 * S, 1, 2.5);
    for (let t = 0; t < 3; t++) {
        const tread = makeMesh(`pad_ramp_tread_${t + 1}`, treadGeo, matBrass);
        tread.position.set(0, 0.172 * S - t * 0.032 * S, L.rDeck - 0.06 * S + t * 0.13 * S);
        tread.rotation.x = 0.24;
        animGroup.add(tread);
    }
    treadGeo.dispose();

    const clampGeo = makeRoundedBox(0.16 * S, 0.10 * S, 0.20 * S, 0.018 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.032 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]], 8);
    for (let i = 0; i < 8; i++) {
        const a = i * (Math.PI / 4) + Math.PI / 8;
        const cx = Math.cos(a) * (L.rBase - 0.10 * S);
        const cz = Math.sin(a) * (L.rBase - 0.10 * S);
        if (cz > L.rDeck * 0.85 && Math.abs(cx) < 0.52 * S) continue;
        const clampMesh = makeMesh(`pad_anchor_clamp_${i + 1}`, clampGeo, matFrame);
        clampMesh.position.set(cx, L.baseH + 0.015 * S, cz);
        clampMesh.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(clampMesh);
        const boltMesh = makeMesh(`pad_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        boltMesh.position.set(cx, L.baseH + 0.058 * S, cz);
        animGroup.add(boltMesh);
    }
    clampGeo.dispose();
    boltGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.deckY - 0.02 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerHolePts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        outerHolePts.push([Math.cos(a) * (L.rOuterRing * 0.74), Math.sin(a) * (L.rOuterRing * 0.74)]);
    }
    const outerGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(24, L.rOuterRing, L.rOuterRing * 0.91, 0.44),
        0.046 * S, 0.008 * S, { axis: 'y', bevelSegments: 1, holes: [outerHolePts] }
    ));
    ringOuterPivot.add(markNamedPart(makeMesh('pad_outer_ring_gear', outerGearGeo, matRotorSteel)));
    outerGearGeo.dispose();

    const finGeo = makeRoundedBox(0.065 * S, 0.042 * S, 0.15 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const fin = makeMesh(`pad_outer_stator_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(Math.sin(a) * (L.rOuterRing * 0.83), 0.024 * S, Math.cos(a) * (L.rOuterRing * 0.83));
        fin.rotation.y = a;
        ringOuterPivot.add(fin);
    }
    finGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.deckY - 0.006 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerHolePts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        innerHolePts.push([Math.cos(a) * (L.rInnerRing * 0.66), Math.sin(a) * (L.rInnerRing * 0.66)]);
    }
    const innerRingPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        innerRingPts.push([Math.cos(a) * L.rInnerRing, Math.sin(a) * L.rInnerRing]);
    }
    const innerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerRingPts, 0.038 * S, 0.007 * S, { axis: 'y', bevelSegments: 1, holes: [innerHolePts] }));
    ringInnerPivot.add(markNamedPart(makeMesh('pad_inner_focus_ring', innerRingGeo, matBrass)));
    innerRingGeo.dispose();

    const coilNodeGeo = makeRoundedBox(0.08 * S, 0.036 * S, 0.11 * S, 0.010 * S, 1, 2.5);
    const pipGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const rMid = L.rInnerRing * 0.82;
        const coil = makeMesh(`pad_inner_coil_${i + 1}`, coilNodeGeo, matRotorSteel);
        coil.position.set(Math.sin(a) * rMid, 0.024 * S, Math.cos(a) * rMid);
        coil.rotation.y = a;
        ringInnerPivot.add(coil);
        const pip = makeMesh(`pad_inner_pip_${i + 1}`, pipGeo, matGlow, false);
        pip.position.set(Math.sin(a) * rMid, 0.044 * S, Math.cos(a) * rMid);
        ringInnerPivot.add(pip);
    }
    coilNodeGeo.dispose();
    pipGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.deckY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rCore + 0.055 * S, 0],
        [L.rCore + 0.055 * S, 0.032 * S],
        [L.rCore + 0.015 * S, 0.048 * S],
        [L.rCore * 0.86, 0.028 * S],
        [0, 0.028 * S]
    ], 20);
    const coreBezel = markNamedPart(makeMesh('pad_core_bezel', coreBezelGeo, matRotorSteel));
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreCrystalGeo = makeLatheProfile([
        [0, 0.012 * S],
        [L.rCore * 0.68, 0.012 * S],
        [L.rCore * 0.74, 0.034 * S],
        [L.rCore * 0.42, 0.058 * S],
        [0, 0.068 * S]
    ], 16);
    corePivot.add(markNamedPart(makeMesh('pad_core_crystal', coreCrystalGeo, matGlow, false)));
    coreCrystalGeo.dispose();

    const coreLensGeo = makeLatheProfile([
        [0, 0.025 * S],
        [L.rCore * 0.88, 0.025 * S],
        [L.rCore * 0.82, 0.056 * S],
        [L.rCore * 0.46, 0.082 * S],
        [0, 0.090 * S]
    ], 18);
    corePivot.add(makeMesh('pad_core_lens', coreLensGeo, matGlass, false));
    coreLensGeo.dispose();

    const matReticle = makeCanvasDecal('mat_pad_reticle', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.36, cy + Math.sin(ang) * w * 0.36);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.42, cy + Math.sin(ang) * w * 0.42);
            ctx2d.stroke();
        }
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('pad_deck_reticle', coreBezel, matReticle, [L.rCore * 1.55, L.rCore * 1.55], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: corePivot
    });

    const pylonBaseGeo = makeRoundedBox(0.22 * S, 0.14 * S, 0.24 * S, 0.022 * S, 1, 2.5);
    const pylonMastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.pylonH, 0.16 * S, 0.022 * S, 2, L.smoothness, 0.72));
    const pylonCoilGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.04 * S], [0.075 * S, 0.055 * S],
        [0.095 * S, 0.07 * S], [0.095 * S, 0.11 * S], [0, 0.11 * S]
    ], 14);
    const pylonEmitterGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.082 * S, 0.05 * S], [0.048 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    const pylonTipGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);

    const startDeg = 52;
    const endDeg = 308;
    for (let i = 0; i < L.pylonCount; i++) {
        const frac = L.pylonCount === 1 ? 0.5 : i / (L.pylonCount - 1);
        const angRad = ((startDeg + frac * (endDeg - startDeg)) * Math.PI) / 180;
        const sinA = Math.sin(angRad);
        const cosA = Math.cos(angRad);
        const px = sinA * L.rPylon;
        const pz = cosA * L.rPylon;

        const pBase = makeMesh(`pad_pylon_base_${i + 1}`, pylonBaseGeo, matFrame);
        pBase.position.set(px, L.deckY + 0.03 * S, pz);
        pBase.rotation.y = angRad;
        animGroup.add(pBase);

        const pMast = markNamedPart(makeMesh(`pad_pylon_mast_${i + 1}`, pylonMastGeo, matHull));
        pMast.position.set(px - sinA * 0.04 * S, L.deckY + L.pylonH * 0.52, pz - cosA * 0.04 * S);
        pMast.rotation.y = angRad;
        pMast.rotation.x = -0.14;
        animGroup.add(pMast);

        const coilX = px - sinA * 0.09 * S;
        const coilZ = pz - cosA * 0.09 * S;
        const coilY = L.deckY + L.pylonH * 0.72;
        const pCoil = makeMesh(`pad_pylon_coil_${i + 1}`, pylonCoilGeo, matBrass);
        pCoil.position.set(coilX, coilY, coilZ);
        animGroup.add(pCoil);

        const topX = px - sinA * 0.13 * S;
        const topZ = pz - cosA * 0.13 * S;
        const topY = L.deckY + L.pylonH * 0.96;
        const pEmit = makeMesh(`pad_pylon_emitter_${i + 1}`, pylonEmitterGeo, matRotorSteel);
        pEmit.position.set(topX, topY, topZ);
        pEmit.rotation.y = angRad;
        pEmit.rotation.x = -0.45;
        animGroup.add(pEmit);

        const pTip = makeMesh(`pad_pylon_tip_${i + 1}`, pylonTipGeo, matGlow, false);
        pTip.position.set(topX - sinA * 0.05 * S, topY + 0.08 * S, topZ - cosA * 0.05 * S);
        animGroup.add(pTip);

        makeStrutBetween(
            `pad_pylon_brace_${i + 1}`,
            [sinA * (L.rBase - 0.08 * S), L.baseH + 0.02 * S, cosA * (L.rBase - 0.08 * S)],
            [px - sinA * 0.01 * S, L.deckY + L.pylonH * 0.42, pz - cosA * 0.01 * S],
            0.028 * S, matFrame, { embed: 0.025 * S, parent: animGroup }
        );
    }
    pylonBaseGeo.dispose();
    pylonMastGeo.dispose();
    pylonCoilGeo.dispose();
    pylonEmitterGeo.dispose();
    pylonTipGeo.dispose();

    const rearManifold = markNamedPart(makeMesh(
        'pad_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW, L.manifoldH, L.manifoldD, 0.032 * S, 2, L.smoothness)),
        matFrame
    ));
    rearManifold.position.set(0, L.baseH + L.manifoldH * 0.48, L.manifoldZ);
    animGroup.add(rearManifold);

    const coolingFinGeo = makeRoundedBox(L.manifoldW * 0.78, 0.028 * S, 0.055 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const cFin = makeMesh(`pad_cooling_fin_${f + 1}`, coolingFinGeo, matHull);
        cFin.position.set(0, L.baseH + 0.14 * S + f * 0.095 * S, L.manifoldZ - L.manifoldD * 0.5 - 0.012 * S);
        animGroup.add(cFin);
    }
    coolingFinGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.036 * S], [0.082 * S, 0.036 * S],
        [0.082 * S, 0.14 * S], [0.105 * S, 0.14 * S], [0.105 * S, 0.175 * S], [0, 0.175 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`pad_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matRotorSteel);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.manifoldW * 0.48), L.portY, L.manifoldZ);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    const gaugeBaseGeo = makeLatheProfile([[0, 0], [0.092 * S, 0], [0.092 * S, 0.035 * S], [0.084 * S, 0.042 * S], [0, 0.042 * S]], 16);
    gaugeBaseGeo.rotateX(-Math.PI * 0.5);
    const rearGaugeBody = makeMesh('pad_rear_gauge_body', gaugeBaseGeo, matBrass);
    rearGaugeBody.position.set(0.22 * S, L.baseH + L.manifoldH * 0.72, L.manifoldZ - L.manifoldD * 0.48);
    animGroup.add(rearGaugeBody);
    gaugeBaseGeo.dispose();

    const matRearGauge = makeCanvasDecal('mat_pad_rear_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FLUX', w * 0.5, h * 0.78, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('pad_rear_gauge_face', rearGaugeBody, matRearGauge, [0.15 * S, 0.15 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    let archTopGroup = null;
    if (hasOverheadArch) {
        const archPts = [
            [0, L.baseH + L.manifoldH * 0.85, L.manifoldZ],
            [0, L.baseH + 1.15 * S, L.manifoldZ - 0.10 * S],
            [0, L.archTopY - 0.14 * S, -0.78 * S],
            [0, L.archTopY + 0.04 * S, -0.34 * S],
            [0, L.archTopY, 0]
        ];
        const archRadii = [0.13 * S, 0.115 * S, 0.105 * S, 0.095 * S, 0.09 * S];
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, archRadii, 22, 10, { profile: 'rect', aspect: 1.25, normalHint: [1, 0, 0] }));
        const archMesh = markNamedPart(makeMesh('pad_relay_arch', archGeo, matHull));
        animGroup.add(archMesh);
        archGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `pad_arch_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.42 * S, L.baseH + 0.04 * S, L.manifoldZ + 0.12 * S],
                [sgn * 0.08 * S, L.baseH + 1.08 * S, L.manifoldZ - 0.06 * S],
                0.036 * S, matFrame, { embed: 0.03 * S, parent: animGroup }
            );
        }

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.archTopY - 0.06 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 30, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const dishGeo = makeLatheProfile([
            [0, 0.06 * S], [0.22 * S, 0.06 * S], [0.28 * S, 0.01 * S],
            [0.24 * S, -0.05 * S], [0.12 * S, -0.03 * S], [0, -0.03 * S]
        ], 20);
        const dishMesh = markNamedPart(makeMesh('pad_overhead_dish', dishGeo, matRotorSteel));
        rotorPivot.add(dishMesh);
        dishGeo.dispose();

        const vaneGeo = makeRoundedBox(0.055 * S, 0.042 * S, 0.18 * S, 0.010 * S, 1, 2.5);
        for (let v = 0; v < 3; v++) {
            const a = (v / 3) * Math.PI * 2;
            const vane = makeMesh(`pad_overhead_vane_${v + 1}`, vaneGeo, matBrass);
            vane.position.set(Math.sin(a) * 0.25 * S, -0.015 * S, Math.cos(a) * 0.25 * S);
            vane.rotation.y = a;
            rotorPivot.add(vane);
        }
        vaneGeo.dispose();

        const focalNode = makeMesh('pad_overhead_emitter', new THREE.SphereGeometry(0.075 * S, 12, 10), matGlow, false);
        focalNode.position.set(0, -0.06 * S, 0);
        rotorPivot.add(focalNode);
        archTopGroup = rotorPivot;
    }

    let consoleHead = null;
    if (hasControlConsole) {
        const pedMesh = markNamedPart(makeMesh(
            'pad_console_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, L.consoleH * 0.72, 0.28 * S, 0.025 * S, 2, L.smoothness, 0.84)),
            matFrame
        ));
        pedMesh.position.set(L.consoleX, L.consoleH * 0.36, L.consoleZ);
        pedMesh.rotation.y = 0.42;
        animGroup.add(pedMesh);

        const headGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.42 * S, 0.34 * S, 0.14 * S, 0.042 * S, 0.028 * S, 0.016 * S, { upAxis: '+z' }));
        consoleHead = markNamedPart(makeMesh('pad_console_head', headGeo, matHull));
        consoleHead.position.set(L.consoleX, L.consoleH * 0.80, L.consoleZ);
        consoleHead.rotation.y = 0.42;
        consoleHead.rotation.x = -0.32;
        animGroup.add(consoleHead);
        headGeo.dispose();

        const matScreen = makeCanvasDecal('mat_pad_console_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('RELAY READY', 42, 92, w - 84);
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 30px monospace';
            ctx2d.fillText('SYNC: 99.4%', 42, 162, w - 84);
            ctx2d.fillText('LOCK: SECTOR 04', 42, 212, w - 84);
            for (let b = 0; b < 6; b++) {
                ctx2d.fillStyle = b < 5 ? glowHex : '#334155';
                ctx2d.fillRect(42 + b * 72, 260, 56, 76);
            }
        }, {
            width: 512, height: 384, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('pad_console_screen', consoleHead, matScreen, [0.32 * S, 0.24 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.028 * S, surfaceOffset: 0.004 * S, parent: consoleHead
        });

        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.025 * S], [0.032 * S, 0.038 * S], [0, 0.038 * S]], 10);
        const beaconBase = makeMesh('pad_console_beacon_base', beaconBaseGeo, matBrass);
        beaconBase.position.set(0.14 * S, 0.17 * S, -0.02 * S);
        consoleHead.add(beaconBase);
        beaconBaseGeo.dispose();

        const beaconDome = makeMesh('pad_console_beacon', new THREE.SphereGeometry(0.034 * S, 10, 8), matGlow, false);
        beaconDome.position.set(0.14 * S, 0.22 * S, -0.02 * S);
        consoleHead.add(beaconDome);

        const conduitPts = [
            [L.consoleX + 0.12 * S, 0.08 * S, L.consoleZ - 0.04 * S],
            [L.consoleX + 0.30 * S, 0.06 * S, L.consoleZ - 0.08 * S],
            [-L.rBase + 0.14 * S, 0.08 * S, L.consoleZ - 0.12 * S]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, 0.038 * S, 12, 8);
        animGroup.add(makeMesh('pad_console_conduit', conduitGeo, matBase));
        conduitGeo.dispose();
    }

    addSocket('port_a', animGroup, [-(L.manifoldW * 0.48 + 0.175 * S), L.portY, L.manifoldZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.manifoldW * 0.48 + 0.175 * S, L.portY, L.manifoldZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', animGroup, [0, L.deckY + 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([basePlinth, upperDeck, rampMesh], { name: 'col_pad_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rearManifold, { name: 'col_rear_manifold', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (archTopGroup) {
        addAutoCollider(archTopGroup, { name: 'col_overhead_emitter', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }
    if (consoleHead) {
        addAutoCollider(consoleHead, { name: 'col_control_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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