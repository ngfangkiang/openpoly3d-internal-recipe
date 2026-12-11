// Asset: modular_bunker_corner_sloped | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked sloped concrete bunker corner bastion with recessed embrasure, rear conduits & roof defense variants.
// Rig: static_diorama | Sockets: snap_left, snap_right, roof_mount | Colliders: main wall box + sloped glacis OBB.

export const meta = {
    id: 'modular_bunker_corner_sloped',
    name: 'Modular Bunker Corner Sloped',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'cover_fortification'],
    sceneTags: ['bunker', 'modular', 'corner', 'sloped', 'concrete', 'military', 'industrial', 'fortification'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fortress_concrete', options: ['fortress_concrete', 'desert_outpost', 'arctic_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasEmbrasure: { type: 'boolean', group: 'structure', default: true },
        topDefenseStyle: { type: 'select', group: 'structure', default: 'parapet_shield', options: ['flush_deck', 'parapet_shield', 'beacon_mast'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Fortress Sloped Corner', values: { colorway: 'fortress_concrete', accentColor: '', wallHeight: 3.0, hasEmbrasure: true, topDefenseStyle: 'parapet_shield', nightMode: false } },
        compact_min: { label: 'Low Bare Glacis', values: { colorway: 'fortress_concrete', accentColor: '', wallHeight: 2.6, hasEmbrasure: false, topDefenseStyle: 'flush_deck', nightMode: false } },
        grand_max: { label: 'Tall Outpost Beacon', values: { colorway: 'desert_outpost', accentColor: '', wallHeight: 3.4, hasEmbrasure: true, topDefenseStyle: 'beacon_mast', nightMode: false } },
        night_or_state: { label: 'Night Watch Bastion', values: { colorway: 'fortress_concrete', accentColor: '#FF9E2C', wallHeight: 3.0, hasEmbrasure: true, topDefenseStyle: 'beacon_mast', nightMode: true } },
        alt_silhouette: { label: 'Arctic Shield Wall', values: { colorway: 'arctic_bastion', accentColor: '#00E5FF', wallHeight: 3.2, hasEmbrasure: false, topDefenseStyle: 'parapet_shield', nightMode: false } }
    },
    relatedAssets: ['modular_bunker_wall_straight', 'modular_bunker_blast_door', 'modular_bunker_roof_turret_pad', 'modular_bunker_inner_corner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fortress_concrete', 'desert_outpost', 'arctic_bastion'], 'fortress_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasEmbrasure = options.hasEmbrasure !== undefined ? Boolean(options.hasEmbrasure) : true;
    const topDefenseStyle = pick(options.topDefenseStyle, ['flush_deck', 'parapet_shield', 'beacon_mast'], 'parapet_shield');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasEmbrasure, topDefenseStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fortress_concrete: { concrete: '#78808A', concreteDark: '#565D67', armor: '#3D444E', steel: '#8B97A4', brass: '#C99A48', glass: '#7FC5E8', glow: '#FF9E2C', hazard: '#E5A93B' },
        desert_outpost: { concrete: '#B8A284', concreteDark: '#8E7B62', armor: '#4E4A42', steel: '#95918A', brass: '#D4A24C', glass: '#8CD4E8', glow: '#FF9E2C', hazard: '#D97B29' },
        arctic_bastion: { concrete: '#CBD5DF', concreteDark: '#94A2B0', armor: '#45515E', steel: '#A8B5C2', brass: '#C4A055', glass: '#8FD3F4', glow: '#00E5FF', hazard: '#3BA8E5' }
    };
    const pal = PALETTES[colorway] || PALETTES.fortress_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dadoH = 0.54;
    const corniceH = 0.24;
    const shaftTopY = wallHeight - corniceH;
    const slopeSpanY = shaftTopY - dadoH;
    const glacisBotZ = 0.64;
    const glacisTopZ = 0.34;
    const slopeRad = Math.atan2(glacisBotZ - glacisTopZ, slopeSpanY);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wingW: 0.42,
        wingD: 0.42,
        wingCenterZ: -0.14,
        dadoH,
        corniceH,
        shaftTopY,
        slopeSpanY,
        bastionW: 1.20,
        rearZ: -0.35,
        glacisBaseZ: 0.70,
        glacisBotZ,
        glacisTopZ,
        slopeRad,
        embY: dadoH + slopeSpanY * 0.60,
        rBolt: 0.022,
        rPipe: 0.026,
        rPadeye: 0.045,
        rMast: 0.032,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const evalGlacisZ = (y) => {
        const t = clamp((y - L.dadoH) / L.slopeSpanY, 0, 1, 0.5);
        return L.glacisBotZ + (L.glacisTopZ - L.glacisBotZ) * t;
    };

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.89, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matConcreteDark = makeMat('mat_bunker_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark, roughness: 0.85, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_bunker_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.72,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_bunker_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bunker_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_bunker_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.22,
        transparent: true, opacity: 0.58, depthWrite: false
    });
    const matEmissive = makeMat('mat_bunker_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalMat = makeCanvasDecal('mat_bunker_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(0, 0, w, 28);
        ctx.fillStyle = '#1E2228';
        for (let sx = -40; sx < w + 40; sx += 36) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 18, 0);
            ctx.lineTo(sx + 6, 28);
            ctx.lineTo(sx - 12, 28);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#6B7582';
        ctx.lineWidth = 4;
        ctx.strokeRect(4, 34, w - 8, h - 38);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.52, w - 24);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 20px monospace';
        ctx.fillText('SLOPED BASTION', w * 0.5, h * 0.80, w - 24);
    }, { width: 256, height: 160, roughness: 0.52, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fortress_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_concrete_dark) matByName.mat_bunker_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_bunker_armor) matByName.mat_bunker_armor.color.set(p.armor);
        if (matByName.mat_bunker_steel) matByName.mat_bunker_steel.color.set(p.steel);
        if (matByName.mat_bunker_emissive) {
            matByName.mat_bunker_emissive.color.set(g);
            setDayEmissive(matByName.mat_bunker_emissive, g, 0.28);
            setNightEmissive(matByName.mat_bunker_emissive, g, 1.55);
        }
    });

    // 1. Primary 2.000m Grid-Locked Mating Wing Piers (flush flat x = +-1.000m, zero vertical overlap)
    const wingDadoGeo = makeRoundedBox(L.wingW, L.dadoH, L.wingD + 0.06, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const wingShaftGeo = makeRoundedBox(L.wingW, L.slopeSpanY, L.wingD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const wingCorniceGeo = makeRoundedBox(L.wingW, L.corniceH, L.wingD + 0.08, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (L.wallW * 0.5 - L.wingW * 0.5);

        const dado = markNamedPart(makeMesh(`wing_dado_${tag}`, wingDadoGeo, matConcreteDark));
        dado.position.set(wx, L.dadoH * 0.5, L.wingCenterZ + 0.01);
        animGroup.add(dado);

        const shaft = markNamedPart(makeMesh(`wing_shaft_${tag}`, wingShaftGeo, matConcrete));
        shaft.position.set(wx, L.dadoH + L.slopeSpanY * 0.5, L.wingCenterZ);
        animGroup.add(shaft);

        const cornice = markNamedPart(makeMesh(`wing_cornice_${tag}`, wingCorniceGeo, matConcreteDark));
        cornice.position.set(wx, L.wallH - L.corniceH * 0.5, L.wingCenterZ + 0.02);
        animGroup.add(cornice);
    }
    wingDadoGeo.dispose();
    wingShaftGeo.dispose();
    wingCorniceGeo.dispose();

    // 2. Primary Sloped Corner Bastion Core (battered concrete glacis profile, axis:'x' => u=Z, v=Y)
    const bastionProfile = [
        [L.rearZ + 0.012, 0],
        [L.glacisBaseZ, 0],
        [L.glacisBotZ, L.dadoH],
        [L.glacisTopZ, L.shaftTopY],
        [L.glacisTopZ + 0.06, L.wallH],
        [L.rearZ + 0.012, L.wallH]
    ];
    const bastionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bastionProfile, L.bastionW, 0.022, {
        axis: 'x', cornerRadius: 0.022, bevelSegments: 2
    }));
    const bastionCore = markNamedPart(makeMesh('bastion_sloped_core', bastionGeo, matConcrete));
    bastionCore.position.set(0, 0, 0);
    animGroup.add(bastionCore);
    bastionGeo.dispose();

    // 3. Secondary 45-deg Chamfered Sloped Glacis Cheeks (strictly inside |x| <= 0.94m)
    const cheekProfile = [
        [L.wingCenterZ + 0.06, 0],
        [L.glacisBaseZ - 0.14, 0],
        [L.glacisBotZ - 0.16, L.dadoH],
        [L.glacisTopZ - 0.14, L.shaftTopY],
        [L.wingCenterZ + 0.06, L.shaftTopY + 0.04]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, 0.24, 0.016, {
        axis: 'x', cornerRadius: 0.016, bevelSegments: 2
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`bastion_glacis_cheek_${tag}`, cheekGeo, matConcreteDark));
        cheek.position.set(sgn * 0.68, 0, -0.02);
        cheek.rotation.y = sgn * 0.24;
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // 4. Secondary Heavy Armored Buttress Ribs & Base Deflector Apron
    const ribFullProfile = [
        [L.glacisBaseZ - 0.08, 0.04],
        [L.glacisBaseZ + 0.06, 0.04],
        [L.glacisBotZ + 0.055, L.dadoH],
        [L.glacisTopZ + 0.055, L.shaftTopY],
        [L.glacisTopZ - 0.05, L.shaftTopY]
    ];
    const ribFullGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribFullProfile, 0.086, 0.010, {
        axis: 'x', cornerRadius: 0.010, bevelSegments: 2
    }));
    for (const [tag, rx] of [['l', 0.46], ['r', -0.46]]) {
        const rib = markNamedPart(makeMesh(`bastion_buttress_rib_${tag}`, ribFullGeo, matArmor));
        rib.position.set(rx, 0, 0);
        animGroup.add(rib);
    }
    ribFullGeo.dispose();

    const centerRibTopY = hasEmbrasure ? L.embY - 0.24 : L.shaftTopY;
    const centerRibTopZ = evalGlacisZ(centerRibTopY);
    const ribCenterProfile = [
        [L.glacisBaseZ - 0.08, 0.04],
        [L.glacisBaseZ + 0.06, 0.04],
        [L.glacisBotZ + 0.055, L.dadoH],
        [centerRibTopZ + 0.055, centerRibTopY],
        [centerRibTopZ - 0.05, centerRibTopY]
    ];
    const ribCenterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribCenterProfile, 0.094, 0.010, {
        axis: 'x', cornerRadius: 0.010, bevelSegments: 2
    }));
    const centerRib = markNamedPart(makeMesh('bastion_buttress_rib_c', ribCenterGeo, matArmor));
    animGroup.add(centerRib);
    ribCenterGeo.dispose();

    const apronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.glacisBaseZ - 0.06, 0],
        [L.glacisBaseZ + 0.11, 0],
        [L.glacisBaseZ + 0.08, 0.16],
        [L.glacisBaseZ - 0.06, 0.22]
    ], 1.12, 0.012, { axis: 'x', cornerRadius: 0.010 }));
    const apron = markNamedPart(makeMesh('glacis_deflector_apron', apronGeo, matArmor));
    animGroup.add(apron);
    apronGeo.dispose();

    // 5. Optional Armored Firing Embrasure Slit (structure knob: hasEmbrasure)
    if (hasEmbrasure) {
        const embZ = evalGlacisZ(L.embY);
        const embGroup = new THREE.Group();
        embGroup.name = 'embrasure_assembly';
        embGroup.position.set(0, L.embY, embZ + 0.018);
        embGroup.rotation.x = -L.slopeRad;
        animGroup.add(embGroup);

        const embFrame = markNamedPart(makeMesh('embrasure_recess_frame', makeRecessedPanel(0.76, 0.32, 0.16, 0.065, 0.11, 0.012), matArmor));
        embFrame.position.set(0, 0, -0.02);
        embGroup.add(embFrame);

        const embGlass = markNamedPart(makeMesh('embrasure_ballistic_glass', makeRoundedBox(0.60, 0.16, 0.024, 0.006, 1, 2.4), matGlass, false));
        embGlass.position.set(0, 0, -0.01);
        embGroup.add(embGlass);

        const embBar = markNamedPart(makeMesh('embrasure_status_strip', makeRoundedBox(0.48, 0.032, 0.022, 0.006, 1, 2.4), matEmissive, false));
        embBar.position.set(0, 0.045, -0.032);
        embGroup.add(embBar);

        const blastHood = markNamedPart(makeMesh('embrasure_blast_hood', bakeConvexEdgeHighlight(makeRoundedBox(0.84, 0.08, 0.24, 0.014, 2, 2.5)), matSteel));
        blastHood.position.set(0, 0.175, 0.065);
        blastHood.rotation.x = 0.22;
        embGroup.add(blastHood);

        const sillPlate = makeMesh('embrasure_sill_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.80, 0.056, 0.18, 0.010, 1, 2.5)), matSteel);
        sillPlate.position.set(0, -0.17, 0.03);
        embGroup.add(sillPlate);
    }

    // 6. Tertiary Armor Plates, Chunky 1.5x Rivet Bolts & Stencil ID Decal
    const rivetPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.56, 0.036, 0.008, 1, 2.5));
    const midY = L.dadoH + L.slopeSpanY * 0.34;
    const midZ = evalGlacisZ(midY);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(`armor_rivet_plate_${tag}`, rivetPlateGeo, matSteel);
        plate.position.set(sgn * 0.24, midY, midZ + 0.014);
        plate.rotation.x = -L.slopeRad;
        animGroup.add(plate);
    }
    rivetPlateGeo.dispose();

    const idPlate = markNamedPart(makeMesh('bunker_id_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.22, 0.032, 0.008, 1, 2.5)), matArmor));
    idPlate.position.set(-0.79, 1.38, L.wingCenterZ + L.wingD * 0.5 + 0.012);
    animGroup.add(idPlate);
    mountSurfaceDecal('bunker_stencil_decal', idPlate, decalMat, [0.32, 0.19], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt * 0.85, 0.022], [0, 0.026]], 6);
    const boltPositions = [
        [-0.46, L.dadoH + 0.25], [0.46, L.dadoH + 0.25],
        [-0.46, L.shaftTopY - 0.24], [0.46, L.shaftTopY - 0.24],
        [-0.78, L.dadoH * 0.52], [0.78, L.dadoH * 0.52]
    ];
    for (let i = 0; i < boltPositions.length; i++) {
        const [bx, by] = boltPositions[i];
        const bolt = makeMesh(`bolt_front_${i + 1}`, boltGeo, matBrass);
        if (Math.abs(bx) < 0.55) {
            bolt.position.set(bx, by, evalGlacisZ(by) + 0.048);
            bolt.rotation.x = Math.PI * 0.5 - L.slopeRad;
        } else {
            bolt.position.set(bx, by, L.wingCenterZ + L.wingD * 0.5 + 0.032);
            bolt.rotation.x = Math.PI * 0.5;
        }
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 7. Back-3/4 Interior Detail (recessed alcove, armored conduits, comms box, grab rungs)
    const rearAlcove = markNamedPart(makeMesh('rear_alcove_panel', makeRecessedPanel(0.96, L.slopeSpanY * 0.72, 0.08, 0.07, 0.045, 0.010, { upAxis: '-z' }), matConcreteDark));
    rearAlcove.position.set(0, L.dadoH + L.slopeSpanY * 0.46, L.rearZ - 0.012);
    animGroup.add(rearAlcove);

    for (const [cname, cy] of [['rear_conduit_upper', L.shaftTopY - 0.16], ['rear_conduit_lower', L.dadoH + 0.18]]) {
        const pipeGeo = makeTaperedTube([[-0.94, cy, L.rearZ - 0.032], [0.94, cy, L.rearZ - 0.032]], L.rPipe, 8, 8);
        const pipe = markNamedPart(makeMesh(cname, pipeGeo, matSteel));
        animGroup.add(pipe);
        pipeGeo.dispose();
    }

    const commsBox = markNamedPart(makeMesh('rear_comms_box', bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.36, 0.10, 0.012, 2, 2.5)), matArmor));
    commsBox.position.set(-0.74, 1.48, L.rearZ - 0.045);
    animGroup.add(commsBox);

    const commsLed = makeMesh('rear_comms_led', makeRoundedBox(0.06, 0.024, 0.02, 0.004, 1, 2.4), matEmissive, false);
    commsLed.position.set(-0.74, 1.58, L.rearZ - 0.098);
    animGroup.add(commsLed);

    const rungGeo = makeTaperedTube([[-0.12, 0, 0], [-0.12, 0, -0.07], [0.12, 0, -0.07], [0.12, 0, 0]], 0.014, 10, 6);
    for (let r = 0; r < 3; r++) {
        const rung = makeMesh(`rear_grab_rung_${r + 1}`, rungGeo, matSteel);
        rung.position.set(0.74, 0.92 + r * 0.48, L.rearZ + 0.01);
        animGroup.add(rung);
    }
    rungGeo.dispose();

    // 8. Top-Down Roof Deck Detail & Structure Variants (topDefenseStyle)
    const roofHatch = markNamedPart(makeMesh('roof_hatch_panel', makeRecessedPanel(0.58, 0.08, 0.44, 0.06, 0.04, 0.010, { upAxis: '+y' }), matArmor));
    roofHatch.position.set(-0.22, L.wallH + 0.026, 0.02);
    animGroup.add(roofHatch);

    const roofVent = markNamedPart(makeMesh('roof_vent_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.14, 0.28, 0.014, 2, 2.5)), matSteel));
    roofVent.position.set(0.34, L.wallH + 0.055, 0.02);
    animGroup.add(roofVent);

    const padeyeGeo = new THREE.TorusGeometry(L.rPadeye, 0.014, 6, 12);
    for (const [tag, px] of [['l', 0.80], ['r', -0.80]]) {
        const padeye = makeMesh(`roof_padeye_${tag}`, padeyeGeo, matBrass);
        padeye.position.set(px, L.wallH + 0.032, L.wingCenterZ + 0.02);
        animGroup.add(padeye);
    }
    padeyeGeo.dispose();

    if (topDefenseStyle === 'parapet_shield') {
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.44, 0.072, 0.014, 2, 2.5));
        for (const [tag, sx] of [['l', 0.48], ['r', -0.48]]) {
            const shield = markNamedPart(makeMesh(`parapet_shield_${tag}`, shieldGeo, matArmor));
            shield.position.set(sx, L.wallH + 0.20, L.glacisTopZ - 0.02);
            shield.rotation.x = -0.18;
            animGroup.add(shield);

            makeStrutBetween(`parapet_brace_${tag}`, [sx, L.wallH - 0.02, L.wingCenterZ + 0.14], [sx, L.wallH + 0.30, L.glacisTopZ - 0.04], 0.022, matSteel, { embed: 0.02, parent: animGroup });
        }
        shieldGeo.dispose();

        const merlonCap = markNamedPart(makeMesh('parapet_center_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.26, 0.24, 0.14, 0.014, 2, 2.5)), matConcreteDark));
        merlonCap.position.set(0, L.wallH + 0.10, L.glacisTopZ - 0.04);
        animGroup.add(merlonCap);
    } else if (topDefenseStyle === 'beacon_mast') {
        const mastBase = markNamedPart(makeMesh('beacon_mast_plinth', bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.12, 0.28, 0.014, 2, 2.5)), matArmor));
        mastBase.position.set(0.62, L.wallH + 0.045, 0.06);
        animGroup.add(mastBase);

        const mastGeo = makeLatheProfile([
            [0, 0], [L.rMast * 1.4, 0], [L.rMast, 0.12], [L.rMast * 0.72, 0.74], [L.rMast * 1.15, 0.78], [0, 0.80]
        ], 10);
        const mast = markNamedPart(makeMesh('beacon_mast_pole', mastGeo, matSteel));
        mast.position.set(0.62, L.wallH + 0.08, 0.06);
        animGroup.add(mast);
        mastGeo.dispose();

        const beaconCore = markNamedPart(makeMesh('beacon_lamp_core', makeLatheProfile([
            [0, 0], [0.055, 0.01], [0.062, 0.08], [0.048, 0.14], [0, 0.15]
        ], 10), matEmissive, false));
        beaconCore.position.set(0.62, L.wallH + 0.86, 0.06);
        animGroup.add(beaconCore);

        const beaconCap = makeMesh('beacon_lamp_cap', makeLatheProfile([
            [0, 0], [0.072, 0], [0.056, 0.032], [0, 0.042]
        ], 10), matArmor);
        beaconCap.position.set(0.62, L.wallH + 1.00, 0.06);
        animGroup.add(beaconCap);
    }

    // 9. Standard 2m Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.wallH, 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_bunker_wing',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, L.wingCenterZ],
        halfExtents: [1.0, L.wallH * 0.5, L.wingD * 0.5 + 0.03],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_bunker_glacis',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.48, (L.glacisBotZ + L.glacisTopZ) * 0.5 - 0.14],
        rot: [-L.slopeRad, 0, 0],
        halfExtents: [0.64, L.wallH * 0.48, 0.24],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}