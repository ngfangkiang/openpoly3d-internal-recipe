// Asset: smokestack | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Tapered industrial boiler smokestack with spinning exhaust turbine, pipe ports, and optional cyclone scrubber.

export const meta = {
    id: 'smokestack',
    name: 'Industrial Factory Smokestack',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'industrial_exhaust'],
    sceneTags: ['smokestack', 'chimney', 'factory', 'industrial', 'machinery', 'exhaust', 'boiler'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brick_iron', options: ['brick_iron', 'hazard_steel', 'oxidized_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasScrubber: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brick & Iron Smokestack', values: { colorway: 'brick_iron', accentColor: '', stackHeight: 1.0, bladeCount: 6, hasScrubber: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Steel Vent', values: { colorway: 'hazard_steel', accentColor: '', stackHeight: 0.85, bladeCount: 4, hasScrubber: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Heavy Foundry Stack', values: { colorway: 'brick_iron', accentColor: '', stackHeight: 1.25, bladeCount: 8, hasScrubber: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Foundry', values: { colorway: 'hazard_steel', accentColor: '#FF3B6B', stackHeight: 1.05, bladeCount: 6, hasScrubber: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Copper Steam Flue', values: { colorway: 'oxidized_copper', accentColor: '#00E5FF', stackHeight: 1.1, bladeCount: 8, hasScrubber: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steam_boiler_unit', 'industrial_pipe_manifold', 'factory_conveyor_belt', 'cooling_tower_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brick_iron', 'hazard_steel', 'oxidized_copper'], 'brick_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeight = clamp(options.stackHeight, 0.85, 1.25, 1.0);
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasScrubber = options.hasScrubber !== undefined ? Boolean(options.hasScrubber) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stackHeight, bladeCount, hasScrubber, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brick_iron: { body: '#A84B3B', iron: '#383F48', brass: '#D4A24C', concrete: '#727A84', stripe: '#F2E8D5', glow: '#FF9E2C' },
        hazard_steel: { body: '#4D5663', iron: '#282E36', brass: '#C4CCD4', concrete: '#646B75', stripe: '#E8A825', glow: '#FF3B6B' },
        oxidized_copper: { body: '#4C7A72', iron: '#343A40', brass: '#D69A52', concrete: '#6F757A', stripe: '#E6D3B3', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.brick_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = (hasScrubber ? 3.35 : 2.55) * S;
    const plinthD = 2.35 * S;
    const plinthH = 0.24 * S;
    const pedH = 0.26 * S;
    const boxW = 1.68 * S;
    const boxH = 1.48 * S;
    const boxD = 1.68 * S;
    const boxBaseY = plinthH + pedH - 0.03 * S;
    const shaftBaseY = boxBaseY + boxH - 0.06 * S;
    const shaftH = 4.35 * S * stackHeight;
    const stackTopY = shaftBaseY + shaftH;
    const crownY = stackTopY + 0.34 * S;

    const L = strictLayout({
        S, stackHeight, bladeCount, hasScrubber: hasScrubber ? 1 : 0,
        plinthW, plinthD, plinthH, pedH,
        boxW, boxH, boxD, boxBaseY,
        shaftBaseY, shaftH, stackTopY, crownY,
        rStackBot: 0.72 * S, rStackTop: 0.45 * S, rRotor: 0.40 * S,
        portY: boxBaseY + boxH * 0.52,
        scrubberX: 1.18 * S, scrubberZ: 0.04 * S, rScrubber: 0.38 * S, scrubberH: 1.55 * S,
        catwalkY: shaftBaseY + shaftH * 0.46
    });

    const evalShaftRadius = (t) => L.rStackBot * (1 - t) + L.rStackTop * t;

    const matBody = makeMat('mat_stack_body', 'primary_surface', {
        color: pal.body, roughness: 0.78, metalness: 0.06,
        microKind: colorway === 'brick_iron' ? 'stone' : 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_stack_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matIron = makeMat('mat_stack_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matBrass = makeMat('mat_stack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_stack_rotor', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matStripe = makeMat('mat_stack_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.48, metalness: 0.05
    });
    const matGlow = makeMat('mat_stack_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brick_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stack_body) matByName.mat_stack_body.color.set(p.body);
        if (matByName.mat_stack_concrete) matByName.mat_stack_concrete.color.set(p.concrete);
        if (matByName.mat_stack_iron) matByName.mat_stack_iron.color.set(p.iron);
        if (matByName.mat_stack_brass) matByName.mat_stack_brass.color.set(p.brass);
        if (matByName.mat_stack_rotor) matByName.mat_stack_rotor.color.set(p.brass);
        if (matByName.mat_stack_stripe) matByName.mat_stack_stripe.color.set(p.stripe);
        if (matByName.mat_stack_glow) {
            matByName.mat_stack_glow.color.set(g);
            setDayEmissive(matByName.mat_stack_glow, g, 0.30);
            setNightEmissive(matByName.mat_stack_glow, g, 1.65);
        }
    });

    // 1. Stepped Concrete Plinth & Anchor Hardware
    const plinthShiftX = hasScrubber ? 0.36 * S : 0;
    const plinthBase = markNamedPart(makeMesh('smokestack_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.5), matConcrete));
    plinthBase.position.set(plinthShiftX, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const pedW = L.boxW + 0.34 * S;
    const pedD = L.boxD + 0.34 * S;
    const plinthPed = markNamedPart(makeMesh('smokestack_pedestal', makeRoundedBox(pedW, L.pedH, pedD, 0.06 * S, 2, 2.5, 0.94), matIron));
    plinthPed.position.set(0, L.plinthH + L.pedH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthPed);

    const boltGeo = makeRoundedBox(0.09 * S, 0.055 * S, 0.09 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`smokestack_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(plinthShiftX + sx * (L.plinthW * 0.44), L.plinthH + 0.02 * S, sz * (L.plinthD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Furnace Firebox Base, Front Recessed Hatch, Plaque & Rear Cleanout
    const furnaceBox = markNamedPart(makeMesh('smokestack_furnace_box', bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.08 * S, 2, 2.55, 0.92)), matBody));
    furnaceBox.position.set(0, L.boxBaseY + L.boxH * 0.5, 0);
    animGroup.add(furnaceBox);

    const cornice = makeMesh('smokestack_furnace_cornice', makeRoundedBox(L.boxW * 0.98, 0.14 * S, L.boxD * 0.98, 0.04 * S, 1, 2.5), matIron);
    cornice.position.set(0, L.boxBaseY + L.boxH - 0.04 * S, 0);
    animGroup.add(cornice);

    const frontWallZ = L.boxD * 0.5 * 0.96;
    const hatchPanel = markNamedPart(makeMesh('smokestack_furnace_hatch', makeRecessedPanel(0.84 * S, 0.84 * S, 0.14 * S, 0.10 * S, 0.075 * S, 0.018 * S), matIron));
    hatchPanel.position.set(0, L.boxBaseY + 0.54 * S, frontWallZ + 0.04 * S);
    animGroup.add(hatchPanel);

    const emberGeo = makeRoundedBox(0.52 * S, 0.055 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const slit = makeMesh(`smokestack_ember_slit_${i + 1}`, emberGeo, matGlow, false);
        slit.position.set(0, L.boxBaseY + 0.36 * S + i * 0.14 * S, frontWallZ + 0.055 * S);
        animGroup.add(slit);
    }
    emberGeo.dispose();

    const hingeGeo = makeRoundedBox(0.08 * S, 0.12 * S, 0.09 * S, 0.018 * S, 1, 2.5);
    for (const hy of [0.34, 0.72]) {
        const hinge = makeMesh(`smokestack_hatch_hinge_${hy > 0.5 ? 't' : 'b'}`, hingeGeo, matBrass);
        hinge.position.set(-0.42 * S, L.boxBaseY + hy * S, frontWallZ + 0.08 * S);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const latchBar = makeMesh('smokestack_hatch_latch', makeRoundedBox(0.06 * S, 0.24 * S, 0.08 * S, 0.014 * S, 1, 2.5), matBrass);
    latchBar.position.set(0.38 * S, L.boxBaseY + 0.54 * S, frontWallZ + 0.10 * S);
    animGroup.add(latchBar);

    const matPlaque = makeCanvasDecal('mat_stack_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E8A825';
        for (let sx = 24; sx < w - 24; sx += 44) {
            ctx2d.fillRect(sx, 22, 22, 16);
            ctx2d.fillRect(sx, h - 38, 22, 16);
        }
        ctx2d.fillStyle = '#F2E8D5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STACK 04', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.65 });
    mountSurfaceDecal('smokestack_boiler_plaque', furnaceBox, matPlaque, [0.84 * S, 0.30 * S], {
        face: '+z', offsetUV: [0, 0.44 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    const rearHatch = makeMesh('smokestack_rear_cleanout', makeRecessedPanel(0.76 * S, 0.72 * S, 0.12 * S, 0.09 * S, 0.06 * S, 0.016 * S, { face: '-z' }), matIron);
    rearHatch.position.set(0, L.boxBaseY + 0.56 * S, -(frontWallZ + 0.03 * S));
    animGroup.add(rearHatch);

    const rearRibGeo = makeRoundedBox(0.14 * S, L.boxH * 0.82, 0.16 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`smokestack_rear_rib_${sx > 0 ? 'l' : 'r'}`, rearRibGeo, matIron);
        rib.position.set(sx * 0.58 * S, L.boxBaseY + L.boxH * 0.48, -(frontWallZ + 0.02 * S));
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    // 3. Tapered Chimney Shaft, Buttresses, Tension Bands & Warning Stripes
    const rCrownOuter = L.rStackTop * 1.18;
    const rThroat = L.rStackTop * 0.76;
    const shaftProfile = [
        [0, 0],
        [L.rStackBot * 1.08, 0],
        [L.rStackBot * 1.08, 0.16 * S],
        [L.rStackBot, 0.24 * S],
        [L.rStackTop, L.shaftH - 0.22 * S],
        [rCrownOuter, L.shaftH - 0.12 * S],
        [rCrownOuter, L.shaftH],
        [rThroat, L.shaftH],
        [rThroat * 0.95, L.shaftH - 0.42 * S],
        [0, L.shaftH - 0.42 * S]
    ];
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(shaftProfile, lodSeg(20, 12)));
    const shaftMesh = markNamedPart(makeMesh('smokestack_main_shaft', shaftGeo, matBody));
    shaftMesh.position.set(0, L.shaftBaseY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const crownCollarGeo = makeLatheProfile([
        [rCrownOuter - 0.02 * S, 0],
        [rCrownOuter + 0.06 * S, 0],
        [rCrownOuter + 0.06 * S, 0.16 * S],
        [rCrownOuter - 0.02 * S, 0.16 * S]
    ], lodSeg(20, 12));
    const crownCollar = makeMesh('smokestack_crown_collar', crownCollarGeo, matIron);
    crownCollar.position.set(0, L.stackTopY - 0.16 * S, 0);
    animGroup.add(crownCollar);
    crownCollarGeo.dispose();

    const gussetGeo = makeRoundedBox(0.18 * S, 0.58 * S, 0.36 * S, 0.03 * S, 1, 2.5, 0.58);
    for (let gi = 0; gi < 4; gi++) {
        const ang = (gi * Math.PI * 0.5) + Math.PI * 0.25;
        const gMesh = makeMesh(`smokestack_base_gusset_${gi + 1}`, gussetGeo, matIron);
        gMesh.position.set(Math.sin(ang) * (L.rStackBot * 0.96), L.shaftBaseY + 0.24 * S, Math.cos(ang) * (L.rStackBot * 0.96));
        gMesh.rotation.y = ang;
        animGroup.add(gMesh);
    }
    gussetGeo.dispose();

    const bandFracs = [0.18, 0.42, 0.66, 0.88];
    const lugGeo = makeRoundedBox(0.10 * S, 0.12 * S, 0.09 * S, 0.018 * S, 1, 2.5);
    for (const [bi, frac] of bandFracs.entries()) {
        const rBand = evalShaftRadius(frac) + 0.028 * S;
        const bandY = L.shaftBaseY + L.shaftH * frac;
        const bandGeo = new THREE.TorusGeometry(rBand, 0.042 * S, 8, lodSeg(20, 12));
        bandGeo.rotateX(Math.PI * 0.5);
        const bandMesh = makeMesh(`smokestack_tension_band_${bi + 1}`, bandGeo, matIron);
        bandMesh.position.set(0, bandY, 0);
        animGroup.add(bandMesh);
        bandGeo.dispose();

        for (const sgn of [-1, 1]) {
            const lug = makeMesh(`smokestack_band_lug_${bi + 1}_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
            lug.position.set(sgn * (rBand + 0.03 * S), bandY, 0);
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();

    for (const [si, frac] of [0.73, 0.82].entries()) {
        const rStripeBot = evalShaftRadius(frac - 0.022) + 0.014 * S;
        const rStripeTop = evalShaftRadius(frac + 0.022) + 0.014 * S;
        const stripeGeo = makeLatheProfile([
            [rStripeBot - 0.02 * S, 0],
            [rStripeBot, 0],
            [rStripeTop, 0.19 * S * L.stackHeight],
            [rStripeTop - 0.02 * S, 0.19 * S * L.stackHeight]
        ], lodSeg(20, 12));
        const stripe = makeMesh(`smokestack_warning_stripe_${si + 1}`, stripeGeo, matStripe);
        stripe.position.set(0, L.shaftBaseY + L.shaftH * (frac - 0.022), 0);
        animGroup.add(stripe);
        stripeGeo.dispose();
    }

    // 4. Rooftop Exhaust Turbine Assembly (rotary_mechanism -> rotor_pivot)
    const spiderY = L.crownY - 0.14 * S;
    const spiderHub = makeMesh('smokestack_spider_bearing', makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.12 * S], [0.09 * S, 0.16 * S], [0, 0.16 * S]
    ], 12), matIron);
    spiderHub.position.set(0, spiderY, 0);
    animGroup.add(spiderHub);

    for (let ti = 0; ti < 3; ti++) {
        const ang = ti * (Math.PI * 2 / 3) + Math.PI / 6;
        const pBot = [Math.cos(ang) * (rCrownOuter - 0.02 * S), L.stackTopY - 0.04 * S, Math.sin(ang) * (rCrownOuter - 0.02 * S)];
        const pTop = [Math.cos(ang) * (0.10 * S), spiderY + 0.05 * S, Math.sin(ang) * (0.10 * S)];
        makeStrutBetween(`smokestack_crown_strut_${ti + 1}`, pBot, pTop, 0.036 * S, matIron, { embed: 0.025 * S, parent: animGroup });
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.crownY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.08 * S], [0.11 * S, -0.08 * S], [0.12 * S, 0.06 * S], [0.06 * S, 0.20 * S], [0, 0.22 * S]
    ], 12);
    rotorPivot.add(markNamedPart(makeMesh('smokestack_rotor_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(L.rRotor - 0.06 * S, 0.028 * S, 0.13 * S, 0.008 * S, 1, 2.5);
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b * Math.PI * 2) / bladeCount;
        const holder = new THREE.Group();
        holder.name = `smokestack_blade_holder_${b + 1}`;
        holder.rotation.y = ang;
        const blade = makeMesh(`smokestack_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(L.rRotor * 0.52, 0.02 * S, 0);
        blade.rotation.x = 0.46;
        holder.add(blade);
        rotorPivot.add(holder);
    }
    bladeGeo.dispose();

    const shroudGeo = new THREE.TorusGeometry(L.rRotor, 0.032 * S, 8, lodSeg(20, 12));
    shroudGeo.rotateX(Math.PI * 0.5);
    const shroudRing = makeMesh('smokestack_rotor_shroud', shroudGeo, matRotor);
    shroudRing.position.set(0, 0.02 * S, 0);
    rotorPivot.add(shroudRing);
    shroudGeo.dispose();

    // 5. Aviation Warning Beacons (Strictly Clear of Rotor Sweep)
    const beaconArmY = L.stackTopY - 0.10 * S;
    const beaconBulbGeo = new THREE.SphereGeometry(0.072 * S, 10, 8);
    const beaconCapGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.065 * S, 0.06 * S], [0, 0.06 * S]], 10);
    for (const sgn of [-1, 1]) {
        const bx = sgn * (rCrownOuter + 0.18 * S);
        makeStrutBetween(`smokestack_beacon_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * (rCrownOuter - 0.02 * S), beaconArmY, 0], [bx, beaconArmY, 0], 0.026 * S, matIron, { embed: 0.02 * S, parent: animGroup });
        const bCap = makeMesh(`smokestack_beacon_base_${sgn > 0 ? 'l' : 'r'}`, beaconCapGeo, matIron);
        bCap.position.set(bx, beaconArmY, 0);
        const bBulb = makeMesh(`smokestack_beacon_light_${sgn > 0 ? 'l' : 'r'}`, beaconBulbGeo, matGlow, false);
        bBulb.position.set(bx, beaconArmY + 0.10 * S, 0);
        animGroup.add(bCap, bBulb);
    }
    beaconBulbGeo.dispose();
    beaconCapGeo.dispose();

    // 6. Flanged Pipe Intake Ports (port_a on -X, port_b on +X)
    const flangeGeo = makeLatheProfile([
        [0.10 * S, 0], [0.22 * S, 0], [0.22 * S, 0.06 * S], [0.16 * S, 0.06 * S], [0.16 * S, 0.24 * S], [0.10 * S, 0.24 * S]
    ], 14);
    const portA = markNamedPart(makeMesh('smokestack_pipe_port_a', flangeGeo, matIron));
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(-(L.boxW * 0.48), L.portY, 0);
    const portB = markNamedPart(makeMesh('smokestack_pipe_port_b', flangeGeo, matIron));
    portB.rotation.z = -Math.PI * 0.5;
    portB.position.set(L.boxW * 0.48, L.portY, -0.34 * S);
    animGroup.add(portA, portB);
    flangeGeo.dispose();

    // 7. Side Service Ladder & Mid-Height Inspection Catwalk (-X Flank)
    const rCat = evalShaftRadius(0.46);
    const catX = -(rCat + 0.30 * S);
    const catDeck = markNamedPart(makeMesh('smokestack_catwalk_deck', makeRoundedBox(0.68 * S, 0.08 * S, 1.02 * S, 0.02 * S, 1, 2.5), matIron));
    catDeck.position.set(catX, L.catwalkY, 0);
    animGroup.add(catDeck);

    for (const sz of [-0.38, 0.38]) {
        makeStrutBetween(`smokestack_catwalk_brace_${sz > 0 ? 'f' : 'b'}`, [-(rCat - 0.04 * S), L.catwalkY - 0.56 * S, sz * S], [catX - 0.22 * S, L.catwalkY - 0.02 * S, sz * S], 0.032 * S, matIron, { embed: 0.025 * S, parent: animGroup });
    }
    const postGeo = makeRoundedBox(0.042 * S, 0.52 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    for (const sz of [-0.44, 0.44]) {
        const post = makeMesh(`smokestack_catwalk_post_${sz > 0 ? 'f' : 'b'}`, postGeo, matIron);
        post.position.set(catX - 0.28 * S, L.catwalkY + 0.28 * S, sz * S);
        animGroup.add(post);
    }
    postGeo.dispose();

    const topRail = makeMesh('smokestack_catwalk_rail_top', makeRoundedBox(0.04 * S, 0.04 * S, 0.94 * S, 0.01 * S, 1, 2.5), matBrass);
    topRail.position.set(catX - 0.28 * S, L.catwalkY + 0.52 * S, 0);
    const midRail = makeMesh('smokestack_catwalk_rail_mid', makeRoundedBox(0.036 * S, 0.036 * S, 0.94 * S, 0.008 * S, 1, 2.5), matIron);
    midRail.position.set(catX - 0.28 * S, L.catwalkY + 0.28 * S, 0);
    animGroup.add(topRail, midRail);

    const ladderXBot = -(L.boxW * 0.50 + 0.14 * S);
    const ladderXTop = catX - 0.16 * S;
    const ladderBotY = L.plinthH + 0.02 * S;
    const ladderTopY = L.catwalkY + 0.04 * S;
    for (const sz of [-0.17, 0.17]) {
        makeStrutBetween(`smokestack_ladder_rail_${sz > 0 ? 'f' : 'b'}`, [ladderXBot, ladderBotY, sz * S], [ladderXTop, ladderTopY, sz * S], 0.026 * S, matIron, { embed: 0.02 * S, parent: animGroup });
    }
    const rungCount = 8;
    for (let r = 1; r <= rungCount; r++) {
        const u = r / (rungCount + 1);
        const rx = ladderXBot + (ladderXTop - ladderXBot) * u;
        const ry = ladderBotY + (ladderTopY - ladderBotY) * u;
        makeStrutBetween(`smokestack_ladder_rung_${r}`, [rx, ry, -0.17 * S], [rx, ry, 0.17 * S], 0.018 * S, matBrass, { embed: 0.015 * S, parent: animGroup });
    }

    // 8. Optional Asymmetric Cyclone Steam Scrubber Tank (+X Side)
    const scrubberParts = [];
    if (hasScrubber) {
        const tankBotY = L.plinthH + 0.42 * S;
        const tankProfile = [
            [0, 0],
            [0.10 * S, 0.04 * S],
            [L.rScrubber, 0.32 * S],
            [L.rScrubber, L.scrubberH - 0.24 * S],
            [L.rScrubber * 0.84, L.scrubberH - 0.06 * S],
            [0.14 * S, L.scrubberH],
            [0, L.scrubberH]
        ];
        const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile(tankProfile, lodSeg(16, 10)));
        const tankMesh = markNamedPart(makeMesh('smokestack_scrubber_tank', tankGeo, matIron));
        tankMesh.position.set(L.scrubberX, tankBotY, L.scrubberZ);
        animGroup.add(tankMesh);
        scrubberParts.push(tankMesh);
        tankGeo.dispose();

        for (let li = 0; li < 3; li++) {
            const ang = li * (Math.PI * 2 / 3) + Math.PI / 6;
            const lx = L.scrubberX + Math.cos(ang) * (L.rScrubber * 0.78);
            const lz = L.scrubberZ + Math.sin(ang) * (L.rScrubber * 0.78);
            const leg = makeStrutBetween(`smokestack_scrubber_leg_${li + 1}`, [lx, L.plinthH - 0.02 * S, lz], [lx, tankBotY + 0.36 * S, lz], 0.042 * S, matBrass, { embed: 0.02 * S, parent: animGroup });
            scrubberParts.push(leg);
        }

        const fluePts = [
            [L.scrubberX, tankBotY + L.scrubberH - 0.04 * S, L.scrubberZ],
            [L.scrubberX, tankBotY + L.scrubberH + 0.38 * S, L.scrubberZ],
            [L.rStackBot * 0.85, tankBotY + L.scrubberH + 0.42 * S, L.scrubberZ],
            [L.rStackBot * 0.42, tankBotY + L.scrubberH + 0.24 * S, L.scrubberZ]
        ];
        const flueGeo = makeTaperedTube(fluePts, [0.13 * S, 0.13 * S, 0.14 * S, 0.15 * S], 14, 10);
        const flueMesh = markNamedPart(makeMesh('smokestack_scrubber_flue', flueGeo, matBrass));
        animGroup.add(flueMesh);
        scrubberParts.push(flueMesh);
        flueGeo.dispose();

        const rGauge = 0.14 * S;
        const gaugeHousingGeo = makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.08 * S], [0, 0.08 * S]], 14);
        gaugeHousingGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = makeMesh('smokestack_gauge_housing', gaugeHousingGeo, matBrass);
        gaugeHousing.position.set(L.scrubberX, tankBotY + L.scrubberH * 0.56, L.scrubberZ + L.rScrubber - 0.02 * S);
        animGroup.add(gaugeHousing);
        scrubberParts.push(gaugeHousing);
        gaugeHousingGeo.dispose();

        const matGauge = makeCanvasDecal('mat_stack_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C24';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.76, h * 0.28);
            ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.5);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25
        });
        mountSurfaceDecal('smokestack_pressure_gauge', gaugeHousing, matGauge, [rGauge * 1.78, rGauge * 1.78], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.boxW * 0.48 + 0.24 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.boxW * 0.48 + 0.24 * S, L.portY, -0.34 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('exhaust_fx', animGroup, [0, L.crownY + 0.28 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthBase, plinthPed, furnaceBox], { name: 'col_smokestack_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([shaftMesh, crownCollar, rotorPivot], { name: 'col_smokestack_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    if (hasScrubber && scrubberParts.length > 0) {
        addAutoCollider(scrubberParts, { name: 'col_smokestack_scrubber', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}