// Asset: soviet_iron_curtain_projector | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'soviet_iron_curtain_projector',
    name: 'Soviet Iron Curtain Projector',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_projector'],
    sceneTags: ['soviet', 'iron_curtain', 'projector', 'superweapon', 'machinery', 'military', 'generator', 'coil'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'soviet_crimson', options: ['soviet_crimson', 'steel_bunker', 'arctic_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasUpperCrown: { type: 'boolean', group: 'structure', default: true },
        hasBlastShields: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Red Iron Curtain', values: { colorway: 'soviet_crimson', accentColor: '', coilCount: 6, hasUpperCrown: true, hasBlastShields: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Emitter', values: { colorway: 'steel_bunker', accentColor: '', coilCount: 4, hasUpperCrown: false, hasBlastShields: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Fortress Array Max', values: { colorway: 'soviet_crimson', accentColor: '#FF2A3C', coilCount: 8, hasUpperCrown: true, hasBlastShields: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Overcharged Night Core', values: { colorway: 'steel_bunker', accentColor: '#FF3B6B', coilCount: 6, hasUpperCrown: true, hasBlastShields: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Open-Top Coil', values: { colorway: 'arctic_iron', accentColor: '#00E5FF', coilCount: 8, hasUpperCrown: false, hasBlastShields: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['soviet_tesla_coil_tower', 'heavy_apocalypse_tank', 'nuclear_reactor_silo', 'armored_radar_dome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['soviet_crimson', 'steel_bunker', 'arctic_iron'], 'soviet_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilCount = clampInt(options.coilCount, 4, 8, 6);
    const hasUpperCrown = options.hasUpperCrown !== undefined ? Boolean(options.hasUpperCrown) : true;
    const hasBlastShields = options.hasBlastShields !== undefined ? Boolean(options.hasBlastShields) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilCount, hasUpperCrown, hasBlastShields, nightMode, scale: S });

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
        soviet_crimson: { armor: '#434952', trim: '#A82834', iron: '#2A2F38', brass: '#D4A24C', steel: '#B8C4D0', base: '#343942', glow: '#FF2E43' },
        steel_bunker: { armor: '#4D5662', trim: '#C96A2B', iron: '#262B33', brass: '#C8A658', steel: '#C2CDD8', base: '#2F343D', glow: '#FF6B2C' },
        arctic_iron: { armor: '#687482', trim: '#2E628E', iron: '#2C333D', brass: '#B8C6D4', steel: '#DCE4EC', base: '#3E4652', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.soviet_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilCount,
        baseW: 1.72 * S,
        baseH: 0.20 * S,
        baseD: 1.56 * S,
        deckW: 1.38 * S,
        deckH: 0.34 * S,
        deckD: 1.22 * S,
        deckTopY: 0.54 * S,
        coreY: 1.16 * S,
        rCore: 0.16 * S,
        rInnerRing: 0.28 * S,
        rOuterRing: 0.40 * S,
        pylonX: 0.62 * S,
        pylonTopY: 1.66 * S,
        crownY: 1.74 * S,
        rFlange: 0.14 * S,
        xfmrX: 0.84 * S,
        valveX: -0.78 * S
    });

    const matBase = makeMat('mat_ic_concrete', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_ic_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matDarkIron = makeMat('mat_ic_dark_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matTrim = makeMat('mat_ic_crimson_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.22
    });
    const matBrassRotor = makeMat('mat_ic_brass_rotor', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matSteelRotor = makeMat('mat_ic_steel_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCopper = makeMat('mat_ic_copper', 'metal_hardware', {
        color: '#B86E3E', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_ic_glass', 'glass_clear', {
        color: '#9ED8F0', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matCoreGlow = makeMat('mat_ic_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.soviet_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ic_concrete) matByName.mat_ic_concrete.color.set(p.base);
        if (matByName.mat_ic_armor) matByName.mat_ic_armor.color.set(p.armor);
        if (matByName.mat_ic_dark_iron) matByName.mat_ic_dark_iron.color.set(p.iron);
        if (matByName.mat_ic_crimson_trim) matByName.mat_ic_crimson_trim.color.set(p.trim);
        if (matByName.mat_ic_brass_rotor) matByName.mat_ic_brass_rotor.color.set(p.brass);
        if (matByName.mat_ic_steel_rotor) matByName.mat_ic_steel_rotor.color.set(p.steel);
        if (matByName.mat_ic_core_glow) {
            matByName.mat_ic_core_glow.color.set(g);
            setDayEmissive(matByName.mat_ic_core_glow, g, 0.38);
            setNightEmissive(matByName.mat_ic_core_glow, g, 1.65);
        }
    });

    // 1. Primary Brutalist Concrete Plinth & Stepped Armored Deck
    const basePlinth = markNamedPart(makeMesh(
        'ic_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.5, 0.94)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const armorDeck = markNamedPart(makeMesh(
        'ic_armor_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.55, 0.92)),
        matArmor
    ));
    armorDeck.position.set(0, L.baseH + L.deckH * 0.5 - 0.01 * S, 0);
    animGroup.add(armorDeck);

    const crimsonBand = makeMesh(
        'ic_deck_crimson_band',
        makeRoundedBox(L.deckW + 0.025 * S, 0.075 * S, L.deckD + 0.025 * S, 0.015 * S, 2, 2.5),
        matTrim
    );
    crimsonBand.position.set(0, L.baseH + L.deckH * 0.66, 0);
    animGroup.add(crimsonBand);

    const anchorBoltGeo = makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`ic_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matDarkIron);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.018 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // 2. Central Lower Emitter Well & Pedestal Collar
    const emitterWellGeo = makeLatheProfile([
        [0, 0],
        [0.44 * S, 0],
        [0.44 * S, 0.08 * S],
        [0.36 * S, 0.14 * S],
        [0.32 * S, 0.24 * S],
        [0.24 * S, 0.30 * S],
        [0.18 * S, 0.36 * S],
        [0, 0.36 * S]
    ], 18);
    const emitterWell = markNamedPart(makeMesh('ic_emitter_pedestal', bakeConvexEdgeHighlight(emitterWellGeo), matDarkIron));
    emitterWell.position.set(0, L.deckTopY - 0.02 * S, 0);
    animGroup.add(emitterWell);

    const emitterCoilRing = makeMesh(
        'ic_lower_focus_ring',
        new THREE.TorusGeometry(0.26 * S, 0.032 * S, 10, 20),
        matCopper
    );
    emitterCoilRing.rotation.x = Math.PI * 0.5;
    emitterCoilRing.position.set(0, L.deckTopY + 0.29 * S, 0);
    animGroup.add(emitterCoilRing);

    const emitterLens = makeMesh(
        'ic_lower_emitter_lens',
        makeLatheProfile([[0, 0], [0.15 * S, 0], [0.14 * S, 0.04 * S], [0, 0.05 * S]], 14),
        matCoreGlow,
        false
    );
    emitterLens.position.set(0, L.deckTopY + 0.33 * S, 0);
    animGroup.add(emitterLens);

    // 3. Front Recessed Control Console + Circular Analog Voltage Gauge + Hazard Decal
    const frontConsole = markNamedPart(makeMesh(
        'ic_front_console',
        makeRecessedPanel(0.56 * S, 0.24 * S, 0.14 * S, 0.036 * S, 0.032 * S, 0.012 * S, { upAxis: '+z' }),
        matDarkIron
    ));
    frontConsole.position.set(0, L.baseH + 0.16 * S, L.deckD * 0.5 + 0.04 * S);
    animGroup.add(frontConsole);

    const matHazardDecal = makeCanvasDecal('mat_ic_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        const stripeW = 28;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + stripeW, h);
            ctx2d.lineTo(x + stripeW + h * 0.45, h * 0.68);
            ctx2d.lineTo(x + h * 0.45, h * 0.68);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#A82834';
        ctx2d.fillRect(16, 18, w - 32, h * 0.42);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IRON CURTAIN MK-IV', w * 0.5, 18 + h * 0.21, w - 52);
    }, { width: 512, height: 192, transparent: false, roughness: 0.48 });

    mountSurfaceDecal('ic_front_stencil', frontConsole, matHazardDecal, [0.46 * S, 0.15 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeHousing = makeMesh(
        'ic_gauge_housing',
        makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.06 * S], [0, 0.06 * S]], 16),
        matBrassRotor
    );
    gaugeHousing.rotation.x = Math.PI * 0.5;
    gaugeHousing.position.set(-0.42 * S, L.baseH + 0.18 * S, L.deckD * 0.5 - 0.01 * S);
    animGroup.add(gaugeHousing);

    const matGaugeDecal = makeCanvasDecal('mat_ic_voltage_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.8, Math.PI * 2.2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF2E43';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.85, Math.PI * 2.2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });

    mountSurfaceDecal('ic_voltage_dial', gaugeHousing, matGaugeDecal, [0.155 * S, 0.155 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 4. Twin Brutalist Armored Arc-Pylons (Outside 360-deg Rotor Sweep)
    const pylonPts = [
        [-0.14 * S, 0],
        [0.14 * S, 0],
        [0.11 * S, 0.58 * S],
        [0.06 * S, 1.12 * S],
        [-0.08 * S, 1.12 * S],
        [-0.13 * S, 0.58 * S]
    ];
    const pylonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pylonPts, 0.26 * S, 0.018 * S, { axis: 'z', bevelSegments: 2 }));
    const insulatorGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.04 * S], [0.075 * S, 0.05 * S],
        [0.105 * S, 0.07 * S], [0.105 * S, 0.11 * S], [0.075 * S, 0.12 * S],
        [0.105 * S, 0.14 * S], [0.105 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const pylon = markNamedPart(makeMesh(`ic_arc_pylon_${side}`, pylonGeo, matArmor));
        pylon.position.set(sgn * L.pylonX, L.deckTopY - 0.02 * S, 0);
        if (sgn < 0) pylon.rotation.y = Math.PI;
        animGroup.add(pylon);

        const capStrip = makeMesh(
            `ic_pylon_trim_${side}`,
            makeRoundedBox(0.08 * S, 0.42 * S, 0.30 * S, 0.012 * S, 1, 2.5),
            matTrim
        );
        capStrip.position.set(sgn * (L.pylonX + 0.05 * S), L.deckTopY + 0.46 * S, 0);
        animGroup.add(capStrip);

        const ins = makeMesh(`ic_pylon_insulator_${side}`, insulatorGeo, matCopper);
        ins.position.set(sgn * (L.pylonX - 0.02 * S), L.pylonTopY - 0.06 * S, 0);
        animGroup.add(ins);

        makeStrutBetween(
            `ic_pylon_brace_${side}`,
            [sgn * (L.pylonX + 0.14 * S), L.baseH + 0.04 * S, 0],
            [sgn * (L.pylonX + 0.03 * S), L.deckTopY + 0.56 * S, 0],
            [0.042 * S, 0.036 * S],
            matDarkIron,
            { embed: 0.02 * S, parent: animGroup }
        );
    }
    pylonGeo.dispose();
    insulatorGeo.dispose();

    // 5. Rear Heavy Cooling Radiator Bank & Armored Power Conduits (Back 3/4 Polish)
    const rearHousing = markNamedPart(makeMesh(
        'ic_rear_radiator_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.88 * S, 0.46 * S, 0.30 * S, 0.03 * S, 2, 2.5)),
        matDarkIron
    ));
    rearHousing.position.set(0, L.baseH + 0.30 * S, -L.deckD * 0.5 - 0.06 * S);
    animGroup.add(rearHousing);

    const finGeo = makeRoundedBox(0.76 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`ic_rear_cooling_fin_${f + 1}`, finGeo, matArmor);
        fin.position.set(0, L.baseH + 0.16 * S + f * 0.095 * S, -L.deckD * 0.5 - 0.20 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sgn of [-1, 1]) {
        const conduitGeo = makeTaperedTube([
            [sgn * 0.28 * S, L.baseH + 0.48 * S, -L.deckD * 0.5 - 0.04 * S],
            [sgn * 0.34 * S, L.deckTopY + 0.26 * S, -0.44 * S],
            [sgn * 0.22 * S, L.deckTopY + 0.22 * S, -0.22 * S]
        ], [0.042 * S, 0.038 * S, 0.036 * S], 14, 10);
        animGroup.add(makeMesh(`ic_rear_conduit_${sgn > 0 ? 'l' : 'r'}`, conduitGeo, matCopper));
    }

    // 6. Asymmetric Hero Accents (Strictly Outside 360-deg Rotor Sweep)
    // +X Side: High-Voltage Auxiliary Transformer + Telemetry Whip + Beacon
    const auxTransformer = markNamedPart(makeMesh(
        'ic_aux_transformer',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.52 * S, 0.34 * S, 0.025 * S, 2, 2.5)),
        matDarkIron
    ));
    auxTransformer.position.set(L.xfmrX, L.baseH + 0.26 * S, -0.26 * S);
    animGroup.add(auxTransformer);

    const beaconMount = makeMesh(
        'ic_beacon_mount',
        makeLatheProfile([[0, 0], [0.07 * S, 0], [0.07 * S, 0.04 * S], [0.05 * S, 0.06 * S], [0, 0.06 * S]], 10),
        matArmor
    );
    beaconMount.position.set(L.xfmrX, L.baseH + 0.51 * S, -0.26 * S);
    const statusBeacon = makeMesh('ic_status_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matCoreGlow, false);
    statusBeacon.position.set(L.xfmrX, L.baseH + 0.58 * S, -0.26 * S);
    animGroup.add(beaconMount, statusBeacon);

    const whipMast = makeMesh(
        'ic_telemetry_antenna',
        makeLatheProfile([[0, 0], [0.026 * S, 0], [0.018 * S, 0.35 * S], [0.008 * S, 0.72 * S], [0, 0.74 * S]], 8),
        matArmor
    );
    whipMast.position.set(L.xfmrX + 0.08 * S, L.baseH + 0.50 * S, -0.36 * S);
    animGroup.add(whipMast);

    // Side Flanged Pipe Ports (Left +X & Right -X)
    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange, 0], [L.rFlange, 0.045 * S], [0.10 * S, 0.045 * S], [0.10 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`ic_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matDarkIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.deckW * 0.5 - 0.02 * S), L.baseH + 0.18 * S, 0.22 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 7. Rotary Containment Assembly (Zeroed Pivots Centered at [0, L.coreY, 0])
    const outerRingPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerTorusGeo = new THREE.TorusGeometry(L.rOuterRing, 0.046 * S, 12, 28);
    outerTorusGeo.rotateX(Math.PI * 0.5);
    outerRingPivot.add(markNamedPart(makeMesh('ic_outer_containment_ring', outerTorusGeo, matSteelRotor)));
    outerTorusGeo.dispose();

    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.17 * S, 0.09 * S, 0.014 * S, 2, 2.5));
    for (let i = 0; i < L.coilCount; i++) {
        const ang = (i / L.coilCount) * Math.PI * 2;
        const vane = makeMesh(`ic_outer_coil_vane_${i + 1}`, vaneGeo, matBrassRotor);
        vane.position.set(Math.sin(ang) * (L.rOuterRing + 0.02 * S), 0, Math.cos(ang) * (L.rOuterRing + 0.02 * S));
        vane.rotation.y = ang;
        outerRingPivot.add(vane);
    }
    vaneGeo.dispose();

    const innerRingPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerTorusGeo = new THREE.TorusGeometry(L.rInnerRing, 0.028 * S, 10, 24);
    innerTorusGeo.rotateX(Math.PI * 0.5);
    innerRingPivot.add(markNamedPart(makeMesh('ic_inner_induction_ring', innerTorusGeo, matBrassRotor)));
    innerTorusGeo.dispose();

    const nodeGeo = new THREE.OctahedronGeometry(0.036 * S, 0);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const node = makeMesh(`ic_inner_field_node_${i + 1}`, nodeGeo, matCoreGlow, false);
        node.position.set(Math.sin(ang) * L.rInnerRing, 0, Math.cos(ang) * L.rInnerRing);
        innerRingPivot.add(node);
    }
    nodeGeo.dispose();

    // Central Energy Core Pivot (Hardware Contract Standard Node)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.9 }
    }));

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    const coreCrystal = markNamedPart(makeMesh('ic_singularity_core', coreCrystalGeo, matCoreGlow, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const coreGlassShell = makeMesh('ic_core_containment_glass', new THREE.SphereGeometry(L.rCore * 1.38, 16, 12), matGlass, false);
    coreGlassShell.userData.allowFloat = true;
    corePivot.add(coreGlassShell);

    const coreEquatorialBand = new THREE.TorusGeometry(L.rCore * 1.42, 0.016 * S, 8, 20);
    coreEquatorialBand.rotateX(Math.PI * 0.5);
    const coreBandMesh = makeMesh('ic_core_equatorial_band', coreEquatorialBand, matBrassRotor);
    coreBandMesh.userData.allowFloat = true;
    corePivot.add(coreBandMesh);
    coreEquatorialBand.dispose();

    // 8. Structure Knob 1: Upper Magnetic Collector Crown & Arc Horns
    if (hasUpperCrown) {
        const crownArchGeo = makeTaperedTube([
            [-L.pylonX, L.pylonTopY - 0.04 * S, 0],
            [-0.36 * S, L.crownY + 0.08 * S, 0],
            [0, L.crownY + 0.14 * S, 0],
            [0.36 * S, L.crownY + 0.08 * S, 0],
            [L.pylonX, L.pylonTopY - 0.04 * S, 0]
        ], [0.068 * S, 0.062 * S, 0.072 * S, 0.062 * S, 0.068 * S], 20, 10);
        animGroup.add(markNamedPart(makeMesh('ic_upper_crown_arch', bakeConvexEdgeHighlight(crownArchGeo), matArmor)));

        const crownHubGeo = makeLatheProfile([
            [0, -0.14 * S],
            [0.10 * S, -0.14 * S],
            [0.16 * S, -0.06 * S],
            [0.18 * S, 0.06 * S],
            [0.12 * S, 0.14 * S],
            [0.05 * S, 0.24 * S],
            [0, 0.26 * S]
        ], 16);
        const crownHub = markNamedPart(makeMesh('ic_upper_collector_hub', bakeConvexEdgeHighlight(crownHubGeo), matDarkIron));
        crownHub.position.set(0, L.crownY + 0.12 * S, 0);
        animGroup.add(crownHub);

        const crownEmitterTip = makeMesh('ic_upper_emitter_tip', new THREE.SphereGeometry(0.062 * S, 10, 8), matCoreGlow, false);
        crownEmitterTip.position.set(0, L.crownY - 0.02 * S, 0);
        animGroup.add(crownEmitterTip);

        for (const sgn of [-1, 1]) {
            const hornGeo = makeTaperedTube([
                [sgn * 0.12 * S, L.crownY + 0.22 * S, 0],
                [sgn * 0.26 * S, L.crownY + 0.42 * S, 0],
                [sgn * 0.18 * S, L.crownY + 0.60 * S, 0]
            ], [0.032 * S, 0.024 * S, 0.012 * S], 12, 8);
            animGroup.add(makeMesh(`ic_crown_arc_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matCopper));
        }
    }

    // 9. Structure Knob 2: Armored Blast Shields & Coolant Valve Wheel (-X Side)
    if (hasBlastShields) {
        const shieldPts = [
            [-0.24 * S, 0],
            [0.24 * S, 0],
            [0.18 * S, 0.34 * S],
            [-0.18 * S, 0.34 * S]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.065 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
        for (const sz of [-1, 1]) {
            const shield = makeMesh(`ic_blast_shield_${sz > 0 ? 'f' : 'b'}`, shieldGeo, matArmor);
            shield.position.set(0, L.deckTopY - 0.02 * S, sz * (L.deckD * 0.5 - 0.06 * S));
            shield.rotation.x = -sz * 0.24;
            animGroup.add(shield);
        }
        shieldGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.valveX, L.baseH + 0.32 * S, -0.22 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const valveRimGeo = new THREE.TorusGeometry(0.13 * S, 0.020 * S, 8, 16);
        valveRimGeo.rotateY(Math.PI * 0.5);
        valvePivot.add(makeMesh('ic_coolant_valve_rim', valveRimGeo, matTrim));
        valveRimGeo.dispose();
        const spokeGeo = makeRoundedBox(0.022 * S, 0.24 * S, 0.022 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('ic_coolant_valve_spoke_1', spokeGeo, matDarkIron);
        const sp2 = makeMesh('ic_coolant_valve_spoke_2', spokeGeo, matDarkIron);
        sp2.rotation.x = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();

        makeStrutBetween(
            'ic_valve_stem',
            [-L.deckW * 0.5 + 0.04 * S, L.baseH + 0.32 * S, -0.22 * S],
            [L.valveX, L.baseH + 0.32 * S, -0.22 * S],
            0.032 * S,
            matDarkIron,
            { embed: 0.02 * S, parent: animGroup }
        );
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.deckW * 0.5 + 0.14 * S), L.baseH + 0.18 * S, 0.22 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.deckW * 0.5 + 0.14 * S, L.baseH + 0.18 * S, 0.22 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', corePivot, [0, L.rCore * 1.45, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([basePlinth, armorDeck, rearHousing], { name: 'col_ic_base_bunker', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([emitterWell, outerRingPivot], { name: 'col_ic_projector_core', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([auxTransformer], { name: 'col_ic_aux_transformer', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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