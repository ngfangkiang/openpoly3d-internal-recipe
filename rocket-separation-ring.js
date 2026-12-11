// Asset: rocket_separation_ring | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Precision interstage Marman clamp-band decoupler with dual counter-rotating rings & umbilical telemetry bay.

export const meta = {
    id: 'rocket_separation_ring',
    name: 'Rocket Separation Ring',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'stage_decoupler', 'pipe_ports'],
    sceneTags: ['rocket', 'separation_ring', 'aerospace', 'space', 'decoupler', 'interstage', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_flight', 'deep_space_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clampCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasUmbilicalModule: { type: 'boolean', group: 'structure', default: true },
        hasPusherSprings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Flight Decoupler',
            values: { colorway: 'orbital_white', accentColor: '', clampCount: 6, hasUmbilicalModule: true, hasPusherSprings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Clamp Ring',
            values: { colorway: 'titanium_flight', accentColor: '', clampCount: 4, hasUmbilicalModule: false, hasPusherSprings: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Clamp Interstage',
            values: { colorway: 'deep_space_gold', accentColor: '', clampCount: 8, hasUmbilicalModule: true, hasPusherSprings: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Armed Telemetry',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', clampCount: 6, hasUmbilicalModule: true, hasPusherSprings: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Titanium Coupler',
            values: { colorway: 'titanium_flight', accentColor: '#FF9E2C', clampCount: 8, hasUmbilicalModule: false, hasPusherSprings: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['orbital_docking_collar', 'cryogenic_fuel_manifold', 'rocket_engine_gimbal_bell', 'launch_umbilical_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_flight', 'deep_space_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clampCount = clampInt(options.clampCount, 4, 8, 6);
    const hasUmbilicalModule = options.hasUmbilicalModule !== undefined ? Boolean(options.hasUmbilicalModule) : true;
    const hasPusherSprings = options.hasPusherSprings !== undefined ? Boolean(options.hasPusherSprings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clampCount, hasUmbilicalModule, hasPusherSprings, nightMode, scale: S });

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
        orbital_white: { hull: '#E6ECF2', metal: '#A8B5C4', dark: '#2D3440', brass: '#D4A24C', rubber: '#22262D', glow: '#00E5FF' },
        titanium_flight: { hull: '#5A6575', metal: '#C4D0DC', dark: '#262C36', brass: '#E09F3E', rubber: '#1E2228', glow: '#FF9E2C' },
        deep_space_gold: { hull: '#383F4B', metal: '#B8C4D0', dark: '#232830', brass: '#DFB048', rubber: '#1F2329', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rOuter: 0.96 * S,
        rInner: 0.68 * S,
        rFlange: 1.03 * S,
        ringH: 0.54 * S,
        seamY: 0.27 * S,
        padH: 0.032 * S,
        lowerTopY: 0.245 * S,
        upperBotY: 0.295 * S,
        rClampOuter: 1.055 * S,
        rSweepSafe: 1.16 * S,
        umbX: 1.24 * S,
        umbY: 0.165 * S,
        umbZ: 0.06 * S,
        portY: 0.145 * S,
        clampCount,
        hasUmbilicalModule,
        hasPusherSprings
    });

    const smooth = roleProfile.smoothness || 2.45;
    const latheSeg = lodSeg(28, 18);

    const matHull = makeMat('mat_sep_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_sep_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matClampRotary = makeMat('mat_sep_clamp_rotary', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matDark = makeMat('mat_sep_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.68, microKind: 'carbon_weave'
    });
    const matDarkRotary = makeMat('mat_sep_dark_rotary', 'secondary_trim', {
        color: pal.dark, roughness: 0.40, metalness: 0.36, hdrMetalness: 0.72, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_sep_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_sep_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_sep_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matBeacon = makeMat('mat_sep_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sep_hull) matByName.mat_sep_hull.color.set(p.hull);
        if (matByName.mat_sep_metal) matByName.mat_sep_metal.color.set(p.metal);
        if (matByName.mat_sep_clamp_rotary) matByName.mat_sep_clamp_rotary.color.set(p.metal);
        if (matByName.mat_sep_dark) matByName.mat_sep_dark.color.set(p.dark);
        if (matByName.mat_sep_dark_rotary) matByName.mat_sep_dark_rotary.color.set(p.dark);
        if (matByName.mat_sep_brass) matByName.mat_sep_brass.color.set(p.brass);
        if (matByName.mat_sep_rubber) matByName.mat_sep_rubber.color.set(p.rubber);
        if (matByName.mat_sep_beacon) {
            matByName.mat_sep_beacon.color.set(g);
            setDayEmissive(matByName.mat_sep_beacon, g, 0.28);
            setNightEmissive(matByName.mat_sep_beacon, g, 1.55);
        }
    });

    // ---- 1. Primary Static Lower & Upper Interstage Rings ----
    const basePadGeo = makeLatheProfile([
        [L.rInner + 0.015 * S, 0],
        [L.rFlange + 0.012 * S, 0],
        [L.rFlange + 0.012 * S, L.padH],
        [L.rInner + 0.015 * S, L.padH],
        [L.rInner + 0.015 * S, 0]
    ], latheSeg);
    const basePad = markNamedPart(makeMesh('sep_thermal_base_gasket', basePadGeo, matRubber));
    animGroup.add(basePad);
    basePadGeo.dispose();

    const lowerFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner, L.padH - 0.008 * S],
        [L.rFlange, L.padH - 0.008 * S],
        [L.rFlange, 0.088 * S],
        [L.rFlange - 0.018 * S, 0.105 * S],
        [L.rOuter, 0.105 * S],
        [L.rOuter, 0.12 * S],
        [L.rInner, 0.12 * S],
        [L.rInner, L.padH - 0.008 * S]
    ], latheSeg));
    const lowerFlange = markNamedPart(makeMesh('sep_lower_mating_flange', lowerFlangeGeo, matMetal));
    animGroup.add(lowerFlange);
    lowerFlangeGeo.dispose();

    const lowerDrumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner, 0.10 * S],
        [L.rOuter, 0.10 * S],
        [L.rOuter, 0.215 * S],
        [L.rOuter + 0.022 * S, 0.232 * S],
        [L.rOuter + 0.022 * S, L.lowerTopY],
        [L.rInner, L.lowerTopY],
        [L.rInner, 0.10 * S]
    ], latheSeg));
    const lowerDrum = markNamedPart(makeMesh('sep_lower_interstage_drum', lowerDrumGeo, matHull));
    animGroup.add(lowerDrum);
    lowerDrumGeo.dispose();

    const upperDrumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner, L.upperBotY],
        [L.rOuter + 0.022 * S, L.upperBotY],
        [L.rOuter + 0.022 * S, 0.312 * S],
        [L.rOuter, 0.328 * S],
        [L.rOuter, 0.455 * S],
        [L.rInner, 0.455 * S],
        [L.rInner, L.upperBotY]
    ], latheSeg));
    const upperDrum = markNamedPart(makeMesh('sep_upper_interstage_drum', upperDrumGeo, matHull));
    animGroup.add(upperDrum);
    upperDrumGeo.dispose();

    const upperFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInner, 0.44 * S],
        [L.rFlange - 0.012 * S, 0.44 * S],
        [L.rFlange, 0.456 * S],
        [L.rFlange, L.ringH - 0.012 * S],
        [L.rFlange - 0.015 * S, L.ringH],
        [L.rInner + 0.015 * S, L.ringH],
        [L.rInner, L.ringH - 0.014 * S],
        [L.rInner, 0.44 * S]
    ], latheSeg));
    const upperFlange = markNamedPart(makeMesh('sep_upper_payload_flange', upperFlangeGeo, matMetal));
    animGroup.add(upperFlange);
    upperFlangeGeo.dispose();

    // Inner shear-pin bridge columns physically tying lower & upper drums across the separation seam
    const shearColGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.04 * S], [0.028 * S, 0.05 * S],
        [0.028 * S, 0.25 * S], [0.036 * S, 0.26 * S], [0.036 * S, 0.30 * S], [0, 0.30 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rCol = L.rInner + 0.07 * S;
        const col = makeMesh(`sep_shear_bridge_${i + 1}`, shearColGeo, matDark);
        col.position.set(Math.cos(ang) * rCol, 0.12 * S, Math.sin(ang) * rCol);
        animGroup.add(col);
    }
    shearColGeo.dispose();

    // 8 Internal radial stiffening ribs lining the hollow bore for rich top-down structural detail
    const ribGeo = makeRoundedBox(0.038 * S, 0.18 * S, 0.095 * S, 0.008 * S, 1, smooth);
    for (let i = 0; i < 8; i++) {
        const ang = i * (Math.PI * 0.25);
        const rRib = L.rInner + 0.015 * S;
        const rib = makeMesh(`sep_inner_rib_${i + 1}`, ribGeo, matDark);
        rib.position.set(Math.cos(ang) * rRib, 0.135 * S, Math.sin(ang) * rRib);
        rib.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Chunky 1.5x flange mating bolts (12 lower, 12 upper) + 4 conical brass alignment pins on top flange
    const boltGeo = makeRoundedBox(0.038 * S, 0.026 * S, 0.038 * S, 0.007 * S, 1, 2.6);
    const rBoltRing = L.rOuter + 0.032 * S;
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + Math.PI / 12;
        const bx = Math.cos(ang) * rBoltRing;
        const bz = Math.sin(ang) * rBoltRing;
        const bLow = makeMesh(`sep_lower_bolt_${i + 1}`, boltGeo, matBrass);
        bLow.position.set(bx, 0.112 * S, bz);
        bLow.rotation.y = -ang;
        animGroup.add(bLow);

        const bTop = makeMesh(`sep_upper_bolt_${i + 1}`, boltGeo, matBrass);
        bTop.position.set(bx, L.ringH + 0.008 * S, bz);
        bTop.rotation.y = -ang;
        animGroup.add(bTop);
    }
    boltGeo.dispose();

    const conePinGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.022 * S], [0.024 * S, 0.068 * S], [0.010 * S, 0.088 * S], [0, 0.088 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const rPin = L.rInner + 0.15 * S;
        const pin = makeMesh(`sep_align_cone_${i + 1}`, conePinGeo, matBrass);
        pin.position.set(Math.cos(ang) * rPin, L.ringH - 0.010 * S, Math.sin(ang) * rPin);
        animGroup.add(pin);
    }
    conePinGeo.dispose();

    // Front (+Z) & Rear (-Z) telemetry fairing housings with aerospace hazard stencil decals
    const matStencil = makeCanvasDecal('mat_sep_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#EAB308';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 20, 0);
            ctx2d.lineTo(sx - 6, 36);
            ctx2d.lineTo(sx - 26, 36);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 44, w - 20, h - 54);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('STAGE SEP // 09', w * 0.5, 98, w - 44);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('PYRO CLAMP ARMED', w * 0.5, 134, w - 44);
    }, { width: 384, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.145 * S, 0.065 * S, 0.012 * S, 1, smooth));
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'front' : 'rear';
        const plaque = markNamedPart(makeMesh(`sep_stencil_plate_${tag}`, plaqueGeo, matDark));
        plaque.position.set(0, 0.39 * S, sgn * (L.rOuter - 0.005 * S));
        animGroup.add(plaque);
        mountSurfaceDecal(`sep_stencil_decal_${tag}`, plaque, matStencil, [0.33 * S, 0.125 * S], {
            face: sgn > 0 ? '+z' : '-z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }
    plaqueGeo.dispose();

    // ---- 2. Rotary Marman Clamp-Band Assembly (`ring_outer_pivot`, radial_y AO) ----
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.seamY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const clampBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rOuter - 0.012 * S, -0.058 * S],
        [L.rClampOuter - 0.018 * S, -0.058 * S],
        [L.rClampOuter, -0.036 * S],
        [L.rClampOuter, 0.036 * S],
        [L.rClampOuter - 0.018 * S, 0.058 * S],
        [L.rOuter - 0.012 * S, 0.058 * S],
        [L.rOuter - 0.012 * S, -0.058 * S]
    ], latheSeg));
    ringOuterPivot.add(markNamedPart(makeMesh('sep_marman_clamp_band', clampBandGeo, matClampRotary)));
    clampBandGeo.dispose();

    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.135 * S, 0.095 * S, 0.016 * S, 2, smooth));
    const pyroCapGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.038 * S], [0.016 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const ledGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

    for (let i = 0; i < L.clampCount; i++) {
        const ang = (i / L.clampCount) * Math.PI * 2;
        const rShoe = L.rClampOuter + 0.016 * S;
        const shoeGrp = makeGroup(`sep_clamp_shoe_grp_${i + 1}`);
        shoeGrp.position.set(Math.sin(ang) * rShoe, 0, Math.cos(ang) * rShoe);
        shoeGrp.rotation.y = ang;

        const shoe = makeMesh(`sep_clamp_shoe_${i + 1}`, shoeGeo, matDarkRotary);
        shoeGrp.add(shoe);

        for (const sx of [-1, 1]) {
            const cap = makeMesh(`sep_pyro_cap_${i + 1}_${sx > 0 ? 'l' : 'r'}`, pyroCapGeo, matBrass);
            cap.position.set(sx * 0.046 * S, 0.058 * S, 0.010 * S);
            shoeGrp.add(cap);
        }

        const led = makeMesh(`sep_clamp_led_${i + 1}`, ledGeo, matBeacon, false);
        led.position.set(0, 0, 0.048 * S);
        shoeGrp.add(led);

        ringOuterPivot.add(shoeGrp);
    }
    shoeGeo.dispose();
    pyroCapGeo.dispose();
    ledGeo.dispose();

    // ---- 3. Counter-Rotating Inner Indexing Ring (`ring_inner_pivot`, radial_y AO) ----
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.seamY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rEncOuter = L.rInner - 0.022 * S;
    const rEncInner = L.rInner - 0.072 * S;
    const encRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rEncInner, -0.028 * S],
        [rEncOuter, -0.028 * S],
        [rEncOuter, 0.028 * S],
        [rEncInner, 0.028 * S],
        [rEncInner, -0.028 * S]
    ], latheSeg));
    ringInnerPivot.add(markNamedPart(makeMesh('sep_inner_encoder_ring', encRingGeo, matBrass)));
    encRingGeo.dispose();

    const lugGeo = makeRoundedBox(0.052 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rLug = rEncInner - 0.012 * S;
        const lug = makeMesh(`sep_encoder_lug_${i + 1}`, lugGeo, matClampRotary);
        lug.position.set(Math.cos(ang) * rLug, 0, Math.sin(ang) * rLug);
        lug.rotation.y = -ang;
        ringInnerPivot.add(lug);
    }
    lugGeo.dispose();

    // ---- 4. Optional Separation Pusher Spring Actuators (`hasPusherSprings`) ----
    if (L.hasPusherSprings) {
        const sleeveGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.044 * S, 0.11 * S], [0.036 * S, 0.125 * S], [0, 0.125 * S]
        ], 12);
        const springGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.036 * S, 0.018 * S], [0.026 * S, 0.034 * S],
            [0.036 * S, 0.052 * S], [0.026 * S, 0.068 * S], [0.036 * S, 0.086 * S], [0, 0.095 * S]
        ], 12);
        for (let i = 0; i < L.clampCount; i++) {
            const ang = (i / L.clampCount) * Math.PI * 2 + Math.PI / L.clampCount;
            const rPush = L.rInner + 0.145 * S;
            const px = Math.cos(ang) * rPush;
            const pz = Math.sin(ang) * rPush;

            const sleeve = makeMesh(`sep_pusher_sleeve_${i + 1}`, sleeveGeo, matDark);
            sleeve.position.set(px, 0.14 * S, pz);
            animGroup.add(sleeve);

            const spring = makeMesh(`sep_pusher_spring_${i + 1}`, springGeo, matBrass);
            spring.position.set(px, 0.255 * S, pz);
            animGroup.add(spring);
        }
        sleeveGeo.dispose();
        springGeo.dispose();
    }

    // ---- 5. Cryo-Vent Pipe Flanges & Hero Asymmetric Umbilical Module (`hasUmbilicalModule`) ----
    const flangePortGeo = makeLatheProfile([
        [0.042 * S, 0], [0.088 * S, 0], [0.088 * S, 0.028 * S], [0.062 * S, 0.028 * S], [0.062 * S, 0.115 * S], [0.042 * S, 0.115 * S]
    ], 14);
    const portLeft = markNamedPart(makeMesh('sep_pipe_port_a', flangePortGeo, matMetal));
    portLeft.rotation.z = Math.PI * 0.5;
    portLeft.position.set(-(L.rOuter - 0.01 * S), L.portY, 0);
    animGroup.add(portLeft);

    const portRight = markNamedPart(makeMesh('sep_pipe_port_b', flangePortGeo, matMetal));
    portRight.rotation.z = -Math.PI * 0.5;
    portRight.position.set(L.rOuter - 0.01 * S, L.portY, 0);
    animGroup.add(portRight);
    flangePortGeo.dispose();

    let umbilicalGroup = null;
    if (L.hasUmbilicalModule) {
        umbilicalGroup = makeGroup('sep_umbilical_module_grp');
        animGroup.add(umbilicalGroup);

        // Twin structural cantilever brackets bridging lower flange to umbilical bay outside sweep radius
        for (const sz of [-0.075 * S, 0.075 * S]) {
            makeStrutBetween(
                `sep_umb_bracket_${sz > 0 ? 'f' : 'b'}`,
                [L.rOuter - 0.02 * S, 0.075 * S, L.umbZ + sz],
                [L.umbX - 0.02 * S, L.umbY - 0.06 * S, L.umbZ + sz],
                0.024 * S,
                matDark,
                { embed: 0.02 * S, radialSeg: 8, parent: umbilicalGroup }
            );
        }

        const umbBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.18 * S, 0.22 * S, 0.26 * S, 0.022 * S, 0.028 * S, 0.012 * S, { face: '+z' }));
        const umbBox = markNamedPart(makeMesh('sep_umbilical_housing', umbBoxGeo, matDark));
        umbBox.position.set(L.umbX, L.umbY, L.umbZ);
        umbilicalGroup.add(umbBox);
        umbBoxGeo.dispose();

        // Circular telemetry pressure gauge dial with clipCircle: true + shape: 'circle'
        const gaugeHousingGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.056 * S, 0.044 * S], [0, 0.044 * S]
        ], 16);
        gaugeHousingGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = makeMesh('sep_pressure_gauge_bezel', gaugeHousingGeo, matMetal);
        gaugeHousing.position.set(L.umbX, L.umbY + 0.02 * S, L.umbZ + 0.115 * S);
        umbilicalGroup.add(gaugeHousing);
        gaugeHousingGeo.dispose();

        const matGauge = makeCanvasDecal('mat_sep_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#3FB950';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 1.65);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF3B6B';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 1.65, Math.PI * 2.15);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.72, h * 0.30);
            ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 24px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });

        mountSurfaceDecal('sep_pressure_gauge_dial', gaugeHousing, matGauge, [0.098 * S, 0.098 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: umbilicalGroup
        });

        const glassLens = makeMesh('sep_gauge_glass_lens', new THREE.SphereGeometry(0.052 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.45), matGlass, false);
        glassLens.rotation.x = Math.PI * 0.5;
        glassLens.position.set(L.umbX, L.umbY + 0.02 * S, L.umbZ + 0.145 * S);
        umbilicalGroup.add(glassLens);

        // Braided cryo-umbilical conduit curving cleanly under the rotary collar into the lower drum
        const conduitPts = [
            [L.umbX - 0.06 * S, L.umbY - 0.02 * S, L.umbZ - 0.04 * S],
            [L.rSweepSafe - 0.02 * S, 0.14 * S, L.umbZ - 0.08 * S],
            [L.rOuter + 0.04 * S, 0.145 * S, L.umbZ - 0.06 * S],
            [L.rOuter - 0.03 * S, 0.145 * S, L.umbZ - 0.04 * S]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, 0.022 * S, 12, 8);
        umbilicalGroup.add(makeMesh('sep_umbilical_conduit', conduitGeo, matRubber));
        conduitGeo.dispose();

        // Telemetry status beacon mast on top of umbilical box (strictly outside 1.16*S sweep radius)
        const mastBaseGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.046 * S, 0.028 * S], [0.032 * S, 0.055 * S], [0, 0.055 * S]
        ], 10);
        const mastBase = makeMesh('sep_beacon_mast_base', mastBaseGeo, matMetal);
        mastBase.position.set(L.umbX, L.umbY + 0.105 * S, L.umbZ);
        umbilicalGroup.add(mastBase);
        mastBaseGeo.dispose();

        const mastBeacon = makeMesh('sep_telemetry_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matBeacon, false);
        mastBeacon.position.set(L.umbX, L.umbY + 0.172 * S, L.umbZ);
        umbilicalGroup.add(mastBeacon);
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.rOuter + 0.105 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rOuter + 0.105 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.ringH, 0], [0, 0, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_sep_ring_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (umbilicalGroup) {
        addAutoCollider(umbilicalGroup, { name: 'col_sep_umbilical_bay', type: 'box', parentNode: umbilicalGroup, layer: 'mechanism' });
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