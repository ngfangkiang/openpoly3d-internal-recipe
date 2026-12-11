// Asset: double_wooden_barn_doors | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked modular barn wall with recessed vestibule, dual outward-hinged plank doors, configurable X/Z/arched timber bracing, forged iron strap hardware, and optional gooseneck lantern + lintel nameplate.
// Rig: hinge_mechanism (door_l_pivot Y[-115..0], door_r_pivot Y[0..115]) with zeroed rest pose and openAmount offset groups.

export const meta = {
    id: 'double_wooden_barn_doors',
    name: 'Double Wooden Barn Doors',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_double_door', 'tiling_wall'],
    sceneTags: ['barn', 'door', 'wood', 'double_door', 'farm', 'modular', 'rustic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red_barn', options: ['classic_red_barn', 'weathered_oak', 'charcoal_timber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        braceStyle: { type: 'select', group: 'structure', default: 'x_brace', options: ['x_brace', 'z_brace', 'arched_cross'] },
        hasLanternAndTrack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classic Red Barn',
            values: { colorway: 'classic_red_barn', accentColor: '', wallHeight: 3.0, braceStyle: 'x_brace', hasLanternAndTrack: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Oak Z-Brace',
            values: { colorway: 'weathered_oak', accentColor: '', wallHeight: 2.6, braceStyle: 'z_brace', hasLanternAndTrack: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Open Arch Barn',
            values: { colorway: 'classic_red_barn', accentColor: '', wallHeight: 3.4, braceStyle: 'arched_cross', hasLanternAndTrack: true, openAmount: 0.75, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Timber Night',
            values: { colorway: 'charcoal_timber', accentColor: '#FF9E2C', wallHeight: 3.0, braceStyle: 'z_brace', hasLanternAndTrack: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Weathered Arched Entry',
            values: { colorway: 'weathered_oak', accentColor: '#FFD166', wallHeight: 3.2, braceStyle: 'arched_cross', hasLanternAndTrack: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['timber_barn_wall', 'wooden_fence_gate', 'hay_bale_stack', 'farm_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red_barn', 'weathered_oak', 'charcoal_timber'], 'classic_red_barn');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const braceStyle = pick(options.braceStyle, ['x_brace', 'z_brace', 'arched_cross'], 'x_brace');
    const hasLanternAndTrack = options.hasLanternAndTrack !== undefined ? Boolean(options.hasLanternAndTrack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, braceStyle, hasLanternAndTrack, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_red_barn: {
            wall: '#8F322B',
            trim: '#EDE4D3',
            door: '#9C6B3F',
            brace: '#6E4726',
            stone: '#7A828E',
            iron: '#343A42',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        weathered_oak: {
            wall: '#8B6D52',
            trim: '#5C432D',
            door: '#A67C52',
            brace: '#684A30',
            stone: '#767B82',
            iron: '#383E46',
            brass: '#C99B49',
            glow: '#FFB347'
        },
        charcoal_timber: {
            wall: '#444A52',
            trim: '#6D543D',
            door: '#7A5638',
            brace: '#4F3622',
            stone: '#626973',
            iron: '#2B3038',
            brass: '#D8A852',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red_barn;
    const glowHex = resolveHex(accentColor, pal.glow);

    const doorHVal = Math.min(2.14, wallHeight - 0.50);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        plinthH: 0.28,
        corniceH: 0.18,
        doorW: 1.48,
        doorH: doorHVal,
        headerH: wallHeight - 0.18 - doorHVal,
        sidePierW: (2.0 - 1.48) * 0.5,
        sillH: 0.036,
        doorThick: 0.062,
        leafGap: 0.012,
        leafW: (1.48 - 0.044 - 0.012) * 0.5,
        leafH: doorHVal - 0.056,
        stileW: 0.088,
        railH: 0.092,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWall = makeMat('mat_barn_wall', 'wood_natural', {
        color: pal.wall, roughness: 0.78, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_barn_trim', 'wood_natural', {
        color: pal.trim, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matDoor = makeMat('mat_barn_door', 'wood_natural', {
        color: pal.door, roughness: 0.72, metalness: 0.03
    });
    const matBrace = makeMat('mat_barn_brace', 'secondary_trim', {
        color: pal.brace, roughness: 0.68, metalness: 0.03, microKind: 'wood'
    });
    const matStone = makeMat('mat_barn_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matInterior = makeMat('mat_barn_interior', 'wood_natural', {
        color: '#3A281A', roughness: 0.86, metalness: 0.02
    });
    const matIron = makeMat('mat_barn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_barn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_barn_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_barn_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_barn_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#4B321E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#9C6B3F';
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BARN NO. 4', w * 0.5, h * 0.44, w - 96);
        ctx.fillStyle = '#E2C285';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.fillText('EST. 1894', w * 0.5, h * 0.74, w - 120);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red_barn;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barn_wall) matByName.mat_barn_wall.color.set(p.wall);
        if (matByName.mat_barn_trim) matByName.mat_barn_trim.color.set(p.trim);
        if (matByName.mat_barn_door) matByName.mat_barn_door.color.set(p.door);
        if (matByName.mat_barn_brace) matByName.mat_barn_brace.color.set(p.brace);
        if (matByName.mat_barn_stone) matByName.mat_barn_stone.color.set(p.stone);
        if (matByName.mat_barn_iron) matByName.mat_barn_iron.color.set(p.iron);
        if (matByName.mat_barn_brass) matByName.mat_barn_brass.color.set(p.brass);
        if (matByName.mat_barn_lantern_core) {
            matByName.mat_barn_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_barn_lantern_core, g, 0.28);
            setNightEmissive(matByName.mat_barn_lantern_core, g, 1.65);
        }
    });

    const pierH = L.wallH - L.corniceH - L.plinthH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const plinthGeo = makeRoundedBox(L.sidePierW, L.plinthH, L.wallD + 0.036, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, L.doorH - L.sillH, L.wallD + 0.044, 0.012, 1, L.smooth));
    const battenGeo = makeRoundedBox(0.032, pierH - 0.04, 0.018, 0.005, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const plinth = markNamedPart(makeMesh(`wall_plinth_${tag}`, plinthGeo, matStone));
        plinth.position.set(pierX, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(pierX, L.plinthH + pierH * 0.5, 0);
        animGroup.add(pier);

        const jamb = markNamedPart(makeMesh(`door_jamb_${tag}`, jambGeo, matTrim));
        jamb.position.set(sgn * (L.doorW * 0.5 + 0.0475), L.sillH + (L.doorH - L.sillH) * 0.5, 0);
        animGroup.add(jamb);

        for (const zFace of [-1, 1]) {
            const batten = makeMesh(`wall_batten_${tag}_${zFace > 0 ? 'f' : 'b'}`, battenGeo, matWall);
            batten.position.set(sgn * 0.90, L.plinthH + pierH * 0.5, zFace * (L.wallD * 0.5 + 0.006));
            animGroup.add(batten);
        }
    }
    pierGeo.dispose();
    plinthGeo.dispose();
    jambGeo.dispose();
    battenGeo.dispose();

    const headerGeo = makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const headerMesh = markNamedPart(makeMesh('wall_header', headerGeo, matWall));
    headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
    animGroup.add(headerMesh);
    headerGeo.dispose();

    const headerBattenGeo = makeRoundedBox(0.032, L.headerH - 0.03, 0.018, 0.005, 1, 2.5);
    for (const bx of [-0.52, -0.18, 0.18, 0.52]) {
        for (const zFace of [-1, 1]) {
            const hb = makeMesh(`header_batten_${bx < 0 ? 'l' : 'r'}_${Math.round(Math.abs(bx) * 100)}_${zFace > 0 ? 'f' : 'b'}`, headerBattenGeo, matWall);
            hb.position.set(bx, L.doorH + L.headerH * 0.5, zFace * (L.wallD * 0.5 + 0.006));
            animGroup.add(hb);
        }
    }
    headerBattenGeo.dispose();

    const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.076, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const cornice = markNamedPart(makeMesh('wall_cornice', corniceGeo, matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);
    corniceGeo.dispose();

    const capRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.04, 0.028, L.wallD + 0.02, 0.008, 1, 2.5));
    const capRidge = makeMesh('cornice_top_cap', capRidgeGeo, matBrace);
    capRidge.position.set(0, L.wallH + 0.010, 0);
    animGroup.add(capRidge);
    capRidgeGeo.dispose();

    const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.24, 0.13, L.wallD + 0.06, 0.012, 1, L.smooth));
    const lintel = markNamedPart(makeMesh('door_lintel', lintelGeo, matTrim));
    lintel.position.set(0, L.doorH + 0.065, 0);
    animGroup.add(lintel);
    lintelGeo.dispose();

    const sillGeo = makeRoundedBox(L.doorW, L.sillH, L.wallD + 0.028, 0.008, 1, 2.5);
    const threshold = markNamedPart(makeMesh('door_threshold', sillGeo, matStone));
    threshold.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(threshold);
    sillGeo.dispose();

    const vestH = L.doorH - L.sillH;
    const vestibule = markNamedPart(makeMesh('barn_vestibule', makeRecessedPanel(L.doorW - 0.016, vestH, 0.24, 0.055, 0.19, 0.008), matInterior));
    vestibule.position.set(0, L.sillH + vestH * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const vestBeamGeo = makeRoundedBox(L.doorW - 0.14, 0.07, 0.04, 0.008, 1, 2.5);
    const vestBeam = makeMesh('vestibule_inner_beam', vestBeamGeo, matBrace);
    vestBeam.position.set(0, L.sillH + vestH * 0.54, -0.10);
    animGroup.add(vestBeam);
    vestBeamGeo.dispose();

    const rKnuckle = 0.018;
    const rRivet = 0.010;
    const rRing = 0.048;

    const buildBarnDoorLeaf = (side) => {
        const isLeft = side === 'l';
        const dirX = isLeft ? 1 : -1;
        const hingeX = isLeft ? (-L.doorW * 0.5 + 0.022) : (L.doorW * 0.5 - 0.022);
        const pivotName = `door_${side}_pivot`;
        const openRad = isLeft ? (-openAmount * 1.65) : (openAmount * 1.65);

        const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, L.sillH + 0.006, L.wallD * 0.5 - 0.022], {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: isLeft ? [-115, 0] : [0, 115] },
            defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `door_${side}_open_offset`, { rot: [0, openRad, 0] });

        const plankCount = 4;
        const plankW = (L.leafW - 0.012) / plankCount;
        const plankGeo = makeRoundedBox(plankW - 0.006, L.leafH - 0.02, L.doorThick * 0.72, 0.006, 1, 2.4);
        for (let i = 0; i < plankCount; i++) {
            const px = dirX * (0.006 + plankW * (i + 0.5));
            const plank = makeMesh(`door_${side}_plank_${i + 1}`, plankGeo, matDoor);
            plank.position.set(px, L.leafH * 0.5, (rand() - 0.5) * 0.003);
            off.add(plank);
        }
        plankGeo.dispose();

        const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.leafH, L.doorThick, 0.009, 1, L.smooth));
        const outerStile = markNamedPart(makeMesh(`door_${side}_stile_hinge`, stileGeo, matBrace));
        outerStile.position.set(dirX * (L.stileW * 0.5), L.leafH * 0.5, 0);
        const innerStile = makeMesh(`door_${side}_stile_latch`, stileGeo, matBrace);
        innerStile.position.set(dirX * (L.leafW - L.stileW * 0.5), L.leafH * 0.5, 0);
        off.add(outerStile, innerStile);
        stileGeo.dispose();

        const railSpanW = L.leafW - L.stileW * 2 + 0.012;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, L.railH, L.doorThick + 0.006, 0.008, 1, L.smooth));
        const yBotRail = L.railH * 0.5;
        const yMidRail = L.leafH * 0.48;
        const yTopRail = L.leafH - L.railH * 0.5;
        for (const [rTag, ry] of [['bot', yBotRail], ['mid', yMidRail], ['top', yTopRail]]) {
            const rail = makeMesh(`door_${side}_rail_${rTag}`, railGeo, matBrace);
            rail.position.set(dirX * (L.leafW * 0.5), ry, 0);
            off.add(rail);
        }
        railGeo.dispose();

        const bayX0 = dirX * L.stileW;
        const bayX1 = dirX * (L.leafW - L.stileW);
        const bayLowY0 = L.railH;
        const bayLowY1 = yMidRail - L.railH * 0.5;
        const bayUpY0 = yMidRail + L.railH * 0.5;
        const bayUpY1 = L.leafH - L.railH;

        const addBraceDiag = (bName, pA, pB, zShift) => {
            const strut = makeStrutBetween(bName, [pA[0], pA[1], zShift], [pB[0], pB[1], zShift], [0.024, 0.024], matBrace, {
                embed: 0.016, radialSeg: 4, parent: off
            });
            return strut;
        };

        if (braceStyle === 'x_brace') {
            addBraceDiag(`door_${side}_low_diag_a`, [bayX0, bayLowY0], [bayX1, bayLowY1], 0.014);
            addBraceDiag(`door_${side}_low_diag_b`, [bayX0, bayLowY1], [bayX1, bayLowY0], 0.021);
            addBraceDiag(`door_${side}_up_diag_a`, [bayX0, bayUpY0], [bayX1, bayUpY1], 0.014);
            addBraceDiag(`door_${side}_up_diag_b`, [bayX0, bayUpY1], [bayX1, bayUpY0], 0.021);
            addBraceDiag(`door_${side}_back_diag`, [bayX0, bayLowY0], [bayX1, bayUpY1], -0.018);
        } else if (braceStyle === 'z_brace') {
            addBraceDiag(`door_${side}_low_z`, [bayX0, bayLowY0], [bayX1, bayLowY1], 0.016);
            addBraceDiag(`door_${side}_up_z`, [bayX0, bayUpY0], [bayX1, bayUpY1], 0.016);
            addBraceDiag(`door_${side}_back_z`, [bayX0, bayLowY0], [bayX1, bayLowY1], -0.018);
        } else {
            addBraceDiag(`door_${side}_low_diag_a`, [bayX0, bayLowY0], [bayX1, bayLowY1], 0.014);
            addBraceDiag(`door_${side}_low_diag_b`, [bayX0, bayLowY1], [bayX1, bayLowY0], 0.021);
            const archW = Math.abs(bayX1 - bayX0) * 0.46;
            const archH = (bayUpY1 - bayUpY0) * 0.42;
            const archPts = [
                [-archW, 0], [-archW * 0.88, archH * 0.55], [-archW * 0.45, archH * 0.92],
                [0, archH], [archW * 0.45, archH * 0.92], [archW * 0.88, archH * 0.55],
                [archW, 0], [archW * 0.78, 0], [archW * 0.68, archH * 0.42],
                [archW * 0.34, archH * 0.72], [0, archH * 0.78], [-archW * 0.34, archH * 0.72],
                [-archW * 0.68, archH * 0.42], [-archW * 0.78, 0]
            ];
            const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.024, 0.005, { axis: 'z', cornerRadius: 0.005 }));
            const archTrim = makeMesh(`door_${side}_upper_arch`, archGeo, matTrim);
            archTrim.position.set(dirX * (L.leafW * 0.5), bayUpY0 + (bayUpY1 - bayUpY0) * 0.48, 0.022);
            off.add(archTrim);
            archGeo.dispose();

            const mullionGeo = makeRoundedBox(0.034, (bayUpY1 - bayUpY0) * 0.92, 0.022, 0.005, 1, 2.5);
            const mullion = makeMesh(`door_${side}_upper_mullion`, mullionGeo, matTrim);
            mullion.position.set(dirX * (L.leafW * 0.5), (bayUpY0 + bayUpY1) * 0.5, 0.016);
            off.add(mullion);
            mullionGeo.dispose();
        }

        if (isLeft) {
            const astragalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.leafH - 0.02, 0.022, 0.006, 1, 2.5));
            const astragal = makeMesh('door_center_astragal', astragalGeo, matTrim);
            astragal.position.set(dirX * (L.leafW + 0.004), L.leafH * 0.5, L.doorThick * 0.5 + 0.008);
            off.add(astragal);
            astragalGeo.dispose();
        }

        const strapLen = L.leafW * 0.74;
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapLen, 0.068, 0.016, 0.005, 1, 2.7));
        const knuckleGeo = new THREE.CylinderGeometry(rKnuckle, rKnuckle, 0.11, 8);
        const rivetGeo = new THREE.SphereGeometry(rRivet, 6, 5);
        for (const [hi, hy] of [[1, 0.34], [2, L.leafH - 0.34]]) {
            const strap = makeMesh(`door_${side}_hinge_strap_${hi}`, strapGeo, matIron);
            strap.position.set(dirX * (strapLen * 0.5 + 0.01), hy, L.doorThick * 0.5 + 0.010);
            off.add(strap);

            const knuckle = makeMesh(`door_${side}_hinge_knuckle_${hi}`, knuckleGeo, matIron);
            knuckle.position.set(0, hy, L.doorThick * 0.5 + 0.012);
            off.add(knuckle);

            for (const [ri, frac] of [[1, 0.22], [2, 0.56], [3, 0.86]]) {
                const rivet = makeMesh(`door_${side}_rivet_${hi}_${ri}`, rivetGeo, matBrass);
                rivet.position.set(dirX * (strapLen * frac + 0.01), hy, L.doorThick * 0.5 + 0.018);
                off.add(rivet);
            }
        }
        strapGeo.dispose();
        knuckleGeo.dispose();
        rivetGeo.dispose();

        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.16, 0.016, 0.006, 1, 2.6));
        const ringGeo = new THREE.TorusGeometry(rRing, 0.011, 7, 14);
        const handleX = dirX * (L.leafW - 0.082);
        const handleY = yMidRail + 0.02;

        for (const zDir of [1, -1]) {
            const plate = makeMesh(`door_${side}_handle_plate_${zDir > 0 ? 'f' : 'b'}`, plateGeo, matIron);
            plate.position.set(handleX, handleY, zDir * (L.doorThick * 0.5 + 0.010));
            const ring = makeMesh(`door_${side}_handle_ring_${zDir > 0 ? 'f' : 'b'}`, ringGeo, zDir > 0 ? matBrass : matIron);
            ring.position.set(handleX, handleY - 0.022, zDir * (L.doorThick * 0.5 + 0.026));
            off.add(plate, ring);
        }
        plateGeo.dispose();
        ringGeo.dispose();

        if (!isLeft) {
            const latchBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.032, 0.018, 0.005, 1, 2.7));
            const latchBar = markNamedPart(makeMesh('door_slide_latch_bar', latchBarGeo, matIron));
            latchBar.position.set(dirX * (L.leafW - 0.035), yMidRail + 0.14, L.doorThick * 0.5 + 0.018);
            const latchKnobGeo = new THREE.SphereGeometry(0.018, 8, 6);
            const latchKnob = makeMesh('door_latch_knob', latchKnobGeo, matBrass);
            latchKnob.position.set(dirX * (L.leafW - 0.095), yMidRail + 0.14, L.doorThick * 0.5 + 0.032);
            off.add(latchBar, latchKnob);
            latchBarGeo.dispose();
            latchKnobGeo.dispose();
        }

        addAutoCollider(off, { name: `col_door_${side}`, type: 'box', parentNode: off, layer: 'architecture' });
        return { pivot, off };
    };

    buildBarnDoorLeaf('l');
    buildBarnDoorLeaf('r');

    if (hasLanternAndTrack) {
        const plaqueHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.22, 0.028, 0.008, 1, 2.5));
        const plaqueHost = markNamedPart(makeMesh('barn_nameplate_board', plaqueHostGeo, matBrace));
        plaqueHost.position.set(0, L.doorH + 0.065, L.wallD * 0.5 + 0.044);
        animGroup.add(plaqueHost);
        plaqueHostGeo.dispose();

        mountSurfaceDecal('barn_nameplate_decal', plaqueHost, matPlaqueDecal, [0.50, 0.18], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const lanternY = L.doorH + Math.min(L.headerH * 0.62, 0.44);
        const lanternZ = L.wallD * 0.5 + 0.22;
        const wallMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.14, 0.032, 0.008, 1, 2.6));
        const wallMount = makeMesh('lantern_wall_plate', wallMountGeo, matIron);
        wallMount.position.set(0, lanternY + 0.04, L.wallD * 0.5 + 0.014);
        animGroup.add(wallMount);
        wallMountGeo.dispose();

        makeStrutBetween('lantern_arm_top', [0, lanternY + 0.08, L.wallD * 0.5 + 0.01], [0, lanternY + 0.08, lanternZ], 0.014, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });
        makeStrutBetween('lantern_arm_brace', [0, lanternY - 0.02, L.wallD * 0.5 + 0.01], [0, lanternY + 0.08, lanternZ - 0.06], 0.011, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });
        makeStrutBetween('lantern_drop_stem', [0, lanternY + 0.08, lanternZ], [0, lanternY + 0.01, lanternZ], 0.012, matIron, { embed: 0.010, radialSeg: 6, parent: animGroup });

        const capPts = [[0, 0.055], [0.028, 0.052], [0.052, 0.032], [0.105, 0.008], [0.112, 0.0], [0, 0.0]];
        const capGeo = makeLatheProfile(capPts, 14);
        const lanternCap = markNamedPart(makeMesh('barn_lantern_hood', capGeo, matIron));
        lanternCap.position.set(0, lanternY - 0.03, lanternZ);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const globePts = [[0, 0.0], [0.048, 0.004], [0.064, 0.042], [0.066, 0.095], [0.052, 0.135], [0, 0.138]];
        const globeGeo = makeLatheProfile(globePts, 14);
        const lanternGlass = makeMesh('barn_lantern_glass', globeGeo, matGlass, false);
        lanternGlass.position.set(0, lanternY - 0.165, lanternZ);
        animGroup.add(lanternGlass);
        globeGeo.dispose();

        const bulbPts = [[0, 0.0], [0.024, 0.012], [0.032, 0.042], [0.020, 0.072], [0, 0.082]];
        const bulbGeo = makeLatheProfile(bulbPts, 10);
        const lanternBulb = markNamedPart(makeMesh('barn_lantern_bulb', bulbGeo, matGlow, false));
        lanternBulb.position.set(0, lanternY - 0.135, lanternZ);
        animGroup.add(lanternBulb);
        bulbGeo.dispose();

        const baseCapGeo = new THREE.CylinderGeometry(0.054, 0.032, 0.028, 10);
        const baseCap = makeMesh('barn_lantern_base', baseCapGeo, matIron);
        baseCap.position.set(0, lanternY - 0.178, lanternZ);
        animGroup.add(baseCap);
        baseCapGeo.dispose();

        const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0.068], [0.020, 0.020], [0.068, 0], [0.020, -0.020],
            [0, -0.068], [-0.020, -0.020], [-0.068, 0], [-0.020, 0.020]
        ], 0.018, 0.004, { axis: 'z', cornerRadius: 0.003 }));
        for (const sgn of [-1, 1]) {
            const starBolt = makeMesh(`header_star_bolt_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matIron);
            starBolt.position.set(sgn * 0.62, lanternY - 0.02, L.wallD * 0.5 + 0.012);
            animGroup.add(starBolt);
        }
        boltGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.28, L.wallD * 0.5 + 0.03], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([animGroup.getObjectByName('wall_pier_l'), animGroup.getObjectByName('wall_plinth_l')], {
        name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([animGroup.getObjectByName('wall_pier_r'), animGroup.getObjectByName('wall_plinth_r')], {
        name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([headerMesh, cornice, lintel], {
        name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture'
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