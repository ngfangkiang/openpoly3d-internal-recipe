// Asset: field_dome_generator | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
export const meta = {
    id: 'field_dome_generator',
    name: 'Field Dome Generator',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core', 'shield_emitter'],
    sceneTags: ['generator', 'shield', 'dome', 'scifi', 'space', 'machinery', 'energy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_slate', 'solar_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasDomeCage: { type: 'boolean', group: 'structure', default: true },
        hasControlConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Shield Emitter', values: { colorway: 'orbital_white', accentColor: '', pylonCount: 4, hasDomeCage: true, hasControlConsole: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Pylon Relay', values: { colorway: 'tactical_slate', accentColor: '', pylonCount: 3, hasDomeCage: false, hasControlConsole: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 6-Pylon Citadel', values: { colorway: 'solar_brass', accentColor: '', pylonCount: 6, hasDomeCage: true, hasControlConsole: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Overcharge Mode', values: { colorway: 'orbital_white', accentColor: '#00E5FF', pylonCount: 4, hasDomeCage: true, hasControlConsole: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open 5-Pylon Array', values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', pylonCount: 5, hasDomeCage: false, hasControlConsole: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_power_relay', 'cryo_coolant_manifold', 'perimeter_defense_turret', 'portable_plasma_battery'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'solar_brass'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasDomeCage = options.hasDomeCage !== undefined ? Boolean(options.hasDomeCage) : true;
    const hasControlConsole = options.hasControlConsole !== undefined ? Boolean(options.hasControlConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pylonCount, hasDomeCage, hasControlConsole, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { armor: '#E6ECF2', frame: '#3A414A', brass: '#D4A24C', rotor: '#B8C4D0', base: '#252932', glow: '#00E5FF', glass: '#8FD3F4' },
        tactical_slate: { armor: '#525964', frame: '#2E333B', brass: '#B8C4D0', rotor: '#D4A24C', base: '#1E222A', glow: '#FF9E2C', glass: '#A2D8F2' },
        solar_brass: { armor: '#C9B89A', frame: '#3A414A', brass: '#D4A24C', rotor: '#E2C285', base: '#282624', glow: '#3FB950', glass: '#9CE6D4' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pylonCount,
        hasDomeCage,
        hasControlConsole,
        baseH: 0.22 * S,
        deckH: 0.14 * S,
        rBase: 1.18 * S,
        rDeck: 0.94 * S,
        pedestalTopY: 0.84 * S,
        coreY: 1.12 * S,
        rCore: 0.21 * S,
        rGlass: 0.33 * S,
        rRingInner: 0.42 * S,
        rRingOuter: 0.58 * S,
        rPylon: 0.86 * S,
        pylonTopY: 1.50 * S,
        crownY: 1.78 * S,
        rCrown: 0.54 * S,
        portY: 0.48 * S,
        portX: 0.96 * S
    });

    const matBase = makeMat('mat_gen_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber' });
    const matArmor = makeMat('mat_gen_armor', 'primary_surface', { color: pal.armor, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.24, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_gen_frame', 'secondary_trim', { color: pal.frame, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal' });
    const matBrass = makeMat('mat_gen_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRotorOuter = makeMat('mat_gen_rotor_outer', 'metal_hardware', { color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matRotorInner = makeMat('mat_gen_rotor_inner', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y' });
    const matGlass = makeMat('mat_gen_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_gen_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gen_base) matByName.mat_gen_base.color.set(p.base);
        if (matByName.mat_gen_armor) matByName.mat_gen_armor.color.set(p.armor);
        if (matByName.mat_gen_frame) matByName.mat_gen_frame.color.set(p.frame);
        if (matByName.mat_gen_brass) matByName.mat_gen_brass.color.set(p.brass);
        if (matByName.mat_gen_rotor_outer) matByName.mat_gen_rotor_outer.color.set(p.rotor);
        if (matByName.mat_gen_rotor_inner) matByName.mat_gen_rotor_inner.color.set(p.brass);
        if (matByName.mat_gen_glass) matByName.mat_gen_glass.color.set(p.glass);
        if (matByName.mat_gen_core) {
            matByName.mat_gen_core.color.set(g);
            setDayEmissive(matByName.mat_gen_core, g, 0.38);
            setNightEmissive(matByName.mat_gen_core, g, 1.65);
        }
    });

    // 1. Heavy Octagonal Foundation Plinth & Upper Deck Collar
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, L.baseH * 0.65],
        [L.rBase * 0.93, L.baseH], [0, L.baseH]
    ], 8));
    const basePlinth = markNamedPart(makeMesh('gen_base_plinth', plinthGeo, matBase));
    basePlinth.rotation.y = Math.PI / 8;
    animGroup.add(basePlinth);
    plinthGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH - 0.015 * S], [L.rDeck, L.baseH - 0.015 * S],
        [L.rDeck, L.baseH + L.deckH * 0.62], [L.rDeck * 0.90, L.baseH + L.deckH],
        [0, L.baseH + L.deckH]
    ], 16));
    const deckCollar = markNamedPart(makeMesh('gen_deck_collar', deckGeo, matFrame));
    animGroup.add(deckCollar);
    deckGeo.dispose();

    const anchorBoltGeo = makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.014 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`gen_anchor_bolt_${i + 1}`, anchorBoltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * (L.rBase * 0.86), L.baseH + 0.015 * S, Math.sin(ang) * (L.rBase * 0.86));
        bolt.rotation.y = -ang;
        animGroup.add(bolt);
    }
    anchorBoltGeo.dispose();

    // 2. Central Reactor Pedestal & Containment Emitter Bowl
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH + L.deckH - 0.02 * S],
        [0.64 * S, L.baseH + L.deckH - 0.02 * S],
        [0.64 * S, L.baseH + L.deckH + 0.22 * S],
        [0.54 * S, L.baseH + L.deckH + 0.30 * S],
        [0.50 * S, L.pedestalTopY - 0.06 * S],
        [0.44 * S, L.pedestalTopY],
        [0.36 * S, L.pedestalTopY + 0.03 * S],
        [0, L.pedestalTopY + 0.03 * S]
    ], 16));
    const reactorPedestal = markNamedPart(makeMesh('gen_reactor_pedestal', pedGeo, matArmor));
    animGroup.add(reactorPedestal);
    pedGeo.dispose();

    const bowlRimGeo = new THREE.TorusGeometry(0.39 * S, 0.032 * S, 10, 20);
    bowlRimGeo.rotateX(Math.PI * 0.5);
    const bowlRim = makeMesh('gen_emitter_bowl_rim', bowlRimGeo, matBrass);
    bowlRim.position.set(0, L.pedestalTopY + 0.025 * S, 0);
    animGroup.add(bowlRim);
    bowlRimGeo.dispose();

    // 3. Rear Cooling Radiator Bank & Stencil Plaque (Back 3/4 Detail)
    const rearHousing = makeMesh('gen_rear_radiator_box', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.44 * S, 0.22 * S, 0.025 * S, 2, 2.5)), matFrame);
    rearHousing.position.set(0, L.baseH + L.deckH + 0.21 * S, -0.58 * S);
    animGroup.add(rearHousing);

    const finGeo = makeRoundedBox(0.48 * S, 0.028 * S, 0.075 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`gen_cooling_fin_${f + 1}`, finGeo, matBrass);
        fin.position.set(0, L.baseH + L.deckH + 0.08 * S + f * 0.085 * S, -0.69 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matStencil = makeCanvasDecal('mat_gen_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        for (let sx = -h; sx < w + h; sx += 32) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 16, 0);
            ctx2d.lineTo(sx + 16 - 24, 24); ctx2d.lineTo(sx - 24, 24);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FDG-09 SHIELD', w * 0.5, 76, w - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('HIGH FLUX ZONE', w * 0.5, 108, w - 24);
    }, { width: 256, height: 128, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('gen_rear_stencil', rearHousing, matStencil, [0.34 * S, 0.17 * S], {
        face: '+y', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Side Coolant/Power Pipe Manifold Ports (port_a, port_b)
    const pipeFlangeGeo = makeLatheProfile([
        [0.08 * S, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S],
        [0.115 * S, 0.045 * S], [0.115 * S, 0.34 * S],
        [0.175 * S, 0.34 * S], [0.175 * S, 0.40 * S], [0.08 * S, 0.40 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const portMesh = markNamedPart(makeMesh(`gen_pipe_port_${tag}`, pipeFlangeGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * 0.56 * S, L.portY, 0);
        animGroup.add(portMesh);

        const collarRing = makeMesh(`gen_pipe_collar_${tag}`, new THREE.TorusGeometry(0.135 * S, 0.018 * S, 8, 16), matBrass);
        collarRing.rotation.y = Math.PI * 0.5;
        collarRing.position.set(sgn * 0.78 * S, L.portY, 0);
        animGroup.add(collarRing);
    }
    pipeFlangeGeo.dispose();

    // 5. Radial Stabilizer Pylons (Strictly Outside 360° Rotor Sweep Cylinder)
    const pylonBaseGeo = makeRoundedBox(0.24 * S, 0.16 * S, 0.30 * S, 0.025 * S, 2, 2.5);
    const pylonBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.08 * S, 0], [0.12 * S, 0], [0.09 * S, 0.56 * S],
        [0.02 * S, 1.10 * S], [-0.11 * S, 1.16 * S], [-0.13 * S, 0.86 * S], [-0.09 * S, 0.32 * S]
    ], 0.18 * S, 0.018 * S, { axis: 'x', bevelSegments: 2 }));
    const emitterTipGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.05 * S],
        [0.048 * S, 0.11 * S], [0.024 * S, 0.13 * S], [0, 0.13 * S]
    ], 12);

    const pylonTopPoints = [];
    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2 + Math.PI / L.pylonCount;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);

        const pBase = makeMesh(`gen_pylon_base_${i + 1}`, pylonBaseGeo, matFrame);
        pBase.position.set(cosA * L.rPylon, L.baseH + L.deckH * 0.55, sinA * L.rPylon);
        pBase.rotation.y = Math.atan2(cosA, sinA);
        animGroup.add(pBase);

        const pBody = markNamedPart(makeMesh(`gen_pylon_arm_${i + 1}`, pylonBodyGeo, matArmor));
        pBody.position.set(cosA * L.rPylon, L.baseH + L.deckH - 0.02 * S, sinA * L.rPylon);
        pBody.rotation.y = Math.atan2(cosA, sinA);
        animGroup.add(pBody);

        const tipPos = [cosA * (L.rPylon - 0.13 * S), L.coreY + 0.14 * S, sinA * (L.rPylon - 0.13 * S)];
        const pTip = makeMesh(`gen_pylon_emitter_${i + 1}`, emitterTipGeo, matCore, false);
        pTip.position.set(tipPos[0], tipPos[1], tipPos[2]);
        pTip.lookAt(0, L.coreY, 0);
        pTip.rotateX(Math.PI * 0.5);
        animGroup.add(pTip);

        makeStrutBetween(
            `gen_pylon_brace_${i + 1}`,
            [cosA * (L.rBase * 0.88), L.baseH + 0.02 * S, sinA * (L.rBase * 0.88)],
            [cosA * (L.rPylon + 0.06 * S), L.baseH + L.deckH + 0.42 * S, sinA * (L.rPylon + 0.06 * S)],
            [0.036 * S, 0.028 * S],
            matBrass,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );

        pylonTopPoints.push([cosA * (L.rPylon - 0.05 * S), L.pylonTopY - 0.02 * S, sinA * (L.rPylon - 0.05 * S)]);
    }
    pylonBaseGeo.dispose();
    pylonBodyGeo.dispose();
    emitterTipGeo.dispose();

    // 6. Spinning Rotary Assemblies (Zeroed Pivots, Centered at [0, 0, 0], aoAxis: 'radial_y')
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerRingGeo = new THREE.TorusGeometry(L.rRingOuter, 0.044 * S, 10, 28);
    outerRingGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(markNamedPart(makeMesh('gen_outer_gyro_ring', outerRingGeo, matRotorOuter)));
    outerRingGeo.dispose();

    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.13 * S, 0.018 * S, 2, 2.5));
    const diodeGeo = makeRoundedBox(0.055 * S, 0.075 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2;
        const shoe = makeMesh(`gen_outer_shoe_${k + 1}`, shoeGeo, matRotorOuter);
        shoe.position.set(Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter);
        shoe.rotation.y = -a;
        ringOuterPivot.add(shoe);

        const diode = makeMesh(`gen_outer_diode_${k + 1}`, diodeGeo, matCore, false);
        diode.position.set(Math.cos(a) * (L.rRingOuter + 0.055 * S), 0, Math.sin(a) * (L.rRingOuter + 0.055 * S));
        diode.rotation.y = -a + Math.PI * 0.5;
        ringOuterPivot.add(diode);
    }
    shoeGeo.dispose();
    diodeGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerRingGeo = new THREE.TorusGeometry(L.rRingInner, 0.030 * S, 10, 24);
    innerRingGeo.rotateX(Math.PI * 0.5);
    ringInnerPivot.add(markNamedPart(makeMesh('gen_inner_flux_ring', innerRingGeo, matRotorInner)));
    innerRingGeo.dispose();

    const vaneGeo = makeBeveledExtrude([
        [-0.02 * S, -0.065 * S], [0.06 * S, -0.045 * S], [0.06 * S, 0.045 * S], [-0.02 * S, 0.065 * S]
    ], 0.035 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
    for (let v = 0; v < 3; v++) {
        const a = (v / 3) * Math.PI * 2;
        const vane = makeMesh(`gen_inner_vane_${v + 1}`, vaneGeo, matRotorInner);
        vane.position.set(Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner);
        vane.rotation.y = -a;
        ringInnerPivot.add(vane);
    }
    vaneGeo.dispose();

    // 7. Central Energy Core (core_pivot) & Containment Glass Dome
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.04 * S, 0.04 * S] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.85 }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 1)));
    const coreCrystal = markNamedPart(makeMesh('gen_plasma_core', coreCrystalGeo, matCore, false));
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const poleCapGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.08 * S, 0.045 * S], [0, 0.06 * S]], 12);
    const poleTop = makeMesh('gen_core_pole_top', poleCapGeo, matBrass);
    poleTop.position.set(0, L.rCore * 0.82, 0);
    const poleBot = makeMesh('gen_core_pole_bot', poleCapGeo, matBrass);
    poleBot.position.set(0, -L.rCore * 0.82, 0);
    poleBot.rotation.x = Math.PI;
    corePivot.add(poleTop, poleBot);
    poleCapGeo.dispose();

    const glassProfile = [
        [0, L.pedestalTopY + 0.01 * S],
        [L.rGlass, L.pedestalTopY + 0.01 * S],
        [L.rGlass, L.coreY + 0.08 * S],
        [L.rGlass * 0.88, L.coreY + 0.24 * S],
        [L.rGlass * 0.56, L.coreY + 0.34 * S],
        [0, L.coreY + 0.37 * S]
    ];
    const glassDomeGeo = makeLatheProfile(glassProfile, 20);
    const glassDome = markNamedPart(makeMesh('gen_containment_glass', glassDomeGeo, matGlass, false));
    animGroup.add(glassDome);
    glassDomeGeo.dispose();

    // 8. Optional Overhead Dome Emitter Cage (Structure Knob 1)
    if (L.hasDomeCage) {
        const crownRingGeo = new THREE.TorusGeometry(L.rCrown, 0.042 * S, 10, 24);
        crownRingGeo.rotateX(Math.PI * 0.5);
        const crownRing = markNamedPart(makeMesh('gen_dome_crown_ring', crownRingGeo, matArmor));
        crownRing.position.set(0, L.crownY, 0);
        animGroup.add(crownRing);
        crownRingGeo.dispose();

        for (let i = 0; i < pylonTopPoints.length; i++) {
            const p0 = pylonTopPoints[i];
            const ang = Math.atan2(p0[2], p0[0]);
            const p1 = [Math.cos(ang) * (L.rCrown + 0.16 * S), (L.pylonTopY + L.crownY) * 0.5 + 0.06 * S, Math.sin(ang) * (L.rCrown + 0.16 * S)];
            const p2 = [Math.cos(ang) * L.rCrown, L.crownY, Math.sin(ang) * L.rCrown];
            const ribGeo = makeTaperedTube([p0, p1, p2], [0.052 * S, 0.044 * S, 0.038 * S], 10, 8, { profile: 'd_trim' });
            animGroup.add(makeMesh(`gen_cage_rib_${i + 1}`, ribGeo, matFrame));
            ribGeo.dispose();
        }

        for (let s = 0; s < 3; s++) {
            const a = (s / 3) * Math.PI * 2;
            makeStrutBetween(
                `gen_crown_spoke_${s + 1}`,
                [Math.cos(a) * L.rCrown, L.crownY, Math.sin(a) * L.rCrown],
                [0, L.crownY + 0.05 * S, 0],
                [0.028 * S, 0.024 * S],
                matBrass,
                { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
            );
        }

        const zenithGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.crownY - 0.04 * S], [0.16 * S, L.crownY - 0.04 * S],
            [0.14 * S, L.crownY + 0.08 * S], [0.09 * S, L.crownY + 0.22 * S],
            [0.045 * S, L.crownY + 0.32 * S], [0, L.crownY + 0.35 * S]
        ], 14));
        animGroup.add(markNamedPart(makeMesh('gen_zenith_emitter', zenithGeo, matArmor)));
        zenithGeo.dispose();

        const apexBeacon = makeMesh('gen_zenith_beacon', new THREE.SphereGeometry(0.068 * S, 12, 10), matCore, false);
        apexBeacon.position.set(0, L.crownY + 0.37 * S, 0);
        animGroup.add(apexBeacon);
    }

    // 9. Hero Asymmetry: Rear-Left Auxiliary Capacitor Bank & Telemetry Mast (Always Active)
    const capGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.44 * S],
        [0.082 * S, 0.48 * S], [0.082 * S, 0.52 * S], [0, 0.52 * S]
    ], 12);
    const capA = markNamedPart(makeMesh('gen_aux_capacitor_a', capGeo, matArmor));
    capA.position.set(-0.78 * S, L.baseH - 0.015 * S, -0.72 * S);
    const capB = makeMesh('gen_aux_capacitor_b', capGeo, matArmor);
    capB.position.set(-0.56 * S, L.baseH - 0.015 * S, -0.86 * S);
    animGroup.add(capA, capB);
    capGeo.dispose();

    makeStrutBetween(
        'gen_aux_busbar',
        [-0.74 * S, L.baseH + 0.36 * S, -0.70 * S],
        [-0.36 * S, L.baseH + L.deckH + 0.28 * S, -0.44 * S],
        [0.030 * S, 0.030 * S],
        matBrass,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const mastGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.018 * S, 0.56 * S], [0, 0.56 * S]], 8);
    const mast = makeMesh('gen_telemetry_mast', mastGeo, matFrame);
    mast.position.set(-0.78 * S, L.baseH + 0.49 * S, -0.72 * S);
    animGroup.add(mast);
    mastGeo.dispose();

    const mastTip = makeMesh('gen_mast_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matCore, false);
    mastTip.position.set(-0.78 * S, L.baseH + 1.06 * S, -0.72 * S);
    animGroup.add(mastTip);

    // 10. Optional Front-Right Tactical Control Console & Analog Gauge (Structure Knob 2)
    if (L.hasControlConsole) {
        const consoleGroup = new THREE.Group();
        consoleGroup.name = 'gen_console_assembly';
        consoleGroup.position.set(0.76 * S, L.baseH - 0.015 * S, 0.78 * S);
        consoleGroup.rotation.y = Math.PI * 0.24;
        animGroup.add(consoleGroup);

        const standMesh = markNamedPart(makeMesh('gen_console_stand', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.62 * S, 0.24 * S, 0.028 * S, 2, 2.5)), matFrame));
        standMesh.position.set(0, 0.31 * S, 0);
        consoleGroup.add(standMesh);

        const headMesh = makeMesh('gen_console_head', bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.30 * S, 0.14 * S, 0.038 * S, 0.026 * S, 0.016 * S, { upAxis: '+z' })), matArmor);
        headMesh.position.set(0, 0.68 * S, 0.03 * S);
        headMesh.rotation.x = -0.38;
        consoleGroup.add(headMesh);

        const matScreen = makeCanvasDecal('mat_gen_console_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.beginPath();
            ctx2d.arc(w * 0.28, h * 0.52, 66, Math.PI, 0);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('DOME: 98.4%', w * 0.48, 86, w * 0.46);
            ctx2d.fillStyle = '#E6ECF2';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('FLUX: NOMINAL', w * 0.48, 134, w * 0.46);
            for (let b = 0; b < 6; b++) {
                ctx2d.fillStyle = b < 5 ? glowHex : '#FF9E2C';
                ctx2d.fillRect(w * 0.48 + b * 36, 166, 26, 44);
            }
        }, { width: 512, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
        mountSurfaceDecal('gen_console_telemetry', headMesh, matScreen, [0.36 * S, 0.20 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.026 * S, surfaceOffset: 0.004 * S, parent: consoleGroup
        });

        const dialPodGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.085 * S, 0.055 * S], [0, 0.055 * S]], 16);
        dialPodGeo.rotateX(Math.PI * 0.5);
        const dialPod = makeMesh('gen_pressure_dial_pod', dialPodGeo, matBrass);
        dialPod.position.set(-0.08 * S, 0.44 * S, 0.115 * S);
        consoleGroup.add(dialPod);
        dialPodGeo.dispose();

        const matGauge = makeCanvasDecal('mat_gen_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141923';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6ECF2';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.28); ctx2d.stroke();
            ctx2d.fillStyle = '#E6ECF2';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
        mountSurfaceDecal('gen_pressure_gauge_face', dialPod, matGauge, [0.15 * S, 0.15 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: consoleGroup
        });
    }

    // 11. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_gen_base', type: 'box', parentNode: animGroup,
        center: [0, (L.baseH + L.deckH) * 0.5, 0],
        halfExtents: [L.rBase * 0.96, (L.baseH + L.deckH) * 0.5, L.rBase * 0.96],
        layer: 'mechanism'
    });
    addAutoCollider([reactorPedestal, glassDome, ringOuterPivot], {
        name: 'col_gen_core_tower', type: 'capsule', parentNode: animGroup, layer: 'mechanism'
    });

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