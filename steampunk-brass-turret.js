// Asset: steampunk_brass_turret | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: 360-deg yaw cupola, elevating recoil barrel(s), spinning clockwork gear & governor flywheel, flanged steam ports

export const meta = {
    id: 'steampunk_brass_turret',
    name: 'Steampunk Brass Turret',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'pipe_ports'],
    sceneTags: ['steampunk', 'turret', 'brass', 'cannon', 'clockwork', 'machinery', 'defense'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'copper_verdigris', 'obsidian_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasBoilerStack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Brass Twin-Gun', values: { colorway: 'royal_brass', accentColor: '', barrelCount: 2, hasBoilerStack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Iron Mortar', values: { colorway: 'obsidian_iron', accentColor: '', barrelCount: 1, hasBoilerStack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Verdigris Battery', values: { colorway: 'copper_verdigris', accentColor: '', barrelCount: 2, hasBoilerStack: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Aether Overdrive', values: { colorway: 'royal_brass', accentColor: '#00E5FF', barrelCount: 2, hasBoilerStack: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Single Siege Boiler', values: { colorway: 'copper_verdigris', accentColor: '#FF9E2C', barrelCount: 1, hasBoilerStack: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steampunk_steam_generator', 'steampunk_pressure_valve_pipe', 'steampunk_clockwork_automaton', 'steampunk_airship_dock_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_brass', 'copper_verdigris', 'obsidian_iron'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = clampInt(options.barrelCount, 1, 2, 2);
    const hasBoilerStack = options.hasBoilerStack !== undefined ? Boolean(options.hasBoilerStack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, hasBoilerStack, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_brass: { iron: '#3A414A', brass: '#D4A24C', copper: '#B86B43', base: '#2B3038', leather: '#5A3A22', glow: '#FF9E2C' },
        copper_verdigris: { iron: '#3D5A58', brass: '#CFA05A', copper: '#C47048', base: '#293234', leather: '#583E2B', glow: '#00E5FF' },
        obsidian_iron: { iron: '#2A2E36', brass: '#B89B62', copper: '#8E5A3C', base: '#1E2128', leather: '#463022', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barrelCount,
        hasBoilerStack,
        baseW: 1.44 * S,
        baseH: 0.20 * S,
        baseD: 1.44 * S,
        pedestalH: 0.56 * S,
        slewY: 0.76 * S,
        portY: 0.44 * S,
        portX: 0.54 * S,
        trunnionLocalY: 0.44 * S,
        trunnionLocalZ: 0.06 * S,
        cradleHalfW: 0.30 * S,
        barrelLen: (barrelCount === 2 ? 0.96 : 1.06) * S,
        rBarrel: (barrelCount === 2 ? 0.068 : 0.115) * S,
        barrelOffsetX: 0.125 * S,
        recoilStroke: 0.16 * S,
        muzzleLocalZ: (barrelCount === 2 ? 1.18 : 1.28) * S,
        rSideGear: 0.21 * S,
        rFlywheel: 0.17 * S,
        bustleZ: -0.44 * S
    });

    const matBase = makeMat('mat_turret_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone' });
    const matIron = makeMat('mat_turret_iron', 'primary_surface', { color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset });
    const matBrass = makeMat('mat_turret_brass', 'secondary_trim', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCopper = makeMat('mat_turret_copper', 'metal_hardware', { color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matGearX = makeMat('mat_turret_gear_x', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matGearY = makeMat('mat_turret_gear_y', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matLeather = makeMat('mat_turret_leather', 'cloth_accent', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matGlass = makeMat('mat_turret_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.58, depthWrite: false });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_base) matByName.mat_turret_base.color.set(p.base);
        if (matByName.mat_turret_iron) matByName.mat_turret_iron.color.set(p.iron);
        if (matByName.mat_turret_brass) matByName.mat_turret_brass.color.set(p.brass);
        if (matByName.mat_turret_copper) matByName.mat_turret_copper.color.set(p.copper);
        if (matByName.mat_turret_gear_x) matByName.mat_turret_gear_x.color.set(p.brass);
        if (matByName.mat_turret_gear_y) matByName.mat_turret_gear_y.color.set(p.brass);
        if (matByName.mat_turret_leather) matByName.mat_turret_leather.color.set(p.leather);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.30);
            setNightEmissive(matByName.mat_turret_glow, g, 1.55);
        }
    });

    const baseSlab = markNamedPart(makeMesh('turret_base_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.45), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const matPlate = makeCanvasDecal('mat_turret_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2218';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F5DCA0';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV STEAM', w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.42 });
    mountSurfaceDecal('turret_front_nameplate', baseSlab, matPlate, [0.46 * S, 0.14 * S], { face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup });

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.38 * S, 0.03 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.038 * S], [0.036 * S, 0.052 * S], [0, 0.052 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const fx = Math.cos(ang) * 0.72 * S;
        const fz = Math.sin(ang) * 0.72 * S;
        const foot = makeMesh(`turret_outrigger_foot_${i + 1}`, footGeo, matIron);
        foot.position.set(fx, 0.08 * S, fz);
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);
        const bolt = makeMesh(`turret_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(fx * 1.04, 0.155 * S, fz * 1.04);
        animGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.56 * S, 0], [0.56 * S, 0.08 * S], [0.48 * S, 0.12 * S],
        [0.44 * S, 0.42 * S], [0.50 * S, 0.48 * S], [0.50 * S, L.pedestalH], [0, L.pedestalH]
    ], 18));
    const pedestal = markNamedPart(makeMesh('turret_pedestal_column', pedGeo, matIron));
    pedestal.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const slewRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, 0.54 * S, 0.48 * S, 0.48), 0.07 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const slewRing = makeMesh('turret_slew_ring_gear', slewRingGeo, matBrass);
    slewRing.position.set(0, L.slewY - 0.045 * S, 0);
    animGroup.add(slewRing);
    slewRingGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.155 * S, 0], [0.155 * S, 0.042 * S],
        [0.118 * S, 0.042 * S], [0.118 * S, 0.17 * S], [0.085 * S, 0.17 * S], [0, 0.17 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`turret_steam_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matCopper);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.portX - 0.14 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.54 * S, 0], [0.56 * S, 0.04 * S], [0.52 * S, 0.11 * S], [0, 0.11 * S]
    ], 18));
    const deck = markNamedPart(makeMesh('turret_rotary_deck', deckGeo, matIron));
    deck.position.set(0, -0.01 * S, 0);
    turretYaw.add(deck);
    deckGeo.dispose();

    const cupolaBody = markNamedPart(makeMesh('turret_cupola_core', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.36 * S, 0.82 * S, 0.05 * S, 2, 2.5)), matIron));
    cupolaBody.position.set(0, 0.24 * S, -0.04 * S);
    turretYaw.add(cupolaBody);

    const brassBand = makeMesh('turret_cupola_brass_band', makeRoundedBox(0.80 * S, 0.07 * S, 0.86 * S, 0.018 * S, 2, 2.55), matBrass);
    brassBand.position.set(0, 0.16 * S, -0.04 * S);
    turretYaw.add(brassBand);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.44 * S, 0.46 * S, 0.026 * S, 2, 2.5));
    const trunnionCapGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.04 * S], [0.065 * S, 0.055 * S], [0, 0.055 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matIron);
        cheek.position.set(sgn * (L.cradleHalfW + 0.055 * S), 0.36 * S, L.trunnionLocalZ);
        turretYaw.add(cheek);
        const cap = makeMesh(`turret_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, trunnionCapGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cradleHalfW + 0.105 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();

    const scopeBracket = makeStrutBetween('turret_scope_bracket', [0.34 * S, 0.38 * S, 0.04 * S], [0.46 * S, 0.56 * S, 0.14 * S], 0.028 * S, matCopper, { parent: turretYaw });
    const scopeTubeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.072 * S, 0.06 * S], [0.062 * S, 0.07 * S],
        [0.062 * S, 0.30 * S], [0.088 * S, 0.34 * S], [0.088 * S, 0.40 * S], [0, 0.40 * S]
    ], 14);
    scopeTubeGeo.rotateX(Math.PI * 0.5);
    const scopeTube = markNamedPart(makeMesh('turret_optic_rangefinder', scopeTubeGeo, matBrass));
    scopeTube.position.set(0.46 * S, 0.58 * S, -0.02 * S);
    turretYaw.add(scopeTube);
    scopeTubeGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(0.064 * S, 12, 8);
    lensGeo.scale(1, 1, 0.45);
    const scopeLens = makeMesh('turret_optic_lens', lensGeo, matGlass, false);
    scopeLens.position.set(0.46 * S, 0.58 * S, 0.375 * S);
    turretYaw.add(scopeLens);
    lensGeo.dispose();

    const scopeGlowRing = makeMesh('turret_optic_glow_ring', new THREE.TorusGeometry(0.066 * S, 0.010 * S, 8, 16), matGlow, false);
    scopeGlowRing.position.set(0.46 * S, 0.58 * S, 0.378 * S);
    turretYaw.add(scopeGlowRing);

    const gearHousing = makeMesh('turret_clockwork_box', makeRoundedBox(0.14 * S, 0.24 * S, 0.30 * S, 0.022 * S, 2, 2.5), matCopper);
    gearHousing.position.set(-0.40 * S, 0.26 * S, -0.14 * S);
    turretYaw.add(gearHousing);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYaw, [-0.49 * S, 0.26 * S, -0.14 * S], {
        role: 'clockwork_gear', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sideCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rSideGear, L.rSideGear * 0.78, 0.46), 0.055 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('turret_clockwork_gear', sideCogGeo, matGearX)));
    sideCogGeo.dispose();
    const sideHubGeo = makeLatheProfile([[0, -0.045 * S], [0.075 * S, -0.045 * S], [0.075 * S, 0.045 * S], [0, 0.045 * S]], 12);
    sideHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('turret_clockwork_hub', sideHubGeo, matIron));
    sideHubGeo.dispose();

    const gaugeHousingGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.115 * S, 0.07 * S], [0.105 * S, 0.08 * S], [0, 0.08 * S]], 16);
    gaugeHousingGeo.rotateX(-Math.PI * 0.5);

    const matGauge = makeCanvasDecal('mat_turret_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F6EBD2';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3A2A1A';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.7, 0.55); ctx2d.stroke();
        ctx2d.strokeStyle = '#1E1A16';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#B86B43';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.05 });

    if (hasBoilerStack) {
        const boilerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.34 * S], [0.18 * S, -0.34 * S], [0.22 * S, -0.30 * S],
            [0.22 * S, 0.30 * S], [0.18 * S, 0.34 * S], [0, 0.34 * S]
        ], 16));
        boilerGeo.rotateZ(-Math.PI * 0.5);
        const boilerDrum = markNamedPart(makeMesh('turret_steam_boiler', boilerGeo, matCopper));
        boilerDrum.position.set(0, 0.34 * S, L.bustleZ);
        turretYaw.add(boilerDrum);
        boilerGeo.dispose();

        const strapGeo = makeLatheProfile([[0.215 * S, -0.028 * S], [0.238 * S, -0.028 * S], [0.238 * S, 0.028 * S], [0.215 * S, 0.028 * S]], 16);
        strapGeo.rotateZ(-Math.PI * 0.5);
        for (const sx of [-0.18 * S, 0.18 * S]) {
            const strap = makeMesh(`turret_boiler_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
            strap.position.set(sx, 0.34 * S, L.bustleZ);
            turretYaw.add(strap);
        }
        strapGeo.dispose();

        const stackGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.068 * S, 0.38 * S], [0.095 * S, 0.44 * S],
            [0.095 * S, 0.48 * S], [0.052 * S, 0.48 * S], [0, 0.44 * S]
        ], 12));
        for (const sgn of [-1, 1]) {
            const stack = markNamedPart(makeMesh(`turret_exhaust_stack_${sgn > 0 ? 'l' : 'r'}`, stackGeo, matCopper));
            stack.position.set(sgn * 0.21 * S, 0.44 * S, L.bustleZ - 0.04 * S);
            stack.rotation.x = -0.14;
            turretYaw.add(stack);
            const collar = makeMesh(`turret_stack_crown_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.088 * S, 0.014 * S, 8, 14), matBrass);
            collar.rotation.x = Math.PI * 0.5 - 0.14;
            collar.position.set(sgn * 0.21 * S, 0.89 * S, L.bustleZ - 0.105 * S);
            turretYaw.add(collar);
            const ventCore = makeMesh(`turret_stack_ember_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.044 * S, 10, 8), matGlow, false);
            ventCore.position.set(sgn * 0.21 * S, 0.88 * S, L.bustleZ - 0.102 * S);
            turretYaw.add(ventCore);
        }
        stackGeo.dispose();

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0, 0.60 * S, L.bustleZ], {
            role: 'governor_flywheel', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const flyCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rFlywheel, L.rFlywheel * 0.78, 0.45), 0.04 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 }));
        rotorPivot.add(markNamedPart(makeMesh('turret_governor_wheel', flyCogGeo, matGearY)));
        flyCogGeo.dispose();
        const stemGeo = makeLatheProfile([[0, -0.10 * S], [0.036 * S, -0.10 * S], [0.036 * S, 0.06 * S], [0, 0.06 * S]], 10);
        rotorPivot.add(makeMesh('turret_governor_spindle', stemGeo, matIron));
        stemGeo.dispose();

        const gaugeHost = makeMesh('turret_rear_gauge_housing', gaugeHousingGeo, matBrass);
        gaugeHost.position.set(0, 0.34 * S, L.bustleZ - 0.20 * S);
        turretYaw.add(gaugeHost);
        mountSurfaceDecal('turret_pressure_dial', gaugeHost, matGauge, [0.18 * S, 0.18 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYaw });
    } else {
        const bustleBox = markNamedPart(makeMesh('turret_counterweight_bustle', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.28 * S, 0.28 * S, 0.035 * S, 2, 2.5)), matIron));
        bustleBox.position.set(0, 0.26 * S, L.bustleZ - 0.02 * S);
        turretYaw.add(bustleBox);

        const gaugeHost = makeMesh('turret_rear_gauge_housing', gaugeHousingGeo, matBrass);
        gaugeHost.position.set(0, 0.26 * S, L.bustleZ - 0.14 * S);
        turretYaw.add(gaugeHost);
        mountSurfaceDecal('turret_pressure_dial', gaugeHost, matGauge, [0.18 * S, 0.18 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYaw });

        const beaconBase = makeMesh('turret_beacon_base', makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.04 * S], [0.052 * S, 0.06 * S], [0, 0.06 * S]], 10), matBrass);
        beaconBase.position.set(0, 0.39 * S, L.bustleZ - 0.02 * S);
        const beaconBulb = makeMesh('turret_status_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matGlow, false);
        beaconBulb.position.set(0, 0.46 * S, L.bustleZ - 0.02 * S);
        turretYaw.add(beaconBase, beaconBulb);
    }
    gaugeHousingGeo.dispose();

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    }));

    const breechBlock = markNamedPart(makeMesh('turret_breech_receiver', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.30 * S, 0.44 * S, 0.035 * S, 2, 2.5)), matIron));
    breechBlock.position.set(0, 0, 0.04 * S);
    barrelPitch.add(breechBlock);

    const gunShield = markNamedPart(makeMesh('turret_mantlet_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.38 * S, 0.09 * S, 0.028 * S, 2, 2.45)), matBrass));
    gunShield.position.set(0, 0.02 * S, 0.27 * S);
    barrelPitch.add(gunShield);

    const gripStrap = makeMesh('turret_breech_leather_pad', makeRoundedBox(0.32 * S, 0.06 * S, 0.24 * S, 0.015 * S, 2, 2.5), matLeather);
    gripStrap.position.set(0, 0.155 * S, 0.02 * S);
    barrelPitch.add(gripStrap);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const buildBarrelAssembly = (suffix, xOff, rB, len) => {
        const bGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [rB * 1.28, 0], [rB * 1.28, len * 0.26], [rB * 1.06, len * 0.30],
            [rB * 0.94, len * 0.84], [rB * 1.32, len * 0.88], [rB * 1.32, len * 0.98],
            [rB * 0.72, len], [0, len * 0.94]
        ], 16));
        bGeo.rotateX(Math.PI * 0.5);
        const barrel = markNamedPart(makeMesh(`turret_barrel_${suffix}`, bGeo, matBrass));
        barrel.position.set(xOff, 0, 0.24 * S);
        recoilPivot.add(barrel);
        bGeo.dispose();

        const jacketGeo = makeLatheProfile([[rB * 1.02, 0], [rB * 1.40, 0], [rB * 1.40, 0.045 * S], [rB * 1.02, 0.045 * S]], 14);
        jacketGeo.rotateX(Math.PI * 0.5);
        for (let f = 0; f < 3; f++) {
            const fin = makeMesh(`turret_cooling_ring_${suffix}_${f + 1}`, jacketGeo, matCopper);
            fin.position.set(xOff, 0, (0.44 + f * 0.14) * S);
            recoilPivot.add(fin);
        }
        jacketGeo.dispose();

        const coilRing = makeMesh(`turret_aether_coil_${suffix}`, new THREE.TorusGeometry(rB * 1.18, 0.014 * S, 8, 16), matGlow, false);
        coilRing.position.set(xOff, 0, 0.36 * S);
        recoilPivot.add(coilRing);
    };

    if (barrelCount === 2) {
        buildBarrelAssembly('l', L.barrelOffsetX, L.rBarrel, L.barrelLen);
        buildBarrelAssembly('r', -L.barrelOffsetX, L.rBarrel, L.barrelLen);
        const yoke = makeMesh('turret_twin_barrel_yoke', makeRoundedBox(0.36 * S, 0.08 * S, 0.08 * S, 0.016 * S, 2, 2.5), matIron);
        yoke.position.set(0, 0, 0.78 * S);
        recoilPivot.add(yoke);
        const recupGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.56 * S], [0, 0.56 * S]], 12);
        recupGeo.rotateX(Math.PI * 0.5);
        const recup = makeMesh('turret_recoil_recuperator', recupGeo, matCopper);
        recup.position.set(0, -0.095 * S, 0.24 * S);
        recoilPivot.add(recup);
        recupGeo.dispose();
    } else {
        buildBarrelAssembly('main', 0, L.rBarrel, L.barrelLen);
        const bufGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.52 * S], [0, 0.52 * S]], 12);
        bufGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const buf = makeMesh(`turret_recoil_buffer_${sgn > 0 ? 'l' : 'r'}`, bufGeo, matCopper);
            buf.position.set(sgn * 0.145 * S, -0.075 * S, 0.24 * S);
            recoilPivot.add(buf);
        }
        bufGeo.dispose();
    }

    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', turretYaw, [0, hasBoilerStack ? 0.92 * S : 0.48 * S, L.bustleZ - 0.10 * S], [-0.14, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([baseSlab, pedestal], { name: 'col_turret_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_turret_cupola', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_turret_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}