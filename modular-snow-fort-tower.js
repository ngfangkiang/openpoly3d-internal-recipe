// Asset: modular_snow_fort_tower | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked modular snow fort bastion tower with recessed sally-port gate, crenellated lookout deck, and optional lantern mast.

export const meta = {
    id: 'modular_snow_fort_tower',
    name: 'Modular Snow Fort Tower',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'watchtower_lookout', 'tiling_wall'],
    sceneTags: ['snow', 'fort', 'tower', 'winter', 'modular', 'arctic', 'bastion', 'gate'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frost_glacier', options: ['frost_glacier', 'pine_outpost', 'aurora_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.8, step: 0.2 },
        hasWatchLanternAndBanner: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Glacier Bastion Tower', values: { colorway: 'frost_glacier', accentColor: '', wallHeight: 3.2, hasWatchLanternAndBanner: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Compact Fort', values: { colorway: 'frost_glacier', accentColor: '', wallHeight: 2.8, hasWatchLanternAndBanner: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Pine Keep', values: { colorway: 'pine_outpost', accentColor: '', wallHeight: 3.8, hasWatchLanternAndBanner: true, openAmount: 0.75, nightMode: false } },
        night_or_state: { label: 'Aurora Night Watch', values: { colorway: 'aurora_citadel', accentColor: '#00E5FF', wallHeight: 3.4, hasWatchLanternAndBanner: true, openAmount: 0.35, nightMode: true } },
        alt_silhouette: { label: 'Open Outpost Tower', values: { colorway: 'pine_outpost', accentColor: '#FF9E2C', wallHeight: 3.6, hasWatchLanternAndBanner: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['modular_snow_fort_wall', 'modular_snow_fort_gatehouse', 'arctic_snowball_catapult', 'winter_camp_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeSubdividedSheet, makeFaceted, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frost_glacier', 'pine_outpost', 'aurora_citadel'], 'frost_glacier');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.8, 3.8, 3.2);
    const hasWatchLanternAndBanner = options.hasWatchLanternAndBanner !== undefined ? Boolean(options.hasWatchLanternAndBanner) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasWatchLanternAndBanner, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        frost_glacier: { snow: '#EAF3FA', ice: '#B8DCF0', wood: '#8C5E37', darkWood: '#634023', iron: '#3A424D', cloth: '#C93B4B', glow: '#FF9E2C' },
        pine_outpost: { snow: '#EEF5FA', ice: '#C4D9E6', wood: '#9C6B3F', darkWood: '#6E4726', iron: '#383E46', cloth: '#2E6F40', glow: '#FF9E2C' },
        aurora_citadel: { snow: '#E4EFF9', ice: '#9ACCEB', wood: '#6F584A', darkWood: '#4A3A31', iron: '#323C4A', cloth: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.frost_glacier;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        gridW: 2.0,
        wallH: wallHeight,
        merlonH: 0.34,
        deckY: wallHeight - 0.34,
        corniceH: 0.20,
        dadoH: 0.44,
        towerW: 1.40,
        towerD: 1.28,
        wingW: 0.30,
        wingD: 0.40,
        wingH: wallHeight - 0.88,
        doorW: 0.78,
        doorH: 1.48,
        hasWatchLanternAndBanner
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const matSnow = makeMat('mat_snow_block', 'primary_surface', {
        color: pal.snow, roughness: 0.88, metalness: 0.01,
        aoMode: 'cool', aoYRange: [0, L.wallH], microKind: 'stone'
    });
    const matIce = makeMat('mat_ice_trim', 'secondary_trim', {
        color: pal.ice, roughness: 0.38, metalness: 0.06,
        aoMode: 'cool', aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_fort_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matDarkWood = makeMat('mat_fort_wood_dark', 'wood_natural', {
        color: pal.darkWood, roughness: 0.78, metalness: 0.02
    });
    const matIron = makeMat('mat_fort_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#C8ECFF', roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_fort_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#2A4A6B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = w * 0.04;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            const x1 = cx + Math.cos(a) * rad * 0.68;
            const y1 = cy + Math.sin(a) * rad * 0.68;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x1, y1);
            ctx.stroke();
            const bx = cx + Math.cos(a) * rad * 0.44;
            const by = cy + Math.sin(a) * rad * 0.44;
            for (const s of [-1, 1]) {
                const ba = a + s * 0.62;
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ba) * rad * 0.22, by + Math.sin(ba) * rad * 0.22);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#B8DCF0';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frost_glacier;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snow_block) matByName.mat_snow_block.color.set(p.snow);
        if (matByName.mat_ice_trim) matByName.mat_ice_trim.color.set(p.ice);
        if (matByName.mat_fort_wood) matByName.mat_fort_wood.color.set(p.wood);
        if (matByName.mat_fort_wood_dark) matByName.mat_fort_wood_dark.color.set(p.darkWood);
        if (matByName.mat_fort_iron) matByName.mat_fort_iron.color.set(p.iron);
        if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.35);
            setNightEmissive(matByName.mat_lantern_core, g, 1.55);
        }
    });

    // 1. Modular 2.000m Mating Curtain Wings (flat outer faces at x = +-1.000m)
    const wingGeo = makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const wingDadoGeo = makeRoundedBox(L.wingW - 0.008, L.dadoH, L.wingD + 0.05, 0.014, 1, smoothVal);
    const wingCapGeo = makeRoundedBox(L.wingW - 0.008, 0.14, L.wingD + 0.08, 0.024, 2, 2.35);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingCx = sgn * (L.gridW * 0.5 - L.wingW * 0.5);
        const wing = markNamedPart(makeMesh(`wall_wing_${tag}`, wingGeo, matSnow));
        wing.position.set(wingCx, L.wingH * 0.5, 0);
        animGroup.add(wing);

        const insetCx = sgn * (L.gridW * 0.5 - L.wingW * 0.5 - 0.004);
        const wDado = makeMesh(`wing_dado_${tag}`, wingDadoGeo, matIce);
        wDado.position.set(insetCx, L.dadoH * 0.5, 0);
        animGroup.add(wDado);

        const wCap = makeMesh(`wing_cap_${tag}`, wingCapGeo, matSnow);
        wCap.position.set(insetCx, L.wingH + 0.06, 0);
        animGroup.add(wCap);
    }
    wingGeo.dispose();
    wingDadoGeo.dispose();
    wingCapGeo.dispose();

    // 2. Central Tower Tier 1 (Glacial Ice Dado Base & 4 Corner Buttresses)
    const shaftTopY = L.deckY - L.corniceH;
    const towerDado = markNamedPart(makeMesh(
        'tower_ice_dado',
        makeRoundedBox(L.towerW + 0.08, L.dadoH, L.towerD + 0.08, 0.022, 2, smoothVal),
        matIce
    ));
    towerDado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(towerDado);

    const buttressGeo = makeRoundedBox(0.24, L.dadoH + 0.42, 0.24, 0.020, 2, smoothVal, 0.78);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, shaftTopY - L.dadoH, 0.14, 0.016, 1, smoothVal));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const but = makeMesh(`tower_buttress_${cTag}`, buttressGeo, matIce);
            but.position.set(sx * (L.towerW * 0.5 - 0.02), (L.dadoH + 0.42) * 0.5, sz * (L.towerD * 0.5 - 0.02));
            animGroup.add(but);

            const pil = makeMesh(`tower_pilaster_${cTag}`, pilasterGeo, matIce);
            pil.position.set(sx * (L.towerW * 0.5 - 0.04), L.dadoH + (shaftTopY - L.dadoH) * 0.5, sz * (L.towerD * 0.5 - 0.04));
            animGroup.add(pil);
        }
    }
    buttressGeo.dispose();
    pilasterGeo.dispose();

    // 3. Central Tower Tier 2 (Packed-Snow Shaft split cleanly around recessed front doorway)
    const rearDepth = 0.80;
    const frontDepth = L.towerD - rearDepth;
    const frontZMid = L.towerD * 0.5 - frontDepth * 0.5;
    const rearZMid = -L.towerD * 0.5 + rearDepth * 0.5;
    const shaftH = shaftTopY - L.dadoH;

    const rearMass = markNamedPart(makeMesh(
        'tower_shaft_rear',
        makeRoundedBox(L.towerW, shaftH, rearDepth, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matSnow
    ));
    rearMass.position.set(0, L.dadoH + shaftH * 0.5, rearZMid);
    animGroup.add(rearMass);

    const sidePierW = (L.towerW - L.doorW) * 0.5;
    const frontPierGeo = makeRoundedBox(sidePierW, shaftH, frontDepth, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fPier = markNamedPart(makeMesh(`tower_front_pier_${tag}`, frontPierGeo, matSnow));
        fPier.position.set(sgn * (L.doorW * 0.5 + sidePierW * 0.5), L.dadoH + shaftH * 0.5, frontZMid);
        animGroup.add(fPier);
    }
    frontPierGeo.dispose();

    const headerH = shaftTopY - L.doorH;
    const frontHeader = markNamedPart(makeMesh(
        'tower_door_header',
        makeRoundedBox(L.doorW, headerH, frontDepth, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] }),
        matSnow
    ));
    frontHeader.position.set(0, L.doorH + headerH * 0.5, frontZMid);
    animGroup.add(frontHeader);

    // 4. Recessed Vestibule Alcove & Hinged Wooden Sally-Port Door (BLIND_SEALED_DOOR compliant)
    const vestibule = markNamedPart(makeMesh(
        'gate_vestibule',
        makeRecessedPanel(L.doorW - 0.02, L.doorH, 0.28, 0.055, 0.22, 0.012),
        matDarkWood
    ));
    vestibule.position.set(0, L.doorH * 0.5, L.towerD * 0.5 - 0.16);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const lintel = markNamedPart(makeMesh(
        'door_timber_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.22, 0.12, 0.12, 0.014, 1, 2.6)),
        matWood
    ));
    lintel.position.set(0, L.doorH + 0.05, L.towerD * 0.5 + 0.02);
    animGroup.add(lintel);

    const bracketGeo = makeRoundedBox(0.08, 0.14, 0.14, 0.010, 1, 2.7);
    for (const sgn of [-1, 1]) {
        const lBr = makeMesh(`lintel_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
        lBr.position.set(sgn * (L.doorW * 0.5 + 0.06), L.doorH + 0.05, L.towerD * 0.5 + 0.025);
        animGroup.add(lBr);
    }
    bracketGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.09, 0.11], [0.09, 0.11], [0.06, -0.10], [-0.06, -0.10]],
        0.14, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('door_ice_keystone', keystoneGeo, matIce));
    keystone.position.set(0, L.doorH + 0.08, L.towerD * 0.5 + 0.03);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.04, 0, L.towerD * 0.5 - 0.04], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });
    const leafW = L.doorW - 0.08;
    const doorLeaf = markNamedPart(makeMesh(
        'gate_door_leaf',
        makeRoundedBox(leafW, L.doorH - 0.04, 0.064, 0.012, 2, 2.5),
        matWood
    ));
    doorLeaf.position.set(leafW * 0.5, L.doorH * 0.5, 0);
    doorOff.add(doorLeaf);

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.88, 0.068, 0.082, 0.008, 1, 2.8));
    const rivetGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.092, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const [bi, by] of [[1, 0.36], [2, 1.12]]) {
        const strap = makeMesh(`gate_iron_strap_${bi}`, strapGeo, matIron);
        strap.position.set(leafW * 0.5, by, 0);
        doorOff.add(strap);
        for (const [ri, rx] of [[1, 0.16], [2, leafW - 0.16]]) {
            const riv = makeMesh(`gate_rivet_${bi}_${ri}`, rivetGeo, matIron);
            riv.position.set(rx, by, 0);
            doorOff.add(riv);
        }
    }
    strapGeo.dispose();
    rivetGeo.dispose();

    const peepFrame = makeMesh('gate_peephole_frame', makeRecessedPanel(0.18, 0.16, 0.084, 0.032, 0.04, 0.008), matIron);
    peepFrame.position.set(leafW * 0.5, 0.82, 0.004);
    doorOff.add(peepFrame);

    const ringGeo = new THREE.TorusGeometry(0.048, 0.011, 6, 12);
    const handleRing = makeMesh('gate_handle_ring', ringGeo, matIron);
    handleRing.position.set(leafW * 0.82, 0.72, 0.045);
    doorOff.add(handleRing);
    ringGeo.dispose();

    // 5. Recessed Arrow-Slit Embrasures & Bastion Crest Medallion (Front + Back 3/4 Detail)
    const slitY = Math.min(shaftTopY - 0.34, L.doorH + 0.54);
    const slitGeo = makeRecessedPanel(0.24, 0.42, 0.10, 0.055, 0.07, 0.010);
    const slitGlowGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));

    const backSlit = markNamedPart(makeMesh('rear_arrow_slit', slitGeo, matIce));
    backSlit.rotation.y = Math.PI;
    backSlit.position.set(0, slitY, -L.towerD * 0.5 - 0.015);
    animGroup.add(backSlit);

    const backGlow = makeMesh('rear_slit_glow', slitGlowGeo, matGlow, false);
    backGlow.position.set(0, slitY, -L.towerD * 0.5 - 0.01);
    animGroup.add(backGlow);

    const frontCrestY = L.doorH + (shaftTopY - L.doorH) * 0.52;
    const discProfile = [
        [0, -0.025], [0.165, -0.025], [0.18, -0.008],
        [0.18, 0.016], [0.16, 0.028], [0, 0.028]
    ];
    const discGeo = makeLatheProfile(discProfile, 18);
    discGeo.rotateX(Math.PI * 0.5);
    const crestDisc = markNamedPart(makeMesh('fort_crest_shield', discGeo, matDarkWood));
    crestDisc.position.set(0, frontCrestY, L.towerD * 0.5 + 0.028);
    animGroup.add(crestDisc);
    discGeo.dispose();

    mountSurfaceDecal('fort_crest_decal', crestDisc, matCrestDecal, [0.30, 0.30], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const sideSlitGeo = makeRecessedPanel(0.10, 0.36, 0.22, 0.05, 0.07, 0.010, { upAxis: '+x' });
    const sideSlitL = makeMesh('side_arrow_slit_l', sideSlitGeo, matIce);
    sideSlitL.position.set(L.towerW * 0.5 + 0.012, slitY, -0.20);
    animGroup.add(sideSlitL);

    const sideSlitGeoR = makeRecessedPanel(0.10, 0.36, 0.22, 0.05, 0.07, 0.010, { upAxis: '-x' });
    const sideSlitR = makeMesh('side_arrow_slit_r', sideSlitGeoR, matIce);
    sideSlitR.position.set(-L.towerW * 0.5 - 0.012, slitY, -0.20);
    animGroup.add(sideSlitR);
    sideSlitGeo.dispose();
    sideSlitGeoR.dispose();
    slitGeo.dispose();
    slitGlowGeo.dispose();

    // Staggered Snow-Brick Ashlar Relief Blocks (Anti-tiling rhythm across Front, Back & Sides)
    const ashlarSpecs = [
        [-0.54, 0.86, L.towerD * 0.5 + 0.012, 0.22, 0.13, 0.030],
        [0.54, 1.24, L.towerD * 0.5 + 0.012, 0.22, 0.13, 0.030],
        [-0.46, 1.05, -L.towerD * 0.5 - 0.012, 0.26, 0.14, 0.030],
        [0.44, 1.56, -L.towerD * 0.5 - 0.012, 0.26, 0.14, 0.030],
        [-0.48, 2.08, -L.towerD * 0.5 - 0.012, 0.24, 0.13, 0.030],
        [0.48, 0.78, -L.towerD * 0.5 - 0.012, 0.24, 0.13, 0.030]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah, ad] = ashlarSpecs[i];
        const block = makeMesh(`snow_brick_relief_${i + 1}`, makeRoundedBox(aw, ah, ad, 0.010, 1, 2.4), i % 2 === 0 ? matIce : matSnow);
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(block);
    }

    // 6. Tier 3: Overhanging Snow-Block Cornice, Corbels, Timber Lookout Deck & Crenellations
    const corniceW = L.towerW + 0.14;
    const corniceD = L.towerD + 0.14;
    const cornice = markNamedPart(makeMesh(
        'tower_cornice',
        makeRoundedBox(corniceW, L.corniceH, corniceD, 0.024, 2, smoothVal),
        matIce
    ));
    cornice.position.set(0, L.deckY - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const corbelGeo = makeBeveledExtrude(
        [[0, 0], [0.12, 0], [0.12, -0.06], [0.02, -0.18], [0, -0.18]],
        0.09, 0.010, { axis: 'x', cornerRadius: 0.010 }
    );
    for (const sz of [-1, 1]) {
        for (const cx of [-0.46, 0.46]) {
            const corbel = makeMesh(`cornice_corbel_${sz > 0 ? 'f' : 'b'}_${cx > 0 ? 'l' : 'r'}`, corbelGeo, matWood);
            corbel.position.set(cx, L.deckY - L.corniceH + 0.02, sz * (L.towerD * 0.5 - 0.02));
            if (sz < 0) corbel.rotation.y = Math.PI;
            animGroup.add(corbel);
        }
    }
    corbelGeo.dispose();

    const deckFloor = markNamedPart(makeMesh(
        'tower_deck_floor',
        makeRoundedBox(L.towerW - 0.06, 0.06, L.towerD - 0.06, 0.010, 1, 2.6),
        matWood
    ));
    deckFloor.position.set(0, L.deckY + 0.01, 0);
    animGroup.add(deckFloor);

    // 8 Chunky Snow-Block Merlons + Soft Ice-Crust Caps around Parapet
    const merlonPositions = [
        [-0.58, 0.52, 0.34, 0.32], [0.58, 0.52, 0.34, 0.32],
        [-0.58, -0.52, 0.34, 0.32], [0.58, -0.52, 0.34, 0.32],
        [0.0, 0.55, 0.36, 0.26], [0.0, -0.55, 0.36, 0.26],
        [-0.62, 0.0, 0.26, 0.34], [0.62, 0.0, 0.26, 0.34]
    ];
    for (let i = 0; i < merlonPositions.length; i++) {
        const [mx, mz, mw, md] = merlonPositions[i];
        const mh = L.merlonH - 0.05;
        const merlon = makeMesh(`parapet_merlon_${i + 1}`, makeRoundedBox(mw, mh, md, 0.024, 2, 2.35), matSnow);
        merlon.position.set(mx, L.deckY + mh * 0.5 - 0.01, mz);
        merlon.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.03);
        animGroup.add(merlon);

        const cap = makeMesh(`parapet_cap_${i + 1}`, makeRoundedBox(mw + 0.03, 0.075, md + 0.03, 0.024, 2, 2.2), matIce);
        cap.position.set(mx, L.deckY + mh + 0.02, mz);
        cap.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(cap);
    }

    // 7. Top-Down Storytelling Props on Lookout Deck (Stacked Snowballs + Ammo Crate)
    const rSnowball = 0.095;
    const snowballGeo = makeSmoothBlob(rSnowball, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6, seed: 41 });
    const sbCoords = [
        [-0.24, L.deckY + rSnowball + 0.02, 0.16],
        [-0.07, L.deckY + rSnowball + 0.02, 0.16],
        [-0.155, L.deckY + rSnowball + 0.02, 0.02],
        [-0.155, L.deckY + rSnowball * 2.42 + 0.02, 0.11]
    ];
    for (let i = 0; i < sbCoords.length; i++) {
        const sb = makeMesh(`deck_snowball_${i + 1}`, snowballGeo, matSnow);
        sb.position.set(sbCoords[i][0], sbCoords[i][1], sbCoords[i][2]);
        animGroup.add(sb);
    }
    snowballGeo.dispose();

    const ammoCrate = markNamedPart(makeMesh(
        'deck_ammo_crate',
        makeRoundedBox(0.32, 0.24, 0.28, 0.016, 1, 2.6),
        matDarkWood
    ));
    ammoCrate.position.set(0.24, L.deckY + 0.14, -0.14);
    ammoCrate.rotation.y = 0.24;
    animGroup.add(ammoCrate);

    // 8. Optional Structure Knob: Watch-Lantern Mast, Cloth Pennant & Rear Timber Ladder
    if (L.hasWatchLanternAndBanner) {
        const mastX = 0.58;
        const mastZ = 0.52;
        const mastBaseY = L.wallH - 0.06;
        const mastH = 1.18;
        const mastTopY = mastBaseY + mastH;

        const mastPole = markNamedPart(makeMesh(
            'watch_lantern_mast',
            makeRoundedBox(0.085, mastH, 0.085, 0.018, 1, 2.5),
            matWood
        ));
        mastPole.position.set(mastX, mastBaseY + mastH * 0.5, mastZ);
        animGroup.add(mastPole);

        const mastFinial = makeMesh('watch_mast_finial', makeFaceted(new THREE.OctahedronGeometry(0.065, 0)), matIron);
        mastFinial.position.set(mastX, mastTopY + 0.04, mastZ);
        animGroup.add(mastFinial);

        const armLen = 0.34;
        const armY = mastTopY - 0.18;
        const lanternArm = makeMesh('watch_lantern_arm', makeRoundedBox(0.06, 0.06, armLen, 0.010, 1, 2.6), matIron);
        lanternArm.position.set(mastX, armY, mastZ + armLen * 0.5 - 0.02);
        animGroup.add(lanternArm);

        makeStrutBetween(
            'watch_lantern_brace',
            [mastX, armY - 0.22, mastZ + 0.02],
            [mastX, armY - 0.01, mastZ + armLen * 0.65],
            0.022, matIron, { embed: 0.02, radialSeg: 6, parent: animGroup }
        );

        const lanZ = mastZ + armLen - 0.05;
        const lanY = armY - 0.22;
        const lanChain = makeStrutBetween(
            'watch_lantern_hanger',
            [mastX, armY, lanZ],
            [mastX, lanY + 0.11, lanZ],
            0.014, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );
        lanChain.castShadow = true;

        const lanRoof = makeMesh('watch_lantern_cap', makeLatheProfile([[0, 0.12], [0.11, 0.02], [0.11, 0], [0, 0]], 8), matIron);
        lanRoof.position.set(mastX, lanY + 0.07, lanZ);
        animGroup.add(lanRoof);

        const lanBase = makeMesh('watch_lantern_base', makeRoundedBox(0.16, 0.045, 0.16, 0.010, 1, 2.6), matIron);
        lanBase.position.set(mastX, lanY - 0.11, lanZ);
        animGroup.add(lanBase);

        const lanGlass = makeMesh('watch_lantern_glass', makeRoundedBox(0.13, 0.16, 0.13, 0.014, 1, 2.5), matGlass, false);
        lanGlass.position.set(mastX, lanY - 0.01, lanZ);
        animGroup.add(lanGlass);

        const lanCore = markNamedPart(makeMesh('watch_lantern_core', makeFaceted(new THREE.OctahedronGeometry(0.046, 0)), matGlow, false));
        lanCore.position.set(mastX, lanY - 0.01, lanZ);
        animGroup.add(lanCore);

        const bannerGeo = makeSubdividedSheet(0.44, 0.24, 0.018, {
            segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.78,
            curveZ: 0.05, pleatAmp: 0.022, pleatCount: 2, centered: true
        });
        const bannerMesh = markNamedPart(makeMesh('watch_fort_banner', bannerGeo, matCloth));
        bannerMesh.position.set(mastX - 0.24, mastTopY - 0.22, mastZ);
        animGroup.add(bannerMesh);
        bannerGeo.dispose();

        // Rear-Right Wooden Access Ladder (embedded cleanly into floor and rear cornice)
        const ladX = -0.36;
        const ladBotZ = -L.towerD * 0.5 - 0.26;
        const ladTopZ = -L.towerD * 0.5 - 0.05;
        const ladTopY = L.deckY - 0.04;
        const railSpan = 0.28;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `rear_ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
                [ladX + sgn * railSpan * 0.5, 0.0, ladBotZ],
                [ladX + sgn * railSpan * 0.5, ladTopY, ladTopZ],
                0.026, matWood, { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
        }
        const rungCount = 5;
        for (let r = 0; r < rungCount; r++) {
            const frac = (r + 0.7) / (rungCount + 0.4);
            const ry = frac * ladTopY;
            const rz = ladBotZ + frac * (ladTopZ - ladBotZ);
            makeStrutBetween(
                `rear_ladder_rung_${r + 1}`,
                [ladX - railSpan * 0.5, ry, rz],
                [ladX + railSpan * 0.5, ry, rz],
                0.018, matDarkWood, { embed: 0.015, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 9. Sockets & Analytical Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.towerD * 0.5 + 0.06], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.deckY + 0.02, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_tower_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}