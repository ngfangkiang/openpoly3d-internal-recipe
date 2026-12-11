// Asset: modular_gothic_crypt_pillar | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m Gothic Crypt Clustered Pillar Bay with Vault Springers & Wrought-Iron Sconces
// Grid-locked 2.000m span (x in [-1.0, +1.0]), shared world-height AO, static_diorama rig

export const meta = {
    id: 'modular_gothic_crypt_pillar',
    name: 'Modular Gothic Crypt Pillar',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'structural_column'],
    sceneTags: ['dungeon', 'gothic', 'crypt', 'pillar', 'column', 'modular', 'arch', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crypt', options: ['obsidian_crypt', 'weathered_limestone', 'mossy_catacomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.8, step: 0.2 },
        shaftRadius: { type: 'number', group: 'proportion', default: 0.30, min: 0.24, max: 0.36, step: 0.02 },
        hasVaultSpringers: { type: 'boolean', group: 'structure', default: true },
        hasBrazierSconces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Gothic Crypt Pillar',
            values: { colorway: 'obsidian_crypt', accentColor: '', wallHeight: 3.2, shaftRadius: 0.30, hasVaultSpringers: true, hasBrazierSconces: true, nightMode: false }
        },
        compact_min: {
            label: 'Bare Low Pier',
            values: { colorway: 'obsidian_crypt', accentColor: '', wallHeight: 2.8, shaftRadius: 0.24, hasVaultSpringers: false, hasBrazierSconces: false, nightMode: false }
        },
        grand_max: {
            label: 'Cathedral Nave Pillar',
            values: { colorway: 'weathered_limestone', accentColor: '', wallHeight: 3.8, shaftRadius: 0.36, hasVaultSpringers: true, hasBrazierSconces: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Crypt Night',
            values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', wallHeight: 3.4, shaftRadius: 0.30, hasVaultSpringers: true, hasBrazierSconces: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Catacomb Column',
            values: { colorway: 'mossy_catacomb', accentColor: '#3FB950', wallHeight: 3.2, shaftRadius: 0.32, hasVaultSpringers: false, hasBrazierSconces: true, nightMode: false }
        }
    },
    relatedAssets: [
        'golden_dungeon_arch_wall',
        'gothic_crypt_sarcophagus',
        'wrought_iron_crypt_gate',
        'modular_crypt_flagstone_floor'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crypt', 'weathered_limestone', 'mossy_catacomb'], 'obsidian_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.8, 3.2);
    const shaftRadius = clamp(options.shaftRadius, 0.24, 0.36, 0.30);
    const hasVaultSpringers = options.hasVaultSpringers !== undefined ? Boolean(options.hasVaultSpringers) : true;
    const hasBrazierSconces = options.hasBrazierSconces !== undefined ? Boolean(options.hasBrazierSconces) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, shaftRadius, hasVaultSpringers, hasBrazierSconces, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_crypt: { stone: '#5E6673', trim: '#414752', darkStone: '#323741', iron: '#2C313A', brass: '#C89B4B', ember: '#FF9E2C', decalInk: '#1F232A' },
        weathered_limestone: { stone: '#9B9486', trim: '#746D60', darkStone: '#595348', iron: '#353A42', brass: '#D4A24C', ember: '#FF9E2C', decalInk: '#3A342B' },
        mossy_catacomb: { stone: '#57655C', trim: '#3D4941', darkStone: '#2D3630', iron: '#2A3036', brass: '#B6944B', ember: '#3FB950', decalInk: '#1D2520' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crypt;
    const emberHex = resolveHex(accentColor, pal.ember);

    const beamH = 0.34;
    const corniceH = 0.14;
    const architraveH = beamH - corniceH;
    const pedH = 0.50;
    const baseMouldH = 0.22;
    const capH = 0.40;
    const abacusH = 0.12;
    const baseTopY = pedH + baseMouldH;
    const capTopY = wallHeight - beamH;
    const capBotY = capTopY - capH;
    const shaftH = capBotY - baseTopY;
    const pedW = Math.min(0.92, shaftRadius * 2.55);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        rShaft: shaftRadius,
        rCol: shaftRadius * 0.27,
        pedW,
        pedH,
        baseMouldH,
        baseTopY,
        shaftH,
        capBotY,
        capTopY,
        capH,
        abacusH,
        beamH,
        corniceH,
        architraveH,
        beamD: Math.max(0.46, shaftRadius * 1.65),
        curbH: 0.16,
        curbD: 0.34,
        sconceY: baseTopY + shaftH * 0.56
    });

    const matStone = makeMat('mat_crypt_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_crypt_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_crypt_dark_stone', 'stone_mineral', {
        color: pal.darkStone,
        roughness: 0.90,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone'
    });
    const matIron = makeMat('mat_crypt_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_crypt_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_crypt_ember', 'emissive_core', {
        color: emberHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: emberHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: emberHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crypt_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.84);
        ctx.lineTo(w * 0.18, h * 0.40);
        ctx.quadraticCurveTo(w * 0.18, h * 0.14, w * 0.50, h * 0.08);
        ctx.quadraticCurveTo(w * 0.82, h * 0.14, w * 0.82, h * 0.40);
        ctx.lineTo(w * 0.82, h * 0.84);
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.22);
        ctx.lineTo(w * 0.50, h * 0.64);
        ctx.moveTo(w * 0.34, h * 0.38);
        ctx.lineTo(w * 0.66, h * 0.38);
        ctx.stroke();

        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.38, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.decalInk;
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IV · IX', w * 0.50, h * 0.75, w * 0.56);
    }, { width: 256, height: 256, roughness: 0.72, metalness: 0.18, transparent: true, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crypt;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_crypt_stone) matByName.mat_crypt_stone.color.set(p.stone);
        if (matByName.mat_crypt_trim) matByName.mat_crypt_trim.color.set(p.trim);
        if (matByName.mat_crypt_dark_stone) matByName.mat_crypt_dark_stone.color.set(p.darkStone);
        if (matByName.mat_crypt_iron) matByName.mat_crypt_iron.color.set(p.iron);
        if (matByName.mat_crypt_brass) matByName.mat_crypt_brass.color.set(p.brass);
        if (matByName.mat_crypt_ember) {
            matByName.mat_crypt_ember.color.set(eHex);
            setDayEmissive(matByName.mat_crypt_ember, eHex, 0.30);
            setNightEmissive(matByName.mat_crypt_ember, eHex, 1.65);
        }
    });

    const coreNodes = [];
    const topNodes = [];

    // 1. Structural 2.000m Mating Floor Curb Wings (flat x = +-1.000m, zero overlap with central socle)
    const wingSpan = (L.wallW - L.pedW) * 0.5;
    const curbWingGeo = makeRoundedBox(wingSpan, L.curbH, L.curbD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbWing = markNamedPart(makeMesh(`crypt_curb_wing_${tag}`, curbWingGeo, matTrim));
        curbWing.position.set(sgn * (L.wallW * 0.5 - wingSpan * 0.5), L.curbH * 0.5, 0);
        animGroup.add(curbWing);
    }
    curbWingGeo.dispose();

    // 2. Stepped Gothic Pedestal Socle & Octagonal Moulded Base
    const socleFootH = 0.14;
    const socleBodyH = L.pedH - socleFootH;
    const socleFoot = markNamedPart(makeMesh('pillar_socle_foot', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.08, socleFootH, L.pedW + 0.08, 0.014, 1, 2.5)), matDarkStone));
    socleFoot.position.set(0, socleFootH * 0.5, 0);
    animGroup.add(socleFoot);
    coreNodes.push(socleFoot);

    const socleBody = markNamedPart(makeMesh('pillar_socle_body', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, socleBodyH, L.pedW, 0.014, 1, 2.5)), matStone));
    socleBody.position.set(0, socleFootH + socleBodyH * 0.5, 0);
    animGroup.add(socleBody);
    coreNodes.push(socleBody);

    // Front & Back Recessed Crypt Reliquary Niches on Pedestal
    const nicheW = L.pedW * 0.58;
    const nicheH = socleBodyH * 0.72;
    const nicheD = 0.068;
    const nicheY = socleFootH + socleBodyH * 0.5;
    const frontNiche = markNamedPart(makeMesh('pedestal_niche_f', makeRecessedPanel(nicheW, nicheH, nicheD, 0.036, 0.042, 0.008), matTrim));
    frontNiche.position.set(0, nicheY, L.pedW * 0.5 + 0.016);
    animGroup.add(frontNiche);

    const frontTablet = makeMesh('pedestal_crest_tablet', makeRoundedBox(nicheW - 0.085, nicheH - 0.085, 0.018, 0.005, 1, 2.4), matDarkStone);
    frontTablet.position.set(0, nicheY, L.pedW * 0.5 + 0.016 - 0.008);
    animGroup.add(frontTablet);
    mountSurfaceDecal('pedestal_crest_decal', frontTablet, matCrestDecal, [nicheW - 0.10, nicheH - 0.10], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const backNiche = markNamedPart(makeMesh('pedestal_niche_b', makeRecessedPanel(nicheW, nicheH, nicheD, 0.036, 0.042, 0.008, { upAxis: '-z' }), matTrim));
    backNiche.position.set(0, nicheY, -(L.pedW * 0.5 + 0.016));
    animGroup.add(backNiche);

    const grateBarGeo = makeRoundedBox(0.016, nicheH - 0.07, 0.016, 0.004, 1, 2.5);
    for (const [gi, gx] of [-0.06, 0, 0.06].entries()) {
        const gBar = makeMesh(`pedestal_back_grate_${gi + 1}`, grateBarGeo, matIron);
        gBar.position.set(gx, nicheY, -(L.pedW * 0.5 + 0.022));
        animGroup.add(gBar);
    }
    grateBarGeo.dispose();

    // Octagonal Moulded Base (watertight lathe)
    const rBaseMax = L.pedW * 0.48;
    const baseMouldGeo = makeLatheProfile([
        [0, 0],
        [rBaseMax, 0],
        [rBaseMax, L.baseMouldH * 0.28],
        [rBaseMax * 0.88, L.baseMouldH * 0.46],
        [rBaseMax * 0.92, L.baseMouldH * 0.68],
        [L.rShaft * 1.14, L.baseMouldH * 0.88],
        [L.rShaft * 1.04, L.baseMouldH],
        [0, L.baseMouldH]
    ], 8);
    const baseMould = markNamedPart(makeMesh('pillar_base_moulding', bakeConvexEdgeHighlight(baseMouldGeo), matTrim));
    baseMould.position.set(0, L.pedH, 0);
    baseMould.rotation.y = Math.PI / 8;
    animGroup.add(baseMould);
    coreNodes.push(baseMould);

    // 3. Clustered Gothic Pillar Shaft (Octagonal Core + 4 Engaged Colonnettes + Iron Bands)
    const shaftCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.02, 0],
        [L.rShaft, L.shaftH * 0.15],
        [L.rShaft * 0.96, L.shaftH * 0.55],
        [L.rShaft * 0.93, L.shaftH * 0.92],
        [L.rShaft * 0.98, L.shaftH],
        [0, L.shaftH]
    ], 8);
    const shaftCore = markNamedPart(makeMesh('pillar_shaft_core', shaftCoreGeo, matStone));
    shaftCore.position.set(0, L.baseTopY, 0);
    shaftCore.rotation.y = Math.PI / 8;
    animGroup.add(shaftCore);
    coreNodes.push(shaftCore);

    // Mid-shaft octagonal stone astragal ring
    const midBandGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.10, 0],
        [L.rShaft * 1.16, 0.045],
        [L.rShaft * 1.10, 0.09],
        [0, 0.09]
    ], 8);
    const midBand = markNamedPart(makeMesh('pillar_shaft_astragal', bakeConvexEdgeHighlight(midBandGeo), matTrim));
    midBand.position.set(0, L.baseTopY + L.shaftH * 0.44, 0);
    midBand.rotation.y = Math.PI / 8;
    animGroup.add(midBand);

    // 4 Engaged Diagonal Gothic Colonnettes
    const colDist = L.rShaft * 0.84;
    const colGeo = makeLatheProfile([
        [0, 0],
        [L.rCol * 1.25, 0],
        [L.rCol * 1.25, 0.05],
        [L.rCol, 0.08],
        [L.rCol * 0.94, L.shaftH - 0.08],
        [L.rCol * 1.22, L.shaftH - 0.04],
        [L.rCol * 1.22, L.shaftH],
        [0, L.shaftH]
    ], 10);
    const colCorners = [
        ['fl', 1, 1],
        ['fr', -1, 1],
        ['bl', 1, -1],
        ['br', -1, -1]
    ];
    for (const [cTag, sx, sz] of colCorners) {
        const colMesh = markNamedPart(makeMesh(`pillar_colonnette_${cTag}`, colGeo, matTrim));
        colMesh.position.set(sx * colDist * 0.707, L.baseTopY, sz * colDist * 0.707);
        animGroup.add(colMesh);
    }
    colGeo.dispose();

    // 2 Forged-Iron Compression Clamping Bands with Chunky Brass Rivets
    const rIronBand = L.rShaft * 1.07;
    const ironBandGeo = makeLatheProfile([
        [0, 0],
        [rIronBand, 0],
        [rIronBand + 0.012, 0.012],
        [rIronBand + 0.012, 0.060],
        [rIronBand, 0.072],
        [0, 0.072]
    ], 16);
    const rivetGeo = new THREE.OctahedronGeometry(0.016, 0);
    const bandFracs = [0.22, 0.76];
    for (let bi = 0; bi < bandFracs.length; bi++) {
        const by = L.baseTopY + L.shaftH * bandFracs[bi];
        const bandMesh = markNamedPart(makeMesh(`pillar_iron_band_${bi + 1}`, ironBandGeo, matIron));
        bandMesh.position.set(0, by, 0);
        animGroup.add(bandMesh);
        for (let ri = 0; ri < 4; ri++) {
            const ang = (ri * Math.PI) * 0.5;
            const rivet = makeMesh(`pillar_band_rivet_${bi + 1}_${ri + 1}`, rivetGeo, matBrass);
            rivet.position.set(Math.sin(ang) * (rIronBand + 0.014), by + 0.036, Math.cos(ang) * (rIronBand + 0.014));
            animGroup.add(rivet);
        }
    }
    ironBandGeo.dispose();
    rivetGeo.dispose();

    // 4. Sculpted Gothic Bell Capital, Corner Crockets & Abacus
    const capBellH = L.capH - L.abacusH;
    const rCapTop = L.rShaft * 1.56;
    const capBellGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.08, 0],
        [L.rShaft * 1.15, capBellH * 0.16],
        [L.rShaft * 1.06, capBellH * 0.28],
        [L.rShaft * 1.24, capBellH * 0.62],
        [rCapTop, capBellH * 0.90],
        [rCapTop * 0.98, capBellH],
        [0, capBellH]
    ], 8);
    const capBell = markNamedPart(makeMesh('pillar_capital_bell', bakeConvexEdgeHighlight(capBellGeo), matTrim));
    capBell.position.set(0, L.capBotY, 0);
    capBell.rotation.y = Math.PI / 8;
    animGroup.add(capBell);
    coreNodes.push(capBell);

    const abacusW = Math.min(0.96, L.rShaft * 3.05);
    const abacusD = Math.max(L.beamD + 0.06, L.rShaft * 2.55);
    const abacus = markNamedPart(makeMesh('pillar_capital_abacus', bakeConvexEdgeHighlight(makeRoundedBox(abacusW, L.abacusH, abacusD, 0.014, 1, 2.5)), matDarkStone));
    abacus.position.set(0, L.capTopY - L.abacusH * 0.5, 0);
    animGroup.add(abacus);
    coreNodes.push(abacus);

    // 4 Gothic Foliate Crocket Bosses under Abacus Corners
    const crocketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.045, -0.075], [0.045, -0.075], [0.062, 0.02], [0.032, 0.075], [-0.032, 0.075], [-0.062, 0.02]
    ], 0.075, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    for (const [cTag, sx, sz] of colCorners) {
        const crocket = makeMesh(`capital_crocket_${cTag}`, crocketGeo, matStone);
        crocket.position.set(sx * (abacusW * 0.36), L.capTopY - L.abacusH - 0.065, sz * (abacusD * 0.34));
        crocket.rotation.y = Math.atan2(sx, sz);
        animGroup.add(crocket);
    }
    crocketGeo.dispose();

    // 5. Structural 2.000m Mating Upper Entablature (Architrave + Cornice, zero overlap, flat x = +-1.000m)
    const architrave = markNamedPart(makeMesh('entablature_architrave', makeRoundedBox(L.wallW, L.architraveH, L.beamD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matStone));
    architrave.position.set(0, L.wallH - L.corniceH - L.architraveH * 0.5, 0);
    animGroup.add(architrave);
    topNodes.push(architrave);

    const cornice = markNamedPart(makeMesh('entablature_cornice', makeRoundedBox(L.wallW, L.corniceH, L.beamD + 0.08, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);
    topNodes.push(cornice);

    // Subtle Gothic Dentil Blocks under Cornice (strictly inboard of |x| <= 0.88m)
    const dentilGeo = makeRoundedBox(0.085, 0.055, 0.042, 0.008, 1, 2.5);
    const dentilXs = [-0.78, -0.44, 0.44, 0.78];
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        for (let di = 0; di < dentilXs.length; di++) {
            const dentil = makeMesh(`entablature_dentil_${zTag}_${di + 1}`, dentilGeo, matDarkStone);
            dentil.position.set(dentilXs[di], L.wallH - L.corniceH - 0.036, zSgn * (L.beamD * 0.5 + 0.014));
            animGroup.add(dentil);
        }
    }
    dentilGeo.dispose();

    // Deterministic Chiseled Ashlar Relief Blocks on Architrave (inboard of |x| <= 0.82m)
    const reliefGeo = makeRoundedBox(0.24, 0.095, 0.022, 0.007, 1, 2.4);
    const reliefSpecs = [
        [-0.64, L.wallH - L.corniceH - L.architraveH * 0.52, L.beamD * 0.5 + 0.006],
        [0.62, L.wallH - L.corniceH - L.architraveH * 0.48, L.beamD * 0.5 + 0.006],
        [-0.58, L.wallH - L.corniceH - L.architraveH * 0.50, -(L.beamD * 0.5 + 0.006)],
        [0.66, L.wallH - L.corniceH - L.architraveH * 0.50, -(L.beamD * 0.5 + 0.006)]
    ];
    for (let ai = 0; ai < reliefSpecs.length; ai++) {
        const ashlar = makeMesh(`entablature_ashlar_${ai + 1}`, reliefGeo, matTrim);
        ashlar.position.set(reliefSpecs[ai][0], reliefSpecs[ai][1], reliefSpecs[ai][2]);
        ashlar.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(ashlar);
    }
    reliefGeo.dispose();

    // 6. Optional Structure 1: Gothic Pointed-Arch Vault Springers & Corbels (strictly |x| <= 0.96m)
    if (hasVaultSpringers) {
        const spandrelY0 = L.capBotY + 0.08;
        const spandrelY1 = L.capTopY - 0.01;
        const ribStartX = L.rShaft * 0.96;
        const ribEndX = 0.94;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ribPts = [
                [sgn * ribStartX, spandrelY0, 0],
                [sgn * (ribStartX + (ribEndX - ribStartX) * 0.28), spandrelY0 + (spandrelY1 - spandrelY0) * 0.58, 0],
                [sgn * (ribStartX + (ribEndX - ribStartX) * 0.65), spandrelY0 + (spandrelY1 - spandrelY0) * 0.88, 0],
                [sgn * ribEndX, spandrelY1, 0]
            ];
            const ribGeo = makeTaperedTube(ribPts, [0.068, 0.062, 0.056, 0.052], 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
            const ribMesh = markNamedPart(makeMesh(`vault_springer_rib_${tag}`, bakeConvexEdgeHighlight(ribGeo), matTrim));
            animGroup.add(ribMesh);

            const webPts = [
                [sgn * (ribStartX + 0.04), spandrelY1],
                [sgn * ribEndX, spandrelY1],
                [sgn * (ribStartX + (ribEndX - ribStartX) * 0.52), spandrelY0 + (spandrelY1 - spandrelY0) * 0.78],
                [sgn * (ribStartX + 0.04), spandrelY0 + 0.10]
            ];
            const orderedWeb = sgn > 0 ? webPts : webPts.slice().reverse();
            const webGeo = makeBeveledExtrude(orderedWeb, L.beamD * 0.42, 0.010, { axis: 'z', cornerRadius: 0.008 });
            const webMesh = makeMesh(`vault_spandrel_web_${tag}`, webGeo, matStone);
            animGroup.add(webMesh);

            const corbel = makeMesh(`vault_corbel_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.14, L.beamD * 0.62, 0.012, 1, 2.5)), matDarkStone);
            corbel.position.set(sgn * 0.90, L.capTopY - 0.075, 0);
            animGroup.add(corbel);
        }

        // Front & Back Transverse Vault Stub-Ribs (for 360-degree depth)
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const stubPts = [
                [0, L.capBotY + 0.12, zSgn * (L.rShaft * 0.92)],
                [0, L.capTopY - 0.10, zSgn * (L.beamD * 0.56)],
                [0, L.capTopY + 0.02, zSgn * (L.beamD * 0.68)]
            ];
            const stubGeo = makeTaperedTube(stubPts, [0.056, 0.050, 0.044], 8, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
            const stubMesh = makeMesh(`vault_transverse_stub_${zTag}`, stubGeo, matTrim);
            animGroup.add(stubMesh);
        }
    }

    // 7. Optional Structure 2: Front & Back Wrought-Iron Crypt Brazier Sconces
    if (hasBrazierSconces) {
        const bowlGeo = makeLatheProfile([
            [0, 0],
            [0.032, 0],
            [0.068, 0.035],
            [0.095, 0.105],
            [0.082, 0.115],
            [0.055, 0.050],
            [0, 0.042]
        ], 8);
        const rimGeo = new THREE.TorusGeometry(0.092, 0.011, 6, 12);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const mountZ = zSgn * (L.rShaft * 0.98);
            const bowlZ = zSgn * (L.rShaft + 0.16);

            const backplate = markNamedPart(makeMesh(`sconce_plate_${zTag}`, makeRoundedBox(0.09, 0.22, 0.028, 0.008, 1, 2.5), matIron));
            backplate.position.set(0, L.sconceY, mountZ);
            animGroup.add(backplate);

            const armPts = [
                [0, L.sconceY - 0.06, mountZ],
                [0, L.sconceY - 0.04, zSgn * (L.rShaft + 0.10)],
                [0, L.sconceY + 0.03, bowlZ]
            ];
            const armMesh = makeMesh(`sconce_arm_${zTag}`, makeTaperedTube(armPts, [0.018, 0.016, 0.015], 8, 6), matIron);
            animGroup.add(armMesh);

            const bowl = markNamedPart(makeMesh(`sconce_brazier_${zTag}`, bowlGeo, matIron));
            bowl.position.set(0, L.sconceY + 0.02, bowlZ);
            animGroup.add(bowl);

            const rim = makeMesh(`sconce_brass_rim_${zTag}`, rimGeo, matBrass);
            rim.position.set(0, L.sconceY + 0.125, bowlZ);
            rim.rotation.x = Math.PI * 0.5;
            animGroup.add(rim);

            const ember = markNamedPart(makeMesh(`sconce_ember_${zTag}`, emberGeo, matEmber, false));
            ember.position.set(0, L.sconceY + 0.155, bowlZ);
            ember.scale.set(1.0, 1.35, 1.0);
            animGroup.add(ember);
        }
        bowlGeo.dispose();
        rimGeo.dispose();
        emberGeo.dispose();
    }

    // 8. Modular 2m Snap Sockets & Gameplay Sockets
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.sconceY, L.rShaft + 0.03], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small'] });

    // 9. Split Analytical Colliders (leaves open walkway bays on left/right of the pillar)
    addAutoCollider(coreNodes, { name: 'col_pillar_core', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(topNodes, { name: 'col_entablature_top', type: 'box', parentNode: animGroup, layer: 'architecture' });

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