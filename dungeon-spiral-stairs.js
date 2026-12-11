// Asset: dungeon_spiral_stairs | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m x 2m spiral dungeon stairwell with central newel, curved ashlar shell, wrought-iron rail & sconces.

export const meta = {
    id: 'dungeon_spiral_stairs',
    name: 'Dungeon Spiral Stairs',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'vertical_traversal', 'stackable_stairwell'],
    sceneTags: ['dungeon', 'stairs', 'spiral', 'modular', 'medieval', 'fantasy', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'obsidian_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 12, min: 10, max: 14, step: 2 },
        hasIronHandrail: { type: 'boolean', group: 'structure', default: true },
        hasWallSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Spiral Stairwell',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, stepCount: 12, hasIronHandrail: true, hasWallSconces: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Stone Spiral',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, stepCount: 10, hasIronHandrail: false, hasWallSconces: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Sandstone Tower Stairs',
            values: { colorway: 'sandstone_keep', accentColor: '', wallHeight: 3.4, stepCount: 14, hasIronHandrail: true, hasWallSconces: true, nightMode: false }
        },
        night_or_state: {
            label: 'Arcane Obsidian Night',
            values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', wallHeight: 3.2, stepCount: 12, hasIronHandrail: true, hasWallSconces: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Torchlit Keep Steps',
            values: { colorway: 'sandstone_keep', accentColor: '#FF9E2C', wallHeight: 3.0, stepCount: 10, hasIronHandrail: false, hasWallSconces: true, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'stylized_treasure_chest', 'dungeon_torch_brazier', 'dungeon_iron_portcullis'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'obsidian_vault'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const stepCount = clampInt(options.stepCount, 10, 14, 12);
    const hasIronHandrail = options.hasIronHandrail !== undefined ? Boolean(options.hasIronHandrail) : true;
    const hasWallSconces = options.hasWallSconces !== undefined ? Boolean(options.hasWallSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, stepCount, hasIronHandrail, hasWallSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6E7784', trim: '#4E5562', darkStone: '#3E444F', wood: '#6A472B', iron: '#343A44', brass: '#C99B49', flame: '#FF9E2C' },
        sandstone_keep: { stone: '#C2A67C', trim: '#927856', darkStone: '#6E5A40', wood: '#784E2C', iron: '#383C44', brass: '#D4A24C', flame: '#FF9E2C' },
        obsidian_vault: { stone: '#464C59', trim: '#323744', darkStone: '#252934', wood: '#4D3729', iron: '#2A303B', brass: '#B68E4C', flame: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        tileW: 2.0,
        wallH: wallHeight,
        plinthH: 0.14,
        topLandingH: 0.14,
        dadoH: 0.36,
        corniceH: 0.18,
        rColumnBase: 0.26,
        rColumn: 0.20,
        rStepInner: 0.15,
        rStepOuter: 0.84,
        rWallInner: 0.81,
        rWallOuter: 0.97,
        rHandrail: 0.78,
        stepCount,
        spiralSpanRad: Math.PI * 1.48,
        startAngleRad: Math.PI * 0.22,
        treadH: 0.088,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_stair_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_stair_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_stair_dark', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_stair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matIron = makeMat('mat_stair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_stair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_stair_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_stair_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.fillStyle = '#2B303A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = flameHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a0 = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const a1 = ((i + 2) / 6) * Math.PI * 2 - Math.PI * 0.5;
            ctx.moveTo(cx + Math.cos(a0) * rOut * 0.64, cy + Math.sin(a0) * rOut * 0.64);
            ctx.lineTo(cx + Math.cos(a1) * rOut * 0.64, cy + Math.sin(a1) * rOut * 0.64);
        }
        ctx.stroke();
        ctx.fillStyle = flameHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.28,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.15,
        nightEmissive: flameHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_stair_stone) matByName.mat_stair_stone.color.set(p.stone);
        if (matByName.mat_stair_trim) matByName.mat_stair_trim.color.set(p.trim);
        if (matByName.mat_stair_dark) matByName.mat_stair_dark.color.set(p.darkStone);
        if (matByName.mat_stair_wood) matByName.mat_stair_wood.color.set(p.wood);
        if (matByName.mat_stair_iron) matByName.mat_stair_iron.color.set(p.iron);
        if (matByName.mat_stair_brass) matByName.mat_stair_brass.color.set(p.brass);
        if (matByName.mat_stair_flame) {
            matByName.mat_stair_flame.color.set(f);
            setDayEmissive(matByName.mat_stair_flame, f, 0.35);
            setNightEmissive(matByName.mat_stair_flame, f, 1.55);
        }
        if (matByName.mat_stair_rune_decal) {
            setDayEmissive(matByName.mat_stair_rune_decal, f, 0.15);
            setNightEmissive(matByName.mat_stair_rune_decal, f, 0.95);
        }
    });

    // 1. Seamless 2.000m x 2.000m floor plinth (flat mating faces on X & Z)
    const plinthBase = markNamedPart(makeMesh(
        'stair_plinth_base',
        makeRoundedBox(L.tileW, L.plinthH, L.tileW, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x', 'z'] }),
        matDarkStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const paverPositions = [
        [-0.48, 0.62, 0.72, 0.56],
        [0.44, 0.64, 0.76, 0.52],
        [-0.56, -0.52, 0.64, 0.64],
        [0.54, -0.54, 0.66, 0.62]
    ];
    for (let i = 0; i < paverPositions.length; i++) {
        const [px, pz, pw, pd] = paverPositions[i];
        const paver = makeMesh(
            `plinth_flagstone_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(pw, 0.026, pd, 0.008, 1, 2.5)),
            i % 2 === 0 ? matStone : matTrim
        );
        paver.position.set(px, L.plinthH + 0.004, pz);
        animGroup.add(paver);
    }

    const entrySill = markNamedPart(makeMesh(
        'entry_threshold_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(1.12, 0.044, 0.18, 0.010, 1, 2.5)),
        matTrim
    ));
    entrySill.position.set(0.06, L.plinthH + 0.012, 0.87);
    animGroup.add(entrySill);

    // 2. Central sculpted stone newel column (watertight LatheProfile)
    const colProfile = [
        [0, 0],
        [L.rColumnBase + 0.03, 0],
        [L.rColumnBase + 0.03, L.plinthH + 0.12],
        [L.rColumnBase, L.plinthH + 0.20],
        [L.rColumn + 0.02, L.plinthH + 0.30],
        [L.rColumn, L.plinthH + 0.36],
        [L.rColumn * 0.96, L.wallH - 0.34],
        [L.rColumn + 0.04, L.wallH - 0.24],
        [L.rColumnBase + 0.02, L.wallH - 0.14],
        [L.rColumnBase + 0.04, L.wallH - 0.05],
        [L.rColumnBase - 0.02, L.wallH],
        [0, L.wallH]
    ];
    const colGeo = bakeConvexEdgeHighlight(makeLatheProfile(colProfile, 12, null, 28));
    const centralNewel = markNamedPart(makeMesh('central_newel_shaft', colGeo, matStone));
    animGroup.add(centralNewel);
    colGeo.dispose();

    const bandYList = [L.plinthH + 0.34, L.wallH * 0.52, L.wallH - 0.28];
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.032], [L.rColumn + 0.022, -0.032], [L.rColumn + 0.028, -0.018],
        [L.rColumn + 0.028, 0.018], [L.rColumn + 0.022, 0.032], [0, 0.032]
    ], 12, null, 25));
    const rivetGeo = new THREE.SphereGeometry(0.014, 6, 5);
    for (let bi = 0; bi < bandYList.length; bi++) {
        const band = markNamedPart(makeMesh(`newel_iron_band_${bi + 1}`, bandGeo, matIron));
        band.position.set(0, bandYList[bi], 0);
        animGroup.add(band);
        for (let ri = 0; ri < 6; ri++) {
            const ang = (ri / 6) * Math.PI * 2;
            const rivet = makeMesh(`newel_band_rivet_${bi + 1}_${ri + 1}`, rivetGeo, matBrass, false);
            rivet.position.set(Math.cos(ang) * (L.rColumn + 0.028), bandYList[bi], Math.sin(ang) * (L.rColumn + 0.028));
            animGroup.add(rivet);
        }
    }
    bandGeo.dispose();

    const capStone = markNamedPart(makeMesh(
        'newel_capstone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.09, 0.46, 0.014, 2, 2.4)),
        matTrim
    ));
    capStone.position.set(0, L.wallH - 0.055, 0);
    capStone.rotation.y = Math.PI * 0.25;
    animGroup.add(capStone);

    // Front newel medallion plaque + circular arcane rune decal
    const plaque = markNamedPart(makeMesh(
        'newel_rune_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.24, 0.048, 0.012, 2, 2.4)),
        matTrim
    ));
    plaque.position.set(0, L.plinthH + 0.92, L.rColumn + 0.012);
    animGroup.add(plaque);
    mountSurfaceDecal('newel_rune_sigil', plaque, matRuneDecal, [0.19, 0.19], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 3. Spiral stone treads & stepped risers
    const usableRise = L.wallH - L.plinthH - L.topLandingH;
    const stepRise = usableRise / L.stepCount;
    const stepArc = L.spiralSpanRad / L.stepCount;
    const halfArc = stepArc * 0.62;
    const treadPts = [
        [L.rStepInner * Math.cos(-halfArc), L.rStepInner * Math.sin(-halfArc)],
        [L.rStepOuter * Math.cos(-halfArc), L.rStepOuter * Math.sin(-halfArc)],
        [L.rStepOuter * Math.cos(0), L.rStepOuter * Math.sin(0)],
        [L.rStepOuter * Math.cos(halfArc), L.rStepOuter * Math.sin(halfArc)],
        [L.rStepInner * Math.cos(halfArc), L.rStepInner * Math.sin(halfArc)]
    ];
    const treadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(treadPts, L.treadH, 0.012, {
        axis: 'y', cornerRadius: 0.014, bevelSegments: 2
    }));

    const riserH = Math.max(0.08, stepRise - L.treadH + 0.028);
    const riserHalfArc = stepArc * 0.50;
    const riserPts = [
        [(L.rStepInner + 0.02) * Math.cos(-riserHalfArc), (L.rStepInner + 0.02) * Math.sin(-riserHalfArc)],
        [(L.rStepOuter - 0.04) * Math.cos(-riserHalfArc), (L.rStepOuter - 0.04) * Math.sin(-riserHalfArc)],
        [(L.rStepOuter - 0.04) * Math.cos(riserHalfArc), (L.rStepOuter - 0.04) * Math.sin(riserHalfArc)],
        [(L.rStepInner + 0.02) * Math.cos(riserHalfArc), (L.rStepInner + 0.02) * Math.sin(riserHalfArc)]
    ];
    const riserGeo = makeBeveledExtrude(riserPts, riserH, 0.006, { axis: 'y', cornerRadius: 0.010, bevelSegments: 1 });

    const railPoints = [];
    const postAnchors = [];

    for (let i = 0; i < L.stepCount; i++) {
        const ang = L.startAngleRad + i * stepArc;
        const treadTopY = L.plinthH + (i + 1) * stepRise;
        const treadCenterY = treadTopY - L.treadH * 0.5;
        const jitterRoll = (rand() - 0.5) * 0.014;

        const tread = markNamedPart(makeMesh(`stair_tread_${i + 1}`, treadGeo, i % 3 === 0 ? matTrim : matStone));
        tread.position.set(0, treadCenterY, 0);
        tread.rotation.set(0, -ang, jitterRoll);
        animGroup.add(tread);

        const riser = makeMesh(`stair_riser_${i + 1}`, riserGeo, matDarkStone);
        riser.position.set(0, treadCenterY - L.treadH * 0.5 - riserH * 0.5 + 0.016, 0);
        riser.rotation.set(0, -ang, 0);
        animGroup.add(riser);

        const rx = Math.cos(ang) * L.rHandrail;
        const rz = Math.sin(ang) * L.rHandrail;
        railPoints.push([rx, treadTopY + 0.72, rz]);
        if (i === 0 || i === L.stepCount - 1 || i % 2 === 0) {
            postAnchors.push({ x: rx, z: rz, yBot: treadTopY - 0.02, yTop: treadTopY + 0.73, idx: i + 1 });
        }
    }
    treadGeo.dispose();
    riserGeo.dispose();

    // 4. Upper landing slab & sculpted stone corbel support
    const endAng = L.startAngleRad + L.spiralSpanRad;
    const landArc = 0.56;
    const landPts = [
        [L.rStepInner * Math.cos(-0.08), L.rStepInner * Math.sin(-0.08)],
        [0.95 * Math.cos(-0.08), 0.95 * Math.sin(-0.08)],
        [0.95 * Math.cos(landArc * 0.5), 0.95 * Math.sin(landArc * 0.5)],
        [0.95 * Math.cos(landArc), 0.95 * Math.sin(landArc)],
        [L.rStepInner * Math.cos(landArc), L.rStepInner * Math.sin(landArc)]
    ];
    const landGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(landPts, L.topLandingH, 0.014, {
        axis: 'y', cornerRadius: 0.014, bevelSegments: 2
    }));
    const upperLanding = markNamedPart(makeMesh('upper_landing_slab', landGeo, matTrim));
    upperLanding.position.set(0, L.wallH - L.topLandingH * 0.5, 0);
    upperLanding.rotation.y = -endAng;
    animGroup.add(upperLanding);
    landGeo.dispose();

    const corbelAngle = endAng + landArc * 0.45;
    const corbel = markNamedPart(makeMesh(
        'landing_corbel_bracket',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.28, 0.18, 0.016, 2, 2.4)),
        matDarkStone
    ));
    corbel.position.set(Math.cos(corbelAngle) * 0.44, L.wallH - L.topLandingH - 0.12, Math.sin(corbelAngle) * 0.44);
    corbel.rotation.y = -corbelAngle;
    animGroup.add(corbel);

    // 5. Curved outer retaining dungeon wall (210 deg rear/flank enclosure strictly inside |x|,|z| <= 0.985)
    const shellSegs = 7;
    const shellStart = Math.PI * 0.72;
    const shellSpan = Math.PI * 1.16;
    const segArc = shellSpan / shellSegs;
    const segHalf = segArc * 0.53;
    const wallShaftH = L.wallH - L.plinthH - L.corniceH;

    const wallPts = [
        [L.rWallInner * Math.cos(-segHalf), L.rWallInner * Math.sin(-segHalf)],
        [L.rWallOuter * Math.cos(-segHalf), L.rWallOuter * Math.sin(-segHalf)],
        [L.rWallOuter * Math.cos(segHalf), L.rWallOuter * Math.sin(segHalf)],
        [L.rWallInner * Math.cos(segHalf), L.rWallInner * Math.sin(segHalf)]
    ];
    const wallSegGeo = makeBeveledExtrude(wallPts, wallShaftH, 0.008, { axis: 'y', cornerRadius: 0.008, bevelSegments: 1 });
    const dadoPts = [
        [(L.rWallInner - 0.015) * Math.cos(-segHalf), (L.rWallInner - 0.015) * Math.sin(-segHalf)],
        [(L.rWallOuter + 0.014) * Math.cos(-segHalf), (L.rWallOuter + 0.014) * Math.sin(-segHalf)],
        [(L.rWallOuter + 0.014) * Math.cos(segHalf), (L.rWallOuter + 0.014) * Math.sin(segHalf)],
        [(L.rWallInner - 0.015) * Math.cos(segHalf), (L.rWallInner - 0.015) * Math.sin(segHalf)]
    ];
    const dadoSegGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dadoPts, L.dadoH, 0.010, { axis: 'y', cornerRadius: 0.010, bevelSegments: 1 }));
    const cornSegGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(dadoPts, L.corniceH, 0.012, { axis: 'y', cornerRadius: 0.012, bevelSegments: 2 }));

    const ashlarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.13, 0.028, 0.008, 1, 2.5));
    for (let si = 0; si < shellSegs; si++) {
        const aMid = shellStart + (si + 0.5) * segArc;
        const wSeg = markNamedPart(makeMesh(`outer_wall_seg_${si + 1}`, wallSegGeo, si % 2 === 0 ? matStone : matTrim));
        wSeg.position.set(0, L.plinthH + wallShaftH * 0.5, 0);
        wSeg.rotation.y = -aMid;
        animGroup.add(wSeg);

        const dSeg = makeMesh(`outer_dado_seg_${si + 1}`, dadoSegGeo, matDarkStone);
        dSeg.position.set(0, L.plinthH + L.dadoH * 0.5 - 0.01, 0);
        dSeg.rotation.y = -aMid;
        animGroup.add(dSeg);

        const cSeg = makeMesh(`outer_cornice_seg_${si + 1}`, cornSegGeo, matTrim);
        cSeg.position.set(0, L.wallH - L.corniceH * 0.5, 0);
        cSeg.rotation.y = -aMid;
        animGroup.add(cSeg);

        if (si === 1 || si === 3 || si === 5) {
            const ashlar = makeMesh(`outer_ashlar_relief_${si + 1}`, ashlarGeo, matDarkStone);
            const rAsh = L.rWallOuter + 0.004;
            const yAsh = L.plinthH + 0.72 + (si % 3) * 0.52;
            ashlar.position.set(Math.cos(aMid) * rAsh, Math.min(yAsh, L.wallH - 0.45), Math.sin(aMid) * rAsh);
            ashlar.rotation.y = -aMid + Math.PI * 0.5;
            animGroup.add(ashlar);
        }
    }
    wallSegGeo.dispose();
    dadoSegGeo.dispose();
    cornSegGeo.dispose();
    ashlarGeo.dispose();

    // Recessed back gothic lancet slit alcove for back_34 visual depth
    const backSlitAng = shellStart + shellSpan * 0.5;
    const slitPanel = markNamedPart(makeMesh(
        'back_lancet_alcove',
        makeRecessedPanel(0.32, 0.78, 0.09, 0.055, 0.065, 0.010, { upAxis: '+z' }),
        matDarkStone
    ));
    const rSlit = L.rWallOuter - 0.015;
    slitPanel.position.set(Math.cos(backSlitAng) * rSlit, L.wallH * 0.56, Math.sin(backSlitAng) * rSlit);
    slitPanel.rotation.y = -backSlitAng + Math.PI * 0.5;
    animGroup.add(slitPanel);

    const slitBar = makeMesh('back_lancet_iron_bar', makeRoundedBox(0.024, 0.66, 0.024, 0.006, 1, 2.6), matIron);
    slitBar.position.set(Math.cos(backSlitAng) * (rSlit + 0.018), L.wallH * 0.56, Math.sin(backSlitAng) * (rSlit + 0.018));
    slitBar.rotation.y = -backSlitAng + Math.PI * 0.5;
    animGroup.add(slitBar);

    // 6. Front stairwell entrance stone buttress piers (strictly inset |x|,|z| <= 0.985)
    const pierSpecs = [
        { tag: 'l', x: -0.82, z: 0.76, h: 1.38 },
        { tag: 'r', x: 0.82, z: 0.76, h: 1.12 }
    ];
    for (const ps of pierSpecs) {
        const pier = markNamedPart(makeMesh(
            `entry_pier_${ps.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, ps.h, 0.28, 0.014, 2, 2.5)),
            matStone
        ));
        pier.position.set(ps.x, L.plinthH + ps.h * 0.5 - 0.01, ps.z);
        animGroup.add(pier);

        const cap = makeMesh(
            `entry_pier_cap_${ps.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.08, 0.32, 0.012, 2, 2.4)),
            matTrim
        );
        cap.position.set(ps.x, L.plinthH + ps.h + 0.025, ps.z);
        animGroup.add(cap);
    }

    // 7. Optional wrought-iron spiral handrail & stanchion posts (structure knob)
    if (hasIronHandrail && railPoints.length >= 2) {
        const railGeo = bakeConvexEdgeHighlight(makeTaperedTube(railPoints, 0.026, 28, 8, { profile: 'round', capEnds: true }));
        const railMesh = markNamedPart(makeMesh('spiral_iron_handrail', railGeo, matIron));
        animGroup.add(railMesh);
        railGeo.dispose();

        const finialGeo = new THREE.SphereGeometry(0.042, 8, 6);
        const startFinial = makeMesh('handrail_finial_start', finialGeo, matBrass);
        startFinial.position.set(railPoints[0][0], railPoints[0][1] + 0.02, railPoints[0][2]);
        const endPt = railPoints[railPoints.length - 1];
        const endFinial = makeMesh('handrail_finial_end', finialGeo, matBrass);
        endFinial.position.set(endPt[0], endPt[1] + 0.02, endPt[2]);
        animGroup.add(startFinial, endFinial);
        finialGeo.dispose();

        const collarGeo = makeRoundedBox(0.056, 0.036, 0.056, 0.008, 1, 2.5);
        for (const p of postAnchors) {
            const pH = p.yTop - p.yBot;
            const post = makeMesh(`handrail_post_${p.idx}`, makeRoundedBox(0.032, pH, 0.032, 0.006, 1, 2.6), matIron);
            post.position.set(p.x, p.yBot + pH * 0.5, p.z);
            const collar = makeMesh(`handrail_collar_${p.idx}`, collarGeo, matBrass);
            collar.position.set(p.x, p.yBot + 0.035, p.z);
            animGroup.add(post, collar);
        }
        collarGeo.dispose();
    }

    // 8. Optional forged iron torch sconces + localized emissive crystals (structure knob)
    if (hasWallSconces) {
        const sconceMounts = [
            { tag: 'front', x: -0.82, y: L.plinthH + 1.46, z: 0.76, rotY: 0 },
            { tag: 'mid', x: 0.0, y: L.wallH * 0.62, z: -(L.rColumn + 0.08), rotY: Math.PI }
        ];
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.032, 0], [0.055, 0.08], [0.078, 0.14], [0.068, 0.15], [0, 0.12]
        ], 8, null, 24));
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.064, 0));

        for (const sm of sconceMounts) {
            const stem = markNamedPart(makeMesh(`sconce_stem_${sm.tag}`, makeRoundedBox(0.05, 0.16, 0.05, 0.008, 1, 2.5), matIron));
            stem.position.set(sm.x, sm.y + 0.06, sm.z);
            const cup = makeMesh(`sconce_brazier_${sm.tag}`, cupGeo, matIron);
            cup.position.set(sm.x, sm.y + 0.12, sm.z);
            const torchWood = makeMesh(`sconce_handle_${sm.tag}`, makeRoundedBox(0.038, 0.08, 0.038, 0.008, 1, 2.4), matWood);
            torchWood.position.set(sm.x, sm.y + 0.22, sm.z);
            const flame = markNamedPart(makeMesh(`sconce_flame_${sm.tag}`, flameGeo, matFlame, false));
            flame.position.set(sm.x, sm.y + 0.31, sm.z);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(stem, cup, torchWood, flame);
        }
        cupGeo.dispose();
        flameGeo.dispose();
    }
    rivetGeo.dispose();

    // 9. Standard 2m modular sockets & analytical colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0.06, L.plinthH, 0.96], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });

    addCollider({
        name: 'col_stair_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [1.0, L.plinthH * 0.5, 1.0],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_central_newel',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0],
        radius: L.rColumnBase,
        height: L.wallH,
        axis: 'y',
        layer: 'architecture'
    });
    addCollider({
        name: 'col_outer_retaining_wall',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, -0.78],
        halfExtents: [0.96, L.wallH * 0.5, 0.20],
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