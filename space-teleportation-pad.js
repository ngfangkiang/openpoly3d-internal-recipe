// Asset: space_teleportation_pad | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'space_teleportation_pad',
    name: 'Quantum Teleportation Pad',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'teleporter_pad'],
    sceneTags: ['teleporter', 'teleportation', 'pad', 'portal', 'scifi', 'space', 'machinery', 'quantum'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'cobalt_forge', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 6, step: 1 },
        hasPortalArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Quantum Pad', values: { colorway: 'orbital_white', accentColor: '', pylonCount: 3, hasPortalArch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Pad', values: { colorway: 'cobalt_forge', accentColor: '', pylonCount: 3, hasPortalArch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 6-Pylon Gate', values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', pylonCount: 6, hasPortalArch: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Active Portal', values: { colorway: 'cobalt_forge', accentColor: '#00E5FF', pylonCount: 4, hasPortalArch: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open 5-Pylon Array', values: { colorway: 'obsidian_gold', accentColor: '#FF3B6B', pylonCount: 5, hasPortalArch: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['space_cryo_pod', 'space_cargo_rover', 'space_holo_terminal', 'space_fusion_reactor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'cobalt_forge', 'obsidian_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonCount = clampInt(options.pylonCount, 3, 6, 3);
    const hasPortalArch = options.hasPortalArch !== undefined ? Boolean(options.hasPortalArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pylonCount, hasPortalArch, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { chassis: '#DCE4EC', frame: '#3A414A', rotor: '#D4A24C', hardware: '#B8C4D0', base: '#282D36', glow: '#00E5FF' },
        cobalt_forge: { chassis: '#2F6FD6', frame: '#2E3440', rotor: '#B8C4D0', hardware: '#D4A24C', base: '#20242C', glow: '#00E5FF' },
        obsidian_gold: { chassis: '#3A414A', frame: '#232830', rotor: '#D4A24C', hardware: '#D4A24C', base: '#1B1F26', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pylonCount,
        hasPortalArch,
        rBaseOuter: 1.26 * S,
        hBasePlinth: 0.14 * S,
        rDeck: 0.98 * S,
        hDeck: 0.12 * S,
        deckTopY: 0.26 * S,
        rRotorInner: 0.58 * S,
        rRotorOuter: 0.84 * S,
        rotorY: 0.268 * S,
        rCoreCap: 0.44 * S,
        coreY: 0.295 * S,
        rPylonOrbit: 1.06 * S,
        pylonH: 1.08 * S,
        archTopY: 2.18 * S,
        archZ: -0.18 * S,
        rHalo: 0.46 * S,
        manifoldZ: -1.32 * S,
        manifoldW: 0.72 * S,
        manifoldH: 0.54 * S,
        manifoldD: 0.34 * S,
        consoleX: 1.04 * S,
        consoleZ: 0.88 * S,
        consoleH: 1.02 * S
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matBase = makeMat('mat_pad_base', 'stone_mineral', {
        color: pal.base, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matChassis = makeMat('mat_pad_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.46,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_pad_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'metal'
    });
    const matRotor = makeMat('mat_pad_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matHardware = makeMat('mat_pad_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_pad_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCenterDial = makeCanvasDecal('mat_pad_center_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#181E28';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.49, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.setLineDash([14, 10]);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const r0 = i % 3 === 0 ? w * 0.33 : w * 0.36;
            const r1 = w * 0.41;
            ctx2d.strokeStyle = i % 3 === 0 ? glowHex : '#9AA6B8';
            ctx2d.lineWidth = i % 3 === 0 ? 7 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('Q-PAD 01', cx, cy + w * 0.21, w * 0.48);
    }, {
        width: 512, height: 512, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matConsoleScreen = makeCanvasDecal('mat_pad_console_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101822';
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);

        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('QUANTUM LOCK', 34, 68, w - 68);

        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('PHASE: 99.8%', 34, 118, w - 68);
        ctx2d.fillText('FLUX : NOMINAL', 34, 156, w - 68);

        const bars = [0.65, 0.88, 0.72, 0.94, 0.80, 0.60, 0.91, 0.76];
        for (let i = 0; i < bars.length; i++) {
            const bx = 38 + i * 54;
            const bh = Math.round(bars[i] * 140);
            ctx2d.fillStyle = i % 2 === 0 ? glowHex : '#FF9E2C';
            ctx2d.fillRect(bx, h - 44 - bh, 34, bh);
        }
    }, {
        width: 512, height: 384, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_base) matByName.mat_pad_base.color.set(p.base);
        if (matByName.mat_pad_chassis) matByName.mat_pad_chassis.color.set(p.chassis);
        if (matByName.mat_pad_frame) matByName.mat_pad_frame.color.set(p.frame);
        if (matByName.mat_pad_rotor) matByName.mat_pad_rotor.color.set(p.rotor);
        if (matByName.mat_pad_hardware) matByName.mat_pad_hardware.color.set(p.hardware);
        if (matByName.mat_pad_core) {
            matByName.mat_pad_core.color.set(g);
            setDayEmissive(matByName.mat_pad_core, g, 0.42);
            setNightEmissive(matByName.mat_pad_core, g, 1.65);
        }
        if (matByName.mat_pad_center_dial) {
            setDayEmissive(matByName.mat_pad_center_dial, g, 0.28);
            setNightEmissive(matByName.mat_pad_center_dial, g, 1.25);
        }
        if (matByName.mat_pad_console_screen) {
            setDayEmissive(matByName.mat_pad_console_screen, g, 0.35);
            setNightEmissive(matByName.mat_pad_console_screen, g, 1.35);
        }
    });

    // 1. Primary Foundation & Stepped Deck
    const foundationGeo = makeLatheProfile([
        [0, 0],
        [L.rBaseOuter, 0],
        [L.rBaseOuter, L.hBasePlinth * 0.68],
        [L.rBaseOuter - 0.055 * S, L.hBasePlinth],
        [0, L.hBasePlinth]
    ], 16);
    const foundation = markNamedPart(makeMesh('pad_foundation_ring', foundationGeo, matBase));
    animGroup.add(foundation);

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.hBasePlinth - 0.015 * S],
        [L.rDeck + 0.045 * S, L.hBasePlinth - 0.015 * S],
        [L.rDeck + 0.02 * S, L.deckTopY - 0.028 * S],
        [L.rDeck - 0.02 * S, L.deckTopY],
        [0, L.deckTopY]
    ], 24));
    const deck = markNamedPart(makeMesh('pad_chassis_deck', deckGeo, matChassis));
    animGroup.add(deck);

    // Central raised dial plinth (static)
    const centerCapGeo = makeLatheProfile([
        [0, L.deckTopY - 0.012 * S],
        [L.rCoreCap + 0.04 * S, L.deckTopY - 0.012 * S],
        [L.rCoreCap, L.deckTopY + 0.016 * S],
        [0, L.deckTopY + 0.016 * S]
    ], 20);
    const centerCap = markNamedPart(makeMesh('pad_center_cap', centerCapGeo, matFrame));
    animGroup.add(centerCap);
    mountSurfaceDecal('pad_center_dial', centerCap, matCenterDial, [L.rCoreCap * 1.78, L.rCoreCap * 1.78], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Front Boarding Ramp (+Z) with Rails & Anti-Slip Treads
    const rampPts = [
        [L.rDeck - 0.16 * S, 0],
        [L.rBaseOuter + 0.26 * S, 0],
        [L.rBaseOuter + 0.24 * S, 0.032 * S],
        [L.rDeck - 0.02 * S, L.deckTopY - 0.01 * S],
        [L.rDeck - 0.16 * S, L.deckTopY - 0.01 * S]
    ];
    const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, 0.84 * S, 0.014 * S, { axis: 'x', bevelSegments: 2 }));
    const ramp = markNamedPart(makeMesh('pad_front_ramp', rampGeo, matChassis));
    animGroup.add(ramp);

    const railGeo = makeRoundedBox(0.06 * S, 0.065 * S, 0.68 * S, 0.012 * S, 2, smoothVal);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`pad_ramp_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matHardware);
        rail.position.set(sgn * 0.43 * S, 0.135 * S, L.rDeck + 0.21 * S);
        rail.rotation.x = 0.34;
        animGroup.add(rail);
    }
    railGeo.dispose();

    const treadGeo = makeRoundedBox(0.72 * S, 0.018 * S, 0.042 * S, 0.005 * S, 1, 2.5);
    for (let t = 0; t < 3; t++) {
        const frac = (t + 1) / 4;
        const tz = (L.rDeck - 0.02 * S) + frac * (L.rBaseOuter + 0.22 * S - (L.rDeck - 0.02 * S));
        const ty = (L.deckTopY - 0.01 * S) * (1 - frac) + 0.035 * S;
        const tread = makeMesh(`pad_ramp_tread_${t + 1}`, treadGeo, matFrame);
        tread.position.set(0, ty, tz);
        tread.rotation.x = 0.34;
        animGroup.add(tread);
    }
    treadGeo.dispose();

    // 3. Concentric Rotary Emitter Ring (rotor_pivot, radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRotorInner, 0],
        [L.rRotorOuter, 0],
        [L.rRotorOuter, 0.042 * S],
        [L.rRotorOuter - 0.03 * S, 0.056 * S],
        [L.rRotorInner + 0.03 * S, 0.056 * S],
        [L.rRotorInner, 0.042 * S],
        [L.rRotorInner, 0]
    ], 32));
    rotorPivot.add(markNamedPart(makeMesh('pad_rotor_ring', rotorRingGeo, matRotor)));

    const vaneGeo = makeRoundedBox(0.08 * S, 0.048 * S, 0.22 * S, 0.01 * S, 1, 2.5);
    const pipGeo = makeRoundedBox(0.032 * S, 0.024 * S, 0.09 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const rMid = (L.rRotorInner + L.rRotorOuter) * 0.5;
        const vane = makeMesh(`pad_rotor_vane_${i + 1}`, vaneGeo, matFrame);
        vane.position.set(Math.sin(ang) * rMid, 0.052 * S, Math.cos(ang) * rMid);
        vane.rotation.y = ang;
        rotorPivot.add(vane);

        const pip = makeMesh(`pad_rotor_pip_${i + 1}`, pipGeo, matCore, false);
        pip.position.set(Math.sin(ang) * rMid, 0.072 * S, Math.cos(ang) * rMid);
        pip.rotation.y = ang;
        rotorPivot.add(pip);
    }
    vaneGeo.dispose();
    pipGeo.dispose();

    // 4. Central Quantum Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    }));
    const coreBezelGeo = makeLatheProfile([
        [0.14 * S, -0.02 * S],
        [0.24 * S, -0.02 * S],
        [0.22 * S, 0.03 * S],
        [0.14 * S, 0.03 * S],
        [0.14 * S, -0.02 * S]
    ], 16);
    corePivot.add(makeMesh('pad_core_bezel', coreBezelGeo, matRotor));

    const crystalGeo = makeFaceted(makeLatheProfile([
        [0, 0],
        [0.125 * S, 0.045 * S],
        [0.095 * S, 0.115 * S],
        [0, 0.145 * S]
    ], 8));
    corePivot.add(markNamedPart(makeMesh('pad_core_crystal', crystalGeo, matCore, false)));

    const lensGeo = makeLatheProfile([
        [0, 0.155 * S],
        [0.11 * S, 0.142 * S],
        [0.18 * S, 0.095 * S],
        [0.205 * S, 0.015 * S],
        [0, 0.015 * S]
    ], 18);
    corePivot.add(makeMesh('pad_core_glass', lensGeo, matGlass, false));

    // 5. Perimeter Emitter Pylons (pylonCount: 3..6, clears front ramp)
    const pylonShoeGeo = makeRoundedBox(0.24 * S, 0.12 * S, 0.26 * S, 0.02 * S, 2, smoothVal);
    const pylonShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.pylonH, 0.19 * S, 0.022 * S, 2, smoothVal, 0.72));
    const pylonCollarGeo = makeRoundedBox(0.20 * S, 0.075 * S, 0.23 * S, 0.014 * S, 1, 2.5);
    const pylonTipGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.068 * S, 0.03 * S], [0.045 * S, 0.14 * S], [0, 0.18 * S]
    ], 6));

    for (let i = 0; i < L.pylonCount; i++) {
        const ang = ((i + 0.5) / L.pylonCount) * Math.PI * 2;
        const px = Math.sin(ang) * L.rPylonOrbit;
        const pz = Math.cos(ang) * L.rPylonOrbit;
        const pGroup = new THREE.Group();
        pGroup.name = `pad_pylon_${i + 1}_group`;
        pGroup.position.set(px, L.hBasePlinth - 0.018 * S, pz);
        pGroup.rotation.y = ang;
        animGroup.add(pGroup);

        const shoe = makeMesh(`pad_pylon_shoe_${i + 1}`, pylonShoeGeo, matFrame);
        shoe.position.set(0, 0.05 * S, 0);
        pGroup.add(shoe);

        const shaft = markNamedPart(makeMesh(`pad_pylon_shaft_${i + 1}`, pylonShaftGeo, matChassis));
        shaft.position.set(0, L.pylonH * 0.5 + 0.04 * S, -0.055 * S);
        shaft.rotation.x = -0.14;
        pGroup.add(shaft);

        const collar = makeMesh(`pad_pylon_collar_${i + 1}`, pylonCollarGeo, matHardware);
        collar.position.set(0, L.pylonH * 0.62, -0.075 * S);
        collar.rotation.x = -0.14;
        pGroup.add(collar);

        const tip = makeMesh(`pad_pylon_tip_${i + 1}`, pylonTipGeo, matCore, false);
        tip.position.set(0, L.pylonH + 0.02 * S, -0.135 * S);
        tip.rotation.x = -0.45;
        pGroup.add(tip);

        makeStrutBetween(
            `pad_pylon_brace_${i + 1}`,
            [Math.sin(ang) * (L.rDeck - 0.04 * S), L.hBasePlinth + 0.05 * S, Math.cos(ang) * (L.rDeck - 0.04 * S)],
            [Math.sin(ang) * (L.rPylonOrbit - 0.04 * S), L.hBasePlinth + 0.34 * S, Math.cos(ang) * (L.rPylonOrbit - 0.04 * S)],
            [0.036 * S, 0.028 * S], matFrame, { embed: 0.025 * S, parent: animGroup }
        );
    }
    pylonShoeGeo.dispose();
    pylonShaftGeo.dispose();
    pylonCollarGeo.dispose();
    pylonTipGeo.dispose();

    // 6. Overhead Quantum Stabilizer Arch & Halo (hasPortalArch)
    let archCrown = null;
    if (L.hasPortalArch) {
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const archPts = [
                [sgn * 1.12 * S, L.hBasePlinth - 0.02 * S, L.archZ],
                [sgn * 1.24 * S, 0.92 * S, L.archZ],
                [sgn * 0.96 * S, 1.78 * S, L.archZ],
                [sgn * 0.32 * S, L.archTopY, L.archZ],
                [0, L.archTopY, L.archZ]
            ];
            const archGeo = makeTaperedTube(archPts, [0.11 * S, 0.10 * S, 0.092 * S, 0.088 * S, 0.095 * S], 18, 10, {
                profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1]
            });
            animGroup.add(markNamedPart(makeMesh(`pad_arch_arm_${side}`, archGeo, matChassis)));

            const ribPts = [
                [sgn * 1.02 * S, L.hBasePlinth, L.archZ + 0.02 * S],
                [sgn * 1.12 * S, 0.92 * S, L.archZ + 0.02 * S],
                [sgn * 0.86 * S, 1.70 * S, L.archZ + 0.02 * S],
                [sgn * 0.24 * S, L.archTopY - 0.08 * S, L.archZ + 0.02 * S]
            ];
            const ribGeo = makeTaperedTube(ribPts, 0.034 * S, 16, 8);
            animGroup.add(makeMesh(`pad_arch_rib_${side}`, ribGeo, matHardware));
        }

        const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.22 * S, 0.36 * S, 0.03 * S, 2, smoothVal));
        archCrown = markNamedPart(makeMesh('pad_arch_crown', crownGeo, matFrame));
        archCrown.position.set(0, L.archTopY, L.archZ);
        animGroup.add(archCrown);

        const crownBeacon = makeMesh('pad_arch_lens', new THREE.SphereGeometry(0.085 * S, 12, 10), matCore, false);
        crownBeacon.position.set(0, L.archTopY - 0.11 * S, L.archZ);
        animGroup.add(crownBeacon);

        makeStrutBetween(
            'pad_crown_hanger',
            [0, L.archTopY - 0.06 * S, L.archZ + 0.04 * S],
            [0, L.archTopY - 0.24 * S, 0],
            [0.045 * S, 0.035 * S], matFrame, { embed: 0.02 * S, parent: animGroup }
        );

        const haloPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.archTopY - 0.24 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const haloRingGeo = makeLatheProfile([
            [L.rHalo - 0.045 * S, -0.022 * S],
            [L.rHalo, -0.022 * S],
            [L.rHalo, 0.022 * S],
            [L.rHalo - 0.045 * S, 0.022 * S],
            [L.rHalo - 0.045 * S, -0.022 * S]
        ], 28);
        haloPivot.add(markNamedPart(makeMesh('pad_upper_halo_ring', haloRingGeo, matRotor)));

        const haloNodeGeo = makeRoundedBox(0.055 * S, 0.055 * S, 0.055 * S, 0.01 * S, 1, 2.5);
        for (let k = 0; k < 4; k++) {
            const ha = (k / 4) * Math.PI * 2;
            const spokeEnd = [Math.sin(ha) * (L.rHalo - 0.03 * S), 0, Math.cos(ha) * (L.rHalo - 0.03 * S)];
            makeStrutBetween(`pad_halo_spoke_${k + 1}`, [0, 0, 0], spokeEnd, 0.018 * S, matFrame, { embed: 0.015 * S, parent: haloPivot });
            const hNode = makeMesh(`pad_halo_node_${k + 1}`, haloNodeGeo, matCore, false);
            hNode.position.set(Math.sin(ha) * L.rHalo, 0, Math.cos(ha) * L.rHalo);
            haloPivot.add(hNode);
        }
        haloNodeGeo.dispose();
    }

    // 7. Rear Power Manifold (-Z) + Twin Pipe Flanges & Cooling Fins (Back-3/4 Polish)
    const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW, L.manifoldH, L.manifoldD, 0.032 * S, 2, smoothVal));
    const manifold = markNamedPart(makeMesh('pad_rear_manifold', manifoldGeo, matFrame));
    manifold.position.set(0, L.manifoldH * 0.5, L.manifoldZ);
    animGroup.add(manifold);

    makeStrutBetween(
        'pad_manifold_conduit',
        [0, L.hBasePlinth * 0.65, -L.rBaseOuter + 0.08 * S],
        [0, L.hBasePlinth * 0.65, L.manifoldZ + L.manifoldD * 0.4],
        0.095 * S, matHardware, { embed: 0.03 * S, parent: animGroup }
    );

    const finGeo = makeRoundedBox(L.manifoldW * 0.78, 0.028 * S, 0.065 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`pad_rear_fin_${f + 1}`, finGeo, matChassis);
        fin.position.set(0, 0.12 * S + f * 0.105 * S, L.manifoldZ - L.manifoldD * 0.5 - 0.022 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.085 * S, 0], [0.145 * S, 0], [0.145 * S, 0.038 * S],
        [0.115 * S, 0.038 * S], [0.115 * S, 0.15 * S], [0.085 * S, 0.15 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`pad_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHardware);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.manifoldW * 0.5 - 0.02 * S), 0.28 * S, L.manifoldZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 8. Hero Asymmetric Focal Accent: Side Quantum Telemetry Console (+X, +Z)
    const consoleGroup = new THREE.Group();
    consoleGroup.name = 'pad_telemetry_console_group';
    consoleGroup.position.set(L.consoleX, 0, L.consoleZ);
    consoleGroup.rotation.y = 0.42;
    animGroup.add(consoleGroup);

    const cFoot = makeMesh('pad_console_foot', makeRoundedBox(0.38 * S, 0.09 * S, 0.32 * S, 0.02 * S, 2, smoothVal), matBase);
    cFoot.position.set(0, 0.045 * S, 0);
    consoleGroup.add(cFoot);

    const cPost = makeMesh('pad_console_post', makeRoundedBox(0.16 * S, L.consoleH * 0.78, 0.16 * S, 0.02 * S, 2, smoothVal, 0.86), matFrame);
    cPost.position.set(0, L.consoleH * 0.42, 0);
    consoleGroup.add(cPost);

    const cHeadGeo = makeRecessedPanel(0.46 * S, 0.34 * S, 0.16 * S, 0.035 * S, 0.028 * S, 0.012 * S, { upAxis: '+z' });
    const cHead = markNamedPart(makeMesh('pad_console_head', cHeadGeo, matChassis));
    cHead.position.set(0, L.consoleH * 0.88, 0.04 * S);
    cHead.rotation.x = -0.38;
    consoleGroup.add(cHead);

    mountSurfaceDecal('pad_console_screen', cHead, matConsoleScreen, [0.36 * S, 0.25 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.028 * S, surfaceOffset: 0.005 * S, parent: consoleGroup
    });

    const cLever = makeMesh('pad_console_lever', makeRoundedBox(0.04 * S, 0.12 * S, 0.04 * S, 0.012 * S, 1, 2.4), matCore, false);
    cLever.position.set(0.26 * S, L.consoleH * 0.82, 0.05 * S);
    cLever.rotation.z = -0.35;
    consoleGroup.add(cLever);

    makeStrutBetween(
        'pad_console_bridge',
        [L.consoleX * 0.62, 0.075 * S, L.consoleZ * 0.62],
        [L.consoleX, 0.075 * S, L.consoleZ],
        0.045 * S, matFrame, { embed: 0.03 * S, parent: animGroup }
    );

    // 9. Tertiary Hardware Details: Foundation Anchor Bolts
    const boltGeo = makeRoundedBox(0.07 * S, 0.045 * S, 0.07 * S, 0.012 * S, 1, 2.5);
    for (let b = 0; b < 8; b++) {
        const ba = (b / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`pad_anchor_bolt_${b + 1}`, boltGeo, matHardware);
        bolt.position.set(Math.sin(ba) * (L.rBaseOuter - 0.11 * S), L.hBasePlinth + 0.018 * S, Math.cos(ba) * (L.rBaseOuter - 0.11 * S));
        bolt.rotation.y = ba;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.manifoldW * 0.5 + 0.13 * S), 0.28 * S, L.manifoldZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.manifoldW * 0.5 + 0.13 * S, 0.28 * S, L.manifoldZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', animGroup, [0, L.deckTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([foundation, deck], { name: 'col_pad_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(manifold, { name: 'col_pad_manifold', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(consoleGroup, { name: 'col_pad_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (archCrown) {
        addAutoCollider(archCrown, { name: 'col_pad_arch_crown', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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