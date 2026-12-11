// Asset: bathroom_sink | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'bathroom_sink',
    name: 'Bathroom Vanity Sink',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bathroom_vanity', 'openable_cabinet', 'water_fixture', 'surface_placement'],
    sceneTags: ['bathroom', 'sink', 'vanity', 'furniture', 'interior', 'ceramic', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ceramic_oak', options: ['ceramic_oak', 'nordic_sage', 'marble_noir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vanityWidth: { type: 'number', group: 'proportion', default: 0.86, min: 0.68, max: 1.12, step: 0.08 },
        hasMirrorRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Oak Vanity', values: { colorway: 'ceramic_oak', accentColor: '', vanityWidth: 0.86, hasMirrorRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Powder Sink', values: { colorway: 'nordic_sage', accentColor: '', vanityWidth: 0.68, hasMirrorRack: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Marble Suite', values: { colorway: 'marble_noir', accentColor: '', vanityWidth: 1.12, hasMirrorRack: true, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Backlit Spa Night', values: { colorway: 'ceramic_oak', accentColor: '#FF9E2C', vanityWidth: 0.94, hasMirrorRack: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Wall Sage Sink', values: { colorway: 'nordic_sage', accentColor: '#00E5FF', vanityWidth: 0.94, hasMirrorRack: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bathroom_bathtub', 'bathroom_toilet', 'bathroom_mirror_cabinet', 'bathroom_towel_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, inferSpatialPropRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ceramic_oak', 'nordic_sage', 'marble_noir'], 'ceramic_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vanityWidth = clamp(options.vanityWidth, 0.68, 1.12, 0.86);
    const hasMirrorRack = options.hasMirrorRack !== undefined ? Boolean(options.hasMirrorRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, vanityWidth, hasMirrorRack, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ceramic_oak: { wood: '#9C6B3F', counter: '#ECE7DF', ceramic: '#F7F8FA', metal: '#D4A24C', towel: '#4C7A6F', soap: '#D98E6C', pipe: '#4A525E', glow: '#FF9E2C' },
        nordic_sage: { wood: '#6F8B78', counter: '#F2EFEA', ceramic: '#FAFBFD', metal: '#B8C4D0', towel: '#E8D6BC', soap: '#5B84B1', pipe: '#434B56', glow: '#FFF0B8' },
        marble_noir: { wood: '#343A44', counter: '#58606C', ceramic: '#F3F5F8', metal: '#D4A24C', towel: '#C9545E', soap: '#7D92A6', pipe: '#2E333B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ceramic_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.4;
    const L = strictLayout({
        S,
        cabW: vanityWidth * S,
        cabD: 0.50 * S,
        counterH: 0.82 * S,
        legH: 0.16 * S,
        topThick: 0.044 * S,
        cabH: (0.82 - 0.16 - 0.044) * S,
        backsplashH: 0.085 * S,
        backsplashD: 0.026 * S,
        basinRX: Math.min(0.245, vanityWidth * 0.30) * S,
        basinRZ: 0.165 * S,
        basinH: 0.125 * S,
        basinZ: 0.035 * S,
        faucetZ: -0.155 * S,
        doorThick: 0.022 * S,
        doorGap: 0.008 * S,
        shelfY: (0.16 + 0.25) * S,
        mirrorW: vanityWidth * 0.84 * S,
        mirrorH: 0.64 * S,
        mirrorBaseY: (0.82 + 0.26) * S
    });

    const matWood = makeMat('mat_vanity_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matCounter = makeMat('mat_vanity_counter', 'stone_mineral', {
        color: pal.counter, roughness: 0.44, metalness: 0.03, microKind: 'stone'
    });
    const matCeramic = makeMat('mat_sink_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.12, surfaceFinish: 'glossy'
    });
    const matMetal = makeMat('mat_sink_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPipe = makeMat('mat_sink_plumbing', 'metal_hardware', {
        color: pal.pipe, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matTowel = makeMat('mat_sink_towel', 'cloth_accent', {
        color: pal.towel, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matSoap = makeMat('mat_sink_accessory', 'secondary_trim', {
        color: pal.soap, roughness: 0.46, metalness: 0.04
    });
    const matMirror = makeMat('mat_sink_mirror', 'glass_clear', {
        color: '#CFE6F5', roughness: 0.08, metalness: 0.45, hdrMetalness: 0.92, surfaceFinish: 'glossy'
    });
    const matGlow = makeMat('mat_sink_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const touchDecalMat = makeCanvasDecal('decal_mirror_touch', (ctx, w, h) => {
        ctx.fillStyle = 'rgba(20, 28, 38, 0.78)';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8F6FF';
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.52, w * 0.24, -Math.PI * 0.22, Math.PI * 1.22);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.5, h * 0.48);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.1, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ceramic_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vanity_wood) matByName.mat_vanity_wood.color.set(p.wood);
        if (matByName.mat_vanity_counter) matByName.mat_vanity_counter.color.set(p.counter);
        if (matByName.mat_sink_ceramic) matByName.mat_sink_ceramic.color.set(p.ceramic);
        if (matByName.mat_sink_hardware) matByName.mat_sink_hardware.color.set(p.metal);
        if (matByName.mat_sink_plumbing) matByName.mat_sink_plumbing.color.set(p.pipe);
        if (matByName.mat_sink_towel) matByName.mat_sink_towel.color.set(p.towel);
        if (matByName.mat_sink_accessory) matByName.mat_sink_accessory.color.set(p.soap);
        if (matByName.mat_sink_glow) {
            matByName.mat_sink_glow.color.set(g);
            setDayEmissive(matByName.mat_sink_glow, g, 0.18);
            setNightEmissive(matByName.mat_sink_glow, g, 1.45);
        }
    });

    const vanityGroup = makeGroup('vanity_assembly');
    animGroup.add(vanityGroup);

    // 1. Legs, Ferrules & Apron Stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.021 * S, 0.045 * S], [0.028 * S, L.legH + 0.016 * S], [0, L.legH + 0.016 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0185 * S, 0], [0.0225 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const legOffX = L.cabW * 0.5 - 0.065 * S;
    const legOffZ = L.cabD * 0.5 - 0.065 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`vanity_leg_${tag}`, legGeo, matWood));
            leg.position.set(sx * legOffX, 0, sz * legOffZ);
            const fer = makeMesh(`vanity_ferrule_${tag}`, ferruleGeo, matMetal);
            fer.position.set(sx * legOffX, 0, sz * legOffZ);
            vanityGroup.add(leg, fer);
        }
        makeStrutBetween(`vanity_side_rail_${sx > 0 ? 'l' : 'r'}`, [sx * legOffX, 0.095 * S, -legOffZ], [sx * legOffX, 0.095 * S, legOffZ], 0.012 * S, matWood, { parent: vanityGroup, embed: 0.012 * S });
    }
    makeStrutBetween('vanity_rear_rail', [-legOffX, 0.095 * S, -legOffZ], [legOffX, 0.095 * S, -legOffZ], 0.012 * S, matWood, { parent: vanityGroup, embed: 0.012 * S });
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Hollow Vanity Carcass (Recessed Cavity + Interior Shelf + Rear Plumbing Panel)
    const cabCenterY = L.legH + L.cabH * 0.5;
    const carcass = markNamedPart(makeMesh('vanity_carcass', makeRecessedPanel(
        L.cabW, L.cabH, L.cabD, 0.032 * S, L.cabD - 0.055 * S, 0.008 * S, { upAxis: '+z' }
    ), matWood));
    carcass.position.set(0, cabCenterY, 0);
    vanityGroup.add(carcass);

    const baseTrim = makeMesh('vanity_base_plinth', makeRoundedBox(L.cabW + 0.016 * S, 0.032 * S, L.cabD + 0.012 * S, 0.008 * S, 2, smooth), matWood);
    baseTrim.position.set(0, L.legH + 0.016 * S, 0);
    vanityGroup.add(baseTrim);

    const innerW = L.cabW - 0.072 * S;
    const innerD = L.cabD - 0.075 * S;
    const shelfMesh = markNamedPart(makeMesh('vanity_inner_shelf', makeRoundedBox(innerW, 0.020 * S, innerD * 0.72, 0.005 * S, 1, 2.5), matWood));
    shelfMesh.position.set(0, L.shelfY, 0.035 * S);
    vanityGroup.add(shelfMesh);

    // Exposed Interior P-Trap Drain Pipe
    const tailpiece = markNamedPart(makeMesh('sink_drain_tailpiece', makeTaperedTube([
        [0, L.counterH - 0.01 * S, L.basinZ],
        [0, L.counterH - 0.24 * S, L.basinZ],
        [0, L.counterH - 0.30 * S, L.basinZ - 0.045 * S],
        [0, L.counterH - 0.28 * S, L.basinZ - 0.095 * S],
        [0, L.counterH - 0.21 * S, L.basinZ - 0.115 * S],
        [0, L.counterH - 0.20 * S, -L.cabD * 0.5 - 0.015 * S]
    ], 0.019 * S, 18, 10), matPipe));
    vanityGroup.add(tailpiece);

    const trapNutGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.022 * S], [0, 0.022 * S]], 8);
    const trapNut = makeMesh('sink_trap_collar', trapNutGeo, matMetal);
    trapNut.position.set(0, L.counterH - 0.16 * S, L.basinZ);
    vanityGroup.add(trapNut);
    trapNutGeo.dispose();

    // Interior Stacked Towels & Reserve Bottle
    for (let i = 0; i < 2; i++) {
        const towel = makeMesh(`vanity_folded_towel_${i + 1}`, makeRoundedBox(0.18 * S, 0.044 * S, 0.22 * S, 0.016 * S, 2, 2.2), matTowel);
        towel.position.set(-innerW * 0.27, L.shelfY + 0.031 * S + i * 0.043 * S, 0.04 * S);
        towel.rotation.y = (rand() - 0.5) * 0.08;
        vanityGroup.add(towel);
    }
    const spareBottleGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.038 * S, 0.02 * S], [0.036 * S, 0.11 * S],
        [0.016 * S, 0.14 * S], [0.016 * S, 0.165 * S], [0, 0.165 * S]
    ], 10);
    const spareBottle = makeMesh('vanity_spare_bottle', spareBottleGeo, matSoap);
    spareBottle.position.set(innerW * 0.28, L.shelfY + 0.010 * S, 0.05 * S);
    vanityGroup.add(spareBottle);
    spareBottleGeo.dispose();

    // Rear -Z Plumbing Service Panel & Hot/Cold Shutoff Valves
    const rearPanel = markNamedPart(makeMesh('vanity_rear_service_panel', makeRecessedPanel(
        L.cabW * 0.72, L.cabH * 0.68, 0.024 * S, 0.024 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }
    ), matWood));
    rearPanel.position.set(0, cabCenterY, -L.cabD * 0.5 - 0.004 * S);
    vanityGroup.add(rearPanel);

    const valveGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.014 * S, 0.038 * S], [0.022 * S, 0.046 * S], [0, 0.046 * S]], 8);
    for (const sgn of [-1, 1]) {
        const valve = makeMesh(`rear_shutoff_valve_${sgn > 0 ? 'l' : 'r'}`, valveGeo, matMetal);
        valve.rotation.x = -Math.PI * 0.5;
        valve.position.set(sgn * 0.11 * S, cabCenterY + 0.04 * S, -L.cabD * 0.5 - 0.008 * S);
        vanityGroup.add(valve);
    }
    valveGeo.dispose();

    // 3. Articulated Twin Cabinet Doors (Outward +Z Swing, Zeroed Pivots)
    const doorW = (L.cabW - 0.056 * S - L.doorGap) * 0.5;
    const doorH = L.cabH - 0.056 * S;
    const doorGeo = makeRecessedPanel(doorW, doorH, L.doorThick, 0.044 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' });
    const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.11 * S, 0.018 * S, 0.005 * S, 1, 2.5));
    const knuckleGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.034 * S], [0, 0.034 * S]], 6);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.cabW * 0.5 - 0.028 * S);
        const hingeZ = L.cabD * 0.5 + 0.004 * S;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, vanityGroup, [hingeX, cabCenterY, hingeZ], {
            role: 'cabinet_door',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [0, 105] } : { y: [-105, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, {
            rot: [0, sgn * openAmount * 1.48, 0]
        });
        const panel = markNamedPart(makeMesh(`vanity_door_${tag}`, doorGeo, matWood));
        panel.position.set(-sgn * doorW * 0.5, 0, L.doorThick * 0.5);
        const pull = makeMesh(`vanity_pull_${tag}`, pullGeo, matMetal);
        pull.position.set(-sgn * (doorW - 0.036 * S), 0.08 * S, L.doorThick + 0.016 * S);
        doorOff.add(panel, pull);
        for (const ky of [-doorH * 0.34, doorH * 0.34]) {
            const kn = makeMesh(`door_hinge_${tag}_${ky > 0 ? 'top' : 'bot'}`, knuckleGeo, matMetal);
            kn.position.set(0, ky - 0.017 * S, 0.002 * S);
            doorOff.add(kn);
        }
        makeStrutBetween(`pull_pin_${tag}_t`, [-sgn * (doorW - 0.036 * S), 0.115 * S, L.doorThick - 0.004 * S], [-sgn * (doorW - 0.036 * S), 0.115 * S, L.doorThick + 0.014 * S], 0.005 * S, matMetal, { parent: doorOff });
        makeStrutBetween(`pull_pin_${tag}_b`, [-sgn * (doorW - 0.036 * S), 0.045 * S, L.doorThick - 0.004 * S], [-sgn * (doorW - 0.036 * S), 0.045 * S, L.doorThick + 0.014 * S], 0.005 * S, matMetal, { parent: doorOff });
    }
    doorGeo.dispose();
    pullGeo.dispose();
    knuckleGeo.dispose();

    // 4. Side Towel Bar & Draped Hand Towel (Asymmetric Focal Detail on +X)
    const barX = L.cabW * 0.5 + 0.046 * S;
    const barY = L.legH + L.cabH * 0.72;
    const barHalfZ = L.cabD * 0.30;
    makeStrutBetween('towel_bar_rod', [barX, barY, -barHalfZ], [barX, barY, barHalfZ], 0.009 * S, matMetal, { parent: vanityGroup });
    for (const sz of [-1, 1]) {
        makeStrutBetween(`towel_bar_arm_${sz > 0 ? 'f' : 'b'}`, [L.cabW * 0.5 - 0.010 * S, barY, sz * barHalfZ], [barX, barY, sz * barHalfZ], 0.009 * S, matMetal, { parent: vanityGroup });
    }
    const drapeGeo = makeSubdividedSheet(0.20 * S, 0.26 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.06, pleatAmp: 0.009 * S, pleatCount: 3, centered: false
    });
    const handTowel = markNamedPart(makeMesh('side_hand_towel', drapeGeo, matTowel));
    handTowel.rotation.y = Math.PI * 0.5;
    handTowel.position.set(barX + 0.008 * S, barY + 0.006 * S, 0);
    vanityGroup.add(handTowel);

    // 5. Countertop, Backsplash & Sculpted Oval Ceramic Basin
    const counterMesh = markNamedPart(makeMesh('vanity_countertop', bakeConvexEdgeHighlight(makeRoundedBox(
        L.cabW + 0.036 * S, L.topThick, L.cabD + 0.034 * S, 0.012 * S, 2, smooth
    )), matCounter));
    counterMesh.position.set(0, L.counterH - L.topThick * 0.5, 0.006 * S);
    vanityGroup.add(counterMesh);

    const backsplash = markNamedPart(makeMesh('vanity_backsplash', makeRoundedBox(
        L.cabW + 0.032 * S, L.backsplashH, L.backsplashD, 0.007 * S, 2, smooth
    ), matCounter));
    backsplash.position.set(0, L.counterH + L.backsplashH * 0.5 - 0.008 * S, -L.cabD * 0.5 + L.backsplashD * 0.5 - 0.006 * S);
    vanityGroup.add(backsplash);

    const basinPts = [
        [0, 0],
        [0.64 * L.basinRZ, 0],
        [0.88 * L.basinRZ, 0.24 * L.basinH],
        [0.98 * L.basinRZ, 0.68 * L.basinH],
        [1.00 * L.basinRZ, 0.96 * L.basinH],
        [0.95 * L.basinRZ, 1.00 * L.basinH],
        [0.86 * L.basinRZ, 0.98 * L.basinH],
        [0.80 * L.basinRZ, 0.62 * L.basinH],
        [0.58 * L.basinRZ, 0.26 * L.basinH],
        [0.24 * L.basinRZ, 0.14 * L.basinH],
        [0, 0.12 * L.basinH]
    ];
    const basinGeo = makeLatheProfile(basinPts, 24, [L.basinRX / L.basinRZ, 1.0, 1.0]);
    const basinMesh = markNamedPart(makeMesh('sink_ceramic_basin', basinGeo, matCeramic));
    basinMesh.position.set(0, L.counterH - 0.012 * S, L.basinZ);
    vanityGroup.add(basinMesh);

    const drainGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.009 * S], [0.022 * S, 0.012 * S], [0, 0.012 * S]], 12);
    const drainStopper = markNamedPart(makeMesh('sink_drain_stopper', drainGeo, matMetal));
    drainStopper.position.set(0, L.counterH + 0.002 * S, L.basinZ);
    vanityGroup.add(drainStopper);
    drainGeo.dispose();

    // 6. Gooseneck Faucet & Articulated Mixer Lever
    const faucetBaseGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.026 * S, 0.012 * S], [0.021 * S, 0.022 * S], [0.019 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    const faucetBase = markNamedPart(makeMesh('faucet_body', faucetBaseGeo, matMetal));
    faucetBase.position.set(0, L.counterH - 0.008 * S, L.faucetZ);
    vanityGroup.add(faucetBase);
    faucetBaseGeo.dispose();

    const tempRingGeo = makeLatheProfile([
        [0, 0], [0.0225 * S, 0], [0.0225 * S, 0.009 * S], [0, 0.009 * S]
    ], 12);
    const tempRing = makeMesh('faucet_temp_ring', tempRingGeo, matGlow, false);
    tempRing.position.set(0, L.counterH + 0.056 * S, L.faucetZ);
    vanityGroup.add(tempRing);
    tempRingGeo.dispose();

    const spoutGeo = makeTaperedTube([
        [0, L.counterH + 0.075 * S, L.faucetZ],
        [0, L.counterH + 0.195 * S, L.faucetZ - 0.006 * S],
        [0, L.counterH + 0.255 * S, L.faucetZ + 0.036 * S],
        [0, L.counterH + 0.252 * S, L.faucetZ + 0.105 * S],
        [0, L.counterH + 0.205 * S, L.faucetZ + 0.145 * S]
    ], [0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.011 * S], 18, 10);
    const faucetSpout = markNamedPart(makeMesh('faucet_spout', spoutGeo, matMetal));
    vanityGroup.add(faucetSpout);

    const handlePivot = markNamedPart(mountPivotAtLocal('faucet_handle_pivot', vanityGroup, [0.022 * S, L.counterH + 0.068 * S, L.faucetZ], {
        role: 'lever_handle',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-35, 0], y: [-45, 45] },
        defaultOpenRatio: openAmount
    }));
    const handleOff = makeOffsetGroup(handlePivot, 'faucet_handle_offset', { rot: [-openAmount * 0.42, 0, 0] });
    const handleHub = makeMesh('faucet_handle_hub', makeRoundedBox(0.024 * S, 0.022 * S, 0.022 * S, 0.008 * S, 1, 2.5), matMetal);
    handleHub.position.set(0.008 * S, 0, 0);
    const handleStem = makeMesh('faucet_handle_lever', makeRoundedBox(0.016 * S, 0.012 * S, 0.068 * S, 0.005 * S, 1, 2.5), matMetal);
    handleStem.position.set(0.012 * S, 0.004 * S, 0.032 * S);
    handleOff.add(handleHub, handleStem);

    // 7. Countertop Soap Dispenser & Toothbrush Tumbler
    const soapX = -L.cabW * 0.35;
    const soapZ = -0.10 * S;
    const soapBodyGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.038 * S, 0.025 * S], [0.036 * S, 0.105 * S],
        [0.018 * S, 0.125 * S], [0, 0.125 * S]
    ], 12);
    const soapBody = markNamedPart(makeMesh('counter_soap_dispenser', soapBodyGeo, matSoap));
    soapBody.position.set(soapX, L.counterH - 0.003 * S, soapZ);
    vanityGroup.add(soapBody);
    soapBodyGeo.dispose();

    const pumpGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.028 * S], [0.007 * S, 0.044 * S], [0, 0.044 * S]], 8);
    const soapPump = makeMesh('soap_pump_neck', pumpGeo, matMetal);
    soapPump.position.set(soapX, L.counterH + 0.118 * S, soapZ);
    const soapNozzle = makeMesh('soap_pump_nozzle', makeRoundedBox(0.012 * S, 0.010 * S, 0.036 * S, 0.004 * S, 1, 2.5), matMetal);
    soapNozzle.position.set(soapX, L.counterH + 0.158 * S, soapZ + 0.014 * S);
    vanityGroup.add(soapPump, soapNozzle);
    pumpGeo.dispose();

    const cupX = L.cabW * 0.35;
    const cupZ = -0.105 * S;
    const cupGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.034 * S, 0.095 * S], [0.028 * S, 0.095 * S],
        [0.024 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const tumbler = markNamedPart(makeMesh('counter_toothbrush_cup', cupGeo, matCeramic));
    tumbler.position.set(cupX, L.counterH - 0.003 * S, cupZ);
    vanityGroup.add(tumbler);
    cupGeo.dispose();

    makeStrutBetween('toothbrush_1', [cupX - 0.008 * S, L.counterH + 0.016 * S, cupZ], [cupX - 0.024 * S, L.counterH + 0.145 * S, cupZ + 0.010 * S], 0.0045 * S, matTowel, { parent: vanityGroup });
    makeStrutBetween('toothbrush_2', [cupX + 0.009 * S, L.counterH + 0.016 * S, cupZ - 0.004 * S], [cupX + 0.022 * S, L.counterH + 0.138 * S, cupZ + 0.012 * S], 0.0045 * S, matSoap, { parent: vanityGroup });

    // 8. Optional Structure Knob: Backlit Vanity Mirror & Floating Ledge
    let mirrorGroup = null;
    if (hasMirrorRack) {
        mirrorGroup = makeGroup('vanity_mirror_assembly');
        animGroup.add(mirrorGroup);

        const railZ = -L.cabD * 0.5 + 0.008 * S;
        const railSpanX = L.mirrorW * 0.34;
        const railTopY = L.mirrorBaseY + L.mirrorH * 0.84;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`mirror_mount_rail_${sgn > 0 ? 'l' : 'r'}`, [sgn * railSpanX, L.counterH - 0.01 * S, railZ], [sgn * railSpanX, railTopY, railZ], 0.014 * S, matPipe, { parent: mirrorGroup });
        }

        const mirrorCenterY = L.mirrorBaseY + L.mirrorH * 0.5;
        const mirrorFrame = markNamedPart(makeMesh('vanity_mirror_frame', bakeConvexEdgeHighlight(makeRoundedBox(
            L.mirrorW, L.mirrorH, 0.032 * S, 0.026 * S, 2, 2.3
        )), matWood));
        mirrorFrame.position.set(0, mirrorCenterY, railZ + 0.022 * S);
        mirrorGroup.add(mirrorFrame);

        const mirrorGlass = markNamedPart(makeMesh('vanity_mirror_glass', makeRoundedBox(
            L.mirrorW - 0.048 * S, L.mirrorH - 0.048 * S, 0.010 * S, 0.018 * S, 2, 2.3
        ), matMirror));
        mirrorGlass.position.set(0, mirrorCenterY, railZ + 0.036 * S);
        mirrorGroup.add(mirrorGlass);

        mountSurfaceDecal('mirror_touch_switch', mirrorGlass, touchDecalMat, [0.046 * S, 0.046 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -L.mirrorH * 0.36], parent: mirrorGroup
        });

        // Localized Mirror Backlight LED Strip (Top & Bottom Accent Bars)
        for (const sy of [-1, 1]) {
            const ledStrip = makeMesh(`mirror_led_strip_${sy > 0 ? 'top' : 'bot'}`, makeRoundedBox(
                L.mirrorW * 0.78, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.5
            ), matGlow, false);
            ledStrip.position.set(0, mirrorCenterY + sy * (L.mirrorH * 0.5 - 0.004 * S), railZ + 0.008 * S);
            mirrorGroup.add(ledStrip);
        }

        const mirrorShelf = markNamedPart(makeMesh('mirror_cosmetic_ledge', makeRoundedBox(
            L.mirrorW * 0.92, 0.024 * S, 0.095 * S, 0.008 * S, 2, smooth
        ), matWood));
        mirrorShelf.position.set(0, L.mirrorBaseY - 0.055 * S, railZ + 0.048 * S);
        mirrorGroup.add(mirrorShelf);

        const diffuserGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.026 * S, 0.024 * S], [0.014 * S, 0.068 * S], [0, 0.068 * S]
        ], 10);
        const diffuser = makeMesh('ledge_aroma_diffuser', diffuserGeo, matSoap);
        diffuser.position.set(-L.mirrorW * 0.28, L.mirrorBaseY - 0.044 * S, railZ + 0.052 * S);
        mirrorGroup.add(diffuser);
        diffuserGeo.dispose();

        makeStrutBetween('diffuser_reed_1', [-L.mirrorW * 0.28, L.mirrorBaseY + 0.016 * S, railZ + 0.052 * S], [-L.mirrorW * 0.28 - 0.022 * S, L.mirrorBaseY + 0.095 * S, railZ + 0.058 * S], 0.0025 * S, matWood, { parent: mirrorGroup });
        makeStrutBetween('diffuser_reed_2', [-L.mirrorW * 0.28, L.mirrorBaseY + 0.016 * S, railZ + 0.052 * S], [-L.mirrorW * 0.28 + 0.018 * S, L.mirrorBaseY + 0.092 * S, railZ + 0.046 * S], 0.0025 * S, matWood, { parent: mirrorGroup });
    }

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterH, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.shelfY + 0.012 * S, 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.cabW * 0.35, L.counterH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('pipe_port', animGroup, [0, cabCenterY + 0.02 * S, -L.cabD * 0.5], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(vanityGroup, { name: 'col_vanity_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (mirrorGroup) {
        addAutoCollider(mirrorGroup, { name: 'col_mirror_panel', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}