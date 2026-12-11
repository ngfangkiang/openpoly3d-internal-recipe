// Asset: modular_bunker_hatch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked reinforced bunker floor hatch module with recessed ladder shaft,
// hinged blast lid (lid_pivot), rotary locking handwheel (wheel_pivot), and optional safety rails.

export const meta = {
    id: 'modular_bunker_hatch',
    name: 'Modular Bunker Hatch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'ladder_access', 'rotary_lock_wheel'],
    sceneTags: ['bunker', 'hatch', 'modular', 'industrial', 'military', 'fortification', 'sci_fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bunker_olive', options: ['bunker_olive', 'concrete_grey', 'arctic_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coamingHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.46, step: 0.02 },
        hasSafetyRails: { type: 'boolean', group: 'structure', default: true },
        hasArmorRibs: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Armored Bunker Hatch',
            values: { colorway: 'bunker_olive', accentColor: '', coamingHeight: 0.34, hasSafetyRails: true, hasArmorRibs: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Flush Bare Hatch',
            values: { colorway: 'concrete_grey', accentColor: '', coamingHeight: 0.24, hasSafetyRails: false, hasArmorRibs: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'High Coaming Open',
            values: { colorway: 'arctic_steel', accentColor: '', coamingHeight: 0.46, hasSafetyRails: true, hasArmorRibs: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Alert Beacon Night',
            values: { colorway: 'bunker_olive', accentColor: '#FF9E2C', coamingHeight: 0.36, hasSafetyRails: true, hasArmorRibs: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ribbed Open Deck',
            values: { colorway: 'concrete_grey', accentColor: '#00E5FF', coamingHeight: 0.30, hasSafetyRails: false, hasArmorRibs: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_bunker_blast_wall', 'modular_bunker_vent_tower', 'industrial_hazard_crate', 'tactical_comms_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bunker_olive', 'concrete_grey', 'arctic_steel'], 'bunker_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coamingHeight = clamp(options.coamingHeight, 0.24, 0.46, 0.34);
    const hasSafetyRails = options.hasSafetyRails !== undefined ? Boolean(options.hasSafetyRails) : true;
    const hasArmorRibs = options.hasArmorRibs !== undefined ? Boolean(options.hasArmorRibs) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, coamingHeight, hasSafetyRails, hasArmorRibs, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        bunker_olive: {
            concrete: '#6E747C',
            armor: '#4D5C49',
            trim: '#353B42',
            steel: '#9AA6B2',
            brass: '#D4A24C',
            beacon: '#FF9E2C'
        },
        concrete_grey: {
            concrete: '#7A828E',
            armor: '#525964',
            trim: '#343A42',
            steel: '#B2BECB',
            brass: '#D8A84E',
            beacon: '#00E5FF'
        },
        arctic_steel: {
            concrete: '#9AA4B0',
            armor: '#B8C4D0',
            trim: '#3D4754',
            steel: '#CED8E2',
            brass: '#E0A646',
            beacon: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bunker_olive;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const slabH = 0.14;
    const coamingEmbed = 0.012;
    const coamingTopY = slabH - coamingEmbed + coamingHeight;
    const lidH = 0.088;
    const totalBaseH = coamingTopY + lidH + 0.16;

    const L = strictLayout({
        slabW: 2.0,
        slabD: 2.0,
        slabH,
        coamingW: 1.24,
        coamingD: 1.24,
        coamingH: coamingHeight,
        coamingEmbed,
        coamingTopY,
        recessDepth: Math.max(0.19, coamingHeight - 0.04),
        hatchW: 1.12,
        hatchD: 1.12,
        lidH,
        totalBaseH,
        rWheel: 0.21,
        rRail: 0.022,
        railH: 0.56,
        rGauge: 0.056,
        hasSafetyRails,
        hasArmorRibs
    });

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.totalBaseH],
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matArmor = makeMat('mat_bunker_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.54,
        metalness: 0.28,
        microKind: 'panel_lines',
        aoYRange: [0, L.totalBaseH],
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_bunker_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.62,
        metalness: 0.18,
        microKind: 'rubber',
        aoYRange: [0, L.totalBaseH]
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bunker_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matBeacon = makeMat('mat_bunker_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalHatchStencil = makeCanvasDecal('decal_hatch_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E5B84B';
        ctx.fillRect(10, 14, w - 20, 18);
        ctx.fillStyle = '#24282E';
        for (let x = -20; x < w + 20; x += 32) {
            ctx.beginPath();
            ctx.moveTo(x, 14);
            ctx.lineTo(x + 16, 14);
            ctx.lineTo(x + 6, 32);
            ctx.lineTo(x - 10, 32);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.68, w - 28);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.04, transparent: true });

    const decalHazardFront = makeCanvasDecal('decal_hazard_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E5B84B';
        ctx.fillRect(6, 10, w - 12, h - 20);
        ctx.fillStyle = '#23272D';
        for (let x = -40; x < w + 40; x += 42) {
            ctx.beginPath();
            ctx.moveTo(x, 10);
            ctx.lineTo(x + 21, 10);
            ctx.lineTo(x - 5, h - 10);
            ctx.lineTo(x - 26, h - 10);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#23272D';
        ctx.lineWidth = 6;
        ctx.strokeRect(6, 10, w - 12, h - 20);
    }, { width: 256, height: 64, roughness: 0.64, metalness: 0.04, transparent: true });

    const decalGaugeDial = makeCanvasDecal('decal_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#F2EFE6';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2D343D';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.strokeStyle = '#D94336';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, -Math.PI * 0.2, Math.PI * 0.2);
        ctx.stroke();
        ctx.strokeStyle = '#2D343D';
        ctx.lineWidth = 5;
        for (let i = 0; i < 9; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.64, cy + Math.sin(ang) * rad * 0.64);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.86, cy + Math.sin(ang) * rad * 0.86);
            ctx.stroke();
        }
        ctx.strokeStyle = '#D94336';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.56, cy - rad * 0.36);
        ctx.stroke();
        ctx.fillStyle = '#2D343D';
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.52, rad);
    }, { width: 128, height: 128, roughness: 0.16, metalness: 0.08, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bunker_olive;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_armor) matByName.mat_bunker_armor.color.set(p.armor);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_brass) matByName.mat_bunker_brass.color.set(p.brass);
        if (matByName.mat_bunker_beacon) {
            matByName.mat_bunker_beacon.color.set(b);
            setDayEmissive(matByName.mat_bunker_beacon, b, 0.35);
            setNightEmissive(matByName.mat_bunker_beacon, b, 1.65);
        }
    });

    // 1. Primary 2.000m x 2.000m grid-locked foundation slab (flat mating edges on X and Z)
    const deckSlab = markNamedPart(makeMesh(
        'deck_base_slab',
        makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matConcrete
    ));
    deckSlab.position.set(0, L.slabH * 0.5, 0);
    animGroup.add(deckSlab);

    // Non-overlapping steel walkway tread plates around the coaming perimeter
    const sideTreadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.018, 1.38, 0.006, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tread = makeMesh(`deck_tread_plate_${tag}`, sideTreadGeo, matTrim);
        tread.position.set(sgn * 0.80, L.slabH + 0.004, 0);
        animGroup.add(tread);
    }
    sideTreadGeo.dispose();

    const endTreadGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.24, 0.018, 0.22, 0.006, 1, 2.5));
    for (const [tag, zPos] of [['f', 0.81], ['b', -0.81]]) {
        const tread = makeMesh(`deck_tread_plate_${tag}`, endTreadGeo, matTrim);
        tread.position.set(0, L.slabH + 0.004, zPos);
        animGroup.add(tread);
    }
    endTreadGeo.dispose();

    // Heavy corner anchor tie-down bolts (inset strictly inside |x|,|z| <= 0.94m)
    const boltGeo = makeLatheProfile([
        [0, 0], [0.056, 0], [0.056, 0.016], [0.038, 0.022], [0.038, 0.044], [0, 0.044]
    ], 8);
    const cornerCoords = [[0.84, 0.84], [-0.84, 0.84], [0.84, -0.84], [-0.84, -0.84]];
    for (let i = 0; i < cornerCoords.length; i++) {
        const bolt = makeMesh(`deck_corner_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(cornerCoords[i][0], L.slabH - 0.008, cornerCoords[i][1]);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 2. Raised armored coaming curb with true recessed shaft well (recessDepth >= 0.19m)
    const coamingCurb = markNamedPart(makeMesh(
        'coaming_curb',
        makeRecessedPanel(L.coamingW, L.coamingH, L.coamingD, 0.16, L.recessDepth, 0.014, { upAxis: '+y' }),
        matArmor
    ));
    coamingCurb.position.set(0, L.slabH - L.coamingEmbed + L.coamingH * 0.5, 0);
    coamingCurb.userData.aoOccluder = false;
    animGroup.add(coamingCurb);

    // Rubber pressure gasket collar seated around the coaming rim (open center)
    const gasketRing = markNamedPart(makeMesh(
        'coaming_gasket_ring',
        makeRecessedPanel(L.coamingW - 0.06, 0.022, L.coamingD - 0.06, 0.075, 0.022, 0.004, { upAxis: '+y', omitBack: true }),
        matTrim
    ));
    gasketRing.position.set(0, L.coamingTopY + 0.005, 0);
    animGroup.add(gasketRing);

    // Front slam-latch housing on +Z coaming face
    const latchBracket = markNamedPart(makeMesh(
        'hatch_latch_bracket',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.12, 0.085, 0.012, 1, 2.5)),
        matBrass
    ));
    latchBracket.position.set(0, L.coamingTopY - 0.055, L.coamingD * 0.5 + 0.032);
    animGroup.add(latchBracket);

    // Front caution hazard stripe decal on coaming +Z face (below latch)
    mountSurfaceDecal('deck_hazard_decal_f', coamingCurb, decalHazardFront, [0.58, 0.095], {
        face: '+z',
        surfaceOffset: 0.005,
        offsetUV: [0, -0.055],
        parent: animGroup
    });

    // 3. Internal bunker ladder inside the recessed shaft
    const shaftFloorY = L.coamingTopY - L.recessDepth;
    const ladderZ = L.coamingD * 0.5 - 0.21;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `shaft_ladder_rail_${tag}`,
            [sgn * 0.17, shaftFloorY, ladderZ],
            [sgn * 0.17, L.coamingTopY - 0.025, ladderZ],
            0.016,
            matSteel,
            { embed: 0.012, radialSeg: 8, parent: animGroup }
        );
    }
    const rungStep = (L.coamingTopY - shaftFloorY - 0.05) / 3;
    for (let i = 0; i < 3; i++) {
        const ry = shaftFloorY + 0.04 + i * rungStep;
        makeStrutBetween(
            `shaft_ladder_rung_${i + 1}`,
            [-0.17, ry, ladderZ],
            [0.17, ry, ladderZ],
            0.013,
            matBrass,
            { embed: 0.010, radialSeg: 8, parent: animGroup }
        );
    }

    // 4. Forged rear hinge knuckles & axle pin bridging coaming rear rim to lid_pivot
    const hingeZ = -L.hatchD * 0.5;
    const hingeY = L.coamingTopY + 0.016;
    const knuckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.075, -0.055], [0.055, -0.055], [0.055, 0.042], [-0.025, 0.058], [-0.075, 0.020]
    ], 0.09, 0.008, { axis: 'x', cornerRadius: 0.008 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const knuckle = markNamedPart(makeMesh(`hinge_knuckle_${tag}`, knuckleGeo, matSteel));
        knuckle.position.set(sgn * 0.34, hingeY - 0.012, hingeZ - 0.032);
        animGroup.add(knuckle);
    }
    knuckleGeo.dispose();

    makeStrutBetween(
        'hinge_pin_bar',
        [-0.43, hingeY, hingeZ],
        [0.43, hingeY, hingeZ],
        0.022,
        matBrass,
        { embed: 0.010, radialSeg: 10, parent: animGroup }
    );

    // 5. Hinged armored hatch lid (lid_pivot at rear rim; opens upward via -X)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, hingeY, hingeZ], {
        role: 'hatch_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-105, 0] },
        defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

    const lidPlate = markNamedPart(makeMesh(
        'hatch_lid_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.lidH, L.hatchD, 0.026, { segments: 2, smoothness: 2.35 })),
        matArmor
    ));
    lidPlate.position.set(0, L.lidH * 0.5, L.hatchD * 0.5);
    lidOff.add(lidPlate);

    // Circular raised pressure boss on center of hatch lid
    const lidBezelGeo = makeLatheProfile([
        [0, 0], [0.35, 0], [0.35, 0.018], [0.31, 0.044], [0, 0.044]
    ], 24);
    const lidBezel = markNamedPart(makeMesh('hatch_lid_bezel', lidBezelGeo, matTrim));
    lidBezel.position.set(0, L.lidH - 0.006, L.hatchD * 0.5);
    lidOff.add(lidBezel);
    lidBezelGeo.dispose();

    // Top hatch stencil decal positioned forward of the center boss (+Z = -V on face '+y')
    mountSurfaceDecal('hatch_stencil_decal', lidPlate, decalHatchStencil, [0.42, 0.21], {
        face: '+y',
        surfaceOffset: 0.0045,
        offsetUV: [0, -0.37],
        parent: lidOff
    });

    // Optional structural blast ribs & perimeter dog clamps on the hatch lid
    if (L.hasArmorRibs) {
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.036, 0.22, 0.008, 1, 2.5));
        const ribAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
        for (let i = 0; i < ribAngles.length; i++) {
            const ang = ribAngles[i];
            const rib = makeMesh(`hatch_rib_${i + 1}`, ribGeo, matSteel);
            rib.position.set(
                Math.sin(ang) * 0.42,
                L.lidH + 0.010,
                L.hatchD * 0.5 + Math.cos(ang) * 0.42
            );
            rib.rotation.y = ang;
            lidOff.add(rib);
        }
        ribGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.056, 0.075, 0.008, 1, 2.5));
        const clampPts = [
            [-0.44, L.hatchD * 0.5 + 0.44],
            [0.44, L.hatchD * 0.5 + 0.44],
            [-0.44, L.hatchD * 0.5 - 0.44],
            [0.44, L.hatchD * 0.5 - 0.44]
        ];
        for (let i = 0; i < clampPts.length; i++) {
            const dog = makeMesh(`hatch_clamp_${i + 1}`, clampGeo, matBrass);
            dog.position.set(clampPts[i][0], L.lidH - 0.004, clampPts[i][1]);
            lidOff.add(dog);
        }
        clampGeo.dispose();
    }

    // 6. Rotary blast locking handwheel (wheel_pivot mounted on lidOff)
    const wheelY = L.lidH + 0.115;
    makeStrutBetween(
        'hatch_wheel_stem',
        [0, L.lidH + 0.025, L.hatchD * 0.5],
        [0, wheelY + 0.015, L.hatchD * 0.5],
        0.028,
        matSteel,
        { embed: 0.012, radialSeg: 10, parent: lidOff }
    );

    const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', lidOff, [0, wheelY, L.hatchD * 0.5], {
        role: 'valve_wheel',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.022], [0.058, -0.022], [0.064, 0.0], [0.048, 0.028], [0, 0.032]
    ], 14);
    const wheelHub = markNamedPart(makeMesh('hatch_wheel_hub', hubGeo, matBrass));
    wheelPivot.add(wheelHub);
    hubGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.024, 10, 24);
    rimGeo.rotateX(Math.PI * 0.5);
    const wheelRim = markNamedPart(makeMesh('hatch_wheel_rim', rimGeo, matSteel));
    wheelPivot.add(wheelRim);
    rimGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        makeStrutBetween(
            `hatch_wheel_spoke_${i + 1}`,
            [0, 0, 0],
            [Math.cos(ang) * L.rWheel, 0, Math.sin(ang) * L.rWheel],
            0.015,
            matSteel,
            { embed: 0.012, radialSeg: 8, parent: wheelPivot }
        );
    }

    // 7. Optional side safety rails & asymmetric alert beacon / pressure gauge mast
    // Positioned strictly at |x| = 0.80m (outside lid sweep width ±0.56m) with open rear bay
    if (L.hasSafetyRails) {
        const railX = 0.80;
        const railZFront = 0.62;
        const railZRear = -0.62;
        const railTopY = L.slabH + L.railH;
        const railMidY = L.slabH + L.railH * 0.52;

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `rail_post_f_${sideTag}`,
                [sgn * railX, L.slabH, railZFront],
                [sgn * railX, railTopY, railZFront],
                L.rRail,
                matBrass,
                { embed: 0.018, radialSeg: 10, parent: animGroup }
            );
            makeStrutBetween(
                `rail_post_b_${sideTag}`,
                [sgn * railX, L.slabH, railZRear],
                [sgn * railX, railTopY, railZRear],
                L.rRail,
                matBrass,
                { embed: 0.018, radialSeg: 10, parent: animGroup }
            );
            makeStrutBetween(
                `rail_top_${sideTag}`,
                [sgn * railX, railTopY - 0.016, railZRear],
                [sgn * railX, railTopY - 0.016, railZFront],
                L.rRail * 0.92,
                matBrass,
                { embed: 0.012, radialSeg: 10, parent: animGroup }
            );
            makeStrutBetween(
                `rail_mid_${sideTag}`,
                [sgn * railX, railMidY, railZRear],
                [sgn * railX, railMidY, railZFront],
                L.rRail * 0.78,
                matSteel,
                { embed: 0.012, radialSeg: 8, parent: animGroup }
            );
        }

        // Asymmetric hero focal accent: status beacon & pressure gauge mast on rear-left post
        const mastX = 0.80;
        const mastZ = railZRear;
        const mastTopY = railTopY + 0.28;
        makeStrutBetween(
            'beacon_mast',
            [mastX, railTopY - 0.02, mastZ],
            [mastX, mastTopY, mastZ],
            0.026,
            matTrim,
            { embed: 0.015, radialSeg: 10, parent: animGroup }
        );

        const housingGeo = makeLatheProfile([
            [0, 0], [0.068, 0], [0.068, 0.036], [0.056, 0.048], [0, 0.048]
        ], 14);
        const beaconHousing = markNamedPart(makeMesh('beacon_housing', housingGeo, matTrim));
        beaconHousing.position.set(mastX, mastTopY - 0.008, mastZ);
        animGroup.add(beaconHousing);
        housingGeo.dispose();

        const lensGeo = makeLatheProfile([
            [0, 0], [0.050, 0], [0.050, 0.058], [0.036, 0.082], [0, 0.090]
        ], 16);
        const beaconLens = markNamedPart(makeMesh('beacon_lens', lensGeo, matBeacon, false));
        beaconLens.position.set(mastX, mastTopY + 0.034, mastZ);
        animGroup.add(beaconLens);
        lensGeo.dispose();

        // Circular pressure gauge mounted on front of beacon mast
        const gaugeGeo = makeLatheProfile([
            [0, -0.022], [L.rGauge, -0.022], [L.rGauge, 0.022], [0, 0.022]
        ], 16);
        gaugeGeo.rotateX(Math.PI * 0.5);
        const gaugeBody = markNamedPart(makeMesh('gauge_body', gaugeGeo, matBrass));
        gaugeBody.position.set(mastX, railTopY + 0.12, mastZ + 0.036);
        animGroup.add(gaugeBody);
        gaugeGeo.dispose();

        mountSurfaceDecal('gauge_dial_decal', gaugeBody, decalGaugeDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.004,
            parent: animGroup
        });
    }

    // 8. Standard modular_2m_kit + hinge_mechanism sockets & analytical colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, shaftFloorY + 0.02, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', lidOff, [0, L.lidH + 0.145, L.hatchD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(deckSlab, { name: 'col_deck_slab', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(coamingCurb, { name: 'col_coaming_curb', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(lidPlate, { name: 'col_hatch_lid', type: 'box', parentNode: lidOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}