// Asset: arena_broken_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m battle-scarred arena wall with stepped breach, exposed rebar, crest medallion, brazier, and rubble.

export const meta = {
    id: 'arena_broken_wall',
    name: 'Arena Broken Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'cover_breach', 'tiling_wall'],
    sceneTags: ['arena', 'colosseum', 'broken', 'wall', 'ruin', 'modular', 'dungeon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'colosseum_travertine', options: ['colosseum_travertine', 'obsidian_pit', 'mossy_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        breachSeverity: { type: 'number', group: 'proportion', default: 0.55, min: 0.25, max: 0.85, step: 0.15 },
        hasRubblePile: { type: 'boolean', group: 'structure', default: true },
        hasArenaBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Colosseum Breach', values: { colorway: 'colosseum_travertine', accentColor: '', wallHeight: 3.0, breachSeverity: 0.55, hasRubblePile: true, hasArenaBrazier: true, nightMode: false } },
        compact_min: { label: 'Shattered Low Wall', values: { colorway: 'colosseum_travertine', accentColor: '', wallHeight: 2.6, breachSeverity: 0.85, hasRubblePile: false, hasArenaBrazier: false, nightMode: false } },
        grand_max: { label: 'Tall Arena Rampart', values: { colorway: 'colosseum_travertine', accentColor: '', wallHeight: 3.4, breachSeverity: 0.25, hasRubblePile: true, hasArenaBrazier: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Pit Night', values: { colorway: 'obsidian_pit', accentColor: '#FF6B2C', wallHeight: 3.0, breachSeverity: 0.40, hasRubblePile: true, hasArenaBrazier: true, nightMode: true } },
        alt_silhouette: { label: 'Overgrown Ruin Wall', values: { colorway: 'mossy_sandstone', accentColor: '#3FB950', wallHeight: 3.2, breachSeverity: 0.70, hasRubblePile: true, hasArenaBrazier: false, nightMode: false } }
    },
    relatedAssets: ['arena_iron_portcullis', 'arena_corner_pillar', 'arena_weapon_rack', 'arena_victory_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['colosseum_travertine', 'obsidian_pit', 'mossy_sandstone'], 'colosseum_travertine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const breachSeverity = clamp(options.breachSeverity, 0.25, 0.85, 0.55);
    const hasRubblePile = options.hasRubblePile !== undefined ? Boolean(options.hasRubblePile) : true;
    const hasArenaBrazier = options.hasArenaBrazier !== undefined ? Boolean(options.hasArenaBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, breachSeverity, hasRubblePile, hasArenaBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        colosseum_travertine: { stone: '#B9A78E', trim: '#8F7D65', rubble: '#9D8C75', wood: '#6E4726', iron: '#363C45', brass: '#D4A24C', banner: '#B8323F', ember: '#FF9E2C' },
        obsidian_pit: { stone: '#585F6B', trim: '#3D434D', rubble: '#4B525E', wood: '#4D3624', iron: '#2A3038', brass: '#C99642', banner: '#7D2E46', ember: '#FF6B2C' },
        mossy_sandstone: { stone: '#A69D82', trim: '#6B745D', rubble: '#7E826B', wood: '#5B4028', iron: '#353B38', brass: '#C49A4A', banner: '#3B7A57', ember: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.colosseum_travertine;
    const emberHex = resolveHex(accentColor, pal.ember);

    const dadoH = 0.46;
    const corniceH = 0.22;
    const shaftH = wallHeight - dadoH - corniceH;
    const leftPierW = 0.78 - breachSeverity * 0.14;
    const rightPierW = 0.60 - breachSeverity * 0.12;
    const breachW = 2.0 - leftPierW - rightPierW;
    const rightPierH = dadoH + shaftH * (0.86 - breachSeverity * 0.48);
    const breachFloorY = dadoH + shaftH * (0.34 * (1.0 - breachSeverity) + 0.08);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH,
        corniceH,
        shaftH,
        leftPierW,
        rightPierW,
        breachW,
        rightPierH,
        breachFloorY,
        leftCenterX: -1.0 + leftPierW * 0.5,
        rightCenterX: 1.0 - rightPierW * 0.5,
        breachCenterX: -1.0 + leftPierW + breachW * 0.5,
        alcoveCenterY: dadoH + shaftH * 0.28,
        plaqueCenterY: dadoH + shaftH * 0.62,
        brazierCenterY: dadoH + shaftH * 0.84,
        rMedallion: 0.125,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_arena_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.83, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matRubble = makeMat('mat_arena_rubble', 'stone_mineral', {
        color: pal.rubble, roughness: 0.91, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_arena_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_arena_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_arena_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#3B2818';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B95C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#D8DDE6';
        ctx.lineWidth = w * 0.055;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - rOuter * 0.44, cy - rOuter * 0.44);
        ctx.lineTo(cx + rOuter * 0.44, cy + rOuter * 0.44);
        ctx.moveTo(cx + rOuter * 0.44, cy - rOuter * 0.44);
        ctx.lineTo(cx - rOuter * 0.44, cy + rOuter * 0.44);
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.36);
        ctx.lineTo(cx + rOuter * 0.28, cy - rOuter * 0.18);
        ctx.lineTo(cx + rOuter * 0.22, cy + rOuter * 0.24);
        ctx.lineTo(cx, cy + rOuter * 0.38);
        ctx.lineTo(cx - rOuter * 0.22, cy + rOuter * 0.24);
        ctx.lineTo(cx - rOuter * 0.28, cy - rOuter * 0.18);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.025;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.17)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IV', cx, cy + w * 0.01, w * 0.38);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.22, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.colosseum_travertine;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_arena_trim) matByName.mat_arena_trim.color.set(p.trim);
        if (matByName.mat_arena_rubble) matByName.mat_arena_rubble.color.set(p.rubble);
        if (matByName.mat_arena_wood) matByName.mat_arena_wood.color.set(p.wood);
        if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
        if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
        if (matByName.mat_arena_banner) matByName.mat_arena_banner.color.set(p.banner);
        if (matByName.mat_arena_ember) {
            matByName.mat_arena_ember.color.set(eHex);
            setDayEmissive(matByName.mat_arena_ember, eHex, 0.32);
            setNightEmissive(matByName.mat_arena_ember, eHex, 1.65);
        }
    });

    // 1. Continuous 2.000m Base Plinth & Dado Molding
    const baseCore = markNamedPart(makeMesh(
        'wall_base_core',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    baseCore.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(baseCore);

    const dadoCapGeo = makeRoundedBox(1.988, 0.072, 0.036, 0.010, 1, L.smoothness);
    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const cap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matTrim);
        cap.position.set(0, L.dadoH - 0.036, sgn * (L.wallD * 0.5 + 0.010));
        animGroup.add(cap);
    }
    dadoCapGeo.dispose();

    // 2. Left Intact Hero Pier + Cornice + Recessed Alcove + Crest Medallion
    const pierLeft = markNamedPart(makeMesh(
        'wall_pier_left',
        makeRoundedBox(L.leftPierW, L.shaftH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    pierLeft.position.set(L.leftCenterX, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(pierLeft);

    const corniceW = Math.min(L.leftPierW + 0.05, 1.0);
    const corniceLeft = markNamedPart(makeMesh(
        'wall_cornice_left',
        makeRoundedBox(corniceW, L.corniceH, L.wallD + 0.072, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    corniceLeft.position.set(-1.0 + corniceW * 0.5, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceLeft);

    const alcoveW = Math.max(0.32, L.leftPierW * 0.60);
    const alcoveH = Math.min(0.72, L.shaftH * 0.34);
    const alcoveLeft = markNamedPart(makeMesh(
        'wall_alcove_left',
        makeRecessedPanel(alcoveW, alcoveH, 0.09, 0.055, 0.052, 0.010),
        matTrim
    ));
    alcoveLeft.position.set(L.leftCenterX, L.alcoveCenterY, L.wallD * 0.5 + 0.018);
    animGroup.add(alcoveLeft);

    const buttressLeft = makeMesh(
        'wall_buttress_left',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.shaftH - 0.04, 0.088, 0.012, 1, L.smoothness)),
        matTrim
    );
    buttressLeft.position.set(-0.84, L.dadoH + L.shaftH * 0.5, -(L.wallD * 0.5 + 0.024));
    animGroup.add(buttressLeft);

    const medPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.032, 0.006, { axis: 'z', bevelSegments: 2 }));
    const plaqueMesh = markNamedPart(makeMesh('arena_crest_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(L.leftCenterX, L.plaqueCenterY, L.wallD * 0.5 + 0.008);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const decalD = L.rMedallion * 1.66;
    mountSurfaceDecal('arena_crest_decal', plaqueMesh, matCrestDecal, [decalD, decalD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 3. Top Iron Grate Remnant on Left Cornice
    const grateRailW = Math.max(0.36, corniceW - 0.14);
    const grateRail = markNamedPart(makeMesh(
        'top_grate_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(grateRailW, 0.042, 0.042, 0.008, 1, 2.6)),
        matIron
    ));
    grateRail.position.set(-1.0 + 0.08 + grateRailW * 0.5, L.wallH + 0.012, 0);
    animGroup.add(grateRail);

    const spikeGeo = makeLatheProfile([[0, 0], [0.016, 0.004], [0.014, 0.14], [0.024, 0.175], [0, 0.255]], 8);
    for (let i = 0; i < 3; i++) {
        const sx = -1.0 + 0.14 + (i / 2) * (grateRailW - 0.12);
        const spike = makeMesh(`top_grate_spike_${i + 1}`, spikeGeo, matIron);
        spike.position.set(sx, L.wallH + 0.018, 0);
        if (i === 2) spike.rotation.z = -0.22;
        animGroup.add(spike);
    }
    spikeGeo.dispose();

    // 4. Right Half-Broken Pier + Pilaster + Fractured Crown Stones
    const rightShaftH = Math.max(0.36, L.rightPierH - L.dadoH);
    const pierRight = markNamedPart(makeMesh(
        'wall_pier_right',
        makeRoundedBox(L.rightPierW, rightShaftH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    pierRight.position.set(L.rightCenterX, L.dadoH + rightShaftH * 0.5, 0);
    animGroup.add(pierRight);

    const pilasterRight = makeMesh(
        'wall_pilaster_right',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14, rightShaftH - 0.06, 0.056, 0.010, 1, L.smoothness)),
        matTrim
    );
    pilasterRight.position.set(0.86, L.dadoH + (rightShaftH - 0.06) * 0.5, L.wallD * 0.5 + 0.012);
    animGroup.add(pilasterRight);

    const buttressRight = makeMesh(
        'wall_buttress_right',
        bakeConvexEdgeHighlight(makeRoundedBox(0.15, rightShaftH - 0.04, 0.082, 0.012, 1, L.smoothness)),
        matTrim
    );
    buttressRight.position.set(0.85, L.dadoH + (rightShaftH - 0.04) * 0.5, -(L.wallD * 0.5 + 0.022));
    animGroup.add(buttressRight);

    const crownSpecs = [
        { x: 0.82, w: 0.28, h: 0.14, d: L.wallD - 0.04, rz: -0.06, ry: 0.03 },
        { x: 1.0 - L.rightPierW + 0.14, w: 0.22, h: 0.11, d: L.wallD - 0.07, rz: 0.09, ry: -0.05 }
    ];
    for (let i = 0; i < crownSpecs.length; i++) {
        const cs = crownSpecs[i];
        const stone = makeMesh(
            `wall_right_crown_${i + 1}`,
            makeFaceted(makeRoundedBox(cs.w, cs.h, cs.d, 0.014, 1, 2.2)),
            matRubble
        );
        stone.position.set(cs.x, L.rightPierH + cs.h * 0.5 - 0.022, 0);
        stone.rotation.set(0, cs.ry, cs.rz);
        animGroup.add(stone);
    }

    // 5. Shattered Breach Sill + Stepped Jagged Masonry Teeth
    const sillH = Math.max(0.14, L.breachFloorY - L.dadoH);
    const breachSill = markNamedPart(makeMesh(
        'wall_breach_sill',
        makeRoundedBox(L.breachW + 0.04, sillH, L.wallD - 0.024, 0.014, 1, 2.4),
        matStone
    ));
    breachSill.position.set(L.breachCenterX, L.dadoH + sillH * 0.5, 0);
    animGroup.add(breachSill);

    const leftEdgeX = -1.0 + L.leftPierW;
    const leftTeeth = [
        { yFrac: 0.18, w: 0.24, h: 0.22, d: L.wallD - 0.03, rz: -0.04 },
        { yFrac: 0.48, w: 0.19, h: 0.20, d: L.wallD - 0.05, rz: 0.05 },
        { yFrac: 0.78, w: 0.15, h: 0.18, d: L.wallD - 0.04, rz: -0.06 }
    ];
    for (let i = 0; i < leftTeeth.length; i++) {
        const t = leftTeeth[i];
        const ty = L.breachFloorY + (L.wallH - L.corniceH - L.breachFloorY) * t.yFrac;
        const tooth = makeMesh(
            `breach_tooth_l_${i + 1}`,
            makeFaceted(makeRoundedBox(t.w, t.h, t.d, 0.014, 1, 2.2)),
            i % 2 === 0 ? matStone : matRubble
        );
        tooth.position.set(leftEdgeX + t.w * 0.32, ty, (rand() - 0.5) * 0.018);
        tooth.rotation.z = t.rz;
        animGroup.add(tooth);
    }

    const rightEdgeX = 1.0 - L.rightPierW;
    const rightTeeth = [
        { yFrac: 0.28, w: 0.22, h: 0.20, d: L.wallD - 0.04, rz: 0.06 },
        { yFrac: 0.66, w: 0.16, h: 0.17, d: L.wallD - 0.06, rz: -0.05 }
    ];
    for (let i = 0; i < rightTeeth.length; i++) {
        const t = rightTeeth[i];
        const ty = L.breachFloorY + (L.rightPierH - L.breachFloorY) * t.yFrac;
        const tooth = makeMesh(
            `breach_tooth_r_${i + 1}`,
            makeFaceted(makeRoundedBox(t.w, t.h, t.d, 0.014, 1, 2.2)),
            matRubble
        );
        tooth.position.set(rightEdgeX - t.w * 0.30, ty, (rand() - 0.5) * 0.018);
        tooth.rotation.z = t.rz;
        animGroup.add(tooth);
    }

    for (let i = 0; i < 3; i++) {
        const u = (i - 1) * (L.breachW * 0.28);
        const bw = 0.20 + (i === 1 ? 0.06 : 0.0);
        const bh = 0.11 + (i === 1 ? 0.04 : 0.0);
        const bd = L.wallD - 0.07 - i * 0.012;
        const sillStone = makeMesh(
            `breach_sill_stone_${i + 1}`,
            makeFaceted(makeRoundedBox(bw, bh, bd, 0.014, 1, 2.1)),
            i === 1 ? matTrim : matRubble
        );
        sillStone.position.set(L.breachCenterX + u, L.breachFloorY + bh * 0.5 - 0.020, (i - 1) * 0.016);
        sillStone.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.14, (i - 1) * 0.07);
        animGroup.add(sillStone);
    }

    // 6. Exposed Bent Wrought-Iron Rebar Rods in the Breach
    const rebarSpecs = [
        [[leftEdgeX - 0.04, L.breachFloorY + 0.36, 0.06], [leftEdgeX + 0.14, L.breachFloorY + 0.34, 0.08], [leftEdgeX + 0.26, L.breachFloorY + 0.25, 0.09]],
        [[leftEdgeX - 0.04, L.breachFloorY + 0.78, -0.05], [leftEdgeX + 0.12, L.breachFloorY + 0.80, -0.06], [leftEdgeX + 0.22, L.breachFloorY + 0.72, -0.03]],
        [[rightEdgeX + 0.04, L.breachFloorY + 0.26, -0.04], [rightEdgeX - 0.13, L.breachFloorY + 0.24, -0.06], [rightEdgeX - 0.22, L.breachFloorY + 0.16, -0.08]],
        [[rightEdgeX + 0.04, Math.min(L.rightPierH - 0.12, L.breachFloorY + 0.52), 0.05], [rightEdgeX - 0.11, Math.min(L.rightPierH - 0.14, L.breachFloorY + 0.50), 0.07], [rightEdgeX - 0.19, Math.min(L.rightPierH - 0.22, L.breachFloorY + 0.42), 0.08]]
    ];
    for (let i = 0; i < rebarSpecs.length; i++) {
        const rodGeo = makeTaperedTube(rebarSpecs[i], [0.013, 0.012, 0.008], 8, 6);
        const rod = makeMesh(`rebar_rod_${i + 1}`, rodGeo, matIron);
        animGroup.add(rod);
    }

    // 7. Front & Back Ashlar Relief Stones + Rear Iron Tie-Plate
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.028, 0.008, 1, 2.4);
    const frontAshlars = [
        [-0.78, L.dadoH + 0.24],
        [0.74, L.dadoH + Math.min(0.32, rightShaftH * 0.42)],
        [-0.58, L.dadoH + L.shaftH * 0.76]
    ];
    for (let i = 0; i < frontAshlars.length; i++) {
        const a = makeMesh(`ashlar_front_${i + 1}`, ashlarGeo, matTrim);
        a.position.set(frontAshlars[i][0], frontAshlars[i][1], L.wallD * 0.5 + 0.006);
        animGroup.add(a);
    }
    const backAshlars = [
        [-0.54, L.dadoH + L.shaftH * 0.34],
        [-0.64, L.dadoH + L.shaftH * 0.72],
        [0.64, L.dadoH + Math.min(0.36, rightShaftH * 0.48)]
    ];
    for (let i = 0; i < backAshlars.length; i++) {
        const a = makeMesh(`ashlar_back_${i + 1}`, ashlarGeo, matTrim);
        a.position.set(backAshlars[i][0], backAshlars[i][1], -(L.wallD * 0.5 + 0.006));
        animGroup.add(a);
    }
    ashlarGeo.dispose();

    const tiePlate = markNamedPart(makeMesh(
        'rear_tie_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.14, 0.028, 0.006, 1, 2.6)),
        matIron
    ));
    tiePlate.position.set(L.leftCenterX + 0.04, L.plaqueCenterY - 0.12, -(L.wallD * 0.5 + 0.006));
    animGroup.add(tiePlate);

    const rivetGeo = new THREE.SphereGeometry(0.014, 6, 6);
    for (const [ri, [rx, ry]] of [[-0.095, 0.038], [0.095, 0.038], [-0.095, -0.038], [0.095, -0.038]].entries()) {
        const rv = makeMesh(`rear_rivet_${ri + 1}`, rivetGeo, matBrass);
        rv.position.set(L.leftCenterX + 0.04 + rx, L.plaqueCenterY - 0.12 + ry, -(L.wallD * 0.5 + 0.020));
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // 8. Optional Fallen Rubble Pile & Splintered Arena Timber Barricade
    if (hasRubblePile) {
        const rubbleDefs = [
            { x: L.breachCenterX - 0.22, z: 0.30, r: 0.14, sx: 1.25, sy: 0.68, sz: 0.95, s: 11 },
            { x: L.breachCenterX + 0.06, z: 0.34, r: 0.12, sx: 1.15, sy: 0.62, sz: 1.10, s: 23 },
            { x: L.breachCenterX + 0.28, z: 0.24, r: 0.10, sx: 1.20, sy: 0.58, sz: 0.90, s: 37 },
            { x: L.breachCenterX - 0.14, z: -0.28, r: 0.13, sx: 1.20, sy: 0.65, sz: 1.00, s: 47 },
            { x: L.breachCenterX + 0.18, z: -0.30, r: 0.11, sx: 1.10, sy: 0.60, sz: 0.92, s: 59 },
            { x: L.breachCenterX - 0.02, z: 0.46, r: 0.075, sx: 1.30, sy: 0.55, sz: 0.88, s: 71 }
        ];
        for (let i = 0; i < rubbleDefs.length; i++) {
            const rd = rubbleDefs[i];
            const clampedX = Math.max(-0.82, Math.min(0.82, rd.x));
            const blobGeo = makeFaceted(makeSmoothBlob(rd.r, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.2, scaleX: rd.sx, scaleY: rd.sy, scaleZ: rd.sz, seed: rd.s }));
            const chunk = makeMesh(`rubble_chunk_${i + 1}`, blobGeo, i % 2 === 0 ? matRubble : matStone);
            chunk.position.set(clampedX, rd.r * rd.sy * 0.62, rd.z);
            chunk.rotation.y = (i * 1.1) % Math.PI;
            animGroup.add(chunk);
        }

        const timberLen = Math.min(0.92, L.breachW + 0.24);
        const timber = markNamedPart(makeMesh(
            'rubble_timber_beam',
            makeRoundedBox(timberLen, 0.088, 0.092, 0.012, 1, 2.3),
            matWood
        ));
        timber.position.set(L.breachCenterX + 0.04, 0.19, 0.26);
        timber.rotation.set(0.18, -0.24, -0.26);
        animGroup.add(timber);

        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.104, 0.108, 0.008, 1, 2.6));
        for (const [bi, bx] of [[-timberLen * 0.28], [timberLen * 0.26]].map((arr, idx) => [idx + 1, arr[0]])) {
            const band = makeMesh(`rubble_timber_band_${bi}`, bandGeo, matIron);
            band.position.set(bx, 0, 0);
            timber.add(band);
        }
        bandGeo.dispose();
    }

    // 9. Optional Wrought-Iron Arena Brazier Sconce & Tattered Banner
    if (hasArenaBrazier) {
        const plate = markNamedPart(makeMesh(
            'brazier_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.20, 0.032, 0.008, 1, 2.6)),
            matIron
        ));
        plate.position.set(L.leftCenterX, L.brazierCenterY, L.wallD * 0.5 + 0.008);
        animGroup.add(plate);

        const armGeo = makeTaperedTube([
            [L.leftCenterX, L.brazierCenterY - 0.05, L.wallD * 0.5 + 0.012],
            [L.leftCenterX, L.brazierCenterY - 0.03, L.wallD * 0.5 + 0.14],
            [L.leftCenterX, L.brazierCenterY + 0.04, L.wallD * 0.5 + 0.20]
        ], [0.020, 0.017, 0.016], 10, 8);
        animGroup.add(makeMesh('brazier_bracket_arm', armGeo, matIron));

        const bowlGeo = makeLatheProfile([
            [0, 0], [0.045, 0.006], [0.088, 0.048], [0.118, 0.115],
            [0.126, 0.145], [0.098, 0.145], [0.072, 0.084], [0, 0.070]
        ], 12);
        const bowl = markNamedPart(makeMesh('brazier_bowl', bowlGeo, matIron));
        bowl.position.set(L.leftCenterX, L.brazierCenterY + 0.025, L.wallD * 0.5 + 0.20);
        animGroup.add(bowl);
        bowlGeo.dispose();

        const ribGeo = makeRoundedBox(0.016, 0.125, 0.016, 0.004, 1, 2.4);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.35;
            const rib = makeMesh(`brazier_rib_${i + 1}`, ribGeo, matBrass);
            rib.position.set(
                L.leftCenterX + Math.cos(ang) * 0.114,
                L.brazierCenterY + 0.110,
                L.wallD * 0.5 + 0.20 + Math.sin(ang) * 0.114
            );
            rib.rotation.y = -ang;
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const emberGeo = makeFaceted(makeSmoothBlob(0.068, { wSeg: 8, hSeg: 6, amp: 0.24, freq: 2.6, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 89 }));
        const ember = markNamedPart(makeMesh('brazier_ember_core', emberGeo, matEmber, false));
        ember.position.set(L.leftCenterX, L.brazierCenterY + 0.145, L.wallD * 0.5 + 0.20);
        animGroup.add(ember);

        const bannerY = Math.max(L.dadoH + 0.42, L.rightPierH - 0.16);
        const bannerX = Math.min(0.80, L.rightCenterX);
        const rod = makeMesh('arena_pennant_rod', makeRoundedBox(0.28, 0.022, 0.022, 0.006, 1, 2.6), matIron);
        rod.position.set(bannerX, bannerY, L.wallD * 0.5 + 0.048);
        animGroup.add(rod);

        const bannerH = Math.min(0.46, bannerY - L.dadoH - 0.06);
        const clothGeo = makeSubdividedSheet(0.22, bannerH, 0.012, {
            segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.018, pleatAmp: 0.008, pleatCount: 2, centered: false
        });
        const cloth = markNamedPart(makeMesh('arena_pennant_cloth', clothGeo, matBanner));
        cloth.position.set(bannerX, bannerY - 0.008, L.wallD * 0.5 + 0.048);
        animGroup.add(cloth);
    }

    // 10. Modular 2.0m Snap Sockets & Gameplay Breach Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });

    addAutoCollider([pierLeft, corniceLeft], { name: 'col_pier_left', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pierRight], { name: 'col_pier_right', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([baseCore, breachSill], { name: 'col_breach_sill', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}