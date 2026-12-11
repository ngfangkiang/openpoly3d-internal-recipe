// Asset: modular_tower_spiral_stair | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m grid-locked castle tower spiral stair with cantilevered wedge treads, helical iron railing, curved cutaway turret shell, and torch sconces.

export const meta = {
    id: 'modular_tower_spiral_stair',
    name: 'Modular Tower Spiral Stair',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'vertical_traversal', 'stackable_tower'],
    sceneTags: ['dungeon', 'tower', 'spiral', 'stair', 'modular', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floorHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 12, min: 10, max: 14, step: 2 },
        hasOuterWall: { type: 'boolean', group: 'structure', default: true },
        hasHandrail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Keep Turret Stair', values: { colorway: 'crypt_slate', accentColor: '', floorHeight: 3.0, stepCount: 12, hasOuterWall: true, hasHandrail: true, nightMode: false } },
        compact_min: { label: 'Open Low Column', values: { colorway: 'crypt_slate', accentColor: '', floorHeight: 2.6, stepCount: 10, hasOuterWall: false, hasHandrail: false, nightMode: false } },
        grand_max: { label: 'Tall Sandstone Turret', values: { colorway: 'sandstone_keep', accentColor: '', floorHeight: 3.4, stepCount: 14, hasOuterWall: true, hasHandrail: true, nightMode: false } },
        night_or_state: { label: 'Torchlit Crypt Stair', values: { colorway: 'crypt_slate', accentColor: '#FF9E2C', floorHeight: 3.0, stepCount: 12, hasOuterWall: true, hasHandrail: false, nightMode: true } },
        alt_silhouette: { label: 'Mossy Open Spiral', values: { colorway: 'mossy_ruin', accentColor: '#3FB950', floorHeight: 3.2, stepCount: 12, hasOuterWall: false, hasHandrail: true, nightMode: false } }
    },
    relatedAssets: ['modular_tower_battlement_cap', 'modular_dungeon_arch_wall', 'modular_dungeon_floor_grate', 'modular_wall_torch_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floorHeight = clamp(options.floorHeight, 2.6, 3.4, 3.0);
    const stepCount = clampInt(options.stepCount, 10, 14, 12);
    const hasOuterWall = options.hasOuterWall !== undefined ? Boolean(options.hasOuterWall) : true;
    const hasHandrail = options.hasHandrail !== undefined ? Boolean(options.hasHandrail) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, floorHeight, stepCount, hasOuterWall, hasHandrail, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#68717E', trim: '#4A515E', step: '#7B8492', wood: '#5E3D24', iron: '#343A44', brass: '#D4A24C', flame: '#FF9E2C' },
        sandstone_keep: { stone: '#C4A87E', trim: '#8E7554', step: '#D2BA94', wood: '#6E4726', iron: '#3A3E46', brass: '#DDA84F', flame: '#FF9E2C' },
        mossy_ruin: { stone: '#5F6E64', trim: '#434F47', step: '#728276', wood: '#4D3828', iron: '#2E343B', brass: '#C79B4B', flame: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        tileW: 2.0,
        floorH: floorHeight,
        baseH: 0.14,
        rNewel: 0.175,
        rNewelBase: 0.245,
        rStairOuter: 0.84,
        rWallIn: 0.855,
        rWallOut: 0.982,
        treadThick: 0.088,
        landingThick: 0.13,
        railHeight: 0.78,
        rRail: 0.785,
        startTheta: -Math.PI * 0.34,
        totalSweep: Math.PI * 1.46,
        wallCenterTheta: Math.PI * 0.52,
        wallHalfArc: Math.PI * 0.44,
        stepCount,
        hasOuterWall,
        hasHandrail
    });

    const aoTopY = L.floorH + 0.18;
    const matStone = makeMat('mat_stair_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, aoTopY], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_stair_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, aoTopY], weathering: roleProfile.weatheringPreset
    });
    const matStep = makeMat('mat_stair_tread', 'stone_mineral', {
        color: pal.step, roughness: 0.86, metalness: 0.02, aoYRange: [0, aoTopY]
    });
    const matWood = makeMat('mat_stair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_stair_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_stair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_stair_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_mason_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#3A404A';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.strokeStyle = '#E8C476';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const r = i % 2 === 0 ? rad * 0.66 : rad * 0.36;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FFF2CC';
        ctx.font = `bold ${Math.round(w * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('II', cx, cy + 2, w * 0.46);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_stair_stone) matByName.mat_stair_stone.color.set(p.stone);
        if (matByName.mat_stair_trim) matByName.mat_stair_trim.color.set(p.trim);
        if (matByName.mat_stair_tread) matByName.mat_stair_tread.color.set(p.step);
        if (matByName.mat_stair_wood) matByName.mat_stair_wood.color.set(p.wood);
        if (matByName.mat_stair_brass) matByName.mat_stair_brass.color.set(p.brass);
        if (matByName.mat_stair_flame) {
            matByName.mat_stair_flame.color.set(f);
            setDayEmissive(matByName.mat_stair_flame, f, 0.35);
            setNightEmissive(matByName.mat_stair_flame, f, 1.55);
        }
    });

    const basePlinth = markNamedPart(makeMesh(
        'stair_base_plinth',
        makeRoundedBox(L.tileW, L.baseH, L.tileW, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matTrim
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const floorDeck = markNamedPart(makeMesh(
        'stair_floor_deck',
        makeRoundedBox(L.tileW - 0.08, 0.036, L.tileW - 0.08, 0.008, 1, 2.5),
        matStone
    ));
    floorDeck.position.set(0, L.baseH + 0.012, 0);
    animGroup.add(floorDeck);

    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.24, 0.20, 0.014, 1, 2.5));
    const cornerCoords = [[-0.86, 0.86], [0.86, 0.86], [-0.86, -0.86], [0.86, -0.86]];
    for (let i = 0; i < cornerCoords.length; i++) {
        const [cx, cz] = cornerCoords[i];
        const b = makeMesh(`plinth_corner_bollard_${i + 1}`, bollardGeo, matTrim);
        b.position.set(cx, L.baseH + 0.11, cz);
        animGroup.add(b);
    }
    bollardGeo.dispose();

    const plaqueStone = markNamedPart(makeMesh(
        'mason_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.24, 0.08, 0.012, 1, 2.5)),
        matTrim
    ));
    plaqueStone.position.set(-0.86, L.baseH + 0.13, 0.93);
    animGroup.add(plaqueStone);
    mountSurfaceDecal('mason_crest_decal', plaqueStone, crestDecalMat, [0.18, 0.18], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const newelTopY = L.floorH + 0.02;
    const newelGeo = makeLatheProfile([
        [0, L.baseH - 0.02],
        [L.rNewelBase, L.baseH - 0.02],
        [L.rNewelBase, L.baseH + 0.14],
        [L.rNewel + 0.032, L.baseH + 0.22],
        [L.rNewel, L.baseH + 0.30],
        [L.rNewel, newelTopY - 0.22],
        [L.rNewel + 0.042, newelTopY - 0.12],
        [L.rNewelBase + 0.015, newelTopY - 0.03],
        [L.rNewelBase + 0.015, newelTopY],
        [0, newelTopY]
    ], 16, null, 38);
    const newelCol = markNamedPart(makeMesh('newel_column_core', newelGeo, matStone));
    animGroup.add(newelCol);
    newelGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, newelTopY - 0.01],
        [0.14, newelTopY - 0.01],
        [0.12, newelTopY + 0.05],
        [0.085, newelTopY + 0.11],
        [0.025, newelTopY + 0.155],
        [0, newelTopY + 0.165]
    ], 12, null, 35);
    const newelFinial = markNamedPart(makeMesh('newel_top_finial', finialGeo, matBrass));
    animGroup.add(newelFinial);
    finialGeo.dispose();

    const ringBandGeo = new THREE.TorusGeometry(L.rNewel + 0.012, 0.018, 6, 16);
    ringBandGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
        const bandY = L.baseH + 0.55 + i * ((L.floorH - L.baseH - 0.95) * 0.5);
        const band = makeMesh(`newel_iron_band_${i + 1}`, ringBandGeo, matIron);
        band.position.set(0, bandY, 0);
        animGroup.add(band);
    }
    ringBandGeo.dispose();

    const usableH = L.floorH - L.baseH - L.landingThick;
    const stepRise = usableH / L.stepCount;
    const stepArc = L.totalSweep / L.stepCount;
    const halfWedge = stepArc * 0.56;
    const rInEmbed = L.rNewel - 0.042;
    const rOutStep = L.rStairOuter;
    const wedgePts = [
        [rInEmbed * Math.cos(-halfWedge), rInEmbed * Math.sin(-halfWedge)],
        [rOutStep * Math.cos(-halfWedge), rOutStep * Math.sin(-halfWedge)],
        [rOutStep, 0],
        [rOutStep * Math.cos(halfWedge), rOutStep * Math.sin(halfWedge)],
        [rInEmbed * Math.cos(halfWedge), rInEmbed * Math.sin(halfWedge)],
        [rInEmbed, 0]
    ];
    const treadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.treadThick, 0.010, {
        axis: 'y', cornerRadius: 0.010, bevelSegments: 2
    }));
    const corbelGeo = makeRoundedBox(rOutStep - L.rNewel - 0.08, 0.056, 0.078, 0.010, 1, 2.5);

    const railPoints = [];
    const balusterBases = [];
    for (let i = 0; i < L.stepCount; i++) {
        const theta = L.startTheta + (i + 0.5) * stepArc;
        const treadTopY = L.baseH + (i + 1) * stepRise;
        const treadCenterY = treadTopY - L.treadThick * 0.5;
        const microTilt = (rand() - 0.5) * 0.018;

        const tread = makeMesh(`spiral_tread_${i + 1}`, treadGeo, matStep);
        tread.position.set(0, treadCenterY, 0);
        tread.rotation.set(0, theta, microTilt);
        animGroup.add(tread);

        const rCorb = (L.rNewel + rOutStep - 0.08) * 0.5;
        const corbel = makeMesh(`tread_corbel_${i + 1}`, corbelGeo, matTrim);
        corbel.position.set(rCorb * Math.cos(theta), treadTopY - L.treadThick - 0.018, -rCorb * Math.sin(theta));
        corbel.rotation.set(0, theta, 0);
        animGroup.add(corbel);

        const bx = L.rRail * Math.cos(theta);
        const bz = -L.rRail * Math.sin(theta);
        railPoints.push([bx, treadTopY + L.railHeight, bz]);
        balusterBases.push([bx, treadTopY, bz]);
    }
    treadGeo.dispose();
    corbelGeo.dispose();

    const landingTheta = L.startTheta + L.totalSweep + 0.24;
    const landingHalfArc = 0.34;
    const landPts = [
        [rInEmbed * Math.cos(-landingHalfArc), rInEmbed * Math.sin(-landingHalfArc)],
        [0.91 * Math.cos(-landingHalfArc), 0.91 * Math.sin(-landingHalfArc)],
        [0.93, 0],
        [0.91 * Math.cos(landingHalfArc), 0.91 * Math.sin(landingHalfArc)],
        [rInEmbed * Math.cos(landingHalfArc), rInEmbed * Math.sin(landingHalfArc)],
        [rInEmbed, 0]
    ];
    const landingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(landPts, L.landingThick, 0.012, {
        axis: 'y', cornerRadius: 0.012, bevelSegments: 2
    }));
    const topLanding = markNamedPart(makeMesh('top_landing_slab', landingGeo, matTrim));
    topLanding.position.set(0, L.floorH - L.landingThick * 0.5, 0);
    topLanding.rotation.y = landingTheta;
    animGroup.add(topLanding);
    landingGeo.dispose();

    const landTopX = L.rRail * Math.cos(landingTheta);
    const landTopZ = -L.rRail * Math.sin(landingTheta);
    railPoints.push([landTopX, L.floorH + L.railHeight * 0.85, landTopZ]);

    if (L.hasHandrail) {
        const railGeo = makeTaperedTube(railPoints, 0.028, {
            tubularSeg: 32, radialSeg: 8, profile: 'round', capEnds: true
        });
        const handrail = markNamedPart(makeMesh('spiral_iron_handrail', railGeo, matIron));
        animGroup.add(handrail);
        railGeo.dispose();

        for (let i = 0; i < balusterBases.length; i++) {
            const pBot = balusterBases[i];
            const pTop = railPoints[i];
            makeStrutBetween(
                `handrail_baluster_${i + 1}`,
                [pBot[0], pBot[1] - 0.016, pBot[2]],
                [pTop[0], pTop[1] + 0.012, pTop[2]],
                [0.016, 0.014],
                matIron,
                { radialSeg: 6, parent: animGroup }
            );
        }

        const startPostBase = balusterBases[0];
        const startPost = markNamedPart(makeMesh(
            'handrail_starter_post',
            makeRoundedBox(0.072, L.railHeight + 0.10, 0.072, 0.010, 1, 2.5),
            matIron
        ));
        startPost.position.set(startPostBase[0], startPostBase[1] + L.railHeight * 0.5 + 0.02, startPostBase[2]);
        animGroup.add(startPost);

        const starterKnob = makeMesh('handrail_starter_knob', new THREE.OctahedronGeometry(0.052, 1), matBrass);
        starterKnob.position.set(startPostBase[0], startPostBase[1] + L.railHeight + 0.09, startPostBase[2]);
        animGroup.add(starterKnob);
    }

    const buildArcPts = (rIn, rOut, halfArc, segs) => {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const a = -halfArc + (i / segs) * halfArc * 2;
            pts.push([rOut * Math.cos(a), rOut * Math.sin(a)]);
        }
        for (let i = segs; i >= 0; i--) {
            const a = -halfArc + (i / segs) * halfArc * 2;
            pts.push([rIn * Math.cos(a), rIn * Math.sin(a)]);
        }
        return pts;
    };

    if (L.hasOuterWall) {
        const wallArcSegs = 12;
        const dadoH = 0.44;
        const corniceH = 0.20;
        const shaftH = L.floorH - L.baseH - dadoH - corniceH;

        const dadoArcGeo = makeBeveledExtrude(buildArcPts(L.rWallIn, L.rWallOut, L.wallHalfArc, wallArcSegs), dadoH, 0.010, { axis: 'y', bevelSegments: 1 });
        const wallDado = markNamedPart(makeMesh('tower_wall_dado', dadoArcGeo, matTrim));
        wallDado.position.set(0, L.baseH + dadoH * 0.5, 0);
        wallDado.rotation.y = L.wallCenterTheta;
        animGroup.add(wallDado);
        dadoArcGeo.dispose();

        const shaftArcGeo = makeBeveledExtrude(buildArcPts(L.rWallIn + 0.008, L.rWallOut - 0.010, L.wallHalfArc, wallArcSegs), shaftH + 0.016, 0.008, { axis: 'y', bevelSegments: 1 });
        const wallShaft = markNamedPart(makeMesh('tower_wall_shaft', shaftArcGeo, matStone));
        wallShaft.position.set(0, L.baseH + dadoH + shaftH * 0.5, 0);
        wallShaft.rotation.y = L.wallCenterTheta;
        animGroup.add(wallShaft);
        shaftArcGeo.dispose();

        const corniceArcGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buildArcPts(L.rWallIn - 0.006, L.rWallOut, L.wallHalfArc, wallArcSegs), corniceH, 0.012, { axis: 'y', bevelSegments: 2 }));
        const wallCornice = markNamedPart(makeMesh('tower_wall_cornice', corniceArcGeo, matTrim));
        wallCornice.position.set(0, L.floorH - corniceH * 0.5, 0);
        wallCornice.rotation.y = L.wallCenterTheta;
        animGroup.add(wallCornice);
        corniceArcGeo.dispose();

        const ashlarGeo = makeRoundedBox(0.032, 0.14, 0.22, 0.008, 1, 2.5);
        const ashlarAngles = [0.28, 0.42, 0.62, 0.78, 0.35, 0.70];
        const ashlarFracs = [0.32, 0.68, 0.42, 0.58, 0.78, 0.28];
        for (let i = 0; i < ashlarAngles.length; i++) {
            const a = ashlarAngles[i] * Math.PI;
            const ay = L.baseH + dadoH + shaftH * ashlarFracs[i];
            const block = makeMesh(`tower_wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
            block.position.set((L.rWallOut - 0.004) * Math.cos(a), ay, -(L.rWallOut - 0.004) * Math.sin(a));
            block.rotation.y = a;
            animGroup.add(block);
        }
        ashlarGeo.dispose();

        const slitTheta = L.wallCenterTheta;
        const slitY = L.baseH + dadoH + shaftH * 0.52;
        const rSlit = L.rWallOut - 0.006;
        const slitFrame = markNamedPart(makeMesh(
            'tower_arrow_slit_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.72, 0.22, 0.010, 1, 2.5)),
            matTrim
        ));
        slitFrame.position.set(rSlit * Math.cos(slitTheta), slitY, -rSlit * Math.sin(slitTheta));
        slitFrame.rotation.y = slitTheta;
        animGroup.add(slitFrame);

        const slitSlot = makeMesh('tower_arrow_slit_recess', makeRoundedBox(0.068, 0.54, 0.065, 0.006, 1, 2.4), matIron);
        slitSlot.position.set((rSlit + 0.006) * Math.cos(slitTheta), slitY, -(rSlit + 0.006) * Math.sin(slitTheta));
        slitSlot.rotation.y = slitTheta;
        animGroup.add(slitSlot);
    }

    const sconceSpecs = [
        { tag: 'low', theta: -Math.PI * 0.5, r: L.rNewel + 0.045, y: L.baseH + 1.18 },
        { tag: 'high', theta: Math.PI * 0.16, r: L.rNewel + 0.045, y: L.floorH - 0.74 }
    ];
    const cupGeo = makeLatheProfile([
        [0, 0], [0.022, 0], [0.026, 0.05], [0.056, 0.11], [0.048, 0.125], [0, 0.11]
    ], 10, null, 35);
    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));

    for (const sc of sconceSpecs) {
        const sx = sc.r * Math.cos(sc.theta);
        const sz = -sc.r * Math.sin(sc.theta);
        const dx = Math.cos(sc.theta);
        const dz = -Math.sin(sc.theta);

        const mount = makeMesh(`sconce_mount_${sc.tag}`, makeRoundedBox(0.075, 0.14, 0.065, 0.008, 1, 2.5), matIron);
        mount.position.set(sx - dx * 0.02, sc.y, sz - dz * 0.02);
        mount.rotation.y = sc.theta;
        animGroup.add(mount);

        const handle = makeMesh(`sconce_handle_${sc.tag}`, makeRoundedBox(0.036, 0.14, 0.036, 0.008, 1, 2.5), matWood);
        handle.position.set(sx + dx * 0.045, sc.y + 0.02, sz + dz * 0.045);
        animGroup.add(handle);

        const cup = makeMesh(`sconce_cup_${sc.tag}`, cupGeo, matIron);
        cup.position.set(sx + dx * 0.045, sc.y + 0.06, sz + dz * 0.045);
        animGroup.add(cup);

        const flame = makeMesh(`sconce_flame_${sc.tag}`, flameGeo, matFlame, false);
        flame.position.set(sx + dx * 0.045, sc.y + 0.21, sz + dz * 0.045);
        animGroup.add(flame);
    }
    cupGeo.dispose();
    flameGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.floorH, 0], [0, 0, 0], { accepts: ['modular_wall'] });

    addCollider({
        name: 'col_newel_column',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.floorH * 0.5, 0],
        radius: L.rNewelBase,
        height: L.floorH,
        axis: 'y',
        layer: 'architecture'
    });
    addAutoCollider(animGroup, { name: 'col_stair_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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