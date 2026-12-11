// Asset: mine_shaft_timber | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Grid: 2.000m Locked

export const meta = {
    id: 'mine_shaft_timber',
    name: 'Mine Shaft Timber',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    uvLayout: 'tiling',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall'],
    sceneTags: ['mine', 'shaft', 'timber', 'cave', 'mining', 'modular', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_iron_shoring', options: ['oak_iron_shoring', 'deep_slate_pine', 'sulfur_gold_vein'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        cribRowCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasLanternAndOre: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Oak & Iron Shoring Frame',
            values: { colorway: 'oak_iron_shoring', accentColor: '', wallHeight: 3.0, cribRowCount: 4, hasLanternAndOre: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Drift Timber Set',
            values: { colorway: 'deep_slate_pine', accentColor: '', wallHeight: 2.6, cribRowCount: 3, hasLanternAndOre: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Deep Main Haulage Portal',
            values: { colorway: 'oak_iron_shoring', accentColor: '', wallHeight: 3.4, cribRowCount: 5, hasLanternAndOre: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Night Shift Tunnel',
            values: { colorway: 'oak_iron_shoring', accentColor: '#FF9E2C', wallHeight: 3.0, cribRowCount: 5, hasLanternAndOre: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sulfur Gold Vein Gallery',
            values: { colorway: 'sulfur_gold_vein', accentColor: '#00E5FF', wallHeight: 3.2, cribRowCount: 3, hasLanternAndOre: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: [
        'mine_ore_cart_bumper',
        'cave_crystal_wall_module',
        'mine_ventilation_duct_arch',
        'underground_hoist_winch_gate'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_iron_shoring', 'deep_slate_pine', 'sulfur_gold_vein'], 'oak_iron_shoring');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const cribRowCount = clampInt(options.cribRowCount, 3, 5, 4);
    const hasLanternAndOre = options.hasLanternAndOre !== undefined ? Boolean(options.hasLanternAndOre) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, cribRowCount, hasLanternAndOre, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        oak_iron_shoring: {
            rock: '#5E6570',
            rockDark: '#454B54',
            timber: '#8C5B32',
            plank: '#6E4726',
            iron: '#3A414A',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        deep_slate_pine: {
            rock: '#4E5663',
            rockDark: '#383E48',
            timber: '#7A5438',
            plank: '#5C3D26',
            iron: '#2E343C',
            brass: '#B89B5E',
            glow: '#00E5FF'
        },
        sulfur_gold_vein: {
            rock: '#6B665B',
            rockDark: '#4D4940',
            timber: '#9C6B3F',
            plank: '#754D2B',
            iron: '#3E434A',
            brass: '#E2B44A',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_iron_shoring;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.42,
        crownH: 0.34,
        archW: 1.16,
        archH: wallHeight - 0.56,
        postW: 0.18,
        postD: 0.42,
        capBeamH: 0.22,
        capBeamD: 0.46,
        soleH: 0.12,
        soleD: 0.44,
        gateH: 1.48,
        cribRows: cribRowCount,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matRock = makeMat('mat_shaft_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.89,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matRockDark = makeMat('mat_shaft_rock_dark', 'stone_mineral', {
        color: pal.rockDark,
        roughness: 0.85,
        metalness: 0.04,
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTimber = makeMat('mat_shaft_timber', 'wood_natural', {
        color: pal.timber,
        roughness: 0.74,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood',
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matPlank = makeMat('mat_shaft_plank', 'secondary_trim', {
        color: pal.plank,
        roughness: 0.78,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood',
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_shaft_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_shaft_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_shaft_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDecalSign = makeCanvasDecal('mat_shaft_decal_sign', (ctx, w, h) => {
        ctx.fillStyle = '#23272E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 22, 0);
            ctx.lineTo(sx - 10, h);
            ctx.lineTo(sx - 32, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2229';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#F5C451';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHAFT 04 · 240M', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 192, roughness: 0.46, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_iron_shoring;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shaft_rock) matByName.mat_shaft_rock.color.set(p.rock);
        if (matByName.mat_shaft_rock_dark) matByName.mat_shaft_rock_dark.color.set(p.rockDark);
        if (matByName.mat_shaft_timber) matByName.mat_shaft_timber.color.set(p.timber);
        if (matByName.mat_shaft_plank) matByName.mat_shaft_plank.color.set(p.plank);
        if (matByName.mat_shaft_iron) matByName.mat_shaft_iron.color.set(p.iron);
        if (matByName.mat_shaft_brass) matByName.mat_shaft_brass.color.set(p.brass);
        if (matByName.mat_shaft_glow) {
            matByName.mat_shaft_glow.color.set(g);
            setDayEmissive(matByName.mat_shaft_glow, g, 0.38);
            setNightEmissive(matByName.mat_shaft_glow, g, 1.65);
        }
    });

    // 1. Seamless 2.000m Mating Rock Wall Frame (Flush at x = ±1.000m via flatAxes: ['x'])
    const sideRockW = (L.wallW - L.archW) * 0.5;
    const pierBodyH = L.wallH - L.crownH - L.dadoH;
    const rockPierGeo = makeRoundedBox(sideRockW, pierBodyH, L.wallD, 0.012, {
        segments: 1,
        smoothness: L.smoothness,
        flatAxes: ['x']
    });
    const rockDadoGeo = makeRoundedBox(sideRockW, L.dadoH, L.wallD + 0.032, 0.012, {
        segments: 1,
        smoothness: L.smoothness,
        flatAxes: ['x']
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sideRockW * 0.5);

        const dado = markNamedPart(makeMesh(`rock_dado_${tag}`, rockDadoGeo, matRockDark));
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pier = markNamedPart(makeMesh(`rock_pier_${tag}`, rockPierGeo, matRock));
        pier.position.set(pierX, L.dadoH + pierBodyH * 0.5, 0);
        animGroup.add(pier);
    }
    rockPierGeo.dispose();
    rockDadoGeo.dispose();

    const crownHeader = markNamedPart(makeMesh(
        'rock_crown_header',
        makeRoundedBox(L.wallW, L.crownH, L.wallD + 0.024, 0.014, {
            segments: 1,
            smoothness: L.smoothness,
            flatAxes: ['x']
        }),
        matRockDark
    ));
    crownHeader.position.set(0, L.wallH - L.crownH * 0.5, 0);
    animGroup.add(crownHeader);

    // 2. Recessed Mine Gallery Vestibule (recessDepth = 0.20m >= 0.18m to satisfy BLIND_SEALED_DOOR)
    const vestibule = markNamedPart(makeMesh(
        'shaft_vestibule',
        makeRecessedPanel(L.archW - 0.016, L.archH, 0.24, 0.055, 0.20, 0.010),
        matRockDark
    ));
    vestibule.position.set(0, L.soleH + L.archH * 0.5, -0.035);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    // 3. Heavy Timber Shoring Frame (Clamped strictly inside x in [-0.992, +0.992])
    const soleBeam = markNamedPart(makeMesh(
        'timber_sole_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(1.976, L.soleH, L.soleD, 0.014, 2, L.smoothness)),
        matTimber
    ));
    soleBeam.position.set(0, L.soleH * 0.5, 0);
    animGroup.add(soleBeam);

    const postXAbs = L.archW * 0.5 + L.postW * 0.5 - 0.01;
    const capBottomY = L.wallH - L.crownH - L.capBeamH * 0.5 + 0.04;
    const postH = capBottomY - L.soleH + 0.03;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.018, 2, L.smoothness));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, 0.16, L.postD + 0.036, 0.012, 1, 2.6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * postXAbs;

        const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matTimber));
        post.position.set(px, L.soleH + postH * 0.5 - 0.01, 0);
        animGroup.add(post);

        const shoe = makeMesh(`post_iron_shoe_${tag}`, shoeGeo, matIron);
        shoe.position.set(px, L.soleH + 0.08 - 0.008, 0);
        animGroup.add(shoe);
    }
    postGeo.dispose();
    shoeGeo.dispose();

    const capBeamY = capBottomY + L.capBeamH * 0.5;
    const capBeam = markNamedPart(makeMesh(
        'timber_cap_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(1.976, L.capBeamH, L.capBeamD, 0.018, 2, L.smoothness)),
        matTimber
    ));
    capBeam.position.set(0, capBeamY, 0);
    animGroup.add(capBeam);

    const collarBeam = markNamedPart(makeMesh(
        'timber_collar_beam',
        makeRoundedBox(L.archW + 0.24, 0.13, L.postD - 0.04, 0.014, 2, L.smoothness),
        matPlank
    ));
    collarBeam.position.set(0, capBottomY - 0.055, 0);
    animGroup.add(collarBeam);

    // 4. Diagonal Timber Knee Braces & Forged Iron Corner Gussets + 1.5x Brass Bolts
    const gussetPts = [
        [-0.14, 0.14],
        [0.14, 0.14],
        [0.14, -0.02],
        [-0.02, -0.14],
        [-0.14, -0.14]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(gussetPts, L.postD + 0.044, 0.010, { axis: 'z', cornerRadius: 0.010 })
    );
    const rBolt = 0.022;
    const boltGeo = makeRoundedBox(rBolt * 2, rBolt * 2, L.postD + 0.068, 0.006, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * postXAbs;

        const brace = markNamedPart(makeStrutBetween(
            `timber_knee_brace_${tag}`,
            [px - sgn * (L.postW * 0.35), capBottomY - 0.46, 0],
            [px - sgn * 0.38, capBottomY + 0.02, 0],
            [0.058, 0.054],
            matTimber,
            { embed: 0.025, radialSeg: 8, parent: animGroup }
        ));
        brace.castShadow = true;

        const gusset = markNamedPart(makeMesh(`iron_gusset_${tag}`, gussetGeo, matIron));
        gusset.position.set(px - sgn * 0.04, capBottomY - 0.02, 0);
        if (sgn < 0) gusset.rotation.y = Math.PI;
        animGroup.add(gusset);

        const b1 = makeMesh(`gusset_bolt_top_${tag}`, boltGeo, matBrass);
        b1.position.set(px - sgn * 0.09, capBottomY + 0.05, 0);
        const b2 = makeMesh(`gusset_bolt_side_${tag}`, boltGeo, matBrass);
        b2.position.set(px, capBottomY - 0.09, 0);
        animGroup.add(b1, b2);
    }
    gussetGeo.dispose();
    boltGeo.dispose();

    // 5. Horizontal Timber Lagging Planks & Seated Cribbing Supply Shelf (embed >= 0.010m)
    const plankGeo = makeRoundedBox(1.88, 0.11, 0.048, 0.010, 1, 2.4);
    const yStartPlank = L.dadoH + 0.26;
    const ySpanPlank = Math.max(0.65, capBottomY - 0.42 - yStartPlank);
    for (let i = 0; i < L.cribRows; i++) {
        const frac = L.cribRows > 1 ? i / (L.cribRows - 1) : 0.5;
        const py = yStartPlank + frac * ySpanPlank;
        const tiltZ = ((i % 2 === 0 ? 1 : -1) * 0.008);
        const plank = makeMesh(`lagging_plank_${i + 1}`, plankGeo, matPlank);
        plank.position.set(0, py, -L.wallD * 0.5 - 0.012);
        plank.rotation.z = tiltZ;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // Side cribbing crossbars + seated timber supply pallet deck on right pier
    const shelfY = L.dadoH + 0.56;
    const shelfCenterX = -0.78;
    const crossbarGeo = makeRoundedBox(0.32, 0.055, L.wallD + 0.14, 0.008, 1, 2.5);
    for (const [ci, dx] of [[1, -0.11], [2, 0.11]]) {
        const bar = makeMesh(`crib_crossbar_${ci}`, crossbarGeo, matIron);
        bar.position.set(shelfCenterX + dx, shelfY, 0.02);
        animGroup.add(bar);
    }
    crossbarGeo.dispose();

    const supplyDeck = markNamedPart(makeMesh(
        'crib_supply_deck',
        makeRoundedBox(0.34, 0.052, L.wallD + 0.12, 0.010, 1, 2.4),
        matTimber
    ));
    // Seated with 0.012m embed directly into the aligned crossbars
    supplyDeck.position.set(shelfCenterX, shelfY + 0.055 * 0.5 + 0.052 * 0.5 - 0.012, 0.02);
    animGroup.add(supplyDeck);

    // 6. Overhead Hazard Stencil Signboard + Conformal Surface Decal
    const signBoard = markNamedPart(makeMesh(
        'hazard_sign_board',
        makeRoundedBox(0.58, 0.24, 0.036, 0.008, 1, 2.5),
        matIron
    ));
    signBoard.position.set(0, capBeamY, L.capBeamD * 0.5 + 0.012);
    animGroup.add(signBoard);

    mountSurfaceDecal('decal_shaft_sign', signBoard, matDecalSign, [0.52, 0.19], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 7. Articulated Mine Shaft Timber Safety Gate (`door_l_pivot` -> `door_open_offset`)
    const gateW = L.archW - 0.10;
    const hingeX = -gateW * 0.5;
    const hingeZ = L.wallD * 0.5 - 0.03;
    const doorPivot = markNamedPart(mountPivotAtLocal(
        'door_l_pivot',
        animGroup,
        [hingeX, L.soleH, hingeZ],
        {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-100, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', {
        rot: [0, -openAmount * 1.48, 0]
    });

    const stileGeo = makeRoundedBox(0.085, L.gateH, 0.064, 0.010, 1, 2.5);
    const stileHinge = markNamedPart(makeMesh('gate_stile_hinge', stileGeo, matTimber));
    stileHinge.position.set(0.045, L.gateH * 0.5, 0);
    const stileLatch = makeMesh('gate_stile_latch', stileGeo, matTimber);
    stileLatch.position.set(gateW - 0.045, L.gateH * 0.5, 0);
    doorOff.add(stileHinge, stileLatch);
    stileGeo.dispose();

    const railGeo = makeRoundedBox(gateW - 0.04, 0.088, 0.052, 0.010, 1, 2.5);
    const railBot = makeMesh('gate_rail_bot', railGeo, matPlank);
    railBot.position.set(gateW * 0.5, 0.24, 0);
    const railTop = makeMesh('gate_rail_top', railGeo, matPlank);
    railTop.position.set(gateW * 0.5, L.gateH - 0.22, 0);
    doorOff.add(railBot, railTop);
    railGeo.dispose();

    const gateDiag = makeStrutBetween(
        'gate_diag_brace',
        [0.06, 0.24, 0],
        [gateW - 0.06, L.gateH - 0.22, 0],
        [0.036, 0.036],
        matPlank,
        { embed: 0.02, radialSeg: 8, parent: doorOff }
    );
    gateDiag.castShadow = true;

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(gateW * 0.88, 0.062, 0.078, 0.008, 1, 2.6));
    for (const [si, sy] of [[1, 0.24], [2, L.gateH - 0.22]]) {
        const strap = makeMesh(`gate_iron_strap_${si}`, strapGeo, matIron);
        strap.position.set(gateW * 0.48, sy, 0);
        doorOff.add(strap);
    }
    strapGeo.dispose();

    const latchHandle = makeMesh(
        'gate_latch_handle',
        makeRoundedBox(0.045, 0.18, 0.095, 0.008, 1, 2.5),
        matBrass
    );
    latchHandle.position.set(gateW - 0.09, L.gateH * 0.56, 0.025);
    doorOff.add(latchHandle);

    // 8. Optional Hanging Miner's Lantern & Glowing Ore Vein Cluster (Hero Asymmetry)
    if (hasLanternAndOre) {
        const lanternX = postXAbs - 0.02;
        const lanternY = 1.92;
        const lanternZ = L.postD * 0.5 + 0.11;

        const hookBracket = markNamedPart(makeMesh(
            'lantern_hook_bracket',
            makeRoundedBox(0.052, 0.14, 0.18, 0.008, 1, 2.5),
            matIron
        ));
        hookBracket.position.set(lanternX, lanternY + 0.14, L.postD * 0.5 + 0.05);

        const lanternCap = makeMesh(
            'lantern_cap',
            makeRoundedBox(0.15, 0.055, 0.15, 0.012, 1, 2.5),
            matBrass
        );
        lanternCap.position.set(lanternX, lanternY + 0.05, lanternZ);

        const rLantern = 0.058;
        const lanternCore = markNamedPart(makeMesh(
            'lantern_core_glow',
            makeFaceted(new THREE.OctahedronGeometry(rLantern, 1)),
            matGlow,
            false
        ));
        lanternCore.position.set(lanternX, lanternY - 0.02, lanternZ);

        const lanternBase = makeMesh(
            'lantern_base',
            makeRoundedBox(0.13, 0.048, 0.13, 0.010, 1, 2.5),
            matIron
        );
        lanternBase.position.set(lanternX, lanternY - 0.09, lanternZ);
        animGroup.add(hookBracket, lanternCap, lanternCore, lanternBase);

        const oreSpecs = [
            { pos: [0.80, 0.78, L.wallD * 0.5 + 0.02], rot: [0.22, 0.15, -0.28], r: 0.068 },
            { pos: [0.85, 0.92, L.wallD * 0.5 + 0.015], rot: [-0.18, 0.32, 0.18], r: 0.052 },
            { pos: [-0.82, 1.48, -L.wallD * 0.5 - 0.015], rot: [0.25, -0.20, 0.30], r: 0.058 }
        ];
        for (let i = 0; i < oreSpecs.length; i++) {
            const spec = oreSpecs[i];
            const crystal = makeMesh(
                `ore_crystal_${i + 1}`,
                bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(spec.r, 0))),
                matGlow,
                false
            );
            crystal.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
            crystal.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
            animGroup.add(crystal);
        }
    }

    // 9. Standard 2.000m Modular Sockets & Analytical Box Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-postXAbs, 1.72, L.postD * 0.5 + 0.02], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tool']
    });

    addAutoCollider(animGroup, {
        name: 'col_shaft_main',
        type: 'box',
        parentNode: animGroup,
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