// Asset: dungeon_dart_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.0m modular dungeon dart trap wall with hinged armored shutter, sliding dart breech & rear tension gearbox.

export const meta = {
    id: 'dungeon_dart_wall',
    name: 'Dungeon Dart Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'kinetic_dart_trap', 'tiling_wall'],
    sceneTags: ['dungeon', 'wall', 'modular', 'trap', 'dart', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_tomb', 'obsidian_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        dartRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasCarvedFace: { type: 'boolean', group: 'structure', default: true },
        triggered: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Armed Crypt Dart Wall',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, dartRows: 3, hasCarvedFace: true, triggered: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Trap Wall',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, dartRows: 2, hasCarvedFace: false, triggered: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Fired Tomb Battery',
            values: { colorway: 'sandstone_tomb', accentColor: '', wallHeight: 3.4, dartRows: 4, hasCarvedFace: true, triggered: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Night Trigger',
            values: { colorway: 'obsidian_vault', accentColor: '#FF3B6B', wallHeight: 3.2, dartRows: 3, hasCarvedFace: true, triggered: 0.5, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sandstone Four-Row Volley',
            values: { colorway: 'sandstone_tomb', accentColor: '#00E5FF', wallHeight: 2.8, dartRows: 4, hasCarvedFace: false, triggered: 0.75, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_pressure_plate', 'dungeon_spike_floor', 'dungeon_spike_corridor', 'dungeon_torch_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_tomb', 'obsidian_vault'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const dartRows = clampInt(options.dartRows, 2, 4, 3);
    const hasCarvedFace = options.hasCarvedFace !== undefined ? Boolean(options.hasCarvedFace) : true;
    const triggered = clamp(options.triggered, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, dartRows, hasCarvedFace, triggered, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#68717E', trim: '#4A515E', iron: '#353C46', bronze: '#C89646', dartWood: '#6B4628', glow: '#3FB950' },
        sandstone_tomb: { stone: '#C2A67C', trim: '#8F7655', iron: '#3E3B39', bronze: '#D4A24C', dartWood: '#5E3B22', glow: '#FF9E2C' },
        obsidian_vault: { stone: '#464A57', trim: '#2E323D', iron: '#282D36', bronze: '#B57F42', dartWood: '#4B3222', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.38,
        corniceH: 0.22,
        alcoveW: 1.04,
        alcoveH: 1.32,
        alcoveBotY: 0.62,
        alcoveTopY: 1.94,
        alcoveCenterY: 1.28,
        sidePierW: 0.48,
        headerH: wallHeight - 0.22 - 1.94,
        rBarrel: 0.038,
        rDart: 0.017,
        rDrum: 0.14,
        rRivet: 0.016,
        dartRows,
        hasCarvedFace
    });

    const smooth = roleProfile.smoothness || 2.55;
    const matStone = makeMat('mat_dart_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_dart_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matIron = makeMat('mat_dart_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBronze = makeMat('mat_dart_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDartWood = makeMat('mat_dart_wood', 'wood_natural', {
        color: pal.dartWood, roughness: 0.72, metalness: 0.02
    });
    const matRuneGlow = makeMat('mat_dart_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const shutterDecalMat = makeCanvasDecal('decal_trap_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.strokeStyle = 'rgba(212,162,76,0.55)';
        ctx.lineWidth = 5;
        ctx.strokeRect(46, 46, w - 92, h - 92);

        const cx = w * 0.5;
        const cy = h * 0.44;
        ctx.strokeStyle = '#E6B85C';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 115);
        ctx.lineTo(cx + 105, cy + 70);
        ctx.lineTo(cx - 105, cy + 70);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = '#E6B85C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - 68);
        ctx.lineTo(cx + 18, cy + 12);
        ctx.lineTo(cx, cy - 2);
        ctx.lineTo(cx - 18, cy + 12);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.arc(cx, cy + 38, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WARD IV', cx, h * 0.80, w - 120);
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.35,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dart_stone) matByName.mat_dart_stone.color.set(p.stone);
        if (matByName.mat_dart_trim) matByName.mat_dart_trim.color.set(p.trim);
        if (matByName.mat_dart_iron) matByName.mat_dart_iron.color.set(p.iron);
        if (matByName.mat_dart_bronze) matByName.mat_dart_bronze.color.set(p.bronze);
        if (matByName.mat_dart_wood) matByName.mat_dart_wood.color.set(p.dartWood);
        if (matByName.mat_dart_glow) {
            matByName.mat_dart_glow.color.set(g);
            setDayEmissive(matByName.mat_dart_glow, g, 0.28);
            setNightEmissive(matByName.mat_dart_glow, g, 1.65);
        }
        if (matByName.decal_trap_crest) {
            setDayEmissive(matByName.decal_trap_crest, '#000000', 0.0);
            setNightEmissive(matByName.decal_trap_crest, g, 0.55);
        }
    });

    // Primary 2.000m flat-mating masonry courses (non-overlapping in Y/X, shared aoYRange)
    const lowerCourse = markNamedPart(makeMesh(
        'wall_lower_course',
        makeRoundedBox(L.wallW, L.alcoveBotY, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    lowerCourse.position.set(0, L.alcoveBotY * 0.5, 0);
    animGroup.add(lowerCourse);

    const pierGeo = makeRoundedBox(L.sidePierW, L.alcoveH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), L.alcoveCenterY, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const upperCourse = markNamedPart(makeMesh(
        'wall_upper_course',
        makeRoundedBox(L.wallW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    upperCourse.position.set(0, L.alcoveTopY + L.headerH * 0.5, 0);
    animGroup.add(upperCourse);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Inset dado moldings (|x| <= 0.992m to guarantee zero inter-tile Z-fighting)
    const dadoGeo = makeRoundedBox(L.wallW - 0.016, L.dadoH, 0.036, 0.010, 1, smooth);
    const dadoFront = makeMesh('wall_dado_front', dadoGeo, matTrim);
    dadoFront.position.set(0, L.dadoH * 0.5, L.wallD * 0.5 + 0.010);
    const dadoBack = makeMesh('wall_dado_back', dadoGeo, matTrim);
    dadoBack.position.set(0, L.dadoH * 0.5, -L.wallD * 0.5 - 0.010);
    animGroup.add(dadoFront, dadoBack);
    dadoGeo.dispose();

    // Central recessed trap alcove
    const trapAlcove = markNamedPart(makeMesh(
        'trap_alcove_bay',
        makeRecessedPanel(L.alcoveW, L.alcoveH, L.wallD, 0.075, 0.22, 0.010, { upAxis: '+z' }),
        matTrim
    ));
    trapAlcove.position.set(0, L.alcoveCenterY, 0);
    trapAlcove.userData.aoOccluder = false;
    animGroup.add(trapAlcove);

    // Flanking stone pilasters, iron corner clamps, sill & lintel
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.alcoveH + 0.16, 0.068, 0.012, 1, smooth));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.065, 0.082, 0.008, 1, 2.7));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.alcoveW * 0.5 + 0.07);
        const pil = markNamedPart(makeMesh(`trap_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(px, L.alcoveCenterY, L.wallD * 0.5 + 0.022);
        animGroup.add(pil);

        for (const [ci, cy] of [[1, L.alcoveBotY + 0.16], [2, L.alcoveTopY - 0.16]]) {
            const ironClamp = makeMesh(`pilaster_clamp_${tag}_${ci}`, clampGeo, matIron);
            ironClamp.position.set(px, cy, L.wallD * 0.5 + 0.024);
            animGroup.add(ironClamp);
        }
    }
    pilasterGeo.dispose();
    clampGeo.dispose();

    const trapSill = markNamedPart(makeMesh(
        'trap_sill_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.34, 0.085, 0.095, 0.012, 1, smooth)),
        matTrim
    ));
    trapSill.position.set(0, L.alcoveBotY - 0.032, L.wallD * 0.5 + 0.032);
    animGroup.add(trapSill);

    const trapLintel = markNamedPart(makeMesh(
        'trap_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.38, 0.11, 0.105, 0.014, 1, smooth)),
        matTrim
    ));
    trapLintel.position.set(0, L.alcoveTopY + 0.048, L.wallD * 0.5 + 0.036);
    animGroup.add(trapLintel);

    // Keystone & always-present localized trigger rune
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.10, 0.10], [0.10, 0.10], [0.065, -0.10], [-0.065, -0.10]],
        0.09, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('trap_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.alcoveTopY + 0.055, L.wallD * 0.5 + 0.058);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const triggerGem = makeMesh('trap_keystone_rune', makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matRuneGlow, false);
    triggerGem.position.set(0, L.alcoveTopY + 0.055, L.wallD * 0.5 + 0.106);
    animGroup.add(triggerGem);

    // Deterministic anti-tiling ashlar relief blocks inboard of |x| <= 0.88m
    const ashlarSpecs = [
        [-0.79, 0.88, L.wallD * 0.5 + 0.008],
        [0.78, 1.32, L.wallD * 0.5 + 0.008],
        [-0.76, 2.24, L.wallD * 0.5 + 0.008],
        [0.74, 2.38, L.wallD * 0.5 + 0.008],
        [-0.78, 1.15, -L.wallD * 0.5 - 0.008],
        [0.76, 1.82, -L.wallD * 0.5 - 0.008]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.022, 0.007, 1, smooth);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const blk = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        blk.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        blk.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(blk);
    }
    ashlarGeo.dispose();

    // Articulated sliding dart carriage (prismatic_slide along +Z)
    const carriagePivot = markNamedPart(mountPivotAtLocal('dart_carriage_pivot', animGroup, [0, L.alcoveCenterY, -0.02], {
        role: 'dart_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, 0.22] }, defaultOpenRatio: triggered
    }));
    const carriageOff = makeOffsetGroup(carriagePivot, 'dart_carriage_offset', [0, 0, 0], [0, 0, triggered * 0.20]);

    const breechPlate = markNamedPart(makeMesh(
        'dart_breech_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW - 0.16, L.alcoveH - 0.16, 0.06, 0.010, 1, 2.6)),
        matIron
    ));
    breechPlate.position.set(0, 0, 0);
    carriageOff.add(breechPlate);

    const railGeo = makeRoundedBox(L.alcoveW - 0.22, 0.034, 0.072, 0.006, 1, 2.7);
    for (const [ri, ry] of [[1, (L.alcoveH - 0.26) * 0.5], [2, -(L.alcoveH - 0.26) * 0.5]]) {
        const rail = makeMesh(`breech_bronze_rail_${ri}`, railGeo, matBronze);
        rail.position.set(0, ry, 0.008);
        carriageOff.add(rail);
    }
    railGeo.dispose();

    // Dart barrels + watertight lathe darts (dartRows x 3 columns)
    const barrelGeo = new THREE.CylinderGeometry(L.rBarrel, L.rBarrel * 1.12, 0.11, 10);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelRingGeo = new THREE.TorusGeometry(L.rBarrel * 1.04, 0.009, 6, 10);
    const dartGeo = makeLatheProfile([
        [0, 0.0],
        [L.rDart * 1.25, 0.008],
        [L.rDart * 0.55, 0.035],
        [L.rDart * 0.55, 0.14],
        [L.rDart * 1.15, 0.165],
        [0, 0.235]
    ], 8);
    dartGeo.rotateX(Math.PI * 0.5);

    const colXs = [-0.27, 0.0, 0.27];
    const rowSpan = L.alcoveH - 0.42;
    for (let r = 0; r < L.dartRows; r++) {
        const t = L.dartRows === 1 ? 0.5 : r / (L.dartRows - 1);
        const ry = -rowSpan * 0.5 + t * rowSpan;
        for (let c = 0; c < colXs.length; c++) {
            const cx = colXs[c];
            const barrel = makeMesh(`dart_barrel_${r + 1}_${c + 1}`, barrelGeo, matIron);
            barrel.position.set(cx, ry, 0.055);
            carriageOff.add(barrel);

            const muzzleRing = makeMesh(`dart_muzzle_${r + 1}_${c + 1}`, barrelRingGeo, matBronze);
            muzzleRing.position.set(cx, ry, 0.106);
            carriageOff.add(muzzleRing);

            const dart = makeMesh(`dart_bolt_${r + 1}_${c + 1}`, dartGeo, matDartWood);
            dart.position.set(cx, ry, 0.01 + triggered * 0.08);
            carriageOff.add(dart);
        }
    }
    barrelGeo.dispose();
    barrelRingGeo.dispose();
    dartGeo.dispose();

    // Articulated armored trap shutter hinged at upper alcove rim (opens outward/upward around -X)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.alcoveTopY - 0.05, L.wallD * 0.5 + 0.015], {
        role: 'trap_shutter', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-90, 0] }, defaultOpenRatio: triggered
    }));
    const shutterOff = makeOffsetGroup(lidPivot, 'shutter_open_offset', { rot: [-triggered * 1.32, 0, 0] });

    const shutterW = L.alcoveW - 0.08;
    const shutterH = L.alcoveH - 0.12;
    const shutterPanel = markNamedPart(makeMesh(
        'trap_shutter_panel',
        bakeConvexEdgeHighlight(makeRoundedBox(shutterW, shutterH, 0.044, 0.010, 1, 2.6)),
        matIron
    ));
    shutterPanel.position.set(0, -shutterH * 0.5, 0.022);
    shutterOff.add(shutterPanel);

    mountSurfaceDecal('shutter_warning_crest', shutterPanel, shutterDecalMat, [shutterW * 0.66, shutterW * 0.66], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02]
    });

    const shutterBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(shutterW + 0.02, 0.064, 0.058, 0.008, 1, 2.7));
    for (const [bi, by] of [[1, -0.09], [2, -shutterH + 0.09]]) {
        const band = makeMesh(`shutter_bronze_band_${bi}`, shutterBandGeo, matBronze);
        band.position.set(0, by, 0.022);
        shutterOff.add(band);
    }
    shutterBandGeo.dispose();

    const hingeKnuckleGeo = new THREE.CylinderGeometry(0.026, 0.026, 0.11, 8);
    hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const knuckle = makeMesh(`shutter_hinge_${tag}`, hingeKnuckleGeo, matBronze);
        knuckle.position.set(sgn * (shutterW * 0.36), 0, 0.018);
        shutterOff.add(knuckle);
    }
    hingeKnuckleGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 6, 5);
    for (const rx of [-shutterW * 0.42, shutterW * 0.42]) {
        for (const ry of [-0.09, -shutterH + 0.09]) {
            const riv = makeMesh(`shutter_rivet_${rx > 0 ? 'l' : 'r'}_${ry > -0.5 ? 't' : 'b'}`, rivetGeo, matBronze);
            riv.position.set(rx, ry, 0.052);
            shutterOff.add(riv);
        }
    }
    rivetGeo.dispose();

    // Carved Guardian Relief Mask + Flanking Warning Sconces (structure toggle)
    if (L.hasCarvedFace) {
        const faceY = Math.min(L.wallH - L.corniceH - 0.24, L.alcoveTopY + 0.34);
        const maskPlate = markNamedPart(makeMesh(
            'guardian_mask_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.32, 0.085, 0.020, 2, 2.4)),
            matTrim
        ));
        maskPlate.position.set(0, faceY, L.wallD * 0.5 + 0.036);
        animGroup.add(maskPlate);

        const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.085, 0.10, 0.014, 1, 2.6));
        const brow = makeMesh('guardian_brow_ridge', browGeo, matTrim);
        brow.position.set(0, faceY + 0.11, L.wallD * 0.5 + 0.048);
        animGroup.add(brow);
        browGeo.dispose();

        const noseGeo = makeBeveledExtrude([[0, 0.08], [0.055, -0.06], [-0.055, -0.06]], 0.075, 0.008, { axis: 'z', cornerRadius: 0.008 });
        const nose = makeMesh('guardian_nose_crest', noseGeo, matBronze);
        nose.position.set(0, faceY - 0.01, L.wallD * 0.5 + 0.066);
        animGroup.add(nose);
        noseGeo.dispose();

        const eyeGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));
        const fangGeo = new THREE.ConeGeometry(0.022, 0.075, 6);
        fangGeo.rotateX(Math.PI);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const eye = makeMesh(`guardian_eye_${tag}`, eyeGeo, matRuneGlow, false);
            eye.position.set(sgn * 0.115, faceY + 0.03, L.wallD * 0.5 + 0.082);
            const fang = makeMesh(`guardian_fang_${tag}`, fangGeo, matBronze);
            fang.position.set(sgn * 0.085, faceY - 0.135, L.wallD * 0.5 + 0.068);
            animGroup.add(eye, fang);

            const sconce = makeMesh(`warning_sconce_${tag}`, makeRoundedBox(0.085, 0.16, 0.095, 0.012, 1, 2.6), matIron);
            sconce.position.set(sgn * 0.78, 1.66, L.wallD * 0.5 + 0.038);
            const gem = makeMesh(`warning_gem_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.042, 0)), matRuneGlow, false);
            gem.position.set(sgn * 0.78, 1.79, L.wallD * 0.5 + 0.055);
            animGroup.add(sconce, gem);
        }
        eyeGeo.dispose();
        fangGeo.dispose();
    }

    // Back-3/4 Polish: Rear Spring-Tension Gearbox & Maintenance Hatch on -Z
    const rearHousing = markNamedPart(makeMesh(
        'rear_gearbox_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.88, 0.12, 0.016, 1, 2.6)),
        matIron
    ));
    rearHousing.position.set(0, L.alcoveCenterY, -L.wallD * 0.5 - 0.045);
    animGroup.add(rearHousing);

    const drumGeo = new THREE.CylinderGeometry(L.rDrum, L.rDrum, 0.11, 12);
    drumGeo.rotateX(Math.PI * 0.5);
    const tensionDrum = markNamedPart(makeMesh('rear_tension_drum', drumGeo, matBronze));
    tensionDrum.position.set(0, L.alcoveCenterY + 0.10, -L.wallD * 0.5 - 0.115);
    animGroup.add(tensionDrum);
    drumGeo.dispose();

    const crankArm = makeStrutBetween(
        'rear_winding_crank',
        [0, L.alcoveCenterY + 0.10, -L.wallD * 0.5 - 0.16],
        [0.18, L.alcoveCenterY - 0.06, -L.wallD * 0.5 - 0.16],
        0.022, matIron, { embed: 0.015, parent: animGroup }
    );
    const crankGrip = makeMesh('rear_crank_handle', new THREE.CylinderGeometry(0.020, 0.020, 0.085, 8), matDartWood);
    crankGrip.rotation.x = Math.PI * 0.5;
    crankGrip.position.set(0.18, L.alcoveCenterY - 0.06, -L.wallD * 0.5 - 0.205);
    animGroup.add(crankGrip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `rear_brace_${tag}`,
            [sgn * 0.34, L.alcoveCenterY - 0.38, -L.wallD * 0.5 - 0.05],
            [sgn * 0.58, L.dadoH - 0.06, -L.wallD * 0.5 - 0.01],
            0.024, matIron, { embed: 0.02, parent: animGroup }
        );
    }

    // Standard 2m modular snap sockets + kinetic muzzle & wall mount sockets
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('vfx_muzzle', carriageOff, [0, 0, 0.14], [0, 0, 0], { accepts: ['vfx_muzzle', 'projectile'] });
    addSocket('wall_mount', animGroup, [0, L.wallH - L.corniceH - 0.16, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // Analytical colliders
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shutterOff, { name: 'col_trap_shutter', type: 'box', parentNode: lidPivot, layer: 'mechanism' });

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