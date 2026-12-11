// Asset: modular_concrete_floor_slab | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Seamless 2.000m x 2.000m precast modular concrete floor slab (top-center y=0, locked grid)
// Features 4-quadrant poured deck, expansion joints, corner tie-down plates, interchangeable center hub & recessed LED guides

export const meta = {
    id: 'modular_concrete_floor_slab',
    name: 'Modular Concrete Floor Slab',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_floor', 'tiling_slab'],
    sceneTags: ['modular', 'concrete', 'floor', 'slab', 'industrial', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'raw_precast', options: ['raw_precast', 'weathered_industrial', 'cleanroom_epoxy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.36, step: 0.06 },
        centerFeature: { type: 'select', group: 'structure', default: 'drain_grate', options: ['drain_grate', 'access_hatch', 'survey_hub'] },
        hasSafetyBorder: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Precast Drain Slab', values: { colorway: 'raw_precast', accentColor: '', slabThickness: 0.24, centerFeature: 'drain_grate', hasSafetyBorder: true, nightMode: false } },
        compact_min: { label: 'Slim Bare Survey Slab', values: { colorway: 'raw_precast', accentColor: '', slabThickness: 0.18, centerFeature: 'survey_hub', hasSafetyBorder: false, nightMode: false } },
        grand_max: { label: 'Heavy Utility Hatch Slab', values: { colorway: 'weathered_industrial', accentColor: '', slabThickness: 0.36, centerFeature: 'access_hatch', hasSafetyBorder: true, nightMode: false } },
        night_or_state: { label: 'Night Cleanroom Vault', values: { colorway: 'cleanroom_epoxy', accentColor: '#00E5FF', slabThickness: 0.24, centerFeature: 'access_hatch', hasSafetyBorder: true, nightMode: true } },
        alt_silhouette: { label: 'Weathered Unmarked Drain', values: { colorway: 'weathered_industrial', accentColor: '#FF9E2C', slabThickness: 0.30, centerFeature: 'drain_grate', hasSafetyBorder: false, nightMode: false } }
    },
    relatedAssets: ['modular_concrete_wall_panel', 'modular_steel_catwalk_grate', 'modular_industrial_column', 'modular_concrete_ramp_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['raw_precast', 'weathered_industrial', 'cleanroom_epoxy'], 'raw_precast');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.18, 0.36, 0.24);
    const centerFeature = pick(options.centerFeature, ['drain_grate', 'access_hatch', 'survey_hub'], 'drain_grate');
    const hasSafetyBorder = options.hasSafetyBorder !== undefined ? Boolean(options.hasSafetyBorder) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, centerFeature, hasSafetyBorder, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        raw_precast: { concrete: '#8A919A', subConcrete: '#656C75', joint: '#3B4048', steel: '#9AA6B4', iron: '#434A54', brass: '#D4A24C', safety: '#E6A82E', led: '#FF9E2C' },
        weathered_industrial: { concrete: '#787E84', subConcrete: '#545A62', joint: '#2F343B', steel: '#7D8894', iron: '#383E46', brass: '#C49240', safety: '#D98A2B', led: '#FF9E2C' },
        cleanroom_epoxy: { concrete: '#B8C2CC', subConcrete: '#7E8994', joint: '#49535E', steel: '#B8C4D0', iron: '#4A5460', brass: '#C8B078', safety: '#2F6FD6', led: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.raw_precast;
    const ledHex = resolveHex(accentColor, pal.led);
    const safetyHex = resolveHex(accentColor, pal.safety);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabH: slabThickness,
        deckThick: 0.028,
        upperBaseH: Math.min(0.064, slabThickness * 0.42),
        haunchInset: 0.032,
        jointGap: 0.016,
        quadSize: 0.984,
        quadOffset: 0.500,
        cornerPos: 0.84,
        cornerPlateW: 0.18,
        rBolt: 0.014,
        rHub: 0.095,
        rLed: 0.032,
        sumpSize: 0.56,
        hatchSize: 0.66,
        smooth: Math.max(2.3, roleProfile.smoothness || 2.5)
    });

    const matConcrete = makeMat('mat_slab_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [-L.slabH, 0]
    });
    const matSubConcrete = makeMat('mat_slab_sub_concrete', 'stone_mineral', {
        color: pal.subConcrete, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [-L.slabH, 0]
    });
    const matJoint = makeMat('mat_slab_joint_seal', 'secondary_trim', {
        color: pal.joint, roughness: 0.74, metalness: 0.04,
        microTexture: true, microKind: 'rubber', aoYRange: [-L.slabH, 0]
    });
    const matSteel = makeMat('mat_slab_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matIron = makeMat('mat_slab_dark_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_slab_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matSafety = makeMat('mat_slab_safety_trim', 'secondary_trim', {
        color: safetyHex, roughness: 0.46, metalness: 0.08
    });
    const matLed = makeMat('mat_slab_guide_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.06,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_slab_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(34, 38, 44, 0.78)';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = 'rgba(230, 168, 46, 0.88)';
        ctx.fillRect(16, 16, 26, h - 32);
        ctx.fillStyle = 'rgba(34, 38, 44, 0.86)';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SLAB-2M', 56, h * 0.38, w - 76);
        ctx.font = 'bold 24px monospace';
        ctx.fillText('MAX LOAD 12T', 56, h * 0.72, w - 76);
    }, { width: 384, height: 144, roughness: 0.78, metalness: 0.02, transparent: true });

    const matHazardDecal = makeCanvasDecal('mat_slab_hazard_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E6A82E';
        const stripeW = 36;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + stripeW, h);
            ctx.lineTo(sx + stripeW + h * 0.75, 0);
            ctx.lineTo(sx + h * 0.75, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#1E2228';
        ctx.lineWidth = 5;
        ctx.strokeRect(3, 3, w - 6, h - 6);
    }, { width: 512, height: 64, roughness: 0.56, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.raw_precast;
        const lHex = rHex(applied.accentColor, p.led);
        const sHex = rHex(applied.accentColor, p.safety);
        if (matByName.mat_slab_concrete) matByName.mat_slab_concrete.color.set(p.concrete);
        if (matByName.mat_slab_sub_concrete) matByName.mat_slab_sub_concrete.color.set(p.subConcrete);
        if (matByName.mat_slab_joint_seal) matByName.mat_slab_joint_seal.color.set(p.joint);
        if (matByName.mat_slab_steel) matByName.mat_slab_steel.color.set(p.steel);
        if (matByName.mat_slab_dark_iron) matByName.mat_slab_dark_iron.color.set(p.iron);
        if (matByName.mat_slab_brass) matByName.mat_slab_brass.color.set(p.brass);
        if (matByName.mat_slab_safety_trim) matByName.mat_slab_safety_trim.color.set(sHex);
        if (matByName.mat_slab_guide_led) {
            matByName.mat_slab_guide_led.color.set(lHex);
            setDayEmissive(matByName.mat_slab_guide_led, lHex, 0.28);
            setNightEmissive(matByName.mat_slab_guide_led, lHex, 1.55);
        }
    });

    // Primary: Full 2.000m x 2.000m flush-mating precast upper structural collar
    const upperBaseTopY = -L.deckThick + 0.004;
    const upperBaseGeo = makeRoundedBox(L.tileW, L.upperBaseH, L.tileD, 0.008, {
        segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z']
    });
    const upperBase = markNamedPart(makeMesh('slab_upper_base', upperBaseGeo, matSubConcrete));
    upperBase.position.set(0, upperBaseTopY - L.upperBaseH * 0.5, 0);
    animGroup.add(upperBase);
    upperBaseGeo.dispose();

    // Primary: Inset lower precast haunch (creates crisp architectural shadow reveal below mating collar)
    const haunchH = Math.max(0.06, L.slabH - L.deckThick - L.upperBaseH + 0.012);
    const haunchW = L.tileW - L.haunchInset * 2;
    const haunchGeo = bakeConvexEdgeHighlight(makeRoundedBox(haunchW, haunchH, haunchW, 0.014, 1, L.smooth));
    const haunch = markNamedPart(makeMesh('slab_lower_haunch', haunchGeo, matSubConcrete));
    haunch.position.set(0, -L.slabH + haunchH * 0.5, 0);
    animGroup.add(haunch);
    haunchGeo.dispose();

    // Primary: 4 poured concrete quadrant deck slabs flush at y = 0.000
    const quadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.quadSize, L.deckThick, L.quadSize, 0.007, 2, L.smooth));
    const quadMeshes = [];
    const quadCoords = [
        [L.quadOffset, L.quadOffset, 'ne'],
        [-L.quadOffset, L.quadOffset, 'nw'],
        [L.quadOffset, -L.quadOffset, 'se'],
        [-L.quadOffset, -L.quadOffset, 'sw']
    ];
    for (let i = 0; i < quadCoords.length; i++) {
        const [qx, qz, qTag] = quadCoords[i];
        const qMesh = markNamedPart(makeMesh(`slab_quadrant_${qTag}`, quadGeo, matConcrete));
        qMesh.position.set(qx, -L.deckThick * 0.5, qz);
        animGroup.add(qMesh);
        quadMeshes.push(qMesh);
    }
    quadGeo.dispose();

    // Secondary: Non-overlapping elastomer expansion joint seals (recessed 6mm below y = 0)
    const jointY = -0.011;
    const jointXMesh = makeMesh('expansion_joint_x', makeRoundedBox(1.984, 0.010, L.jointGap * 0.85, 0.003, 1, 2.4), matJoint);
    jointXMesh.position.set(0, jointY, 0);
    animGroup.add(jointXMesh);

    const halfJointLen = 0.984;
    const jointZGeo = makeRoundedBox(L.jointGap * 0.85, 0.010, halfJointLen, 0.003, 1, 2.4);
    for (const [tag, zSign] of [['p', 1], ['n', -1]]) {
        const jz = makeMesh(`expansion_joint_z_${tag}`, jointZGeo, matJoint);
        jz.position.set(0, jointY, zSign * (halfJointLen * 0.5 + 0.009));
        animGroup.add(jz);
    }
    jointZGeo.dispose();

    // Secondary: 4 corner steel tie-down anchor plates + chunky hex anchor bolts
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cornerPlateW, 0.012, L.cornerPlateW, 0.004, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012, 6);
    const cornerSigns = [[1, 1, 'ne'], [-1, 1, 'nw'], [1, -1, 'se'], [-1, -1, 'sw']];
    for (let i = 0; i < cornerSigns.length; i++) {
        const [sx, sz, cTag] = cornerSigns[i];
        const cx = sx * L.cornerPos;
        const cz = sz * L.cornerPos;
        const plate = markNamedPart(makeMesh(`corner_plate_${cTag}`, plateGeo, matSteel));
        plate.position.set(cx, -0.004, cz);
        animGroup.add(plate);

        for (let b = 0; b < 2; b++) {
            const bOffX = b === 0 ? -0.052 * sx : 0.052 * sx;
            const bOffZ = b === 0 ? 0.052 * sz : -0.052 * sz;
            const bolt = makeMesh(`corner_bolt_${cTag}_${b + 1}`, boltGeo, matIron);
            bolt.position.set(cx + bOffX, 0.002, cz + bOffZ);
            bolt.rotation.y = (rand() - 0.5) * 0.5;
            animGroup.add(bolt);
        }
    }
    plateGeo.dispose();
    boltGeo.dispose();

    // Secondary: 4 precast steel lifting-pocket edge channels on lower haunch faces (strictly inside |x|,|z| <= 0.992m)
    const pocketY = -L.slabH + haunchH * 0.52;
    const pocketDepth = 0.022;
    const pocketSideGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.32, Math.min(0.052, haunchH * 0.65), pocketDepth, 0.006, 1, 2.5));
    const pocketSideGeoX = bakeConvexEdgeHighlight(makeRoundedBox(pocketDepth, Math.min(0.052, haunchH * 0.65), 0.32, 0.006, 1, 2.5));
    const haunchHalf = haunchW * 0.5;

    const pocketFront = markNamedPart(makeMesh('side_lifting_pocket_front', pocketSideGeoZ, matIron));
    pocketFront.position.set(0, pocketY, haunchHalf + pocketDepth * 0.35);
    const pocketBack = markNamedPart(makeMesh('side_lifting_pocket_back', pocketSideGeoZ, matIron));
    pocketBack.position.set(0, pocketY, -(haunchHalf + pocketDepth * 0.35));
    const pocketLeft = markNamedPart(makeMesh('side_lifting_pocket_left', pocketSideGeoX, matIron));
    pocketLeft.position.set(haunchHalf + pocketDepth * 0.35, pocketY, 0);
    const pocketRight = markNamedPart(makeMesh('side_lifting_pocket_right', pocketSideGeoX, matIron));
    pocketRight.position.set(-(haunchHalf + pocketDepth * 0.35), pocketY, 0);
    animGroup.add(pocketFront, pocketBack, pocketLeft, pocketRight);
    pocketSideGeoZ.dispose();
    pocketSideGeoX.dispose();

    // Secondary: 4 recessed flush pathway guide LED pucks (localized night accent <= 4% area)
    const ledBezelGeo = makeLatheProfile([[0, -0.010], [L.rLed + 0.014, -0.010], [L.rLed + 0.014, 0.002], [L.rLed + 0.008, 0.003], [0, 0.003]], 12);
    const ledLensGeo = makeLatheProfile([[0, -0.004], [L.rLed, -0.004], [L.rLed, 0.004], [L.rLed * 0.72, 0.006], [0, 0.006]], 12);
    const ledPositions = [
        [0.54, 0.84, 'ne'], [-0.54, 0.84, 'nw'],
        [0.54, -0.84, 'se'], [-0.54, -0.84, 'sw']
    ];
    for (let i = 0; i < ledPositions.length; i++) {
        const [lx, lz, lTag] = ledPositions[i];
        const bezel = makeMesh(`guide_bezel_${lTag}`, ledBezelGeo, matIron);
        bezel.position.set(lx, 0, lz);
        const lens = makeMesh(`guide_led_${lTag}`, ledLensGeo, matLed, false);
        lens.position.set(lx, 0, lz);
        animGroup.add(bezel, lens);
    }
    ledBezelGeo.dispose();
    ledLensGeo.dispose();

    // Structure Knob 1: Interchangeable center feature (drain_grate | access_hatch | survey_hub)
    if (centerFeature === 'drain_grate') {
        const sumpFrame = markNamedPart(makeMesh('drain_sump_frame', makeRecessedPanel(L.sumpSize, 0.082, L.sumpSize, 0.044, 0.058, 0.006, { upAxis: '+y' }), matIron));
        sumpFrame.position.set(0, -0.039, 0);
        animGroup.add(sumpFrame);

        const barCount = 5;
        const barSpan = L.sumpSize - 0.096;
        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barSpan, 0.016, 0.034, 0.004, 1, 2.6));
        for (let i = 0; i < barCount; i++) {
            const bz = -0.176 + i * 0.088;
            const bar = makeMesh(`drain_grate_bar_${i + 1}`, barGeo, matSteel);
            bar.position.set(0, -0.008, bz);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const crossTieGeo = makeRoundedBox(0.024, 0.012, barSpan - 0.02, 0.003, 1, 2.4);
        for (const [tag, cx] of [['l', 0.14], ['r', -0.14]]) {
            const tie = makeMesh(`drain_cross_tie_${tag}`, crossTieGeo, matIron);
            tie.position.set(cx, -0.018, 0);
            animGroup.add(tie);
        }
        crossTieGeo.dispose();
    } else if (centerFeature === 'access_hatch') {
        const vaultFrame = markNamedPart(makeMesh('hatch_vault_frame', makeRecessedPanel(L.hatchSize, 0.086, L.hatchSize, 0.048, 0.060, 0.006, { upAxis: '+y' }), matIron));
        vaultFrame.position.set(0, -0.041, 0);
        animGroup.add(vaultFrame);

        const lidW = L.hatchSize - 0.104;
        const lidMesh = markNamedPart(makeMesh('hatch_steel_lid', bakeConvexEdgeHighlight(makeRoundedBox(lidW, 0.024, lidW, 0.006, 2, 2.6)), matSteel));
        lidMesh.position.set(0, -0.010, 0);
        animGroup.add(lidMesh);

        const ribGeo = makeRoundedBox(lidW * 0.78, 0.006, 0.022, 0.002, 1, 2.4);
        for (const [idx, rz] of [[1, -0.14], [2, 0.0], [3, 0.14]]) {
            const rib = makeMesh(`hatch_tread_rib_${idx}`, ribGeo, matIron);
            rib.position.set(0, 0.002, rz);
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const hingeGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.072, 8);
        hingeGeo.rotateZ(Math.PI * 0.5);
        for (const [tag, hx] of [['l', 0.16], ['r', -0.16]]) {
            const knuckle = makeMesh(`hatch_hinge_${tag}`, hingeGeo, matIron);
            knuckle.position.set(hx, 0.002, -lidW * 0.5 + 0.012);
            animGroup.add(knuckle);
        }
        hingeGeo.dispose();

        const handleBar = makeMesh('hatch_pull_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.010, 0.026, 0.003, 1, 2.5)), matBrass);
        handleBar.position.set(0, 0.003, lidW * 0.5 - 0.068);
        animGroup.add(handleBar);
    } else {
        const hubRingGeo = makeLatheProfile([[0, -0.012], [L.rHub + 0.036, -0.012], [L.rHub + 0.036, 0.002], [L.rHub + 0.024, 0.004], [0, 0.004]], 16);
        const hubRing = markNamedPart(makeMesh('survey_hub_collar', hubRingGeo, matIron));
        const hubDiscGeo = makeLatheProfile([[0, -0.006], [L.rHub, -0.006], [L.rHub, 0.005], [L.rHub * 0.85, 0.007], [0, 0.007]], 16);
        const hubDisc = markNamedPart(makeMesh('survey_hub_medallion', hubDiscGeo, matBrass));
        animGroup.add(hubRing, hubDisc);
        hubRingGeo.dispose();
        hubDiscGeo.dispose();

        const rivetGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.010, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const rivet = makeMesh(`survey_hub_rivet_${i + 1}`, rivetGeo, matSteel);
            rivet.position.set(Math.cos(ang) * (L.rHub + 0.018), 0.002, Math.sin(ang) * (L.rHub + 0.018));
            animGroup.add(rivet);
        }
        rivetGeo.dispose();
    }

    // Structure Knob 2: Industrial safety border curb strips, cable clamps & hazard decal
    if (hasSafetyBorder) {
        const trimLen = 0.82;
        const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(trimLen, 0.010, 0.064, 0.003, 1, 2.6));
        const frontTrim = markNamedPart(makeMesh('safety_border_front', trimGeo, matSafety));
        frontTrim.position.set(0, -0.003, 0.92);
        const backTrim = markNamedPart(makeMesh('safety_border_back', trimGeo, matIron));
        backTrim.position.set(0, -0.003, -0.92);
        animGroup.add(frontTrim, backTrim);
        trimGeo.dispose();

        const clampGeo = makeRoundedBox(0.044, 0.014, 0.076, 0.003, 1, 2.4);
        const clampCoords = [[-0.36, 0.92, 'fl'], [0.36, 0.92, 'fr'], [-0.36, -0.92, 'bl'], [0.36, -0.92, 'br']];
        for (let i = 0; i < clampCoords.length; i++) {
            const [cx, cz, cTag] = clampCoords[i];
            const clampMesh = makeMesh(`safety_clamp_${cTag}`, clampGeo, matSteel);
            clampMesh.position.set(cx, -0.002, cz);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        mountSurfaceDecal('decal_front_hazard', frontTrim, matHazardDecal, [trimLen * 0.88, 0.052], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const rearIdPlate = makeMesh('rear_serial_plate', makeRoundedBox(0.24, 0.008, 0.08, 0.003, 1, 2.5), matSteel);
        rearIdPlate.position.set(-0.56, -0.002, -0.56);
        animGroup.add(rearIdPlate);
    }

    // Tertiary: Asymmetric troweled concrete mortar patch (back-3/4 anti-tiling break) & stenciled load decal
    const patchMesh = makeMesh('slab_mortar_patch', makeRoundedBox(0.28, 0.006, 0.22, 0.003, 1, 2.4), matSubConcrete);
    patchMesh.position.set(0.56, -0.002, -0.52);
    patchMesh.rotation.y = 0.04;
    animGroup.add(patchMesh);

    mountSurfaceDecal('decal_slab_stencil', quadMeshes[0], matStencilDecal, [0.36, 0.135], {
        face: '+y', offsetUV: [0.05, -0.06], surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Standard 2m modular snap sockets + center tile socket
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall', 'modular_floor'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_floor_slab', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}