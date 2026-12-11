// Asset: modular_vault_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Armored Vault Bulkhead Wall with Articulated Hatch, Locking Wheel & Recessed Utility Bay
// Rig: hinge_mechanism (door_l_pivot) | Align: locked | 4-View Industrial & Night Polish

export const meta = {
    id: 'modular_vault_wall',
    name: 'Modular Vault Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'tiling_wall', 'vault_bulkhead'],
    sceneTags: ['vault', 'wall', 'modular', 'bunker', 'bulkhead', 'armored', 'industrial', 'sci-fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bunker_steel', options: ['bunker_steel', 'hazard_ochre', 'cobalt_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasConduitLamp: { type: 'boolean', group: 'structure', default: true },
        hasArmorButtress: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Armored Vault Bulkhead', values: { colorway: 'bunker_steel', accentColor: '', wallHeight: 3.0, hasConduitLamp: true, hasArmorButtress: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Vault Wall', values: { colorway: 'bunker_steel', accentColor: '', wallHeight: 2.6, hasConduitLamp: false, hasArmorButtress: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Hazard Vault', values: { colorway: 'hazard_ochre', accentColor: '', wallHeight: 3.4, hasConduitLamp: true, hasArmorButtress: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Lockdown Night Watch', values: { colorway: 'cobalt_vault', accentColor: '#00E5FF', wallHeight: 3.0, hasConduitLamp: true, hasArmorButtress: false, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Reinforced Sector Wall', values: { colorway: 'hazard_ochre', accentColor: '#FF9E2C', wallHeight: 3.2, hasConduitLamp: false, hasArmorButtress: true, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['modular_vault_blast_door', 'modular_vault_corner_pillar', 'modular_vault_floor_grate', 'security_keypad_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bunker_steel', 'hazard_ochre', 'cobalt_vault'], 'bunker_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasConduitLamp = options.hasConduitLamp !== undefined ? Boolean(options.hasConduitLamp) : true;
    const hasArmorButtress = options.hasArmorButtress !== undefined ? Boolean(options.hasArmorButtress) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasConduitLamp, hasArmorButtress, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        bunker_steel: { concrete: '#6A727D', plate: '#4C5663', iron: '#2F3640', brass: '#D4A24C', led: '#00E5FF', hazard: '#E5A93B' },
        hazard_ochre: { concrete: '#706C64', plate: '#C78A32', iron: '#333840', brass: '#D8B25C', led: '#FF9E2C', hazard: '#2B3038' },
        cobalt_vault: { concrete: '#5E6878', plate: '#2F5278', iron: '#272E3A', brass: '#C8A85A', led: '#00E5FF', hazard: '#E0A838' }
    };
    const pal = PALETTES[colorway] || PALETTES.bunker_steel;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.24,
        bayW: 0.96,
        bayBotY: 0.72,
        bayH: 1.24,
        bayTopY: 1.96,
        sidePierW: 0.52,
        hatchThick: 0.068,
        rWheel: 0.145,
        rPipe: 0.026,
        rLug: 0.048,
        rBolt: 0.016,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.5)
    });

    const matConcrete = makeMat('mat_vault_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matPlate = makeMat('mat_vault_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.52,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_vault_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_vault_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_vault_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matEmissive = makeMat('mat_vault_led', 'emissive_core', {
        color: ledHex, roughness: 0.12, metalness: 0.05,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalHeaderMat = makeCanvasDecal('mat_decal_vault_header', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        for (let i = -h; i < w + h; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 20, 0);
            ctx.lineTo(i - 12, h);
            ctx.lineTo(i - 32, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#20262E';
        ctx.fillRect(w * 0.14, h * 0.16, w * 0.72, h * 0.68);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 5;
        ctx.strokeRect(w * 0.14, h * 0.16, w * 0.72, h * 0.68);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VAULT SEC-04', w * 0.5, h * 0.52, w * 0.64);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.18 });

    const decalHatchMat = makeCanvasDecal('mat_decal_vault_hatch', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E242C';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(22, 22, w - 44, 24);
        ctx.fillStyle = '#F0F4F8';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOCK CLASS IV', w * 0.5, h * 0.64, w - 56);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.22 });

    const decalRearMat = makeCanvasDecal('mat_decal_vault_rear', (ctx, w, h) => {
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9AA6B2';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#DDE4EC';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('REAR ACCESS', w * 0.5, h * 0.38, w - 40);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('2.0M BULKHEAD', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bunker_steel;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_vault_concrete) matByName.mat_vault_concrete.color.set(p.concrete);
        if (matByName.mat_vault_plate) matByName.mat_vault_plate.color.set(p.plate);
        if (matByName.mat_vault_iron) matByName.mat_vault_iron.color.set(p.iron);
        if (matByName.mat_vault_brass) matByName.mat_vault_brass.color.set(p.brass);
        if (matByName.mat_vault_led) {
            matByName.mat_vault_led.color.set(lHex);
            setDayEmissive(matByName.mat_vault_led, lHex, 0.35);
            setNightEmissive(matByName.mat_vault_led, lHex, 1.55);
        }
    });

    // 1. Primary 2.000m Grid-Locked Structural Tiers (flatAxes: ['x'] for zero-seam tiling)
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    for (const [tag, zSgn] of [['f', 1], ['b', -1]]) {
        const kick = makeMesh(
            `wall_dado_kickplate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.18, 0.036, 0.008, 1, L.smooth)),
            matIron
        );
        kick.position.set(0, 0.12, zSgn * (L.wallD * 0.5 + 0.014));
        animGroup.add(kick);
    }

    const midH = L.wallH - L.corniceH - L.dadoH;
    const pierGeo = makeRoundedBox(L.sidePierW, midH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const pierPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.08, midH - 0.14, 0.028, 0.010, 1, L.smooth));
    const sidePiers = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(px, L.dadoH + midH * 0.5, 0);
        animGroup.add(pier);
        sidePiers.push(pier);

        const armorPlate = makeMesh(`wall_pier_plate_${tag}`, pierPlateGeo, matPlate);
        armorPlate.position.set(px, L.dadoH + midH * 0.5, L.wallD * 0.5 + 0.010);
        animGroup.add(armorPlate);
    }
    pierGeo.dispose();
    pierPlateGeo.dispose();

    const sillH = L.bayBotY - L.dadoH;
    const sillMesh = markNamedPart(makeMesh(
        'wall_sill_center',
        makeRoundedBox(L.bayW, sillH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    sillMesh.position.set(0, L.dadoH + sillH * 0.5, 0);
    animGroup.add(sillMesh);

    const headerH = L.wallH - L.corniceH - L.bayTopY;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header_center',
        makeRoundedBox(L.bayW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlate
    ));
    headerMesh.position.set(0, L.bayTopY + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const corniceCore = markNamedPart(makeMesh(
        'wall_cornice_core',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matConcrete
    ));
    corniceCore.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceCore);

    const corniceLip = markNamedPart(makeMesh(
        'wall_cornice_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.095, L.wallD + 0.072, 0.012, 1, L.smooth)),
        matIron
    ));
    corniceLip.position.set(0, L.wallH - 0.068, 0);
    animGroup.add(corniceLip);

    // Top crane lifting lugs for top_down polish (strictly inset within |x| <= 0.72)
    const lugPadGeo = makeRoundedBox(0.14, 0.026, 0.14, 0.006, 1, L.smooth);
    const lugRingGeo = new THREE.TorusGeometry(L.rLug, 0.014, 8, 16);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lugPad = makeMesh(`top_lug_pad_${tag}`, lugPadGeo, matIron);
        lugPad.position.set(sgn * 0.64, L.wallH + 0.004, 0);
        const lugRing = makeMesh(`top_lug_ring_${tag}`, lugRingGeo, matBrass);
        lugRing.position.set(sgn * 0.64, L.wallH + 0.038, 0);
        animGroup.add(lugPad, lugRing);
    }
    lugPadGeo.dispose();
    lugRingGeo.dispose();

    // 2. Recessed Armored Vault Bay (hollow opening -> zero BLIND_SEALED_DOOR)
    const bayHousing = markNamedPart(makeMesh(
        'vault_bay_housing',
        makeRecessedPanel(L.bayW - 0.016, L.bayH - 0.016, L.wallD - 0.024, 0.052, 0.22, 0.010),
        matIron
    ));
    bayHousing.position.set(0, L.bayBotY + L.bayH * 0.5, 0);
    bayHousing.userData.aoOccluder = false;
    animGroup.add(bayHousing);

    const bayBezel = markNamedPart(makeMesh(
        'vault_bay_bezel',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW + 0.08, L.bayH + 0.08, 0.048, 0.065, 0.042, 0.012, { omitBack: true })),
        matIron
    ));
    bayBezel.position.set(0, L.bayBotY + L.bayH * 0.5, L.wallD * 0.5 + 0.012);
    bayBezel.userData.aoOccluder = false;
    animGroup.add(bayBezel);

    // Interior recessed utility bank (visible when openAmount > 0)
    const bayCenterY = L.bayBotY + L.bayH * 0.5;
    const innerBackZ = -0.025;
    const relayBank = makeMesh('vault_interior_relay', makeRoundedBox(0.54, 0.42, 0.065, 0.010, 1, L.smooth), matPlate);
    relayBank.position.set(0, bayCenterY + 0.14, innerBackZ + 0.02);
    animGroup.add(relayBank);

    const busbarGeo = makeRoundedBox(0.055, 0.88, 0.045, 0.008, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const busbar = makeMesh(`vault_interior_busbar_${tag}`, busbarGeo, matBrass);
        busbar.position.set(sgn * 0.34, bayCenterY, innerBackZ + 0.015);
        animGroup.add(busbar);
    }
    busbarGeo.dispose();

    const innerLed = makeMesh('vault_interior_status_led', makeRoundedBox(0.32, 0.048, 0.032, 0.008, 1, 2.4), matEmissive, false);
    innerLed.position.set(0, bayCenterY - 0.24, innerBackZ + 0.032);
    animGroup.add(innerLed);

    // 3. Articulated Vault Hatch (door_l_pivot -> door_open_offset)
    const doorPivot = markNamedPart(mountPivotAtLocal(
        'door_l_pivot',
        animGroup,
        [-L.bayW * 0.5 + 0.036, bayCenterY, L.wallD * 0.5 + 0.036],
        {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-105, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafW = L.bayW - 0.072;
    const leafH = L.bayH - 0.072;
    const hatchLeaf = markNamedPart(makeMesh(
        'vault_hatch_leaf',
        bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, L.hatchThick, 0.014, 2, L.smooth)),
        matPlate
    ));
    hatchLeaf.position.set(leafW * 0.5, 0, 0);
    doorOff.add(hatchLeaf);

    const hatchFrame = makeMesh(
        'vault_hatch_frame',
        makeRecessedPanel(leafW - 0.08, leafH - 0.08, 0.026, 0.048, 0.018, 0.008, { omitBack: true }),
        matIron
    );
    hatchFrame.position.set(leafW * 0.5, 0, L.hatchThick * 0.5 + 0.006);
    doorOff.add(hatchFrame);

    // Heavy 4-spoke vault locking handwheel
    const wheelCenterX = leafW * 0.54;
    const wheelCenterY = -0.06;
    const wheelZ = L.hatchThick * 0.5 + 0.068;
    const wheelHub = markNamedPart(makeMesh(
        'vault_wheel_hub',
        new THREE.CylinderGeometry(0.044, 0.052, 0.078, 12),
        matIron
    ));
    wheelHub.rotation.x = Math.PI * 0.5;
    wheelHub.position.set(wheelCenterX, wheelCenterY, L.hatchThick * 0.5 + 0.032);
    doorOff.add(wheelHub);

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.020, 10, 22);
    const wheelRim = markNamedPart(makeMesh('vault_wheel_rim', wheelRimGeo, matBrass));
    wheelRim.position.set(wheelCenterX, wheelCenterY, wheelZ);
    doorOff.add(wheelRim);
    wheelRimGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const pA = [wheelCenterX, wheelCenterY, wheelZ];
        const pB = [wheelCenterX + Math.cos(ang) * L.rWheel, wheelCenterY + Math.sin(ang) * L.rWheel, wheelZ];
        makeStrutBetween(`vault_wheel_spoke_${i + 1}`, pA, pB, 0.013, matBrass, { embed: 0.012, radialSeg: 8, parent: doorOff });
    }

    // Dual hinge barrels (left edge) & locking slide-bolts (right edge)
    const hingeGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.14, 10);
    for (const [tag, hy] of [['top', leafH * 0.32], ['bot', -leafH * 0.32]]) {
        const hBar = makeMesh(`vault_hinge_${tag}`, hingeGeo, matIron);
        hBar.position.set(0.004, hy, 0.012);
        doorOff.add(hBar);
    }
    hingeGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.085, 8);
    for (const [bi, by] of [[1, leafH * 0.26], [2, -leafH * 0.26]]) {
        const bolt = makeMesh(`vault_lock_bolt_${bi}`, boltGeo, matBrass);
        bolt.rotation.z = Math.PI * 0.5;
        bolt.position.set(leafW + 0.012, by, 0);
        doorOff.add(bolt);
    }
    boltGeo.dispose();

    // Side security keypad panel on right pier (+X is viewer-left, -X is viewer-right)
    const keypadBox = markNamedPart(makeMesh(
        'vault_keypad_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.22, 0.052, 0.010, 1, L.smooth)),
        matIron
    ));
    keypadBox.position.set(L.bayW * 0.5 + 0.24, 1.38, L.wallD * 0.5 + 0.036);
    animGroup.add(keypadBox);

    const keypadLed = makeMesh('vault_keypad_led', makeRoundedBox(0.088, 0.036, 0.018, 0.005, 1, 2.4), matEmissive, false);
    keypadLed.position.set(L.bayW * 0.5 + 0.24, 1.44, L.wallD * 0.5 + 0.062);
    animGroup.add(keypadLed);

    // 4. Optional Heavy Armor Buttresses (structure knob)
    if (hasArmorButtress) {
        const buttressPts = [[-0.08, 0], [0.08, 0], [0.04, 1.48], [-0.04, 1.48]];
        const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.11, 0.012, { axis: 'x', cornerRadius: 0.012 }));
        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.22, 0.095, 0.014, 1, L.smooth));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.80;
            const buttress = markNamedPart(makeMesh(`armor_buttress_${tag}`, buttressGeo, matIron));
            buttress.position.set(bx, L.dadoH - 0.02, L.wallD * 0.5 + 0.045);
            animGroup.add(buttress);

            const bumper = makeMesh(`armor_bumper_${tag}`, bumperGeo, matBrass);
            bumper.position.set(bx, 0.28, L.wallD * 0.5 + 0.048);
            animGroup.add(bumper);
        }
        buttressGeo.dispose();
        bumperGeo.dispose();
    }

    // 5. Optional Upper Security Conduit & Bulkhead Lamp (structure knob)
    if (hasConduitLamp) {
        const pipeY = L.wallH - L.corniceH - 0.14;
        const pipeZ = L.wallD * 0.5 + 0.044;
        const conduitGeo = makeTaperedTube(
            [[-0.96, pipeY, pipeZ], [0, pipeY, pipeZ], [0.96, pipeY, pipeZ]],
            L.rPipe, 10, 8, { capEnds: true }
        );
        const conduitPipe = markNamedPart(makeMesh('upper_conduit_pipe', conduitGeo, matIron));
        animGroup.add(conduitPipe);
        conduitGeo.dispose();

        const clampGeo = makeRoundedBox(0.055, 0.075, 0.068, 0.008, 1, L.smooth);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cMesh = makeMesh(`conduit_clamp_${tag}`, clampGeo, matBrass);
            cMesh.position.set(sgn * 0.68, pipeY, pipeZ - 0.006);
            animGroup.add(cMesh);
        }
        clampGeo.dispose();

        const lampY = L.wallH - L.corniceH - 0.14;
        const lampHousing = markNamedPart(makeMesh(
            'bulkhead_lamp_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.12, 0.095, 0.016, 1, L.smooth)),
            matIron
        ));
        lampHousing.position.set(0, lampY, L.wallD * 0.5 + 0.045);
        animGroup.add(lampHousing);

        const lampCore = makeMesh('bulkhead_lamp_core', makeRoundedBox(0.20, 0.064, 0.036, 0.010, 1, 2.4), matEmissive, false);
        lampCore.position.set(0, lampY, L.wallD * 0.5 + 0.088);
        animGroup.add(lampCore);

        const lampGlass = makeMesh('bulkhead_lamp_lens', makeRoundedBox(0.22, 0.078, 0.050, 0.012, 1, 2.4), matGlass, false);
        lampGlass.position.set(0, lampY, L.wallD * 0.5 + 0.096);
        animGroup.add(lampGlass);
    }

    // 6. Back-3/4 Polish (-Z Rear Armored Bulkhead & Conduit)
    const rearPlate = markNamedPart(makeMesh(
        'rear_bulkhead_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(1.42, 1.56, 0.032, 0.012, 1, L.smooth)),
        matPlate
    ));
    rearPlate.position.set(0, L.dadoH + midH * 0.5, -L.wallD * 0.5 - 0.012);
    animGroup.add(rearPlate);

    const rearRibGeo = makeRoundedBox(0.085, midH - 0.12, 0.056, 0.010, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rRib = makeMesh(`rear_structural_rib_${tag}`, rearRibGeo, matIron);
        rRib.position.set(sgn * 0.78, L.dadoH + midH * 0.5, -L.wallD * 0.5 - 0.022);
        animGroup.add(rRib);
    }
    rearRibGeo.dispose();

    const rearPipeGeo = makeTaperedTube(
        [[-0.94, L.dadoH + 0.22, -L.wallD * 0.5 - 0.048], [0.94, L.dadoH + 0.22, -L.wallD * 0.5 - 0.048]],
        0.022, 8, 8, { capEnds: true }
    );
    const rearPipe = makeMesh('rear_conduit_pipe', rearPipeGeo, matBrass);
    animGroup.add(rearPipe);
    rearPipeGeo.dispose();

    // 7. Surface Decals (Unobstructed Outer Faces)
    mountSurfaceDecal('decal_header_stencil', headerMesh, decalHeaderMat, [0.76, 0.19], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, hasConduitLamp ? -0.06 : 0]
    });
    mountSurfaceDecal('decal_hatch_badge', hatchLeaf, decalHatchMat, [0.42, 0.21], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.34], parent: doorOff
    });
    mountSurfaceDecal('decal_rear_plaque', rearPlate, decalRearMat, [0.54, 0.27], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.22]
    });

    // 8. Standard Modular & Interactive Sockets + Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.bayBotY + 0.06, 0.02], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.bayTopY + headerH * 0.5, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_vault_wall_body',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, L.wallH * 0.5, L.wallD * 0.5],
        layer: 'architecture'
    });
    addAutoCollider(hatchLeaf, { name: 'col_vault_hatch', type: 'box', parentNode: doorOff, layer: 'mechanism' });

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