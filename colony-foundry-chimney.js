// Asset: colony_foundry_chimney | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'colony_foundry_chimney',
    name: 'Colony Foundry Chimney',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'exhaust_vent'],
    sceneTags: ['colony', 'foundry', 'chimney', 'smelter', 'industrial', 'scifi', 'space', 'exhaust'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'colony_oxide', options: ['colony_oxide', 'orbital_slate', 'hazard_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasSideScrubber: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Colony Oxide Stack',
            values: { colorway: 'colony_oxide', accentColor: '', stackHeight: 1.0, bladeCount: 6, hasSideScrubber: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost Vent',
            values: { colorway: 'orbital_slate', accentColor: '', stackHeight: 0.8, bladeCount: 4, hasSideScrubber: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Smelter Tower',
            values: { colorway: 'hazard_ochre', accentColor: '', stackHeight: 1.25, bladeCount: 8, hasSideScrubber: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Active Smelter',
            values: { colorway: 'colony_oxide', accentColor: '#00E5FF', stackHeight: 1.05, bladeCount: 6, hasSideScrubber: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Orbital Flue',
            values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', stackHeight: 1.1, bladeCount: 5, hasSideScrubber: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['colony_ore_smelter', 'colony_coolant_pipe_junction', 'colony_power_generator', 'colony_cargo_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['colony_oxide', 'orbital_slate', 'hazard_ochre'], 'colony_oxide');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeight = clamp(options.stackHeight, 0.8, 1.25, 1.0);
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasSideScrubber = options.hasSideScrubber !== undefined ? Boolean(options.hasSideScrubber) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stackHeight, bladeCount, hasSideScrubber, nightMode, scale: S });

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
        colony_oxide: { hull: '#58626E', flue: '#3B424C', trim: '#C86D3B', hardware: '#B8C4D0', brass: '#D4A24C', concrete: '#4C5058', glow: '#FF8C24' },
        orbital_slate: { hull: '#465362', flue: '#2E3640', trim: '#3D7EA6', hardware: '#C4D0DC', brass: '#C8B078', concrete: '#3E434B', glow: '#00E5FF' },
        hazard_ochre: { hull: '#645D54', flue: '#383B42', trim: '#D69A2D', hardware: '#BAC4CE', brass: '#D8A848', concrete: '#45484E', glow: '#FF5E2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.colony_oxide;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const baseH = 1.18 * S;
    const baseBotY = plinthH - 0.02 * S;
    const baseTopY = baseBotY + baseH;
    const stackH = 2.45 * S * stackHeight;
    const stackBotY = baseTopY - 0.06 * S;
    const stackTopY = stackBotY + stackH;
    const crownH = 0.54 * S;
    const crownBotY = stackTopY - 0.04 * S;
    const crownTopY = crownBotY + crownH;

    const L = strictLayout({
        S,
        stackHeight,
        bladeCount,
        hasSideScrubber: hasSideScrubber ? 1 : 0,
        plinthW: 2.08 * S,
        plinthH,
        plinthD: 1.84 * S,
        baseW: 1.54 * S,
        baseH,
        baseD: 1.38 * S,
        baseTaper: 0.92,
        baseBotY,
        baseTopY,
        rStackBot: 0.54 * S,
        rStackTop: 0.36 * S,
        stackH,
        stackBotY,
        stackTopY,
        crownH,
        crownBotY,
        crownTopY,
        rCrownOuter: 0.49 * S,
        rCrownInner: 0.37 * S,
        rotorY: crownBotY + crownH * 0.52,
        portY: plinthH + 0.56 * S,
        scrubberX: -1.16 * S,
        scrubberZ: -0.10 * S,
        rScrubber: 0.27 * S,
        scrubberH: 1.38 * S
    });

    const matConcrete = makeMat('mat_foundry_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matHull = makeMat('mat_foundry_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.62, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFlue = makeMat('mat_foundry_flue', 'secondary_trim', {
        color: pal.flue, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_foundry_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.30, hdrMetalness: 0.55
    });
    const matHardware = makeMat('mat_foundry_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRotor = makeMat('mat_foundry_rotor', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matIron = makeMat('mat_foundry_iron', 'metal_hardware', {
        color: '#2B3038', roughness: 0.44, metalness: 0.52, hdrMetalness: 0.80
    });
    const matEmber = makeMat('mat_foundry_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_foundry_beacon', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.12, metalness: 0.08,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.colony_oxide;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_foundry_concrete) matByName.mat_foundry_concrete.color.set(p.concrete);
        if (matByName.mat_foundry_hull) matByName.mat_foundry_hull.color.set(p.hull);
        if (matByName.mat_foundry_flue) matByName.mat_foundry_flue.color.set(p.flue);
        if (matByName.mat_foundry_trim) matByName.mat_foundry_trim.color.set(p.trim);
        if (matByName.mat_foundry_hardware) matByName.mat_foundry_hardware.color.set(p.hardware);
        if (matByName.mat_foundry_rotor) matByName.mat_foundry_rotor.color.set(p.brass);
        if (matByName.mat_foundry_ember) {
            matByName.mat_foundry_ember.color.set(g);
            setDayEmissive(matByName.mat_foundry_ember, g, 0.65);
            setNightEmissive(matByName.mat_foundry_ember, g, 1.85);
        }
        if (matByName.mat_foundry_beacon) {
            setDayEmissive(matByName.mat_foundry_beacon, '#FF3B4E', 0.28);
            setNightEmissive(matByName.mat_foundry_beacon, '#FF3B4E', 1.65);
        }
    });

    // 1. Stepped Foundation Plinth & Corner Anchor Pads
    const plinth = markNamedPart(makeMesh(
        'foundry_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, { segments: 2, smoothness: 2.45, taper: 0.96 })),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthLip = makeMesh(
        'foundry_plinth_collar',
        makeRoundedBox(L.baseW + 0.18 * S, 0.08 * S, L.baseD + 0.18 * S, 0.022 * S, 2, 2.5),
        matIron
    );
    plinthLip.position.set(0, L.plinthH + 0.025 * S, 0);
    animGroup.add(plinthLip);

    const anchorGeo = makeRoundedBox(0.16 * S, 0.08 * S, 0.16 * S, 0.018 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.032 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ax = sx * (L.plinthW * 0.42);
            const az = sz * (L.plinthD * 0.41);
            const pad = makeMesh(`foundry_anchor_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matIron);
            pad.position.set(ax, L.plinthH + 0.02 * S, az);
            const bolt = makeMesh(`foundry_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(ax, L.plinthH + 0.055 * S, az);
            animGroup.add(pad, bolt);
        }
    }
    anchorGeo.dispose();
    boltGeo.dispose();

    // 2. Tapered Smelter Furnace Chamber
    const furnaceBase = markNamedPart(makeMesh(
        'foundry_furnace_chamber',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.065 * S, { segments: 2, smoothness: 2.45, taper: L.baseTaper })),
        matHull
    ));
    furnaceBase.position.set(0, L.baseBotY + L.baseH * 0.5, 0);
    animGroup.add(furnaceBase);

    const crownCap = makeMesh(
        'foundry_chamber_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * L.baseTaper + 0.12 * S, 0.12 * S, L.baseD * L.baseTaper + 0.12 * S, 0.03 * S, 2, 2.5)),
        matTrim
    );
    crownCap.position.set(0, L.baseTopY - 0.02 * S, 0);
    animGroup.add(crownCap);

    // 3. Front Recessed Firebox Grate (+Z) with Molten Core
    const fbW = 0.74 * S;
    const fbH = 0.50 * S;
    const fbD = 0.16 * S;
    const fbRecess = 0.105 * S;
    const fbY = L.baseBotY + 0.42 * S;
    const fbBotU = clamp((fbY - fbH * 0.5 - L.baseBotY) / L.baseH, 0, 1, 0.15);
    const zWallAtFb = L.baseD * 0.5 * (1 - (1 - L.baseTaper) * fbBotU);
    const fbCenterZ = zWallAtFb + 0.012 * S + fbRecess - fbD * 0.5;

    const fireboxFrame = markNamedPart(makeMesh(
        'foundry_firebox_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(fbW, fbH, fbD, 0.07 * S, fbRecess, 0.016 * S, { upAxis: '+z' })),
        matIron
    ));
    fireboxFrame.position.set(0, fbY, fbCenterZ);
    animGroup.add(fireboxFrame);

    const emberCore = markNamedPart(makeMesh(
        'foundry_molten_core',
        makeRoundedBox(fbW - 0.15 * S, fbH - 0.15 * S, 0.032 * S, 0.008 * S, 1, 2.4),
        matEmber,
        false
    ));
    emberCore.position.set(0, fbY, fbCenterZ + fbD * 0.5 - fbRecess + 0.016 * S);
    animGroup.add(emberCore);

    const grateBarGeo = makeRoundedBox(fbW - 0.10 * S, 0.032 * S, 0.032 * S, 0.007 * S, 1, 2.5);
    for (let g = 0; g < 3; g++) {
        const bar = makeMesh(`foundry_grate_bar_${g + 1}`, grateBarGeo, matHardware);
        bar.position.set(0, fbY + (g - 1) * 0.105 * S, fbCenterZ + fbD * 0.5 - 0.024 * S);
        animGroup.add(bar);
    }
    grateBarGeo.dispose();

    // 4. Front Hazard Stencil Plaque & 512px Decal
    const plateY = L.baseBotY + 0.88 * S;
    const plateU = clamp((plateY - L.baseBotY) / L.baseH, 0, 1, 0.72);
    const zWallAtPlate = L.baseD * 0.5 * (1 - (1 - L.baseTaper) * plateU);
    const namePlate = markNamedPart(makeMesh(
        'foundry_stencil_plate',
        makeRoundedBox(0.92 * S, 0.24 * S, 0.055 * S, 0.014 * S, 2, 2.5),
        matTrim
    ));
    namePlate.position.set(0, plateY, zWallAtPlate + 0.006 * S);
    animGroup.add(namePlate);

    const matStencil = makeCanvasDecal('mat_foundry_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93B';
        const stripeW = 28;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + stripeW, 0);
            ctx2d.lineTo(sx + stripeW - 26, 26);
            ctx2d.lineTo(sx - 26, 26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FOUNDRY STACK-04', w * 0.5, h * 0.52, w * 0.88);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('THERMAL EXHAUST // HIGH TEMP', w * 0.5, h * 0.80, w * 0.88);
    }, {
        width: 512, height: 160, roughness: 0.36,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.65
    });
    mountSurfaceDecal('foundry_stencil_decal', namePlate, matStencil, [0.84 * S, 0.18 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 5. Rear Radiator Bay (-Z) & Flanged Pipe Ports (+X and -Z)
    const rearY = L.baseBotY + 0.72 * S;
    const rearU = clamp((rearY - 0.22 * S - L.baseBotY) / L.baseH, 0, 1, 0.42);
    const zWallRear = L.baseD * 0.5 * (1 - (1 - L.baseTaper) * rearU);
    const rearBayD = 0.14 * S;
    const rearBayRecess = 0.085 * S;
    const rearBay = markNamedPart(makeMesh(
        'foundry_rear_radiator_bay',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.84 * S, 0.46 * S, rearBayD, 0.065 * S, rearBayRecess, 0.015 * S, { upAxis: '-z' })),
        matFlue
    ));
    rearBay.position.set(0, rearY, -(zWallRear + 0.012 * S + rearBayRecess - rearBayD * 0.5));
    animGroup.add(rearBay);

    const radFinGeo = makeRoundedBox(0.68 * S, 0.032 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`foundry_rear_fin_${f + 1}`, radFinGeo, matHardware);
        fin.position.set(0, rearY - 0.12 * S + f * 0.08 * S, rearBay.position.z - 0.025 * S);
        animGroup.add(fin);
    }
    radFinGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.18 * S, 0],
        [0.18 * S, 0.05 * S],
        [0.135 * S, 0.05 * S],
        [0.135 * S, 0.20 * S],
        [0.17 * S, 0.20 * S],
        [0.17 * S, 0.24 * S],
        [0.105 * S, 0.24 * S],
        [0.105 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 16);

    const portAX = L.baseW * 0.5 * (1 - (1 - L.baseTaper) * 0.45) - 0.04 * S;
    const portA = markNamedPart(makeMesh('foundry_pipe_port_a', flangeGeo, matHardware));
    portA.rotation.z = -Math.PI * 0.5;
    portA.position.set(portAX, L.portY, 0.14 * S);
    animGroup.add(portA);

    const portBZ = -(L.baseD * 0.5 * (1 - (1 - L.baseTaper) * 0.25) - 0.04 * S);
    const portB = markNamedPart(makeMesh('foundry_pipe_port_b', flangeGeo, matHardware));
    portB.rotation.x = -Math.PI * 0.5;
    portB.position.set(0, L.baseBotY + 0.30 * S, portBZ);
    animGroup.add(portB);
    flangeGeo.dispose();

    // 6. Main Tapered Chimney Flue Stack, Buttress Fins & Collar Rings
    const flueProfile = [
        [0, 0],
        [L.rStackBot + 0.06 * S, 0],
        [L.rStackBot + 0.06 * S, 0.12 * S],
        [L.rStackBot, 0.18 * S],
        [L.rStackBot * 0.88 + L.rStackTop * 0.12, L.stackH * 0.38],
        [L.rStackBot * 0.52 + L.rStackTop * 0.48, L.stackH * 0.72],
        [L.rStackTop, L.stackH],
        [L.rStackTop - 0.065 * S, L.stackH],
        [L.rStackTop - 0.065 * S, L.stackH - 0.18 * S],
        [0, L.stackH - 0.18 * S]
    ];
    const chimneyFlue = markNamedPart(makeMesh(
        'foundry_chimney_flue',
        bakeConvexEdgeHighlight(makeLatheProfile(flueProfile, 24)),
        matFlue
    ));
    chimneyFlue.position.set(0, L.stackBotY, 0);
    animGroup.add(chimneyFlue);

    const evalFlueR = (frac) => {
        if (frac <= 0.38) {
            const t = frac / 0.38;
            return L.rStackBot * (1 - t) + (L.rStackBot * 0.88 + L.rStackTop * 0.12) * t;
        }
        if (frac <= 0.72) {
            const t = (frac - 0.38) / 0.34;
            return (L.rStackBot * 0.88 + L.rStackTop * 0.12) * (1 - t) + (L.rStackBot * 0.52 + L.rStackTop * 0.48) * t;
        }
        const t = (frac - 0.72) / 0.28;
        return (L.rStackBot * 0.52 + L.rStackTop * 0.48) * (1 - t) + L.rStackTop * t;
    };

    const ringFracs = [0.24, 0.54, 0.82];
    for (let i = 0; i < ringFracs.length; i++) {
        const frac = ringFracs[i];
        const rInner = evalFlueR(frac) - 0.025 * S;
        const rOuter = evalFlueR(frac) + 0.055 * S;
        const ringH = 0.12 * S;
        const ringGeo = makeLatheProfile([
            [rInner, 0],
            [rOuter, 0.015 * S],
            [rOuter, ringH - 0.015 * S],
            [rInner, ringH],
            [rInner, 0]
        ], 24);
        const ring = markNamedPart(makeMesh(`foundry_stack_collar_${i + 1}`, bakeConvexEdgeHighlight(ringGeo), i === 1 ? matTrim : matIron));
        ring.position.set(0, L.stackBotY + L.stackH * frac - ringH * 0.5, 0);
        animGroup.add(ring);
        ringGeo.dispose();
    }

    // 4 Diagonal Structural Buttress Struts anchoring Flue to Chamber Deck
    for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI * 0.5) + Math.PI * 0.25;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const pBot = [c * (L.baseW * 0.44), L.baseTopY - 0.03 * S, s * (L.baseD * 0.44)];
        const pTop = [c * (evalFlueR(0.24) - 0.01 * S), L.stackBotY + L.stackH * 0.24, s * (evalFlueR(0.24) - 0.01 * S)];
        makeStrutBetween(`foundry_buttress_${b + 1}`, pBot, pTop, [0.052 * S, 0.038 * S], matHardware, {
            embed: 0.03 * S, radialSeg: 8, parent: animGroup
        });
    }

    // 7. Service Ladder on +X Side (Strictly Below Crown Sweep)
    const ladderTopY = L.stackBotY + L.stackH * 0.82;
    const ladderBotY = L.plinthH + 0.04 * S;
    const ladXBot = L.baseW * 0.5 + 0.08 * S;
    const ladXTop = evalFlueR(0.82) + 0.12 * S;
    const ladZOff = 0.13 * S;
    for (const sz of [-1, 1]) {
        const rz = -0.26 * S + sz * ladZOff;
        makeStrutBetween(
            `foundry_ladder_rail_${sz > 0 ? 'f' : 'b'}`,
            [ladXBot, ladderBotY, rz],
            [ladXTop, ladderTopY, rz],
            0.020 * S,
            matHardware,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    const rungCount = 8;
    for (let r = 0; r < rungCount; r++) {
        const t = (r + 0.5) / rungCount;
        const rx = ladXBot * (1 - t) + ladXTop * t;
        const ry = ladderBotY * (1 - t) + ladderTopY * t;
        makeStrutBetween(
            `foundry_ladder_rung_${r + 1}`,
            [rx, ry, -0.26 * S - ladZOff],
            [rx, ry, -0.26 * S + ladZOff],
            0.014 * S,
            matIron,
            { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
    }
    makeStrutBetween('foundry_ladder_tie_bot', [L.baseW * 0.44, L.baseBotY + 0.60 * S, -0.26 * S], [ladXBot, L.baseBotY + 0.60 * S, -0.26 * S], 0.024 * S, matIron, { embed: 0.03 * S, parent: animGroup });
    makeStrutBetween('foundry_ladder_tie_top', [evalFlueR(0.82) - 0.02 * S, ladderTopY - 0.04 * S, -0.26 * S], [ladXTop, ladderTopY - 0.04 * S, -0.26 * S], 0.024 * S, matIron, { embed: 0.03 * S, parent: animGroup });

    // 8. Exhaust Crown Shroud, Thermal Glow Core & Rotary Turbine (rotor_pivot)
    const shroudProfile = [
        [0, 0],
        [L.rStackTop + 0.06 * S, 0],
        [L.rCrownOuter, 0.14 * S],
        [L.rCrownOuter, L.crownH - 0.05 * S],
        [L.rCrownOuter - 0.04 * S, L.crownH],
        [L.rCrownInner, L.crownH],
        [L.rCrownInner, 0.14 * S],
        [0, 0.14 * S]
    ];
    const crownShroud = markNamedPart(makeMesh(
        'foundry_crown_shroud',
        bakeConvexEdgeHighlight(makeLatheProfile(shroudProfile, 24)),
        matTrim
    ));
    crownShroud.position.set(0, L.crownBotY, 0);
    animGroup.add(crownShroud);

    const crownCore = makeMesh(
        'foundry_throat_glow',
        makeLatheProfile([[0, 0], [L.rCrownInner - 0.04 * S, 0], [L.rCrownInner - 0.04 * S, 0.04 * S], [0, 0.04 * S]], 18),
        matEmber,
        false
    );
    crownCore.position.set(0, L.crownBotY + 0.13 * S, 0);
    animGroup.add(crownCore);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.10 * S],
        [0.11 * S, -0.10 * S],
        [0.11 * S, 0.06 * S],
        [0.065 * S, 0.13 * S],
        [0, 0.14 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('foundry_turbine_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladeLen = L.rCrownInner - 0.095 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bladeLen, 0.028 * S, 0.12 * S, 0.009 * S, 1, 2.5));
    for (let i = 0; i < bladeCount; i++) {
        const ang = (i / bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.y = ang;
        const blade = makeMesh(`foundry_turbine_blade_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(0.08 * S + bladeLen * 0.5, 0, 0);
        blade.rotation.x = 0.42;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // Outer Crown Louver Brackets & Asymmetric Aviation Beacon Mast (Outside Rotor Sweep)
    const finCrownGeo = makeRoundedBox(0.075 * S, L.crownH * 0.72, 0.08 * S, 0.014 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const ang = k * Math.PI * 0.5;
        const bracket = makeMesh(`foundry_crown_rib_${k + 1}`, finCrownGeo, matIron);
        bracket.position.set(Math.cos(ang) * (L.rCrownOuter + 0.015 * S), L.crownBotY + L.crownH * 0.54, Math.sin(ang) * (L.rCrownOuter + 0.015 * S));
        bracket.rotation.y = -ang;
        animGroup.add(bracket);
    }
    finCrownGeo.dispose();

    const mastAng = Math.PI * 0.25;
    const mastR = L.rCrownOuter + 0.055 * S;
    const mastX = Math.cos(mastAng) * mastR;
    const mastZ = Math.sin(mastAng) * mastR;
    makeStrutBetween(
        'foundry_beacon_mast',
        [mastX, L.crownBotY + 0.20 * S, mastZ],
        [mastX, L.crownTopY + 0.28 * S, mastZ],
        0.022 * S,
        matHardware,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'foundry_beacon_arm',
        [Math.cos(mastAng) * (L.rCrownOuter - 0.02 * S), L.crownBotY + 0.34 * S, Math.sin(mastAng) * (L.rCrownOuter - 0.02 * S)],
        [mastX, L.crownBotY + 0.34 * S, mastZ],
        0.020 * S,
        matIron,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    const beaconDome = markNamedPart(makeMesh('foundry_aviation_beacon', new THREE.SphereGeometry(0.068 * S, 12, 10), matBeacon, false));
    beaconDome.position.set(mastX, L.crownTopY + 0.31 * S, mastZ);
    animGroup.add(beaconDome);

    // 9. Optional Asymmetric Side Heat-Exchanger Scrubber & Circular Pressure Gauge
    let scrubberTank = null;
    if (hasSideScrubber) {
        const scrubPadH = L.plinthH * 0.86;
        const scrubPad = makeMesh(
            'foundry_scrubber_pad',
            makeRoundedBox(L.rScrubber * 2.4, scrubPadH, L.rScrubber * 2.4, 0.03 * S, 2, 2.5),
            matConcrete
        );
        scrubPad.position.set(L.scrubberX, scrubPadH * 0.5, L.scrubberZ);
        animGroup.add(scrubPad);

        const scrubProfile = [
            [0, 0],
            [L.rScrubber * 0.82, 0],
            [L.rScrubber, 0.14 * S],
            [L.rScrubber, L.scrubberH - 0.16 * S],
            [L.rScrubber * 0.82, L.scrubberH - 0.04 * S],
            [L.rScrubber * 0.42, L.scrubberH],
            [0, L.scrubberH]
        ];
        scrubberTank = markNamedPart(makeMesh(
            'foundry_side_scrubber',
            bakeConvexEdgeHighlight(makeLatheProfile(scrubProfile, 20)),
            matHull
        ));
        scrubberTank.position.set(L.scrubberX, scrubPadH - 0.02 * S, L.scrubberZ);
        animGroup.add(scrubberTank);

        const bandGeo = makeLatheProfile([
            [L.rScrubber - 0.015 * S, 0],
            [L.rScrubber + 0.032 * S, 0.01 * S],
            [L.rScrubber + 0.032 * S, 0.075 * S],
            [L.rScrubber - 0.015 * S, 0.085 * S],
            [L.rScrubber - 0.015 * S, 0]
        ], 20);
        for (let b = 0; b < 2; b++) {
            const band = makeMesh(`foundry_scrubber_band_${b + 1}`, bandGeo, matTrim);
            band.position.set(L.scrubberX, scrubPadH + (0.34 + b * 0.62) * S, L.scrubberZ);
            animGroup.add(band);
        }
        bandGeo.dispose();

        // Curved Manifold Pipe bridging Scrubber Top into Main Flue
        const pipeYStart = scrubPadH + L.scrubberH - 0.06 * S;
        const pipeYEnd = L.stackBotY + L.stackH * 0.40;
        const flueJoinX = -(evalFlueR(0.40) - 0.06 * S);
        const manifoldGeo = makeTaperedTube([
            [L.scrubberX, pipeYStart, L.scrubberZ],
            [L.scrubberX, pipeYStart + 0.34 * S, L.scrubberZ],
            [L.scrubberX * 0.65, pipeYEnd + 0.08 * S, L.scrubberZ * 0.5],
            [flueJoinX, pipeYEnd, 0]
        ], [0.095 * S, 0.095 * S, 0.09 * S, 0.09 * S], 18, 12, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('foundry_scrubber_manifold', manifoldGeo, matHardware)));
        manifoldGeo.dispose();

        // Lower tie strut between scrubber and furnace base
        makeStrutBetween(
            'foundry_scrubber_tie',
            [L.scrubberX + L.rScrubber - 0.02 * S, scrubPadH + 0.42 * S, L.scrubberZ],
            [-(L.baseW * 0.45), scrubPadH + 0.42 * S, L.scrubberZ],
            0.055 * S,
            matIron,
            { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
        );

        // Circular Pressure Gauge on Scrubber Front (+Z)
        const rGauge = 0.115 * S;
        const gaugeHousingGeo = makeLatheProfile([
            [0, 0],
            [rGauge * 1.12, 0],
            [rGauge * 1.12, 0.065 * S],
            [rGauge, 0.075 * S],
            [0, 0.075 * S]
        ], 18);
        gaugeHousingGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = markNamedPart(makeMesh('foundry_pressure_gauge_body', gaugeHousingGeo, matIron));
        gaugeHousing.position.set(L.scrubberX, scrubPadH + 0.72 * S, L.scrubberZ + L.rScrubber - 0.015 * S);
        animGroup.add(gaugeHousing);
        gaugeHousingGeo.dispose();

        const matGauge = makeCanvasDecal('mat_foundry_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#151A22';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4DCE4';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF5E2B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.2);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.74, h * 0.30);
            ctx2d.stroke();
            ctx2d.fillStyle = '#E8EEF4';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
            ctx2d.fill();
        }, {
            width: 256, height: 256, clipCircle: true, roughness: 0.14,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25
        });
        const dialDiam = rGauge * 2 * 0.88;
        mountSurfaceDecal('foundry_pressure_gauge_dial', gaugeHousing, matGauge, [dialDiam, dialDiam], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 10. Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [portAX + 0.24 * S, L.portY, 0.14 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.baseBotY + 0.30 * S, portBZ - 0.24 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [0, L.crownTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([plinth, furnaceBase], { name: 'col_foundry_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([chimneyFlue, crownShroud], { name: 'col_foundry_stack', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (scrubberTank) {
        addAutoCollider(scrubberTank, { name: 'col_foundry_scrubber', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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