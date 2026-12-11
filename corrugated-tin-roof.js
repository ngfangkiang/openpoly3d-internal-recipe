// Asset: corrugated_tin_roof | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2.0m pitched corrugated tin roof truss with overlapping ribbed sheets, timber purlins, optional vent/patch & rain gutter.
// Exact 2.000m seamless X-mating lock (alignMode: 'locked', gridSnap: 2.0, static_diorama).

export const meta = {
    id: 'corrugated_tin_roof',
    name: 'Corrugated Tin Roof',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'pitched_roof_deck', 'tiling_roof'],
    sceneTags: ['roof', 'corrugated', 'tin', 'modular', 'industrial', 'workshop', 'building'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_workshop', options: ['galvanized_workshop', 'rusted_outpost', 'painted_barn_red', 'coastal_patina'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roofPitchDeg: { type: 'number', group: 'proportion', default: 16, min: 10, max: 26, step: 2 },
        gutterStyle: { type: 'select', group: 'structure', default: 'galvanized_trough', options: ['galvanized_trough', 'heavy_industrial', 'bare_eave'] },
        hasVentAndPatch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Galvanized Workshop', values: { colorway: 'galvanized_workshop', accentColor: '', roofPitchDeg: 16, gutterStyle: 'galvanized_trough', hasVentAndPatch: true, nightMode: false } },
        compact_min: { label: 'Low Bare Eave', values: { colorway: 'galvanized_workshop', accentColor: '', roofPitchDeg: 10, gutterStyle: 'bare_eave', hasVentAndPatch: false, nightMode: false } },
        grand_max: { label: 'Steep Rusted Outpost', values: { colorway: 'rusted_outpost', accentColor: '', roofPitchDeg: 26, gutterStyle: 'heavy_industrial', hasVentAndPatch: true, nightMode: false } },
        night_or_state: { label: 'Night Bulkhead Lit', values: { colorway: 'galvanized_workshop', accentColor: '#FF9E2C', roofPitchDeg: 18, gutterStyle: 'heavy_industrial', hasVentAndPatch: true, nightMode: true } },
        alt_silhouette: { label: 'Barn Red Steep', values: { colorway: 'painted_barn_red', accentColor: '#5EEAD4', roofPitchDeg: 22, gutterStyle: 'galvanized_trough', hasVentAndPatch: false, nightMode: false } }
    },
    relatedAssets: ['corrugated_tin_wall', 'timber_support_beam_kit', 'industrial_roof_vent_unit', 'weathered_rain_barrel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_workshop', 'rusted_outpost', 'painted_barn_red', 'coastal_patina'], 'galvanized_workshop');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roofPitchDeg = clamp(options.roofPitchDeg, 10, 26, 16);
    const gutterStyle = pick(options.gutterStyle, ['galvanized_trough', 'heavy_industrial', 'bare_eave'], 'galvanized_trough');
    const hasVentAndPatch = options.hasVentAndPatch !== undefined ? Boolean(options.hasVentAndPatch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, roofPitchDeg, gutterStyle, hasVentAndPatch, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_workshop: { tin: '#9AA7B4', patch: '#7E8B98', trim: '#525B66', wood: '#8B5E38', iron: '#3A414A', lamp: '#FF9E2C' },
        rusted_outpost: { tin: '#965A3E', patch: '#7D6A5E', trim: '#4F3B32', wood: '#69472B', iron: '#383432', lamp: '#FF8A2B' },
        painted_barn_red: { tin: '#A83F3B', patch: '#8F9BA6', trim: '#5E2B2A', wood: '#8F623C', iron: '#363C44', lamp: '#FFD066' },
        coastal_patina: { tin: '#63938D', patch: '#8FA3A0', trim: '#3E5E5B', wood: '#7D6044', iron: '#364145', lamp: '#5EEAD4' }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_workshop;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const pitchRad = (roofPitchDeg * Math.PI) / 180;
    const cosP = Math.cos(pitchRad);
    const sinP = Math.sin(pitchRad);
    const tanP = Math.tan(pitchRad);

    const roofD = 1.76;
    const slopeLen = roofD / cosP;
    const plateH = 0.095;
    const plateD = 0.11;
    const frontPlateZ = 0.56;
    const rearPlateZ = -0.58;
    const rafterH = 0.09;
    const rafterW = 0.075;
    const frontRafterCenterY = 0.255;
    const deckPivotY = frontRafterCenterY + frontPlateZ * tanP;
    const rearRafterCenterY = deckPivotY - rearPlateZ * tanP;
    const ridgeTopY = deckPivotY + (roofD * 0.5) * tanP + 0.17;
    const eaveCenterY = deckPivotY - (roofD * 0.5) * tanP;

    const L = strictLayout({
        roofW: 2.0,
        roofD,
        slopeLen,
        pitchRad,
        cosP,
        sinP,
        tanP,
        plateH,
        plateD,
        frontPlateZ,
        rearPlateZ,
        rafterH,
        rafterW,
        purlinH: 0.068,
        purlinD: 0.068,
        deckPivotY,
        frontRafterCenterY,
        rearRafterCenterY,
        eaveCenterY,
        ridgeTopY,
        totalH: ridgeTopY + (hasVentAndPatch ? 0.34 : 0.06),
        sheetLocalY: rafterH * 0.5 + 0.068 + 0.022,
        rVent: 0.095,
        rBolt: 0.015,
        rLamp: 0.048
    });

    const matTin = makeMat('mat_tin_primary', 'primary_surface', {
        color: pal.tin, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', weathering: 'subtle', aoYRange: [0, L.totalH]
    });
    const matTinPatch = makeMat('mat_tin_patch', 'secondary_trim', {
        color: pal.patch, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.78,
        microTexture: true, microKind: 'metal', weathering: 'subtle', aoYRange: [0, L.totalH]
    });
    const matFlashing = makeMat('mat_tin_flashing', 'metal_hardware', {
        color: pal.trim, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.totalH]
    });
    const matTimber = makeMat('mat_roof_timber', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_roof_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90,
        aoYRange: [0, L.totalH]
    });
    const matRubber = makeMat('mat_seal_rubber', 'secondary_trim', {
        color: '#2B3036', roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matLampGlow = makeMat('mat_eave_lamp_glow', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.08,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.25,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const fasciaDecalMat = makeCanvasDecal('mat_fascia_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A30';
        ctx.fillRect(4, 4, w - 8, h - 8);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2F4F7';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GALV-24G // SEC-04', w * 0.5, h * 0.52, w - 36);
    }, { width: 512, height: 128, roughness: 0.55, metalness: 0.15, transparent: true });

    const patchDecalMat = makeCanvasDecal('mat_patch_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#E6B84C';
        ctx.fillRect(14, 14, w - 28, 34);
        ctx.fillStyle = '#1E2328';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROOF LOAD LIMIT', w * 0.5, 32, w - 40);
        ctx.fillStyle = '#F0F3F6';
        ctx.font = 'bold 42px monospace';
        ctx.fillText('UNIT 2M-R', w * 0.5, h * 0.56, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('NO STEP ON RIBS', w * 0.5, h * 0.80, w - 44);
    }, { width: 256, height: 192, roughness: 0.58, metalness: 0.12, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_workshop;
        const glow = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_tin_primary) matByName.mat_tin_primary.color.set(p.tin);
        if (matByName.mat_tin_patch) matByName.mat_tin_patch.color.set(p.patch);
        if (matByName.mat_tin_flashing) matByName.mat_tin_flashing.color.set(p.trim);
        if (matByName.mat_roof_timber) matByName.mat_roof_timber.color.set(p.wood);
        if (matByName.mat_roof_iron) matByName.mat_roof_iron.color.set(p.iron);
        if (matByName.mat_eave_lamp_glow) {
            matByName.mat_eave_lamp_glow.color.set(glow);
            setDayEmissive(matByName.mat_eave_lamp_glow, glow, 0.25);
            setNightEmissive(matByName.mat_eave_lamp_glow, glow, 1.65);
        }
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    // 1. Grounded 2.000m Timber Base Wall Plates & Tie Beams (exact X = +-1.000m lock)
    const wallPlateGeo = makeRoundedBox(L.roofW, L.plateH, L.plateD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const frontWallPlate = markNamedPart(makeMesh('front_wall_plate', wallPlateGeo, matTimber));
    frontWallPlate.position.set(0, L.plateH * 0.5, L.frontPlateZ);
    const rearWallPlate = markNamedPart(makeMesh('rear_wall_plate', wallPlateGeo, matTimber));
    rearWallPlate.position.set(0, L.plateH * 0.5, L.rearPlateZ);
    animGroup.add(frontWallPlate, rearWallPlate);
    wallPlateGeo.dispose();

    const rafterXs = [-0.76, 0.0, 0.76];
    const tieSpan = L.frontPlateZ - L.rearPlateZ - L.plateD + 0.03;
    const tieGeo = makeRoundedBox(0.072, 0.072, tieSpan, 0.010, 1, smooth);
    const frontBlockH = Math.max(0.08, L.frontRafterCenterY - L.plateH + 0.02);
    const frontBlockGeo = makeRoundedBox(0.078, frontBlockH, 0.088, 0.010, 1, smooth);
    const rearPostH = Math.max(0.14, L.rearRafterCenterY - L.plateH + 0.02);
    const rearPostGeo = makeRoundedBox(0.082, rearPostH, 0.092, 0.010, 1, smooth);
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.094, 0.082, 0.096, 0.008, 1, 2.6));

    for (let i = 0; i < rafterXs.length; i++) {
        const rx = rafterXs[i];
        const idx = i + 1;

        const tie = makeMesh(`tie_beam_${idx}`, tieGeo, matTimber);
        tie.position.set(rx, L.plateH * 0.5, (L.frontPlateZ + L.rearPlateZ) * 0.5);
        animGroup.add(tie);

        const fBlock = makeMesh(`front_post_${idx}`, frontBlockGeo, matTimber);
        fBlock.position.set(rx, L.plateH - 0.01 + frontBlockH * 0.5, L.frontPlateZ);
        animGroup.add(fBlock);

        const rPost = makeMesh(`rear_post_${idx}`, rearPostGeo, matTimber);
        rPost.position.set(rx, L.plateH - 0.01 + rearPostH * 0.5, L.rearPlateZ);
        animGroup.add(rPost);

        const braceTopY = L.plateH + rearPostH * 0.72;
        makeStrutBetween(
            `knee_brace_${idx}`,
            [rx, L.plateH * 0.6, L.rearPlateZ + 0.36],
            [rx, braceTopY, L.rearPlateZ],
            0.026, matTimber, { embed: 0.018, radialSeg: 6, parent: animGroup }
        );

        const gusFront = makeMesh(`gusset_front_${idx}`, gussetGeo, matIron);
        gusFront.position.set(rx, L.plateH + 0.01, L.frontPlateZ);
        const gusRear = makeMesh(`gusset_rear_${idx}`, gussetGeo, matIron);
        gusRear.position.set(rx, L.plateH + 0.01, L.rearPlateZ);
        animGroup.add(gusFront, gusRear);
    }
    tieGeo.dispose();
    frontBlockGeo.dispose();
    rearPostGeo.dispose();
    gussetGeo.dispose();

    // 2. Pitched Roof Deck Assembly (rotated around X by +pitchRad so +Z is low eave, -Z is high ridge)
    const roofDeckGroup = makeGroup('roof_deck_group');
    roofDeckGroup.position.set(0, L.deckPivotY, 0);
    roofDeckGroup.rotation.x = L.pitchRad;
    animGroup.add(roofDeckGroup);

    // 2a. Sloped Timber Rafters
    const rafterLen = L.slopeLen - 0.14;
    const rafterGeo = makeRoundedBox(L.rafterW, L.rafterH, rafterLen, 0.010, 1, smooth);
    for (let i = 0; i < rafterXs.length; i++) {
        const rafter = markNamedPart(makeMesh(`rafter_${i + 1}`, rafterGeo, matTimber));
        rafter.position.set(rafterXs[i], 0, 0);
        roofDeckGroup.add(rafter);
    }
    rafterGeo.dispose();

    // 2b. Three Exact-2.000m Horizontal Purlins
    const purlinGeo = makeRoundedBox(L.roofW, L.purlinH, L.purlinD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const purlinZs = [-L.slopeLen * 0.38, 0.0, L.slopeLen * 0.38];
    const purlinY = L.rafterH * 0.5 + L.purlinH * 0.5 - 0.010;
    for (let i = 0; i < purlinZs.length; i++) {
        const purlin = markNamedPart(makeMesh(`purlin_${i + 1}`, purlinGeo, matTimber));
        purlin.position.set(0, purlinY, purlinZs[i]);
        roofDeckGroup.add(purlin);
    }
    purlinGeo.dispose();

    // 2c. Front Eave Fascia & Rear Ridge Flashing Cap (inset 2mm from +-1.0m to avoid coplanar overlap)
    const fasciaH = 0.115;
    const fasciaGeo = makeRoundedBox(L.roofW - 0.004, fasciaH, 0.036, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const frontFascia = markNamedPart(makeMesh('front_fascia', fasciaGeo, matTimber));
    frontFascia.position.set(0, 0.018, L.slopeLen * 0.5 - 0.06);
    roofDeckGroup.add(frontFascia);
    fasciaGeo.dispose();

    const fasciaDecal = mountSurfaceDecal('fascia_stencil_decal', frontFascia, fasciaDecalMat, [0.42, 0.082], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [-0.46, 0.0], parent: roofDeckGroup
    });
    if (fasciaDecal) markNamedPart(fasciaDecal);

    const ridgeCapPts = [
        [-0.08, -0.055], [-0.08, 0.038], [0.095, 0.038],
        [0.095, 0.020], [-0.062, 0.020], [-0.062, -0.055]
    ];
    const ridgeCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ridgeCapPts, L.roofW - 0.006, 0.003, { axis: 'x', cornerRadius: 0.004, bevelSegments: 1 }));
    const ridgeCap = markNamedPart(makeMesh('ridge_cap', ridgeCapGeo, matFlashing));
    ridgeCap.position.set(0, L.sheetLocalY + 0.016, -L.slopeLen * 0.5 + 0.045);
    roofDeckGroup.add(ridgeCap);
    ridgeCapGeo.dispose();

    // 2d. Three Overlapping 3D Corrugated Tin Panels (strictly within X in [-0.996, +0.996])
    const buildCorrugatedSheetGeo = (width, length, waves, amp, thick) => {
        const steps = waves * 4;
        const pts = [];
        const halfW = width * 0.5 - 0.002;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const x = -halfW + u * (halfW * 2);
            const y = Math.cos(u * waves * Math.PI * 2) * amp + thick * 0.5;
            pts.push([x, y]);
        }
        for (let i = steps; i >= 0; i--) {
            const u = i / steps;
            const x = -halfW + u * (halfW * 2);
            const y = Math.cos(u * waves * Math.PI * 2) * amp - thick * 0.5;
            pts.push([x, y]);
        }
        return makeBeveledExtrude(pts, length, 0.002, { axis: 'z', cornerRadius: 0.003, bevelSegments: 1, creaseDeg: 42 });
    };

    const sheetW = 0.676;
    const sheetGeo = buildCorrugatedSheetGeo(sheetW, L.slopeLen, 5, 0.018, 0.010);
    const sheetSpecs = [
        { name: 'tin_sheet_l', x: -0.656, yOff: 0.0, mat: matTin },
        { name: 'tin_sheet_c', x: 0.0, yOff: 0.011, mat: matTinPatch },
        { name: 'tin_sheet_r', x: 0.656, yOff: 0.0, mat: matTin }
    ];
    for (const sp of sheetSpecs) {
        const sheet = markNamedPart(makeMesh(sp.name, sheetGeo, sp.mat));
        sheet.position.set(sp.x, L.sheetLocalY + sp.yOff, 0);
        roofDeckGroup.add(sheet);
    }
    sheetGeo.dispose();

    // 2e. Chunky Hex Roofing Fasteners + Neoprene Washers along Purlin Lines
    const boltHeadGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.014, 6);
    const washerGeo = new THREE.CylinderGeometry(L.rBolt * 1.45, L.rBolt * 1.45, 0.006, 8);
    const boltXs = [-0.79, -0.52, -0.27, 0.0, 0.27, 0.52, 0.79];
    const boltRowZs = [-L.slopeLen * 0.38, 0.0, L.slopeLen * 0.38];
    for (let r = 0; r < boltRowZs.length; r++) {
        for (let c = 0; c < boltXs.length; c++) {
            const bx = boltXs[c];
            const isCenterSheet = Math.abs(bx) < 0.33;
            const by = L.sheetLocalY + (isCenterSheet ? 0.011 : 0.0) + 0.024;
            const washer = makeMesh(`roof_washer_${r + 1}_${c + 1}`, washerGeo, matRubber, false);
            washer.position.set(bx, by, boltRowZs[r]);
            const bolt = makeMesh(`roof_bolt_${r + 1}_${c + 1}`, boltHeadGeo, matIron, false);
            bolt.position.set(bx, by + 0.009, boltRowZs[r]);
            roofDeckGroup.add(washer, bolt);
        }
    }
    boltHeadGeo.dispose();
    washerGeo.dispose();

    // 3. Structure Knob 1: Asymmetric Patched Plate + Galvanized Roof Vent
    if (hasVentAndPatch) {
        const patchW = 0.54;
        const patchL = 0.44;
        const patchPlate = markNamedPart(makeMesh(
            'roof_repair_patch',
            bakeConvexEdgeHighlight(makeRoundedBox(patchW, 0.016, patchL, 0.004, 1, 2.5)),
            matFlashing
        ));
        patchPlate.position.set(0.42, L.sheetLocalY + 0.032, 0.16);
        roofDeckGroup.add(patchPlate);

        const patchDecal = mountSurfaceDecal('patch_stencil_decal', patchPlate, patchDecalMat, [0.38, 0.28], {
            face: '+y', surfaceOffset: 0.0045, parent: roofDeckGroup
        });
        if (patchDecal) markNamedPart(patchDecal);

        const pBoltGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.012, 6);
        const corners = [[-0.22, -0.17], [0.22, -0.17], [-0.22, 0.17], [0.22, 0.17]];
        for (let i = 0; i < corners.length; i++) {
            const pb = makeMesh(`patch_bolt_${i + 1}`, pBoltGeo, matIron, false);
            pb.position.set(0.42 + corners[i][0], L.sheetLocalY + 0.044, 0.16 + corners[i][1]);
            roofDeckGroup.add(pb);
        }
        pBoltGeo.dispose();

        // Vertical Galvanized Roof Vent (world-vertical, deeply embedded into sloped deck)
        const ventX = -0.46;
        const ventZ = -0.26;
        const ventSurfaceY = L.deckPivotY - ventZ * L.tanP + (L.sheetLocalY + 0.015) / L.cosP;
        const ventGroup = makeGroup('roof_vent_assembly');
        ventGroup.position.set(ventX, ventSurfaceY, ventZ);
        animGroup.add(ventGroup);

        const ventBoot = markNamedPart(makeMesh(
            'roof_vent_flashing',
            makeRoundedBox(0.32, 0.048, 0.34, 0.010, 1, 2.5),
            matRubber
        ));
        ventBoot.position.set(0, -0.010, 0);
        ventBoot.rotation.x = L.pitchRad;
        ventGroup.add(ventBoot);

        const ventPipeGeo = makeLatheProfile([
            [0, -0.09], [L.rVent, -0.09], [L.rVent, 0.19], [L.rVent * 1.12, 0.21],
            [L.rVent * 1.12, 0.23], [L.rVent * 0.88, 0.23], [0, 0.23]
        ], 14, null, 38);
        const ventPipe = markNamedPart(makeMesh('roof_vent_pipe', ventPipeGeo, matFlashing));
        ventGroup.add(ventPipe);
        ventPipeGeo.dispose();

        const ventCapGeo = makeLatheProfile([
            [0, 0.26], [L.rVent * 1.68, 0.26], [L.rVent * 1.56, 0.285],
            [L.rVent * 0.35, 0.34], [0, 0.345]
        ], 14, null, 32);
        const ventCap = markNamedPart(makeMesh('roof_vent_cap', ventCapGeo, matTin));
        ventGroup.add(ventCap);
        ventCapGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + 0.35;
            makeStrutBetween(
                `vent_cap_strut_${i + 1}`,
                [Math.cos(ang) * L.rVent * 0.86, 0.20, Math.sin(ang) * L.rVent * 0.86],
                [Math.cos(ang) * L.rVent * 1.18, 0.275, Math.sin(ang) * L.rVent * 1.18],
                0.009, matIron, { embed: 0.012, radialSeg: 6, parent: ventGroup }
            );
        }
    }

    // 4. Structure Knob 2: Rain Gutter System along Front Eave (+Z)
    if (gutterStyle !== 'bare_eave') {
        const isHeavy = gutterStyle === 'heavy_industrial';
        const gW = L.roofW - 0.008;
        const gZ = L.slopeLen * 0.5 + (isHeavy ? 0.055 : 0.042);
        const gY = L.sheetLocalY - (isHeavy ? 0.055 : 0.048);

        const gutterPts = isHeavy
            ? [[-0.062, 0.052], [-0.062, -0.052], [0.062, -0.052], [0.062, 0.052], [0.044, 0.052], [0.044, -0.034], [-0.044, -0.034], [-0.044, 0.052]]
            : [[-0.048, 0.036], [-0.040, -0.036], [0.040, -0.036], [0.048, 0.036], [0.034, 0.036], [0.028, -0.022], [-0.028, -0.022], [-0.034, 0.036]];

        const gutterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gutterPts, gW, 0.002, { axis: 'x', cornerRadius: 0.003, bevelSegments: 1 }));
        const gutterMesh = markNamedPart(makeMesh('eave_rain_gutter', gutterGeo, isHeavy ? matFlashing : matTin));
        gutterMesh.position.set(0, gY, gZ);
        roofDeckGroup.add(gutterMesh);
        gutterGeo.dispose();

        const bracketXs = isHeavy ? [-0.82, -0.28, 0.28, 0.82] : [-0.74, 0.0, 0.74];
        const bracketGeo = makeRoundedBox(0.032, isHeavy ? 0.095 : 0.072, isHeavy ? 0.145 : 0.115, 0.006, 1, 2.5);
        for (let i = 0; i < bracketXs.length; i++) {
            const br = makeMesh(`gutter_bracket_${i + 1}`, bracketGeo, matIron);
            br.position.set(bracketXs[i], gY - 0.012, gZ - 0.042);
            roofDeckGroup.add(br);
        }
        bracketGeo.dispose();

        if (isHeavy) {
            const spoutGeo = makeLatheProfile([
                [0, -0.08], [0.034, -0.08], [0.038, 0.01], [0.046, 0.025], [0, 0.025]
            ], 10, null, 36);
            const spout = markNamedPart(makeMesh('gutter_overflow_spout', spoutGeo, matIron));
            spout.position.set(-0.68, gY - 0.045, gZ);
            roofDeckGroup.add(spout);
            spoutGeo.dispose();
        }
    }

    // 5. Industrial Caged Eave Bulkhead Lamp (Localized Night Mode Accent <= 5%)
    const lampBase = markNamedPart(makeMesh(
        'eave_lamp_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.088, 0.056, 0.012, 1, 2.6)),
        matIron
    ));
    lampBase.position.set(0.56, 0.018, L.slopeLen * 0.5 - 0.032);
    roofDeckGroup.add(lampBase);

    const lampGlassGeo = makeRoundedBox(0.104, 0.058, 0.042, 0.018, 2, 2.2);
    const lampGlass = markNamedPart(makeMesh('eave_lamp_glass', lampGlassGeo, matLampGlow, false));
    lampGlass.position.set(0.56, 0.018, L.slopeLen * 0.5 - 0.008);
    roofDeckGroup.add(lampGlass);
    lampGlassGeo.dispose();

    const cageBarGeo = makeRoundedBox(0.116, 0.012, 0.012, 0.003, 1, 2.5);
    for (const dy of [-0.018, 0.018]) {
        const bar = makeMesh(`eave_lamp_cage_${dy > 0 ? 'top' : 'bot'}`, cageBarGeo, matIron, false);
        bar.position.set(0.56, 0.018 + dy, L.slopeLen * 0.5 + 0.012);
        roofDeckGroup.add(bar);
    }
    cageBarGeo.dispose();

    // 6. Standard Modular 2.0m Sockets & Analytical Colliders (OBB for Pitched Roof)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.deckPivotY + (L.sheetLocalY + 0.03) / L.cosP, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_truss_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plateH * 0.5, (L.frontPlateZ + L.rearPlateZ) * 0.5],
        halfExtents: [1.0, L.plateH * 0.5, (L.frontPlateZ - L.rearPlateZ + L.plateD) * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_roof_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckPivotY + 0.06, 0],
        rot: [L.pitchRad, 0, 0],
        halfExtents: [1.0, 0.11, L.slopeLen * 0.5],
        layer: 'architecture'
    });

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