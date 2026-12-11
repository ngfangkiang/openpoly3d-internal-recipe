// Asset: anchor_chain_capstan | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Maritime vertical-axis anchor chain capstan with whelped hourglass drum, pawl ratchet ring, removable capstan bars, and forged chain run.
// Rig: rotary_mechanism (rotor_pivot Y-spin + gear_pivot brake wheel), radial_y AO on spinning parts, 360-deg sweep-safe deck hardware.

export const meta = {
    id: 'anchor_chain_capstan',
    name: 'Anchor Chain Capstan',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'maritime_winch', 'pipe_ports'],
    sceneTags: ['capstan', 'anchor', 'chain', 'winch', 'maritime', 'harbor', 'port', 'ship', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_brass', options: ['naval_brass', 'weathered_iron', 'harbor_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        whelpCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasCapstanBars: { type: 'boolean', group: 'structure', default: true },
        hasAnchorChain: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Naval Brass Capstan', values: { colorway: 'naval_brass', accentColor: '', whelpCount: 6, hasCapstanBars: true, hasAnchorChain: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Deck Winch', values: { colorway: 'weathered_iron', accentColor: '', whelpCount: 4, hasCapstanBars: false, hasAnchorChain: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Whelp Capstan', values: { colorway: 'harbor_teal', accentColor: '', whelpCount: 8, hasCapstanBars: true, hasAnchorChain: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Harbor Watch', values: { colorway: 'naval_brass', accentColor: '#FF9E2C', whelpCount: 6, hasCapstanBars: true, hasAnchorChain: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stowed Iron Drum', values: { colorway: 'weathered_iron', accentColor: '#00E5FF', whelpCount: 8, hasCapstanBars: false, hasAnchorChain: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['harbor_mooring_bollard', 'port_cargo_crane_winch', 'naval_ship_anchor', 'dockside_brass_telegraph'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_brass', 'weathered_iron', 'harbor_teal'], 'naval_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const whelpCount = clampInt(options.whelpCount, 4, 8, 6);
    const hasCapstanBars = options.hasCapstanBars !== undefined ? Boolean(options.hasCapstanBars) : true;
    const hasAnchorChain = options.hasAnchorChain !== undefined ? Boolean(options.hasAnchorChain) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, whelpCount, hasCapstanBars, hasAnchorChain, nightMode, scale: S });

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
        naval_brass: {
            iron: '#363E47',
            ironDark: '#262C34',
            brass: '#D4A24C',
            steel: '#B2BECB',
            deck: '#7D5736',
            barWood: '#9C6B3F',
            plinth: '#4B525C',
            glow: '#FF9E2C'
        },
        weathered_iron: {
            iron: '#454D57',
            ironDark: '#2A2F36',
            brass: '#B8955A',
            steel: '#C4CDD6',
            deck: '#6A4D35',
            barWood: '#875D38',
            plinth: '#545B64',
            glow: '#00E5FF'
        },
        harbor_teal: {
            iron: '#2C4E52',
            ironDark: '#1E3538',
            brass: '#DDA94B',
            steel: '#C8D4DE',
            deck: '#845D3A',
            barWood: '#A47143',
            plinth: '#475359',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        whelpCount,
        baseW: 1.66 * S,
        baseH: 0.14 * S,
        baseD: 1.66 * S,
        rPawlOuter: 0.54 * S,
        pawlH: 0.10 * S,
        drumBaseY: 0.24 * S,
        rWildcat: 0.44 * S,
        wildcatH: 0.16 * S,
        drumH: 0.56 * S,
        rDrumWaist: 0.27 * S,
        rDrumFlare: 0.39 * S,
        headLocalY: 0.78 * S,
        headH: 0.20 * S,
        rHead: 0.43 * S,
        rCrownCap: 0.31 * S,
        barLocalY: 0.88 * S,
        barLen: 0.56 * S,
        rBarShaft: 0.036 * S,
        rChainWire: 0.022 * S,
        stopperZ: 0.66 * S,
        gaugeX: 0.65 * S,
        gaugeZ: -0.50 * S,
        lanternX: -0.64 * S,
        lanternZ: -0.54 * S
    });

    const matPlinth = makeMat('mat_capstan_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matDeckWood = makeMat('mat_capstan_deck', 'wood_natural', {
        color: pal.deck, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matIronStatic = makeMat('mat_capstan_iron_static', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matIronDark = makeMat('mat_capstan_iron_dark', 'metal_hardware', {
        color: pal.ironDark, roughness: 0.46, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBrassStatic = makeMat('mat_capstan_brass_static', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSteelStatic = makeMat('mat_capstan_steel_static', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIronSpin = makeMat('mat_capstan_iron_spin', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matBrassSpin = makeMat('mat_capstan_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matSteelSpin = makeMat('mat_capstan_steel_spin', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBarWoodSpin = makeMat('mat_capstan_bar_wood', 'wood_natural', {
        color: pal.barWood, roughness: 0.70, metalness: 0.03, aoAxis: 'radial_y', microKind: 'wood'
    });
    const matBrakeWheel = makeMat('mat_capstan_brake_wheel', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matLanternGlass = makeMat('mat_capstan_lantern_glass', 'glass_clear', {
        color: '#CFEAF7', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_capstan_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_capstan_plinth) matByName.mat_capstan_plinth.color.set(p.plinth);
        if (matByName.mat_capstan_deck) matByName.mat_capstan_deck.color.set(p.deck);
        if (matByName.mat_capstan_iron_static) matByName.mat_capstan_iron_static.color.set(p.iron);
        if (matByName.mat_capstan_iron_dark) matByName.mat_capstan_iron_dark.color.set(p.ironDark);
        if (matByName.mat_capstan_brass_static) matByName.mat_capstan_brass_static.color.set(p.brass);
        if (matByName.mat_capstan_steel_static) matByName.mat_capstan_steel_static.color.set(p.steel);
        if (matByName.mat_capstan_iron_spin) matByName.mat_capstan_iron_spin.color.set(p.iron);
        if (matByName.mat_capstan_brass_spin) matByName.mat_capstan_brass_spin.color.set(p.brass);
        if (matByName.mat_capstan_steel_spin) matByName.mat_capstan_steel_spin.color.set(p.steel);
        if (matByName.mat_capstan_bar_wood) matByName.mat_capstan_bar_wood.color.set(p.barWood);
        if (matByName.mat_capstan_brake_wheel) matByName.mat_capstan_brake_wheel.color.set(p.brass);
        if (matByName.mat_capstan_beacon_glow) {
            matByName.mat_capstan_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_capstan_beacon_glow, g, 0.28);
            setNightEmissive(matByName.mat_capstan_beacon_glow, g, 1.65);
        }
    });

    const baseGroup = makeGroup('capstan_static_base_group');
    animGroup.add(baseGroup);

    // 1. Heavy Deck Plinth & Planked Timber Decking
    const plinthSlab = markNamedPart(makeMesh(
        'capstan_deck_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matPlinth
    ));
    plinthSlab.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(plinthSlab);

    const plankCount = 5;
    const plankW = (L.baseW - 0.18 * S) / plankCount;
    for (let i = 0; i < plankCount; i++) {
        const px = -((plankCount - 1) * 0.5) * plankW + i * plankW;
        const plank = makeMesh(
            `capstan_deck_plank_${i + 1}`,
            makeRoundedBox(plankW - 0.012 * S, 0.026 * S, L.baseD - 0.16 * S, 0.006 * S, 1, 2.5),
            matDeckWood
        );
        plank.position.set(px, L.baseH + 0.008 * S, 0);
        plank.rotation.y = (rand() - 0.5) * 0.008;
        baseGroup.add(plank);
    }

    const cornerBoltGeo = makeRoundedBox(0.068 * S, 0.038 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`capstan_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBoltGeo, matBrassStatic);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.018 * S, sz * (L.baseD * 0.42));
            baseGroup.add(bolt);
        }
    }
    cornerBoltGeo.dispose();

    // 2. Cast-Iron Bedplate & Static Pawl Ratchet Ring
    const bedplateGeo = makeLatheProfile([
        [0, 0],
        [L.rPawlOuter + 0.06 * S, 0],
        [L.rPawlOuter + 0.06 * S, 0.035 * S],
        [L.rPawlOuter + 0.01 * S, 0.055 * S],
        [L.rPawlOuter - 0.03 * S, L.pawlH],
        [0, L.pawlH]
    ], 24);
    const bedplate = markNamedPart(makeMesh('capstan_bedplate', bakeConvexEdgeHighlight(bedplateGeo), matIronStatic));
    bedplate.position.set(0, L.baseH + 0.01 * S, 0);
    baseGroup.add(bedplate);

    const ratchetTeeth = whelpCount * 3;
    const ratchetGeo = makeBeveledExtrude(makeCogPoints(ratchetTeeth, L.rPawlOuter - 0.015 * S, L.rPawlOuter - 0.075 * S, 0.48), 0.045 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 });
    const ratchetRing = markNamedPart(makeMesh('capstan_pawl_ratchet_ring', bakeConvexEdgeHighlight(ratchetGeo), matSteelStatic));
    ratchetRing.position.set(0, L.baseH + 0.088 * S, 0);
    baseGroup.add(ratchetRing);

    const rimBoltGeo = makeRoundedBox(0.038 * S, 0.026 * S, 0.038 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rb = makeMesh(`capstan_bedplate_rivet_${i + 1}`, rimBoltGeo, matBrassStatic);
        rb.position.set(Math.cos(ang) * (L.rPawlOuter + 0.022 * S), L.baseH + 0.048 * S, Math.sin(ang) * (L.rPawlOuter + 0.022 * S));
        rb.rotation.y = -ang;
        baseGroup.add(rb);
    }
    rimBoltGeo.dispose();

    // 3. Rotating Capstan Drum Assembly (Concentric around Y-axis at [0, L.drumBaseY, 0])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.drumBaseY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    // 3a. Lower Pawl Carrier Skirt
    const skirtGeo = makeLatheProfile([
        [0, -0.01 * S],
        [L.rPawlOuter - 0.05 * S, -0.01 * S],
        [L.rPawlOuter - 0.05 * S, 0.055 * S],
        [L.rWildcat + 0.02 * S, 0.095 * S],
        [0, 0.095 * S]
    ], 24);
    rotorPivot.add(markNamedPart(makeMesh('capstan_pawl_skirt', bakeConvexEdgeHighlight(skirtGeo), matIronSpin)));

    const pawlLugGeo = makeRoundedBox(0.042 * S, 0.068 * S, 0.088 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const pawl = makeMesh(`capstan_drop_pawl_${i + 1}`, pawlLugGeo, matSteelSpin);
        pawl.position.set(Math.sin(ang) * (L.rPawlOuter - 0.065 * S), 0.024 * S, Math.cos(ang) * (L.rPawlOuter - 0.065 * S));
        pawl.rotation.y = ang;
        rotorPivot.add(pawl);
    }
    pawlLugGeo.dispose();

    // 3b. Chain Wildcat (Gypsy Wheel with Chain-Link Pockets)
    const wildcatCogGeo = makeBeveledExtrude(
        makeCogPoints(whelpCount, L.rWildcat, L.rWildcat * 0.80, 0.44),
        L.wildcatH,
        0.014 * S,
        { axis: 'y', bevelSegments: 1 }
    );
    const wildcat = markNamedPart(makeMesh('capstan_chain_wildcat', bakeConvexEdgeHighlight(wildcatCogGeo), matSteelSpin));
    wildcat.position.set(0, 0.175 * S, 0);
    rotorPivot.add(wildcat);

    const wildcatLipGeo = makeLatheProfile([
        [0, 0],
        [L.rWildcat + 0.015 * S, 0],
        [L.rWildcat + 0.015 * S, 0.026 * S],
        [L.rDrumFlare - 0.01 * S, 0.036 * S],
        [0, 0.036 * S]
    ], 24);
    const wildcatUpperLip = makeMesh('capstan_wildcat_upper_flange', wildcatLipGeo, matBrassSpin);
    wildcatUpperLip.position.set(0, 0.245 * S, 0);
    rotorPivot.add(wildcatUpperLip);
    wildcatLipGeo.dispose();

    // 3c. Hourglass Capstan Barrel & Contoured Whelp Ribs
    const barrelGeo = makeLatheProfile([
        [0, 0.26 * S],
        [L.rDrumFlare, 0.26 * S],
        [L.rDrumFlare - 0.035 * S, 0.34 * S],
        [L.rDrumWaist + 0.022 * S, 0.44 * S],
        [L.rDrumWaist, 0.53 * S],
        [L.rDrumWaist + 0.026 * S, 0.63 * S],
        [L.rDrumFlare - 0.025 * S, 0.72 * S],
        [L.rDrumFlare + 0.01 * S, 0.79 * S],
        [0, 0.79 * S]
    ], 24);
    rotorPivot.add(markNamedPart(makeMesh('capstan_hourglass_barrel', bakeConvexEdgeHighlight(barrelGeo), matIronSpin)));

    for (let i = 0; i < whelpCount; i++) {
        const ang = (i / whelpCount) * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const whelpPts = [
            [sinA * (L.rDrumFlare - 0.01 * S), 0.275 * S, cosA * (L.rDrumFlare - 0.01 * S)],
            [sinA * (L.rDrumWaist + 0.036 * S), 0.43 * S, cosA * (L.rDrumWaist + 0.036 * S)],
            [sinA * (L.rDrumWaist + 0.024 * S), 0.53 * S, cosA * (L.rDrumWaist + 0.024 * S)],
            [sinA * (L.rDrumWaist + 0.038 * S), 0.63 * S, cosA * (L.rDrumWaist + 0.038 * S)],
            [sinA * (L.rDrumFlare - 0.005 * S), 0.775 * S, cosA * (L.rDrumFlare - 0.005 * S)]
        ];
        const whelpGeo = makeTaperedTube(whelpPts, [0.032 * S, 0.026 * S, 0.024 * S, 0.026 * S, 0.032 * S], 10, 6, {
            profile: 'rect', aspect: 0.78, capEnds: true
        });
        rotorPivot.add(makeMesh(`capstan_whelp_rib_${i + 1}`, whelpGeo, matBrassSpin));
    }

    // 3d. Capstan Drumhead, Bar Socket Bosses & Domed Brass Crown
    const headGeo = makeLatheProfile([
        [0, L.headLocalY - 0.01 * S],
        [L.rDrumFlare + 0.01 * S, L.headLocalY - 0.01 * S],
        [L.rHead, L.headLocalY + 0.025 * S],
        [L.rHead, L.headLocalY + L.headH - 0.025 * S],
        [L.rHead - 0.03 * S, L.headLocalY + L.headH],
        [0, L.headLocalY + L.headH]
    ], 24);
    rotorPivot.add(markNamedPart(makeMesh('capstan_drumhead', bakeConvexEdgeHighlight(headGeo), matIronSpin)));

    const crownGeo = makeLatheProfile([
        [0, L.headLocalY + L.headH - 0.01 * S],
        [L.rCrownCap + 0.035 * S, L.headLocalY + L.headH - 0.01 * S],
        [L.rCrownCap + 0.035 * S, L.headLocalY + L.headH + 0.032 * S],
        [L.rCrownCap, L.headLocalY + L.headH + 0.056 * S],
        [0, L.headLocalY + L.headH + 0.056 * S]
    ], 24);
    const crownCap = markNamedPart(makeMesh('capstan_brass_crown', bakeConvexEdgeHighlight(crownGeo), matBrassSpin));
    rotorPivot.add(crownCap);

    const matCrownEmblem = makeCanvasDecal('mat_capstan_crown_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
            bgColor: '#2B2418', primaryColor: '#E5B95C', accentColor: '#FFF0C8', transparentBg: false
        });
        ctx2d.strokeStyle = '#E5B95C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });
    mountSurfaceDecal('capstan_crown_emblem', crownCap, matCrownEmblem, [L.rCrownCap * 1.65, L.rCrownCap * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: rotorPivot
    });

    const socketBossGeo = makeRecessedPanel(0.11 * S, 0.11 * S, 0.08 * S, 0.020 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' });
    for (let i = 0; i < whelpCount; i++) {
        const ang = (i / whelpCount) * Math.PI * 2;
        const boss = makeMesh(`capstan_bar_socket_${i + 1}`, socketBossGeo, matBrassSpin);
        boss.position.set(Math.sin(ang) * (L.rHead - 0.015 * S), L.barLocalY, Math.cos(ang) * (L.rHead - 0.015 * S));
        boss.rotation.y = ang;
        rotorPivot.add(boss);
    }
    socketBossGeo.dispose();

    // 3e. Removable Hardwood Capstan Bars (Structure Knob: hasCapstanBars)
    if (hasCapstanBars) {
        const barShaftGeo = makeLatheProfile([
            [0, 0],
            [L.rBarShaft * 0.92, 0],
            [L.rBarShaft * 0.85, L.barLen * 0.45],
            [L.rBarShaft * 1.05, L.barLen * 0.82],
            [L.rBarShaft * 0.82, L.barLen * 0.96],
            [0, L.barLen]
        ], 10);
        barShaftGeo.rotateX(Math.PI * 0.5);
        const ferruleGeo = makeLatheProfile([
            [0, 0],
            [L.rBarShaft * 1.12, 0],
            [L.rBarShaft * 1.12, 0.055 * S],
            [L.rBarShaft * 0.88, 0.072 * S],
            [0, 0.072 * S]
        ], 10);
        ferruleGeo.rotateX(Math.PI * 0.5);

        const barTotal = Math.min(whelpCount, 6);
        for (let i = 0; i < barTotal; i++) {
            const ang = (i / barTotal) * Math.PI * 2;
            const sinA = Math.sin(ang);
            const cosA = Math.cos(ang);
            const barMesh = makeMesh(`capstan_bar_${i + 1}`, barShaftGeo, matBarWoodSpin);
            barMesh.position.set(sinA * (L.rHead - 0.04 * S), L.barLocalY, cosA * (L.rHead - 0.04 * S));
            barMesh.rotation.y = ang;
            rotorPivot.add(barMesh);

            const capMesh = makeMesh(`capstan_bar_ferrule_${i + 1}`, ferruleGeo, matBrassSpin);
            capMesh.position.set(sinA * (L.rHead - 0.04 * S + L.barLen * 0.86), L.barLocalY, cosA * (L.rHead - 0.04 * S + L.barLen * 0.86));
            capMesh.rotation.y = ang;
            rotorPivot.add(capMesh);
        }
        barShaftGeo.dispose();
        ferruleGeo.dispose();
    }

    // 4. Forged Anchor Chain Coils & Deck Chain Feed (Structure Knob: hasAnchorChain)
    if (hasAnchorChain) {
        const linkGeo = new THREE.TorusGeometry(0.052 * S, L.rChainWire, 7, 12);
        linkGeo.scale(1.42, 0.92, 1.0);

        // Helical chain turns wrapped around the drum waist (spins with rotorPivot)
        const coilCount = 24;
        for (let i = 0; i < coilCount; i++) {
            const u = i / (coilCount - 1);
            const theta = u * Math.PI * 3.85;
            const yCoil = 0.34 * S + u * 0.34 * S;
            const rAtY = L.rDrumWaist + 0.055 * S + Math.pow(Math.abs(u - 0.52) * 2, 1.7) * 0.065 * S;
            const link = makeMesh(`capstan_drum_chain_link_${i + 1}`, linkGeo, matIronSpin);
            link.position.set(Math.sin(theta) * rAtY, yCoil, Math.cos(theta) * rAtY);
            link.rotation.y = theta;
            link.rotation.x = (i % 2 === 0) ? 0.36 : -1.18;
            rotorPivot.add(link);
        }

        // Static anchor chain run feeding from wildcat out through front (+Z) chain stopper & hawsepipe
        const runCount = 8;
        for (let i = 0; i < runCount; i++) {
            const t = i / (runCount - 1);
            const zPos = 0.42 * S + t * 0.38 * S;
            const yPos = L.baseH + 0.25 * S - Math.pow(t, 1.35) * 0.14 * S;
            const runLink = makeMesh(`capstan_feed_chain_link_${i + 1}`, linkGeo, matIronDark);
            runLink.position.set(0, yPos, zPos);
            runLink.rotation.y = Math.PI * 0.5;
            runLink.rotation.z = -0.32 * t;
            runLink.rotation.x = (i % 2 === 0) ? 0.15 : Math.PI * 0.5 + 0.12;
            baseGroup.add(runLink);
        }
        linkGeo.dispose();
    }

    // 5. Front (+Z) Chain Stopper Housing & Deck Hawsepipe (strictly below capstan bars)
    const stopperBody = markNamedPart(makeMesh(
        'capstan_chain_stopper_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.26 * S, 0.024 * S, 2, 2.5)),
        matIronStatic
    ));
    stopperBody.position.set(0, L.baseH + 0.12 * S, L.stopperZ);
    baseGroup.add(stopperBody);

    const stopperCheekGeo = makeRoundedBox(0.058 * S, 0.12 * S, 0.20 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`capstan_stopper_cheek_${sx > 0 ? 'l' : 'r'}`, stopperCheekGeo, matBrassStatic);
        cheek.position.set(sx * 0.11 * S, L.baseH + 0.26 * S, L.stopperZ);
        baseGroup.add(cheek);
    }
    stopperCheekGeo.dispose();

    const stopperBar = makeStrutBetween(
        'capstan_stopper_pawl_pin',
        [-0.14 * S, L.baseH + 0.28 * S, L.stopperZ],
        [0.14 * S, L.baseH + 0.28 * S, L.stopperZ],
        0.022 * S,
        matSteelStatic,
        { parent: baseGroup, embed: 0.01 * S }
    );
    stopperBar.name = 'capstan_stopper_pawl_pin';

    const hawseGeo = makeLatheProfile([
        [0, 0],
        [0.13 * S, 0],
        [0.13 * S, 0.036 * S],
        [0.105 * S, 0.068 * S],
        [0.062 * S, 0.068 * S],
        [0.055 * S, 0.02 * S],
        [0, 0.02 * S]
    ], 16);
    const hawsePipe = markNamedPart(makeMesh('capstan_deck_hawsepipe', hawseGeo, matIronDark));
    hawsePipe.position.set(0, L.baseH + 0.01 * S, L.stopperZ + 0.14 * S);
    hawsePipe.rotation.x = 0.28;
    baseGroup.add(hawsePipe);

    // 6. Asymmetric Side (+X, -Z) Brass Tension Gauge Pedestal & Brake Handwheel (topY < 0.84*S, clears bars at 1.08*S)
    const gaugePost = markNamedPart(makeMesh(
        'capstan_tension_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.52 * S, 0.20 * S, 0.022 * S, 2, 2.5)),
        matIronStatic
    ));
    gaugePost.position.set(L.gaugeX, L.baseH + 0.25 * S, L.gaugeZ);
    baseGroup.add(gaugePost);

    const gaugeHeadGeo = makeLatheProfile([
        [0, -0.055 * S],
        [0.115 * S, -0.055 * S],
        [0.125 * S, 0.035 * S],
        [0.108 * S, 0.058 * S],
        [0, 0.058 * S]
    ], 18);
    gaugeHeadGeo.rotateX(Math.PI * 0.5);
    const gaugeHead = markNamedPart(makeMesh('capstan_tension_gauge_body', bakeConvexEdgeHighlight(gaugeHeadGeo), matBrassStatic));
    gaugeHead.position.set(L.gaugeX, L.baseH + 0.56 * S, L.gaugeZ);
    baseGroup.add(gaugeHead);

    const matTensionDial = makeCanvasDecal('mat_capstan_tension_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7EFE0';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B3038';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let k = 0; k < 9; k++) {
            const a = Math.PI * 0.75 + (k / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = k >= 6 ? '#C93B4B' : '#2B3038';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * h * 0.37);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2B3038';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TONS', w * 0.5, h * 0.76, w * 0.56);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2B3038';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('capstan_tension_gauge_dial', gaugeHead, matTensionDial, [0.19 * S, 0.19 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: baseGroup
    });

    // Articulated Side Brake Handwheel (gear_pivot on +X face of tension pedestal)
    const brakePivot = markNamedPart(mountPivotAtLocal('gear_pivot', baseGroup, [L.gaugeX + 0.145 * S, L.baseH + 0.32 * S, L.gaugeZ], {
        role: 'brake_wheel',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
    }));
    const brakeRimGeo = new THREE.TorusGeometry(0.135 * S, 0.020 * S, 8, 18);
    brakeRimGeo.rotateY(Math.PI * 0.5);
    brakePivot.add(markNamedPart(makeMesh('capstan_brake_wheel_rim', brakeRimGeo, matBrakeWheel)));
    brakeRimGeo.dispose();
    const brakeHubGeo = makeLatheProfile([[0, -0.06 * S], [0.036 * S, -0.06 * S], [0.036 * S, 0.03 * S], [0, 0.03 * S]], 10);
    brakeHubGeo.rotateZ(-Math.PI * 0.5);
    brakePivot.add(makeMesh('capstan_brake_wheel_hub', brakeHubGeo, matIronStatic));
    brakeHubGeo.dispose();
    const brakeSpokeGeo = makeRoundedBox(0.020 * S, 0.25 * S, 0.020 * S, 0.005 * S, 1, 2.5);
    const spA = makeMesh('capstan_brake_spoke_1', brakeSpokeGeo, matSteelStatic);
    const spB = makeMesh('capstan_brake_spoke_2', brakeSpokeGeo, matSteelStatic);
    spB.rotation.x = Math.PI * 0.5;
    brakePivot.add(spA, spB);
    brakeSpokeGeo.dispose();

    // 7. Asymmetric Rear-Left (-X, -Z) Maritime Deck Lantern Beacon (topY = 0.78*S, clears bars)
    const lanternPostGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.085 * S, 0.05 * S],
        [0.048 * S, 0.09 * S],
        [0.042 * S, 0.44 * S],
        [0.082 * S, 0.48 * S],
        [0, 0.48 * S]
    ], 14);
    const lanternPost = markNamedPart(makeMesh('capstan_lantern_stanchion', lanternPostGeo, matIronStatic));
    lanternPost.position.set(L.lanternX, L.baseH + 0.01 * S, L.lanternZ);
    baseGroup.add(lanternPost);

    const lanternCore = markNamedPart(makeMesh('capstan_lantern_filament', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false));
    lanternCore.position.set(L.lanternX, L.baseH + 0.56 * S, L.lanternZ);
    baseGroup.add(lanternCore);

    const lanternDomeGeo = makeLatheProfile([
        [0, 0],
        [0.078 * S, 0],
        [0.082 * S, 0.09 * S],
        [0.068 * S, 0.14 * S],
        [0, 0.15 * S]
    ], 14);
    const lanternGlass = makeMesh('capstan_lantern_glass_dome', lanternDomeGeo, matLanternGlass, false);
    lanternGlass.position.set(L.lanternX, L.baseH + 0.48 * S, L.lanternZ);
    baseGroup.add(lanternGlass);

    const lanternCapGeo = makeLatheProfile([
        [0, 0],
        [0.098 * S, 0],
        [0.092 * S, 0.025 * S],
        [0.045 * S, 0.062 * S],
        [0.016 * S, 0.085 * S],
        [0, 0.085 * S]
    ], 14);
    const lanternCap = makeMesh('capstan_lantern_hood', lanternCapGeo, matBrassStatic);
    lanternCap.position.set(L.lanternX, L.baseH + 0.62 * S, L.lanternZ);
    baseGroup.add(lanternCap);

    // 8. Rear (-Z) Fairlead Cleat & Cast-Iron Builder Nameplate (back_34 polish)
    const fairleadBase = markNamedPart(makeMesh(
        'capstan_rear_fairlead_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.18 * S, 0.18 * S, 0.022 * S, 2, 2.5)),
        matIronStatic
    ));
    fairleadBase.position.set(0, L.baseH + 0.095 * S, -L.stopperZ);
    baseGroup.add(fairleadBase);

    const cleatHornGeo = makeLatheProfile([
        [0, 0],
        [0.048 * S, 0],
        [0.038 * S, 0.08 * S],
        [0.056 * S, 0.115 * S],
        [0.048 * S, 0.145 * S],
        [0, 0.145 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const horn = makeMesh(`capstan_rear_bollard_post_${sx > 0 ? 'l' : 'r'}`, cleatHornGeo, matSteelStatic);
        horn.position.set(sx * 0.13 * S, L.baseH + 0.17 * S, -L.stopperZ);
        baseGroup.add(horn);
    }
    cleatHornGeo.dispose();

    const matSpecPlate = makeCanvasDecal('mat_capstan_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2F36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F2DC9B';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAPSTAN MK-IV', w * 0.5, h * 0.44, w * 0.80);
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('MAX LOAD 18T', w * 0.5, h * 0.76, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.45 });
    mountSurfaceDecal('capstan_builder_plate', fairleadBase, matSpecPlate, [0.34 * S, 0.13 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: baseGroup
    });

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.baseH + 0.14 * S, L.baseD * 0.48], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.baseH + 0.14 * S, -L.baseD * 0.48], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addAutoCollider(baseGroup, { name: 'col_capstan_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_capstan_drum', type: 'capsule', parentNode: rotorPivot, axis: 'y', layer: 'mechanism' });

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