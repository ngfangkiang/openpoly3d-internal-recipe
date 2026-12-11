// Asset: modular_bunker_wall_sloped | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid, sloped armored glacis, flat X mating faces)
// Rig: static_diorama | 3-Tier Bunker Massing (Dado Plinth -> Sloped Glacis -> Parapet Coping)

export const meta = {
    id: 'modular_bunker_wall_sloped',
    name: 'Modular Sloped Bunker Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'fortified_cover'],
    sceneTags: ['bunker', 'military', 'wall', 'sloped', 'modular', 'fortification', 'concrete', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_bunker', options: ['olive_bunker', 'concrete_gray', 'arctic_fortress'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        slopeDepth: { type: 'number', group: 'proportion', default: 0.44, min: 0.26, max: 0.56, step: 0.06 },
        hasEmbrasure: { type: 'boolean', group: 'structure', default: true },
        hasConduitAndBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Fortified Olive Bunker',
            values: { colorway: 'olive_bunker', accentColor: '', wallHeight: 3.0, slopeDepth: 0.44, hasEmbrasure: true, hasConduitAndBeacon: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Concrete Glacis',
            values: { colorway: 'concrete_gray', accentColor: '', wallHeight: 2.6, slopeDepth: 0.26, hasEmbrasure: false, hasConduitAndBeacon: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Bastion Wall',
            values: { colorway: 'concrete_gray', accentColor: '', wallHeight: 3.4, slopeDepth: 0.56, hasEmbrasure: true, hasConduitAndBeacon: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Perimeter Alert',
            values: { colorway: 'olive_bunker', accentColor: '#FF9E2C', wallHeight: 3.0, slopeDepth: 0.38, hasEmbrasure: true, hasConduitAndBeacon: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arctic Blast Shield',
            values: { colorway: 'arctic_fortress', accentColor: '#00E5FF', wallHeight: 3.2, slopeDepth: 0.50, hasEmbrasure: false, hasConduitAndBeacon: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_bunker_corner_sloped', 'modular_bunker_blast_door', 'modular_bunker_roof_turret_pad', 'modular_trench_barricade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_bunker', 'concrete_gray', 'arctic_fortress'], 'olive_bunker');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const slopeDepth = clamp(options.slopeDepth, 0.26, 0.56, 0.44);
    const hasEmbrasure = options.hasEmbrasure !== undefined ? Boolean(options.hasEmbrasure) : true;
    const hasConduitAndBeacon = options.hasConduitAndBeacon !== undefined ? Boolean(options.hasConduitAndBeacon) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, slopeDepth, hasEmbrasure, hasConduitAndBeacon, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        olive_bunker: { concrete: '#757B73', trim: '#535952', armor: '#4C5845', steel: '#363C44', brass: '#C79B4B', beacon: '#FF9E2C', hazard: '#E8B638' },
        concrete_gray: { concrete: '#838992', trim: '#59606B', armor: '#4A515C', steel: '#333942', brass: '#CFA04E', beacon: '#FF5A36', hazard: '#E8B638' },
        arctic_fortress: { concrete: '#CBD3DC', trim: '#8B96A4', armor: '#6E7D8E', steel: '#38414C', brass: '#BFA060', beacon: '#00E5FF', hazard: '#F2A93B' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_bunker;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const wallD = 0.36;
    const backZ = -wallD * 0.5;
    const baseFrontZ = wallD * 0.5 + slopeDepth;
    const topFrontZ = wallD * 0.5 + 0.05;
    const parapetFrontZ = topFrontZ + 0.07;
    const dadoH = 0.44;
    const corniceH = 0.28;
    const copingH = 0.06;
    const coreTopY = wallHeight - copingH;
    const slopeTopY = wallHeight - corniceH;
    const slopeAngleX = -Math.atan2(baseFrontZ - topFrontZ, slopeTopY - dadoH);
    const slopeLen = Math.hypot(baseFrontZ - topFrontZ, slopeTopY - dadoH);
    const embrasureY = clamp(wallHeight * 0.52, 1.38, 1.72, 1.56);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD,
        backZ,
        baseFrontZ,
        topFrontZ,
        parapetFrontZ,
        dadoH,
        corniceH,
        copingH,
        coreTopY,
        slopeTopY,
        slopeAngleX,
        slopeLen,
        embrasureY,
        embrasureW: 0.78,
        embrasureH: 0.34,
        ribX: 0.74,
        armorW: 1.12,
        hasEmbrasure,
        hasConduitAndBeacon
    });

    const evalSlopeZ = (y) => {
        const t = clamp((y - L.dadoH) / Math.max(0.1, L.slopeTopY - L.dadoH), 0, 1, 0.5);
        return L.baseFrontZ + (L.topFrontZ - L.baseFrontZ) * t;
    };

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bunker_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_bunker_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.54,
        metalness: 0.18,
        microKind: 'panel_lines',
        aoYRange: [0, L.wallH],
        weathering: 'subtle'
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_bunker_brass', 'secondary_trim', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_bunker_glass', 'glass_clear', {
        color: '#88C4D8',
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.58,
        depthWrite: false
    });
    const matBeacon = makeMat('mat_bunker_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.6 : 0.25,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });
    const matSlitGlow = makeMat('mat_bunker_slit_glow', 'emissive_core', {
        color: '#2A3038',
        roughness: 0.24,
        metalness: 0.04,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 0.95 : 0.04,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.04,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_bunker_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        const stripeH = Math.round(h * 0.22);
        ctx.fillRect(0, h - stripeH, w, stripeH);
        ctx.fillStyle = '#24282E';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, h - stripeH);
            ctx.lineTo(sx + 20, h - stripeH);
            ctx.lineTo(sx + 4, h);
            ctx.lineTo(sx - 16, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = 'rgba(235, 240, 244, 0.78)';
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 12, w - 20, h - stripeH - 22);
        ctx.fillStyle = 'rgba(238, 242, 246, 0.88)';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, (h - stripeH) * 0.44, w - 48);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = pal.hazard;
        ctx.fillText('BLAST WALL', w * 0.5, (h - stripeH) * 0.74, w - 48);
    }, { width: 256, height: 160, roughness: 0.72, metalness: 0.04, alphaTest: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_bunker;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_bunker_armor) matByName.mat_bunker_armor.color.set(p.armor);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_brass) matByName.mat_bunker_brass.color.set(p.brass);
        if (matByName.mat_bunker_beacon) {
            matByName.mat_bunker_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_bunker_beacon, bHex, 0.25);
            setNightEmissive(matByName.mat_bunker_beacon, bHex, 1.6);
        }
        if (matByName.mat_bunker_slit_glow) {
            setDayEmissive(matByName.mat_bunker_slit_glow, bHex, 0.04);
            setNightEmissive(matByName.mat_bunker_slit_glow, bHex, 0.95);
        }
    });

    // 1. Primary: 2.000m locked sloped concrete bunker core (flat X mating faces via bevel = 0)
    const wallProfile2D = [
        [L.backZ, 0],
        [L.baseFrontZ, 0],
        [L.baseFrontZ, L.dadoH],
        [L.topFrontZ, L.slopeTopY],
        [L.parapetFrontZ, L.slopeTopY + 0.08],
        [L.parapetFrontZ, L.coreTopY],
        [L.backZ, L.coreTopY]
    ];
    const coreGeo = makeBeveledExtrude(wallProfile2D, L.wallW, 0, { axis: 'x', cornerRadius: 0.018, cornerSegments: 2 });
    const wallCore = markNamedPart(makeMesh('bunker_glacis_core', coreGeo, matConcrete));
    animGroup.add(wallCore);
    coreGeo.dispose();

    const copingD = (L.parapetFrontZ - L.backZ) + 0.04;
    const copingCenterZ = (L.parapetFrontZ + L.backZ) * 0.5;
    const copingGeo = makeRoundedBox(L.wallW, L.copingH, copingD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const copingMesh = markNamedPart(makeMesh('parapet_coping', copingGeo, matTrim));
    copingMesh.position.set(0, L.coreTopY + L.copingH * 0.5, copingCenterZ);
    animGroup.add(copingMesh);
    copingGeo.dispose();

    // 2. Secondary: Sloped reinforced buttress ribs & plinth bumpers (inset within |x| <= 0.92m)
    const ribProfile2D = [
        [L.baseFrontZ - 0.04, 0.02],
        [L.baseFrontZ + 0.08, 0.02],
        [L.baseFrontZ + 0.08, L.dadoH + 0.04],
        [L.topFrontZ + 0.075, L.slopeTopY + 0.01],
        [L.topFrontZ - 0.04, L.slopeTopY + 0.01]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribProfile2D, 0.16, 0.010, { axis: 'x', cornerRadius: 0.014 }));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.14, 0.12, 0.012, 1, 2.6));
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.24, 0.06, 0.012, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = markNamedPart(makeMesh(`buttress_rib_${tag}`, ribGeo, matTrim));
        rib.position.set(sgn * L.ribX, 0, 0);
        animGroup.add(rib);

        const midY = (L.dadoH + L.slopeTopY) * 0.5;
        const collar = makeMesh(`buttress_collar_${tag}`, collarGeo, matSteel);
        collar.position.set(sgn * L.ribX, midY, evalSlopeZ(midY) + 0.045);
        collar.rotation.x = L.slopeAngleX;
        animGroup.add(collar);

        const bumper = makeMesh(`plinth_bumper_${tag}`, bumperGeo, matSteel);
        bumper.position.set(sgn * 0.44, L.dadoH * 0.48, L.baseFrontZ + 0.015);
        animGroup.add(bumper);
    }
    ribGeo.dispose();
    collarGeo.dispose();
    bumperGeo.dispose();

    // 3. Secondary: Center sloped composite armor glacis plate + clamping rails + 6 chunky bolts
    const armorH = L.slopeLen * 0.76;
    const armorMidY = (L.dadoH + L.slopeTopY) * 0.5;
    const armorMidZ = evalSlopeZ(armorMidY);
    const cosS = Math.cos(L.slopeAngleX);
    const sinS = Math.sin(L.slopeAngleX);
    const normZ = cosS;
    const normY = -sinS;

    const armorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armorW, armorH, 0.056, 0.014, 2, 2.4));
    const armorPlate = markNamedPart(makeMesh('glacis_armor_plate', armorGeo, matArmor));
    armorPlate.position.set(0, armorMidY + normY * 0.012, armorMidZ + normZ * 0.012);
    armorPlate.rotation.x = L.slopeAngleX;
    animGroup.add(armorPlate);
    armorGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armorW + 0.06, 0.075, 0.076, 0.010, 1, 2.6));
    for (const [rTag, dir] of [['top', 1], ['bot', -1]]) {
        const off = dir * (armorH * 0.5 + 0.015);
        const rail = makeMesh(`armor_rail_${rTag}`, railGeo, matSteel);
        rail.position.set(
            0,
            armorMidY + normY * 0.016 + off * cosS,
            armorMidZ + normZ * 0.016 + off * sinS
        );
        rail.rotation.x = L.slopeAngleX;
        animGroup.add(rail);
    }
    railGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.022, 0.026, 0.032, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltCoords = [
        [-0.46, 0.38], [0.46, 0.38],
        [-0.46, 0.0], [0.46, 0.0],
        [-0.46, -0.38], [0.46, -0.38]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const bx = boltCoords[i][0];
        const byOff = boltCoords[i][1] * armorH;
        const bolt = makeMesh(`armor_bolt_${i + 1}`, boltGeo, i % 2 === 0 ? matBrass : matSteel);
        bolt.position.set(
            bx,
            armorMidY + normY * 0.038 + byOff * cosS,
            armorMidZ + normZ * 0.038 + byOff * sinS
        );
        bolt.rotation.x = L.slopeAngleX;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // Mount hazard stencil decal on unobstructed armor face
    mountSurfaceDecal('decal_bunker_stencil', armorPlate, matStencil, [0.54, 0.34], {
        face: '+z',
        surfaceOffset: 0.005,
        offsetUV: hasEmbrasure ? [0, -0.27] : [0, 0.0],
        offsetMode: 'uv_fraction',
        conformToSurface: 'auto'
    });

    // 4. Optional Structure: Horizontal Armored Firing-Slit Embrasure & Hood
    if (hasEmbrasure) {
        const embZ = evalSlopeZ(L.embrasureY);
        const embRecessGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.embrasureW, L.embrasureH, 0.24, 0.055, 0.16, 0.010));
        const embRecess = markNamedPart(makeMesh('embrasure_recess', embRecessGeo, matSteel));
        embRecess.position.set(0, L.embrasureY, embZ + 0.02);
        embRecess.userData.aoOccluder = false;
        animGroup.add(embRecess);
        embRecessGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.embrasureW + 0.10, 0.075, 0.26, 0.012, 1, 2.5));
        const embHood = markNamedPart(makeMesh('embrasure_hood', hoodGeo, matArmor));
        embHood.position.set(0, L.embrasureY + L.embrasureH * 0.5 + 0.028, embZ + 0.065);
        embHood.rotation.x = 0.12;
        animGroup.add(embHood);
        hoodGeo.dispose();

        const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.embrasureW + 0.06, 0.055, 0.20, 0.010, 1, 2.5));
        const embSill = makeMesh('embrasure_sill', sillGeo, matTrim);
        embSill.position.set(0, L.embrasureY - L.embrasureH * 0.5 - 0.02, embZ + 0.035);
        animGroup.add(embSill);
        sillGeo.dispose();

        const glowGeo = makeRoundedBox(L.embrasureW - 0.13, L.embrasureH - 0.13, 0.028, 0.004, 1, 2.2);
        const embGlow = makeMesh('embrasure_interior_glow', glowGeo, matSlitGlow, false);
        embGlow.position.set(0, L.embrasureY, embZ + 0.025);
        animGroup.add(embGlow);
        glowGeo.dispose();

        const glassGeo = makeRoundedBox(L.embrasureW - 0.12, L.embrasureH - 0.12, 0.018, 0.004, 1, 2.0);
        const embGlass = markNamedPart(makeMesh('embrasure_glass', glassGeo, matGlass, false));
        embGlass.position.set(0, L.embrasureY, embZ + 0.088);
        animGroup.add(embGlass);
        glassGeo.dispose();

        const barGeo = makeRoundedBox(0.032, L.embrasureH - 0.08, 0.044, 0.006, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const bar = makeMesh(`embrasure_bar_${sgn > 0 ? 'l' : 'r'}`, barGeo, matSteel);
            bar.position.set(sgn * 0.16, L.embrasureY, embZ + 0.105);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const rearShelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.embrasureW + 0.08, 0.06, 0.16, 0.010, 1, 2.5));
        const rearShelf = makeMesh('rear_gun_shelf', rearShelfGeo, matSteel);
        rearShelf.position.set(0, L.embrasureY - L.embrasureH * 0.5 - 0.02, L.backZ - 0.065);
        animGroup.add(rearShelf);
        rearShelfGeo.dispose();
    }

    // 5. Optional Structure: Asymmetric Armored Conduit, Junction Box & Top Tactical Beacon
    if (hasConduitAndBeacon) {
        const cx = -0.58;
        const conduitPts = [
            [cx, 0.08, L.baseFrontZ + 0.03],
            [cx, L.dadoH, L.baseFrontZ + 0.03],
            [cx, L.slopeTopY - 0.04, L.topFrontZ + 0.032],
            [cx, L.coreTopY - 0.04, L.parapetFrontZ - 0.02]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, 0.024, 14, 8, { profile: 'round' });
        const conduitMesh = markNamedPart(makeMesh('conduit_pipe', conduitGeo, matSteel));
        animGroup.add(conduitMesh);
        conduitGeo.dispose();

        const clampGeo = makeRoundedBox(0.078, 0.045, 0.065, 0.008, 1, 2.5);
        const clampYs = [L.dadoH + 0.34, (L.dadoH + L.slopeTopY) * 0.52, L.slopeTopY - 0.28];
        for (let i = 0; i < clampYs.length; i++) {
            const cy = clampYs[i];
            const cl = makeMesh(`conduit_clamp_${i + 1}`, clampGeo, matBrass);
            cl.position.set(cx, cy, evalSlopeZ(cy) + 0.028);
            cl.rotation.x = L.slopeAngleX;
            animGroup.add(cl);
        }
        clampGeo.dispose();

        const jBoxY = L.slopeTopY - 0.22;
        const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.22, 0.095, 0.012, 1, 2.4));
        const jBox = markNamedPart(makeMesh('junction_box', jBoxGeo, matSteel));
        jBox.position.set(cx + 0.02, jBoxY, evalSlopeZ(jBoxY) + 0.042);
        jBox.rotation.x = L.slopeAngleX;
        animGroup.add(jBox);
        jBoxGeo.dispose();

        const bx = 0.62;
        const bz = copingCenterZ + 0.03;
        const bBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.065, 0.20, 0.012, 1, 2.4));
        const bBase = markNamedPart(makeMesh('beacon_base', bBaseGeo, matSteel));
        bBase.position.set(bx, L.wallH + 0.022, bz);
        animGroup.add(bBase);
        bBaseGeo.dispose();

        const bRingGeo = new THREE.CylinderGeometry(0.068, 0.074, 0.036, 10);
        const bRing = makeMesh('beacon_ring', bRingGeo, matBrass);
        bRing.position.set(bx, L.wallH + 0.065, bz);
        animGroup.add(bRing);
        bRingGeo.dispose();

        const bCoreGeo = new THREE.CylinderGeometry(0.034, 0.038, 0.078, 8);
        const bCore = markNamedPart(makeMesh('beacon_core', bCoreGeo, matBeacon, false));
        bCore.position.set(bx, L.wallH + 0.112, bz);
        animGroup.add(bCore);
        bCoreGeo.dispose();

        const bLensGeo = new THREE.CylinderGeometry(0.056, 0.062, 0.105, 10);
        const bLens = makeMesh('beacon_lens', bLensGeo, matGlass, false);
        bLens.position.set(bx, L.wallH + 0.125, bz);
        animGroup.add(bLens);
        bLensGeo.dispose();
    }

    // 6. Top-Down Detail: Inset tread plates & crane lifting lugs
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.022, copingD * 0.62, 0.006, 1, 2.4));
    const lugGeo = new THREE.TorusGeometry(0.048, 0.014, 6, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tread = makeMesh(`top_tread_plate_${tag}`, treadGeo, matArmor);
        tread.position.set(sgn * 0.48, L.wallH + 0.004, copingCenterZ - 0.01);
        animGroup.add(tread);

        const lug = makeMesh(`top_lift_lug_${tag}`, lugGeo, matSteel);
        lug.position.set(sgn * 0.82, L.wallH + 0.015, copingCenterZ);
        lug.rotation.y = Math.PI * 0.5;
        animGroup.add(lug);
    }
    treadGeo.dispose();
    lugGeo.dispose();

    // 7. Back-3/4 Interior Detail: Pilasters, steel kickplate, utility pipes & service locker
    const rearPilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.coreTopY - 0.04, 0.09, 0.012, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const pil = makeMesh(`rear_pilaster_${sgn > 0 ? 'l' : 'r'}`, rearPilGeo, matTrim);
        pil.position.set(sgn * 0.78, (L.coreTopY - 0.04) * 0.5, L.backZ - 0.032);
        animGroup.add(pil);
    }
    rearPilGeo.dispose();

    const kickGeo = makeRoundedBox(1.88, 0.28, 0.032, 0.008, 1, 2.5);
    const kickMesh = markNamedPart(makeMesh('rear_kickplate', kickGeo, matSteel));
    kickMesh.position.set(0, 0.14, L.backZ - 0.010);
    animGroup.add(kickMesh);
    kickGeo.dispose();

    const rearPipeGeo = new THREE.CylinderGeometry(0.024, 0.024, 1.88, 8);
    rearPipeGeo.rotateZ(Math.PI * 0.5);
    for (const [pTag, py] of [['upper', L.coreTopY - 0.34], ['lower', 0.48]]) {
        const rPipe = makeMesh(`rear_pipe_${pTag}`, rearPipeGeo, matSteel);
        rPipe.position.set(0, py, L.backZ - 0.034);
        animGroup.add(rPipe);
    }
    rearPipeGeo.dispose();

    const serviceGeo = makeRecessedPanel(0.42, 0.52, 0.065, 0.04, 0.035, 0.008, { face: '-z' });
    const servicePanel = markNamedPart(makeMesh('rear_service_panel', serviceGeo, matArmor));
    servicePanel.position.set(-0.32, 0.96, L.backZ - 0.022);
    animGroup.add(servicePanel);
    serviceGeo.dispose();

    const ledGeo = makeRoundedBox(0.05, 0.024, 0.022, 0.004, 1, 2.0);
    const rearLed = makeMesh('rear_status_led', ledGeo, matBeacon, false);
    rearLed.position.set(-0.32, 1.15, L.backZ - 0.052);
    animGroup.add(rearLed);
    ledGeo.dispose();

    // 8. Standard 2m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, copingCenterZ], [0, 0, 0], { accepts: ['prop_small', 'modular_wall'] });

    addAutoCollider(animGroup, { name: 'col_bunker_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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